import crypto from "crypto";
import type { VercelRequest, VercelResponse } from "@vercel/node";

const COOLDOWN_MS = 5000;
const MAX_TRACKED_IPS = 2000;
const lastSubmissionByIp = new Map<string, number>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface RelayErrorBody {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

function errorResponse(code: string, message: string): RelayErrorBody {
  return {
    success: false,
    error: { code, message },
  };
}

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).split(",")[0].trim();
  }
  const realIp = req.headers?.["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function checkCooldown(ip: string): boolean {
  const now = Date.now();
  if (lastSubmissionByIp.size > MAX_TRACKED_IPS) {
    for (const [key, ts] of lastSubmissionByIp.entries()) {
      if (now - ts > COOLDOWN_MS * 12) {
        lastSubmissionByIp.delete(key);
      }
    }
  }
  const lastSeen = lastSubmissionByIp.get(ip);
  if (lastSeen && now - lastSeen < COOLDOWN_MS) {
    return false;
  }
  lastSubmissionByIp.set(ip, now);
  return true;
}

function normalizeString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function sanitizeRelayResponse(status: number, raw: unknown) {
  if (raw && typeof raw === "object") {
    const obj = raw as Record<string, unknown>;
    if (obj.success === true) {
      const dataObj =
        obj.data && typeof obj.data === "object"
          ? { id: (obj.data as Record<string, unknown>).id }
          : undefined;
      return {
        success: true,
        ...(dataObj?.id !== undefined ? { data: dataObj } : {}),
        message:
          typeof obj.message === "string" && obj.message.trim()
            ? obj.message
            : "Enquiry received successfully.",
      };
    }
    if (obj.success === false && obj.error && typeof obj.error === "object") {
      const errObj = obj.error as Record<string, unknown>;
      return errorResponse(
        typeof errObj.code === "string" ? errObj.code : "RELAY_ERROR",
        typeof errObj.message === "string" && errObj.message.trim()
          ? errObj.message
          : "Could not deliver your enquiry. Please try again."
      );
    }
    if (typeof obj.message === "string" && status >= 400) {
      return errorResponse("RELAY_ERROR", obj.message);
    }
  }

  if (status >= 200 && status < 300) {
    return { success: true, message: "Enquiry received successfully." };
  }
  return errorResponse(
    "RELAY_ERROR",
    "We could not deliver your enquiry right now. Please try again shortly."
  );
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res
      .status(405)
      .json(errorResponse("METHOD_NOT_ALLOWED", "Method not allowed."));
  }

  try {
    let body: Record<string, unknown> = {};
    if (typeof req.body === "string") {
      try {
        body = JSON.parse(req.body);
      } catch {
        return res
          .status(400)
          .json(errorResponse("INVALID_JSON", "Invalid JSON request body."));
      }
    } else if (req.body && typeof req.body === "object") {
      body = req.body as Record<string, unknown>;
    }

    // 1. Silent honeypot check
    const websiteHoneypot = normalizeString(body.website);
    if (websiteHoneypot.length > 0) {
      return res.status(200).json({ success: true });
    }

    // 2. Per-IP cooldown (5 seconds)
    const clientIp = getClientIp(req);
    if (!checkCooldown(clientIp)) {
      return res
        .status(429)
        .json(
          errorResponse(
            "RATE_LIMITED",
            "Please wait a few seconds before sending another enquiry."
          )
        );
    }

    // 3. Validate incoming fields
    const fullName = normalizeString(body.fullName);
    const email = normalizeString(body.email).toLowerCase();
    const businessName = normalizeString(body.businessName);
    const phone = normalizeString(body.phone);
    const subject = normalizeString(body.subject);
    const message = normalizeString(body.message);

    if (fullName.length < 2 || fullName.length > 160) {
      return res
        .status(400)
        .json(
          errorResponse(
            "VALIDATION_ERROR",
            "Full name must be between 2 and 160 characters."
          )
        );
    }
    if (!email || email.length > 200 || !EMAIL_RE.test(email)) {
      return res
        .status(400)
        .json(
          errorResponse(
            "VALIDATION_ERROR",
            "Please provide a valid email address (max 200 characters)."
          )
        );
    }
    if (businessName.length > 160) {
      return res
        .status(400)
        .json(
          errorResponse(
            "VALIDATION_ERROR",
            "Business name must be 160 characters or fewer."
          )
        );
    }
    if (phone.length > 60) {
      return res
        .status(400)
        .json(
          errorResponse(
            "VALIDATION_ERROR",
            "Phone number must be 60 characters or fewer."
          )
        );
    }
    if (subject.length < 2 || subject.length > 240) {
      return res
        .status(400)
        .json(
          errorResponse(
            "VALIDATION_ERROR",
            "Subject must be between 2 and 240 characters."
          )
        );
    }
    if (message.length < 5 || message.length > 5000) {
      return res
        .status(400)
        .json(
          errorResponse(
            "VALIDATION_ERROR",
            "Message must be between 5 and 5000 characters."
          )
        );
    }

    // 4. Read server-only environment variables
    const relayBaseUrl = (process.env.RELAY_API_URL || "")
      .trim()
      .replace(/\/+$/, "");
    const relaySecret = (process.env.GS_RELAY_API_SECRET || "").trim();

    if (!relayBaseUrl || !relaySecret) {
      console.error("[GIPPING] Missing RELAY_API_URL or GS_RELAY_API_SECRET.");
      return res
        .status(500)
        .json(
          errorResponse(
            "CONFIGURATION_ERROR",
            "Enquiry delivery is temporarily unavailable. Please try again later."
          )
        );
    }

    let endpointUrl: URL;
    try {
      endpointUrl = new URL(`${relayBaseUrl}/api/v1/gs/enquiries`);
      if (
        endpointUrl.protocol !== "https:" &&
        endpointUrl.protocol !== "http:"
      ) {
        throw new Error("Invalid protocol");
      }
    } catch {
      console.error("[GIPPING] Invalid RELAY_API_URL format.");
      return res
        .status(500)
        .json(
          errorResponse(
            "CONFIGURATION_ERROR",
            "Enquiry delivery is temporarily unavailable. Please try again later."
          )
        );
    }

    // 5. Build exact JSON payload & sign with HMAC-SHA256
    const payload = JSON.stringify({
      fullName,
      email,
      businessName,
      phone,
      subject,
      message,
      source: "gipping-studios-website",
    });

    const timestamp = String(Date.now());
    const signature = crypto
      .createHmac("sha256", relaySecret)
      .update(`${timestamp}.${payload}`, "utf8")
      .digest("hex");

    // 6. Forward to Relay
    const relayResponse = await fetch(endpointUrl.toString(), {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        "X-GS-Timestamp": timestamp,
        "X-GS-Signature": signature,
      },
      body: payload,
    });

    const rawRelayBody = await relayResponse.json().catch(() => null);
    const responseBody = sanitizeRelayResponse(
      relayResponse.status,
      rawRelayBody
    );

    // Optional email notification preserved from previous handler; must never fail a stored enquiry
    if (relayResponse.ok && responseBody.success && process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: "Gipping Studios <onboarding@resend.dev>",
          to: [process.env.SENDER_EMAIL || "gippingstudios@outlook.com"],
          replyTo: email,
          subject: `New Project Enquiry: ${subject}`,
          text: `Name: ${fullName}\nEmail: ${email}\nBusiness: ${businessName || "N/A"}\nPhone: ${phone || "N/A"}\nSubject: ${subject}\n\nMessage:\n${message}`,
        });
      } catch (emailErr) {
        console.warn("[GIPPING] Optional email notification failed:", emailErr);
      }
    }

    return res.status(relayResponse.status).json(responseBody);
  } catch (err) {
    console.error("[GIPPING] Contact submission error:", err);
    return res
      .status(500)
      .json(
        errorResponse(
          "INTERNAL_ERROR",
          "Something went wrong while sending your message. Please try again."
        )
      );
  }
}

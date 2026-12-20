import express from "express";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import { Resend } from "resend";
import nodemailer from "nodemailer";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory per-IP cooldown map (5 seconds between submissions)
  const contactCooldownMap = new Map<string, number>();

  // In-memory Relay Events Store
  const relayEventStore: any[] = [
    {
      id: "ev_gs_201",
      workspaceId: "ws_gipping_agency",
      type: "enquiry.received",
      title: "Website Redesign & Relay Integration",
      description: "Interested in upgrading existing restaurant site and connecting Relay inbox",
      priority: "high",
      status: "new",
      leadStage: "New",
      customerId: "cust_bella_owner",
      customerName: "Marco Rossi",
      customerPhone: "+44 1449 612345",
      customerEmail: "marco@bellasorrento.co.uk",
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      leadDetails: {
        businessName: "Bella Sorrento Trattoria",
        website: "bellasorrento.co.uk",
        service: "Website Redesign & Relay Package",
        timeframe: "ASAP (1-2 Weeks)",
        description: "We want a sleek new website built by Gipping Studios that pushes table bookings straight to our phones via Relay."
      },
      aiSummary: "High-value enquiry from restaurant owner wanting a complete web redesign + Relay booking inbox integration.",
      aiDraftReply: "Hi Marco, thank you for reaching out to Gipping Studios! We would love to build Bella Sorrento's new website with built-in Relay phone notifications. I can prepare a quote and demo this week. Best regards, Ndinashe Nyakunuwa • Gipping Studios"
    },
    {
      id: "ev_gs_202",
      workspaceId: "ws_gipping_agency",
      type: "enquiry.received",
      title: "E-Commerce Shop & Trade Booking System",
      description: "Local electrical contractor needing quote for web build",
      priority: "normal",
      status: "in_progress",
      leadStage: "Interested",
      customerId: "cust_apex_owner",
      customerName: "David Miller",
      customerPhone: "+44 7900 112233",
      customerEmail: "david@apexelectrical.co.uk",
      timestamp: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
      leadDetails: {
        businessName: "Apex Electrical Suffolk",
        website: "apexelectricalsuffolk.co.uk",
        service: "Custom Trade Website & Quote Forms",
        timeframe: "Within 1 Month",
        description: "Need a modern site for EV charger installations and emergency callouts in Stowmarket."
      },
      aiSummary: "Trade service client asking for quote form integration to receive emergency callouts.",
      handledBy: "Ndinashe Nyakunuwa (Gipping Lead)"
    }
  ];

  // Helper function to create an SMTP transporter if environment variables exist
  const getSmtpTransporter = () => {
    const host = process.env.SMTP_HOST;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const port = Number(process.env.SMTP_PORT || 587);

    if (host && user && pass) {
      return nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass }
      });
    }
    return null;
  };

  // Unified Contact & Enquiry Submission Handler (mirrors api/contact.ts for local/dev preview)
  const handleContactSubmission = async (req: express.Request, res: express.Response) => {
    res.setHeader("Cache-Control", "no-store");

    const errorResponse = (code: string, message: string) => ({
      success: false,
      error: { code, message },
    });

    try {
      const body = req.body && typeof req.body === "object" ? req.body : {};
      const normalize = (v: unknown) => (typeof v === "string" ? v.trim() : "");

      // 1. Silent honeypot check
      if (normalize(body.website).length > 0) {
        return res.status(200).json({ success: true });
      }

      // 2. Per-IP cooldown (5 seconds)
      const forwarded = req.headers["x-forwarded-for"];
      const clientIp =
        (typeof forwarded === "string" && forwarded.split(",")[0].trim()) ||
        (typeof req.headers["x-real-ip"] === "string" && req.headers["x-real-ip"].trim()) ||
        req.ip ||
        req.socket.remoteAddress ||
        "unknown";
      const now = Date.now();
      const cooldownMs = 5000;
      if (contactCooldownMap.size > 2000) {
        for (const [key, ts] of contactCooldownMap.entries()) {
          if (now - ts > cooldownMs * 12) contactCooldownMap.delete(key);
        }
      }
      const lastSeen = contactCooldownMap.get(clientIp);
      if (lastSeen && now - lastSeen < cooldownMs) {
        return res
          .status(429)
          .json(errorResponse("RATE_LIMITED", "Please wait a few seconds before sending another enquiry."));
      }
      contactCooldownMap.set(clientIp, now);

      // 3. Validate incoming fields
      const fullName = normalize(body.fullName);
      const email = normalize(body.email).toLowerCase();
      const businessName = normalize(body.businessName);
      const phone = normalize(body.phone);
      const subject = normalize(body.subject);
      const message = normalize(body.message);
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (fullName.length < 2 || fullName.length > 160) {
        return res
          .status(400)
          .json(errorResponse("VALIDATION_ERROR", "Full name must be between 2 and 160 characters."));
      }
      if (!email || email.length > 200 || !emailRe.test(email)) {
        return res
          .status(400)
          .json(errorResponse("VALIDATION_ERROR", "Please provide a valid email address (max 200 characters)."));
      }
      if (businessName.length > 160) {
        return res
          .status(400)
          .json(errorResponse("VALIDATION_ERROR", "Business name must be 160 characters or fewer."));
      }
      if (phone.length > 60) {
        return res
          .status(400)
          .json(errorResponse("VALIDATION_ERROR", "Phone number must be 60 characters or fewer."));
      }
      if (subject.length < 2 || subject.length > 240) {
        return res
          .status(400)
          .json(errorResponse("VALIDATION_ERROR", "Subject must be between 2 and 240 characters."));
      }
      if (message.length < 5 || message.length > 5000) {
        return res
          .status(400)
          .json(errorResponse("VALIDATION_ERROR", "Message must be between 5 and 5000 characters."));
      }

      // 4. Server-side env vars
      const relayBaseUrl = (process.env.RELAY_API_URL || "").trim().replace(/\/+$/, "");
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
        if (endpointUrl.protocol !== "https:" && endpointUrl.protocol !== "http:") {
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
      let responseBody: Record<string, unknown>;

      if (rawRelayBody && typeof rawRelayBody === "object") {
        const obj = rawRelayBody as Record<string, unknown>;
        if (obj.success === true) {
          const dataObj =
            obj.data && typeof obj.data === "object"
              ? { id: (obj.data as Record<string, unknown>).id }
              : undefined;
          responseBody = {
            success: true,
            ...(dataObj?.id !== undefined ? { data: dataObj } : {}),
            message:
              typeof obj.message === "string" && obj.message.trim()
                ? obj.message
                : "Enquiry received successfully.",
          };
        } else if (obj.success === false && obj.error && typeof obj.error === "object") {
          const errObj = obj.error as Record<string, unknown>;
          responseBody = errorResponse(
            typeof errObj.code === "string" ? errObj.code : "RELAY_ERROR",
            typeof errObj.message === "string" && errObj.message.trim()
              ? errObj.message
              : "Could not deliver your enquiry. Please try again."
          );
        } else if (typeof obj.message === "string" && relayResponse.status >= 400) {
          responseBody = errorResponse("RELAY_ERROR", obj.message);
        } else {
          responseBody = relayResponse.ok
            ? { success: true, message: "Enquiry received successfully." }
            : errorResponse("RELAY_ERROR", "We could not deliver your enquiry right now. Please try again shortly.");
        }
      } else {
        responseBody = relayResponse.ok
          ? { success: true, message: "Enquiry received successfully." }
          : errorResponse("RELAY_ERROR", "We could not deliver your enquiry right now. Please try again shortly.");
      }

      // Optional email notification on successful Relay delivery
      if (relayResponse.ok && responseBody.success === true && process.env.RESEND_API_KEY) {
        try {
          const resend = new Resend(process.env.RESEND_API_KEY);
          await resend.emails.send({
            from: "Gipping Studios <onboarding@resend.dev>",
            to: [process.env.SENDER_EMAIL || "gippingstudios@outlook.com"],
            replyTo: email,
            subject: `New Project Enquiry: ${subject}`,
            text: `Name: ${fullName}\nEmail: ${email}\nBusiness: ${businessName || "N/A"}\nPhone: ${phone || "N/A"}\nSubject: ${subject}\n\nMessage:\n${message}`,
          });
        } catch (emailErr) {
          console.warn("[CONTACT API] Optional email notification failed:", emailErr);
        }
      }

      return res.status(relayResponse.status).json(responseBody);
    } catch (error) {
      console.error("[CONTACT ENDPOINT ERROR] Error processing enquiry:", error);
      return res
        .status(500)
        .json(errorResponse("INTERNAL_ERROR", "Something went wrong while sending your message. Please try again."));
    }
  };

  app.post("/api/contact", handleContactSubmission);
  app.post("/api/enquiry", handleContactSubmission);

  app.post("/api/reply", async (req, res) => {
    try {
      const { email, message, subject } = req.body;
      const smtpTransporter = getSmtpTransporter();
      const apiKey = process.env.RESEND_API_KEY;

      if (smtpTransporter) {
        const sender = process.env.SENDER_EMAIL || process.env.SMTP_USER || 'gippingstudios@outlook.com';
        await smtpTransporter.sendMail({
          from: `"Gipping Studios" <${sender}>`,
          to: email,
          subject: subject || `Re: Your Enquiry with Gipping Studios`,
          html: message
        });
        return res.json({ success: true, method: 'smtp' });
      }

      if (apiKey) {
        const resend = new Resend(apiKey);
        const { data, error } = await resend.emails.send({
          from: 'Gipping Studios <onboarding@resend.dev>',
          to: [email], 
          subject: subject || `Re: Your Enquiry with Gipping Studios`,
          html: message,
        });
        
        if (error) {
          console.error('Resend API error:', error);
          return res.status(400).json({ success: false, error: error.message || error.name || "Failed to send email" });
        }

        return res.json({ success: true, data, method: 'resend' });
      }

      return res.status(500).json({ success: false, error: 'Neither SMTP nor RESEND_API_KEY is configured in environment variables.' });
    } catch (error) {
      console.error('Reply send error:', error);
      res.status(500).json({ success: false, error: error instanceof Error ? error.message : String(error) });
    }
  });

  app.post("/api/generate-seo", async (req, res) => {
    try {
      const { topic, pageType, targetAudience, keywords } = req.body;

      if (!topic) {
        return res.status(400).json({ success: false, error: "Topic / Page Idea is required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey) {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const prompt = `You are a world-class SEO specialist for high-end web agency Gipping Studios (based in Stowmarket, Suffolk, UK).
Generate high-ranking, ultra-optimized SEO meta tags for a web page based on the details below:

Topic/Page Title: "${topic}"
Page Type: "${pageType || 'Service Page'}"
Target Audience: "${targetAudience || 'UK Businesses & Local Clients'}"
Seed Keywords: "${keywords || 'web design, Suffolk'}"

Return ONLY valid JSON matching this exact structure:
{
  "title": "Optimized Meta Title (50-60 characters, include brand | Gipping Studios)",
  "description": "Compelling Meta Description (150-160 characters with clear value call-to-action)",
  "keywords": ["keyword 1", "keyword 2", "keyword 3", "keyword 4", "keyword 5"],
  "ogTitle": "Open Graph Title",
  "ogDescription": "Open Graph Description",
  "twitterTitle": "Twitter Card Title",
  "twitterDescription": "Twitter Card Description",
  "slug": "kebab-case-page-url-slug",
  "schemaType": "Service or WebPage or Article",
  "schemaJson": {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Service Name",
    "provider": {
      "@type": "ProfessionalService",
      "name": "Gipping Studios",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Stowmarket",
        "addressRegion": "Suffolk",
        "addressCountry": "UK"
      }
    },
    "description": "Short service description"
  }
}`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
            config: {
              responseMimeType: "application/json",
            }
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            return res.json({ success: true, ...parsed, poweredBy: "Gemini AI" });
          }
        } catch (aiErr) {
          console.warn("Gemini SEO generation error, using smart fallback:", aiErr);
        }
      }

      // Smart Algorithmic Fallback Generator
      const cleanTopic = topic.trim();
      const slug = cleanTopic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const metaTitle = `${cleanTopic} | Gipping Studios`;
      const metaDesc = `Discover bespoke ${cleanTopic.toLowerCase()} solutions by Gipping Studios. High-performance web development and digital branding in Stowmarket & Suffolk.`;
      const kwList = [
        cleanTopic.toLowerCase(),
        "gipping studios",
        "suffolk web design",
        "stowmarket agency",
        ...(keywords ? keywords.split(',').map((k: string) => k.trim()) : [])
      ].slice(0, 6);

      return res.json({
        success: true,
        title: metaTitle,
        description: metaDesc,
        keywords: kwList,
        ogTitle: metaTitle,
        ogDescription: metaDesc,
        twitterTitle: metaTitle,
        twitterDescription: metaDesc,
        slug: slug,
        schemaType: pageType || "WebPage",
        schemaJson: {
          "@context": "https://schema.org",
          "@type": pageType?.includes("Blog") ? "Article" : "Service",
          "name": cleanTopic,
          "provider": {
            "@type": "ProfessionalService",
            "name": "Gipping Studios",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Stowmarket",
              "addressRegion": "Suffolk",
              "addressCountry": "UK"
            }
          },
          "description": metaDesc
        },
        poweredBy: "Smart Generator"
      });

    } catch (error) {
      console.error('SEO generation endpoint error:', error);
      res.status(500).json({ success: false, error: error instanceof Error ? error.message : String(error) });
    }
  });

  // =========================================================================
  // RELAY BY GIPPING STUDIOS PLATFORM & ENQUIRY API ENDPOINTS
  // =========================================================================

  // Relay Public Enquiries Ingestion Endpoint (POST /api/public/enquiries)
  app.post("/api/public/enquiries", async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      const apiKey = authHeader ? authHeader.replace("Bearer ", "").trim() : req.body.apiKey;

      if (!apiKey || (!apiKey.startsWith("rel_sec_") && !apiKey.startsWith("rel_pub_"))) {
        return res.status(401).json({
          success: false,
          error: "Unauthorized: Invalid or missing Relay Secret Integration API Key."
        });
      }

      // Map key to workspace (Default to ws_gipping_agency if matching Gipping credential)
      const workspaceId = apiKey.includes("bs") ? "ws_bella_sorrento" : "ws_gipping_agency";

      const { name, businessName, email, phone, website, service, description, timeframe } = req.body;

      if (!name || !email) {
        return res.status(400).json({ success: false, error: "Missing required fields: 'name' and 'email'." });
      }

      const eventId = "ev_rel_" + Math.random().toString(36).substring(2, 10);
      const timestamp = new Date().toISOString();

      const newEvent = {
        id: eventId,
        workspaceId,
        type: "enquiry.received",
        title: `Enquiry: ${service || 'Customer Request'}`,
        description: description || "New enquiry submitted via website",
        priority: "high",
        status: "new",
        leadStage: "New",
        customerId: "cust_" + Math.random().toString(36).substring(2, 8),
        customerName: name,
        customerPhone: phone || "N/A",
        customerEmail: email,
        timestamp,
        leadDetails: {
          businessName: businessName || "N/A",
          website: website || "N/A",
          service: service || "General Enquiry",
          timeframe: timeframe || "N/A",
          description: description || ""
        },
        aiSummary: `New website enquiry received from ${name} (${email}).`
      };

      relayEventStore.unshift(newEvent);

      return res.status(201).json({
        success: true,
        eventId,
        workspaceId,
        status: "received",
        pushedToDevices: 1,
        timestamp,
        message: "Enquiry processed by Relay API and pushed to business owner devices."
      });

    } catch (error) {
      console.error("[RELAY PUBLIC API] Error:", error);
      res.status(500).json({ success: false, error: error instanceof Error ? error.message : String(error) });
    }
  });

  // GET Relay Events (for real-time sync / polling)
  app.get(["/api/relay/events", "/api/v1/relay/events"], (req, res) => {
    const workspaceId = req.query.workspaceId as string;
    if (workspaceId) {
      return res.json({ success: true, events: relayEventStore.filter(e => e.workspaceId === workspaceId) });
    }
    return res.json({ success: true, events: relayEventStore });
  });

  // Relay AI Draft Reply Endpoint
  app.post("/api/relay/generate-reply", async (req, res) => {
    try {
      const { businessName, customerName, eventType, customerMessage, businessContext } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey) {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const prompt = `You are Relay AI Assistant for the business "${businessName || 'Gipping Studios'}".
Craft a warm, professional, concise, and helpful reply to a customer request or enquiry.

Customer Name: "${customerName || 'Client'}"
Event Type: "${eventType || 'Enquiry'}"
Customer Request: "${customerMessage || 'Inquiring about web design services'}"
Business Context & FAQs: "${businessContext || 'Gipping Studios builds custom websites, e-commerce shops, and web applications in Stowmarket & Suffolk.'}"

Rules:
- Keep reply under 60 words.
- Be polite, direct, clear, and action-oriented.
- Do NOT sound like a bot. Sound like a friendly agency team member.
- Include sign-off: "Best regards, ${businessName || 'Gipping Studios'} Team"`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
          });

          if (response.text) {
            return res.json({ success: true, reply: response.text.trim(), poweredBy: "Gemini AI" });
          }
        } catch (aiErr) {
          console.warn("[RELAY AI] Gemini error, fallback used:", aiErr);
        }
      }

      const fallback = `Hi ${customerName || 'there'}, thank you for contacting ${businessName || 'Gipping Studios'}! We received your enquiry and would be delighted to assist with your project. When would be a good time to discuss details? Best regards, ${businessName || 'Gipping Studios'} Team.`;

      return res.json({ success: true, reply: fallback, poweredBy: "Smart Assistant" });

    } catch (error) {
      console.error("[RELAY AI] Error:", error);
      res.status(500).json({ success: false, error: error instanceof Error ? error.message : String(error) });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

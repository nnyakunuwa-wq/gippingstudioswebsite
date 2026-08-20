interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
  headers: Record<string, string | undefined>;
}

interface NetlifyResponse {
  statusCode: number;
  headers?: Record<string, string>;
  body: string;
}

export async function handler(event: NetlifyEvent): Promise<NetlifyResponse> {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: false, error: "Method Not Allowed" })
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { honeypot } = body;

    // Anti-Spam Honeypot Protection
    if (honeypot && String(honeypot).trim() !== "") {
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success: true, message: "Enquiry submitted successfully." })
      };
    }

    const clientName = (body.name || body.customerName || body.contactName || "").trim();
    const clientEmail = (body.email || body.customerEmail || "").trim();
    const clientDesc = (body.description || body.message || body.details || "").trim();
    const clientPhone = (body.phone || body.customerPhone || "").trim();
    const clientBiz = (body.businessName || body.company || "").trim();
    const clientWebsite = (body.website || "").trim();
    const clientService = (body.service || "Small Business Website (3-5 pages)").trim();
    const clientTimeframe = (body.timeframe || body.timeline || "Flexible").trim();
    const clientBudget = (body.budget || "Flexible").trim();
    const sourcePage = (body.sourcePage || "/contact").trim();
    const submittedAt = body.submittedAt || new Date().toISOString();

    if (!clientName) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success: false, error: "Please provide your name." })
      };
    }
    if (!clientEmail || !clientEmail.includes("@")) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success: false, error: "Please enter a valid email address." })
      };
    }
    if (!clientDesc) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success: false, error: "Please provide project description details or a message." })
      };
    }

    // Build standard payload for Supabase receive-enquiry Function
    const enquiryPayload = {
      name: clientName,
      email: clientEmail,
      message: clientDesc,
      description: clientDesc,
      phone: clientPhone || "N/A",
      businessName: clientBiz || "N/A",
      website: clientWebsite || "N/A",
      service: clientService,
      timeframe: clientTimeframe,
      budget: clientBudget,
      sourcePage,
      submittedAt
    };

    // Helper to strip Google redirect wrappers and ensure valid URL
    const cleanReceiverUrl = (rawUrl?: string): string => {
      let url = (rawUrl || "").trim();
      if (!url) return "https://phvqcwxzliepwxpnhqrh.supabase.co/functions/v1/receive-enquiry";
      if (url.includes("google.com/url") && (url.includes("q=") || url.includes("url="))) {
        try {
          const parsed = new URL(url);
          const extracted = parsed.searchParams.get("q") || parsed.searchParams.get("url");
          if (extracted) {
            url = decodeURIComponent(extracted);
          }
        } catch (e) {
          console.warn("URL parse error:", e);
        }
      }
      if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
      }
      return url;
    };

    // Determine Receiver API URL
    const receiverUrl = cleanReceiverUrl(process.env.RECEIVE_ENQUIRY_URL);
    const receiverKey = process.env.RECEIVE_ENQUIRY_KEY || process.env.RELAY_INTEGRATION_KEY || "";
    const anonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || "";

    const headers: Record<string, string> = {
      "Content-Type": "application/json"
    };
    if (receiverKey) {
      headers["Authorization"] = `Bearer ${receiverKey}`;
      headers["apikey"] = receiverKey;
      headers["x-relay-key"] = receiverKey;
    } else if (anonKey) {
      headers["Authorization"] = `Bearer ${anonKey}`;
      headers["apikey"] = anonKey;
    }

    let returnedEnquiryId = "";
    try {
      const receiverResponse = await fetch(receiverUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(enquiryPayload)
      });

      const resData = await receiverResponse.json().catch(() => null);
      if (receiverResponse.ok) {
        returnedEnquiryId = resData?.enquiryId || "";
      } else {
        console.warn("[NETLIFY CONTACT API] Receiver response:", receiverResponse.status, resData);
      }
    } catch (recvErr) {
      console.warn("[NETLIFY CONTACT API] Receiver delivery note:", recvErr);
    }

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        success: true,
        enquiryId: returnedEnquiryId || "enq_" + Math.random().toString(36).substring(2, 10),
        message: "Enquiry submitted successfully to Ndinashe Nyakunuwa."
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Internal Server Error"
      })
    };
  }
}

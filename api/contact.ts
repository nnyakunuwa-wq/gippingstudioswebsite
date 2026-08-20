interface VercelRequest {
  method?: string;
  body: any;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: any) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const { honeypot } = req.body || {};
    // Anti-Spam Honeypot Protection
    if (honeypot && String(honeypot).trim() !== "") {
      return res.status(200).json({ success: true, message: "Enquiry submitted successfully." });
    }

    const clientName = (req.body.name || req.body.customerName || req.body.contactName || "").trim();
    const clientEmail = (req.body.email || req.body.customerEmail || "").trim();
    const clientDesc = (req.body.description || req.body.message || req.body.details || "").trim();
    const clientPhone = (req.body.phone || req.body.customerPhone || "").trim();
    const clientBiz = (req.body.businessName || req.body.company || "").trim();
    const clientWebsite = (req.body.website || "").trim();
    const clientService = (req.body.service || "Small Business Website (3-5 pages)").trim();
    const clientTimeframe = (req.body.timeframe || req.body.timeline || "Flexible").trim();
    const clientBudget = (req.body.budget || "Flexible").trim();
    const sourcePage = (req.body.sourcePage || "/contact").trim();
    const submittedAt = req.body.submittedAt || new Date().toISOString();

    if (!clientName) {
      return res.status(400).json({ success: false, error: "Please provide your name." });
    }
    if (!clientEmail || !clientEmail.includes("@")) {
      return res.status(400).json({ success: false, error: "Please enter a valid email address." });
    }
    if (!clientDesc) {
      return res.status(400).json({ success: false, error: "Please provide project description details or a message." });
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
        console.warn("[VERCEL CONTACT API] Receiver submission response:", receiverResponse.status, resData);
      }
    } catch (recvErr) {
      console.warn("[VERCEL CONTACT API] Receiver delivery attempt note:", recvErr);
    }

    // Optional email backup via Resend if key is configured
    const targetEmail = process.env.SENDER_EMAIL || "nnyakunuwa@gmail.com";
    if (process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: 'Gipping Studios <onboarding@resend.dev>',
          to: [targetEmail],
          replyTo: clientEmail,
          subject: `🔥 New Project Enquiry: ${clientName} (${clientBiz || 'Gipping Studios'})`,
          text: `Name: ${clientName}\nEmail: ${clientEmail}\nPhone: ${clientPhone || 'N/A'}\nBusiness: ${clientBiz || 'N/A'}\nWebsite: ${clientWebsite || 'N/A'}\nService: ${clientService}\nBudget: ${clientBudget}\nTimeframe: ${clientTimeframe}\n\nMessage:\n${clientDesc}`
        });
      } catch (emailErr) {
        console.warn("[VERCEL CONTACT API] Optional Resend email skipped/note:", emailErr);
      }
    }

    return res.status(200).json({
      success: true,
      enquiryId: returnedEnquiryId || "enq_" + Math.random().toString(36).substring(2, 10),
      message: "Enquiry submitted successfully to Ndinashe Nyakunuwa."
    });
  } catch (error) {
    console.error("Submission error:", error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Something went wrong while sending your message. Please try again."
    });
  }
}

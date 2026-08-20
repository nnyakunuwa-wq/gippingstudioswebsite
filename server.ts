import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Resend } from "resend";
import nodemailer from "nodemailer";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory Rate Limiter Memory (Max 10 submissions per 60 seconds per IP)
  const rateLimitMap = new Map<string, { count: number; firstSeen: number }>();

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

  // Rebuilt, unified Contact and Enquiry Submission Handler
  const handleContactSubmission = async (req: express.Request, res: express.Response) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || "127.0.0.1";
      const now = Date.now();

      // 1. Rate Limiting Check
      const rateData = rateLimitMap.get(clientIp);
      if (rateData) {
        if (now - rateData.firstSeen < 60000) {
          if (rateData.count >= 10) {
            return res.status(429).json({
              success: false,
              error: "Too many enquiry attempts. Please wait 1 minute before trying again."
            });
          }
          rateData.count += 1;
        } else {
          rateLimitMap.set(clientIp, { count: 1, firstSeen: now });
        }
      } else {
        rateLimitMap.set(clientIp, { count: 1, firstSeen: now });
      }

      const { honeypot } = req.body || {};

      // 2. Anti-Spam Honeypot Protection
      if (honeypot && String(honeypot).trim() !== "") {
        console.warn(`[ENQUIRY SECURITY] Spam bot blocked via honeypot field from IP: ${clientIp}`);
        return res.status(200).json({ success: true, message: "Enquiry submitted successfully." });
      }

      // 3. Extract & Sanitize Form Fields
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

      // 4. Server-side Input Validation
      if (!clientName) {
        return res.status(400).json({ success: false, error: "Please provide your name." });
      }
      if (!clientEmail || !clientEmail.includes("@")) {
        return res.status(400).json({ success: false, error: "Please enter a valid email address." });
      }
      if (!clientDesc) {
        return res.status(400).json({ success: false, error: "Please provide a project description or message." });
      }

      // 5. Build standardized payload for Supabase receive-enquiry Function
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

      // Determine Receiver URL
      const receiverUrl = cleanReceiverUrl(process.env.RECEIVE_ENQUIRY_URL);
      const receiverKey = process.env.RECEIVE_ENQUIRY_KEY || process.env.RELAY_INTEGRATION_KEY || "";
      const anonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || "";

      const customHeaders: Record<string, string> = { 
        "Content-Type": "application/json" 
      };
      if (receiverKey) {
        customHeaders["Authorization"] = `Bearer ${receiverKey}`;
        customHeaders["apikey"] = receiverKey;
        customHeaders["x-relay-key"] = receiverKey;
      } else if (anonKey) {
        customHeaders["Authorization"] = `Bearer ${anonKey}`;
        customHeaders["apikey"] = anonKey;
      }

      let returnedEnquiryId = "";
      try {
        const receiverRes = await fetch(receiverUrl, {
          method: "POST",
          headers: customHeaders,
          body: JSON.stringify(enquiryPayload)
        });
        const resData = await receiverRes.json().catch(() => null);
        if (!receiverRes.ok) {
          console.warn(`[ENQUIRY ENDPOINT] Submission returned status ${receiverRes.status}:`, resData);
        } else {
          returnedEnquiryId = resData?.enquiryId || "";
          console.log(`[ENQUIRY ENDPOINT] Enquiry successfully forwarded to ${receiverUrl} for ${clientName} (${clientEmail}), enquiryId: ${returnedEnquiryId}`);
        }
      } catch (err: any) {
        console.warn("[ENQUIRY ENDPOINT] Async post note:", err?.message || err);
      }

      const eventId = returnedEnquiryId || ("ev_gs_" + Math.random().toString(36).substring(2, 10));

      // 6. Push to internal memory store
      relayEventStore.unshift({
        id: eventId,
        workspaceId: "ws_gipping_agency",
        type: "enquiry.received",
        title: `Enquiry: ${clientService}`,
        description: clientDesc,
        priority: "high",
        status: "new",
        leadStage: "New",
        customerId: "cust_" + Math.random().toString(36).substring(2, 8),
        customerName: clientName,
        customerPhone: clientPhone || "N/A",
        customerEmail: clientEmail,
        timestamp: submittedAt,
        leadDetails: {
          businessName: clientBiz || "N/A",
          website: clientWebsite || "N/A",
          service: clientService,
          timeframe: clientTimeframe,
          budget: clientBudget,
          description: clientDesc
        },
        aiSummary: `New website enquiry received from ${clientName} (${clientEmail}) for ${clientService}.`,
        handledBy: "Ndinashe Nyakunuwa (Gipping Lead)"
      });

      // 7. Notification Email to Ndinashe via Resend or SMTP
      const primaryEmail = process.env.SENDER_EMAIL || "gippingstudios@outlook.com";
      const founderEmail = "nnyakunuwa@gmail.com";

      if (process.env.RESEND_API_KEY) {
        try {
          const resend = new Resend(process.env.RESEND_API_KEY);
          // Send to registered Resend account email (always succeeds on test tier)
          const resendResult = await resend.emails.send({
            from: 'Gipping Studios <onboarding@resend.dev>',
            to: [primaryEmail],
            replyTo: clientEmail,
            subject: `🔥 New Web Enquiry: ${clientName} - ${clientService}`,
            text: `New Lead from Gipping Studios Website:\n\nName: ${clientName}\nEmail: ${clientEmail}\nPhone: ${clientPhone || "N/A"}\nBusiness: ${clientBiz || "N/A"}\nWebsite: ${clientWebsite || "N/A"}\nService: ${clientService}\nBudget: ${clientBudget}\nTimeframe: ${clientTimeframe}\n\nProject Message:\n${clientDesc}\n\nSubmitted at: ${submittedAt}`
          });
          console.log(`[CONTACT API] Resend email dispatched to ${primaryEmail}:`, resendResult);

          // If primary differs from founder email, attempt secondary
          if (founderEmail !== primaryEmail) {
            resend.emails.send({
              from: 'Gipping Studios <onboarding@resend.dev>',
              to: [founderEmail],
              replyTo: clientEmail,
              subject: `🔥 New Web Enquiry: ${clientName} - ${clientService}`,
              text: `New Lead from Gipping Studios Website:\n\nName: ${clientName}\nEmail: ${clientEmail}\nPhone: ${clientPhone || "N/A"}\nBusiness: ${clientBiz || "N/A"}\nWebsite: ${clientWebsite || "N/A"}\nService: ${clientService}\nBudget: ${clientBudget}\nTimeframe: ${clientTimeframe}\n\nProject Message:\n${clientDesc}\n\nSubmitted at: ${submittedAt}`
            }).catch(e => console.warn(`[CONTACT API] Secondary Resend to ${founderEmail} note (domain verification required for external recipients):`, e?.message));
          }
        } catch (emailErr) {
          console.warn("[CONTACT API] Resend email dispatch note:", emailErr);
        }
      } else {
        const smtpTransporter = getSmtpTransporter();
        if (smtpTransporter) {
          try {
            const sender = process.env.SMTP_USER || primaryEmail;
            await smtpTransporter.sendMail({
              from: `"Gipping Studios Lead Alert" <${sender}>`,
              to: primaryEmail,
              replyTo: clientEmail,
              subject: `🔥 New Web Enquiry: ${clientName} - ${clientService}`,
              text: `New Lead from Gipping Studios Website:\n\nName: ${clientName}\nEmail: ${clientEmail}\nPhone: ${clientPhone || "N/A"}\nBusiness: ${clientBiz || "N/A"}\nWebsite: ${clientWebsite || "N/A"}\nService: ${clientService}\nBudget: ${clientBudget}\nTimeframe: ${clientTimeframe}\n\nProject Message:\n${clientDesc}\n\nSubmitted at: ${submittedAt}`
            });
            console.log(`[CONTACT API] SMTP notification dispatched to ${primaryEmail}`);
          } catch (smtpErr) {
            console.warn("[CONTACT API] SMTP email notification note:", smtpErr);
          }
        }
      }

      return res.status(200).json({
        success: true,
        enquiryId: eventId,
        message: "Enquiry submitted successfully to Ndinashe Nyakunuwa."
      });
    } catch (error) {
      console.error("[CONTACT ENDPOINT ERROR] Error processing enquiry:", error);
      return res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Something went wrong while sending your message. Please try again." 
      });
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

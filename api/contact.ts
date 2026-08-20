interface VercelRequest {
  method?: string;
  body: any;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: any) => void;
  setHeader?: (name: string, value: string) => void;
}

const allowedOrigin = 'https://gippingstudios.vercel.app';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const body = req.body || {};
    const honeypot = body.honeypot;

    if (honeypot && String(honeypot).trim() !== '') {
      return res.status(200).json({ success: true, message: 'Enquiry received.' });
    }

    const clientName = String(body.name || body.customerName || body.contactName || '').trim().slice(0, 150);
    const clientEmail = String(body.email || body.customerEmail || '').trim().toLowerCase().slice(0, 254);
    const clientDesc = String(body.description || body.message || body.details || '').trim().slice(0, 10000);
    const clientPhone = String(body.phone || body.customerPhone || '').trim().slice(0, 80);
    const clientBiz = String(body.businessName || body.company || '').trim().slice(0, 200);
    const clientWebsite = String(body.website || '').trim().slice(0, 500);
    const clientService = String(body.service || 'Not specified').trim().slice(0, 200);
    const clientTimeframe = String(body.timeframe || body.timeline || 'Flexible').trim().slice(0, 150);
    const clientBudget = String(body.budget || 'Flexible').trim().slice(0, 150);

    if (!clientName) return res.status(400).json({ success: false, error: 'Please provide your name.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    }
    if (!clientDesc) return res.status(400).json({ success: false, error: 'Please provide project description details or a message.' });

    const relayUrl = (process.env.RELAY_INGEST_URL || 'https://relaybygippingstudios.netlify.app/.netlify/functions/receive-enquiry').trim();
    const relayKey = (process.env.RELAY_INTEGRATION_KEY || '').trim();

    if (!relayKey) {
      console.error('[GIPPING] RELAY_INTEGRATION_KEY is not configured');
      return res.status(500).json({ success: false, error: 'Lead delivery is not configured.' });
    }

    const enquiryPayload = {
      name: clientName,
      email: clientEmail,
      message: clientDesc,
      description: clientDesc,
      phone: clientPhone,
      businessName: clientBiz,
      website: clientWebsite,
      service: clientService,
      timeframe: clientTimeframe,
      budget: clientBudget,
      sourcePage: 'https://gippingstudios.vercel.app/contact',
      form_name: 'Gipping Studios Website Form',
      submittedAt: new Date().toISOString(),
    };

    const relayResponse = await fetch(relayUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-relay-key': relayKey,
      },
      body: JSON.stringify(enquiryPayload),
    });

    const relayData = await relayResponse.json().catch(() => null);

    if (!relayResponse.ok || !relayData?.success) {
      console.error('[GIPPING] Relay delivery failed:', relayResponse.status, relayData);
      return res.status(502).json({
        success: false,
        error: 'We could not deliver your enquiry. Please try again.',
      });
    }

    // Optional email notification; failure here must not invalidate a successfully stored Relay lead.
    if (process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: 'Gipping Studios <onboarding@resend.dev>',
          to: [process.env.SENDER_EMAIL || 'gippingstudios@outlook.com'],
          replyTo: clientEmail,
          subject: `New Project Enquiry: ${clientName}`,
          text: `Name: ${clientName}\nEmail: ${clientEmail}\nPhone: ${clientPhone || 'N/A'}\nBusiness: ${clientBiz || 'N/A'}\nWebsite: ${clientWebsite || 'N/A'}\nService: ${clientService}\nBudget: ${clientBudget}\nTimeframe: ${clientTimeframe}\n\nMessage:\n${clientDesc}`,
        });
      } catch (emailErr) {
        console.warn('[GIPPING] Optional email notification failed:', emailErr);
      }
    }

    return res.status(201).json({
      success: true,
      enquiryId: relayData.enquiryId,
      message: 'Enquiry submitted successfully.',
    });
  } catch (error) {
    console.error('[GIPPING] Submission error:', error);
    return res.status(500).json({
      success: false,
      error: 'Something went wrong while sending your message. Please try again.',
    });
  }
}

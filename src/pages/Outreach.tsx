import { useState } from "react";
import { Copy, Check, ExternalLink, Mail, Sparkles, Send, Eye, Code, FileText, Smartphone, Monitor } from "lucide-react";

export function Outreach({ embedded = false }: { embedded?: boolean } = {}) {
  const [recipientName, setRecipientName] = useState("Local Business Owner");
  const [businessName, setBusinessName] = useState("Suffolk Local Business");
  const [websiteUrl, setWebsiteUrl] = useState("gippingstudios.vercel.app");
  const [sampleUrl, setSampleUrl] = useState("");
  const [senderName, setSenderName] = useState("Ndinashe Nyakunuwa");
  const [senderTitle, setSenderTitle] = useState("Founder, Gipping Studios");
  
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedSubject, setCopiedSubject] = useState(false);
  const [activeView, setActiveView] = useState<"preview" | "code">("preview");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");

  const emailSubject = `Free Website Sample for ${businessName} - Gipping Studios`;

  // Standard production-ready inline HTML email template
  const generatedHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Free Website Sample for ${businessName}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F8F6F0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; color: #0F172A;">
  <!-- Outer Wrapper -->
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F8F6F0; padding: 40px 10px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border: 2px solid #0F172A; box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);">
          
          <!-- Top Navy Header Banner -->
          <tr>
            <td style="background-color: #0F172A; padding: 32px 36px; text-align: left;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <!-- Amber Badge -->
                    <span style="background-color: #F59E0B; color: #0F172A; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 11px; font-weight: 800; text-transform: uppercase; padding: 5px 12px; letter-spacing: 1px; display: inline-block;">GIPPING STUDIOS</span>
                    <h1 style="color: #ffffff; font-size: 22px; font-weight: 900; text-transform: uppercase; letter-spacing: -0.5px; margin: 14px 0 4px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">PROPOSAL FOR ${businessName.toUpperCase()}</h1>
                    <p style="color: #94A3B8; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; margin: 0; text-transform: uppercase; letter-spacing: 0.5px;">Stowmarket &bull; Suffolk &bull; Custom Web Design</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Email Content -->
          <tr>
            <td style="padding: 36px 36px 28px 36px; color: #0F172A; font-size: 15px; line-height: 1.6;">
              
              <!-- Greeting -->
              <p style="margin: 0 0 18px 0; font-size: 16px; font-weight: 700; color: #0F172A;">
                Hi ${recipientName},
              </p>

              <!-- Intro Paragraph -->
              <p style="margin: 0 0 16px 0; color: #334155;">
                My name’s <strong>Ndinashe</strong>. I’m 14 years old and from Suffolk, and I recently started <strong>Gipping Studios</strong> because I wanted to use my web design skills to help businesses in my local community.
              </p>

              <!-- Business Specific Mention -->
              <p style="margin: 0 0 20px 0; color: #334155;">
                I came across <strong>${businessName}</strong> and noticed you mainly use Facebook and don’t currently have your own website. I’d genuinely love to help with that.
              </p>

              <!-- Free Sample Feature Callout Box -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #FAF8F5; border: 2px solid #0F172A; margin: 24px 0; padding: 22px;">
                <tr>
                  <td>
                    <span style="background-color: #0F172A; color: #F59E0B; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; font-weight: 800; text-transform: uppercase; padding: 3px 8px; letter-spacing: 1px; display: inline-block; margin-bottom: 10px;">100% FREE PROPOSAL</span>
                    <h2 style="margin: 0 0 8px 0; font-size: 17px; font-weight: 800; color: #0F172A; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">No Cost, No Risk, No Commitment</h2>
                    <p style="margin: 0 0 12px 0; font-size: 14px; color: #334155; line-height: 1.5;">
                      I’m currently building my portfolio, so I’d like to design a <strong>website sample for ${businessName} completely free of charge</strong>. You don’t have to commit to anything or pay anything for me to make it. I’ll build the sample, send it over, and you can simply have a look.
                    </p>
                    <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.5;">
                      If you love it and want to use it as your actual website, we can talk about taking it further. If not, absolutely no worries!
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Link Section -->
              <p style="margin: 0 0 20px 0; color: #334155;">
                You can see more about me and view some of my recent work here:
              </p>

              <!-- CTA Button -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 28px;">
                <tr>
                  <td align="center">
                    <a href="https://${websiteUrl}" target="_blank" style="display: inline-block; background-color: #F59E0B; color: #0F172A; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 13px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; padding: 14px 28px; text-decoration: none; border: 2px solid #0F172A; box-shadow: 4px 4px 0px #0F172A;">
                      Gipping Studios Showcase &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              ${sampleUrl ? `
              <!-- Optional Sample Link Callout -->
              <div style="background-color: #EFF6FF; border: 1px border #BFDBFE; padding: 14px; margin-bottom: 24px; text-align: center;">
                <p style="margin: 0; font-size: 13px; color: #1E40AF;">
                  <strong>Custom Sample Draft Link:</strong> <a href="${sampleUrl}" style="color: #1D4ED8; font-weight: bold; text-decoration: underline;">${sampleUrl}</a>
                </p>
              </div>
              ` : ''}

              <!-- Personal Note -->
              <p style="margin: 0 0 20px 0; color: #334155; line-height: 1.6;">
                Being 14, I know I’m probably not the person you’d normally expect an email like this from! But I’m serious about what I do, and I’d really appreciate the opportunity to show you what I can create rather than asking you to take my word for it.
              </p>

              <p style="margin: 0 0 24px 0; color: #334155;">
                Thanks for taking the time to read this.
              </p>

              <!-- Sign-off Block -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border-top: 1px solid #E2E8F0; padding-top: 20px;">
                <tr>
                  <td>
                    <p style="margin: 0 0 4px 0; font-size: 15px; font-weight: 700; color: #0F172A;">Kind regards,</p>
                    <p style="margin: 0 0 2px 0; font-size: 16px; font-weight: 800; color: #0F172A;">${senderName}</p>
                    <p style="margin: 0 0 6px 0; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; color: #F59E0B; font-weight: 800; text-transform: uppercase;">${senderTitle}</p>
                    <p style="margin: 0; font-size: 13px; color: #64748B;">Stowmarket, Suffolk, UK &bull; <a href="https://${websiteUrl}" style="color: #0F172A; font-weight: 600; text-decoration: underline;">${websiteUrl}</a></p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer Bar -->
          <tr>
            <td style="background-color: #0F172A; padding: 22px 36px; text-align: center; border-top: 1px solid #1E293B;">
              <p style="margin: 0 0 4px 0; color: #ffffff; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; font-weight: bold;">GIPPING STUDIOS WEB DEVELOPMENT</p>
              <p style="margin: 0; color: #64748B; font-size: 12px;">Supporting local Suffolk businesses with high-quality web design</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  // Clean plain text version
  const generatedText = `Hi ${recipientName},

My name’s Ndinashe. I’m 14 years old and from Suffolk, and I recently started Gipping Studios because I wanted to use my web design skills to help businesses in my local community.

I came across ${businessName} and noticed you mainly use Facebook and don’t currently have your own website. I’d genuinely love to help with that.

I’m currently building my portfolio, so I’d like to design a website sample for ${businessName} completely free of charge. You don’t have to commit to anything or pay anything for me to make it. I’ll build the sample, send it over, and you can simply have a look.

If you love it and want to use it as your actual website, we can talk about taking it further. If not, absolutely no worries.

You can see more about me and some of my work here:
Gipping Studios - https://${websiteUrl}
${sampleUrl ? `Custom Sample Link: ${sampleUrl}\n` : ''}
Being 14, I know I’m probably not the person you’d normally expect an email like this from! But I’m serious about what I do, and I’d really appreciate the opportunity to show you what I can create rather than asking you to take my word for it.

Thanks for taking the time to read this.

Kind regards,
${senderName}
${senderTitle}
Stowmarket, Suffolk, UK`;

  const copyToClipboard = async (text: string, type: "html" | "text" | "subject") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "html") {
        setCopiedHtml(true);
        setTimeout(() => setCopiedHtml(false), 2500);
      } else if (type === "text") {
        setCopiedText(true);
        setTimeout(() => setCopiedText(false), 2500);
      } else {
        setCopiedSubject(true);
        setTimeout(() => setCopiedSubject(false), 2500);
      }
    } catch (e) {
      console.error(e);
      alert("Failed to copy automatically. Please copy manually.");
    }
  };

  return (
    <div className={embedded ? "p-0 text-brand-navy flex-grow" : "pt-32 pb-20 px-6 md:px-12 bg-brand-bg text-brand-navy flex-grow"}>
      <div className="max-w-[1400px] mx-auto">
        
        {/* Top Title Banner */}
        <div className="mb-12 border-b-2 border-brand-navy pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500 text-brand-navy font-mono text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gipping Studios Outreach System</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tighter">
              CLIENT OUTREACH EMAIL TEMPLATE
            </h1>
            <p className="font-mono text-sm uppercase tracking-wider text-brand-navy/70 mt-2 max-w-2xl">
              Customized cold email template for reaching out to local Suffolk businesses with a free website proposal.
            </p>
          </div>

          {/* Direct Copy Buttons Bar */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => copyToClipboard(emailSubject, "subject")}
              className="px-4 py-2.5 bg-white border-2 border-brand-navy font-mono text-xs font-extrabold uppercase tracking-wider hover:bg-slate-100 transition-colors flex items-center gap-2 shadow-sm"
            >
              {copiedSubject ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-brand-navy" />}
              <span>{copiedSubject ? "Subject Copied!" : "Copy Subject"}</span>
            </button>

            <button
              onClick={() => copyToClipboard(generatedHtml, "html")}
              className="px-5 py-2.5 bg-amber-500 text-brand-navy border-2 border-brand-navy font-mono text-xs font-extrabold uppercase tracking-widest hover:bg-amber-400 transition-colors flex items-center gap-2 shadow-md"
            >
              {copiedHtml ? <Check className="w-4 h-4 text-brand-navy" /> : <Code className="w-4 h-4" />}
              <span>{copiedHtml ? "HTML Copied!" : "Copy HTML Email Code"}</span>
            </button>

            <button
              onClick={() => copyToClipboard(generatedText, "text")}
              className="px-4 py-2.5 bg-brand-navy text-white border-2 border-brand-navy font-mono text-xs font-extrabold uppercase tracking-wider hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-sm"
            >
              {copiedText ? <Check className="w-4 h-4 text-emerald-400" /> : <FileText className="w-4 h-4" />}
              <span>{copiedText ? "Plain Text Copied!" : "Copy Plain Text"}</span>
            </button>
          </div>
        </div>

        {/* Main Workspace Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-4 bg-white border-2 border-brand-navy p-6 shadow-[6px_6px_0px_#0F172A] space-y-6">
            <div className="border-b-2 border-brand-navy pb-4 flex items-center justify-between">
              <h2 className="font-extrabold uppercase text-lg tracking-tight flex items-center gap-2">
                <span className="w-3 h-3 bg-amber-500 inline-block"></span>
                <span>Customize Recipient</span>
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-bold">Ndinashe Outreach</span>
            </div>

            <div className="space-y-4 font-mono text-xs uppercase font-bold">
              <div>
                <label className="block mb-1.5 text-brand-navy">Client Name / Contact Person</label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Sarah / Business Owner"
                  className="w-full p-3 border-2 border-brand-navy bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-sans font-medium"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-brand-navy">Business Name</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Stowmarket Bakery"
                  className="w-full p-3 border-2 border-brand-navy bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-sans font-medium"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-brand-navy">Website Portfolio URL</label>
                <input
                  type="text"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="gippingstudios.vercel.app"
                  className="w-full p-3 border-2 border-brand-navy bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-sans font-medium"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-brand-navy">Custom Sample Draft Link (Optional)</label>
                <input
                  type="text"
                  value={sampleUrl}
                  onChange={(e) => setSampleUrl(e.target.value)}
                  placeholder="https://gippingstudios.vercel.app/sample-demo"
                  className="w-full p-3 border-2 border-brand-navy bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-sans font-medium"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-4">
                <span className="block text-amber-600 font-extrabold tracking-wider">Sender Information</span>
                <div>
                  <label className="block mb-1 text-slate-600 text-[11px]">Your Name</label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full p-2.5 border-2 border-brand-navy bg-slate-50 text-sm font-sans font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-slate-600 text-[11px]">Your Title</label>
                  <input
                    type="text"
                    value={senderTitle}
                    onChange={(e) => setSenderTitle(e.target.value)}
                    className="w-full p-2.5 border-2 border-brand-navy bg-slate-50 text-sm font-sans font-medium"
                  />
                </div>
              </div>

            </div>

            {/* Quick Tips Box */}
            <div className="p-4 bg-amber-50 border-2 border-amber-400 font-sans text-xs text-brand-navy space-y-2">
              <p className="font-bold flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-amber-900">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>How to send in Gmail / Outlook:</span>
              </p>
              <ol className="list-decimal pl-4 space-y-1 text-slate-700">
                <li>Click <strong>Copy HTML Email Code</strong> or <strong>Copy Plain Text</strong>.</li>
                <li>In Gmail, enable standard HTML pasting or use plain text mode.</li>
                <li>Add a personal message if you spoke with them on Facebook first.</li>
              </ol>
            </div>
          </div>

          {/* Right Column: Live Email Preview & Code Toggle */}
          <div className="lg:col-span-8 bg-white border-2 border-brand-navy p-6 shadow-[6px_6px_0px_#0F172A] space-y-6">
            
            {/* Control Bar: View Mode + Device Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-brand-navy pb-4">
              
              {/* Tab Toggle: Preview vs Raw HTML */}
              <div className="flex items-center gap-2 bg-slate-100 p-1 border border-brand-navy font-mono text-xs">
                <button
                  onClick={() => setActiveView("preview")}
                  className={`px-4 py-2 font-extrabold uppercase tracking-wider flex items-center gap-2 transition-all ${
                    activeView === "preview" ? "bg-amber-500 text-brand-navy shadow-sm" : "text-slate-600 hover:text-brand-navy"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Visual Preview</span>
                </button>
                <button
                  onClick={() => setActiveView("code")}
                  className={`px-4 py-2 font-extrabold uppercase tracking-wider flex items-center gap-2 transition-all ${
                    activeView === "code" ? "bg-brand-navy text-white shadow-sm" : "text-slate-600 hover:text-brand-navy"
                  }`}
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>Raw HTML Source</span>
                </button>
              </div>

              {/* Device Toggle for Preview */}
              {activeView === "preview" && (
                <div className="flex items-center gap-2 bg-slate-100 p-1 border border-slate-300 font-mono text-xs">
                  <button
                    onClick={() => setPreviewDevice("desktop")}
                    className={`px-3 py-1.5 font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                      previewDevice === "desktop" ? "bg-white text-brand-navy border border-brand-navy shadow-xs" : "text-slate-500"
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop View</span>
                  </button>
                  <button
                    onClick={() => setPreviewDevice("mobile")}
                    className={`px-3 py-1.5 font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                      previewDevice === "mobile" ? "bg-white text-brand-navy border border-brand-navy shadow-xs" : "text-slate-500"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile View</span>
                  </button>
                </div>
              )}

            </div>

            {/* Email Subject Bar */}
            <div className="p-3 bg-slate-100 border border-slate-300 flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-2 truncate">
                <span className="font-bold text-slate-500 uppercase">SUBJECT:</span>
                <span className="font-extrabold text-brand-navy truncate">{emailSubject}</span>
              </div>
              <button
                onClick={() => copyToClipboard(emailSubject, "subject")}
                className="text-[11px] text-amber-600 hover:underline uppercase font-bold flex-shrink-0"
              >
                {copiedSubject ? "Copied" : "Copy Subject"}
              </button>
            </div>

            {/* Content Display Area */}
            {activeView === "preview" ? (
              <div className="flex justify-center bg-slate-200/70 p-4 md:p-8 border-2 border-dashed border-slate-300 min-h-[600px] overflow-x-auto">
                <div
                  className={`transition-all duration-300 bg-white shadow-xl ${
                    previewDevice === "mobile" ? "w-[375px]" : "w-full max-w-[620px]"
                  }`}
                >
                  <div
                    dangerouslySetInnerHTML={{ __html: generatedHtml }}
                    className="w-full overflow-hidden"
                  />
                </div>
              </div>
            ) : (
              <div className="relative">
                <textarea
                  readOnly
                  value={generatedHtml}
                  rows={25}
                  className="w-full p-4 font-mono text-xs bg-slate-900 text-amber-400 border-2 border-brand-navy focus:outline-none leading-relaxed"
                />
                <button
                  onClick={() => copyToClipboard(generatedHtml, "html")}
                  className="absolute top-4 right-4 px-4 py-2 bg-amber-500 text-brand-navy font-mono text-xs font-extrabold uppercase hover:bg-amber-400 transition-colors shadow-md flex items-center gap-1.5"
                >
                  {copiedHtml ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedHtml ? "Copied!" : "Copy Code"}</span>
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

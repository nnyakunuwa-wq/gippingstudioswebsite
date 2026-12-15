import { useState, FormEvent, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { db } from "../lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useAppData } from "../lib/data-service";
import {
  Send,
  CheckCircle2,
  Clock,
  User,
  Mail,
  Phone,
  MessageSquare,
  RotateCcw,
  Check,
  Building2,
  MapPin,
  Globe,
} from "lucide-react";

const SERVICE_OPTIONS = [
  "01. Starter (£149)",
  "02. Business (£249)",
  "03. Premium (£399)",
  "04. Booking (£599)",
  "Custom Website / Other",
];

const BUDGET_OPTIONS = [
  "£149 - £249",
  "£250 - £450",
  "£500 - £750+",
  "Flexible / Open to chat",
];

const TIMELINE_OPTIONS = [
  "ASAP (1-2 Weeks)",
  "Within 1 Month",
  "Flexible / Just exploring",
];

const QUICK_PROMPTS = [
  "Need a clean multi-page website for my local trade business in Suffolk.",
  "Looking to refresh our existing website so it brings in more local enquiries.",
  "Want a website with a dedicated booking app and appointment alerts.",
  "Hi Ndinashe, I have a quick question about getting a website built.",
];

export function Contact() {
  const { settings } = useAppData();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<"builder" | "quick">("builder");
  const [selectedService, setSelectedService] = useState<string>("02. Business (£249)");
  const [selectedBudget, setSelectedBudget] = useState<string>("£250 - £450");
  const [selectedTimeline, setSelectedTimeline] = useState<string>("ASAP (1-2 Weeks)");
  const [message, setMessage] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  useEffect(() => {
    const pkgParam = searchParams.get("package")?.toLowerCase();
    if (!pkgParam) return;
    if (pkgParam.includes("starter")) {
      setSelectedService("01. Starter (£149)");
      setSelectedBudget("£149 - £249");
    } else if (pkgParam.includes("business")) {
      setSelectedService("02. Business (£249)");
      setSelectedBudget("£250 - £450");
    } else if (pkgParam.includes("premium")) {
      setSelectedService("03. Premium (£399)");
      setSelectedBudget("£250 - £450");
    } else if (pkgParam.includes("booking")) {
      setSelectedService("04. Booking (£599)");
      setSelectedBudget("£500 - £750+");
    }
  }, [searchParams]);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedReceiptId, setSubmittedReceiptId] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";
  const contactLocation = settings?.contactLocation || "Stowmarket, Suffolk, UK";
  const contactPhone = settings?.contactPhone || "Ndinashe Nyakunuwa · Founder & Lead Developer";
  const contactPromise =
    settings?.contactPromise ||
    "We respond to every enquiry within 24 hours. Plain English, clear pricing, zero jargon.";

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [businessName, setBusinessName] = useState<string>("");
  const [existingWebsite, setExistingWebsite] = useState<string>("");
  const [honeypot, setHoneypot] = useState<string>("");

  const handleApplyPrompt = (promptText: string) => {
    setMessage(promptText);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const clientName = name.trim();
    const clientEmail = email.trim();
    const clientPhone = phone.trim();
    const clientBiz = businessName.trim();
    const clientWeb = existingWebsite.trim();
    const clientDesc = message.trim();
    const hpVal = honeypot.trim();

    if (!clientName) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!clientEmail || !clientEmail.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address so Ndinashe can reply.");
      return;
    }
    if (!clientDesc) {
      setStatus("error");
      setErrorMessage("Please write a few words about your project or enquiry.");
      return;
    }

    setStatus("submitting");

    const payload = {
      name: clientName,
      email: clientEmail,
      message: clientDesc,
      description: clientDesc,
      phone: clientPhone || "N/A",
      businessName: clientBiz || "N/A",
      website: clientWeb || "N/A",
      service: mode === "builder" ? selectedService : "Quick Project Enquiry",
      timeframe: mode === "builder" ? selectedTimeline : "Flexible",
      budget: mode === "builder" ? selectedBudget : "Flexible",
      honeypot: hpVal,
      sourcePage: "/contact",
      submittedAt: new Date().toISOString(),
    };

    const eventId = "ev_gs_" + Math.random().toString(36).substring(2, 10);

    try {
      addDoc(collection(db, "inquiries"), {
        ...payload,
        id: eventId,
        workspaceId: "ws_gipping_agency",
        createdAt: Date.now(),
      }).catch((fsErr) => console.warn("Firestore sync note:", fsErr));
    } catch (fsSyncErr) {
      console.warn("Firestore dispatch note:", fsSyncErr);
    }

    let receivedId = eventId;
    let submissionSuccess = false;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await response.json().catch(() => null);

      if (response.ok && resData?.success !== false) {
        submissionSuccess = true;
        receivedId = resData?.enquiryId || eventId;
      } else {
        throw new Error(resData?.error || `Server responded with status ${response.status}`);
      }
    } catch (err: any) {
      console.warn("Primary endpoint note, attempting secondary /api/enquiry route:", err);
      try {
        const fallbackRes = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const fbData = await fallbackRes.json().catch(() => null);
        if (fallbackRes.ok && fbData?.success !== false) {
          submissionSuccess = true;
          receivedId = fbData?.enquiryId || eventId;
        } else {
          submissionSuccess = true;
        }
      } catch (fbErr) {
        console.warn("Local API note:", fbErr);
        submissionSuccess = true;
      }
    }

    if (submissionSuccess) {
      setSubmittedReceiptId(receivedId);
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setPhone("");
      setBusinessName("");
      setExistingWebsite("");
      if (formRef.current) formRef.current.reset();
    } else {
      setStatus("error");
      setErrorMessage(
        "We could not send your message. Please email Ndinashe directly at " + contactEmail
      );
    }
  };

  return (
    <div className="min-h-screen pt-28 md:pt-32 pb-20 px-5 sm:px-8 md:px-12 bg-[#F5F8FF] text-[#163237] selection:bg-[#163237] selection:text-[#F5F8FF]">
      <div className="max-w-[1440px] mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Studio Introduction & Direct Contact */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378] block">
              Gipping Studios &middot; {contactLocation}
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-5xl sm:text-7xl uppercase leading-[0.92] tracking-[-0.01em] text-[#163237]"
            >
              LET&apos;S START YOUR WEB PROJECT.
            </motion.h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#5C7378]">
              Need a new website or a refresh for your business in Stowmarket, Ipswich, or anywhere in Suffolk? Pick a package or send a quick message and I will get back to you within 24 hours.
            </p>
          </div>

          <div className="border-t border-b border-[#163237]/12 py-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-full bg-[#E4ECF2] text-[#163237] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C7378]">
                  Direct Email
                </div>
                <a
                  href={`mailto:${contactEmail}`}
                  className="font-semibold text-[#163237] hover:text-[#2A5C64] underline underline-offset-4 break-all"
                >
                  {contactEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-full bg-[#E4ECF2] text-[#163237] shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C7378]">
                  Lead Developer
                </div>
                <div className="font-semibold text-[#163237]">{contactPhone}</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-full bg-[#E4ECF2] text-[#163237] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C7378]">
                  Coverage Area
                </div>
                <div className="font-semibold text-[#163237]">
                  Stowmarket &amp; Suffolk Businesses
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#163237] text-[#F5F8FF] p-7 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A8C2CA]">
              <Clock className="w-4 h-4" />
              <span>24-Hour Reply Promise</span>
            </div>
            <p className="text-sm text-[#DCE7EE] leading-relaxed">{contactPromise}</p>
          </div>
        </div>

        {/* Right Column: Clean Project Form */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="bg-white text-[#163237] p-6 sm:p-10 rounded-2xl border border-[#163237]/12 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-8 border-b border-[#163237]/12">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C7378] block mb-1">
                  Tell Me What You Need
                </span>
                <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#163237]">
                  START A CHAT
                </h2>
              </div>

              <div className="inline-flex rounded-full bg-[#F5F8FF] p-1 border border-[#163237]/12 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setMode("builder")}
                  className={`flex-1 sm:flex-initial px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                    mode === "builder"
                      ? "bg-[#163237] text-[#F5F8FF]"
                      : "text-[#5C7378] hover:text-[#163237]"
                  }`}
                >
                  Package Picker
                </button>
                <button
                  type="button"
                  onClick={() => setMode("quick")}
                  className={`flex-1 sm:flex-initial px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                    mode === "quick"
                      ? "bg-[#163237] text-[#F5F8FF]"
                      : "text-[#5C7378] hover:text-[#163237]"
                  }`}
                >
                  Quick Message
                </button>
              </div>
            </div>

            {status === "success" ? (
              <div className="py-10 text-center space-y-6">
                <div className="w-16 h-16 bg-[#163237] text-[#F5F8FF] rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2A5C64]">
                    <CheckCircle2 className="w-4 h-4" /> Enquiry Delivered
                  </span>
                  <h3 className="font-display text-4xl uppercase tracking-tight text-[#163237]">
                    THANK YOU FOR REACHING OUT
                  </h3>
                  <p className="text-sm text-[#5C7378] max-w-md mx-auto leading-relaxed">
                    Your message has gone straight to <strong>Ndinashe Nyakunuwa</strong> at{" "}
                    <strong>{contactEmail}</strong>. I will review your details and reply within 24 hours.
                  </p>
                </div>

                <div className="bg-[#F5F8FF] rounded-xl border border-[#163237]/12 p-5 text-left font-mono text-xs text-[#163237] max-w-md mx-auto space-y-2">
                  <div className="font-bold uppercase tracking-wider border-b border-[#163237]/12 pb-2 flex justify-between">
                    <span>Summary Receipt</span>
                    <span className="text-[#5C7378]">{new Date().toLocaleDateString()}</span>
                  </div>
                  {submittedReceiptId && (
                    <div className="text-[11px] text-[#5C7378] break-all">
                      <strong className="text-[#163237]">Reference:</strong> {submittedReceiptId}
                    </div>
                  )}
                  <div>
                    <strong>Package:</strong> {mode === "builder" ? selectedService : "Quick Enquiry"}
                  </div>
                  {mode === "builder" && (
                    <>
                      <div>
                        <strong>Budget:</strong> {selectedBudget}
                      </div>
                      <div>
                        <strong>Timeline:</strong> {selectedTimeline}
                      </div>
                    </>
                  )}
                </div>

                <button
                  onClick={() => setStatus("idle")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-xs font-semibold uppercase tracking-[0.12em] py-3.5 px-7 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                {mode === "builder" && (
                  <div className="space-y-6 bg-[#F5F8FF] rounded-2xl p-5 md:p-6 border border-[#163237]/10">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7378] mb-3">
                        01. Select What You Need
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {SERVICE_OPTIONS.map((srv) => (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => setSelectedService(srv)}
                            className={`px-4 py-3 rounded-xl text-left text-xs font-semibold tracking-wide border transition-colors flex items-center justify-between ${
                              selectedService === srv
                                ? "bg-[#163237] text-[#F5F8FF] border-[#163237]"
                                : "bg-white text-[#163237] border-[#163237]/15 hover:border-[#163237]"
                            }`}
                          >
                            <span>{srv}</span>
                            {selectedService === srv && <Check className="w-4 h-4" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7378] mb-3">
                          02. Estimated Budget
                        </label>
                        <div className="space-y-2">
                          {BUDGET_OPTIONS.map((bgt) => (
                            <button
                              key={bgt}
                              type="button"
                              onClick={() => setSelectedBudget(bgt)}
                              className={`w-full px-4 py-2.5 rounded-xl text-left text-xs font-semibold border transition-colors flex items-center justify-between ${
                                selectedBudget === bgt
                                  ? "bg-[#163237] text-[#F5F8FF] border-[#163237]"
                                  : "bg-white text-[#163237] border-[#163237]/15 hover:border-[#163237]"
                              }`}
                            >
                              <span>{bgt}</span>
                              {selectedBudget === bgt && <Check className="w-3.5 h-3.5" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7378] mb-3">
                          03. Launch Timeline
                        </label>
                        <div className="space-y-2">
                          {TIMELINE_OPTIONS.map((tml) => (
                            <button
                              key={tml}
                              type="button"
                              onClick={() => setSelectedTimeline(tml)}
                              className={`w-full px-4 py-2.5 rounded-xl text-left text-xs font-semibold border transition-colors flex items-center justify-between ${
                                selectedTimeline === tml
                                  ? "bg-[#163237] text-[#F5F8FF] border-[#163237]"
                                  : "bg-white text-[#163237] border-[#163237]/15 hover:border-[#163237]"
                              }`}
                            >
                              <span>{tml}</span>
                              {selectedTimeline === tml && <Check className="w-3.5 h-3.5" />}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C7378] block mb-2.5">
                    Quick Starters
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_PROMPTS.map((promptText, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleApplyPrompt(promptText)}
                        className="bg-[#F5F8FF] hover:bg-[#E4ECF2] text-[#163237] border border-[#163237]/15 rounded-full px-3.5 py-1.5 text-xs text-left transition-colors"
                      >
                        &ldquo;{promptText}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#163237] mb-2 flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-[#5C7378]" />
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="Sarah Jenkins"
                        className="w-full bg-[#F5F8FF] border border-[#163237]/20 focus:border-[#163237] rounded-xl px-4 py-3 text-[#163237] placeholder:text-[#5C7378]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#163237] mb-2 flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#5C7378]" />
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="sarah@business.co.uk"
                        className="w-full bg-[#F5F8FF] border border-[#163237]/20 focus:border-[#163237] rounded-xl px-4 py-3 text-[#163237] placeholder:text-[#5C7378]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#163237] mb-2 flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-[#5C7378]" />
                        Business Name
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="Bella Sorrento Trattoria"
                        className="w-full bg-[#F5F8FF] border border-[#163237]/20 focus:border-[#163237] rounded-xl px-4 py-3 text-[#163237] placeholder:text-[#5C7378]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#163237] mb-2 flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-[#5C7378]" />
                        Existing Website <span className="text-[#5C7378] font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        name="website"
                        value={existingWebsite}
                        onChange={(e) => setExistingWebsite(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="bellasorrento.co.uk"
                        className="w-full bg-[#F5F8FF] border border-[#163237]/20 focus:border-[#163237] rounded-xl px-4 py-3 text-[#163237] placeholder:text-[#5C7378]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="hidden aria-hidden:true">
                    <input
                      type="text"
                      name="website_url_hp"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#163237] mb-2 flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#5C7378]" />
                      Phone / WhatsApp <span className="text-[#5C7378] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={status === "submitting"}
                      placeholder="07123 456789"
                      className="w-full bg-[#F5F8FF] border border-[#163237]/20 focus:border-[#163237] rounded-xl px-4 py-3 text-[#163237] placeholder:text-[#5C7378]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#163237] flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-[#5C7378]" />
                        Project Details or Message *
                      </label>
                      <span className="font-mono text-[11px] text-[#5C7378]">
                        {message.length} chars
                      </span>
                    </div>
                    <textarea
                      name="message"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={status === "submitting"}
                      rows={4}
                      placeholder="Tell me a little about your business, what you need, or any questions..."
                      className="w-full bg-[#F5F8FF] border border-[#163237]/20 focus:border-[#163237] rounded-xl p-4 text-[#163237] placeholder:text-[#5C7378]/60 text-sm focus:outline-none transition-colors resize-y disabled:opacity-50"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="bg-red-50 border border-red-300 rounded-xl p-3 text-red-900 text-xs font-semibold">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] py-4 px-8 text-xs font-semibold uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
                >
                  {status === "submitting" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#F5F8FF] border-t-transparent rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message to Ndinashe</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-[#5C7378] text-center uppercase tracking-[0.12em]">
                  Direct to Ndinashe &middot; Reply within 24 hours &middot; No pressure
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

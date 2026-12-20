import { useState, FormEvent, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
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
  FileText,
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
  const [subject, setSubject] = useState<string>("");
  const [existingWebsite, setExistingWebsite] = useState<string>("");
  const [honeypot, setHoneypot] = useState<string>("");

  const handleApplyPrompt = (promptText: string) => {
    setMessage(promptText);
    if (!subject.trim()) {
      setSubject("New Website Enquiry");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    setErrorMessage("");

    const fullName = name.trim();
    const clientEmail = email.trim().toLowerCase();
    const clientPhone = phone.trim();
    const clientBiz = businessName.trim();
    const clientWeb = existingWebsite.trim();
    const effectiveSubject =
      subject.trim() ||
      (mode === "builder" ? `${selectedService} Enquiry` : "Quick Project Enquiry");
    const rawMessage = message.trim();

    if (fullName.length < 2 || fullName.length > 160) {
      setStatus("error");
      setErrorMessage("Please enter your full name (2 to 160 characters).");
      return;
    }
    if (
      !clientEmail ||
      clientEmail.length > 200 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)
    ) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address so Ndinashe can reply.");
      return;
    }
    if (clientBiz.length > 160) {
      setStatus("error");
      setErrorMessage("Business name must be 160 characters or fewer.");
      return;
    }
    if (clientPhone.length > 60) {
      setStatus("error");
      setErrorMessage("Phone number must be 60 characters or fewer.");
      return;
    }
    if (effectiveSubject.length < 2 || effectiveSubject.length > 240) {
      setStatus("error");
      setErrorMessage("Please enter an enquiry subject (2 to 240 characters).");
      return;
    }
    if (rawMessage.length < 5 || rawMessage.length > 5000) {
      setStatus("error");
      setErrorMessage("Please write a short message about your project (at least 5 characters).");
      return;
    }

    // Preserve optional context cleanly inside message without altering Relay's payload schema
    const contextLines: string[] = [];
    if (mode === "builder") {
      contextLines.push(`Package: ${selectedService}`);
      contextLines.push(`Budget: ${selectedBudget}`);
      contextLines.push(`Timeline: ${selectedTimeline}`);
    }
    if (clientWeb) {
      contextLines.push(`Existing Website: ${clientWeb}`);
    }

    const combinedMessage =
      contextLines.length > 0
        ? `${rawMessage}\n\n---\n${contextLines.join("\n")}`
        : rawMessage;

    if (combinedMessage.length > 5000) {
      setStatus("error");
      setErrorMessage("Your message is too long. Please shorten it to under 5000 characters.");
      return;
    }

    setStatus("submitting");

    const payload = {
      fullName,
      email: clientEmail,
      businessName: clientBiz,
      phone: clientPhone,
      subject: effectiveSubject,
      message: combinedMessage,
      website: honeypot,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify(payload),
      });

      const resData = await response.json().catch(() => null);

      if (response.ok && resData?.success === true) {
        const refId =
          (resData?.data && typeof resData.data.id === "string" ? resData.data.id : "") ||
          (typeof resData?.enquiryId === "string" ? resData.enquiryId : "");
        setSubmittedReceiptId(refId);
        setStatus("success");
        setName("");
        setEmail("");
        setBusinessName("");
        setPhone("");
        setSubject("");
        setExistingWebsite("");
        setMessage("");
        setHoneypot("");
        if (formRef.current) formRef.current.reset();
        return;
      }

      const serverMsg =
        resData?.error?.message ||
        (typeof resData?.error === "string" ? resData.error : "") ||
        resData?.message ||
        "We could not send your message right now. Please try again shortly.";

      setStatus("error");
      setErrorMessage(serverMsg);
    } catch {
      setStatus("error");
      setErrorMessage(
        `We could not send your message. Please try again or email Ndinashe directly at ${contactEmail}.`
      );
    }
  };

  return (
    <div className="min-h-screen pt-[61px] sm:pt-[63px] bg-white text-[#0D0D0D] selection:bg-[#0D0D0D] selection:text-white">
      <div className="max-w-[1440px] mx-auto w-full grid lg:grid-cols-12 border-x border-[#0D0D0D]/0 xl:border-x-[#0D0D0D]">
        {/* Left Column */}
        <div className="lg:col-span-5 lg:border-r lg:border-[#0D0D0D] flex flex-col divide-y divide-[#0D0D0D]">
          <div className="p-6 sm:p-10 space-y-4 bg-[#3B9BF5] text-white">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#0D0D0D] font-bold block">
              Gipping Studios &middot; {contactLocation}
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-[Syne] text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em] leading-[0.98]"
            >
              Let&apos;s start your web project.
            </motion.h1>

            <p className="text-base leading-relaxed text-white/95">
              Need a new website or a refresh for your business in Stowmarket, Ipswich, or anywhere in Suffolk? Pick a package or send a quick message and I will reply within 24 hours.
            </p>
          </div>

          <div className="p-6 sm:p-10 space-y-6 bg-white">
            <div className="flex items-start gap-4">
              <div className="p-2.5 border border-[#0D0D0D] text-[#0D0D0D] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  Direct Email
                </div>
                <a
                  href={`mailto:${contactEmail}`}
                  className="font-semibold text-[#0D0D0D] hover:text-[#2B8AE8] underline underline-offset-4 break-all"
                >
                  {contactEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 border border-[#0D0D0D] text-[#0D0D0D] shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  Lead Developer
                </div>
                <div className="font-semibold text-[#0D0D0D]">{contactPhone}</div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 border border-[#0D0D0D] text-[#0D0D0D] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  Coverage Area
                </div>
                <div className="font-semibold text-[#0D0D0D]">
                  Stowmarket &amp; Suffolk Businesses
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10 bg-[#0D0D0D] text-white space-y-2 flex-grow">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#3B9BF5]">
              <Clock className="w-4 h-4" />
              <span>24-Hour Reply Promise</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">{contactPromise}</p>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-7 p-6 sm:p-10 md:p-12 bg-white">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-8 border-b border-[#0D0D0D]">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block mb-1">
                Tell Me What You Need
              </span>
              <h2 className="font-[Syne] text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
                Start a chat
              </h2>
            </div>

            <div className="inline-flex bg-[#F7FAFE] p-1 border border-[#0D0D0D] w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setMode("builder")}
                className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  mode === "builder"
                    ? "bg-[#0D0D0D] text-white"
                    : "text-[#52525B] hover:text-[#0D0D0D]"
                }`}
              >
                Package Picker
              </button>
              <button
                type="button"
                onClick={() => setMode("quick")}
                className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  mode === "quick"
                    ? "bg-[#0D0D0D] text-white"
                    : "text-[#52525B] hover:text-[#0D0D0D]"
                }`}
              >
                Quick Message
              </button>
            </div>
          </div>

          {status === "success" ? (
            <div className="py-10 text-center space-y-6">
              <div className="w-16 h-16 bg-[#3B9BF5] text-white flex items-center justify-center mx-auto border border-[#0D0D0D]">
                <Check className="w-7 h-7 stroke-[2.5]" />
              </div>
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8]">
                  <CheckCircle2 className="w-4 h-4" /> Enquiry Delivered
                </span>
                <h3 className="font-[Syne] text-3xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
                  Thank you for reaching out
                </h3>
                <p className="text-sm text-[#52525B] max-w-md mx-auto leading-relaxed">
                  Your message has gone straight to <strong>Ndinashe Nyakunuwa</strong> at{" "}
                  <strong>{contactEmail}</strong>. I will review your details and reply within 24 hours.
                </p>
              </div>

              <div className="bg-[#F7FAFE] border border-[#0D0D0D] p-5 text-left font-mono text-xs text-[#0D0D0D] max-w-md mx-auto space-y-2">
                <div className="font-semibold uppercase tracking-wider border-b border-[#0D0D0D]/15 pb-2 flex justify-between">
                  <span>Summary Receipt</span>
                  <span className="text-[#52525B]">{new Date().toLocaleDateString()}</span>
                </div>
                {submittedReceiptId && (
                  <div className="text-[11px] text-[#52525B] break-all">
                    <strong className="text-[#0D0D0D]">Reference:</strong> {submittedReceiptId}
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
                className="inline-flex items-center justify-center gap-2 bg-[#0D0D0D] hover:bg-[#2B8AE8] text-white text-xs font-bold uppercase tracking-[0.12em] py-3.5 px-7 rounded-md transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Send Another Message</span>
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
              {mode === "builder" && (
                <div className="space-y-6 bg-[#F7FAFE] p-5 md:p-6 border border-[#0D0D0D]">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.14em] text-[#2B8AE8] font-bold mb-3">
                      01. Select What You Need
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICE_OPTIONS.map((srv) => (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => setSelectedService(srv)}
                          className={`px-4 py-3 text-left text-xs font-bold border transition-colors flex items-center justify-between cursor-pointer ${
                            selectedService === srv
                              ? "bg-[#0D0D0D] text-white border-[#0D0D0D]"
                              : "bg-white text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]"
                          }`}
                        >
                          <span>{srv}</span>
                          {selectedService === srv && <Check className="w-4 h-4 text-[#3B9BF5]" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-[0.14em] text-[#2B8AE8] font-bold mb-3">
                        02. Estimated Budget
                      </label>
                      <div className="space-y-2">
                        {BUDGET_OPTIONS.map((bgt) => (
                          <button
                            key={bgt}
                            type="button"
                            onClick={() => setSelectedBudget(bgt)}
                            className={`w-full px-4 py-2.5 text-left text-xs font-bold border transition-colors flex items-center justify-between cursor-pointer ${
                              selectedBudget === bgt
                                ? "bg-[#0D0D0D] text-white border-[#0D0D0D]"
                                : "bg-white text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]"
                            }`}
                          >
                            <span>{bgt}</span>
                            {selectedBudget === bgt && <Check className="w-3.5 h-3.5 text-[#3B9BF5]" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-xs uppercase tracking-[0.14em] text-[#2B8AE8] font-bold mb-3">
                        03. Launch Timeline
                      </label>
                      <div className="space-y-2">
                        {TIMELINE_OPTIONS.map((tml) => (
                          <button
                            key={tml}
                            type="button"
                            onClick={() => setSelectedTimeline(tml)}
                            className={`w-full px-4 py-2.5 text-left text-xs font-bold border transition-colors flex items-center justify-between cursor-pointer ${
                              selectedTimeline === tml
                                ? "bg-[#0D0D0D] text-white border-[#0D0D0D]"
                                : "bg-white text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]"
                            }`}
                          >
                            <span>{tml}</span>
                            {selectedTimeline === tml && <Check className="w-3.5 h-3.5 text-[#3B9BF5]" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B] block mb-2.5">
                  Quick Starters
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((promptText, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleApplyPrompt(promptText)}
                      className="bg-[#F7FAFE] hover:bg-[#E0EEFC] text-[#0D0D0D] border border-[#0D0D0D]/25 px-3.5 py-2 text-xs text-left transition-colors cursor-pointer"
                    >
                      &ldquo;{promptText}&rdquo;
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#0D0D0D] mb-2 flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#52525B]" />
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
                      className="w-full bg-white border border-[#0D0D0D] focus:border-[#2B8AE8] px-4 py-3 text-[#0D0D0D] placeholder:text-[#52525B]/65 text-sm focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0D0D0D] mb-2 flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#52525B]" />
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
                      className="w-full bg-white border border-[#0D0D0D] focus:border-[#2B8AE8] px-4 py-3 text-[#0D0D0D] placeholder:text-[#52525B]/65 text-sm focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#0D0D0D] mb-2 flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5 text-[#52525B]" />
                      Business Name
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      disabled={status === "submitting"}
                      placeholder="Bella Sorrento Trattoria"
                      className="w-full bg-white border border-[#0D0D0D] focus:border-[#2B8AE8] px-4 py-3 text-[#0D0D0D] placeholder:text-[#52525B]/65 text-sm focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0D0D0D] mb-2 flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-[#52525B]" />
                      Existing Website <span className="text-[#52525B] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="existingWebsite"
                      value={existingWebsite}
                      onChange={(e) => setExistingWebsite(e.target.value)}
                      disabled={status === "submitting"}
                      placeholder="bellasorrento.co.uk"
                      className="w-full bg-white border border-[#0D0D0D] focus:border-[#2B8AE8] px-4 py-3 text-[#0D0D0D] placeholder:text-[#52525B]/65 text-sm focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                </div>

                {/* Visually hidden honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website-hp">Website</label>
                  <input
                    id="website-hp"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#0D0D0D] mb-2 flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-[#52525B]" />
                      Enquiry Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      minLength={2}
                      maxLength={240}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      disabled={status === "submitting"}
                      placeholder={
                        mode === "builder"
                          ? `${selectedService} Enquiry`
                          : "New Website Quote"
                      }
                      className="w-full bg-white border border-[#0D0D0D] focus:border-[#2B8AE8] px-4 py-3 text-[#0D0D0D] placeholder:text-[#52525B]/65 text-sm focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0D0D0D] mb-2 flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#52525B]" />
                      Phone / WhatsApp <span className="text-[#52525B] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      maxLength={60}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={status === "submitting"}
                      placeholder="07123 456789"
                      className="w-full bg-white border border-[#0D0D0D] focus:border-[#2B8AE8] px-4 py-3 text-[#0D0D0D] placeholder:text-[#52525B]/65 text-sm focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-[#0D0D0D] flex items-center gap-2">
                      <MessageSquare className="w-3.5 h-3.5 text-[#52525B]" />
                      Project Details or Message *
                    </label>
                    <span className="font-mono text-[11px] text-[#52525B] tabular-nums">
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
                    className="w-full bg-white border border-[#0D0D0D] focus:border-[#2B8AE8] p-4 text-[#0D0D0D] placeholder:text-[#52525B]/65 text-sm focus:outline-none transition-colors resize-y disabled:opacity-50"
                  />
                </div>
              </div>

              {errorMessage && (
                <div className="bg-red-50 border border-red-600 p-3 text-red-700 text-xs font-semibold">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-[#0D0D0D] hover:bg-[#2B8AE8] text-white py-4 px-8 rounded-md text-xs font-bold uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
              >
                {status === "submitting" ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message to Ndinashe</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="font-mono text-[11px] text-[#52525B] text-center uppercase tracking-wider">
                Direct to Ndinashe &middot; Reply within 24 hours &middot; No pressure
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

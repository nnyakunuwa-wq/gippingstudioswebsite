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

const IMG_SUNSET_BEACH = "/assets/aistudio/suffolk-35_0520f4cb.webp";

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
    <div className="min-h-screen pt-20 sm:pt-24 bg-[#F5F1EC] text-[#1B1F23] selection:bg-[#C85A32] selection:text-white">
      <div className="w-full px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-8 sm:pt-12">
          {/* Left Studio Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
                Gipping Studios &middot; {contactLocation}
              </span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-[Archivo] font-normal uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3rem,6.5vw,5.5rem)] text-[#1B1F23]"
              >
                CONTACT
              </motion.h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#55504B] max-w-md">
                Need a new website or a refresh for your business in Stowmarket, Ipswich, or anywhere in Suffolk? Pick a package or send a quick message and I will reply within 24 hours.
              </p>
            </div>

            <div className="overflow-hidden border border-[#1B1F23]/12 bg-[#14191F]">
              <img
                src={IMG_SUNSET_BEACH}
                alt="Suffolk shingle coast with orange lifebuoy ring at sunset"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>

            <div className="bg-[#EBE4DC] border border-[#1B1F23]/10 p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#C85A32] text-white shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55504B]">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-medium text-[#1B1F23] hover:text-[#C85A32] underline underline-offset-4 break-all"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#C9727B] text-white shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55504B]">
                    Lead Developer
                  </div>
                  <div className="font-medium text-[#1B1F23]">{contactPhone}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#586F61] text-white shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55504B]">
                    Coverage Area
                  </div>
                  <div className="font-medium text-[#1B1F23]">
                    Stowmarket &amp; Suffolk Businesses
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-[#14191F] text-[#F5F1EC] space-y-2 border-t-4 border-[#E2A56B]">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#E08E6D]">
                <Clock className="w-4 h-4" />
                <span>24-Hour Reply Promise</span>
              </div>
              <p className="text-sm text-[#F5F1EC]/75 leading-relaxed">{contactPromise}</p>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7 bg-[#EBE4DC] border border-[#1B1F23]/10 overflow-hidden">
            <div className="h-1.5 w-full suffolk-dawn-gradient" />
            <div className="p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-8 border-b border-[#1B1F23]/10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#55504B] block mb-1">
                  Tell Me What You Need
                </span>
                <h2 className="font-[Archivo] text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1B1F23]">
                  Start a project
                </h2>
              </div>

              <div className="inline-flex bg-[#F5F1EC] p-1 border border-[#1B1F23]/12 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setMode("builder")}
                  className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    mode === "builder"
                      ? "bg-[#C85A32] text-white"
                      : "text-[#55504B] hover:text-[#1B1F23]"
                  }`}
                >
                  Package Picker
                </button>
                <button
                  type="button"
                  onClick={() => setMode("quick")}
                  className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    mode === "quick"
                      ? "bg-[#C85A32] text-white"
                      : "text-[#55504B] hover:text-[#1B1F23]"
                  }`}
                >
                  Quick Message
                </button>
              </div>
            </div>

            {status === "success" ? (
              <div className="py-10 text-center space-y-6">
                <div className="w-16 h-16 bg-[#C85A32] text-white flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32]">
                    <CheckCircle2 className="w-4 h-4" /> Enquiry Delivered
                  </span>
                  <h3 className="font-[Archivo] text-3xl font-medium tracking-[-0.02em] text-[#1B1F23]">
                    Thank you for reaching out
                  </h3>
                  <p className="text-sm text-[#55504B] max-w-md mx-auto leading-relaxed">
                    Your message has gone straight to <strong>Ndinashe Nyakunuwa</strong> at{" "}
                    <strong>{contactEmail}</strong>. I will review your details and reply within 24 hours.
                  </p>
                </div>

                <div className="bg-[#FBF9F6] border border-[#1B1F23]/10 p-5 text-left font-mono text-xs text-[#1B1F23] max-w-md mx-auto space-y-2">
                  <div className="font-semibold uppercase tracking-wider border-b border-[#1B1F23]/10 pb-2 flex justify-between">
                    <span>Summary Receipt</span>
                    <span className="text-[#55504B]">{new Date().toLocaleDateString()}</span>
                  </div>
                  {submittedReceiptId && (
                    <div className="text-[11px] text-[#55504B] break-all">
                      <strong className="text-[#1B1F23]">Reference:</strong> {submittedReceiptId}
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
                  className="inline-flex items-center justify-center gap-2 bg-[#14191F] hover:bg-[#C85A32] text-[#F5F1EC] text-sm font-medium py-3.5 px-7 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-7">
                {mode === "builder" && (
                  <div className="space-y-6 bg-[#F5F1EC] p-5 md:p-6 border border-[#1B1F23]/10">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#55504B] mb-3">
                        01. Select What You Need
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {SERVICE_OPTIONS.map((srv) => {
                          const activeColor = srv.includes("Starter")
                            ? "bg-[#586F61] text-white border-[#586F61]"
                            : srv.includes("Premium")
                            ? "bg-[#C9727B] text-white border-[#C9727B]"
                            : srv.includes("Booking")
                            ? "bg-[#4F6480] text-white border-[#4F6480]"
                            : srv.includes("Custom")
                            ? "bg-[#14191F] text-white border-[#14191F]"
                            : "bg-[#C85A32] text-white border-[#C85A32]";
                          return (
                            <button
                              key={srv}
                              type="button"
                              onClick={() => setSelectedService(srv)}
                              className={`px-4 py-3 text-left text-xs font-medium border transition-colors flex items-center justify-between cursor-pointer ${
                                selectedService === srv
                                  ? activeColor
                                  : "bg-[#FBF9F6] text-[#1B1F23] border-[#1B1F23]/12 hover:border-[#C85A32]/50"
                              }`}
                            >
                              <span>{srv}</span>
                              {selectedService === srv && <Check className="w-3.5 h-3.5 text-white" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#55504B] mb-3">
                          02. Estimated Budget
                        </label>
                        <div className="space-y-2">
                          {BUDGET_OPTIONS.map((bgt) => (
                            <button
                              key={bgt}
                              type="button"
                              onClick={() => setSelectedBudget(bgt)}
                              className={`w-full px-4 py-2.5 text-left text-xs font-medium border transition-colors flex items-center justify-between cursor-pointer ${
                                selectedBudget === bgt
                                  ? "bg-[#C85A32] text-white border-[#C85A32]"
                                  : "bg-[#FBF9F6] text-[#1B1F23] border-[#1B1F23]/12 hover:border-[#C85A32]/50"
                              }`}
                            >
                              <span>{bgt}</span>
                              {selectedBudget === bgt && <Check className="w-3.5 h-3.5 text-white" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#55504B] mb-3">
                          03. Launch Timeline
                        </label>
                        <div className="space-y-2">
                          {TIMELINE_OPTIONS.map((tml) => (
                            <button
                              key={tml}
                              type="button"
                              onClick={() => setSelectedTimeline(tml)}
                              className={`w-full px-4 py-2.5 text-left text-xs font-medium border transition-colors flex items-center justify-between cursor-pointer ${
                                selectedTimeline === tml
                                  ? "bg-[#C85A32] text-white border-[#C85A32]"
                                  : "bg-[#FBF9F6] text-[#1B1F23] border-[#1B1F23]/12 hover:border-[#C85A32]/50"
                              }`}
                            >
                              <span>{tml}</span>
                              {selectedTimeline === tml && <Check className="w-3.5 h-3.5 text-white" />}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#55504B] block mb-2.5">
                    Quick Starters
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_PROMPTS.map((promptText, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleApplyPrompt(promptText)}
                        className="bg-[#FBF9F6] hover:bg-[#E5D6C9] text-[#1B1F23] border border-[#1B1F23]/12 px-3.5 py-2 text-xs text-left transition-colors cursor-pointer"
                      >
                        &ldquo;{promptText}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-[#1B1F23] mb-2 flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-[#55504B]" />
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
                        className="w-full bg-[#FBF9F6] border border-[#1B1F23]/18 focus:border-[#C85A32] px-4 py-3 text-[#1B1F23] placeholder:text-[#55504B]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1B1F23] mb-2 flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#55504B]" />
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
                        className="w-full bg-[#FBF9F6] border border-[#1B1F23]/18 focus:border-[#C85A32] px-4 py-3 text-[#1B1F23] placeholder:text-[#55504B]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-[#1B1F23] mb-2 flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-[#55504B]" />
                        Business Name
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="Bella Sorrento Trattoria"
                        className="w-full bg-[#FBF9F6] border border-[#1B1F23]/18 focus:border-[#C85A32] px-4 py-3 text-[#1B1F23] placeholder:text-[#55504B]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1B1F23] mb-2 flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-[#55504B]" />
                        Existing Website <span className="text-[#55504B] font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        name="existingWebsite"
                        value={existingWebsite}
                        onChange={(e) => setExistingWebsite(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="bellasorrento.co.uk"
                        className="w-full bg-[#FBF9F6] border border-[#1B1F23]/18 focus:border-[#C85A32] px-4 py-3 text-[#1B1F23] placeholder:text-[#55504B]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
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
                      <label className="block text-xs font-medium text-[#1B1F23] mb-2 flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-[#55504B]" />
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
                        className="w-full bg-[#FBF9F6] border border-[#1B1F23]/18 focus:border-[#C85A32] px-4 py-3 text-[#1B1F23] placeholder:text-[#55504B]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1B1F23] mb-2 flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[#55504B]" />
                        Phone / WhatsApp <span className="text-[#55504B] font-normal">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        maxLength={60}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="07123 456789"
                        className="w-full bg-[#FBF9F6] border border-[#1B1F23]/18 focus:border-[#C85A32] px-4 py-3 text-[#1B1F23] placeholder:text-[#55504B]/60 text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-medium text-[#1B1F23] flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-[#55504B]" />
                        Project Details or Message *
                      </label>
                      <span className="font-mono text-[11px] text-[#55504B] tabular-nums">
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
                      className="w-full bg-[#FBF9F6] border border-[#1B1F23]/18 focus:border-[#C85A32] p-4 text-[#1B1F23] placeholder:text-[#55504B]/60 text-sm focus:outline-none transition-colors resize-y disabled:opacity-50"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="bg-red-50 border border-red-600/60 p-3 text-red-700 text-xs font-medium">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full bg-[#C85A32] hover:bg-[#A94825] text-white py-4 px-8 text-sm font-medium transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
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

                <p className="font-mono text-[11px] text-[#55504B] text-center uppercase tracking-wider">
                  Direct to Ndinashe &middot; Reply within 24 hours &middot; No pressure
                </p>
              </form>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

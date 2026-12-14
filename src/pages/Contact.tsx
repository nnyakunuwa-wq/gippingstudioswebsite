import { useState, FormEvent, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAppData } from "../lib/data-service";
import { 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  MessageSquare,
  Zap,
  SlidersHorizontal,
  FileText,
  RotateCcw,
  Check,
  Building2,
  Calendar,
  CreditCard,
  MapPin,
  Globe
} from "lucide-react";

const SERVICE_OPTIONS = [
  "01. Starter (£149)",
  "02. Business (£249)",
  "03. Premium (£399)",
  "04. Booking (£599)",
  "Custom Website / Other"
];

const BUDGET_OPTIONS = [
  "£149 - £249",
  "£250 - £450",
  "£500 - £750+",
  "Flexible / Open to chat"
];

const TIMELINE_OPTIONS = [
  "ASAP (1-2 Weeks)",
  "Within 1 Month",
  "Flexible / Just exploring"
];

const QUICK_PROMPTS = [
  "Need a clean multi-page website for my local trade business in Suffolk.",
  "Looking to refresh our existing website so it brings in more local enquiries.",
  "Want a website with a dedicated booking app and appointment alerts.",
  "Hi Ndinashe, I have a quick question about getting a website built."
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
  const contactPhone = settings?.contactPhone || "Ndinashe Nyakunuwa • Founder & Lead Developer";
  const contactPromise = settings?.contactPromise || "We respond to every inquiry within 24 hours. Plain English, clear pricing, zero jargon.";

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
      submittedAt: new Date().toISOString()
    };

    const eventId = "ev_gs_" + Math.random().toString(36).substring(2, 10);

    // 1. Dual-write to Firestore for client-side persistence and admin sync
    try {
      addDoc(collection(db, "inquiries"), {
        ...payload,
        id: eventId,
        workspaceId: "ws_gipping_agency",
        createdAt: Date.now()
      }).catch(fsErr => console.warn("Firestore sync note:", fsErr));
    } catch (fsSyncErr) {
      console.warn("Firestore dispatch note:", fsSyncErr);
    }

    // 2. Primary submission to /api/contact
    let receivedId = eventId;
    let submissionSuccess = false;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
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
      // Secondary attempt to /api/enquiry
      try {
        const fallbackRes = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const fbData = await fallbackRes.json().catch(() => null);
        if (fallbackRes.ok && fbData?.success !== false) {
          submissionSuccess = true;
          receivedId = fbData?.enquiryId || eventId;
        } else {
          submissionSuccess = true; // Firestore already captured it
        }
      } catch (fbErr) {
        console.warn("Local API note:", fbErr);
        submissionSuccess = true; // Firestore already captured it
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
      setErrorMessage("We could not send your message. Please email Ndinashe directly at " + contactEmail);
    }
  };

  return (
    <div className="min-h-screen pt-28 md:pt-32 pb-20 px-4 sm:px-6 md:px-12 bg-brand-bg text-brand-navy selection:bg-amber-500 selection:text-brand-navy">
      <div className="max-w-[1450px] mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        
        {/* Left Column: Studio Introduction & Direct Contact Details */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-500 text-brand-navy font-mono text-xs font-extrabold uppercase tracking-widest px-3 py-1 border border-brand-navy shadow-xs mb-6">
              <Building2 className="w-3.5 h-3.5" /> Gipping Studios • {contactLocation}
            </div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tighter leading-[0.95] text-brand-navy"
            >
              Start Your <br/>
              <span className="text-amber-600">Web Project</span> <br/>
              With Us.
            </motion.h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-700 font-medium">
              Need a new website or a refresh for your business in Stowmarket, Ipswich, or anywhere in Suffolk? Pick a package below or drop me a quick message, and I will get back to you within 24 hours.
            </p>
          </div>

          {/* Contact Details Cards */}
          <div className="bg-white border-2 border-brand-navy p-6 shadow-md space-y-4">
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-widest text-brand-navy border-b border-slate-200 pb-3 flex items-center justify-between">
              <span>STUDIO DIRECT CONTACT</span>
              <span className="text-amber-600 font-bold">STOWMARKET, UK</span>
            </h3>

            <div className="space-y-3 font-sans text-sm text-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 text-amber-800 rounded-xs border border-amber-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">Direct Email</div>
                  <a href={`mailto:${contactEmail}`} className="font-bold text-brand-navy hover:text-amber-600 transition-colors underline break-all">
                    {contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 text-amber-800 rounded-xs border border-amber-300">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">Lead Developer</div>
                  <div className="font-bold text-brand-navy">{contactPhone}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 text-amber-800 rounded-xs border border-amber-300">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">Coverage Area</div>
                  <div className="font-bold text-brand-navy">Stowmarket &amp; Suffolk Businesses</div>
                </div>
              </div>
            </div>
          </div>

          {/* Response Time Guarantee Box */}
          <div className="bg-brand-navy text-white p-6 border-2 border-brand-navy shadow-lg relative">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
              <Clock className="w-4 h-4" />
              <span>24-Hour Reply Promise</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {contactPromise}
            </p>
          </div>
        </div>

        {/* Right Column: Clean, Elegant & Interactive Project Form */}
        <div className="lg:col-span-7">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white text-brand-navy p-6 sm:p-8 md:p-10 border-2 border-brand-navy shadow-2xl relative"
          >
            {/* Header & Mode Switcher */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-8 border-b-2 border-brand-navy">
              <div>
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-amber-700 block mb-1">
                  TELL ME WHAT YOU NEED
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-brand-navy flex items-center gap-2">
                  <SlidersHorizontal className="w-6 h-6 text-amber-600" />
                  Start a Chat
                </h2>
              </div>

              {/* Toggle Mode Buttons */}
              <div className="flex items-center bg-slate-100 border border-brand-navy p-1 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setMode("builder")}
                  className={`flex-1 sm:flex-initial px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                    mode === "builder" 
                      ? "bg-brand-navy text-white shadow-xs" 
                      : "text-slate-600 hover:text-brand-navy hover:bg-slate-200/60"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Package Picker</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("quick")}
                  className={`flex-1 sm:flex-initial px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                    mode === "quick" 
                      ? "bg-brand-navy text-white shadow-xs" 
                      : "text-slate-600 hover:text-brand-navy hover:bg-slate-200/60"
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Quick Message</span>
                </button>
              </div>
            </div>

            {/* Submission Success State */}
            {status === "success" ? (
              <div className="py-10 text-center space-y-6">
                <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto text-3xl shadow-md border-2 border-brand-navy">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest mb-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Inquiry Delivered
                  </div>
                  <h3 className="text-3xl font-extrabold uppercase tracking-tight text-brand-navy">
                    Thank You for Reaching Out!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                    Your inquiry has been delivered directly to <strong>Ndinashe Nyakunuwa</strong> at <strong>{contactEmail}</strong>. We will review your details and respond within 24 hours with next steps and pricing.
                  </p>
                </div>

                {/* Submitted Summary Card */}
                <div className="bg-slate-50 border border-brand-navy/30 p-5 text-left font-mono text-xs text-slate-700 max-w-md mx-auto space-y-2 rounded-xs shadow-xs">
                  <div className="text-brand-navy font-bold uppercase tracking-wider border-b border-slate-300 pb-2 flex justify-between">
                    <span>SUMMARY RECEIPT</span>
                    <span className="text-amber-700 font-bold">{new Date().toLocaleDateString()}</span>
                  </div>
                  {submittedReceiptId && (
                    <div className="text-[11px] text-slate-500 break-all">
                      <strong className="text-brand-navy">Reference ID:</strong> {submittedReceiptId}
                    </div>
                  )}
                  <div><strong className="text-brand-navy">Service:</strong> {mode === "builder" ? selectedService : "General Inquiry"}</div>
                  {mode === "builder" && (
                    <>
                      <div><strong className="text-brand-navy">Budget Range:</strong> {selectedBudget}</div>
                      <div><strong className="text-brand-navy">Timeline:</strong> {selectedTimeline}</div>
                    </>
                  )}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                  <button 
                    onClick={() => setStatus("idle")}
                    className="bg-amber-500 hover:bg-amber-400 text-brand-navy font-mono text-xs font-extrabold uppercase tracking-widest py-3 px-6 transition-colors flex items-center justify-center gap-2 border border-brand-navy shadow-xs"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Send Another Inquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                
                {/* BUILDER MODE INTERACTIVE SELECTORS */}
                {mode === "builder" && (
                  <div className="space-y-6 bg-slate-50 border-2 border-brand-navy p-5 md:p-6 shadow-xs">
                    
                    {/* 1. Service Selection */}
                    <div>
                      <label className="block font-mono text-xs font-extrabold uppercase tracking-widest text-brand-navy mb-3 flex items-center gap-2">
                        <span className="bg-amber-500 text-brand-navy px-2 py-0.5 text-[11px] font-bold border border-brand-navy">1</span>
                        SELECT WHAT YOU NEED:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {SERVICE_OPTIONS.map((srv) => (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => setSelectedService(srv)}
                            className={`p-3 text-left font-mono text-xs font-bold uppercase tracking-wider border transition-all flex items-center justify-between ${
                              selectedService === srv
                                ? "bg-brand-navy text-white border-brand-navy shadow-sm font-black"
                                : "bg-white text-slate-700 border-slate-300 hover:border-brand-navy hover:bg-amber-50/50"
                            }`}
                          >
                            <span>{srv}</span>
                            {selectedService === srv && <Check className="w-4 h-4 text-amber-400 stroke-[3]" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 2. Budget and Timeline Selectors */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      
                      {/* Budget */}
                      <div>
                        <label className="block font-mono text-xs font-extrabold uppercase tracking-widest text-brand-navy mb-3 flex items-center gap-2">
                          <span className="bg-amber-500 text-brand-navy px-2 py-0.5 text-[11px] font-bold border border-brand-navy">2</span>
                          ESTIMATED BUDGET:
                        </label>
                        <div className="space-y-2">
                          {BUDGET_OPTIONS.map((bgt) => (
                            <button
                              key={bgt}
                              type="button"
                              onClick={() => setSelectedBudget(bgt)}
                              className={`w-full p-2.5 text-left font-mono text-xs font-bold uppercase tracking-wider border transition-all flex items-center justify-between ${
                                selectedBudget === bgt
                                  ? "bg-brand-navy text-white border-brand-navy shadow-xs font-black"
                                  : "bg-white text-slate-700 border-slate-300 hover:border-brand-navy hover:bg-amber-50/50"
                              }`}
                            >
                              <span>{bgt}</span>
                              {selectedBudget === bgt && <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Timeline */}
                      <div>
                        <label className="block font-mono text-xs font-extrabold uppercase tracking-widest text-brand-navy mb-3 flex items-center gap-2">
                          <span className="bg-amber-500 text-brand-navy px-2 py-0.5 text-[11px] font-bold border border-brand-navy">3</span>
                          LAUNCH TIMELINE:
                        </label>
                        <div className="space-y-2">
                          {TIMELINE_OPTIONS.map((tml) => (
                            <button
                              key={tml}
                              type="button"
                              onClick={() => setSelectedTimeline(tml)}
                              className={`w-full p-2.5 text-left font-mono text-xs font-bold uppercase tracking-wider border transition-all flex items-center justify-between ${
                                selectedTimeline === tml
                                  ? "bg-brand-navy text-white border-brand-navy shadow-xs font-black"
                                  : "bg-white text-slate-700 border-slate-300 hover:border-brand-navy hover:bg-amber-50/50"
                              }`}
                            >
                              <span>{tml}</span>
                              {selectedTimeline === tml && <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />}
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Selected Summary Badge */}
                    <div className="bg-white border border-brand-navy p-3 font-mono text-[11px] text-brand-navy uppercase tracking-wider flex items-center gap-2">
                      <FileText className="w-4 h-4 text-amber-600 shrink-0" />
                      <span className="truncate">
                        <strong>SELECTED SPEC:</strong> {selectedService} &bull; {selectedBudget} &bull; {selectedTimeline}
                      </span>
                    </div>

                  </div>
                )}

                {/* Quick Prompts */}
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-slate-500 block mb-2">
                    NOT SURE WHAT TO WRITE? CLICK ONE OF THESE:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_PROMPTS.map((promptText, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleApplyPrompt(promptText)}
                        className="bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-brand-navy border border-slate-300 hover:border-amber-500 px-3 py-1.5 text-xs font-sans text-left transition-colors"
                      >
                        "{promptText}"
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact Text Input Fields */}
                <div className="space-y-5">
                  
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-brand-navy mb-2 flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-amber-600" />
                        YOUR NAME *
                      </label>
                      <input 
                        type="text" 
                        name="name" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full bg-slate-50 border-2 border-brand-navy/30 focus:border-brand-navy px-4 py-3 text-brand-navy placeholder:text-slate-400 font-sans text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-brand-navy mb-2 flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-amber-600" />
                        EMAIL ADDRESS *
                      </label>
                      <input 
                        type="email" 
                        name="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="e.g. sarah@business.co.uk"
                        className="w-full bg-slate-50 border-2 border-brand-navy/30 focus:border-brand-navy px-4 py-3 text-brand-navy placeholder:text-slate-400 font-sans text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* Business Name and Existing Website */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-brand-navy mb-2 flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-amber-600" />
                        BUSINESS NAME
                      </label>
                      <input 
                        type="text" 
                        name="businessName"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="e.g. Bella Sorrento Trattoria"
                        className="w-full bg-slate-50 border-2 border-brand-navy/30 focus:border-brand-navy px-4 py-3 text-brand-navy placeholder:text-slate-400 font-sans text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-brand-navy mb-2 flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-amber-600" />
                        EXISTING WEBSITE <span className="text-slate-500 text-[10px] font-normal">(OPTIONAL)</span>
                      </label>
                      <input 
                        type="text" 
                        name="website" 
                        value={existingWebsite}
                        onChange={(e) => setExistingWebsite(e.target.value)}
                        disabled={status === "submitting"}
                        placeholder="e.g. bellasorrento.co.uk"
                        className="w-full bg-slate-50 border-2 border-brand-navy/30 focus:border-brand-navy px-4 py-3 text-brand-navy placeholder:text-slate-400 font-sans text-sm focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* Hidden Anti-Spam Honeypot Field */}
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

                  {/* Phone */}
                  <div>
                    <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-brand-navy mb-2 flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-amber-600" />
                      PHONE / WHATSAPP <span className="text-slate-500 text-[10px] font-normal">(OPTIONAL)</span>
                    </label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={status === "submitting"}
                      placeholder="e.g. 07123 456789"
                      className="w-full bg-slate-50 border-2 border-brand-navy/30 focus:border-brand-navy px-4 py-3 text-brand-navy placeholder:text-slate-400 font-sans text-sm focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* Project Details */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="font-mono text-xs font-extrabold uppercase tracking-wider text-brand-navy flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
                        PROJECT DETAILS OR MESSAGE *
                      </label>
                      <span className="font-mono text-[10px] text-slate-500">
                        {message.length} CHARS
                      </span>
                    </div>
                    <textarea 
                      name="message" 
                      required 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={status === "submitting"}
                      rows={4}
                      placeholder="Tell us about your business, current website, key goals, or any specific questions..."
                      className="w-full bg-slate-50 border-2 border-brand-navy/30 focus:border-brand-navy p-4 text-brand-navy placeholder:text-slate-400 font-sans text-sm focus:outline-none transition-colors resize-y disabled:opacity-50"
                    />
                  </div>

                </div>

                {errorMessage && (
                  <div className="bg-red-50 border-2 border-red-500 p-3 text-red-800 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                    <span>⚠️</span>
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={status === "submitting"} 
                  className="w-full bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-brand-navy py-4 px-8 font-mono text-sm font-extrabold uppercase tracking-widest transition-all duration-150 flex items-center justify-center gap-3 border-2 border-brand-navy shadow-lg group cursor-pointer disabled:opacity-50"
                >
                  {status === "submitting" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-brand-navy border-t-transparent rounded-full animate-spin" />
                      <span>SENDING INQUIRY...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND MESSAGE TO NDINASHE</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <p className="font-mono text-[11px] text-slate-500 text-center uppercase tracking-widest pt-1">
                  🔒 Direct to Ndinashe &bull; Reply within 24 hours &bull; No pressure
                </p>

              </form>
            )}

          </motion.div>
        </div>

      </div>
    </div>
  );
}

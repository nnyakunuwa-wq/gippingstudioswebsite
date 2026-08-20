import { useState } from "react";
import { Sparkles, Copy, Check, Search, Code, Globe, Tag, Eye, RefreshCw } from "lucide-react";

interface SeoResult {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  slug: string;
  schemaType: string;
  schemaJson: object;
  poweredBy?: string;
}

export function SeoGenerator() {
  const [topic, setTopic] = useState("Custom E-Commerce Web Design Stowmarket");
  const [pageType, setPageType] = useState("Service Landing Page");
  const [targetAudience, setTargetAudience] = useState("Suffolk Business Owners & Retailers");
  const [keywords, setKeywords] = useState("online shop, React e-commerce, Stowmarket web agency, Shopify migration");
  
  const [loading, setLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeViewTab, setActiveViewTab] = useState<"preview" | "html" | "jsonld">("preview");
  const [seoResult, setSeoResult] = useState<SeoResult | null>({
    title: "Custom E-Commerce Web Design Stowmarket | Gipping Studios",
    description: "Bespoke online shop & React e-commerce web development in Stowmarket, Suffolk. Fast, mobile-responsive storefronts built for conversion.",
    keywords: ["custom e-commerce web design", "stowmarket web design", "suffolk online shop", "react ecommerce agency"],
    ogTitle: "Custom E-Commerce Web Design Stowmarket | Gipping Studios",
    ogDescription: "Bespoke online shop & React e-commerce web development in Stowmarket, Suffolk.",
    twitterTitle: "Custom E-Commerce Web Design Stowmarket | Gipping Studios",
    twitterDescription: "Bespoke online shop & React e-commerce web development in Stowmarket, Suffolk.",
    slug: "e-commerce-web-design-stowmarket",
    schemaType: "Service",
    schemaJson: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Custom E-Commerce Web Design",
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
      "description": "Bespoke online shop & React e-commerce web development in Stowmarket, Suffolk."
    },
    poweredBy: "Gipping SEO Engine"
  });

  const presetTopics = [
    { label: "Suffolk E-Commerce", topic: "Custom E-Commerce Web Design Stowmarket", type: "Service Landing Page" },
    { label: "Dentist / Medical Web Design", topic: "High Converting Dental Clinic Web Design Ipswich", type: "Local Business Page" },
    { label: "Bespoke Web Apps", topic: "Custom React & Node Web Application Development", type: "Service Landing Page" },
    { label: "Local Trades & Construction", topic: "Modern Builders & Contractors Website Design Suffolk", type: "Local Business Page" },
  ];

  const handleGenerate = async (overrideTopic?: string) => {
    const currentTopic = overrideTopic || topic;
    if (!currentTopic.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/generate-seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: currentTopic,
          pageType,
          targetAudience,
          keywords
        })
      });

      const data = await res.json();
      if (data.success) {
        setSeoResult(data);
      }
    } catch (err) {
      console.error("SEO generation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const generateHtmlMetaCode = () => {
    if (!seoResult) return "";
    return `<!-- Primary Meta Tags -->
<title>${seoResult.title}</title>
<meta name="title" content="${seoResult.title}">
<meta name="description" content="${seoResult.description}">
<meta name="keywords" content="${seoResult.keywords?.join(", ")}">
<link rel="canonical" href="https://gippingstudios.co.uk/${seoResult.slug}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://gippingstudios.co.uk/${seoResult.slug}">
<meta property="og:title" content="${seoResult.ogTitle}">
<meta property="og:description" content="${seoResult.ogDescription}">
<meta property="og:image" content="https://gippingstudios.co.uk/logo.jpg">

<!-- Twitter Cards -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="https://gippingstudios.co.uk/${seoResult.slug}">
<meta property="twitter:title" content="${seoResult.twitterTitle}">
<meta property="twitter:description" content="${seoResult.twitterDescription}">
<meta property="twitter:image" content="https://gippingstudios.co.uk/logo.jpg">`;
  };

  const titleLength = seoResult?.title.length || 0;
  const descLength = seoResult?.description.length || 0;

  return (
    <div className="space-y-8 text-foreground">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-foreground/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-brand-accent/20 text-brand-accent px-2 py-0.5 rounded-sm">
              ADMIN UTILITY
            </span>
            <span className="font-mono text-[10px] uppercase text-foreground/50">SEO & METADATA ENGINE</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight uppercase flex items-center gap-3">
            <Search className="w-6 h-6 text-brand-accent" />
            SEO Meta Tag Generator
          </h2>
          <p className="text-xs text-foreground/60 mt-1 max-w-2xl">
            Generate pixel-perfect meta titles, descriptions, OpenGraph tags, and JSON-LD schema markup for new client pages or blog content ideas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {seoResult?.poweredBy && (
            <span className="font-mono text-xs px-3 py-1.5 bg-foreground/5 border border-foreground/10 rounded-sm font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {seoResult.poweredBy}
            </span>
          )}
        </div>
      </div>

      {/* Preset Ideas Chips */}
      <div className="space-y-2">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-foreground/70">
          Quick Preset Ideas:
        </label>
        <div className="flex flex-wrap gap-2">
          {presetTopics.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                setTopic(preset.topic);
                setPageType(preset.type);
                handleGenerate(preset.topic);
              }}
              className="text-xs font-mono px-3 py-1.5 bg-surface border border-foreground/15 hover:border-brand-accent hover:text-brand-accent transition-all rounded-sm text-left flex items-center gap-1.5 shadow-2xs"
            >
              <Tag className="w-3 h-3 text-brand-accent" />
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Generator Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input Parameters (5 Cols) */}
        <div className="lg:col-span-5 bg-foreground/5 p-6 border border-foreground/10 space-y-5 rounded-sm">
          <h3 className="font-mono text-xs font-black uppercase tracking-widest text-brand-accent border-b border-foreground/10 pb-2 flex items-center justify-between">
            <span>PAGE INPUT PARAMETERS</span>
            <span className="text-[10px] text-foreground/40 font-normal">STEP 1 OF 2</span>
          </h3>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-bold uppercase tracking-wider block text-foreground/80">
              Page Topic / Main Title *
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Dental Practice Web Design Stowmarket"
              className="w-full bg-background border border-foreground/20 px-3.5 py-2.5 text-sm font-medium focus:border-brand-accent outline-none rounded-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold uppercase tracking-wider block text-foreground/80">
                Page Type
              </label>
              <select
                value={pageType}
                onChange={(e) => setPageType(e.target.value)}
                className="w-full bg-background border border-foreground/20 px-3 py-2 text-xs font-medium focus:border-brand-accent outline-none rounded-sm"
              >
                <option value="Service Landing Page">Service Landing Page</option>
                <option value="Local Business Page">Local Business Page</option>
                <option value="Case Study / Portfolio">Case Study / Portfolio</option>
                <option value="Blog Article">Blog Article</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold uppercase tracking-wider block text-foreground/80">
                Target Region
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Stowmarket, Suffolk"
                className="w-full bg-background border border-foreground/20 px-3 py-2 text-xs font-medium focus:border-brand-accent outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-bold uppercase tracking-wider block text-foreground/80">
              Seed Keywords (comma separated)
            </label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. web design, Stowmarket, React, online store"
              className="w-full bg-background border border-foreground/20 px-3.5 py-2.5 text-xs font-medium focus:border-brand-accent outline-none rounded-sm"
            />
          </div>

          <button
            onClick={() => handleGenerate()}
            disabled={loading || !topic.trim()}
            className="w-full bg-brand-accent text-white py-3 font-mono text-xs font-bold uppercase tracking-widest hover:bg-amber-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 rounded-sm shadow-sm"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                GENERATING SEO METADATA...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                GENERATE SEO META TAGS
              </>
            )}
          </button>
        </div>

        {/* Results Preview & Output (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {seoResult ? (
            <div className="bg-surface border border-foreground/15 p-6 rounded-sm shadow-xs space-y-6">
              
              {/* Output Tab Switcher */}
              <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveViewTab("preview")}
                    className={`font-mono text-xs font-bold uppercase px-3 py-1.5 rounded-sm transition-colors flex items-center gap-1.5 ${
                      activeViewTab === "preview"
                        ? "bg-brand-accent text-white"
                        : "bg-foreground/5 hover:bg-foreground/10 text-foreground/70"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    SERP Live Preview
                  </button>

                  <button
                    onClick={() => setActiveViewTab("html")}
                    className={`font-mono text-xs font-bold uppercase px-3 py-1.5 rounded-sm transition-colors flex items-center gap-1.5 ${
                      activeViewTab === "html"
                        ? "bg-brand-accent text-white"
                        : "bg-foreground/5 hover:bg-foreground/10 text-foreground/70"
                    }`}
                  >
                    <Code className="w-3.5 h-3.5" />
                    HTML Meta Code
                  </button>

                  <button
                    onClick={() => setActiveViewTab("jsonld")}
                    className={`font-mono text-xs font-bold uppercase px-3 py-1.5 rounded-sm transition-colors flex items-center gap-1.5 ${
                      activeViewTab === "jsonld"
                        ? "bg-brand-accent text-white"
                        : "bg-foreground/5 hover:bg-foreground/10 text-foreground/70"
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    JSON-LD Schema
                  </button>
                </div>

                <span className="font-mono text-[10px] text-foreground/50 uppercase hidden sm:inline">
                  URL: /{seoResult.slug}
                </span>
              </div>

              {/* SERP Preview Mode */}
              {activeViewTab === "preview" && (
                <div className="space-y-6">
                  {/* Google SERP Snippet Box */}
                  <div className="bg-white text-slate-900 p-5 rounded-md border border-slate-200 shadow-sm font-sans space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <div className="w-5 h-5 rounded-full bg-slate-900 text-amber-400 font-bold font-mono text-[9px] flex items-center justify-center">
                        GS
                      </div>
                      <div className="flex flex-col">
                        <span className="text-slate-900 font-semibold text-[11px] leading-tight">Gipping Studios</span>
                        <span className="text-slate-500 text-[10px] leading-tight">https://gippingstudios.co.uk &rsaquo; {seoResult.slug}</span>
                      </div>
                    </div>

                    <h4 className="text-blue-700 hover:underline text-lg font-normal leading-snug cursor-pointer pt-1 font-sans">
                      {seoResult.title}
                    </h4>

                    <p className="text-slate-600 text-xs leading-normal">
                      {seoResult.description}
                    </p>
                  </div>

                  {/* Character Metrics Meters */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-foreground/5 border border-foreground/10 rounded-sm">
                      <div className="flex justify-between items-center text-xs font-mono mb-1">
                        <span className="font-bold uppercase text-foreground/70">Title Length</span>
                        <span className={`font-bold ${titleLength >= 50 && titleLength <= 60 ? "text-emerald-500" : "text-amber-500"}`}>
                          {titleLength} / 60 chars
                        </span>
                      </div>
                      <div className="w-full bg-foreground/10 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${titleLength >= 50 && titleLength <= 60 ? "bg-emerald-500" : "bg-amber-500"}`}
                          style={{ width: `${Math.min(100, (titleLength / 60) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="p-3 bg-foreground/5 border border-foreground/10 rounded-sm">
                      <div className="flex justify-between items-center text-xs font-mono mb-1">
                        <span className="font-bold uppercase text-foreground/70">Meta Desc Length</span>
                        <span className={`font-bold ${descLength >= 140 && descLength <= 160 ? "text-emerald-500" : "text-amber-500"}`}>
                          {descLength} / 160 chars
                        </span>
                      </div>
                      <div className="w-full bg-foreground/10 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${descLength >= 140 && descLength <= 160 ? "bg-emerald-500" : "bg-amber-500"}`}
                          style={{ width: `${Math.min(100, (descLength / 160) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Generated Keywords Tags */}
                  <div>
                    <label className="font-mono text-xs font-bold uppercase tracking-wider block text-foreground/70 mb-2">
                      Target Focus Keywords:
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {seoResult.keywords?.map((kw, i) => (
                        <span key={i} className="font-mono text-xs bg-brand-accent/10 text-brand-accent border border-brand-accent/30 px-2.5 py-1 rounded-sm font-semibold">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* HTML Code View */}
              {activeViewTab === "html" && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs font-bold uppercase text-foreground/70">
                      Copy HTML &lt;head&gt; Meta Snippet
                    </span>
                    <button
                      onClick={() => handleCopy(generateHtmlMetaCode(), "html")}
                      className="font-mono text-xs font-bold uppercase px-3 py-1.5 bg-brand-accent text-white hover:bg-amber-600 transition-colors rounded-sm flex items-center gap-1.5"
                    >
                      {copiedField === "html" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedField === "html" ? "COPIED TO CLIPBOARD" : "COPY HTML CODE"}
                    </button>
                  </div>

                  <pre className="p-4 bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto rounded-sm border border-slate-800 leading-relaxed max-h-[320px]">
                    {generateHtmlMetaCode()}
                  </pre>
                </div>
              )}

              {/* JSON-LD Schema View */}
              {activeViewTab === "jsonld" && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs font-bold uppercase text-foreground/70">
                      Copy Structured Data JSON-LD
                    </span>
                    <button
                      onClick={() => handleCopy(JSON.stringify(seoResult.schemaJson, null, 2), "jsonld")}
                      className="font-mono text-xs font-bold uppercase px-3 py-1.5 bg-brand-accent text-white hover:bg-amber-600 transition-colors rounded-sm flex items-center gap-1.5"
                    >
                      {copiedField === "jsonld" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedField === "jsonld" ? "COPIED TO CLIPBOARD" : "COPY JSON-LD"}
                    </button>
                  </div>

                  <pre className="p-4 bg-slate-950 text-amber-300 font-mono text-xs overflow-x-auto rounded-sm border border-slate-800 leading-relaxed max-h-[320px]">
                    {`<script type="application/ld+json">\n${JSON.stringify(seoResult.schemaJson, null, 2)}\n</script>`}
                  </pre>
                </div>
              )}

            </div>
          ) : (
            <div className="h-64 bg-foreground/5 border border-dashed border-foreground/20 rounded-sm flex flex-col items-center justify-center text-foreground/50 space-y-2">
              <Search className="w-8 h-8 opacity-40" />
              <p className="font-mono text-xs uppercase tracking-wider">Enter a page idea on the left & click Generate</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

import { useState } from "react";
import { Copy, Check, Download, Sparkles, ArrowLeft, Layers, Palette, Type, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { GippingLogo } from "../components/GippingLogo";

export function BrandGuidelines({ embedded = false }: { embedded?: boolean } = {}) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [sampleText, setSampleText] = useState("Gipping Studios Web Design");

  const colors = [
    {
      name: "DARK NAVY",
      hex: "#0F172A",
      bgClass: "bg-[#0F172A]",
      textClass: "text-white",
      cmyk: "C: 82  M: 71  Y: 43  K: 58",
      usage: "Primary text, structural headers, high-contrast panels"
    },
    {
      name: "HERITAGE GOLD",
      hex: "#F59E0B",
      bgClass: "bg-[#F59E0B]",
      textClass: "text-brand-navy",
      cmyk: "C: 0  M: 41  Y: 96  K: 0",
      usage: "Primary accent, primary buttons, badges, highlight key elements"
    },
    {
      name: "CREAM CANVAS",
      hex: "#FAF8F5",
      bgClass: "bg-[#FAF8F5] border border-slate-300",
      textClass: "text-brand-navy",
      cmyk: "C: 2  M: 3  Y: 6  K: 0",
      usage: "Main website background, soft contrast card containers"
    },
    {
      name: "SLATE INDUSTRIAL",
      hex: "#475569",
      bgClass: "bg-[#475569]",
      textClass: "text-white",
      cmyk: "C: 60  M: 48  Y: 38  K: 28",
      usage: "Metadata, secondary text, rules and structural borders"
    }
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className={embedded ? "py-4 px-0 max-w-full mx-auto" : "py-12 px-4 md:px-8 max-w-[1450px] mx-auto min-h-screen"}>
      {/* Navigation & Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b-2 border-brand-navy">
        <div>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-brand-navy mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to About Us
          </Link>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter text-brand-navy flex items-center gap-3">
            GIPPING STUDIOS BRAND SPECIFICATION
          </h1>
        </div>

        <button
          onClick={() => window.print()}
          className="bg-brand-navy text-white hover:bg-slate-800 px-5 py-2.5 font-mono text-xs font-extrabold uppercase tracking-widest flex items-center gap-2 border border-brand-navy shadow-sm transition-colors"
        >
          <Download className="w-4 h-4 text-amber-400" />
          <span>PRINT / SAVE SPEC SHEET</span>
        </button>
      </div>

      {/* Main Two-Panel Brand Chart (Matching User Screenshot Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-4 border-brand-navy shadow-2xl overflow-hidden bg-white">
        
        {/* ================= LEFT PANEL: LIGHT CREAM ================= */}
        <div className="bg-[#FAF8F5] p-8 md:p-12 border-b-4 lg:border-b-0 lg:border-r-4 border-brand-navy flex flex-col justify-between relative">
          <div>
            {/* Header Tag */}
            <div className="font-mono text-xs font-bold tracking-widest uppercase text-amber-800/80 mb-8 border-b border-amber-800/20 pb-2">
              BRAND FONT AND COLOR PALETTE
            </div>

            {/* Typography Section */}
            <div className="mb-12">
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Primary Font
                </span>
                <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Headlines and Body Copy
                </span>
              </div>

              {/* Big Font Title */}
              <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-[#0F172A] mb-6 font-sans">
                Space Grotesk
              </h2>

              <div className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 border-t border-slate-300 pt-3">
                Regular & Bold Specimen
              </div>

              {/* Character Specimen Box */}
              <div className="bg-white/80 border border-slate-300 p-6 font-mono text-sm tracking-widest text-[#0F172A] leading-relaxed space-y-2 rounded-xs shadow-xs">
                <p className="font-semibold break-all">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                </p>
                <p className="break-all text-slate-700">
                  abcdefghijklmnopqrstuvwxyz
                </p>
                <p className="font-bold text-amber-600 tracking-widest">
                  0123456789 !@#$%^&*()
                </p>
              </div>

              {/* Live Font Tester */}
              <div className="mt-6">
                <label className="block font-mono text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">
                  Live Typography Preview:
                </label>
                <input
                  type="text"
                  value={sampleText}
                  onChange={(e) => setSampleText(e.target.value)}
                  className="w-full bg-white border border-slate-300 px-3 py-2 text-sm font-semibold text-brand-navy focus:outline-none focus:border-amber-500 font-sans"
                  placeholder="Type sample text..."
                />
              </div>
            </div>

            {/* Color Palette Section */}
            <div>
              <div className="font-mono text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 border-t border-slate-300 pt-4">
                Color Palette
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {colors.map((c) => (
                  <div key={c.hex} className="flex flex-col">
                    {/* Color Swatch Box */}
                    <div
                      onClick={() => handleCopy(c.hex)}
                      className={`h-24 sm:h-28 ${c.bgClass} relative cursor-pointer group p-3 flex flex-col justify-between transition-transform hover:-translate-y-1 shadow-xs`}
                      title="Click to copy Hex code"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-80">
                          {c.hex}
                        </span>
                        {copiedHex === c.hex ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest">
                        {copiedHex === c.hex ? "COPIED!" : "COPY"}
                      </span>
                    </div>

                    {/* Meta Values */}
                    <div className="mt-2 font-mono text-[10px] text-slate-600 leading-tight">
                      <div className="font-bold uppercase text-slate-900">{c.name}</div>
                      <div className="text-slate-500 font-semibold">{c.hex}</div>
                      <div className="text-[9px] text-slate-400 mt-0.5">{c.cmyk}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-4 border-t border-slate-300/80 font-mono text-[10px] uppercase tracking-widest text-slate-400 flex justify-between">
            <span>Gipping Studios © 2026</span>
            <span>Suffolk, UK</span>
          </div>
        </div>

        {/* ================= RIGHT PANEL: DARK CHARCOAL ================= */}
        <div className="bg-[#111317] text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
          <div>
            {/* Header Tag */}
            <div className="font-mono text-xs font-bold tracking-widest uppercase text-amber-400/90 mb-8 border-b border-white/10 pb-2">
              OFFICIAL LOGO & FAVICON ICONOGRAPHY
            </div>

            {/* Official Logo & Favicon Showcase Box */}
            <div className="border-2 border-amber-400 p-6 bg-white/5 mb-8 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs font-extrabold uppercase text-amber-400 tracking-wider">
                  OFFICIAL BRAND LOGO & LOCKUP
                </span>
                <span className="font-mono text-[10px] uppercase bg-amber-500 text-brand-navy px-2 py-0.5 font-bold">
                  2026 EDITION
                </span>
              </div>

              {/* Main Lockup Display */}
              <div className="bg-brand-navy border border-white/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-sm shadow-inner">
                <GippingLogo size={52} showText={true} />
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-1 font-bold">
                    PRIMARY LOGO LOCKUP
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {/* SVG Vector Logo Amber */}
                <div className="bg-brand-navy border border-white/20 p-4 flex flex-col items-center justify-center text-center">
                  <div className="mb-2">
                    <GippingLogo size={44} variant="amber" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-white uppercase tracking-wider">Brutalist Block G</span>
                  <span className="font-mono text-[8px] text-amber-400 uppercase">Primary Vector Mark</span>
                </div>

                {/* SVG Vector Logo White */}
                <div className="bg-brand-navy border border-white/20 p-4 flex flex-col items-center justify-center text-center">
                  <div className="mb-2">
                    <GippingLogo size={44} variant="white" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-white uppercase tracking-wider">Monochrome White</span>
                  <span className="font-mono text-[8px] text-slate-300 uppercase">High Contrast</span>
                </div>

                {/* SVG Vector Logo Dark on Light */}
                <div className="bg-slate-100 border border-slate-300 p-4 flex flex-col items-center justify-center text-center">
                  <div className="mb-2">
                    <GippingLogo size={44} variant="navy" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-slate-900 uppercase tracking-wider">Navy Mark</span>
                  <span className="font-mono text-[8px] text-slate-600 uppercase">Light Theme</span>
                </div>
              </div>
            </div>

            <div className="font-mono text-xs font-bold tracking-widest uppercase text-slate-400 mb-4">
              SECONDARY MARKS AND BRAND PATTERNS
            </div>

            {/* Secondary Marks 2x2 Grid */}
            <div className="grid grid-cols-2 gap-8 my-8">
              
              {/* Mark 1: Stacked Type Mark */}
              <div className="border border-white/10 p-6 flex flex-col items-center justify-center min-h-[160px] bg-white/5 hover:border-amber-400/40 transition-colors group">
                <div className="text-center font-mono">
                  <div className="text-2xl font-black tracking-widest text-amber-400">
                    G : S
                  </div>
                  <div className="w-12 h-0.5 bg-amber-400 my-1 mx-auto"></div>
                  <div className="text-[10px] font-bold tracking-[0.25em] text-white uppercase">
                    STUDIOS
                  </div>
                </div>
                <span className="mt-4 font-mono text-[9px] uppercase tracking-widest text-slate-500 group-hover:text-slate-400">
                  PRIMARY STACK
                </span>
              </div>

              {/* Mark 2: Diamond Seal */}
              <div className="border border-white/10 p-6 flex flex-col items-center justify-center min-h-[160px] bg-white/5 hover:border-amber-400/40 transition-colors group">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <div className="absolute inset-0 border-2 border-amber-400/80 rotate-45"></div>
                  <div className="relative font-mono text-center">
                    <div className="text-xs font-black tracking-widest text-white">
                      STOWMARKET
                    </div>
                    <div className="text-[10px] font-extrabold text-amber-400 tracking-wider">
                      UK
                    </div>
                  </div>
                </div>
                <span className="mt-4 font-mono text-[9px] uppercase tracking-widest text-slate-500 group-hover:text-slate-400">
                  HERITAGE DIAMOND
                </span>
              </div>

              {/* Mark 3: Circular Stamp */}
              <div className="border border-white/10 p-6 flex flex-col items-center justify-center min-h-[160px] bg-white/5 hover:border-amber-400/40 transition-colors group">
                <div className="w-22 h-22 rounded-full border-2 border-amber-400/80 p-1 flex items-center justify-center">
                  <div className="w-full h-full rounded-full border border-dashed border-white/30 flex items-center justify-center text-center font-mono p-1">
                    <div className="text-[9px] font-black uppercase tracking-tighter text-white leading-tight">
                      GIPPING<br />
                      <span className="text-amber-400 text-[8px]">EST. 2024</span><br />
                      SUFFOLK
                    </div>
                  </div>
                </div>
                <span className="mt-4 font-mono text-[9px] uppercase tracking-widest text-slate-500 group-hover:text-slate-400">
                  CIRCULAR SEAL
                </span>
              </div>

              {/* Mark 4: River Mill Architectural Arch */}
              <div className="border border-white/10 p-6 flex flex-col items-center justify-center min-h-[160px] bg-white/5 hover:border-amber-400/40 transition-colors group">
                <div className="border-2 border-amber-400 px-3 py-2 rounded-t-full text-center font-mono bg-black/40">
                  <div className="w-6 h-8 border border-amber-400/60 rounded-t-full mx-auto my-1 flex items-center justify-center text-[10px] font-bold text-amber-400">
                    G
                  </div>
                  <div className="w-6 h-8 border border-amber-400/60 rounded-t-full mx-auto my-1 flex items-center justify-center text-[10px] font-bold text-amber-400">
                    S
                  </div>
                </div>
                <span className="mt-4 font-mono text-[9px] uppercase tracking-widest text-slate-500 group-hover:text-slate-400">
                  ARCHITECTURAL ARCH
                </span>
              </div>

            </div>
          </div>

          {/* Bottom Architectural Stepped Pattern (Recreating bottom section of reference image) */}
          <div className="mt-8 pt-6 border-t border-white/10 relative">
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400/80 mb-2">
              BRAND PATTERN: STOWMARKET ARCHES
            </div>

            {/* Stepped Architectural Arches SVG Graphic Pattern */}
            <div className="w-full h-32 relative overflow-hidden bg-gradient-to-t from-amber-600/20 to-transparent border border-white/10 p-2 rounded-xs">
              <svg viewBox="0 0 500 120" className="w-full h-full text-amber-500/80" fill="currentColor">
                {/* Stepped arch structures matching the reference photo */}
                <path d="M 0 120 L 0 90 A 20 20 0 0 1 40 90 L 40 120 Z" opacity="0.9" />
                <path d="M 50 120 L 50 80 A 20 20 0 0 1 90 80 L 90 120 Z" opacity="0.9" />
                <path d="M 100 120 L 100 70 A 20 20 0 0 1 140 70 L 140 120 Z" opacity="0.9" />
                <path d="M 150 120 L 150 60 A 20 20 0 0 1 190 60 L 190 120 Z" opacity="0.9" />
                <path d="M 200 120 L 200 50 A 20 20 0 0 1 240 50 L 240 120 Z" opacity="0.9" />
                <path d="M 250 120 L 250 40 A 20 20 0 0 1 290 40 L 290 120 Z" opacity="0.9" />
                <path d="M 300 120 L 300 30 A 20 20 0 0 1 340 30 L 340 120 Z" opacity="0.9" />
                <path d="M 350 120 L 350 20 A 20 20 0 0 1 390 20 L 390 120 Z" opacity="0.9" />
                <path d="M 400 120 L 400 10 A 20 20 0 0 1 440 10 L 440 120 Z" opacity="0.9" />
                <path d="M 450 120 L 450 0 A 20 20 0 0 1 490 0 L 490 120 Z" opacity="0.9" />
                {/* Diagonal baseline */}
                <line x1="0" y1="95" x2="500" y2="5" stroke="#F59E0B" strokeWidth="4" />
              </svg>
            </div>
          </div>

        </div>

      </div>

      {/* Breakdown Details */}
      <div className="mt-12 bg-white border-2 border-brand-navy p-6 md:p-8 shadow-lg">
        <h3 className="text-xl font-extrabold uppercase tracking-tight text-brand-navy mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-500" />
          BRAND ASSETS & USAGE RULES
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs text-slate-700">
          <div className="border-l-2 border-amber-500 pl-4">
            <h4 className="font-bold uppercase text-brand-navy mb-1">Color Application</h4>
            <p className="leading-relaxed">
              Always use Dark Navy (#0F172A) for typography on Cream Canvas backgrounds to preserve maximum legibility and accessibility.
            </p>
          </div>
          <div className="border-l-2 border-amber-500 pl-4">
            <h4 className="font-bold uppercase text-brand-navy mb-1">Typography Alignment</h4>
            <p className="leading-relaxed">
              Space Grotesk is used for display headlines. All metadata and badges utilize tracked-out uppercase monospace fonts.
            </p>
          </div>
          <div className="border-l-2 border-amber-500 pl-4">
            <h4 className="font-bold uppercase text-brand-navy mb-1">Secondary Marks</h4>
            <p className="leading-relaxed">
              Use secondary marks (Diamond Seal, Circular Stamp) for favicons, social avatars, print collateral, and footer stamps.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

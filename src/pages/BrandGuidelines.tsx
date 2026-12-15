import { useState } from "react";
import { Copy, Check, Download, Sparkles, ArrowLeft, Layers, Palette, Type, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { GippingLogo } from "../components/GippingLogo";

export function BrandGuidelines({ embedded = false }: { embedded?: boolean } = {}) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [sampleText, setSampleText] = useState("Gipping Studios Web Design");

  const colors = [
    {
      name: "DEEP PINE",
      hex: "#163237",
      bgClass: "bg-[#163237]",
      textClass: "text-[#F5F8FF]",
      cmyk: "C: 84  M: 52  Y: 56  K: 58",
      usage: "Primary ink, structural headers, logo block, dark surfaces"
    },
    {
      name: "ICE CANVAS",
      hex: "#F5F8FF",
      bgClass: "bg-[#F5F8FF] border border-[#163237]/25",
      textClass: "text-[#163237]",
      cmyk: "C: 4  M: 2  Y: 0  K: 0",
      usage: "Main website background, crisp high-contrast light canvas"
    },
    {
      name: "RIVER SLATE",
      hex: "#2A5C64",
      bgClass: "bg-[#2A5C64]",
      textClass: "text-[#F5F8FF]",
      cmyk: "C: 82  M: 42  Y: 46  K: 22",
      usage: "Secondary accent, key labels, interactive emphasis"
    },
    {
      name: "MIST TINT",
      hex: "#E4ECF2",
      bgClass: "bg-[#E4ECF2] border border-[#163237]/20",
      textClass: "text-[#163237]",
      cmyk: "C: 12  M: 5  Y: 3  K: 0",
      usage: "Soft tag highlights, hover panels, subtle callout surfaces"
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
          className="bg-[#163237] text-[#F5F8FF] hover:bg-[#0E2226] px-5 py-2.5 font-mono text-xs font-extrabold uppercase tracking-widest flex items-center gap-2 border border-[#163237] shadow-sm transition-colors"
        >
          <Download className="w-4 h-4 text-[#A8C2CA]" />
          <span>PRINT / SAVE SPEC SHEET</span>
        </button>
      </div>

      {/* Main Two-Panel Brand Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-4 border-[#163237] shadow-2xl overflow-hidden bg-white">
        
        {/* ================= LEFT PANEL: ICE CANVAS ================= */}
        <div className="bg-[#F5F8FF] p-8 md:p-12 border-b-4 lg:border-b-0 lg:border-r-4 border-[#163237] flex flex-col justify-between relative">
          <div>
            {/* Header Tag */}
            <div className="font-mono text-xs font-bold tracking-widest uppercase text-[#2A5C64] mb-8 border-b border-[#163237]/20 pb-2">
              BRAND FONT AND COLOR PALETTE
            </div>

            {/* Typography Section */}
            <div className="mb-12">
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-mono text-xs font-bold text-[#5C7378] uppercase tracking-wider">
                  Primary Font
                </span>
                <span className="font-mono text-xs font-bold text-[#5C7378] uppercase tracking-wider">
                  Headlines and Body Copy
                </span>
              </div>

              {/* Big Font Title */}
              <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-[#163237] mb-6 font-sans">
                Plus Jakarta Sans
              </h2>

              <div className="font-mono text-xs font-bold text-[#5C7378] uppercase tracking-widest mb-3 border-t border-[#163237]/20 pt-3">
                Regular &amp; Bold Specimen
              </div>

              {/* Character Specimen Box */}
              <div className="bg-white border border-[#163237]/20 p-6 font-mono text-sm tracking-widest text-[#163237] leading-relaxed space-y-2 rounded-xs shadow-xs">
                <p className="font-semibold break-all">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                </p>
                <p className="break-all text-[#5C7378]">
                  abcdefghijklmnopqrstuvwxyz
                </p>
                <p className="font-bold text-[#2A5C64] tracking-widest">
                  0123456789 !@#$%^&amp;*()
                </p>
              </div>

              {/* Live Font Tester */}
              <div className="mt-6">
                <label className="block font-mono text-[10px] uppercase tracking-widest font-bold text-[#5C7378] mb-1">
                  Live Typography Preview:
                </label>
                <input
                  type="text"
                  value={sampleText}
                  onChange={(e) => setSampleText(e.target.value)}
                  className="w-full bg-white border border-[#163237]/30 px-3 py-2 text-sm font-semibold text-[#163237] focus:outline-none focus:border-[#163237] font-sans"
                  placeholder="Type sample text..."
                />
              </div>
            </div>

            {/* Color Palette Section */}
            <div>
              <div className="font-mono text-xs font-bold text-[#5C7378] uppercase tracking-wider mb-4 border-t border-[#163237]/20 pt-4">
                Color Palette
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {colors.map((c) => (
                  <div key={c.hex} className="flex flex-col">
                    {/* Color Swatch Box */}
                    <div
                      onClick={() => handleCopy(c.hex)}
                      className={`h-24 sm:h-28 ${c.bgClass} ${c.textClass} relative cursor-pointer group p-3 flex flex-col justify-between transition-transform hover:-translate-y-1 shadow-xs`}
                      title="Click to copy Hex code"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-85">
                          {c.hex}
                        </span>
                        {copiedHex === c.hex ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest">
                        {copiedHex === c.hex ? "COPIED!" : "COPY"}
                      </span>
                    </div>

                    {/* Meta Values */}
                    <div className="mt-2 font-mono text-[10px] text-[#5C7378] leading-tight">
                      <div className="font-bold uppercase text-[#163237]">{c.name}</div>
                      <div className="text-[#2A5C64] font-semibold">{c.hex}</div>
                      <div className="text-[9px] text-[#5C7378] mt-0.5">{c.cmyk}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-4 border-t border-[#163237]/20 font-mono text-[10px] uppercase tracking-widest text-[#5C7378] flex justify-between">
            <span>Gipping Studios &copy; 2026</span>
            <span>Suffolk, UK</span>
          </div>
        </div>

        {/* ================= RIGHT PANEL: DEEP PINE ================= */}
        <div className="bg-[#0E2226] text-[#F5F8FF] p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
          <div>
            {/* Header Tag */}
            <div className="font-mono text-xs font-bold tracking-widest uppercase text-[#A8C2CA] mb-8 border-b border-white/10 pb-2">
              OFFICIAL LOGO &amp; FAVICON ICONOGRAPHY
            </div>

            {/* Official Logo & Favicon Showcase Box */}
            <div className="border-2 border-[#A8C2CA]/50 p-6 bg-white/5 mb-8 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs font-extrabold uppercase text-[#A8C2CA] tracking-wider">
                  OFFICIAL BRAND LOGO &amp; LOCKUP
                </span>
                <span className="font-mono text-[10px] uppercase bg-[#F5F8FF] text-[#163237] px-2 py-0.5 font-bold">
                  2026 EDITION
                </span>
              </div>

              {/* Main Lockup Display */}
              <div className="bg-[#F5F8FF] border border-white/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-sm shadow-inner">
                <GippingLogo size={44} showText={true} variant="dark" />
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase bg-[#E4ECF2] text-[#163237] border border-[#163237]/30 px-2 py-1 font-bold">
                    PRIMARY LOGO LOCKUP
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {/* Pine Square on Dark */}
                <div className="bg-[#163237] border border-white/20 p-4 flex flex-col items-center justify-center text-center">
                  <div className="mb-2">
                    <GippingLogo size={44} variant="light" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[#F5F8FF] uppercase tracking-wider">Light Mark</span>
                  <span className="font-mono text-[8px] text-[#A8C2CA] uppercase">Dark Surfaces</span>
                </div>

                {/* Tight Lockup on Dark */}
                <div className="bg-[#163237] border border-white/20 p-4 flex flex-col items-center justify-center text-center">
                  <div className="mb-2">
                    <GippingLogo size={28} showText={true} variant="light" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[#F5F8FF] uppercase tracking-wider">Dark Lockup</span>
                  <span className="font-mono text-[8px] text-[#A8C2CA] uppercase">Keyline Frame</span>
                </div>

                {/* Dark on Light */}
                <div className="bg-[#F5F8FF] border border-[#163237]/20 p-4 flex flex-col items-center justify-center text-center">
                  <div className="mb-2">
                    <GippingLogo size={44} variant="dark" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[#163237] uppercase tracking-wider">Pine Mark</span>
                  <span className="font-mono text-[8px] text-[#2A5C64] uppercase">Light Theme</span>
                </div>
              </div>
            </div>

            <div className="font-mono text-xs font-bold tracking-widest uppercase text-[#A8C2CA] mb-4">
              SECONDARY MARKS AND BRAND PATTERNS
            </div>

            {/* Secondary Marks 2x2 Grid */}
            <div className="grid grid-cols-2 gap-8 my-8">
              
              {/* Mark 1: Stacked Type Mark */}
              <div className="border border-white/10 p-6 flex flex-col items-center justify-center min-h-[160px] bg-white/5 hover:border-[#A8C2CA]/50 transition-colors group">
                <div className="text-center font-mono">
                  <div className="text-2xl font-black tracking-widest text-[#F5F8FF]">
                    G : S
                  </div>
                  <div className="w-12 h-0.5 bg-[#A8C2CA] my-1 mx-auto"></div>
                  <div className="text-[10px] font-bold tracking-[0.25em] text-[#DCE7EE] uppercase">
                    STUDIOS
                  </div>
                </div>
                <span className="mt-4 font-mono text-[9px] uppercase tracking-widest text-[#A8C2CA]/70 group-hover:text-[#A8C2CA]">
                  PRIMARY STACK
                </span>
              </div>

              {/* Mark 2: Diamond Seal */}
              <div className="border border-white/10 p-6 flex flex-col items-center justify-center min-h-[160px] bg-white/5 hover:border-[#A8C2CA]/50 transition-colors group">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <div className="absolute inset-0 border-2 border-[#A8C2CA]/80 rotate-45"></div>
                  <div className="relative font-mono text-center">
                    <div className="text-xs font-black tracking-widest text-[#F5F8FF]">
                      STOWMARKET
                    </div>
                    <div className="text-[10px] font-extrabold text-[#A8C2CA] tracking-wider">
                      UK
                    </div>
                  </div>
                </div>
                <span className="mt-4 font-mono text-[9px] uppercase tracking-widest text-[#A8C2CA]/70 group-hover:text-[#A8C2CA]">
                  HERITAGE DIAMOND
                </span>
              </div>

              {/* Mark 3: Circular Stamp */}
              <div className="border border-white/10 p-6 flex flex-col items-center justify-center min-h-[160px] bg-white/5 hover:border-[#A8C2CA]/50 transition-colors group">
                <div className="w-22 h-22 rounded-full border-2 border-[#A8C2CA]/80 p-1 flex items-center justify-center">
                  <div className="w-full h-full rounded-full border border-dashed border-white/30 flex items-center justify-center text-center font-mono p-1">
                    <div className="text-[9px] font-black uppercase tracking-tighter text-[#F5F8FF] leading-tight">
                      GIPPING<br />
                      <span className="text-[#A8C2CA] text-[8px]">EST. 2024</span><br />
                      SUFFOLK
                    </div>
                  </div>
                </div>
                <span className="mt-4 font-mono text-[9px] uppercase tracking-widest text-[#A8C2CA]/70 group-hover:text-[#A8C2CA]">
                  CIRCULAR SEAL
                </span>
              </div>

              {/* Mark 4: River Mill Architectural Arch */}
              <div className="border border-white/10 p-6 flex flex-col items-center justify-center min-h-[160px] bg-white/5 hover:border-[#A8C2CA]/50 transition-colors group">
                <div className="border-2 border-[#A8C2CA] px-3 py-2 rounded-t-full text-center font-mono bg-[#163237]">
                  <div className="w-6 h-8 border border-[#A8C2CA]/60 rounded-t-full mx-auto my-1 flex items-center justify-center text-[10px] font-bold text-[#F5F8FF]">
                    G
                  </div>
                  <div className="w-6 h-8 border border-[#A8C2CA]/60 rounded-t-full mx-auto my-1 flex items-center justify-center text-[10px] font-bold text-[#F5F8FF]">
                    S
                  </div>
                </div>
                <span className="mt-4 font-mono text-[9px] uppercase tracking-widest text-[#A8C2CA]/70 group-hover:text-[#A8C2CA]">
                  ARCHITECTURAL ARCH
                </span>
              </div>

            </div>
          </div>

          {/* Bottom Architectural Stepped Pattern */}
          <div className="mt-8 pt-6 border-t border-white/10 relative">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#A8C2CA] mb-2">
              BRAND PATTERN: STOWMARKET ARCHES
            </div>

            {/* Stepped Architectural Arches SVG Graphic Pattern */}
            <div className="w-full h-32 relative overflow-hidden bg-gradient-to-t from-[#2A5C64]/30 to-transparent border border-white/10 p-2 rounded-xs">
              <svg viewBox="0 0 500 120" className="w-full h-full text-[#2A5C64]" fill="currentColor">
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
                <line x1="0" y1="95" x2="500" y2="5" stroke="#A8C2CA" strokeWidth="4" />
              </svg>
            </div>
          </div>

        </div>

      </div>

      {/* Breakdown Details */}
      <div className="mt-12 bg-white border-2 border-[#163237] p-6 md:p-8 shadow-lg">
        <h3 className="text-xl font-extrabold uppercase tracking-tight text-[#163237] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#2A5C64]" />
          BRAND ASSETS &amp; USAGE RULES
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs text-[#5C7378]">
          <div className="border border-[#163237]/20 bg-[#F5F8FF] p-4">
            <h4 className="font-bold uppercase text-[#163237] mb-1">Color Application</h4>
            <p className="leading-relaxed">
              Always use Deep Pine (#163237) for primary typography on Ice Canvas (#F5F8FF) backgrounds to preserve clean editorial contrast and legibility.
            </p>
          </div>
          <div className="border border-[#163237]/20 bg-[#F5F8FF] p-4">
            <h4 className="font-bold uppercase text-[#163237] mb-1">Typography Alignment</h4>
            <p className="leading-relaxed">
              Plus Jakarta Sans is used for display headlines and body text. Metadata labels and tags use JetBrains Mono in uppercase.
            </p>
          </div>
          <div className="border border-[#163237]/20 bg-[#F5F8FF] p-4">
            <h4 className="font-bold uppercase text-[#163237] mb-1">Logo Lockup</h4>
            <p className="leading-relaxed">
              Place the Deep Pine logo block over Ice Canvas (#F5F8FF) or crisp white backgrounds, and add a subtle white keyline when placed on dark panels.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

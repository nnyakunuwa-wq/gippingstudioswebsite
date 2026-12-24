import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useState, useRef, useMemo } from "react";
import { useAppData } from "../lib/data-service";
import { addons } from "../data";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Palette,
  Wrench,
  Layout,
  CalendarCheck,
  MapPin,
  Zap,
} from "lucide-react";
import { PortfolioThumbnail } from "../components/PortfolioThumbnail";
import { FaqSection } from "../components/FaqSection";

const IMG_RIVER_MIST = "/assets/aistudio/cc-4_06183e97.webp";
const IMG_DAWN_WILLOWS = "/assets/aistudio/suffolk-123_ec1cde67.webp";
const IMG_COASTAL_BLOOMS = "/assets/aistudio/suffolk-2-2_45ead272.webp";
const IMG_SUNSET_BEACH = "/assets/aistudio/suffolk-35_0520f4cb.webp";
const IMG_TIMBER_COTTAGES = "/assets/aistudio/image-asset_9e2a89a2.webp";

const TIER_THEMES = [
  { bg: "bg-[#586F61]", border: "border-[#586F61]", soft: "bg-[#DFE6E1]", text: "text-[#586F61]", hex: "#586F61", label: "Starter" },
  { bg: "bg-[#C85A32]", border: "border-[#C85A32]", soft: "bg-[#F3DDD4]", text: "text-[#C85A32]", hex: "#C85A32", label: "Most Popular" },
  { bg: "bg-[#C9727B]", border: "border-[#C9727B]", soft: "bg-[#F2DFE1]", text: "text-[#A8535D]", hex: "#C9727B", label: "Bespoke" },
  { bg: "bg-[#4F6480]", border: "border-[#4F6480]", soft: "bg-[#DDE3EB]", text: "text-[#4F6480]", hex: "#4F6480", label: "Website + App" },
];

const CAPABILITIES = [
  {
    num: "01",
    title: "Custom Websites",
    desc: "Hand-coded, mobile-first layouts built around your services, prices, and real photography.",
    icon: Layout,
    bg: "bg-[#586F61]",
    tag: "Cottage Sage",
  },
  {
    num: "02",
    title: "Booking Apps",
    desc: "Dedicated booking PWA so clients pick slots anytime while you get instant push alerts.",
    icon: CalendarCheck,
    bg: "bg-[#4F6480]",
    tag: "Estuary Slate",
  },
  {
    num: "03",
    title: "Local SEO",
    desc: "Structured metadata and clean page speed so customers across Suffolk find you clearly.",
    icon: MapPin,
    bg: "bg-[#C9727B]",
    tag: "Suffolk Pink",
  },
  {
    num: "04",
    title: "Fast Launches",
    desc: "From first chat to live domain in 1 to 2 weeks with a simple 50/50 payment split.",
    icon: Zap,
    bg: "bg-[#C85A32]",
    tag: "Terracotta",
  },
];

function parsePriceNumber(priceStr?: string): number {
  if (!priceStr) return 0;
  const match = priceStr.replace(/,/g, "").match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

export function Home() {
  const { packages, portfolio, settings } = useAppData();
  const [selectedPkgIdx, setSelectedPkgIdx] = useState(1 < packages.length ? 1 : 0);
  const [includeLogo, setIncludeLogo] = useState(false);
  const [includeCare, setIncludeCare] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  const safeIdx = selectedPkgIdx < packages.length ? selectedPkgIdx : 0;
  const activePkg = packages[safeIdx];
  const activeTheme = TIER_THEMES[safeIdx % TIER_THEMES.length];

  const basePrice = useMemo(() => parsePriceNumber(activePkg?.price), [activePkg?.price]);
  const oneOffTotal = basePrice + (includeLogo ? 20 : 0);
  const depositAmount = Math.round(oneOffTotal / 2);

  const primaryProject = portfolio[0];
  const secondaryProject = portfolio[1];

  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#F5F1EC] text-[#1B1F23] selection:bg-[#C85A32] selection:text-white">
      {/* SECTION 1: Full-Bleed Misty Suffolk Sunrise Hero */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[100svh] flex flex-col items-center justify-between overflow-hidden bg-[#E6DCD3]"
      >
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 w-full h-[112%] -top-[4%] pointer-events-none"
        >
          <img
            src={IMG_RIVER_MIST}
            alt="Misty golden sunrise over the winding Suffolk river valley"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(245,241,236,0.68) 0%, rgba(245,241,236,0.18) 42%, rgba(20,25,31,0.58) 100%)",
            }}
          />
        </motion.div>

        <motion.div
          style={{ y: titleY }}
          className="relative z-10 w-full px-5 sm:px-8 pt-24 sm:pt-28 md:pt-28 flex flex-col items-center text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1B1F23]/80 mb-5 flex items-center gap-2"
          >
            <span className="w-6 h-[1.5px] bg-[#C85A32]" />
            <span>Stowmarket &middot; Suffolk &middot; Digital Studio</span>
            <span className="w-6 h-[1.5px] bg-[#C85A32]" />
          </motion.span>

          <h1 className="font-[Archivo] font-normal uppercase tracking-[-0.038em] leading-[0.87] text-[clamp(3rem,9.2vw,8.75rem)] text-[#1B1F23] select-none max-w-[16ch]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                WEB DESIGN
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                IN SUFFOLK
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-5 text-sm sm:text-base text-[#1B1F23]/88 max-w-lg leading-relaxed font-medium"
          >
            Honest, hand-coded websites and booking apps for local trades, galleries, and growing businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={scrollToWork}
              className="inline-flex items-center gap-2 bg-[#F5F1EC]/94 hover:bg-[#F5F1EC] backdrop-blur-sm text-[#1B1F23] text-xs sm:text-sm font-semibold px-6 py-3 border border-[#1B1F23]/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore Work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C85A32] hover:bg-[#14191F] text-white text-xs sm:text-sm font-semibold px-6 py-3 transition-colors whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom Glass Proof Strip over Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="relative z-10 w-full px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="bg-[#14191F]/68 backdrop-blur-md border border-[#F5F1EC]/18 px-5 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[#F5F1EC]">
            <div>
              <span className="font-[Archivo] text-lg font-semibold tabular-nums block leading-tight">From £149</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E2A56B]">Starting Price</span>
            </div>
            <span className="h-7 w-px bg-[#F5F1EC]/20 hidden sm:block" />
            <div>
              <span className="font-[Archivo] text-lg font-semibold tabular-nums block leading-tight">1 to 2 Wks</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#DF9AA1]">Typical Launch</span>
            </div>
            <span className="h-7 w-px bg-[#F5F1EC]/20 hidden sm:block" />
            <div>
              <span className="font-[Archivo] text-lg font-semibold tabular-nums block leading-tight">50 / 50</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A7BBA9]">Simple Split</span>
            </div>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F1EC]/90 drop-shadow-sm">
            {settings?.contactLocation || "Stowmarket, Suffolk, UK"}
          </span>
        </motion.div>
      </section>

      {/* Kinetic Suffolk Dawn Ribbon */}
      <div className="suffolk-dawn-gradient text-[#F5F1EC] py-3 overflow-hidden select-none border-y border-[#14191F]/20">
        <div className="animate-marquee-slow font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] whitespace-nowrap">
          {[0, 1, 2, 3].map((idx) => (
            <span key={idx} className="mr-10 flex items-center gap-10">
              <span>Custom Web Design</span>
              <span className="text-[#E2A56B]">*</span>
              <span>Booking PWAs</span>
              <span className="text-[#DF9AA1]">*</span>
              <span>Stowmarket &amp; Suffolk</span>
              <span className="text-[#A7BBA9]">*</span>
              <span>100% Client Owned</span>
              <span className="text-[#9FB2C9]">*</span>
              <span>Reply Within 24 Hours</span>
              <span className="text-[#E2A56B]">*</span>
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 2: Colorful Suffolk Capabilities Quad */}
      <section className="w-full px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-4 bg-[#F5F1EC]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`${cap.bg} text-white p-6 sm:p-7 flex flex-col justify-between min-h-[210px] group hover:-translate-y-1 transition-transform duration-200`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/80">
                    {cap.num}
                  </span>
                  <span className="w-9 h-9 bg-white/16 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <div className="space-y-2 pt-6">
                  <h2 className="font-[Archivo] text-2xl font-semibold tracking-[-0.02em]">
                    {cap.title}
                  </h2>
                  <p className="text-sm text-white/88 leading-relaxed">{cap.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: Work Showcase ("WORK. '26") */}
      <section
        id="work"
        className="w-full px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-16 sm:pb-24 bg-[#F5F1EC]"
      >
        <p className="text-xs sm:text-sm text-[#55504B] max-w-md mb-6 sm:mb-8">
          Local trades, galleries, and growing businesses: different industries, the same high standard.
        </p>

        <div className="flex items-baseline justify-between gap-4 pb-6 sm:pb-10">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-[Archivo] font-normal uppercase tracking-[-0.04em] leading-[0.86] text-[clamp(3.2rem,9vw,8.25rem)] text-[#1B1F23]"
          >
            WORK.
          </motion.h2>
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-[Archivo] font-normal tracking-[-0.04em] leading-[0.86] text-[clamp(3.2rem,9vw,8.25rem)] text-[#C85A32] tabular-nums"
          >
            &apos;26
          </motion.span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="group bg-[#14191F] border border-[#1B1F23]/15 border-t-4 border-t-[#C9727B] overflow-hidden flex flex-col"
          >
            <Link to="/portfolio" className="block p-3 sm:p-4 pb-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E252D]">
                {primaryProject &&
                (primaryProject.imageUrl?.trim() || primaryProject.thumbnailHtml?.trim()) ? (
                  <PortfolioThumbnail item={primaryProject} className="w-full h-full" />
                ) : (
                  <img
                    src={IMG_DAWN_WILLOWS}
                    alt={primaryProject?.title || "Fox Yard Studio showcase"}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-[#14191F]/0 group-hover:bg-[#14191F]/35 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all bg-[#F5F1EC] text-[#14191F] text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 flex items-center gap-2">
                    <span>Explore Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            <div className="px-4 sm:px-5 pt-4 pb-3 flex items-center justify-between gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em]">
              <div className="flex items-center gap-2.5 text-[#F5F1EC] min-w-0">
                <span className="text-[#DF9AA1] tabular-nums">01</span>
                <span className="truncate font-medium">
                  {primaryProject?.title || "Fox Yard Studio"}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[#F5F1EC]/55 shrink-0">
                <span className="hidden sm:inline truncate max-w-[140px]">
                  {primaryProject?.tags?.[0] || "Art Gallery"}
                </span>
                <span className="tabular-nums">&apos;26</span>
              </div>
            </div>

            <div className="border-t border-[#F5F1EC]/10 py-2.5 overflow-hidden select-none">
              <div className="animate-marquee font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#DF9AA1]/75 whitespace-nowrap">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="mr-8">
                    {primaryProject?.title || "Fox Yard Studio"} &middot; Website Rebuild &amp; Gallery &middot; Stowmarket, Suffolk &middot; &apos;26
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group bg-[#14191F] border border-[#1B1F23]/15 border-t-4 border-t-[#586F61] overflow-hidden flex flex-col"
          >
            <Link
              to={secondaryProject ? "/portfolio" : "/contact"}
              className="block p-3 sm:p-4 pb-0"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E252D]">
                {secondaryProject &&
                (secondaryProject.imageUrl?.trim() || secondaryProject.thumbnailHtml?.trim()) ? (
                  <PortfolioThumbnail item={secondaryProject} className="w-full h-full" />
                ) : (
                  <img
                    src={IMG_COASTAL_BLOOMS}
                    alt={secondaryProject?.title || "Suffolk coast pink valerian flowers and fishing boats"}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-[#14191F]/0 group-hover:bg-[#14191F]/35 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all bg-[#F5F1EC] text-[#14191F] text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 flex items-center gap-2">
                    <span>{secondaryProject ? "Explore Project" : "Book Your Build"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            <div className="px-4 sm:px-5 pt-4 pb-3 flex items-center justify-between gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em]">
              <div className="flex items-center gap-2.5 text-[#F5F1EC] min-w-0">
                <span className="text-[#A7BBA9] tabular-nums">02</span>
                <span className="truncate font-medium">
                  {secondaryProject?.title || "Your Business Next"}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[#F5F1EC]/55 shrink-0">
                <span className="hidden sm:inline">
                  {secondaryProject?.tags?.[0] || "Booking Open"}
                </span>
                <span className="tabular-nums">&apos;26</span>
              </div>
            </div>

            <div className="border-t border-[#F5F1EC]/10 py-2.5 overflow-hidden select-none">
              <div className="animate-marquee font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#A7BBA9]/80 whitespace-nowrap">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="mr-8">
                    {secondaryProject
                      ? `${secondaryProject.title} · Custom Website Build · Suffolk · '26`
                      : "Booking Open · Custom Websites & Booking Apps · Stowmarket & Suffolk · '26"}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 bg-[#14191F] hover:bg-[#C85A32] text-[#F5F1EC] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3.5 transition-colors group"
          >
            <span>All Work</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* SECTION 4: Interactive Color-Coded Packages + Quick Split Estimator */}
      <section
        id="packages"
        className="w-full px-5 sm:px-8 lg:px-12 py-20 sm:py-28 bg-[#EBE4DC] border-y border-[#1B1F23]/12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
                Transparent Pricing
              </span>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-[Archivo] font-normal uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3rem,6.5vw,5.75rem)] text-[#1B1F23]"
              >
                PACKAGES
              </motion.h2>
              <p className="text-sm text-[#55504B]">
                Each tier has its own clear scope and a simple 50/50 split.
              </p>
            </div>

            <div className="space-y-2.5 pt-2" role="radiogroup" aria-label="Website packages">
              {packages.map((pkg, idx) => {
                const isSelected = idx === safeIdx;
                const theme = TIER_THEMES[idx % TIER_THEMES.length];
                return (
                  <button
                    key={pkg.name}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedPkgIdx(idx)}
                    className={`w-full px-5 py-4 flex items-center justify-between gap-4 transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? `${theme.bg} text-white ${theme.border} shadow-md`
                        : "bg-[#FBF9F6] text-[#1B1F23] border-[#1B1F23]/12 hover:border-[#1B1F23]/40"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isSelected ? "border-white" : `${theme.border}`
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${isSelected ? "bg-white" : theme.bg}`}
                        />
                      </span>
                      <span className="text-sm sm:text-base font-semibold">{pkg.name}</span>
                    </div>
                    <span
                      className={`font-mono text-xs sm:text-sm uppercase tracking-[0.06em] tabular-nums ${
                        isSelected ? "text-white/95" : "text-[#55504B]"
                      }`}
                    >
                      From {pkg.price}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Add-On Toggles */}
            <div className="pt-2 space-y-2.5">
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#55504B]">
                Add Optional Extras
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setIncludeLogo((v) => !v)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    includeLogo
                      ? "bg-[#14191F] text-[#F5F1EC] border-[#14191F]"
                      : "bg-[#FBF9F6] text-[#1B1F23] border-[#1B1F23]/15 hover:border-[#C85A32]"
                  }`}
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Logo &amp; Palette (+£20)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIncludeCare((v) => !v)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    includeCare
                      ? "bg-[#14191F] text-[#F5F1EC] border-[#14191F]"
                      : "bg-[#FBF9F6] text-[#1B1F23] border-[#1B1F23]/15 hover:border-[#C85A32]"
                  }`}
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Care Plan (+£5/mo)</span>
                </button>
              </div>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-semibold text-sm text-[#1B1F23] hover:text-[#C85A32] transition-colors group pt-2"
            >
              <span>Compare all features &amp; full estimator</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activePkg && (
                <motion.div
                  key={`${activePkg.name}-${includeLogo}-${includeCare}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#FBF9F6] border border-[#1B1F23]/12 shadow-lg overflow-hidden"
                >
                  <div className={`h-2.5 w-full ${activeTheme.bg}`} />
                  <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[410px]">
                    <div>
                      <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#1B1F23]/10">
                        <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${activeTheme.text}`}>
                          {String(safeIdx + 1).padStart(2, "0")} &middot; {activeTheme.label}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#55504B]">
                          Gipping Studios
                        </span>
                      </div>

                      <div className="pt-8 grid sm:grid-cols-12 gap-8 items-start">
                        <div className="sm:col-span-7 space-y-4">
                          <h3 className="font-[Archivo] text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#1B1F23]">
                            {activePkg.name}
                          </h3>
                          <p className="text-sm sm:text-base text-[#55504B] leading-relaxed">
                            {activePkg.description}
                          </p>

                          <ul className="space-y-3 pt-4">
                            {activePkg.features?.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-3 text-sm sm:text-base text-[#1B1F23]"
                              >
                                <span
                                  className={`mt-0.5 w-4 h-4 ${activeTheme.bg} text-white flex items-center justify-center shrink-0`}
                                >
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="sm:col-span-5 sm:text-right space-y-5 flex flex-col sm:items-end">
                          <div className={`${activeTheme.soft} p-5 w-full sm:max-w-[230px]`}>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#55504B] mb-1">
                              Est. Starting Total
                            </span>
                            <span className="font-[Archivo] text-4xl sm:text-5xl font-bold tracking-[-0.03em] tabular-nums text-[#1B1F23]">
                              £{oneOffTotal}
                            </span>
                            <div className="mt-3 pt-3 border-t border-[#1B1F23]/10 text-xs text-[#55504B] space-y-1">
                              <div className="flex justify-between sm:justify-end gap-3">
                                <span>50% deposit:</span>
                                <strong className="text-[#1B1F23] tabular-nums">£{depositAmount}</strong>
                              </div>
                              {includeCare && (
                                <div className="flex justify-between sm:justify-end gap-3">
                                  <span>Care plan:</span>
                                  <strong className="text-[#1B1F23] tabular-nums">+£5/mo</strong>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2.5 w-full sm:max-w-[230px]">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#55504B]">
                              Available Add-Ons
                            </span>
                            {addons.map((addon) => (
                              <div key={addon.name} className="text-xs">
                                <div className="font-semibold text-[#1B1F23]">{addon.name}</div>
                                <div className="text-[#55504B] tabular-nums">{addon.price}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-[#1B1F23]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <span className="text-xs text-[#55504B]">
                        Founded in Stowmarket by Ndinashe Nyakunuwa
                      </span>
                      <Link
                        to={`/contact?package=${encodeURIComponent(activePkg.name)}`}
                        className={`inline-flex items-center justify-center gap-2 ${activeTheme.bg} hover:bg-[#14191F] text-white text-sm font-semibold px-7 py-3.5 transition-colors whitespace-nowrap`}
                      >
                        <span>Start {activePkg.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 5: Full 5-Photo Asymmetric "Rooted in Suffolk" Editorial Mosaic */}
      <section className="w-full px-5 sm:px-8 lg:px-12 py-20 sm:py-28 bg-[#14191F] text-[#F5F1EC]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF9AA1] block">
              Rooted in Suffolk
            </span>
            <h2 className="font-[Archivo] text-3xl sm:text-5xl font-normal uppercase tracking-[-0.03em] leading-[0.95]">
              Every tone inspired by home.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F5F1EC]/72 max-w-md leading-relaxed">
            Named after the River Gipping, bringing warm honest craft to independent shops, trades, and businesses across Stowmarket, Ipswich, Bury St Edmunds, and the coast.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 group overflow-hidden bg-[#1E252D] border border-[#F5F1EC]/10 relative">
            <img
              src={IMG_TIMBER_COTTAGES}
              alt="Whitewashed and Suffolk pink timber-framed cottages"
              className="w-full h-72 sm:h-80 lg:h-[360px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14191F]/90 to-transparent p-5 flex justify-between items-end">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#DF9AA1] block">
                  Market Towns
                </span>
                <span className="text-sm font-medium text-[#F5F1EC]">Suffolk Pink &amp; Timber</span>
              </div>
              <span className="w-3.5 h-3.5 bg-[#C9727B]" />
            </div>
          </div>

          <div className="lg:col-span-4 group overflow-hidden bg-[#1E252D] border border-[#F5F1EC]/10 relative">
            <img
              src={IMG_SUNSET_BEACH}
              alt="Suffolk shingle coast with orange lifebuoy ring at sunset"
              className="w-full h-72 sm:h-80 lg:h-[360px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14191F]/90 to-transparent p-5 flex justify-between items-end">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E08E6D] block">
                  Shingle Coast
                </span>
                <span className="text-sm font-medium text-[#F5F1EC]">Burnt Terracotta</span>
              </div>
              <span className="w-3.5 h-3.5 bg-[#C85A32]" />
            </div>
          </div>

          <div className="lg:col-span-3 group overflow-hidden bg-[#1E252D] border border-[#F5F1EC]/10 relative">
            <img
              src={IMG_DAWN_WILLOWS}
              alt="Willow trees and cattle reflected in calm Suffolk river water at dawn"
              className="w-full h-72 sm:h-80 lg:h-[360px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14191F]/90 to-transparent p-5 flex justify-between items-end">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB2C9] block">
                  River Valley
                </span>
                <span className="text-sm font-medium text-[#F5F1EC]">Dawn Reflections</span>
              </div>
              <span className="w-3.5 h-3.5 bg-[#4F6480]" />
            </div>
          </div>

          <div className="lg:col-span-7 group overflow-hidden bg-[#1E252D] border border-[#F5F1EC]/10 relative">
            <img
              src={IMG_COASTAL_BLOOMS}
              alt="Pink coastal valerian flowers and wooden fishing boats"
              className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14191F]/90 to-transparent p-5 flex justify-between items-end">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A7BBA9] block">
                  Coastal Blooms
                </span>
                <span className="text-sm font-medium text-[#F5F1EC]">Sage &amp; Evening Slate</span>
              </div>
              <span className="w-3.5 h-3.5 bg-[#586F61]" />
            </div>
          </div>

          <div className="lg:col-span-5 group overflow-hidden bg-[#1E252D] border border-[#F5F1EC]/10 relative">
            <img
              src={IMG_RIVER_MIST}
              alt="Misty sunrise glowing over Suffolk valley"
              className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14191F]/90 to-transparent p-5 flex justify-between items-end">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E2A56B] block">
                  First Light
                </span>
                <span className="text-sm font-medium text-[#F5F1EC]">Sunrise Amber Mist</span>
              </div>
              <span className="w-3.5 h-3.5 bg-[#E2A56B]" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ */}
      <FaqSection />

      {/* SECTION 7: Suffolk Dawn Closing CTA Banner */}
      <section className="w-full suffolk-dawn-gradient text-[#F5F1EC] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F1EC]/80 block">
              Ready When You Are &middot; Stowmarket, Suffolk
            </span>
            <h2 className="font-[Archivo] text-3xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-[-0.03em] leading-[0.95]">
              Let&apos;s build a website your customers trust.
            </h2>
            <p className="text-base text-[#F5F1EC]/88 leading-relaxed">
              Quick chat, honest quote, zero agency jargon. Replies within 24 hours directly from Ndinashe Nyakunuwa.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#F5F1EC] hover:bg-[#14191F] text-[#14191F] hover:text-[#F5F1EC] text-sm font-semibold px-7 py-4 transition-colors whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#14191F]/35 hover:bg-[#14191F]/65 text-[#F5F1EC] border border-[#F5F1EC]/35 text-sm font-semibold px-7 py-4 transition-colors whitespace-nowrap"
            >
              <span>View Packages</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { addons } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAppData } from "../lib/data-service";
import { FaqSection } from "../components/FaqSection";
import {
  Check,
  ArrowRight,
  ArrowDown,
  Zap,
  Layers,
  Sparkles,
  CalendarCheck,
  Clock,
  ShieldCheck,
  Smartphone,
  Cloud,
  KeyRound,
  MessageCircle,
  Palette,
  Wrench,
  Minus,
  Plus,
} from "lucide-react";

const IMG_DAWN_WILLOWS = "/assets/aistudio/suffolk-123_ec1cde67.webp";
const IMG_COASTAL_BLOOMS = "/assets/aistudio/suffolk-2-2_45ead272.webp";
const IMG_SUNSET_BEACH = "/assets/aistudio/suffolk-35_0520f4cb.webp";
const IMG_TIMBER_COTTAGES = "/assets/aistudio/image-asset_9e2a89a2.webp";

interface PackageMeta {
  bestFor: string;
  timeline: string;
  badge?: string;
  icon: typeof Zap;
  accentBg: string;
  accentText: string;
  accentSoft: string;
  topBorder: string;
  deliverableNote: string;
}

function getPackageMeta(name: string, index: number): PackageMeta {
  const lower = name.toLowerCase();
  if (lower.includes("starter") || index === 0) {
    return {
      bestFor: "Sole traders, new startups & local services",
      timeline: "5 to 7 days",
      badge: "Starter",
      icon: Zap,
      accentBg: "bg-[#586F61]",
      accentText: "text-[#586F61]",
      accentSoft: "bg-[#DFE6E1]",
      topBorder: "border-t-[#586F61]",
      deliverableNote: "Focused single-page launch",
    };
  }
  if (lower.includes("business") || index === 1) {
    return {
      bestFor: "Established trades, shops & growing teams",
      timeline: "1 to 2 weeks",
      badge: "Most Popular",
      icon: Layers,
      accentBg: "bg-[#C85A32]",
      accentText: "text-[#C85A32]",
      accentSoft: "bg-[#F3DDD4]",
      topBorder: "border-t-[#C85A32]",
      deliverableNote: "Complete multi-page site",
    };
  }
  if (lower.includes("premium") || index === 2) {
    return {
      bestFor: "Visual brands, galleries & larger catalogues",
      timeline: "2 to 3 weeks",
      badge: "Bespoke",
      icon: Sparkles,
      accentBg: "bg-[#C9727B]",
      accentText: "text-[#A8535D]",
      accentSoft: "bg-[#F2DFE1]",
      topBorder: "border-t-[#C9727B]",
      deliverableNote: "Bespoke motion & gallery",
    };
  }
  return {
    bestFor: "Salons, clinics, tutors & appointment businesses",
    timeline: "2 to 4 weeks",
    badge: "Website + App",
    icon: CalendarCheck,
    accentBg: "bg-[#4F6480]",
    accentText: "text-[#4F6480]",
    accentSoft: "bg-[#DDE3EB]",
    topBorder: "border-t-[#4F6480]",
    deliverableNote: "Full site + booking PWA",
  };
}

function parsePriceNumber(priceStr?: string): number {
  if (!priceStr) return 0;
  const match = priceStr.replace(/,/g, "").match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

const COMPARISON_ROWS: Array<{
  label: string;
  values: Array<string | boolean>;
}> = [
  { label: "Page Count", values: ["1 Page", "Up to 5 Pages", "Up to 8 Pages", "Full Site + PWA"] },
  { label: "Mobile-First Design", values: [true, true, true, true] },
  { label: "Contact Details & Social Links", values: [true, true, true, true] },
  { label: "Custom Enquiry Forms", values: [false, true, true, true] },
  { label: "Services & Pricing Layout", values: ["Basic", true, true, true] },
  { label: "Image Gallery", values: [false, "Optional", true, "Optional"] },
  { label: "Animations & Motion", values: ["Subtle", "Smooth", "Advanced", "Smooth"] },
  { label: "Local SEO Setup", values: ["Core", "Basic", "Enhanced", "Enhanced"] },
  { label: "Dedicated Booking PWA", values: [false, false, false, true] },
  { label: "Owner Dashboard & Push Alerts", values: [false, false, false, true] },
  { label: "Fast Cloud Hosting Setup", values: ["Included", "Included", "Included", "Included"] },
  { label: "100% Client Ownership", values: [true, true, true, true] },
  { label: "Typical Turnaround", values: ["5 to 7 days", "1 to 2 weeks", "2 to 3 weeks", "2 to 4 weeks"] },
];

const INCLUDED_STANDARDS = [
  { icon: Smartphone, title: "Mobile-First Build", desc: "Designed and tested on iPhones, Android phones, tablets, and desktop monitors before launch.", bg: "bg-[#586F61]" },
  { icon: Cloud, title: "Cloud Hosting Setup", desc: "Fast, reliable cloud hosting configured for you at launch with no extra setup fee.", bg: "bg-[#4F6480]" },
  { icon: ShieldCheck, title: "SSL & Clean Security", desc: "HTTPS encryption, validated contact forms, and spam protection built in from day one.", bg: "bg-[#C85A32]" },
  { icon: MessageCircle, title: "Direct Founder Support", desc: "Work straight with Ndinashe Nyakunuwa in plain English with replies inside 24 hours.", bg: "bg-[#C9727B]" },
  { icon: KeyRound, title: "100% Client Owned", desc: "You keep complete ownership of your domain, copy, photos, and custom website code.", bg: "bg-[#14191F]" },
  { icon: Clock, title: "Clear Launch Schedule", desc: "Honest milestones agreed upfront so you always know exactly when your site goes live.", bg: "bg-[#E2A56B]" },
];

const PROCESS_STEPS = [
  { num: "01", phase: "Day 1", title: "Quick Chat & Plan", desc: "Tell me about your business, customers, and services in plain English. We agree the pages, features, and exact quote with zero pressure.", accent: "border-t-[#586F61]", tag: "text-[#586F61]" },
  { num: "02", phase: "Days 2 to 4", title: "Visual Design Direction", desc: "I shape a sharp, trustworthy layout tailored to your brand colours, photos, and offers so you can see how the finished site feels.", accent: "border-t-[#C9727B]", tag: "text-[#A8535D]" },
  { num: "03", phase: "Days 5 to 10", title: "Hand-Coded Build & Testing", desc: "Every page, enquiry form, gallery, or booking feature is built cleanly and tested across phones and laptops for speed and clarity.", accent: "border-t-[#4F6480]", tag: "text-[#4F6480]" },
  { num: "04", phase: "Launch Day", title: "Go Live & Full Handover", desc: "Your domain is connected, fast cloud hosting goes live, and you sign off completely before paying the final 50% balance.", accent: "border-t-[#C85A32]", tag: "text-[#C85A32]" },
];

export function Services() {
  const { packages } = useAppData();
  const [selectedIdx, setSelectedIdx] = useState(1 < packages.length ? 1 : 0);
  const [includeLogo, setIncludeLogo] = useState(false);
  const [includeCare, setIncludeCare] = useState(false);

  const safeIdx = selectedIdx < packages.length ? selectedIdx : 0;
  const activePkg = packages[safeIdx];
  const activeMeta = getPackageMeta(activePkg?.name || "", safeIdx);

  const basePrice = useMemo(() => parsePriceNumber(activePkg?.price), [activePkg?.price]);
  const logoPrice = 20;
  const oneOffTotal = basePrice + (includeLogo ? logoPrice : 0);
  const depositAmount = Math.round(oneOffTotal / 2);
  const balanceAmount = oneOffTotal - depositAmount;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const selectAndJumpToEstimator = (idx: number) => {
    setSelectedIdx(idx);
    scrollTo("estimator");
  };

  return (
    <div className="min-h-screen bg-[#F5F1EC] text-[#1B1F23] selection:bg-[#C85A32] selection:text-white">
      {/* SECTION 1: Full-Bleed Dawn-Tinted Twilight Hero */}
      <section className="relative w-full overflow-hidden bg-[#14191F] text-[#F5F1EC] pt-28 sm:pt-32">
        <img
          src={IMG_DAWN_WILLOWS}
          alt="Suffolk river willow trees and cattle reflected in dawn light"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-48 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(125deg, rgba(20,25,31,0.92) 0%, rgba(79,100,128,0.68) 42%, rgba(201,114,123,0.52) 72%, rgba(200,90,50,0.62) 100%)",
          }}
        />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E2A56B]">
                <span className="w-2 h-2 bg-[#C85A32]" />
                Packages &amp; Pricing &middot; Stowmarket, Suffolk
              </span>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-[Archivo] font-semibold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(2.6rem,6.4vw,5.75rem)] text-[#F5F1EC]"
              >
                Transparent web packages built to win real business.
              </motion.h1>

              <p className="text-base sm:text-lg text-[#F5F1EC]/88 max-w-2xl leading-relaxed">
                Clear starting prices with no agency bloat, no hidden retainers, and no tech jargon. Every tier carries its own focused scope and a simple 50/50 split.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => scrollTo("packages-grid")}
                  className="inline-flex items-center gap-2 bg-[#C85A32] hover:bg-[#F5F1EC] hover:text-[#14191F] text-white text-sm font-semibold px-6 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Packages</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("estimator")}
                  className="inline-flex items-center gap-2 bg-[#F5F1EC]/12 hover:bg-[#F5F1EC] hover:text-[#14191F] text-[#F5F1EC] border border-[#F5F1EC]/35 text-sm font-semibold px-6 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Estimate Your Build</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#14191F]/72 backdrop-blur-md border border-[#F5F1EC]/20 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#F5F1EC]/15 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF9AA1]">
                  Simple Payment Split
                </span>
                <span className="font-mono text-xs text-[#F5F1EC]/85 tabular-nums">50 / 50</span>
              </div>
              <div className="space-y-3 text-sm text-[#F5F1EC]/90">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#C85A32] text-white text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <p>
                    <strong className="text-[#F5F1EC]">50% upfront</strong> to lock in your build slot and kick off design.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#586F61] text-white text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <p>
                    <strong className="text-[#F5F1EC]">50% on launch</strong> only once your site is tested and ready to go live.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-[#F5F1EC]/15 bg-[#14191F]/88 backdrop-blur-sm">
          <div className="w-full px-5 sm:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#F5F1EC]/10">
            {[
              { value: "From £149", label: "Honest Starting Prices", color: "text-[#E2A56B]" },
              { value: "1 to 2 Wks", label: "Typical Business Launch", color: "text-[#DF9AA1]" },
              { value: "24 Hours", label: "Direct Reply Promise", color: "text-[#9FB2C9]" },
              { value: "100%", label: "Client Owned Code & Domain", color: "text-[#A7BBA9]" },
            ].map((stat) => (
              <div key={stat.label} className="py-6 px-4 sm:px-6 first:pl-0">
                <div className="font-[Archivo] text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F5F1EC] tabular-nums">
                  {stat.value}
                </div>
                <div className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] mt-1 ${stat.color}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Color-Coded 4-Column Package Cards Grid */}
      <section
        id="packages-grid"
        className="w-full px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-[#F5F1EC]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
              Choose Your Tier
            </span>
            <h2 className="font-[Archivo] text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.95] text-[#1B1F23]">
              Four clear website packages.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#55504B] max-w-md leading-relaxed">
            Each tier is colour-coded from Cottage Sage through Coastal Terracotta, Suffolk Pink, and Estuary Slate. Pick one to explore or customize below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {packages.map((pkg, idx) => {
            const meta = getPackageMeta(pkg.name, idx);
            const Icon = meta.icon;
            const isPopular = idx === 1 || pkg.name.toLowerCase().includes("business");
            const pkgNum = String(idx + 1).padStart(2, "0");

            return (
              <motion.article
                key={pkg.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col justify-between border transition-all duration-200 hover:-translate-y-1 ${
                  isPopular
                    ? "bg-[#14191F] text-[#F5F1EC] border-[#14191F] shadow-xl ring-2 ring-[#C85A32] ring-offset-2 ring-offset-[#F5F1EC]"
                    : `bg-[#FBF9F6] text-[#1B1F23] border-[#1B1F23]/12 border-t-4 ${meta.topBorder} shadow-sm hover:shadow-xl`
                }`}
              >
                <div className="p-6 sm:p-7 flex flex-col gap-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-10 h-10 ${meta.accentBg} text-white flex items-center justify-center shrink-0`}>
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className={`font-mono text-xs font-semibold tabular-nums ${isPopular ? "text-[#E08E6D]" : meta.accentText}`}>
                        {pkgNum}
                      </span>
                    </div>

                    {meta.badge && (
                      <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 ${meta.accentBg} text-white`}>
                        {meta.badge}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-[Archivo] text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
                      {pkg.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-[Archivo] text-4xl sm:text-5xl font-bold tracking-[-0.035em] tabular-nums leading-none">
                        {pkg.price}
                      </span>
                      <span className={`font-mono text-[11px] uppercase tracking-[0.1em] ${isPopular ? "text-[#F5F1EC]/60" : "text-[#55504B]"}`}>
                        from
                      </span>
                    </div>
                    <p className={`text-xs font-medium pt-1 ${isPopular ? "text-[#E08E6D]" : meta.accentText}`}>
                      Best for: {meta.bestFor}
                    </p>
                  </div>

                  <p className={`text-sm leading-relaxed ${isPopular ? "text-[#F5F1EC]/82" : "text-[#55504B]"}`}>
                    {pkg.description}
                  </p>

                  <div className={`flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] py-2.5 px-3 ${isPopular ? "bg-white/8 text-[#F5F1EC]/85 border border-white/10" : `${meta.accentSoft} text-[#1B1F23]`}`}>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      Launch
                    </span>
                    <span className="font-semibold">{meta.timeline}</span>
                  </div>

                  <ul className={`space-y-3 pt-4 border-t ${isPopular ? "border-white/15" : "border-[#1B1F23]/10"}`}>
                    {pkg.features?.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm">
                        <span className={`mt-0.5 w-4 h-4 ${meta.accentBg} text-white flex items-center justify-center shrink-0`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span className={isPopular ? "text-[#F5F1EC]/95" : "text-[#1B1F23]"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-7 pt-0 space-y-2.5">
                  <Link
                    to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                    className={`w-full py-3.5 px-5 text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
                      isPopular
                        ? "bg-[#C85A32] hover:bg-[#F5F1EC] hover:text-[#14191F] text-white"
                        : `${meta.accentBg} hover:bg-[#14191F] text-white`
                    }`}
                  >
                    <span>Start {pkg.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => selectAndJumpToEstimator(idx)}
                    className={`w-full py-2.5 px-4 text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer border ${
                      isPopular
                        ? "border-white/20 text-[#F5F1EC]/80 hover:text-white hover:border-white/50"
                        : "border-[#1B1F23]/14 text-[#55504B] hover:text-[#1B1F23] hover:border-[#1B1F23]/40"
                    }`}
                  >
                    Customize in Estimator
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: Interactive Package & Add-On Quote Estimator */}
      <section
        id="estimator"
        className="w-full px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-[#14191F] text-[#F5F1EC] relative overflow-hidden"
      >
        <div
          className="pointer-events-none absolute top-0 right-0 w-[520px] h-[520px] rounded-full opacity-18 blur-3xl"
          style={{ background: "radial-gradient(circle, #C9727B 0%, #C85A32 45%, transparent 72%)" }}
        />
        <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF9AA1] block">
                Interactive Quote Builder
              </span>
              <h2 className="font-[Archivo] text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.95] text-[#F5F1EC]">
                Build your starting estimate.
              </h2>
              <p className="text-sm sm:text-base text-[#F5F1EC]/72 max-w-xl leading-relaxed">
                Select a website tier and toggle any extras to see your estimated starting price, upfront deposit, and final launch balance instantly.
              </p>
            </div>

            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2A56B] block">
                Step 01 &middot; Select Website Package
              </span>
              <div className="grid sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Estimate package selector">
                {packages.map((pkg, idx) => {
                  const isSelected = idx === safeIdx;
                  const meta = getPackageMeta(pkg.name, idx);
                  const Icon = meta.icon;
                  return (
                    <button
                      key={pkg.name}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedIdx(idx)}
                      className={`p-4 sm:p-5 text-left border transition-all duration-200 cursor-pointer flex items-start justify-between gap-4 ${
                        isSelected
                          ? `${meta.accentBg} border-white/40 text-white shadow-lg`
                          : "bg-white/5 border-white/15 text-[#F5F1EC] hover:border-white/40"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="font-[Archivo] text-lg font-semibold">{pkg.name}</span>
                        </div>
                        <p className={`text-xs ${isSelected ? "text-white/90" : "text-[#F5F1EC]/60"}`}>
                          {meta.deliverableNote} &middot; {meta.timeline}
                        </p>
                      </div>
                      <span className="font-[Archivo] text-xl font-bold tabular-nums shrink-0">
                        {pkg.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A7BBA9] block">
                Step 02 &middot; Optional Add-Ons
              </span>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIncludeLogo((v) => !v)}
                  className={`p-4 sm:p-5 text-left border transition-all duration-200 cursor-pointer flex items-start justify-between gap-3 ${
                    includeLogo
                      ? "bg-[#F2DFE1] text-[#14191F] border-[#F2DFE1]"
                      : "bg-white/5 text-[#F5F1EC] border-white/15 hover:border-[#DF9AA1]"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-sm">
                      <Palette className="w-4 h-4 text-[#C9727B]" />
                      <span>Logo &amp; Colour Palette</span>
                    </div>
                    <p className={`text-xs ${includeLogo ? "text-[#55504B]" : "text-[#F5F1EC]/60"}`}>
                      Custom logo mark and brand colour system.
                    </p>
                    <span className="inline-block font-mono text-[11px] font-semibold text-[#A8535D] pt-1">
                      From +£20 one-off
                    </span>
                  </div>
                  <span className={`w-6 h-6 flex items-center justify-center shrink-0 border ${includeLogo ? "bg-[#C9727B] border-[#C9727B] text-white" : "border-white/30 text-[#F5F1EC]/70"}`}>
                    {includeLogo ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIncludeCare((v) => !v)}
                  className={`p-4 sm:p-5 text-left border transition-all duration-200 cursor-pointer flex items-start justify-between gap-3 ${
                    includeCare
                      ? "bg-[#DFE6E1] text-[#14191F] border-[#DFE6E1]"
                      : "bg-white/5 text-[#F5F1EC] border-white/15 hover:border-[#A7BBA9]"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-sm">
                      <Wrench className="w-4 h-4 text-[#586F61]" />
                      <span>Monthly Care Plan</span>
                    </div>
                    <p className={`text-xs ${includeCare ? "text-[#55504B]" : "text-[#F5F1EC]/60"}`}>
                      Ongoing edits, updates, backups, and changes.
                    </p>
                    <span className="inline-block font-mono text-[11px] font-semibold text-[#586F61] pt-1">
                      From £5/mo (billed annually)
                    </span>
                  </div>
                  <span className={`w-6 h-6 flex items-center justify-center shrink-0 border ${includeCare ? "bg-[#586F61] border-[#586F61] text-white" : "border-white/30 text-[#F5F1EC]/70"}`}>
                    {includeCare ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {activePkg && (
                <motion.div
                  key={`${activePkg.name}-${includeLogo}-${includeCare}`}
                  initial={{ opacity: 0.85, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`bg-[#F5F1EC] text-[#1B1F23] border-t-4 ${activeMeta.topBorder} p-6 sm:p-8 shadow-2xl space-y-6`}
                >
                  <div className="flex items-center justify-between border-b border-[#1B1F23]/12 pb-4">
                    <div>
                      <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${activeMeta.accentText} block`}>
                        Estimate Summary
                      </span>
                      <h3 className="font-[Archivo] text-2xl font-bold tracking-[-0.02em] mt-0.5">
                        {activePkg.name} Package
                      </h3>
                    </div>
                    <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${activeMeta.accentBg} text-white px-2.5 py-1`}>
                      {activeMeta.timeline}
                    </span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[#55504B]">{activePkg.name} Website Build</span>
                      <span className="font-semibold tabular-nums">From £{basePrice}</span>
                    </div>
                    {includeLogo && (
                      <div className="flex items-center justify-between">
                        <span className="text-[#55504B]">Logo &amp; Colour Palette</span>
                        <span className="font-semibold tabular-nums">From +£{logoPrice}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-[#55504B]">Fast Cloud Hosting Setup</span>
                      <span className="font-semibold text-[#586F61]">Included</span>
                    </div>
                    {includeCare && (
                      <div className="flex items-center justify-between pt-2 border-t border-[#1B1F23]/10">
                        <span className="text-[#55504B]">Monthly Care Plan</span>
                        <span className="font-semibold tabular-nums">From £5/mo</span>
                      </div>
                    )}
                  </div>

                  <div className="bg-[#FBF9F6] border border-[#1B1F23]/10 p-5 space-y-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55504B]">
                        Est. Build Total
                      </span>
                      <span className="font-[Archivo] text-4xl font-bold tracking-[-0.03em] tabular-nums text-[#1B1F23]">
                        £{oneOffTotal}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1B1F23]/10">
                      <div className={`${activeMeta.accentSoft} p-3`}>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#55504B]">
                          50% Upfront
                        </span>
                        <span className="font-[Archivo] text-lg font-bold tabular-nums text-[#1B1F23]">
                          £{depositAmount}
                        </span>
                      </div>
                      <div className={`${activeMeta.accentSoft} p-3`}>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#55504B]">
                          50% On Launch
                        </span>
                        <span className="font-[Archivo] text-lg font-bold tabular-nums text-[#1B1F23]">
                          £{balanceAmount}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-[#1B1F23]">
                    {activePkg.features?.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className={`w-4 h-4 ${activeMeta.accentText} shrink-0`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/contact?package=${encodeURIComponent(activePkg.name)}`}
                    className={`w-full ${activeMeta.accentBg} hover:bg-[#14191F] text-white py-4 px-6 text-sm font-semibold transition-colors flex items-center justify-center gap-2`}
                  >
                    <span>Lock In Your Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <p className="text-[11px] text-[#55504B] text-center">
                    Starting figure only. Final quote confirmed after a quick chat, with zero pressure.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 4: Feature Comparison Matrix */}
      <section
        id="compare"
        className="w-full px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-[#F5F1EC] border-b border-[#1B1F23]/12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
              Full Comparison
            </span>
            <h2 className="font-[Archivo] text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.95] text-[#1B1F23]">
              Compare every feature.
            </h2>
          </div>
          <p className="text-sm text-[#55504B] max-w-sm">
            Every package includes mobile-first design, hosting setup, and 100% ownership of your site.
          </p>
        </div>

        <div className="overflow-x-auto bg-[#FBF9F6] border border-[#1B1F23]/12 shadow-sm">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-[#1B1F23]">
                <th className="py-5 px-5 sm:px-6 font-mono text-xs uppercase tracking-[0.14em] text-[#55504B] bg-[#EBE4DC] w-[30%]">
                  Feature / Deliverable
                </th>
                {packages.slice(0, 4).map((pkg, idx) => {
                  const meta = getPackageMeta(pkg.name, idx);
                  const isPop = idx === 1;
                  return (
                    <th key={pkg.name} className={`py-5 px-4 text-center ${isPop ? "bg-[#14191F] text-[#F5F1EC]" : "bg-[#FBF9F6] text-[#1B1F23]"}`}>
                      <span className={`block font-mono text-[10px] uppercase tracking-[0.14em] mb-1 ${isPop ? "text-[#E08E6D]" : meta.accentText}`}>
                        {meta.badge || `Tier 0${idx + 1}`}
                      </span>
                      <div className="font-[Archivo] text-lg font-semibold">{pkg.name}</div>
                      <div className={`font-mono text-xs tabular-nums ${isPop ? "text-[#F5F1EC]/75" : "text-[#55504B]"}`}>
                        From {pkg.price}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B1F23]/10">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label} className="hover:bg-[#F5F1EC]/70 transition-colors">
                  <td className="py-4 px-5 sm:px-6 text-sm font-medium text-[#1B1F23]">{row.label}</td>
                  {row.values.map((val, colIdx) => {
                    const colBg = ["bg-[#586F61]", "bg-[#C85A32]", "bg-[#C9727B]", "bg-[#4F6480]"][colIdx] || "bg-[#C85A32]";
                    const isPop = colIdx === 1;
                    return (
                      <td key={`${row.label}-${colIdx}`} className={`py-4 px-4 text-center text-sm ${isPop ? "bg-[#C85A32]/7 font-medium text-[#1B1F23]" : "text-[#55504B]"}`}>
                        {val === true ? (
                          <span className={`inline-flex items-center justify-center w-6 h-6 ${colBg} text-white`}>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                        ) : val === false ? (
                          <Minus className="w-4 h-4 text-[#1B1F23]/25 mx-auto" />
                        ) : (
                          <span>{val}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 5: Included Standards Grid with Multi-Tone Icon Badges */}
      <section className="w-full px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-[#EBE4DC] border-b border-[#1B1F23]/12">
        <div className="space-y-3 mb-10 sm:mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
            Built Into Every Site
          </span>
          <h2 className="font-[Archivo] text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.95] text-[#1B1F23]">
            Included at no extra cost.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INCLUDED_STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#FBF9F6] border border-[#1B1F23]/10 p-6 sm:p-7 space-y-4 hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <div className={`w-11 h-11 ${item.bg} text-white flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-[Archivo] text-xl font-semibold tracking-[-0.02em] text-[#1B1F23]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#55504B] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: Visual 4-Step Process + Suffolk Photography */}
      <section className="w-full px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-[#F5F1EC] border-b border-[#1B1F23]/12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
                How We Build
              </span>
              <h2 className="font-[Archivo] text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.95] text-[#1B1F23]">
                First chat to live site in 4 clear steps.
              </h2>
              <p className="text-sm sm:text-base text-[#55504B] leading-relaxed">
                You never have to guess where your website stands. I share clear updates at every stage before anything goes live.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#14191F] p-2 border border-[#1B1F23]/15">
                <img src={IMG_SUNSET_BEACH} alt="Suffolk shingle coast with orange lifebuoy ring at sunset" className="w-full aspect-[4/3] object-cover" />
              </div>
              <div className="bg-[#14191F] p-2 border border-[#1B1F23]/15">
                <img src={IMG_TIMBER_COTTAGES} alt="Traditional Suffolk timber-framed cottages" className="w-full aspect-[4/3] object-cover" />
              </div>
              <div className="bg-[#14191F] p-2 border border-[#1B1F23]/15 col-span-2">
                <img src={IMG_COASTAL_BLOOMS} alt="Pink coastal flowers and fishing boats on the Suffolk coast" className="w-full aspect-[16/9] object-cover" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className={`bg-[#FBF9F6] border border-[#1B1F23]/12 border-t-4 ${step.accent} p-6 sm:p-7 space-y-4 shadow-sm`}
              >
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
                  <span className={`${step.tag} font-bold`}>{step.num}</span>
                  <span className="bg-[#EBE4DC] text-[#1B1F23] px-2.5 py-0.5 text-[10px]">
                    {step.phase}
                  </span>
                </div>
                <h3 className="font-[Archivo] text-2xl font-semibold tracking-[-0.02em] text-[#1B1F23]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#55504B] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Useful Extras */}
      <section className="w-full px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-[#F5F1EC]">
        <div className="space-y-3 mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
            Optional Add-Ons
          </span>
          <h2 className="font-[Archivo] text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.95] text-[#1B1F23]">
            Useful extras whenever you need them.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {addons.map((addon, idx) => {
            const isDark = idx === 1;
            const Icon = idx === 0 ? Palette : Wrench;
            const bullets =
              idx === 0
                ? [
                    "Custom logo mark crafted to match your business",
                    "Curated primary, neutral & accent colour palette",
                    "Ready-to-use files for web, print & social profiles",
                  ]
                : [
                    "Text, photo, and price edits whenever things change",
                    "Regular backups and uptime checks",
                    "Priority direct support from Ndinashe",
                  ];

            return (
              <div
                key={addon.name}
                className={`p-7 sm:p-9 border flex flex-col justify-between gap-6 ${
                  isDark
                    ? "bg-[#14191F] text-[#F5F1EC] border-[#14191F] border-t-4 border-t-[#586F61]"
                    : "bg-[#F2DFE1] text-[#1B1F23] border-[#C9727B]/35 border-t-4 border-t-[#C9727B]"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className={`w-12 h-12 flex items-center justify-center ${isDark ? "bg-[#586F61] text-white" : "bg-[#C9727B] text-white"}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-[Archivo] text-2xl sm:text-3xl font-bold tabular-nums">
                      {addon.price}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-[Archivo] text-2xl font-semibold tracking-[-0.02em]">
                      {addon.name}
                    </h3>
                    <p className={`text-sm sm:text-base mt-1.5 leading-relaxed ${isDark ? "text-[#F5F1EC]/75" : "text-[#55504B]"}`}>
                      {addon.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-current/12">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 shrink-0 ${isDark ? "text-[#A7BBA9]" : "text-[#A8535D]"}`} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className={`inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold transition-colors w-fit ${
                    isDark
                      ? "bg-[#586F61] hover:bg-[#C85A32] text-white"
                      : "bg-[#14191F] hover:bg-[#C85A32] text-[#F5F1EC]"
                  }`}
                >
                  <span>Ask About {addon.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <FaqSection />

      {/* SECTION 9: Closing Dawn Gradient CTA Banner */}
      <section className="w-full suffolk-dawn-gradient text-[#F5F1EC] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F5F1EC]/85 block">
              Tailored Quotes &middot; Stowmarket &amp; Suffolk
            </span>
            <h2 className="font-[Archivo] text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em] leading-[0.98]">
              Not sure which package fits best?
            </h2>
            <p className="text-base text-[#F5F1EC]/92 leading-relaxed">
              Send a quick note about your business and budget. I will reply within 24 hours with an honest recommendation and zero sales pressure.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#F5F1EC] hover:bg-[#14191F] text-[#14191F] hover:text-[#F5F1EC] text-sm font-semibold px-7 py-4 transition-colors whitespace-nowrap"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 bg-[#14191F]/35 hover:bg-[#14191F]/65 text-[#F5F1EC] border border-[#F5F1EC]/35 text-sm font-semibold px-7 py-4 transition-colors whitespace-nowrap"
            >
              <span>See Recent Work</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

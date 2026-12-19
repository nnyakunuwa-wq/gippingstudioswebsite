import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { useAppData } from "../lib/data-service";
import { addons } from "../data";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";

import cobaltHero from "../assets/images/cobalt_sculpture_hero_1797548615633.jpg";
import cobaltWhite from "../assets/images/cobalt_sculpture_white_1797548614993.jpg";
import { PortfolioThumbnail } from "../components/PortfolioThumbnail";

const CAPABILITY_CHIPS = [
  {
    label: "Custom Websites",
    summary: "Tailored from scratch for local Suffolk trades, shops, and service businesses.",
  },
  {
    label: "Booking Apps",
    summary: "Dedicated booking PWA so customers can book anytime with instant alerts.",
  },
  {
    label: "Mobile First",
    summary: "Fast loading pages tested across iPhones, Android phones, and desktops.",
  },
  {
    label: "Local SEO",
    summary: "Clean page structure and schema so customers across Suffolk find you first.",
  },
  {
    label: "Owner Dashboard",
    summary: "Manage appointments and incoming bookings clearly from one place.",
  },
  {
    label: "Fast Hosting",
    summary: "Reliable cloud hosting setup included at no extra cost when you go live.",
  },
  {
    label: "From £149",
    summary: "Transparent starting prices with zero agency bloat and zero hidden fees.",
  },
  {
    label: "Client Owned",
    summary: "You own 100% of your domain name, words, images, and website code.",
  },
];

export function Home() {
  const { testimonials, packages, portfolio, settings } = useAppData();
  const [selectedChipIdx, setSelectedChipIdx] = useState(0);
  const [showTermsNote, setShowTermsNote] = useState(true);

  const activeChip = CAPABILITY_CHIPS[selectedChipIdx];
  const featuredProject = portfolio[0];
  const featuredTestimonial = testimonials[0];

  const processSteps = [
    {
      num: "01",
      title: "Quick Chat & Plan",
      desc: "Tell me what your business does and what you want the site to achieve. No jargon, just a simple plan.",
    },
    {
      num: "02",
      title: "Custom Design",
      desc: "I shape a clean, trustworthy layout around your brand colours, photos, services, and contact details.",
    },
    {
      num: "03",
      title: "Hand-Coded Build",
      desc: "Your pages, contact forms, and booking features are built cleanly and tested properly on phones and laptops.",
    },
    {
      num: "04",
      title: "Launch & Handover",
      desc: "I connect your domain, set up fast cloud hosting, and hand over full ownership so you are never locked in.",
    },
  ];

  return (
    <div className="bg-white text-[#0D0D0D] selection:bg-[#0D0D0D] selection:text-white pt-[61px] sm:pt-[63px]">
      <div className="max-w-[1440px] mx-auto w-full border-x border-[#0D0D0D]/0 xl:border-x-[#0D0D0D]">
        {/* SECTION 1: Swiss Split Bento Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#0D0D0D]">
          {/* Left Hero Column (58.33% = 7 cols) */}
          <div className="lg:col-span-7 relative overflow-hidden bg-[#3B9BF5] text-white border-b lg:border-b-0 lg:border-r border-[#0D0D0D] flex flex-col justify-between p-6 sm:p-10 md:p-12 min-h-[540px] lg:min-h-[660px]">
            {/* Sculptural 3D Cobalt Artwork Backdrop with subtle ambient drift */}
            <motion.img
              src={cobaltHero}
              alt="Sculptural cobalt architectural form"
              referrerPolicy="no-referrer"
              initial={{ scale: 1.06, opacity: 0.7 }}
              animate={{ scale: [1.02, 1.06, 1.02], y: [0, -8, 0], opacity: 0.92 }}
              transition={{
                opacity: { duration: 0.8, ease: "easeOut" },
                scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 14, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(43,138,232,0.52) 0%, rgba(59,155,245,0.24) 55%, rgba(13,13,13,0.45) 100%)",
              }}
            />

            {/* Staggered Bold White Display Headline */}
            <h1 className="relative z-10 font-[Syne] font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2.2rem,4.7vw,4.35rem)] text-white drop-shadow-sm select-none">
              {[
                { text: "LOCAL", align: "" },
                { text: "BUSINESSES", align: "" },
                { text: "NEED GREAT", align: "" },
                { text: "MODERN", align: "text-right" },
                { text: "WEBSITES", align: "text-right" },
              ].map((line, idx) => (
                <span key={line.text} className={`block overflow-hidden ${line.align}`}>
                  <motion.span
                    className="block"
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Wide Solid Black Primary CTA + Bottom Toggle Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 space-y-5 pt-16 sm:pt-20"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.99 }}>
                <Link
                  to="/services"
                  className="w-full bg-[#0D0D0D] hover:bg-[#1E1E1E] text-white rounded-md py-4 px-6 text-sm sm:text-base font-medium flex items-center justify-center gap-2 transition-colors group"
                >
                  <span>Explore website packages &amp; pricing</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#0D0D0D] font-medium">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showTermsNote}
                    onClick={() => setShowTermsNote((prev) => !prev)}
                    aria-label="Toggle 50/50 split terms summary"
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center cursor-pointer border border-[#0D0D0D] ${
                      showTermsNote ? "bg-[#0D0D0D] justify-end" : "bg-white/75 justify-start"
                    }`}
                  >
                    <motion.span
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 32 }}
                      className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-[#0D0D0D]"
                    >
                      {showTermsNote && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </motion.span>
                  </button>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={showTermsNote ? "split" : "price"}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="text-[#0D0D0D] font-semibold"
                    >
                      {showTermsNote
                        ? "Simple 50/50 split, 100% client owned"
                        : "Starting from £149 across Suffolk"}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <span className="font-mono text-xs font-semibold tabular-nums text-[#0D0D0D]">
                  2026
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Split Stack (41.67% = 5 cols, 3 White Bento Cells with 1px Borders) */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#0D0D0D] bg-white">
            {/* Top Right Cell: Centered Proposition */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
              className="p-8 sm:p-10 flex items-center justify-center text-center min-h-[180px]"
            >
              <p className="text-base sm:text-lg leading-relaxed text-[#0D0D0D] max-w-sm">
                {settings?.homeHeroSubtitle || (
                  <>
                    We design and build{" "}
                    <Link
                      to="/services"
                      className="underline underline-offset-4 decoration-[#0D0D0D] hover:text-[#2B8AE8] hover:decoration-[#2B8AE8] transition-colors font-medium"
                    >
                      clear, fast websites
                    </Link>{" "}
                    and booking apps that help local businesses win trust and grow.
                  </>
                )}
              </p>
            </motion.div>

            {/* Middle Right Cell: Sculptural Cobalt-on-White Visual Continuation */}
            <div className="relative overflow-hidden bg-white min-h-[240px] sm:min-h-[280px] flex-grow">
              <motion.img
                src={cobaltWhite}
                alt="Architectural blue geometric studio element on crisp white"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: [1, 1.03, 1] }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.25 },
                  scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
                }}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom Right Cell: Interactive Topic Controls + Forward Action Arrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
              className="p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white"
            >
              <div className="flex flex-wrap gap-2">
                {CAPABILITY_CHIPS.map((chip, idx) => {
                  const isActive = idx === selectedChipIdx;
                  return (
                    <motion.button
                      key={chip.label}
                      type="button"
                      onClick={() => setSelectedChipIdx(idx)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border whitespace-nowrap ${
                        isActive
                          ? "bg-[#2B8AE8] text-white border-[#2B8AE8]"
                          : "bg-[#0D0D0D] text-white border-[#0D0D0D] hover:bg-[#2B8AE8] hover:border-[#2B8AE8]"
                      }`}
                    >
                      {chip.label}
                    </motion.button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#0D0D0D]/20 flex items-center justify-between gap-4 min-h-[60px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChip.label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="space-y-0.5"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2B8AE8]">
                      {activeChip.label}
                    </div>
                    <p className="text-xs sm:text-sm text-[#0D0D0D] leading-snug">
                      {activeChip.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <motion.div whileHover={{ scale: 1.08, rotate: -45 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/services"
                    aria-label="View all packages"
                    className="w-11 h-11 rounded-full border border-[#0D0D0D] hover:bg-[#0D0D0D] text-[#0D0D0D] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ArrowDownRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: Packages Matrix & Optional Extras (Hairline Grid) */}
        <section className="border-b border-[#0D0D0D]">
          {/* Section Header Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="grid lg:grid-cols-12 border-b border-[#0D0D0D]"
          >
            <div className="lg:col-span-7 p-6 sm:p-10 lg:border-r lg:border-[#0D0D0D]">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block mb-2">
                Packages &amp; Pricing
              </span>
              <h2 className="font-[Syne] text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] leading-[1.02] text-[#0D0D0D]">
                Clear, honest starting prices.
              </h2>
            </div>
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-4 bg-[#F7FAFE]">
              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                Every figure below is a starting price, tailored to what your business actually needs. Half upfront to begin, half when your site launches.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0D0D0D] hover:text-[#2B8AE8] w-fit transition-colors group"
              >
                <span>Compare Package Details</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* 4-Column Packages Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#0D0D0D]">
            {packages.map((pkg, idx) => {
              const isPopular = idx === 1 || pkg.name.toLowerCase().includes("business");
              return (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`p-7 sm:p-8 flex flex-col justify-between transition-colors ${
                    isPopular
                      ? "bg-[#3B9BF5] text-white"
                      : "bg-white text-[#0D0D0D] hover:bg-[#F7FAFE]"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                      <span className={isPopular ? "text-[#0D0D0D] font-bold" : "text-[#52525B]"}>
                        0{idx + 1}
                      </span>
                      {isPopular && (
                        <span className="bg-[#0D0D0D] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-[Syne] text-2xl font-extrabold uppercase tracking-tight">
                        {pkg.name}
                      </h3>
                      <p
                        className={`text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums mt-1 ${
                          isPopular ? "text-white" : "text-[#0D0D0D]"
                        }`}
                      >
                        {pkg.price}
                      </p>
                    </div>

                    <p
                      className={`text-sm leading-relaxed ${
                        isPopular ? "text-white/95" : "text-[#52525B]"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <ul
                      className={`space-y-2.5 pt-5 border-t ${
                        isPopular ? "border-white/30" : "border-[#0D0D0D]/15"
                      }`}
                    >
                      {pkg.features?.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isPopular ? "text-[#0D0D0D]" : "text-[#2B8AE8]"
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="mt-8">
                    <Link
                      to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-md py-3.5 px-6 text-xs font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap group ${
                        isPopular
                          ? "bg-[#0D0D0D] text-white hover:bg-[#1E1E1E]"
                          : "bg-[#0D0D0D] text-white hover:bg-[#2B8AE8]"
                      }`}
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Optional Extras Bar */}
          <div className="grid sm:grid-cols-2 border-t border-[#0D0D0D] divide-y sm:divide-y-0 sm:divide-x divide-[#0D0D0D] bg-[#F7FAFE]">
            {addons.map((addon, idx) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="p-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2B8AE8] block">
                    Optional Add-On
                  </span>
                  <h3 className="text-base font-bold text-[#0D0D0D] mt-0.5">{addon.name}</h3>
                  <p className="text-xs text-[#52525B] mt-0.5">{addon.description}</p>
                </div>
                <span className="font-bold text-lg tabular-nums text-[#0D0D0D] shrink-0">
                  {addon.price}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 3: Featured Client Project & 4-Step Studio Process */}
        <section className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0D0D0D]">
          {/* Left Featured Work Cell */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6 bg-white"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-[#2B8AE8]">
                <span>Recent Project</span>
                <span>01</span>
              </div>

              <div className="aspect-[16/10] overflow-hidden border border-[#0D0D0D] bg-[#F7FAFE] group">
                {featuredProject ? (
                  <PortfolioThumbnail item={featuredProject} className="w-full h-full" />
                ) : (
                  <img
                    src={cobaltWhite}
                    alt="Fox Yard Studio"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>

              <h2 className="font-[Syne] text-3xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
                {featuredProject ? featuredProject.title : "Fox Yard Studio"}
              </h2>

              <p className="text-sm text-[#52525B] leading-relaxed">
                {featuredProject
                  ? featuredProject.description
                  : "A comprehensive rebuild for an art studio and gallery, focusing on showcasing artwork and exhibitions clearly."}
              </p>

              {featuredProject?.tags && (
                <div className="font-mono text-xs text-[#2B8AE8] tracking-wide">
                  {featuredProject.tags.join(" · ")}
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-[#0D0D0D]/15 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 bg-[#0D0D0D] hover:bg-[#2B8AE8] text-white text-xs font-bold uppercase tracking-[0.12em] px-5 py-3 rounded-md transition-colors group"
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              {featuredTestimonial && (
                <span className="text-xs text-[#52525B] italic">
                  &ldquo;{featuredTestimonial.quote}&rdquo;
                </span>
              )}
            </div>
          </motion.div>

          {/* Right 4-Step Process & Studio Note */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-[#0D0D0D]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="p-6 sm:p-10 space-y-2 bg-[#F7FAFE]"
            >
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
                Studio Process
              </span>
              <h2 className="font-[Syne] text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
                From first chat to live site in 4 clear steps.
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#0D0D0D] flex-grow">
              {processSteps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className={`p-6 sm:p-8 space-y-3 bg-white hover:bg-[#F7FAFE] transition-colors ${
                    idx >= 2 ? "sm:border-t sm:border-[#0D0D0D]" : ""
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-[#2B8AE8] block">
                    {step.num}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[#0D0D0D]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="p-6 sm:px-8 bg-white text-sm text-[#52525B] leading-relaxed">
              {settings?.homeAboutText ||
                "Founded in Stowmarket by Ndinashe Nyakunuwa, Gipping Studios gives local businesses modern, high-speed websites and booking tools without bloated agency fees or confusing jargon."}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import { motion } from "motion/react";
import { useAppData } from "../lib/data-service";
import { FaqSection } from "../components/FaqSection";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import suffolkCoast from "../assets/images/suffolk_coastline_1786142132038.jpg";
import suffolkCountryside from "../assets/images/suffolk_countryside_1786142143078.jpg";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";

export function About() {
  const { settings } = useAppData();

  const studioFacts = [
    { label: "Age & Energy", value: "14 YO", detail: "Lead Developer in Stowmarket" },
    { label: "Tech Jargon", value: "0%", detail: "Plain English from start to finish" },
    { label: "Suffolk Roots", value: "100%", detail: "Serving Mid Suffolk & beyond" },
    { label: "Mobile First", value: "100%", detail: "Built for phones and tablets" },
  ];

  const principles = [
    {
      num: "01",
      title: "Clarity First",
      desc: "Clean layouts focused on what matters. Customers find your phone number, prices, and booking options in seconds.",
    },
    {
      num: "02",
      title: "Built to Perform",
      desc: "Fast page loads and mobile-first layouts come standard across every single page we ship.",
    },
    {
      num: "03",
      title: "Clear & Honest",
      desc: "No hidden fees, no surprise bills, and no confusing talk. Clear progress updates at every step.",
    },
    {
      num: "04",
      title: "Local Focus",
      desc: "Built around independent shops, trades, and small businesses across Stowmarket and Suffolk.",
    },
  ];

  const bioText =
    settings?.aboutBio ||
    "Hi, I'm Ndinashe. I started Gipping Studios in Stowmarket because too many great local shops and trades had slow, outdated websites or felt priced out by big agencies. Named after the River Gipping, the studio keeps things simple: fast custom websites, booking apps, and straightforward support.";

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-12 bg-[#F5F8FF] text-[#163237]">
      {/* Hero */}
      <section className="px-5 sm:px-8 md:px-12 max-w-[1440px] mx-auto w-full pb-16 sm:pb-24 border-b border-[#163237]/12">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378] block">
              Stowmarket, Suffolk
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[96px] uppercase leading-[0.92] tracking-[-0.01em]"
            >
              HEY, I&apos;M NDINASHE. I BUILD WEBSITES THAT WORK HARD FOR LOCAL BUSINESSES.
            </motion.h1>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="text-base text-[#5C7378] leading-relaxed">
              14-year-old web developer &amp; founder of Gipping Studios, helping local businesses get modern websites without the usual agency headaches.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-xs font-semibold uppercase tracking-[0.12em] px-7 py-3.5 transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Open Stats Strip */}
      <section className="px-5 sm:px-8 md:px-12 max-w-[1440px] mx-auto w-full py-12 sm:py-16 border-b border-[#163237]/12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {studioFacts.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="space-y-1.5"
            >
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7378]">
                {stat.label}
              </span>
              <span className="block font-display text-4xl sm:text-6xl leading-none text-[#163237]">
                {stat.value}
              </span>
              <span className="block text-xs text-[#5C7378] pt-1">{stat.detail}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Founder & Studio Story */}
      <section className="px-5 sm:px-8 md:px-12 max-w-[1440px] mx-auto w-full py-20 sm:py-28">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378] block">
              The Story
            </span>
            <h2 className="font-display text-4xl uppercase leading-none text-[#163237]">
              NDINASHE NYAKUNUWA
            </h2>
            <p className="text-sm text-[#5C7378]">Founder &amp; Lead Developer</p>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <p className="text-xl sm:text-2xl md:text-3xl leading-[1.4] tracking-[-0.015em] text-[#163237] font-normal whitespace-pre-wrap">
              {bioText}
            </p>

            <div className="grid sm:grid-cols-3 gap-5">
              <div className="overflow-hidden rounded-xl aspect-[4/3] bg-[#E4ECF2]">
                <img
                  src={suffolkCountryside}
                  alt="Suffolk valley countryside"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl aspect-[4/3] bg-[#E4ECF2]">
                <img
                  src={studioCraft}
                  alt="Gipping Studios web design desk"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl aspect-[4/3] bg-[#E4ECF2]">
                <img
                  src={suffolkCoast}
                  alt="Suffolk coast"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="w-full bg-[#163237] text-[#F5F8FF] overflow-hidden py-7 sm:py-9 select-none">
        <div className="animate-editorial-marquee items-center">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="font-display text-4xl sm:text-6xl uppercase tracking-tight px-6 sm:px-10 whitespace-nowrap"
            >
              STOWMARKET BASED &middot; HAND-CODED WEBSITES &middot; BUILT FOR SUFFOLK &middot;
            </span>
          ))}
        </div>
      </div>

      {/* Principles */}
      <section className="px-5 sm:px-8 md:px-12 max-w-[1440px] mx-auto w-full py-20 sm:py-28">
        <div className="space-y-14">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378] block">
              How We Work
            </span>
            <h2 className="font-display text-4xl sm:text-6xl uppercase leading-[0.94] text-[#163237]">
              SIMPLE RULES BEHIND EVERY PROJECT.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {principles.map((item) => (
              <div key={item.num} className="space-y-3">
                <span className="block font-display text-5xl leading-none text-[#163237]/12">
                  {item.num}
                </span>
                <h3 className="font-display text-3xl uppercase tracking-tight text-[#163237]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#5C7378] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}

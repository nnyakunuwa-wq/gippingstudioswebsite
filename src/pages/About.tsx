import { motion } from "motion/react";
import { useAppData } from "../lib/data-service";
import { FaqSection } from "../components/FaqSection";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import cobaltHero from "../assets/images/cobalt_sculpture_hero_1797548615633.jpg";
import cobaltWhite from "../assets/images/cobalt_sculpture_white_1797548614993.jpg";
import studioSquare from "../assets/images/studio_square_inset_1797548615378.jpg";

export function About() {
  const { settings } = useAppData();

  const studioFacts = [
    { label: "Tech Jargon", value: "0%", detail: "Plain English from start to finish" },
    { label: "Custom Built", value: "100%", detail: "Hand-coded without bloated templates" },
    { label: "Typical Launch", value: "1 to 2 Wks", detail: "Clear timeline agreed upfront" },
    { label: "Client Owned", value: "100%", detail: "You own your domain and code" },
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
    "I started Gipping Studios in Stowmarket because too many great local shops, trades, and small businesses had slow, outdated websites or felt priced out by big agencies. Named after the River Gipping, the studio keeps things simple: fast custom websites, booking apps, and straightforward support you can rely on.";

  return (
    <div className="min-h-screen pt-[61px] sm:pt-[63px] bg-white text-[#0D0D0D] selection:bg-[#0D0D0D] selection:text-white">
      <div className="max-w-[1440px] mx-auto w-full border-x border-[#0D0D0D]/0 xl:border-x-[#0D0D0D]">
        {/* Hero */}
        <section className="grid lg:grid-cols-12 border-b border-[#0D0D0D]">
          <div className="lg:col-span-7 p-6 sm:p-12 lg:border-r lg:border-[#0D0D0D] space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
              Stowmarket, Suffolk
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-[Syne] text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.98]"
            >
              Built in Stowmarket for local businesses that want to grow.
            </motion.h1>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-12 flex flex-col justify-between gap-5 bg-[#3B9BF5] text-white">
            <p className="text-base font-medium leading-relaxed">
              Founded by Ndinashe Nyakunuwa to give Suffolk businesses modern, reliable websites and booking apps without the usual agency headaches.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#0D0D0D] hover:bg-[#1E1E1E] text-white text-xs font-bold uppercase tracking-[0.12em] px-7 py-3.5 rounded-md transition-colors w-fit whitespace-nowrap"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 border-b border-[#0D0D0D] divide-y md:divide-y-0 divide-x divide-[#0D0D0D]">
          {studioFacts.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-6 sm:p-10 space-y-2 bg-white"
            >
              <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[#2B8AE8]">
                {stat.label}
              </span>
              <span className="block text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums leading-none text-[#0D0D0D]">
                {stat.value}
              </span>
              <span className="block text-xs text-[#52525B] pt-1">{stat.detail}</span>
            </motion.div>
          ))}
        </section>

        {/* Founder & Studio Story */}
        <section className="grid lg:grid-cols-12 border-b border-[#0D0D0D]">
          <div className="lg:col-span-5 p-6 sm:p-12 lg:border-r lg:border-[#0D0D0D] space-y-2 bg-[#F7FAFE]">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
              The Story
            </span>
            <h2 className="font-[Syne] text-3xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
              Ndinashe Nyakunuwa
            </h2>
            <p className="text-sm text-[#52525B]">Founder &amp; Lead Developer</p>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-12 space-y-8">
            <p className="text-xl sm:text-2xl leading-[1.45] tracking-[-0.01em] text-[#0D0D0D] font-normal whitespace-pre-wrap">
              {bioText}
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="overflow-hidden aspect-square border border-[#0D0D0D] bg-[#F7FAFE]">
                <img
                  src={studioSquare}
                  alt="Gipping Studios web design workspace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden aspect-square border border-[#0D0D0D] bg-[#3B9BF5]">
                <img
                  src={cobaltHero}
                  alt="Sculptural cobalt design architecture"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden aspect-square border border-[#0D0D0D] bg-white">
                <img
                  src={cobaltWhite}
                  alt="Clean geometric blue ring detail"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="grid lg:grid-cols-12 border-b border-[#0D0D0D]">
          <div className="lg:col-span-4 p-6 sm:p-12 lg:border-r lg:border-[#0D0D0D] space-y-3 bg-[#F7FAFE]">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
              How We Work
            </span>
            <h2 className="font-[Syne] text-3xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#0D0D0D]">
              Simple rules behind every project.
            </h2>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#0D0D0D]">
            {principles.map((item, idx) => (
              <div
                key={item.num}
                className={`p-6 sm:p-8 space-y-3 ${
                  idx >= 2 ? "sm:border-t sm:border-[#0D0D0D]" : ""
                }`}
              >
                <span className="block font-mono text-xs font-bold text-[#2B8AE8]">
                  {item.num}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-[#0D0D0D]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <FaqSection />
      </div>
    </div>
  );
}

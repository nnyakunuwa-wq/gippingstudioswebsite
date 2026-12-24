import { motion } from "motion/react";
import { useAppData } from "../lib/data-service";
import { FaqSection } from "../components/FaqSection";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const IMG_RIVER_MIST = "/assets/aistudio/cc-4_06183e97.webp";
const IMG_TIMBER_COTTAGES = "/assets/aistudio/image-asset_9e2a89a2.webp";
const IMG_SUNSET_BEACH = "/assets/aistudio/suffolk-35_0520f4cb.webp";
const IMG_DAWN_WILLOWS = "/assets/aistudio/suffolk-123_ec1cde67.webp";
const IMG_COASTAL_BLOOMS = "/assets/aistudio/suffolk-2-2_45ead272.webp";

export function About() {
  const { settings } = useAppData();

  const studioFacts = [
    { label: "Tech Jargon", value: "0%", detail: "Plain English from start to finish", color: "text-[#586F61]", bar: "bg-[#586F61]" },
    { label: "Custom Built", value: "100%", detail: "Hand-coded without bloated templates", color: "text-[#C85A32]", bar: "bg-[#C85A32]" },
    { label: "Typical Launch", value: "1 to 2 Wks", detail: "Clear timeline agreed upfront", color: "text-[#A8535D]", bar: "bg-[#C9727B]" },
    { label: "Client Owned", value: "100%", detail: "You own your domain and code", color: "text-[#4F6480]", bar: "bg-[#4F6480]" },
  ];

  const principles = [
    {
      num: "01",
      title: "Clarity First",
      desc: "Clean layouts focused on what matters. Customers find your phone number, prices, and booking options in seconds.",
      bg: "bg-[#586F61] text-white",
    },
    {
      num: "02",
      title: "Built to Perform",
      desc: "Fast page loads and mobile-first layouts come standard across every single page we ship.",
      bg: "bg-[#4F6480] text-white",
    },
    {
      num: "03",
      title: "Clear & Honest",
      desc: "No hidden fees, no surprise bills, and no confusing talk. Clear progress updates at every step.",
      bg: "bg-[#C9727B] text-white",
    },
    {
      num: "04",
      title: "Local Focus",
      desc: "Built around independent shops, trades, and small businesses across Stowmarket and Suffolk.",
      bg: "bg-[#C85A32] text-white",
    },
  ];

  const bioText =
    settings?.aboutBio ||
    "I started Gipping Studios in Stowmarket because too many great local shops, trades, and small businesses had slow, outdated websites or felt priced out by big agencies. Named after the River Gipping, the studio keeps things simple: fast custom websites, booking apps, and straightforward support you can rely on.";

  return (
    <div className="min-h-screen bg-[#F5F1EC] text-[#1B1F23] selection:bg-[#C85A32] selection:text-white">
      {/* Full-Bleed Misty Sunrise Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#14191F] text-[#F5F1EC] pt-28 sm:pt-32 pb-16 sm:pb-20">
        <img
          src={IMG_RIVER_MIST}
          alt="Misty sunrise over Suffolk river valley"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-42 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(125deg, rgba(20,25,31,0.92) 0%, rgba(88,111,97,0.62) 55%, rgba(200,90,50,0.52) 100%)",
          }}
        />
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E2A56B] block">
              Stowmarket, Suffolk &middot; Independent Studio
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-[Archivo] font-normal uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.8rem,7vw,6.5rem)] text-[#F5F1EC]"
            >
              Built in Suffolk for local business.
            </motion.h1>
          </div>
          <div className="lg:col-span-4 space-y-5 pb-1">
            <p className="text-sm sm:text-base text-[#F5F1EC]/85 leading-relaxed">
              Founded by Ndinashe Nyakunuwa to give local businesses modern, reliable websites and booking apps without agency bloat.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C85A32] hover:bg-[#F5F1EC] hover:text-[#14191F] text-white text-sm font-semibold px-6 py-3 transition-colors whitespace-nowrap"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Color-Accented Facts Strip */}
        <section className="py-12 sm:py-16 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 border-b border-[#1B1F23]/12">
          {studioFacts.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-[#FBF9F6] border border-[#1B1F23]/10 p-6 space-y-2 relative overflow-hidden"
            >
              <span className={`absolute top-0 inset-x-0 h-1 ${stat.bar}`} />
              <span className={`block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${stat.color}`}>
                {stat.label}
              </span>
              <span className="block font-[Archivo] text-3xl sm:text-5xl font-semibold tracking-[-0.03em] tabular-nums leading-none text-[#1B1F23]">
                {stat.value}
              </span>
              <span className="block text-xs sm:text-sm text-[#55504B] pt-1">{stat.detail}</span>
            </motion.div>
          ))}
        </section>

        {/* Story & Full 5-Image Mosaic */}
        <section className="py-16 sm:py-24 grid lg:grid-cols-12 gap-12 border-b border-[#1B1F23]/12">
          <div className="lg:col-span-4 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
              The Story
            </span>
            <h2 className="font-[Archivo] text-3xl font-semibold tracking-[-0.02em] text-[#1B1F23]">
              Ndinashe Nyakunuwa
            </h2>
            <p className="text-sm text-[#55504B]">Founder &amp; Lead Developer</p>
            <div className="pt-4 flex items-center gap-2">
              <span className="w-6 h-2 bg-[#586F61]" />
              <span className="w-6 h-2 bg-[#4F6480]" />
              <span className="w-6 h-2 bg-[#C9727B]" />
              <span className="w-6 h-2 bg-[#C85A32]" />
              <span className="w-6 h-2 bg-[#E2A56B]" />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <p className="text-xl sm:text-2xl leading-[1.45] tracking-[-0.015em] text-[#1B1F23] font-normal whitespace-pre-wrap">
              {bioText}
            </p>

            <div className="grid sm:grid-cols-6 gap-3">
              <div className="sm:col-span-3 aspect-[4/3] overflow-hidden bg-[#14191F] p-1.5">
                <img src={IMG_RIVER_MIST} alt="Misty golden sunrise over Suffolk river valley" className="w-full h-full object-cover" />
              </div>
              <div className="sm:col-span-3 aspect-[4/3] overflow-hidden bg-[#14191F] p-1.5">
                <img src={IMG_TIMBER_COTTAGES} alt="Whitewashed and Suffolk pink timber cottages" className="w-full h-full object-cover" />
              </div>
              <div className="sm:col-span-2 aspect-[4/3] overflow-hidden bg-[#14191F] p-1.5">
                <img src={IMG_DAWN_WILLOWS} alt="Willow trees reflected in Suffolk river at dawn" className="w-full h-full object-cover" />
              </div>
              <div className="sm:col-span-2 aspect-[4/3] overflow-hidden bg-[#14191F] p-1.5">
                <img src={IMG_COASTAL_BLOOMS} alt="Pink coastal valerian flowers and wooden fishing boats" className="w-full h-full object-cover" />
              </div>
              <div className="sm:col-span-2 aspect-[4/3] overflow-hidden bg-[#14191F] p-1.5">
                <img src={IMG_SUNSET_BEACH} alt="Suffolk shingle coast with orange lifebuoy at sunset" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Full-Color 4-Card Principles Deck */}
        <section className="py-16 sm:py-24 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
              Principles
            </span>
            <h2 className="font-[Archivo] text-3xl sm:text-4xl font-semibold uppercase tracking-[-0.03em] leading-[1.02]">
              Simple rules behind every build.
            </h2>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
            {principles.map((item) => (
              <div
                key={item.num}
                className={`${item.bg} p-7 sm:p-8 space-y-3 hover:-translate-y-1 transition-transform duration-200`}
              >
                <span className="block font-mono text-xs text-white/80 tabular-nums">
                  {item.num}
                </span>
                <h3 className="font-[Archivo] text-2xl font-semibold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="text-sm text-white/90 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection />

      {/* Closing Dawn CTA */}
      <section className="w-full suffolk-dawn-gradient text-[#F5F1EC] px-5 sm:px-8 lg:px-12 py-14 sm:py-18">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-[Archivo] text-3xl sm:text-4xl font-medium uppercase tracking-[-0.03em]">
              Work directly with Ndinashe.
            </h2>
            <p className="text-sm sm:text-base text-[#F5F1EC]/88">
              Honest local web design in Stowmarket, with replies within 24 hours.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#F5F1EC] hover:bg-[#14191F] text-[#14191F] hover:text-[#F5F1EC] text-sm font-semibold px-7 py-3.5 transition-colors w-fit whitespace-nowrap"
          >
            <span>Send a Message</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

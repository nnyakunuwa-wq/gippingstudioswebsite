import { motion } from "motion/react";
import { useAppData } from "../lib/data-service";
import { Heart, ShieldCheck, Zap, Sparkles, MapPin, Award, GraduationCap, Code2, Smile, Compass } from "lucide-react";
import { FaqSection } from "../components/FaqSection";
import suffolkCoast from "../assets/images/suffolk_coastline_1786142132038.jpg";
import suffolkCountryside from "../assets/images/suffolk_countryside_1786142143078.jpg";
import suffolkHeritage from "../assets/images/suffolk_heritage_1786142154539.jpg";
import suffolkWindmill from "../assets/images/suffolk_windmill_1786142265122.jpg";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";

export function About() {
  const { settings } = useAppData();

  const funnyStats = [
    { label: "AGE & ENERGY", value: "14 YO", detail: "Lead Developer in Stowmarket" },
    { label: "TECH TALK USED", value: "0%", detail: "Straightforward Plain English" },
    { label: "SUFFOLK PRIDE", value: "100%", detail: "Rooted in Stowmarket & Suffolk" },
    { label: "MOBILE FRIENDLY", value: "100%", detail: "Flawless on Phones & Tablets" },
  ];

  return (
    <div className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-20 flex flex-col relative overflow-hidden bg-brand-bg text-brand-navy">
      
      {/* Hero Section */}
      <div className="relative py-8 sm:py-12 lg:py-20 px-4 sm:px-6 md:px-12 w-full max-w-[1400px] mx-auto">
        
        {/* Floating Suffolk Photo Stack Collage (Desktop only) */}
        <motion.div 
          initial={{ opacity: 0, rotate: 12, scale: 0.8 }}
          animate={{ opacity: 1, rotate: 6, scale: 1, y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.08, rotate: 0, zIndex: 40 }}
          className="absolute right-[4%] top-[2%] z-20 hidden xl:block cursor-pointer group"
        >
          <div className="bg-white p-3 pb-8 shadow-2xl w-64 h-72 border border-brand-navy/15 rounded-xs transform transition-transform duration-300">
            <div className="w-full h-52 bg-brand-navy/10 overflow-hidden rounded-xs">
               <img src={suffolkCoast} alt="Suffolk Coast" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <p className="font-mono text-[11px] font-bold text-center mt-3 uppercase tracking-wider text-brand-navy">
              📍 Southwold Coast
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, rotate: -16, scale: 0.8 }}
          animate={{ opacity: 1, rotate: -8, scale: 1, y: [0, 8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.08, rotate: 0, zIndex: 40 }}
          className="absolute left-[38%] top-[38%] z-20 hidden xl:block cursor-pointer group"
        >
          <div className="bg-white p-3 pb-8 shadow-2xl w-56 h-64 border border-brand-navy/15 rounded-xs transform transition-transform duration-300">
            <div className="w-full h-44 bg-brand-navy/10 overflow-hidden rounded-xs">
               <img src={suffolkHeritage} alt="Suffolk Heritage Architecture" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <p className="font-mono text-[11px] font-bold text-center mt-3 uppercase tracking-wider text-brand-navy">
              🏛️ Lavenham Village
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, rotate: 22, scale: 0.8 }}
          animate={{ opacity: 1, rotate: 12, scale: 1 }}
          whileHover={{ scale: 1.08, rotate: 2, zIndex: 40 }}
          className="absolute right-[22%] bottom-[-5%] z-20 hidden xl:block cursor-pointer group"
        >
          <div className="bg-white p-2.5 pb-7 shadow-2xl w-52 h-60 border border-brand-navy/15 rounded-xs transform transition-transform duration-300">
            <div className="w-full h-40 bg-brand-navy/10 overflow-hidden rounded-xs">
               <img src={suffolkWindmill} alt="Woodbridge Tide Mill" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <p className="font-mono text-[10px] font-bold text-center mt-2.5 uppercase tracking-wider text-brand-navy">
              🌾 Woodbridge Mill
            </p>
          </div>
        </motion.div>

        <div className="relative z-10 flex flex-col">
          <div className="inline-flex items-center gap-2 bg-amber-500 text-brand-navy px-3 sm:px-4 py-1.5 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-widest shadow-md mb-4 sm:mb-6 w-fit border border-brand-navy">
            <MapPin className="w-4 h-4" /> Based in Stowmarket &bull; Suffolk, UK
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[100px] font-extrabold uppercase tracking-tighter leading-[0.9] text-brand-navy break-words"
          >
            <div className="flex justify-start">HEY! I'M NDINASHE 👋</div>
            <div className="flex justify-start text-amber-800">14-YEAR-OLD DEVELOPER.</div>
            <div className="flex justify-start">BASED IN STOWMARKET.</div>
          </motion.h1>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="w-full border-y-2 border-brand-navy bg-white py-6 sm:py-10 px-4 sm:px-6 md:px-12 my-4 sm:my-6">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {funnyStats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col border-l-2 border-brand-navy pl-3 sm:pl-6"
            >
              <span className="font-mono text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-800 mb-1">{stat.label}</span>
              <span className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter leading-none my-1">{stat.value}</span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider opacity-70 mt-1">{stat.detail}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Friendly Bio & Feature Grid Section */}
      <div className="px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto w-full relative z-10 mt-6 sm:mt-8">
        
        {/* Profile Spotlight Card */}
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-8 sm:mb-12">
          
          <div className="lg:col-span-4 bg-white border-2 border-brand-navy p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-brand-navy text-white rounded-none flex items-center justify-center font-extrabold text-2xl mb-4 sm:mb-6 shadow-md">
                N
              </div>
              <span className="inline-block bg-amber-500/20 text-amber-900 border border-amber-500/40 px-2.5 sm:px-3 py-1 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-wider mb-3">
                📍 Stowmarket Local
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">Ndinashe Nyakunuwa</h3>
              <p className="font-mono text-xs uppercase font-extrabold text-amber-800 mt-1">Founder & Lead Developer</p>
              
              <p className="text-sm sm:text-base opacity-85 leading-relaxed font-medium mt-4 sm:mt-6">
                "I started Gipping Studios right here in Stowmarket to give local businesses fast, modern, hassle-free websites without any complicated talk!"
              </p>
            </div>

            <div className="pt-4 sm:pt-6 border-t border-brand-navy/15 mt-6 sm:mt-8 font-mono text-xs uppercase font-bold tracking-widest opacity-70 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-800" /> Stowmarket, Suffolk, UK
            </div>
          </div>

          <div className="lg:col-span-8 bg-brand-navy text-white border-2 border-brand-navy p-6 sm:p-8 md:p-12 shadow-xl flex flex-col justify-between">
            <div className="space-y-4 sm:space-y-6">
              <div className="font-mono text-xs font-extrabold uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>The Story</span>
              </div>
              
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tighter leading-tight">
                BUILDING BETTER WEBSITES FOR STOWMARKET & SUFFOLK
              </h2>

              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 pt-2 text-xs sm:text-sm md:text-base font-medium opacity-90 leading-relaxed">
                <div className="bg-white/10 p-4 sm:p-5 border border-white/15">
                  <span className="text-amber-300 font-bold block mb-2 font-mono uppercase text-xs">💻 14-Year-Old Creator</span>
                  I'm 14 years old and based in Stowmarket, Suffolk. I'm super passionate about coding and modern web design!
                </div>
                <div className="bg-white/10 p-4 sm:p-5 border border-white/15">
                  <span className="text-amber-300 font-bold block mb-2 font-mono uppercase text-xs">🚀 Local Business Boost</span>
                  I noticed too many great local shops and services in Stowmarket had outdated websites. I build clean, super-fast sites that help them thrive online.
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-3 sm:gap-4 font-mono text-[11px] sm:text-xs uppercase font-bold tracking-widest text-emerald-300">
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> 100% Site Ownership</span>
              <span className="flex items-center gap-2"><Zap className="w-4 h-4" /> Ultra Fast Delivery</span>
              <span className="flex items-center gap-2"><Smile className="w-4 h-4" /> Friendly & Honest</span>
            </div>
          </div>

        </div>

        {/* Screenshot 4 Style: Giant Stacked High-Impact Typography Banner */}
        <section className="my-8 sm:my-12 py-10 sm:py-16 px-4 sm:px-6 md:px-12 bg-[#111317] text-white border-2 border-brand-navy shadow-2xl relative overflow-hidden">
          <div className="max-w-6xl mx-auto text-left">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400 mb-4 sm:mb-6 flex items-center gap-2 border-b border-white/15 pb-4">
              <span>02 // STUDIO MISSION</span>
              <span className="text-slate-400">&bull; STOWMARKET, SUFFOLK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold uppercase tracking-tighter leading-[0.92] text-white">
              PROUDLY BEHIND THE MOST RELIABLE LOCAL WEBSITES, BRAND EXPERIENCES AND DIGITAL PLACES IN SUFFOLK.
            </h2>
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 sm:gap-4 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-slate-400">
              <span className="text-amber-400 font-bold">&rarr; CRAFTED BY NDINASHE (LEAD DEV)</span>
              <span>100% HAND-CODED IN STOWMARKET</span>
            </div>
          </div>
        </section>

        {/* Quick Highlights Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 my-8 sm:my-12">
          <div className="bg-white border-2 border-brand-navy p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="font-mono text-xs font-extrabold text-amber-800 mb-3 flex items-center justify-between">
              <span>01 // STOWMARKET BASED</span>
              <MapPin className="w-5 h-5 text-brand-navy" />
            </div>
            <h4 className="text-xl font-extrabold uppercase tracking-tight mb-2">Stowmarket Focus</h4>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Based right in Stowmarket, combining dedication with real-world web development experience for local businesses.
            </p>
          </div>

          <div className="bg-white border-2 border-brand-navy p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="font-mono text-xs font-extrabold text-amber-800 mb-3 flex items-center justify-between">
              <span>02 // FAST & RESPONSIVE</span>
              <Code2 className="w-5 h-5 text-brand-navy" />
            </div>
            <h4 className="text-xl font-extrabold uppercase tracking-tight mb-2">Modern Code</h4>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Built using cutting-edge web tools so your pages load instantly on iPhones, Androids, and laptops.
            </p>
          </div>

          <div className="bg-white border-2 border-brand-navy p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="font-mono text-xs font-extrabold text-amber-800 mb-3 flex items-center justify-between">
              <span>03 // NO HIDDEN COSTS</span>
              <Award className="w-5 h-5 text-brand-navy" />
            </div>
            <h4 className="text-xl font-extrabold uppercase tracking-tight mb-2">Fair Pricing</h4>
            <p className="text-sm opacity-80 leading-relaxed font-medium">
              Clear upfront costs, no surprise recurring fees, and free hosting setup included with every package.
            </p>
          </div>
        </div>

      </div>

      {/* Interactive Suffolk Photo Grid Showcase Banner */}
      <section className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 md:px-12 my-6 sm:my-12">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center bg-white border-2 border-brand-navy p-6 sm:p-8 md:p-12 shadow-xl">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-amber-800 flex items-center gap-2 mb-4">
              <Compass className="w-4 h-4" />
              <span>Gipping Valley & Suffolk Roots</span>
            </div>
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter uppercase mb-4 sm:mb-6 leading-tight">
              LOCAL ROOTS, MODERN DIGITAL WORK.
            </h3>
            <p className="text-sm sm:text-base opacity-85 leading-relaxed mb-6 font-medium">
              Named after the River Gipping in Suffolk, Gipping Studios is driven by passion, hard work, and helping local businesses make a lasting impression.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <img src={suffolkCountryside} alt="Suffolk Valley" referrerPolicy="no-referrer" className="w-full h-36 sm:h-48 object-cover border border-brand-navy/20 shadow-md hover:scale-105 transition-transform" />
            <img src={studioCraft} alt="Studio Craft" referrerPolicy="no-referrer" className="w-full h-36 sm:h-48 object-cover border border-brand-navy/20 shadow-md hover:scale-105 transition-transform" />
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="w-full relative z-10 my-6 sm:my-8 border-y-2 border-brand-navy bg-brand-navy text-white overflow-hidden py-6 sm:py-10">
        <motion.div 
          initial={{ x: "0%" }}
          animate={{ x: "-100%" }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
          className="whitespace-nowrap flex"
        >
          {[...Array(4)].map((_, i) => (
             <h2 key={i} className="text-2xl sm:text-4xl md:text-6xl font-extrabold uppercase tracking-tighter leading-none px-4 sm:px-8 inline-block">
               BASED IN STOWMARKET &bull; LEAD DEVELOPER NDINASHE &bull; SUFFOLK PROUD &bull; 100% RESPONSIVE &bull; 
             </h2>
          ))}
        </motion.div>
      </div>

      {/* Principles Section */}
      <div className="px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto w-full grid lg:grid-cols-12 gap-8 sm:gap-12 relative z-10 pt-6 sm:pt-8">
        <div className="lg:col-span-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter uppercase leading-none">
            What We Stand For
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest opacity-60 mt-3 sm:mt-4">
            Simple rules behind every project.
          </p>
        </div>
        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4 sm:gap-8">
          <div className="group border-2 border-brand-navy p-6 sm:p-8 bg-white shadow-md hover:shadow-2xl transition-all">
             <div className="font-mono text-xs font-extrabold text-amber-800 mb-4 flex items-center justify-between">
               <span>01 // CLARITY FIRST</span>
               <Heart className="w-4 h-4 text-brand-navy" />
             </div>
             <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight mb-2 sm:mb-3">Clarity First</h3>
             <p className="opacity-80 text-sm leading-relaxed font-medium">
               We keep designs clean and focused. Your customers find what they need in seconds without distraction.
             </p>
          </div>
          <div className="group border-2 border-brand-navy p-6 sm:p-8 bg-white shadow-md hover:shadow-2xl transition-all">
             <div className="font-mono text-xs font-extrabold text-amber-800 mb-4 flex items-center justify-between">
               <span>02 // BUILT TO PERFORM</span>
               <Zap className="w-4 h-4 text-brand-navy" />
             </div>
             <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight mb-2 sm:mb-3">Built to Perform</h3>
             <p className="opacity-80 text-sm leading-relaxed font-medium">
               Lighting fast speeds and mobile responsiveness come standard with every single page built.
             </p>
          </div>
          <div className="group border-2 border-brand-navy p-6 sm:p-8 bg-white shadow-md hover:shadow-2xl transition-all">
             <div className="font-mono text-xs font-extrabold text-amber-800 mb-4 flex items-center justify-between">
               <span>03 // TRANSPARENT PROCESS</span>
               <ShieldCheck className="w-4 h-4 text-brand-navy" />
             </div>
             <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight mb-2 sm:mb-3">Transparent Process</h3>
             <p className="opacity-80 text-sm leading-relaxed font-medium">
               No hidden fees, no surprise costs, and zero confusing tech terminology. We keep you updated at every step.
             </p>
          </div>
          <div className="group border-2 border-brand-navy p-6 sm:p-8 bg-white shadow-md hover:shadow-2xl transition-all">
             <div className="font-mono text-xs font-extrabold text-amber-800 mb-4 flex items-center justify-between">
               <span>04 // LOCAL COMMUNITY</span>
               <Award className="w-4 h-4 text-brand-navy" />
             </div>
             <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight mb-2 sm:mb-3">Local Community</h3>
             <p className="opacity-80 text-sm leading-relaxed font-medium">
               We love Suffolk and supporting the passionate local business owners that make our community unique.
             </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions Section */}
      <FaqSection />
    </div>
  );
}

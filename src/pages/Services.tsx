import { addons } from "../data";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useAppData } from "../lib/data-service";
import { useState } from "react";
import { Check, Sparkles, Zap, ArrowRight, Shield, Layers, HelpCircle } from "lucide-react";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";
import suffolkWindmill from "../assets/images/suffolk_windmill_1786142265122.jpg";

export function Services() {
  const { packages } = useAppData();
  const [hoveredPkg, setHoveredPkg] = useState<string | null>(null);

  const steps = [
    { num: "01", title: "Quick Chat & Plan", desc: "We talk through what your business does, what you want on the site, and the style you like, all in plain English." },
    { num: "02", title: "Design & Build", desc: "I design and build your website from scratch, add your photos and details, and test it properly on phones and laptops." },
    { num: "03", title: "Go Live & Handover", desc: "We hook up your domain, put the site live, and make sure you are happy with everything before the final payment." },
  ];

  return (
    <div className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-20 px-4 sm:px-6 md:px-12 flex flex-col relative bg-brand-bg text-brand-navy">
      <div className="max-w-[1400px] mx-auto w-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-8 border-b-2 border-brand-navy gap-6 sm:gap-8">
          <div>
            <div className="font-mono text-xs font-extrabold uppercase tracking-widest flex items-center gap-2 mb-3 text-amber-800">
              <Sparkles className="w-4 h-4" />
              <span>03 / Packages &amp; Pricing</span>
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[100px] font-extrabold uppercase tracking-tighter leading-[0.9]"
            >
              CLEAR, HONEST PRICING.
            </motion.h1>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <span className="bg-amber-500 text-brand-navy font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-widest px-3 py-1.5 border border-brand-navy shadow-sm">
              🤝 OPEN TO CHAT ON BUDGET
            </span>
            <p className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest opacity-80 max-w-xs md:text-right">
              Starting prices &bull; 50% upfront, 50% when you launch &bull; Custom quotes welcome
            </p>
          </div>
        </div>

        {/* Price Negotiable Highlight Banner */}
        <div className="bg-amber-500/15 border-2 border-brand-navy p-4 sm:p-5 mb-8 text-center font-mono text-xs md:text-sm font-extrabold uppercase tracking-widest text-brand-navy flex flex-col sm:flex-row items-center justify-center gap-3 shadow-md">
          <span className="bg-amber-500 text-brand-navy px-2.5 py-0.5 border border-brand-navy font-black text-xs">
            PRICING NOTE
          </span>
          <span>
            These are <strong>starting prices</strong>, not fixed boxes. Need something different or working to a tighter budget? Just ask and we can work it out.
          </span>
          <Link to="/contact" className="underline font-black hover:text-amber-800 whitespace-nowrap ml-1 min-h-[36px] flex items-center">
            CHAT WITH NDINASHE &rarr;
          </Link>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, i) => {
            const isFeatured = i === 1 || pkg.name.toLowerCase().includes("business") || pkg.name.toLowerCase().includes("popular");
            const pkgNumber = String(i + 1).padStart(2, "0");
            return (
              <motion.div 
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onMouseEnter={() => setHoveredPkg(pkg.name)}
                onMouseLeave={() => setHoveredPkg(null)}
                className={`flex flex-col p-6 sm:p-8 border-2 transition-all duration-300 relative shadow-lg ${
                  isFeatured 
                    ? "bg-brand-navy text-white border-brand-navy lg:-translate-y-2 z-10" 
                    : "bg-white text-brand-navy border-brand-navy hover:shadow-2xl hover:-translate-y-1"
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3.5 right-4 sm:right-6 bg-amber-500 text-brand-navy font-mono text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 shadow-md border border-brand-navy flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-brand-navy" /> MOST POPULAR
                  </div>
                )}

                <div className="mb-2">
                  <span className={`inline-block font-mono text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 border ${
                    isFeatured 
                      ? "bg-amber-400/20 text-amber-300 border-amber-400/40" 
                      : "bg-slate-100 text-slate-700 border-slate-300"
                  }`}>
                    PACKAGE {pkgNumber}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tighter mb-1">
                  {pkgNumber}. {pkg.name}
                </h3>
                <p className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter mb-1 ${isFeatured ? "text-amber-400" : "text-amber-800"}`}>
                  {pkg.price}
                </p>
                <p className={`font-mono text-[10px] uppercase font-bold tracking-wider mb-4 ${isFeatured ? "text-amber-300" : "text-amber-800"}`}>
                  * Starting price, tailored to your project
                </p>
                
                <p className={`text-sm mb-6 min-h-[48px] leading-relaxed font-medium ${isFeatured ? "opacity-90 text-slate-200" : "opacity-75"}`}>
                  {pkg.description}
                </p>
                
                <ul className="space-y-3 mb-8 flex-grow border-t border-current/20 pt-6">
                  {pkg.features?.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold">
                      <span className={`p-1 rounded-full text-xs font-bold mt-0.5 flex-shrink-0 ${isFeatured ? "bg-amber-400 text-brand-navy" : "bg-brand-navy text-white"}`}>
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to={`/contact?package=${encodeURIComponent(pkg.name)}`} 
                  className={`font-mono text-xs tracking-widest uppercase py-3.5 px-4 text-center font-extrabold transition-all border-2 shadow-md min-h-[44px] flex items-center justify-center ${
                    isFeatured 
                      ? "bg-white text-brand-navy border-white hover:bg-amber-400 hover:border-amber-400" 
                      : "bg-brand-navy text-white border-brand-navy hover:bg-black"
                  }`}
                >
                  GET A QUOTE
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Visual Process Section */}
        <section className="mt-28 border-2 border-brand-navy bg-white p-8 md:p-16 shadow-2xl relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="font-mono text-xs font-extrabold uppercase tracking-widest text-amber-800 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span>How It Works</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase leading-none">
                HOW WE BUILD YOUR WEBSITE IN 3 STEPS
              </h2>
              <p className="text-lg opacity-80 leading-relaxed font-medium">
                Getting a new website shouldn't feel complicated. From our first chat to launch day, I take care of the technical side and keep things simple.
              </p>
              <img src={studioCraft} alt="Studio Crafting Process" referrerPolicy="no-referrer" className="w-full h-48 object-cover border border-brand-navy/20 shadow-lg mt-4 hidden sm:block" />
            </div>

            <div className="lg:col-span-7 space-y-6">
              {steps.map((step) => (
                <div key={step.num} className="p-6 bg-brand-bg border-2 border-brand-navy flex flex-col sm:flex-row gap-6 items-start hover:bg-amber-500/10 transition-colors">
                  <div className="font-mono text-2xl font-extrabold text-white bg-brand-navy px-4 py-2 flex-shrink-0">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold uppercase tracking-tight mb-2">{step.title}</h3>
                    <p className="opacity-80 text-sm leading-relaxed font-medium">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Split Section */}
        <section className="mt-24 bg-[#111317] text-white border-2 border-brand-navy shadow-2xl overflow-hidden grid lg:grid-cols-12 relative">
          <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-between space-y-10">
            <div>
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-widest text-amber-400 mb-6 border-b border-white/15 pb-4">
                <span>02 // WHO WE HELP &amp; WHAT YOU GET</span>
                <span className="text-white">BASED IN STOWMARKET</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter leading-[0.92] text-white mb-6">
                WEBSITES BUILT FOR REAL LOCAL BUSINESSES.
              </h2>

              {/* Two Column List */}
              <div className="grid md:grid-cols-2 gap-8 border-t border-white/15 pt-8">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold mb-4">
                    [ WHO WE HELP ]
                  </h4>
                  <ul className="space-y-3 font-mono text-xs uppercase tracking-wider text-slate-300">
                    <li className="flex items-center gap-2">&rarr; Stowmarket Local Businesses</li>
                    <li className="flex items-center gap-2">&rarr; Suffolk Trades &amp; Shops</li>
                    <li className="flex items-center gap-2">&rarr; Salons, Cafes &amp; Hospitality</li>
                    <li className="flex items-center gap-2">&rarr; Independent Startups</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold mb-4">
                    [ WHAT WE DO ]
                  </h4>
                  <ul className="space-y-3 font-mono text-xs uppercase tracking-wider text-slate-300">
                    <li className="flex items-center gap-2"><span className="text-amber-400 font-serif font-bold">I.</span> Hand-Coded Responsive Sites</li>
                    <li className="flex items-center gap-2"><span className="text-amber-400 font-serif font-bold">II.</span> Google &amp; Local Search Setup</li>
                    <li className="flex items-center gap-2"><span className="text-amber-400 font-serif font-bold">III.</span> Fast Hosting Included</li>
                    <li className="flex items-center gap-2"><span className="text-amber-400 font-serif font-bold">IV.</span> Plain English Support</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-6 flex items-center justify-between border-t border-white/15 font-mono text-xs uppercase tracking-widest text-slate-400">
              <Link to="/contact" className="text-amber-400 hover:underline flex items-center gap-2 font-bold">
                &rarr; BOOK A FREE CHAT
              </Link>
              <span>Stowmarket, Suffolk</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[350px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-white/15 overflow-hidden group">
            <img 
              src={suffolkWindmill} 
              alt="Suffolk Windmill" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="bg-amber-500 text-brand-navy font-mono text-xs font-extrabold uppercase px-3 py-1 tracking-widest inline-block mb-2">
                Local Studio
              </span>
              <h4 className="text-2xl font-extrabold uppercase tracking-tight text-white">
                Built in Suffolk for Suffolk
              </h4>
            </div>
          </div>
        </section>

        {/* Addons & FAQs */}
        <div className="mt-24 grid lg:grid-cols-2 gap-12 border-t-2 border-brand-navy pt-16">
          <div className="bg-white p-8 border-2 border-brand-navy shadow-lg">
            <h2 className="text-3xl font-extrabold tracking-tighter uppercase mb-8 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-amber-800" />
              Useful Extras
            </h2>
            <div className="space-y-6">
              {addons.map((addon) => (
                <div key={addon.name} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border-b border-brand-navy/15 pb-6">
                  <div>
                    <h4 className="text-xl font-extrabold tracking-tight uppercase">{addon.name}</h4>
                    {addon.description && <p className="text-xs opacity-75 mt-1 font-medium">{addon.description}</p>}
                  </div>
                  <span className="font-extrabold text-2xl tracking-tighter bg-brand-bg px-3 py-1 border border-brand-navy/20">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 border-2 border-brand-navy shadow-lg">
            <h2 className="text-3xl font-extrabold tracking-tighter uppercase mb-8 flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-amber-800" />
              Good to Know
            </h2>
            <div className="space-y-6">
              {[
                "Every price listed is a starting price based on what your site needs.",
                "Working to a tighter budget? Just say so and we can adjust the plan.",
                "You keep your existing domain, or I can help you set up a new one at cost.",
                "Fast cloud hosting setup is included at no extra cost.",
                "Simple 50/50 split: half upfront to start, half when your site goes live.",
              ].map((text, i) => (
                <p key={i} className="flex items-start gap-4 text-sm font-semibold opacity-90 border-b border-brand-navy/15 pb-6">
                  <span className="bg-brand-navy text-white font-mono font-bold text-xs px-2 py-1 flex-shrink-0">0{i+1}</span>
                  <span className="pt-0.5">{text}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

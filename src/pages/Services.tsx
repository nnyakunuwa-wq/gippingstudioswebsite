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
    { num: "01", title: "Discovery & Plan", desc: "We discuss your business goals, target audience, and preferred style in plain, straightforward English." },
    { num: "02", title: "Design & Build", desc: "We craft your custom layout, optimize images, and ensure flawless performance across mobile and desktop." },
    { num: "03", title: "Launch & Support", desc: "We deploy your website live to the web, set up domain routing, and ensure everything runs smoothly." },
  ];

  return (
    <div className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-20 px-4 sm:px-6 md:px-12 flex flex-col relative bg-brand-bg text-brand-navy">
      <div className="max-w-[1400px] mx-auto w-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-8 border-b-2 border-brand-navy gap-6 sm:gap-8">
          <div>
            <div className="font-mono text-xs font-extrabold uppercase tracking-widest flex items-center gap-2 mb-3 text-amber-800">
              <Sparkles className="w-4 h-4" />
              <span>03 / Base Packages & Pricing</span>
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[100px] font-extrabold uppercase tracking-tighter leading-[0.9]"
            >
              CLEAR, BASE PRICING.
            </motion.h1>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <span className="bg-amber-500 text-brand-navy font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-widest px-3 py-1.5 border border-brand-navy shadow-sm">
              🤝 ALL BASE PRICES ARE 100% NEGOTIABLE
            </span>
            <p className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest opacity-80 max-w-xs md:text-right">
              Starting base rates &bull; 50% Upfront, 50% On Delivery &bull; Tailored Quotes Available
            </p>
          </div>
        </div>

        {/* Price Negotiable Highlight Banner */}
        <div className="bg-amber-500/15 border-2 border-brand-navy p-4 sm:p-5 mb-8 text-center font-mono text-xs md:text-sm font-extrabold uppercase tracking-widest text-brand-navy flex flex-col sm:flex-row items-center justify-center gap-3 shadow-md">
          <span className="bg-amber-500 text-brand-navy px-2.5 py-0.5 border border-brand-navy font-black text-xs">
            BASE PRICING NOTICE
          </span>
          <span>
            All prices listed are <strong>BASE STARTING PRICES</strong>. Your final quote depends on custom scope and requirements, and is <strong>always open to negotiation</strong> to suit your budget!
          </span>
          <Link to="/contact" className="underline font-black hover:text-amber-800 whitespace-nowrap ml-1 min-h-[36px] flex items-center">
            TALK TO NDINASHE &rarr;
          </Link>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, i) => {
            const isFeatured = i === 1 || pkg.name.toLowerCase().includes("growth") || pkg.name.toLowerCase().includes("popular");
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
                    <Zap className="w-3 h-3 fill-brand-navy" /> POPULAR CHOICE
                  </div>
                )}

                <div className="mb-2">
                  <span className={`inline-block font-mono text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 border ${
                    isFeatured 
                      ? "bg-amber-400/20 text-amber-300 border-amber-400/40" 
                      : "bg-slate-100 text-slate-700 border-slate-300"
                  }`}>
                    BASE STARTING RATE
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tighter mb-1">{pkg.name}</h3>
                <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter mb-1 text-amber-800 dark:text-amber-400">
                  {pkg.price.startsWith("From") ? pkg.price : `From ${pkg.price}`}
                </p>
                <p className={`font-mono text-[10px] uppercase font-bold tracking-wider mb-4 ${isFeatured ? "text-amber-300" : "text-amber-800"}`}>
                  * Base price (Tailored to your scope)
                </p>
                
                <p className={`text-sm mb-6 min-h-[48px] leading-relaxed font-medium ${isFeatured ? "opacity-90 text-slate-200" : "opacity-75"}`}>
                  {pkg.description}
                </p>
                
                <ul className="space-y-3 mb-8 flex-grow border-t border-current/20 pt-6">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold">
                      <span className={`p-1 rounded-full text-xs font-bold mt-0.5 flex-shrink-0 ${isFeatured ? "bg-amber-400 text-brand-navy" : "bg-brand-navy text-white"}`}>
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/contact" 
                  className={`font-mono text-xs tracking-widest uppercase py-3.5 px-4 text-center font-extrabold transition-all border-2 block shadow-md min-h-[44px] flex items-center justify-center ${
                    isFeatured 
                      ? "bg-white text-brand-navy border-white hover:bg-amber-400 hover:border-amber-400" 
                      : "bg-brand-navy text-white border-brand-navy hover:bg-black"
                  }`}
                >
                  GET A BASE QUOTE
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
                <span>Our Workflow</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase leading-none">
                HOW WE BUILD YOUR WEBSITE IN 3 STEPS
              </h2>
              <p className="text-lg opacity-80 leading-relaxed font-medium">
                We make getting your new website completely stress-free. From initial call to launch, we guide you every step of the way in Stowmarket & Suffolk.
              </p>
              <img src={studioCraft} alt="Studio Crafting Process" referrerPolicy="no-referrer" className="w-full h-48 object-cover border border-brand-navy/20 shadow-lg mt-4 hidden sm:block" />
            </div>

            <div className="lg:col-span-7 space-y-6">
              {steps.map((step, idx) => (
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

        {/* Screenshot 1 & 5 Style: Dark Split Section "WHO WE HELP // WHAT WE DO" */}
        <section className="mt-24 bg-[#111317] text-white border-2 border-brand-navy shadow-2xl overflow-hidden grid lg:grid-cols-12 relative">
          <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-between space-y-10">
            <div>
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-widest text-amber-400 mb-6 border-b border-white/15 pb-4">
                <span>02 // WHO WE HELP & WHAT IS INCLUDED</span>
                <span className="text-white">BASED IN STOWMARKET</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter leading-[0.92] text-white mb-6">
                WE CRAFT DIGITAL EXPERIENCES PEOPLE SEEK OUT BEFORE THEY KNOW WHY.
              </h2>

              {/* Two Column List (Screenshot 1 Style) */}
              <div className="grid md:grid-cols-2 gap-8 border-t border-white/15 pt-8">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold mb-4">
                    [ WHO WE HELP ]
                  </h4>
                  <ul className="space-y-3 font-mono text-xs uppercase tracking-wider text-slate-300">
                    <li className="flex items-center gap-2">&rarr; Stowmarket Local Businesses</li>
                    <li className="flex items-center gap-2">&rarr; Suffolk Trades & Shops</li>
                    <li className="flex items-center gap-2">&rarr; Hospitality & Restaurants</li>
                    <li className="flex items-center gap-2">&rarr; Independent Startups</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold mb-4">
                    [ WHAT WE DO ]
                  </h4>
                  <ul className="space-y-3 font-mono text-xs uppercase tracking-wider text-slate-300">
                    <li className="flex items-center gap-2"><span className="text-amber-400 font-serif font-bold">I.</span> Custom Responsive Code</li>
                    <li className="flex items-center gap-2"><span className="text-amber-400 font-serif font-bold">II.</span> Search & Google Maps Setup</li>
                    <li className="flex items-center gap-2"><span className="text-amber-400 font-serif font-bold">III.</span> High-Speed Cloud Hosting</li>
                    <li className="flex items-center gap-2"><span className="text-amber-400 font-serif font-bold">IV.</span> Plain English Communication</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-6 flex items-center justify-between border-t border-white/15 font-mono text-xs uppercase tracking-widest text-slate-400">
              <Link to="/contact" className="text-amber-400 hover:underline flex items-center gap-2 font-bold">
                &rarr; BOOK YOUR FREE CONSULTATION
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
                Suffolk Heritage
              </span>
              <h4 className="text-2xl font-extrabold uppercase tracking-tight text-white">
                Woodbridge & Gipping Inspired
              </h4>
            </div>
          </div>
        </section>

        {/* Addons & FAQs */}
        <div className="mt-24 grid lg:grid-cols-2 gap-12 border-t-2 border-brand-navy pt-16">
          <div className="bg-white p-8 border-2 border-brand-navy shadow-lg">
            <h2 className="text-3xl font-extrabold tracking-tighter uppercase mb-8 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-amber-800" />
              Popular Addons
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
                "All package rates listed are BASE STARTING PRICES tailored to your project scope.",
                "Base package prices are 100% negotiable to fit your specific business budget.",
                "Client keeps their existing domain, or we can set one up at cost.",
                "Ultra-fast cloud hosting is included at no extra cost.",
                "Payment structure: 50% upfront deposit, 50% on final delivery.",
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

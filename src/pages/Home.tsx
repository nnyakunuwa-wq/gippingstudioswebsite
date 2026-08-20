import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useAppData } from "../lib/data-service";
import { ArrowDownRight, Sparkles, MapPin, Zap, CheckCircle2, Star, Eye, Move, RefreshCw } from "lucide-react";
import { useState, useRef } from "react";

import suffolkCoast from "../assets/images/suffolk_coastline_1786142132038.jpg";
import suffolkCountryside from "../assets/images/suffolk_countryside_1786142143078.jpg";
import suffolkHeritage from "../assets/images/suffolk_heritage_1786142154539.jpg";
import suffolkWindmill from "../assets/images/suffolk_windmill_1786142265122.jpg";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";

export function Home() {
  const { testimonials, settings } = useAppData();
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);

  const galleryItems = [
    { id: "coast", title: "Southwold Coast", location: "Suffolk Coast", image: suffolkCoast, caption: "Vibrant coastal charm & clean breezes" },
    { id: "mill", title: "Woodbridge Tide Mill", location: "River Deben, Suffolk", image: suffolkWindmill, caption: "Historic engineering meets timeless design" },
    { id: "heritage", title: "Lavenham Village", location: "Mid Suffolk", image: suffolkHeritage, caption: "Architectural character built to endure" },
    { id: "countryside", title: "Stour & Gipping Valley", location: "Suffolk Countryside", image: suffolkCountryside, caption: "Natural beauty inspiring local businesses" },
    { id: "studio", title: "Gipping Digital Studio", location: "UK Studio HQ", image: studioCraft, caption: "Handcrafted web experiences without fluff" },
  ];

  return (
    <div className="relative pt-24 sm:pt-28 md:pt-32 pb-16 px-4 sm:px-6 md:px-12 flex flex-col bg-brand-bg text-brand-navy selection:bg-brand-navy selection:text-white">
      <div className="relative z-10 max-w-[1400px] mx-auto w-full flex-grow">

        {/* Floating Suffolk Badge Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 sm:mb-8 border-b border-brand-navy/15 pb-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 bg-brand-navy text-white px-3 py-1.5 rounded-full font-mono text-[11px] sm:text-xs uppercase font-bold tracking-widest shadow-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Based in Stowmarket, Suffolk, UK</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 font-mono text-xs uppercase font-bold tracking-widest opacity-80"
          >
            <span className="bg-amber-500/20 text-amber-900 px-2.5 sm:px-3 py-1 border border-amber-500/30 flex items-center gap-1.5 text-[10px] sm:text-xs">
              <Move className="w-3.5 h-3.5" /> Interactive Studio
            </span>
            <Sparkles className="w-4 h-4 text-amber-600 animate-spin" style={{ animationDuration: "8s" }} />
          </motion.div>
        </div>
        
        {/* Massive Animated Hero Section with Draggable Photos */}
        <div ref={heroRef} className="relative py-8 sm:py-12 lg:py-24 overflow-visible min-h-[420px] sm:min-h-[550px] md:min-h-[650px] flex flex-col justify-center">
          
          {/* Draggable Sticker 1: Top Left Polaroid */}
          <motion.div 
            key={`hero1-${resetKey}`}
            drag
            dragConstraints={heroRef}
            dragElastic={0.15}
            whileDrag={{ scale: 1.15, zIndex: 50, rotate: 0 }}
            whileHover={{ scale: 1.08, cursor: "grab" }}
            initial={{ opacity: 0, rotate: -18, scale: 0.8 }}
            animate={{ opacity: 1, rotate: -10, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="absolute left-[2%] top-[2%] z-30 hidden lg:block cursor-grab active:cursor-grabbing group select-none"
          >
            <div className="bg-white p-3 pb-8 shadow-2xl rounded-xs w-52 lg:w-64 border-2 border-brand-navy/15 transform transition-shadow group-hover:shadow-3xl relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-brand-navy text-[9px] font-mono font-extrabold uppercase tracking-widest px-2 py-0.5 shadow-xs flex items-center gap-1 border border-brand-navy/30">
                <Move className="w-2.5 h-2.5" /> DRAG ME
              </div>
              <div className="w-full h-40 lg:h-48 bg-brand-navy/10 overflow-hidden relative rounded-xs">
                 <img src={suffolkCoast} alt="Suffolk Coastline" referrerPolicy="no-referrer" className="w-full h-full object-cover pointer-events-none" />
                 <span className="absolute bottom-2 left-2 bg-black/70 text-white font-mono text-[10px] px-2 py-0.5 uppercase tracking-widest backdrop-blur-xs">
                   Southwold Coast
                 </span>
              </div>
              <p className="font-mono text-[11px] font-bold text-center mt-3 uppercase tracking-wider text-brand-navy opacity-80">
                [ 📍 Suffolk Coast ]
              </p>
            </div>
          </motion.div>

          {/* Draggable Sticker 2: Top Right Polaroid */}
          <motion.div 
            key={`hero2-${resetKey}`}
            drag
            dragConstraints={heroRef}
            dragElastic={0.15}
            whileDrag={{ scale: 1.15, zIndex: 50, rotate: 0 }}
            whileHover={{ scale: 1.08, cursor: "grab" }}
            initial={{ opacity: 0, rotate: 18, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 8, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute right-[3%] top-[5%] z-30 hidden lg:block cursor-grab active:cursor-grabbing group select-none"
          >
            <div className="bg-white p-3 pb-8 shadow-2xl rounded-xs w-52 lg:w-64 border-2 border-brand-navy/15 transform transition-shadow group-hover:shadow-3xl relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-brand-navy text-[9px] font-mono font-extrabold uppercase tracking-widest px-2 py-0.5 shadow-xs flex items-center gap-1 border border-brand-navy/30">
                <Move className="w-2.5 h-2.5" /> DRAG ME
              </div>
              <div className="w-full h-40 lg:h-48 bg-brand-navy/10 overflow-hidden relative rounded-xs">
                 <img src={suffolkWindmill} alt="Suffolk Tide Mill" referrerPolicy="no-referrer" className="w-full h-full object-cover pointer-events-none" />
                 <span className="absolute bottom-2 left-2 bg-black/70 text-white font-mono text-[10px] px-2 py-0.5 uppercase tracking-widest backdrop-blur-xs">
                   Woodbridge Mill
                 </span>
              </div>
              <p className="font-mono text-[11px] font-bold text-center mt-3 uppercase tracking-wider text-brand-navy opacity-80">
                [ 🌾 River Deben ]
              </p>
            </div>
          </motion.div>

          {/* Draggable Sticker 3: Bottom Left Polaroid */}
          <motion.div 
            key={`hero3-${resetKey}`}
            drag
            dragConstraints={heroRef}
            dragElastic={0.15}
            whileDrag={{ scale: 1.15, zIndex: 50, rotate: 0 }}
            whileHover={{ scale: 1.08, cursor: "grab" }}
            initial={{ opacity: 0, rotate: -12, scale: 0.8 }}
            animate={{ opacity: 1, rotate: -6, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="absolute left-[6%] bottom-[2%] z-30 hidden xl:block cursor-grab active:cursor-grabbing group select-none"
          >
            <div className="bg-white p-2.5 pb-7 shadow-2xl rounded-xs w-48 lg:w-56 border-2 border-brand-navy/15 transform transition-shadow group-hover:shadow-3xl relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-brand-navy text-[9px] font-mono font-extrabold uppercase tracking-widest px-2 py-0.5 shadow-xs flex items-center gap-1 border border-brand-navy/30">
                <Move className="w-2.5 h-2.5" /> DRAG ME
              </div>
              <div className="w-full h-36 lg:h-44 bg-brand-navy/10 overflow-hidden relative rounded-xs">
                 <img src={studioCraft} alt="Gipping Studio Desk" referrerPolicy="no-referrer" className="w-full h-full object-cover pointer-events-none" />
              </div>
              <p className="font-mono text-[10px] font-bold text-center mt-2.5 uppercase tracking-wider text-brand-navy opacity-80">
                [ 💻 Digital Craft ]
              </p>
            </div>
          </motion.div>

          {/* Draggable Sticker 4: Bottom Right Polaroid */}
          <motion.div 
            key={`hero4-${resetKey}`}
            drag
            dragConstraints={heroRef}
            dragElastic={0.15}
            whileDrag={{ scale: 1.15, zIndex: 50, rotate: 0 }}
            whileHover={{ scale: 1.08, cursor: "grab" }}
            initial={{ opacity: 0, rotate: 15, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 5, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute right-[8%] bottom-[4%] z-30 hidden xl:block cursor-grab active:cursor-grabbing group select-none"
          >
            <div className="bg-white p-2.5 pb-7 shadow-2xl rounded-xs w-48 lg:w-56 border-2 border-brand-navy/15 transform transition-shadow group-hover:shadow-3xl relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-brand-navy text-[9px] font-mono font-extrabold uppercase tracking-widest px-2 py-0.5 shadow-xs flex items-center gap-1 border border-brand-navy/30">
                <Move className="w-2.5 h-2.5" /> DRAG ME
              </div>
              <div className="w-full h-36 lg:h-44 bg-brand-navy/10 overflow-hidden relative rounded-xs">
                 <img src={suffolkHeritage} alt="Lavenham Village" referrerPolicy="no-referrer" className="w-full h-full object-cover pointer-events-none" />
              </div>
              <p className="font-mono text-[10px] font-bold text-center mt-2.5 uppercase tracking-wider text-brand-navy opacity-80">
                [ 🏛️ Heritage Village ]
              </p>
            </div>
          </motion.div>

          {/* Main Typography Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center text-center font-extrabold uppercase tracking-tighter leading-[0.9] text-[12vw] sm:text-[10vw] md:text-[9vw] lg:text-[8vw] xl:text-[130px] text-brand-navy z-10 relative select-none break-words"
          >
            <div className="flex w-full justify-center sm:justify-start sm:pl-[2%]">A RESULTS-LED</div>
            <div className="flex w-full justify-center lg:justify-end lg:pr-[6%] text-amber-800/90">DIGITAL</div>
            <div className="flex w-full justify-center xl:justify-start xl:pl-[8%]">AGENCY FOR</div>
            <div className="flex w-full justify-center">SUFFOLK</div>
          </motion.div>

          {/* Mobile & Tablet Visual Badges Carousel */}
          <div className="lg:hidden mt-6 flex overflow-x-auto pb-3 gap-3 no-scrollbar z-20">
            <div className="flex-shrink-0 bg-white p-2 border border-brand-navy/20 shadow-sm flex items-center gap-2">
              <img src={suffolkCoast} alt="Southwold" className="w-10 h-10 object-cover" />
              <span className="font-mono text-[10px] font-bold uppercase">Southwold Coast</span>
            </div>
            <div className="flex-shrink-0 bg-white p-2 border border-brand-navy/20 shadow-sm flex items-center gap-2">
              <img src={suffolkWindmill} alt="Woodbridge" className="w-10 h-10 object-cover" />
              <span className="font-mono text-[10px] font-bold uppercase">Woodbridge Mill</span>
            </div>
            <div className="flex-shrink-0 bg-white p-2 border border-brand-navy/20 shadow-sm flex items-center gap-2">
              <img src={studioCraft} alt="Stowmarket" className="w-10 h-10 object-cover" />
              <span className="font-mono text-[10px] font-bold uppercase">Stowmarket HQ</span>
            </div>
          </div>

          {/* Subtitle & Floating Call-to-Action */}
          <div className="mt-8 sm:mt-12 lg:mt-16 grid lg:grid-cols-12 gap-6 sm:gap-8 items-center border-t border-brand-navy/20 pt-6 sm:pt-8 relative z-20">
            <div className="lg:col-span-8">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-tight leading-snug">
                {settings?.homeHeroSubtitle || "We design and build fast, modern websites that help your business stand out and win customers. Plain English, honest pricing, and fast turnaround."}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 sm:gap-4">
              <Link 
                to="/services" 
                className="group relative inline-flex items-center justify-center gap-3 bg-brand-navy text-brand-bg px-6 sm:px-8 py-4 sm:py-5 rounded-none font-extrabold uppercase tracking-widest text-xs sm:text-sm hover:bg-black transition-all shadow-xl min-h-[48px] w-full sm:w-auto text-center"
              >
                <span>EXPLORE PACKAGES</span>
                <ArrowDownRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </Link>
              <button 
                onClick={() => setResetKey(prev => prev + 1)} 
                className="font-mono text-[11px] sm:text-xs uppercase font-bold tracking-widest opacity-80 hover:opacity-100 flex items-center justify-center gap-1.5 underline py-1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Photo Positions
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Suffolk Draggable Photo Showcase Board */}
        <section ref={galleryRef} className="mt-20 border-t-2 border-brand-navy pt-16 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-3 text-amber-800">
                <MapPin className="w-4 h-4" />
                <span>Local Heritage & Inspirations</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase leading-none">
                INSPIRED BY SUFFOLK &bull; BUILT FOR GROWTH
              </h2>
            </div>
            <div className="flex flex-col md:items-end gap-2">
              <span className="font-mono text-xs uppercase font-bold tracking-widest bg-amber-500 text-brand-navy px-3 py-1 border border-brand-navy flex items-center gap-1.5 shadow-sm">
                <Move className="w-3.5 h-3.5" /> Interactive Draggable Board
              </span>
              <p className="font-mono text-xs uppercase tracking-widest opacity-70 max-w-xs md:text-right">
                Grab, drag, and move any photo frame below around the screen!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 min-h-[400px]">
            {galleryItems.map((item, index) => (
              <motion.div
                key={`${item.id}-${resetKey}`}
                drag
                dragConstraints={galleryRef}
                dragElastic={0.2}
                whileDrag={{ scale: 1.12, zIndex: 50, rotate: 0 }}
                whileHover={{ scale: 1.05, cursor: "grab" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                onClick={() => setActivePhoto(activePhoto === item.id ? null : item.id)}
                className="group relative bg-white p-3 pb-6 border-2 border-brand-navy shadow-lg rounded-xs cursor-grab active:cursor-grabbing transition-shadow hover:shadow-2xl select-none"
              >
                <div className="absolute top-2 right-2 z-10 bg-black/60 text-white p-1 rounded-full opacity-70 group-hover:opacity-100">
                  <Move className="w-3.5 h-3.5" />
                </div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xs bg-brand-navy/10 mb-3">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover pointer-events-none" 
                  />
                  <div className="absolute inset-0 bg-brand-navy/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                    <span className="bg-white text-brand-navy px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" /> View Caption
                    </span>
                  </div>
                </div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-navy truncate">
                  {item.title}
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-widest opacity-60 truncate">
                  {item.location}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Photo Caption Modal / Spotlight Banner */}
          {activePhoto && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 p-6 bg-brand-navy text-white rounded-none border border-brand-navy flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-ping" />
                <p className="font-mono text-sm uppercase tracking-wider font-bold">
                  {galleryItems.find(g => g.id === activePhoto)?.title} &bull; {galleryItems.find(g => g.id === activePhoto)?.caption}
                </p>
              </div>
              <button 
                onClick={() => setActivePhoto(null)}
                className="font-mono text-xs uppercase tracking-widest underline opacity-80 hover:opacity-100"
              >
                Close Spotlight [X]
              </button>
            </motion.div>
          )}
        </section>

        {/* Giant Typography with Inline Badges - Optimized for Mobile & Tablet */}
        <section className="mt-16 sm:mt-28 py-10 sm:py-16 px-4 sm:px-6 md:px-12 bg-white border-2 border-brand-navy shadow-xl relative overflow-hidden">
          <div className="max-w-6xl mx-auto text-center font-extrabold uppercase tracking-tighter leading-[1.05] text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-brand-navy">
            <span>WE HELP </span>
            <span className="inline-block bg-brand-navy text-white font-mono text-[10px] sm:text-xs md:text-base px-2.5 sm:px-3 py-1 my-1 align-middle mx-1 border border-brand-navy font-bold tracking-widest rounded-xs transform -rotate-1">
              SUFFOLK
            </span>
            <span> LOCAL BUSINESSES, </span>
            <span className="inline-block bg-amber-500 text-brand-navy font-mono text-[10px] sm:text-xs md:text-base px-2.5 sm:px-3 py-1 my-1 align-middle mx-1 border border-brand-navy font-bold tracking-widest rounded-xs transform rotate-1">
              SHOPS & TRADES
            </span>
            <span> & </span>
            <span className="inline-block bg-emerald-400 text-brand-navy font-mono text-[10px] sm:text-xs md:text-base px-2.5 sm:px-3 py-1 my-1 align-middle mx-1 border border-brand-navy font-bold tracking-widest rounded-xs transform -rotate-1">
              STARTUPS
            </span>
            <span> STAND OUT ONLINE</span>
          </div>
          <p className="text-center font-serif italic text-base sm:text-xl md:text-2xl text-amber-900 opacity-80 mt-6 sm:mt-8">
            "And we stay until the work is done."
          </p>
        </section>

        {/* Screenshot 1 & 5 Style: Dark Split Section "WE CREATE DIGITAL EXPERIENCES" */}
        <section className="mt-16 sm:mt-28 bg-[#111317] text-white border-2 border-brand-navy shadow-2xl overflow-hidden grid lg:grid-cols-12 relative">
          
          <div className="lg:col-span-7 p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between space-y-8 sm:space-y-12">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono text-xs font-bold uppercase tracking-widest text-amber-400 mb-6 border-b border-white/15 pb-4 gap-2">
                <span>01 // WHAT WE DO & WHO WE HELP</span>
                <span className="text-white">SUFFOLK STUDIO</span>
              </div>

              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tighter leading-[0.95] text-white mb-6">
                WE CREATE WEBSITES AND DIGITAL EXPERIENCES PEOPLE SEEK OUT BEFORE THEY KNOW WHY.
              </h2>

              <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl mb-8">
                People don't notice a business website just because it exists. They notice it because it gives them a genuine reason to stay. From brand identity to high-speed code, we build digital work that earns trust.
              </p>

              {/* Roman Numerals List (Screenshot 5 Style) */}
              <div className="border-t border-white/15 pt-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs sm:text-sm uppercase tracking-wider">
                  <span className="text-amber-400 font-serif italic font-bold text-base">I</span>
                  <span className="font-bold text-white text-right">Brand Identity & Visual Systems</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs sm:text-sm uppercase tracking-wider">
                  <span className="text-amber-400 font-serif italic font-bold text-base">II</span>
                  <span className="font-bold text-white text-right">High-Speed Custom Web Development</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs sm:text-sm uppercase tracking-wider">
                  <span className="text-amber-400 font-serif italic font-bold text-base">III</span>
                  <span className="font-bold text-white text-right">Mobile & Tablet Optimization</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs sm:text-sm uppercase tracking-wider">
                  <span className="text-amber-400 font-serif italic font-bold text-base">IV</span>
                  <span className="font-bold text-white text-right">Local Search & Google Setup</span>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-white/15 font-mono text-xs uppercase tracking-widest text-slate-400 gap-3">
              <Link to="/services" className="text-amber-400 hover:underline flex items-center gap-2 font-bold min-h-[44px]">
                &rarr; EXPLORE ALL SERVICES
              </Link>
              <span>100% Custom Code</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[400px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-white/15 overflow-hidden group">
            <img 
              src={suffolkCoast} 
              alt="Southwold Coast, Suffolk" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 text-white">
              <span className="bg-amber-500 text-brand-navy font-mono text-[10px] sm:text-xs font-extrabold uppercase px-2.5 sm:px-3 py-1 tracking-widest inline-block mb-2">
                Suffolk Coastline
              </span>
              <h4 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-white">
                Southwold & Gipping Inspiration
              </h4>
            </div>
          </div>

        </section>

        {/* Wide Studio Banner with Suffolk Architecture */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-28 relative w-full min-h-[320px] sm:h-[50vh] md:h-[60vh] bg-brand-navy overflow-hidden flex items-end justify-center pb-8 sm:pb-12 px-4 sm:px-6 rounded-none shadow-2xl border-2 border-brand-navy"
        >
          <div className="absolute inset-0 z-0">
             <img src={suffolkHeritage} alt="Suffolk Heritage Architecture" referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-70 scale-105 hover:scale-100 transition-transform duration-1000" />
             <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/50 to-transparent" />
          </div>

          <div className="relative z-10 text-center max-w-4xl space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 sm:px-4 py-1.5 text-white font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest border border-white/30">
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
              <span>Full-Stack &bull; High Performance &bull; Mobile First</span>
            </div>
            <h2 className="text-white font-extrabold text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-center tracking-tighter uppercase leading-[0.95]">
              CREATING WEBSITES, DIGITAL EXPERIENCES, AND BRAND IDENTITIES FROM CONCEPT DESIGN TO LAUNCH AND BEYOND.
            </h2>
          </div>
        </motion.div>

        {/* Quick About & Client Voices Section */}
        <div className="mt-16 sm:mt-24 grid lg:grid-cols-12 gap-0 border-t-2 border-l-2 border-brand-navy">
          
          {/* Left Column: Who We Are */}
          <div className="lg:col-span-6 border-b-2 border-r-2 border-brand-navy p-6 sm:p-8 md:p-12 lg:p-16 bg-white relative overflow-hidden group">
            <div className="absolute bottom-0 left-0 w-full h-2 bg-brand-navy origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-amber-800 mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{settings?.homeAboutHeading || "Who We Are"}</span>
            </div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-6 sm:mb-8 uppercase leading-[0.92]"
            >
              WE BUILD WEBSITES THAT ACTUALLY WORK.
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl leading-relaxed font-medium mb-8 whitespace-pre-wrap opacity-90"
            >
              {settings?.homeAboutText || "Hi, I'm Ndinashe! I'm a 14-year-old developer based in Stowmarket, Suffolk. I founded Gipping Studios to give local businesses modern, high-speed websites without any complicated tech talk or hidden fees."}
            </motion.p>
            
            <div className="flex items-center gap-4 pt-4 border-t border-brand-navy/15">
              <Link to="/about" className="inline-flex items-center justify-center gap-3 bg-brand-navy text-white px-6 py-3.5 font-mono text-xs font-bold tracking-widest uppercase hover:bg-black transition-colors min-h-[44px] w-full sm:w-auto text-center">
                Read our full story <span className="text-base">&rarr;</span>
              </Link>
            </div>
          </div>
          
          {/* Right Column: Client Voices */}
          <div className="lg:col-span-6 border-b-2 border-r-2 border-brand-navy p-6 sm:p-8 md:p-12 lg:p-16 bg-brand-bg relative flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-2">
                <h3 className="font-mono text-xs font-bold tracking-widest uppercase bg-white px-3 sm:px-4 py-2 border border-brand-navy/20 shadow-sm flex items-center gap-2 w-fit">
                  <Star className="w-4 h-4 text-amber-600 fill-amber-500" />
                  Client Testimonials
                </h3>
                <span className="font-mono text-xs font-bold uppercase opacity-60">Verified Feedback</span>
              </div>

              {testimonials.slice(0, 2).map((testimonial, idx) => (
                 <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 }}
                    key={testimonial.id} 
                    className="border-b border-brand-navy/15 last:border-0 pb-6 sm:pb-8 last:pb-0 mb-6 sm:mb-8 last:mb-0 relative pl-4 sm:pl-6"
                 >
                    <div className="absolute left-0 top-0 text-4xl sm:text-5xl text-brand-navy/20 font-serif leading-none">“</div>
                    <p className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight mb-4 sm:mb-6 relative z-10 leading-snug">
                      "{testimonial.quote}"
                    </p>
                    <div className="font-mono text-xs uppercase tracking-widest bg-white inline-flex flex-wrap items-center px-3 sm:px-4 py-2 border border-brand-navy/20 shadow-xs">
                      <span className="font-extrabold">{testimonial.client}</span> 
                      <span className="opacity-40 px-2">/</span> 
                      <span className="opacity-70">{testimonial.business}</span>
                    </div>
                 </motion.div>
              ))}
            </div>

            <div className="mt-6 sm:mt-8 pt-6 border-t border-brand-navy/15 font-mono text-xs font-bold uppercase tracking-widest flex flex-col sm:flex-row items-start sm:items-center justify-between opacity-80 gap-2">
              <span>⭐️⭐️⭐️⭐️⭐️ 5.0 Rating</span>
              <Link to="/portfolio" className="underline hover:opacity-100 min-h-[44px] flex items-center">See Work Examples &rarr;</Link>
            </div>
          </div>
        </div>

        {/* Big Call to Action Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 border-2 border-brand-navy bg-brand-navy text-white flex flex-col lg:flex-row justify-between items-start lg:items-center p-6 sm:p-8 md:p-12 lg:p-16 relative overflow-hidden group shadow-2xl gap-8"
        >
          <div className="absolute inset-0 bg-amber-800 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-0" />
          
          <div className="flex flex-col gap-2 relative z-10">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs tracking-widest uppercase opacity-90 font-bold">
              <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
              <span>Based in Suffolk, UK</span>
              <span>/</span>
              <span>Open for New Projects</span>
            </div>
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter uppercase leading-[0.95]">
              READY TO ELEVATE YOUR ONLINE PRESENCE?
            </h3>
          </div>

          <Link to="/contact" className="relative z-10 bg-white text-brand-navy px-8 sm:px-10 py-4 sm:py-5 hover:bg-brand-bg transition-colors border-2 border-transparent font-extrabold uppercase tracking-widest text-xs sm:text-sm flex items-center justify-center gap-3 sm:gap-4 group-hover:border-white shadow-xl whitespace-nowrap min-h-[48px] w-full lg:w-auto text-center">
            <span className="w-2.5 h-2.5 bg-brand-navy"></span>
            START A PROJECT
          </Link>
        </motion.div>

      </div>
    </div>
  );
}

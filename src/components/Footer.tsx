import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";
import { useAppData } from "../lib/data-service";
import { GippingLogo } from "./GippingLogo";

export function Footer() {
  const { settings } = useAppData();
  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";
  const contactLocation = settings?.contactLocation || "Stowmarket, Suffolk, UK";

  return (
    <footer className="bg-[#111317] text-white pt-12 sm:pt-16 pb-8 px-4 sm:px-6 md:px-12 mt-auto relative overflow-hidden border-t-2 border-brand-navy selection:bg-amber-500 selection:text-brand-navy">
      
      {/* Top Bar Navigation & Info */}
      <div className="max-w-[1400px] mx-auto border-b border-white/15 pb-6 sm:pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 sm:gap-4 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-slate-400">
        <div className="flex items-center gap-2 text-amber-400 font-bold">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span>STOWMARKET &bull; SUFFOLK &bull; UK</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 text-white font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>GIPPING STUDIOS &bull; Independent Digital Studio for Suffolk</span>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-8 sm:gap-12 py-10 sm:py-16 items-center relative z-10">
        
        {/* Left Column: Big Headline & Quicklinks */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-8 sm:space-y-12">
          
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold block mb-3 sm:mb-4">
              [ GET IN TOUCH ]
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tighter leading-[0.92] max-w-3xl text-white">
              THE BEST CLIENT RELATIONSHIPS START WITH A GOOD CONVERSATION.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 pt-2 sm:pt-4">
            <div>
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-slate-400 block mb-2 font-bold">
                Based in {contactLocation}
              </span>
              <a 
                href={`mailto:${contactEmail}`} 
                className="font-mono text-base sm:text-lg font-bold uppercase tracking-wider text-amber-400 hover:underline flex items-center gap-2 break-all"
              >
                &rarr; {contactEmail}
              </a>
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-slate-400 mt-2">
                Ndinashe Nyakunuwa &bull; Founder & Lead Developer in Stowmarket
              </p>
            </div>

            <div className="flex flex-col gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest">
              <span className="text-slate-400 font-bold mb-1">Quick Links</span>
              <Link to="/" className="text-slate-300 hover:text-white transition-colors py-0.5">Home</Link>
              <Link to="/services" className="text-slate-300 hover:text-white transition-colors py-0.5">Packages &amp; Pricing</Link>
              <Link to="/portfolio" className="text-slate-300 hover:text-white transition-colors py-0.5">Work Showcase</Link>
              <Link to="/about" className="text-slate-300 hover:text-white transition-colors py-0.5">About Ndinashe Nyakunuwa</Link>
              <Link to="/contact" className="text-slate-300 hover:text-white transition-colors py-0.5">Contact Us</Link>
            </div>
          </div>

        </div>

        {/* Right Column: Angled Cut-out Image Banner (Screenshot 3 Style) */}
        <div className="lg:col-span-4 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-xs sm:max-w-sm aspect-[4/3] sm:aspect-[3/4] overflow-hidden shadow-2xl border-2 border-white/20 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500 group">
            <img 
              src={studioCraft} 
              alt="Gipping Studio Desk" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white font-mono text-xs uppercase tracking-widest">
              <span className="bg-amber-500 text-brand-navy font-bold px-2 py-0.5 inline-block mb-1.5 sm:mb-2">Gipping Studio</span>
              <p className="font-extrabold text-xs sm:text-sm text-white">Handcrafted Web Development</p>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright Footer Line */}
      <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-6 sm:pt-8 pb-2 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6 text-center sm:text-left">
        <GippingLogo size={32} showText={true} />
        <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-500">
          &copy; {new Date().getFullYear()} GIPPING STUDIOS. ALL RIGHTS RESERVED.
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-500">
          <Link to="/privacy" className="hover:text-slate-300 transition-colors">PRIVACY POLICY</Link>
          <Link to="/terms" className="hover:text-slate-300 transition-colors">TERMS OF SERVICE</Link>
          <Link to="/admin" className="hover:text-slate-300 transition-colors">ADMIN DASHBOARD</Link>
        </div>
      </div>

    </footer>
  );
}

import { GippingLogo } from "./GippingLogo";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { cn } from "../lib/utils";
import { useAppData } from "../lib/data-service";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { settings } = useAppData();

  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Home", num: "01" },
    { path: "/services", label: "Services", num: "02" },
    { path: "/portfolio", label: "Portfolio", num: "03" },
    { path: "/about", label: "About", num: "04" },
    { path: "/contact", label: "Contact", num: "05" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300 py-3 sm:py-4 px-4 sm:px-6 md:px-12 border-b",
          scrolled || mobileMenuOpen
            ? "bg-[#101b2d]/95 backdrop-blur-md border-white/10 text-white shadow-xl"
            : "bg-[#101b2d]/85 backdrop-blur-xs border-white/10 text-white"
        )}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between w-full">
          
          {/* Logo */}
          <Link
            to="/"
            aria-label="Gipping Studios Home"
            className="flex items-center gap-2 sm:gap-3 group"
          >
            <div className="hidden sm:block">
              <GippingLogo size={54} showText={true} />
            </div>
            <div className="sm:hidden">
              <GippingLogo size={42} showText={true} />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/10 p-1.5 rounded-full border border-white/15 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "px-4 xl:px-5 py-2 rounded-full font-mono text-xs uppercase font-bold tracking-widest transition-all duration-200",
                    isActive
                      ? "bg-amber-500 text-brand-navy shadow-md font-extrabold"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            
            {/* Direct Email Link on Large Screens */}
            <a
              href={`mailto:${contactEmail}`}
              className="hidden xl:flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-white transition-colors border-r border-white/20 pr-4"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{contactEmail}</span>
            </a>

            {/* GET IN TOUCH CTA */}
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-brand-navy font-mono text-xs font-extrabold uppercase tracking-widest px-4 py-2.5 shadow-md transition-all hover:scale-105"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            {/* Mobile / Tablet Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 sm:p-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors flex items-center justify-center min-w-[44px] min-h-[44px]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-amber-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Full Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#111317] text-white pt-24 pb-8 px-4 sm:px-8 flex flex-col justify-between overflow-y-auto lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="max-w-md mx-auto w-full space-y-6">
            
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400 border-b border-white/15 pb-3 flex justify-between items-center">
              <span>NAVIGATION</span>
              <span className="text-slate-400">&bull; STOWMARKET, SUFFOLK</span>
            </div>

            <nav className="flex flex-col space-y-2.5 sm:space-y-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between p-3.5 sm:p-4 border-2 font-extrabold uppercase tracking-tight text-xl sm:text-2xl transition-all min-h-[52px]",
                      isActive
                        ? "bg-amber-500 text-brand-navy border-amber-500 shadow-lg"
                        : "bg-white/5 text-white border-white/15 hover:border-amber-400"
                    )}
                  >
                    <span className="font-mono text-xs opacity-60 font-bold">{link.num} //</span>
                    <span className="text-2xl sm:text-3xl">{link.label}</span>
                    <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 opacity-60" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-white/15 space-y-3">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-amber-500 hover:bg-amber-400 text-brand-navy font-mono text-xs uppercase font-black tracking-widest p-3.5 flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
              >
                <span>START A PROJECT / GET IN TOUCH</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={`mailto:${contactEmail}`}
                className="w-full bg-white/10 border border-white/20 p-3 font-mono text-xs uppercase font-bold tracking-widest text-amber-400 hover:bg-white/20 flex items-center justify-center gap-2 transition-colors min-h-[44px] break-all"
              >
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="truncate">{contactEmail}</span>
              </a>

              <div className="flex flex-col sm:flex-row items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-400 pt-2 gap-1 text-center sm:text-left">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  Stowmarket, Suffolk, UK
                </span>
                <span>Ndinashe Nyakunuwa (Lead Developer)</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

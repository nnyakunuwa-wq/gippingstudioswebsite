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
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
          "fixed top-0 inset-x-0 z-50 transition-all duration-300 py-4 px-5 sm:px-8 md:px-12",
          scrolled || mobileMenuOpen
            ? "bg-[#F5F8FF]/95 backdrop-blur-md border-b border-[#163237]/12 text-[#163237]"
            : "bg-[#F5F8FF]/85 backdrop-blur-xs border-b border-transparent text-[#163237]"
        )}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8 w-full">
          <Link
            to="/"
            aria-label="Gipping Studios Home"
            className="flex items-center shrink-0"
          >
            <div className="hidden sm:block">
              <GippingLogo size={34} showText={true} />
            </div>
            <div className="sm:hidden">
              <GippingLogo size={28} showText={true} />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-xs uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b",
                    isActive
                      ? "text-[#163237] border-[#163237] font-bold"
                      : "text-[#5C7378] border-transparent hover:text-[#163237] hover:border-[#163237]/30 font-medium"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden px-4 py-2 rounded-full bg-[#E4ECF2] hover:bg-[#163237] text-[#163237] hover:text-[#F5F8FF] transition-colors flex items-center gap-2 min-h-[40px] text-xs font-semibold uppercase tracking-widest"
            >
              <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#163237] text-[#F5F8FF] pt-24 pb-10 px-6 sm:px-10 flex flex-col justify-between overflow-y-auto lg:hidden">
          <div className="max-w-lg mx-auto w-full space-y-8">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8C2CA] border-b border-white/15 pb-3 flex justify-between items-center">
              <span>Navigation</span>
              <span>Stowmarket, Suffolk</span>
            </div>

            <nav className="flex flex-col divide-y divide-white/10">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-4 transition-colors",
                      isActive ? "text-[#F5F8FF]" : "text-[#A8C2CA] hover:text-[#F5F8FF]"
                    )}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs opacity-60">{link.num}</span>
                      <span className="font-display text-4xl sm:text-5xl uppercase tracking-tight">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 opacity-70" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 space-y-4">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-[#F5F8FF] hover:bg-[#E4ECF2] text-[#163237] text-xs uppercase font-bold tracking-[0.14em] py-4 px-6 rounded-full flex items-center justify-center gap-2"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={`mailto:${contactEmail}`}
                className="w-full border border-white/25 rounded-full py-3 px-6 text-xs uppercase font-semibold tracking-widest text-[#DCE7EE] hover:bg-white/10 flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{contactEmail}</span>
              </a>

              <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] uppercase tracking-widest text-[#A8C2CA] pt-2 gap-1 text-center">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  Stowmarket, Suffolk, UK
                </span>
                <span>Ndinashe Nyakunuwa</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

import { GippingLogo } from "./GippingLogo";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { cn } from "../lib/utils";
import { useAppData } from "../lib/data-service";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { settings } = useAppData();

  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: "/about", label: "About", num: "01" },
    { path: "/services", label: "Packages", num: "02" },
    { path: "/portfolio", label: "Work", num: "03" },
    { path: "/contact", label: "Contact", num: "04" },
  ];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-[#0D0D0D] text-[#0D0D0D]">
        <div className="max-w-[1440px] mx-auto w-full grid grid-cols-12 items-stretch">
          {/* Zone 1: Left Cell aligned with 58.33% split (col-span-7 on lg) */}
          <div className="col-span-7 lg:border-r lg:border-[#0D0D0D] px-5 sm:px-8 py-3.5 flex items-center justify-between">
            <Link
              to="/"
              aria-label="Gipping Studios Home"
              className="inline-flex items-center shrink-0 whitespace-nowrap"
            >
              <div className="hidden sm:block">
                <GippingLogo size={30} showText={true} variant="dark" />
              </div>
              <div className="sm:hidden">
                <GippingLogo size={24} showText={true} variant="dark" />
              </div>
            </Link>
          </div>

          {/* Zone 2 & 3: Right Cell aligned with 41.67% split (col-span-5 on lg) */}
          <div className="col-span-5 px-5 sm:px-8 py-3.5 flex items-center justify-end lg:justify-between gap-6">
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "text-xs font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2",
                      isActive
                        ? "text-[#2B8AE8] border-[#2B8AE8]"
                        : "text-[#0D0D0D] border-transparent hover:text-[#2B8AE8]"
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
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#0D0D0D] hover:bg-[#2B8AE8] text-white text-xs font-semibold px-4 py-2 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition-colors flex items-center justify-center min-h-[40px] min-w-[40px] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0D0D0D] text-white pt-24 pb-10 px-6 sm:px-10 flex flex-col justify-between overflow-y-auto lg:hidden">
          <div className="max-w-lg mx-auto w-full space-y-8">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#3B9BF5] border-b border-white/15 pb-3 flex justify-between items-center">
              <span>Navigation</span>
              <span>Stowmarket, Suffolk</span>
            </div>

            <nav className="flex flex-col divide-y divide-white/15">
              {[{ path: "/", label: "Home", num: "00" }, ...navLinks].map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-4 transition-colors",
                      isActive ? "text-[#3B9BF5]" : "text-white hover:text-[#3B9BF5]"
                    )}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-white/50">{link.num}</span>
                      <span className="text-2xl font-bold uppercase tracking-tight">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 space-y-4">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-[#3B9BF5] hover:bg-[#2B8AE8] text-white text-xs font-bold uppercase tracking-[0.14em] py-4 px-6 rounded-md flex items-center justify-center gap-2 transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={`mailto:${contactEmail}`}
                className="w-full border border-white/25 rounded-md py-3 px-6 text-xs font-medium text-white/90 hover:bg-white/10 flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{contactEmail}</span>
              </a>

              <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 pt-2 gap-1 text-center">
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

import { GippingLogo } from "./GippingLogo";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { X, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { cn } from "../lib/utils";
import { useAppData } from "../lib/data-service";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { settings } = useAppData();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";
  const isHome = location.pathname === "/";

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { path: "/portfolio", label: "Work" },
    { path: "/services", label: "Packages" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  const solidHeader = !isHome || scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          solidHeader
            ? "bg-[#F5F1EC]/94 backdrop-blur-md border-b border-[#1B1F23]/12 py-3 shadow-xs"
            : "bg-gradient-to-b from-[#F5F1EC]/65 to-transparent py-4"
        )}
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          <Link
            to="/"
            aria-label="Gipping Studios Home"
            className="inline-flex items-center shrink-0 whitespace-nowrap"
          >
            <div className="hidden sm:block">
              <GippingLogo size={18} showText={true} variant="dark" />
            </div>
            <div className="sm:hidden">
              <GippingLogo size={15} showText={true} variant="dark" />
            </div>
          </Link>

          <div className="flex items-center gap-5 lg:gap-7 shrink-0">
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "text-sm font-medium tracking-[-0.01em] transition-colors whitespace-nowrap shrink-0 relative py-1",
                      isActive
                        ? "text-[#C85A32]"
                        : "text-[#1B1F23]/90 hover:text-[#C85A32]"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C85A32]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-1.5 bg-[#C85A32] hover:bg-[#14191F] text-white text-xs font-semibold uppercase tracking-[0.08em] px-4 py-2.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="w-10 h-10 bg-[#F5F1EC]/92 hover:bg-[#F5F1EC] border border-[#1B1F23]/18 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 text-[#1B1F23]" />
              ) : (
                <>
                  <span className="w-4 h-[1.5px] bg-[#1B1F23] block" />
                  <span className="w-4 h-[1.5px] bg-[#1B1F23] block" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dawn Gradient Scroll Progress Line */}
        <motion.div
          style={{
            scaleX,
            background: "linear-gradient(90deg, #586F61 0%, #4F6480 35%, #C9727B 68%, #C85A32 100%)",
          }}
          className="absolute bottom-0 inset-x-0 h-[2px] origin-left pointer-events-none"
        />
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#14191F] text-[#F5F1EC] pt-24 pb-10 px-6 sm:px-10 flex flex-col justify-between overflow-y-auto md:hidden"
          >
            <div className="w-full space-y-10">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#E08E6D] border-b border-[#F5F1EC]/15 pb-3 flex justify-between items-center">
                <span>Menu</span>
                <span>Stowmarket, Suffolk</span>
              </div>

              <nav className="flex flex-col space-y-2">
                {[
                  { path: "/", label: "Home", color: "text-[#E2A56B]" },
                  { path: "/portfolio", label: "Work", color: "text-[#E08E6D]" },
                  { path: "/services", label: "Packages", color: "text-[#DF9AA1]" },
                  { path: "/about", label: "About", color: "text-[#9FB2C9]" },
                  { path: "/contact", label: "Contact", color: "text-[#A7BBA9]" },
                ].map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-2 font-[Archivo] text-4xl font-semibold uppercase tracking-[-0.03em] transition-colors",
                        isActive ? "text-[#F5F1EC]" : `${link.color} hover:text-[#F5F1EC]`
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-6 h-6 opacity-75" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-4 pt-8 border-t border-[#F5F1EC]/15">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-[#C85A32] hover:bg-[#A94825] text-white text-sm font-medium py-4 px-6 flex items-center justify-center gap-2 transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={`mailto:${contactEmail}`}
                className="w-full border border-[#F5F1EC]/20 py-3 px-6 text-xs font-medium text-[#F5F1EC]/85 hover:bg-white/5 flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{contactEmail}</span>
              </a>

              <div className="flex items-center justify-between text-xs text-[#F5F1EC]/55 pt-1">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  Stowmarket, Suffolk
                </span>
                <span>Ndinashe Nyakunuwa</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

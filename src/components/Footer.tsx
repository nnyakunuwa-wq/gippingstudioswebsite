import { Link } from "react-router-dom";
import { useAppData } from "../lib/data-service";

export function Footer() {
  const { settings } = useAppData();
  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";
  const contactLocation = settings?.contactLocation || "Stowmarket, Suffolk, UK";

  const giantLinks = [
    { to: "/contact", label: "CONTACT", color: "text-[#E08E6D]" },
    { to: "/portfolio", label: "WORK", color: "text-[#DF9AA1]" },
    { to: "/services", label: "PACKAGES", color: "text-[#9FB2C9]" },
    { to: "/about", label: "ABOUT", color: "text-[#A7BBA9]" },
  ];

  return (
    <footer className="relative bg-[#14191F] text-[#F5F1EC] mt-auto overflow-hidden selection:bg-[#C85A32] selection:text-white">
      {/* Subtle Suffolk Dawn Atmospheric Top Edge */}
      <div
        className="h-1.5 w-full"
        style={{
          background:
            "linear-gradient(90deg, #586F61 0%, #4F6480 28%, #C9727B 58%, #C85A32 82%, #E2A56B 100%)",
        }}
      />

      {/* Soft ambient dawn glow in corner */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 w-[540px] h-[540px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #C85A32 0%, #C9727B 45%, transparent 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #4F6480 0%, #586F61 50%, transparent 75%)",
        }}
      />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-8">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <nav className="lg:col-span-8 flex flex-col items-start space-y-1 sm:space-y-0">
            {giantLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`font-[Archivo] font-normal uppercase tracking-[-0.03em] leading-[0.94] text-[clamp(2.75rem,7.2vw,6.25rem)] ${item.color} hover:text-[#F5F1EC] hover:translate-x-2 transition-all duration-200 w-fit`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Compact Suffolk Palette Swatch Legend */}
          <div className="lg:col-span-4 space-y-3 lg:text-right lg:pb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F1EC]/50 block">
              Inspired by Suffolk
            </span>
            <div className="flex lg:justify-end items-center gap-2">
              <span title="River Mist" className="w-6 h-6 bg-[#F5F1EC] border border-white/15" />
              <span title="Cottage Sage" className="w-6 h-6 bg-[#586F61] border border-white/15" />
              <span title="Estuary Slate" className="w-6 h-6 bg-[#4F6480] border border-white/15" />
              <span title="Suffolk Pink" className="w-6 h-6 bg-[#C9727B] border border-white/15" />
              <span title="Coastal Terracotta" className="w-6 h-6 bg-[#C85A32] border border-white/15" />
              <span title="Sunrise Amber" className="w-6 h-6 bg-[#E2A56B] border border-white/15" />
            </div>
            <p className="text-xs text-[#F5F1EC]/60 leading-relaxed max-w-xs lg:ml-auto">
              Web design, custom builds, and booking apps crafted in Stowmarket for businesses across Suffolk.
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 mb-10 sm:mb-14 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
          <a
            href={`mailto:${contactEmail}`}
            className="text-[#F5F1EC]/92 hover:text-[#E2A56B] underline underline-offset-4 decoration-[#F5F1EC]/30 hover:decoration-[#E2A56B] transition-colors break-all"
          >
            {contactEmail}
          </a>
          <span className="text-[#F5F1EC]/55">Reply within 24 hours</span>
        </div>

        <div className="border-t border-[#F5F1EC]/12 pt-4 sm:pt-6 pb-4 sm:pb-6 select-none overflow-hidden">
          <Link
            to="/"
            aria-label="Gipping Studios Home"
            className="block font-[Archivo] font-bold uppercase tracking-[-0.055em] leading-[0.8] text-[clamp(4.2rem,21vw,22rem)] text-transparent bg-clip-text transition-opacity hover:opacity-90 text-center sm:text-left"
            style={{
              backgroundImage:
                "linear-gradient(95deg, #E2A56B 0%, #E08E6D 32%, #DF9AA1 68%, #9FB2C9 100%)",
            }}
          >
            GIPPING
          </Link>
        </div>

        <div className="pt-4 border-t border-[#F5F1EC]/12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[11px] sm:text-xs text-[#F5F1EC]/55">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>&copy; {new Date().getFullYear()} Gipping Studios</span>
            <span>&middot;</span>
            <span>{contactLocation}</span>
            <span>&middot;</span>
            <span>Ndinashe Nyakunuwa</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link to="/services" className="hover:text-[#F5F1EC] transition-colors">
              Packages
            </Link>
            <Link to="/privacy" className="hover:text-[#F5F1EC] transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[#F5F1EC] transition-colors">
              Terms
            </Link>
            <Link to="/admin" className="hover:text-[#F5F1EC] transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

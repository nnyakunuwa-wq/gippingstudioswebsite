import { Link } from "react-router-dom";
import { useAppData } from "../lib/data-service";
import { GippingLogo } from "./GippingLogo";

export function Footer() {
  const { settings } = useAppData();
  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";
  const contactLocation = settings?.contactLocation || "Stowmarket, Suffolk, UK";

  return (
    <footer className="bg-[#F5F8FF] text-[#163237] pt-16 sm:pt-24 pb-10 px-5 sm:px-8 md:px-12 mt-auto border-t border-[#163237]/12 selection:bg-[#163237] selection:text-[#F5F8FF]">
      <div className="max-w-[1440px] mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Headline & Action Buttons */}
          <div className="lg:col-span-7 space-y-8">
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378]">
              Let&apos;s Collaborate
            </span>

            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl xl:text-[82px] uppercase leading-[0.94] tracking-[-0.01em] text-[#163237] max-w-3xl">
              WE{" "}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="inline-block w-[0.78em] h-[0.78em] -mt-2 mx-0.5 fill-[#163237]"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>{" "}
              WORKING WITH LOCAL BUSINESSES ACROSS SUFFOLK
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#E4ECF2] hover:bg-[#D4E1EA] text-[#163237] text-xs font-semibold uppercase tracking-[0.12em] px-7 py-3.5 transition-colors"
              >
                Let&apos;s Work Together
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-xs font-semibold uppercase tracking-[0.12em] px-7 py-3.5 transition-colors"
              >
                View Packages
              </Link>
            </div>
          </div>

          {/* Right Columns: Studio Locations & Direct Contact */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-10 pt-1">
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378]">
                Stowmarket
              </h3>
              <div className="text-sm sm:text-base leading-relaxed text-[#163237] font-medium space-y-3">
                <p>
                  {contactLocation}
                  <br />
                  Ipswich, Bury St Edmunds
                  <br />
                  &amp; Mid Suffolk
                </p>
                <p className="text-[#5C7378] text-sm">Mon to Sat, 9am to 6pm</p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="block font-semibold text-[#163237] hover:text-[#2A5C64] underline underline-offset-4 break-all"
                >
                  {contactEmail}
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378]">
                Studio
              </h3>
              <div className="text-sm sm:text-base leading-relaxed text-[#163237] font-medium space-y-3">
                <p>
                  Ndinashe Nyakunuwa
                  <br />
                  Founder &amp; Lead Developer
                  <br />
                  Independent Web Studio
                </p>
                <div className="flex flex-col gap-1.5 pt-1 text-xs uppercase tracking-[0.12em] font-semibold text-[#5C7378]">
                  <Link to="/portfolio" className="hover:text-[#163237] transition-colors">
                    Recent Work
                  </Link>
                  <Link to="/services" className="hover:text-[#163237] transition-colors">
                    Packages &amp; Pricing
                  </Link>
                  <Link to="/about" className="hover:text-[#163237] transition-colors">
                    Our Story
                  </Link>
                  <Link to="/contact" className="hover:text-[#163237] transition-colors">
                    Start a Project
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Directory & Copyright Row */}
        <div className="mt-16 pt-8 border-t border-[#163237]/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C7378]">
            <Link to="/" className="hover:text-[#163237] transition-colors">
              Home
            </Link>
            <Link to="/services" className="hover:text-[#163237] transition-colors">
              Services
            </Link>
            <Link to="/portfolio" className="hover:text-[#163237] transition-colors">
              Portfolio
            </Link>
            <Link to="/about" className="hover:text-[#163237] transition-colors">
              About
            </Link>
            <Link to="/privacy" className="hover:text-[#163237] transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[#163237] transition-colors">
              Terms
            </Link>
            <Link to="/admin" className="hover:text-[#163237] transition-colors">
              Admin
            </Link>
          </div>

          <div className="flex items-center gap-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C7378]">
              &copy; Gipping Studios {new Date().getFullYear()}
            </span>
            <GippingLogo size={28} showText={true} />
          </div>
        </div>
      </div>
    </footer>
  );
}

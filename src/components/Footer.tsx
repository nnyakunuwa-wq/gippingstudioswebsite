import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useAppData } from "../lib/data-service";
import { GippingLogo } from "./GippingLogo";

export function Footer() {
  const { settings } = useAppData();
  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";
  const contactLocation = settings?.contactLocation || "Stowmarket, Suffolk, UK";

  return (
    <footer className="bg-[#0D0D0D] text-white pt-16 sm:pt-20 pb-10 px-5 sm:px-8 mt-auto border-t border-[#0D0D0D] selection:bg-[#3B9BF5] selection:text-white">
      <div className="max-w-[1440px] mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-14 border-b border-white/15">
          {/* Left CTA Block */}
          <div className="lg:col-span-7 space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B9BF5] block">
              Start a Conversation
            </span>
            <h2 className="font-[Syne] text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] leading-[1.02] text-white max-w-2xl">
              Ready for a website that wins real local customers?
            </h2>
            <p className="text-base text-white/75 max-w-xl leading-relaxed">
              Send over a quick note about your business and what you need. Clear starting prices, direct support, and zero jargon.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#3B9BF5] hover:bg-[#2B8AE8] text-[#0D0D0D] text-xs font-bold uppercase tracking-[0.12em] px-7 py-3.5 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white text-xs font-bold uppercase tracking-[0.12em] px-7 py-3.5 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Packages</span>
              </Link>
            </div>
          </div>

          {/* Right Columns */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                Studio Details
              </h3>
              <div className="space-y-3 text-sm text-white/85">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#3B9BF5] mt-0.5 shrink-0" />
                  <span>
                    {contactLocation}
                    <br />
                    Serving Ipswich, Bury St Edmunds &amp; Suffolk
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#3B9BF5] mt-0.5 shrink-0" />
                  <a
                    href={`mailto:${contactEmail}`}
                    className="hover:text-[#3B9BF5] underline underline-offset-4 break-all"
                  >
                    {contactEmail}
                  </a>
                </div>
                <p className="text-xs text-white/55 pt-1">
                  Ndinashe Nyakunuwa &middot; Founder &amp; Lead Developer
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                Navigation
              </h3>
              <div className="flex flex-col gap-2.5 text-sm text-white/85">
                <Link to="/" className="hover:text-[#3B9BF5] transition-colors w-fit">
                  Home
                </Link>
                <Link to="/services" className="hover:text-[#3B9BF5] transition-colors w-fit">
                  Packages &amp; Pricing
                </Link>
                <Link to="/portfolio" className="hover:text-[#3B9BF5] transition-colors w-fit">
                  Recent Work
                </Link>
                <Link to="/about" className="hover:text-[#3B9BF5] transition-colors w-fit">
                  About Us
                </Link>
                <Link to="/contact" className="hover:text-[#3B9BF5] transition-colors w-fit">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <GippingLogo size={26} showText={true} variant="light" />
            <span className="text-xs text-white/55">
              &copy; {new Date().getFullYear()} Gipping Studios. All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-white/55">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/admin" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

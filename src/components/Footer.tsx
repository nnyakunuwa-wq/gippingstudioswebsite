import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useAppData } from "../lib/data-service";
import { GippingLogo } from "./GippingLogo";

export function Footer() {
  const { settings } = useAppData();
  const contactEmail = settings?.contactEmail || "gippingstudios@outlook.com";
  const contactLocation = settings?.contactLocation || "Stowmarket, Suffolk, UK";

  return (
    <footer className="bg-[#163237] text-[#F5F8FF] pt-16 sm:pt-24 pb-10 px-5 sm:px-8 md:px-12 mt-auto selection:bg-[#E4ECF2] selection:text-[#163237]">
      <div className="max-w-[1360px] mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-14 border-b border-white/12">
          {/* Left CTA Block */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8C2CA] block">
              Start a Conversation
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-[#F5F8FF] max-w-2xl">
              Ready for a website that brings in{" "}
              <span className="font-serif italic font-normal text-[#A8C2CA]">
                real local customers?
              </span>
            </h2>
            <p className="text-base text-[#DCE7EE]/80 max-w-xl leading-relaxed">
              Send over a quick note about your business and what you need. Clear starting prices, direct support, and zero jargon.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F8FF] hover:bg-[#E4ECF2] text-[#163237] text-sm font-semibold px-7 py-3.5 transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/18 text-[#F5F8FF] text-sm font-semibold px-7 py-3.5 transition-colors"
              >
                <span>View Packages</span>
              </Link>
            </div>
          </div>

          {/* Right Columns */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8C2CA]">
                Studio Details
              </h3>
              <div className="space-y-3 text-sm text-[#DCE7EE]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#A8C2CA] mt-0.5 shrink-0" />
                  <span>
                    {contactLocation}
                    <br />
                    Serving Ipswich, Bury St Edmunds &amp; Suffolk
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#A8C2CA] mt-0.5 shrink-0" />
                  <a
                    href={`mailto:${contactEmail}`}
                    className="hover:text-white underline underline-offset-4 break-all"
                  >
                    {contactEmail}
                  </a>
                </div>
                <p className="text-xs text-[#A8C2CA] pt-1">
                  Ndinashe Nyakunuwa &middot; Founder &amp; Lead Developer
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8C2CA]">
                Navigation
              </h3>
              <div className="flex flex-col gap-2.5 text-sm text-[#DCE7EE]">
                <Link to="/" className="hover:text-white transition-colors w-fit">
                  Home
                </Link>
                <Link to="/services" className="hover:text-white transition-colors w-fit">
                  Packages &amp; Pricing
                </Link>
                <Link to="/portfolio" className="hover:text-white transition-colors w-fit">
                  Recent Work
                </Link>
                <Link to="/about" className="hover:text-white transition-colors w-fit">
                  About Us
                </Link>
                <Link to="/contact" className="hover:text-white transition-colors w-fit">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <GippingLogo size={28} showText={true} variant="light" />
            <span className="text-xs text-[#A8C2CA]">
              &copy; {new Date().getFullYear()} Gipping Studios. All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#A8C2CA]">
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

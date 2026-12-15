import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useAppData } from "../lib/data-service";
import {
  ArrowUpRight,
  Check,
  Laptop,
  CalendarCheck2,
  Gauge,
  MapPin,
} from "lucide-react";

import suffolkCoast from "../assets/images/suffolk_coastline_1786142132038.jpg";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";

export function Home() {
  const { testimonials, packages, portfolio, settings } = useAppData();

  const capabilities = [
    {
      icon: Laptop,
      title: "Custom Business Websites",
      desc: "Clean, tailored sites built from scratch for local trades, shops, cafes, and independent service businesses.",
    },
    {
      icon: CalendarCheck2,
      title: "Dedicated Booking Apps",
      desc: "Let customers book online anytime with a dedicated booking PWA, owner dashboard, and instant push notifications.",
    },
    {
      icon: Gauge,
      title: "Fast Speeds & Local SEO",
      desc: "Designed for phones first, tuned for quick loading, and structured so local customers across Suffolk can find you.",
    },
  ];

  const processSteps = [
    {
      num: "01",
      title: "Quick Chat & Plan",
      desc: "Tell me what your business does and what you want the site to achieve. No jargon, just a simple plan.",
    },
    {
      num: "02",
      title: "Custom Design",
      desc: "I shape a clean, trustworthy layout around your brand colours, photos, services, and contact details.",
    },
    {
      num: "03",
      title: "Hand-Coded Build",
      desc: "Your pages, contact forms, and booking features are built cleanly and tested properly on iPhones, Androids, and laptops.",
    },
    {
      num: "04",
      title: "Launch & Handover",
      desc: "I connect your domain, set up fast cloud hosting, and hand over full ownership so you are never locked in.",
    },
  ];

  const featuredProject = portfolio[0];
  const featuredTestimonial = testimonials[0];

  return (
    <div className="bg-[#F5F8FF] text-[#163237] selection:bg-[#163237] selection:text-[#F5F8FF]">
      {/* SECTION 1: Editorial Split Hero */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12">
        <div className="max-w-[1360px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2A5C64]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Stowmarket &amp; Suffolk Web Studio</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[66px] font-bold tracking-[-0.03em] leading-[1.04] text-[#163237]">
              Websites and booking apps built for businesses{" "}
              <span className="font-serif italic font-normal text-[#2A5C64]">
                that want to grow.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#5C7378] max-w-xl leading-relaxed">
              {settings?.homeHeroSubtitle ||
                "Gipping Studios designs and hand-codes fast, mobile-first websites with transparent starting prices from £149, plain English communication, and direct support."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-sm font-semibold px-7 py-3.5 transition-colors"
              >
                <span>Explore Packages</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[#E4ECF2] hover:bg-[#D4E1EA] text-[#163237] text-sm font-semibold px-7 py-3.5 transition-colors"
              >
                <span>See Recent Work</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-[#163237]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#5C7378]">
              <span>Starting from £149</span>
              <span>&middot;</span>
              <span>1 to 2 week turnaround</span>
              <span>&middot;</span>
              <span>100% client owned</span>
            </div>
          </motion.div>

          {/* Right Visual Showcase Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#E4ECF2] border border-[#163237]/10 shadow-sm">
              <img
                src={studioCraft}
                alt="Gipping Studios clean web design workspace"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-5 overflow-hidden rounded-2xl aspect-[4/3] bg-[#E4ECF2] border border-[#163237]/10">
                <img
                  src={suffolkCoast}
                  alt="Suffolk coast landscape"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-7 rounded-2xl bg-[#163237] text-[#F5F8FF] p-5 flex flex-col justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8C2CA]">
                  Direct Developer Support
                </span>
                <div>
                  <p className="text-sm font-semibold leading-snug">
                    Work directly with Ndinashe from first chat to launch day.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#A8C2CA] hover:text-white mt-2 transition-colors"
                  >
                    <span>Book a chat</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: What We Build */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 md:px-12 border-t border-[#163237]/10">
        <div className="max-w-[1360px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2A5C64] block">
                What We Build
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#163237]">
                Everything you need to look credible online and turn visitors into enquiries.
              </h2>
            </div>
            <Link
              to="/about"
              className="text-sm font-semibold text-[#163237] hover:text-[#2A5C64] inline-flex items-center gap-1.5 shrink-0"
            >
              <span>About Gipping Studios</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {capabilities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-white rounded-2xl p-7 border border-[#163237]/10 space-y-4 hover:border-[#163237]/25 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E4ECF2] text-[#163237] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-[#163237]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C7378]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: How Every Project Works */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 md:px-12 border-t border-[#163237]/10 bg-white">
        <div className="max-w-[1360px] mx-auto space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2A5C64] block">
              Our Process
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#163237]">
              Good websites don&apos;t just happen.{" "}
              <span className="font-serif italic font-normal text-[#2A5C64]">
                Here is how we build yours.
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="space-y-3 border-t border-[#163237]/15 pt-6"
              >
                <span className="font-mono text-xs font-semibold text-[#2A5C64] block">
                  {step.num}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-[#163237]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5C7378]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Packages Showcase */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#163237] text-[#F5F8FF]">
        <div className="max-w-[1360px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/12">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8C2CA] block">
                Starting Prices
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#F5F8FF]">
                Clear, honest packages.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F8FF] hover:bg-[#E4ECF2] text-[#163237] text-sm font-semibold px-6 py-3 transition-colors w-fit shrink-0"
            >
              <span>View Full Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {packages.map((pkg, idx) => {
              const isPopular = idx === 1 || pkg.name.toLowerCase().includes("business");
              return (
                <div
                  key={pkg.name}
                  className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${
                    isPopular
                      ? "bg-[#F5F8FF] text-[#163237]"
                      : "bg-[#1C3D43] text-[#F5F8FF] border border-white/10"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                      <span className={isPopular ? "text-[#2A5C64]" : "text-[#A8C2CA]"}>
                        0{idx + 1}
                      </span>
                      {isPopular && (
                        <span className="text-[11px] font-semibold tracking-wider text-[#2A5C64]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">{pkg.name}</h3>
                      <p className="text-4xl font-bold tracking-[-0.03em] mt-1">
                        {pkg.price}
                      </p>
                    </div>

                    <p
                      className={`text-sm leading-relaxed ${
                        isPopular ? "text-[#5C7378]" : "text-[#DCE7EE]/85"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-current/12">
                      {pkg.features?.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 opacity-75" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                    className={`mt-8 inline-flex items-center justify-center rounded-full py-3 px-6 text-sm font-semibold transition-colors ${
                      isPopular
                        ? "bg-[#163237] text-[#F5F8FF] hover:bg-[#2A5C64]"
                        : "bg-[#F5F8FF] text-[#163237] hover:bg-[#E4ECF2]"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Selected Work & Client Note */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 md:px-12">
        <div className="max-w-[1360px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2A5C64] block">
              Recent Project
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#163237]">
              {featuredProject ? featuredProject.title : "Fox Yard Studio"}
            </h2>
            <p className="text-base text-[#5C7378] leading-relaxed max-w-xl">
              {featuredProject
                ? featuredProject.description
                : "A clean website rebuild for an art studio and gallery, putting artwork and exhibitions front and centre."}
            </p>
            {featuredProject?.tags && (
              <div className="text-xs font-medium text-[#2A5C64] tracking-wide">
                {featuredProject.tags.join(" · ")}
              </div>
            )}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-sm font-semibold px-7 py-3.5 transition-colors"
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl p-8 sm:p-10 border border-[#163237]/10 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2A5C64] block">
              Why Local Businesses Choose Us
            </span>
            <p className="text-lg sm:text-xl font-medium leading-relaxed text-[#163237]">
              {settings?.homeAboutText ||
                "Founded in Stowmarket by Ndinashe Nyakunuwa, Gipping Studios gives local businesses modern, high-speed websites and booking tools without bloated agency fees or confusing jargon."}
            </p>
            {featuredTestimonial && (
              <div className="pt-5 border-t border-[#163237]/10 text-sm text-[#5C7378]">
                &ldquo;{featuredTestimonial.quote}&rdquo;
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

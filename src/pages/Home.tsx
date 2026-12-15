import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useAppData } from "../lib/data-service";
import { ArrowUpRight, Check, ThumbsUp } from "lucide-react";
import { useState, useEffect } from "react";

import suffolkCoast from "../assets/images/suffolk_coastline_1786142132038.jpg";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";

function useStowmarketClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const day = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
  })
    .format(now)
    .toUpperCase();

  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  })
    .format(now)
    .toUpperCase();

  return `${day} ${time}`;
}

export function Home() {
  const { testimonials, packages, portfolio, settings } = useAppData();
  const ukTime = useStowmarketClock();

  const processSteps = [
    {
      num: "01",
      title: "PLAN",
      desc: "We get to know your business, your customers, and what makes people pick up the phone, planning a simple site built for results.",
    },
    {
      num: "02",
      title: "DESIGN",
      desc: "We shape clean, custom layouts that feel trustworthy from the first glance and look sharp on every phone, tablet, and laptop.",
    },
    {
      num: "03",
      title: "BUILD",
      desc: "We hand-code fast pages, clear enquiry forms, and dedicated booking tools without heavy templates or cluttered plugins.",
    },
    {
      num: "04",
      title: "GROW",
      desc: "We set up your domain, fast cloud hosting, and local search basics so people in Suffolk can actually find and book with you.",
    },
  ];

  const heroSubtitle =
    settings?.homeHeroSubtitle ||
    "We design and build fast, honest websites and booking apps for local businesses across Suffolk.";

  const aboutText =
    settings?.homeAboutText ||
    "Gipping Studios is an independent web design studio based in Stowmarket, serving small businesses across Ipswich, Bury St Edmunds, and Suffolk. Founded by Ndinashe Nyakunuwa, we design custom websites, clear service pages, and dedicated booking apps without tech jargon or surprise costs.";

  const featuredTestimonial = testimonials[0];
  const featuredProject = portfolio[0];

  return (
    <div className="bg-[#F5F8FF] text-[#163237] selection:bg-[#163237] selection:text-[#F5F8FF]">
      {/* SECTION 1: Editorial Above-the-Fold Hero */}
      <section className="min-h-[100svh] pt-24 sm:pt-28 pb-4 sm:pb-6 px-5 sm:px-8 md:px-12 flex flex-col justify-between max-w-[1440px] mx-auto w-full">
        {/* Centered Statement in Open Airy Space */}
        <div className="flex-1 flex flex-col items-center justify-center py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-3xl mx-auto text-center space-y-5"
          >
            <h1 className="font-sans font-extrabold uppercase tracking-[-0.02em] leading-[1.28] text-lg sm:text-2xl md:text-[26px] text-[#163237]">
              WE{" "}
              <Link
                to="/services"
                className="underline decoration-2 underline-offset-4 hover:text-[#2A5C64] transition-colors"
              >
                BUILD WEBSITES
              </Link>{" "}
              AND{" "}
              <Link
                to="/services"
                className="underline decoration-2 underline-offset-4 hover:text-[#2A5C64] transition-colors"
              >
                BOOKING APPS,
              </Link>{" "}
              HELPING LOCAL BUSINESSES LOOK SHARP AND WIN WORK
            </h1>

            <p className="text-sm sm:text-base text-[#5C7378] max-w-xl mx-auto font-medium leading-relaxed">
              {heroSubtitle}
            </p>
          </motion.div>
        </div>

        {/* Metadata Strip + Full-Width Display Wordmark */}
        <div className="w-full space-y-2 sm:space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-2 sm:gap-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#163237] pb-1">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <span className="font-mono tabular-nums">{ukTime}</span>
              <span className="text-[#5C7378]">STOWMARKET, SUFFOLK</span>
            </div>

            <div className="sm:text-center text-[#163237]">
              WEB DESIGN &amp; DEVELOPMENT
            </div>

            <div className="flex items-center sm:justify-end gap-5 text-[#163237]">
              <Link to="/services" className="hover:text-[#2A5C64] transition-colors">
                PACKAGES
              </Link>
              <Link to="/portfolio" className="hover:text-[#2A5C64] transition-colors">
                PORTFOLIO
              </Link>
              <Link to="/contact" className="hover:text-[#2A5C64] transition-colors">
                CONTACT
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full overflow-hidden"
          >
            <div
              aria-label="Gipping Studios"
              className="font-display uppercase text-[#163237] leading-[0.84] tracking-[-0.015em] whitespace-nowrap select-none text-[clamp(2.8rem,12.8vw,11.8rem)]"
            >
              GIPPING STUDIOS
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Who We Are */}
      <section className="py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-t border-[#163237]/10">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 pt-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378]">
              {settings?.homeAboutHeading || "Who We Are"}
            </span>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl sm:text-3xl md:text-[38px] font-normal leading-[1.35] tracking-[-0.02em] text-[#163237]"
            >
              {aboutText}
            </motion.p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-xs font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors"
              >
                Our Services
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-full bg-[#E4ECF2] hover:bg-[#D4E1EA] text-[#163237] text-xs font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors"
              >
                Meet Ndinashe
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Condensed Marquee Ticker */}
      <section aria-label="Studio Highlights" className="py-6 sm:py-10 overflow-hidden select-none">
        <div className="animate-editorial-marquee items-center">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="inline-flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10">
              <span className="font-display text-6xl sm:text-8xl md:text-[112px] uppercase leading-none text-[#163237] tracking-[-0.01em]">
                LOCAL CRAFT
              </span>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[#163237] text-[#F5F8FF] shrink-0"
              >
                <ThumbsUp className="w-6 h-6 sm:w-9 sm:h-9 stroke-[1.75]" />
              </span>
              <span className="font-display text-6xl sm:text-8xl md:text-[112px] uppercase leading-none text-[#163237] tracking-[-0.01em]">
                HONEST WORK
              </span>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[#2A5C64] text-[#F5F8FF] shrink-0"
              >
                <ArrowUpRight className="w-6 h-6 sm:w-9 sm:h-9 stroke-[1.75]" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Work & Client Note */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 md:px-12">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378] block">
              Recent Project Spotlight
            </span>
            <h2 className="font-display text-4xl sm:text-6xl uppercase leading-[0.95] text-[#163237]">
              {featuredProject ? featuredProject.title : "FOX YARD STUDIO"}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#5C7378] max-w-xl">
              {featuredProject
                ? featuredProject.description
                : "A clean rebuild for a Suffolk art studio and gallery, putting upcoming exhibitions and artwork front and centre."}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-xs font-semibold uppercase tracking-[0.12em] px-7 py-3.5 transition-colors"
              >
                <span>See Portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              {featuredTestimonial && (
                <div className="text-xs text-[#5C7378] font-medium max-w-sm">
                  &ldquo;{featuredTestimonial.quote}&rdquo;
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
            <div className="overflow-hidden rounded-xl bg-[#E4ECF2] aspect-[4/5]">
              <img
                src={studioCraft}
                alt="Clean workspace where Gipping Studios builds websites"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="overflow-hidden rounded-xl bg-[#E4ECF2] aspect-[4/5] sm:mt-8">
              <img
                src={suffolkCoast}
                alt="Suffolk coastline inspiring local business design"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 01 PLAN / 02 DESIGN / 03 BUILD / 04 GROW */}
      <section className="py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-t border-[#163237]/10">
        <div className="max-w-[1440px] mx-auto space-y-16 sm:space-y-24">
          <div className="space-y-8 max-w-4xl">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[96px] uppercase leading-[0.93] tracking-[-0.01em] text-[#163237]"
            >
              GOOD WEBSITES DON&apos;T JUST HAPPEN. WE MAKE SURE OF IT.
            </motion.h2>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-xs font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors"
              >
                Working With Us
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#E4ECF2] hover:bg-[#D4E1EA] text-[#163237] text-xs font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors"
              >
                Book a Chat
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="space-y-4"
              >
                <div>
                  <span className="block font-display text-5xl sm:text-6xl leading-none text-[#163237]/12 select-none">
                    {step.num}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-[-0.01em] text-[#163237] -mt-1">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#5C7378] font-normal">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Clear Packages Preview */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#163237] text-[#F5F8FF]">
        <div className="max-w-[1440px] mx-auto space-y-12 sm:space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8C2CA] block">
                Starting Prices
              </span>
              <h2 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase leading-[0.94] text-[#F5F8FF]">
                STRAIGHTFORWARD PACKAGES.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F8FF] hover:bg-[#E4ECF2] text-[#163237] text-xs font-semibold uppercase tracking-[0.12em] px-7 py-3.5 transition-colors w-fit shrink-0"
            >
              <span>Compare All Features</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, idx) => {
              const isPopular = idx === 1 || pkg.name.toLowerCase().includes("business");
              return (
                <div
                  key={pkg.name}
                  className={`rounded-2xl p-7 flex flex-col justify-between transition-colors ${
                    isPopular
                      ? "bg-[#F5F8FF] text-[#163237]"
                      : "bg-[#0E2226] text-[#F5F8FF] border border-white/10"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest">
                      <span className={isPopular ? "text-[#2A5C64] font-bold" : "text-[#A8C2CA]"}>
                        0{idx + 1}
                      </span>
                      {isPopular && (
                        <span className="text-[10px] font-bold tracking-[0.14em] text-[#2A5C64]">
                          MOST POPULAR
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-3xl uppercase tracking-tight">
                        {pkg.name}
                      </h3>
                      <p className="font-display text-4xl sm:text-5xl mt-1">
                        {pkg.price}
                      </p>
                    </div>

                    <p
                      className={`text-sm leading-relaxed ${
                        isPopular ? "text-[#5C7378]" : "text-[#DCE7EE]/80"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-current/10">
                      {pkg.features?.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm font-medium">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 opacity-80" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                    className={`mt-8 inline-flex items-center justify-center rounded-full py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                      isPopular
                        ? "bg-[#163237] text-[#F5F8FF] hover:bg-[#2A5C64]"
                        : "bg-[#F5F8FF] text-[#163237] hover:bg-[#E4ECF2]"
                    }`}
                  >
                    Get a Quote
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

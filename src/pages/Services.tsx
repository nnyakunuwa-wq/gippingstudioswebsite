import { addons } from "../data";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useAppData } from "../lib/data-service";
import { Check, ArrowUpRight } from "lucide-react";
import cobaltWhite from "../assets/images/cobalt_sculpture_white_1797548614993.jpg";

export function Services() {
  const { packages } = useAppData();

  const steps = [
    {
      num: "01",
      title: "Quick Chat & Plan",
      desc: "We talk through what your business does, what you want on the site, and the style you like, all in plain English.",
    },
    {
      num: "02",
      title: "Design & Build",
      desc: "I design and build your website from scratch, add your photos and details, and test it properly on phones and laptops.",
    },
    {
      num: "03",
      title: "Go Live & Handover",
      desc: "We hook up your domain, put the site live, and make sure you are happy with everything before the final payment.",
    },
  ];

  return (
    <div className="min-h-screen pt-[61px] sm:pt-[63px] bg-white text-[#0D0D0D] selection:bg-[#0D0D0D] selection:text-white">
      <div className="max-w-[1440px] mx-auto w-full border-x border-[#0D0D0D]/0 xl:border-x-[#0D0D0D]">
        {/* Header Split */}
        <div className="grid lg:grid-cols-12 border-b border-[#0D0D0D]">
          <div className="lg:col-span-7 p-6 sm:p-12 lg:border-r lg:border-[#0D0D0D] space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
              Packages &amp; Pricing
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-[Syne] text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#0D0D0D]"
            >
              Clear, honest starting prices.
            </motion.h1>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-12 flex flex-col justify-between gap-5 bg-[#3B9BF5] text-white">
            <p className="text-base leading-relaxed font-medium">
              Every figure below is a starting price, not a rigid box. Simple 50/50 split: half upfront to get started, half when you launch.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#0D0D0D] hover:bg-[#1E1E1E] text-white text-xs font-bold uppercase tracking-[0.12em] px-6 py-3.5 rounded-md transition-colors w-fit whitespace-nowrap"
            >
              <span>Discuss a Custom Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[#0D0D0D] divide-y md:divide-y-0 md:divide-x divide-[#0D0D0D]">
          {packages.map((pkg, i) => {
            const isFeatured =
              i === 1 ||
              pkg.name.toLowerCase().includes("business") ||
              pkg.name.toLowerCase().includes("popular");
            const pkgNumber = String(i + 1).padStart(2, "0");

            return (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`p-7 sm:p-8 flex flex-col justify-between transition-colors ${
                  isFeatured
                    ? "bg-[#3B9BF5] text-white"
                    : "bg-white text-[#0D0D0D]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest mb-5">
                    <span className={isFeatured ? "text-[#0D0D0D] font-bold" : "text-[#52525B]"}>
                      {pkgNumber}
                    </span>
                    {isFeatured && (
                      <span className="bg-[#0D0D0D] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h2 className="font-[Syne] text-2xl font-extrabold uppercase tracking-tight">
                    {pkg.name}
                  </h2>
                  <p className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums mt-1 mb-2">
                    {pkg.price}
                  </p>
                  <p
                    className={`text-xs mb-6 ${
                      isFeatured ? "text-white/85" : "text-[#52525B]"
                    }`}
                  >
                    Starting price, tailored to your project
                  </p>

                  <p
                    className={`text-sm mb-6 leading-relaxed ${
                      isFeatured ? "text-white" : "text-[#52525B]"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul
                    className={`space-y-2.5 mb-8 pt-6 border-t ${
                      isFeatured ? "border-white/30" : "border-[#0D0D0D]/15"
                    }`}
                  >
                    {pkg.features?.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isFeatured ? "text-[#0D0D0D]" : "text-[#2B8AE8]"
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                  className="bg-[#0D0D0D] hover:bg-[#1E1E1E] text-white rounded-md py-3.5 px-6 text-center text-xs font-bold uppercase tracking-[0.12em] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* 3-Step Process */}
        <section className="grid lg:grid-cols-12 border-b border-[#0D0D0D]">
          <div className="lg:col-span-5 p-6 sm:p-12 lg:border-r lg:border-[#0D0D0D] space-y-6 bg-[#F7FAFE]">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
              How It Works
            </span>
            <h2 className="font-[Syne] text-3xl sm:text-4xl font-extrabold uppercase tracking-tight leading-[1.04] text-[#0D0D0D]">
              From first chat to launch in 3 clear steps.
            </h2>
            <p className="text-base text-[#52525B] leading-relaxed">
              Getting a new website shouldn&apos;t feel complicated. I handle the design, build, and launch while keeping you updated at every stage.
            </p>
            <div className="overflow-hidden aspect-[4/3] border border-[#0D0D0D] bg-white hidden sm:block">
              <img
                src={cobaltWhite}
                alt="Gipping Studios sculptural cobalt architecture"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#0D0D0D]">
            {steps.map((step) => (
              <div key={step.num} className="p-6 sm:p-10 flex flex-col sm:flex-row gap-6 items-start">
                <span className="font-mono text-xs font-bold text-[#2B8AE8] pt-1.5 shrink-0">
                  {step.num}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D0D0D]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Useful Extras & Good to Know */}
        <section className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#0D0D0D]">
          <div className="p-6 sm:p-12 space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
              Optional Add-ons
            </span>
            <h2 className="font-[Syne] text-3xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
              Useful Extras
            </h2>
            <div className="divide-y divide-[#0D0D0D] border-t border-b border-[#0D0D0D]">
              {addons.map((addon) => (
                <div
                  key={addon.name}
                  className="py-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
                >
                  <div>
                    <h3 className="text-base font-bold tracking-tight text-[#0D0D0D]">
                      {addon.name}
                    </h3>
                    {addon.description && (
                      <p className="text-sm text-[#52525B] mt-1">{addon.description}</p>
                    )}
                  </div>
                  <span className="text-xl font-bold tracking-tight tabular-nums text-[#0D0D0D] shrink-0">
                    {addon.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-12 space-y-6 bg-[#F7FAFE]">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
              Plain English Terms
            </span>
            <h2 className="font-[Syne] text-3xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
              Good to Know
            </h2>
            <div className="divide-y divide-[#0D0D0D]/20 border-t border-b border-[#0D0D0D]">
              {[
                "Every price listed is a starting price based on what your site needs.",
                "Working to a tighter budget? Just say so and we can adjust the plan.",
                "You keep your existing domain, or I can help you set up a new one at cost.",
                "Fast cloud hosting setup is included at no extra cost.",
                "Simple 50/50 split: half upfront to start, half when your site goes live.",
              ].map((text, i) => (
                <div key={i} className="py-5 flex items-baseline gap-4 text-sm sm:text-base text-[#0D0D0D]">
                  <span className="font-mono text-xs font-bold text-[#2B8AE8]">
                    0{i + 1}
                  </span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

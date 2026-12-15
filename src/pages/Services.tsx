import { addons } from "../data";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useAppData } from "../lib/data-service";
import { Check, ArrowUpRight } from "lucide-react";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";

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
    <div className="min-h-screen pt-28 sm:pt-36 pb-20 px-5 sm:px-8 md:px-12 bg-[#F5F8FF] text-[#163237]">
      <div className="max-w-[1360px] mx-auto w-full space-y-20 sm:space-y-28">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#163237]/10">
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2A5C64] block">
              Packages &amp; Pricing
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.04] text-[#163237]"
            >
              Clear, honest{" "}
              <span className="font-serif italic font-normal text-[#2A5C64]">
                starting prices.
              </span>
            </motion.h1>
          </div>
          <div className="space-y-4 max-w-md lg:text-right">
            <p className="text-sm sm:text-base text-[#5C7378] leading-relaxed">
              Every figure below is a starting price, not a rigid box. Simple 50/50 split: half upfront to get started, half when you launch.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#E4ECF2] hover:bg-[#D4E1EA] text-[#163237] text-sm font-semibold px-6 py-3 transition-colors"
            >
              <span>Discuss a Custom Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg, i) => {
            const isFeatured =
              i === 1 ||
              pkg.name.toLowerCase().includes("business") ||
              pkg.name.toLowerCase().includes("popular");
            const pkgNumber = String(i + 1).padStart(2, "0");

            return (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isFeatured
                    ? "bg-[#163237] text-[#F5F8FF] shadow-lg"
                    : "bg-white text-[#163237] border border-[#163237]/10 hover:border-[#163237]/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest mb-4">
                    <span className={isFeatured ? "text-[#A8C2CA]" : "text-[#5C7378]"}>
                      {pkgNumber}
                    </span>
                    {isFeatured && (
                      <span className="text-[11px] font-semibold text-[#A8C2CA]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight">{pkg.name}</h2>
                  <p className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] mt-1 mb-2">
                    {pkg.price}
                  </p>
                  <p
                    className={`text-xs mb-6 ${
                      isFeatured ? "text-[#A8C2CA]" : "text-[#5C7378]"
                    }`}
                  >
                    Starting price, tailored to your project
                  </p>

                  <p
                    className={`text-sm mb-6 leading-relaxed ${
                      isFeatured ? "text-[#DCE7EE]" : "text-[#5C7378]"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="space-y-2.5 mb-8 pt-6 border-t border-current/12">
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
                  className={`rounded-full py-3 px-6 text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
                    isFeatured
                      ? "bg-[#F5F8FF] text-[#163237] hover:bg-[#E4ECF2]"
                      : "bg-[#163237] text-[#F5F8FF] hover:bg-[#2A5C64]"
                  }`}
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* 3-Step Process */}
        <section className="pt-12 border-t border-[#163237]/10 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2A5C64] block">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#163237]">
              From first chat to launch in 3 clear steps.
            </h2>
            <p className="text-base text-[#5C7378] leading-relaxed">
              Getting a new website shouldn&apos;t feel complicated. I handle the design, build, and launch while keeping you updated at every stage.
            </p>
            <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-[#E4ECF2] hidden sm:block">
              <img
                src={studioCraft}
                alt="Gipping Studios development setup"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#163237]/10 border-t border-b border-[#163237]/10">
            {steps.map((step) => (
              <div key={step.num} className="py-8 flex flex-col sm:flex-row gap-6 items-start">
                <span className="font-mono text-xs font-semibold text-[#2A5C64] pt-1.5 shrink-0">
                  {step.num}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#163237]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5C7378] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Useful Extras & Good to Know */}
        <section className="pt-12 border-t border-[#163237]/10 grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2A5C64] block">
              Optional Add-ons
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#163237]">
              Useful Extras
            </h2>
            <div className="divide-y divide-[#163237]/10 border-t border-b border-[#163237]/10">
              {addons.map((addon) => (
                <div
                  key={addon.name}
                  className="py-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
                >
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-[#163237]">
                      {addon.name}
                    </h3>
                    {addon.description && (
                      <p className="text-sm text-[#5C7378] mt-1">{addon.description}</p>
                    )}
                  </div>
                  <span className="text-xl font-bold tracking-tight text-[#163237] shrink-0">
                    {addon.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2A5C64] block">
              Plain English Terms
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#163237]">
              Good to Know
            </h2>
            <div className="divide-y divide-[#163237]/10 border-t border-b border-[#163237]/10">
              {[
                "Every price listed is a starting price based on what your site needs.",
                "Working to a tighter budget? Just say so and we can adjust the plan.",
                "You keep your existing domain, or I can help you set up a new one at cost.",
                "Fast cloud hosting setup is included at no extra cost.",
                "Simple 50/50 split: half upfront to start, half when your site goes live.",
              ].map((text, i) => (
                <div key={i} className="py-5 flex items-baseline gap-4 text-sm sm:text-base text-[#163237]">
                  <span className="font-mono text-xs font-semibold text-[#2A5C64]">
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

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

const faqData: FaqItem[] = [
  {
    question: "What web design services does Gipping Studios offer?",
    answer:
      "I build custom websites, mobile-friendly business sites, redesigns, booking apps, and basic local SEO setups for small businesses, trades, and shops across Stowmarket, Ipswich, Bury St Edmunds, and Suffolk.",
    category: "Services",
  },
  {
    question: "How long does it take to build and launch a new website?",
    answer:
      "Most business websites take around 1 to 2 weeks from start to finish. Smaller one-page sites can often be ready even sooner. We agree on a clear timeframe up front and I keep you updated along the way.",
    category: "Timeline",
  },
  {
    question: "How does pricing work?",
    answer:
      "All prices listed on the site are starting prices. Every business needs slightly different things, so I tailor the final quote to what you actually want. If you're working to a tighter budget, just let me know and we can work around it.",
    category: "Pricing",
  },
  {
    question: "Will my website work on iPhones, Androids, and tablets?",
    answer:
      "Yes, every site I build is designed for phones first. Your pages will load fast and look great on iPhones, Android phones, tablets, and desktop screens.",
    category: "Technical",
  },
  {
    question: "Do I own my domain name, content, and website code?",
    answer:
      "Yes, 100%. Once your site is finished, you own your domain name, photos, text, and website code completely. You're never locked into a platform.",
    category: "Ownership",
  },
  {
    question: "Why work with a local Stowmarket developer instead of a big agency?",
    answer:
      "You deal directly with the person building your site, with no sales teams, no tech jargon, and faster replies. Because I keep my overheads low, you get agency-quality work at a fair local price.",
    category: "About Us",
  },
  {
    question: "How do we get started?",
    answer:
      "Just send a quick message through the contact form or drop me an email with a few lines about your business. I'll reply within 24 hours with a simple plan and next steps, with no pressure or hard sell.",
    category: "Process",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 w-full bg-[#F5F1EC] border-t border-[#1B1F23]/12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-4 space-y-5"
        >
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55504B] block">
            Questions
          </span>
          <h2 className="font-[Archivo] text-4xl sm:text-5xl font-medium uppercase tracking-[-0.03em] leading-[0.98] text-[#1B1F23]">
            FAQ.
          </h2>
          <p className="text-sm sm:text-base text-[#55504B] leading-relaxed max-w-xs">
            Straight answers about pricing, timelines, ownership, and working directly with Gipping Studios.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1B1F23] hover:text-[#C85A32] transition-colors group"
            >
              <span>Ask a question</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        <div className="lg:col-span-8 divide-y divide-[#1B1F23]/12 border-t border-b border-[#1B1F23]/12">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="py-5 sm:py-6"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left flex items-center justify-between gap-4 focus:outline-none group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#C85A32] tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-base sm:text-lg font-medium tracking-[-0.01em] text-[#1B1F23] group-hover:text-[#C85A32] transition-colors">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#55504B] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#C85A32]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-8 pr-6 pt-3 text-[#55504B] text-sm sm:text-base leading-relaxed">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

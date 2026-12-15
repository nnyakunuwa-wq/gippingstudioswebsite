import { useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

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
    <section className="py-16 sm:py-24 px-5 sm:px-8 md:px-12 max-w-[1440px] mx-auto w-full border-t border-[#163237]/10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-4 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378] block">
            Questions &amp; Answers
          </span>
          <h2 className="font-display text-4xl sm:text-6xl uppercase leading-[0.94] text-[#163237]">
            FREQUENTLY ASKED QUESTIONS.
          </h2>
          <p className="text-sm sm:text-base text-[#5C7378] leading-relaxed">
            Clear answers about web design, pricing, timelines, and working with Gipping Studios.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 transition-colors"
            >
              <span>Ask Us Anything</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#163237]/12 border-t border-b border-[#163237]/12">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-5">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left flex items-center justify-between gap-4 focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-semibold text-[#5C7378]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#163237] group-hover:text-[#2A5C64] transition-colors">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#163237] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pl-9 pr-6 pt-3 text-[#5C7378] text-sm sm:text-base leading-relaxed">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

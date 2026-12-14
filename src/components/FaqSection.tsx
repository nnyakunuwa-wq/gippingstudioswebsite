import { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

const faqData: FaqItem[] = [
  {
    question: "What web design services does Gipping Studios offer?",
    answer: "I build custom websites, mobile-friendly business sites, redesigns, booking apps, and basic local SEO setups for small businesses, trades, and shops across Stowmarket, Ipswich, Bury St Edmunds, and Suffolk.",
    category: "Services"
  },
  {
    question: "How long does it take to build and launch a new website?",
    answer: "Most business websites take around 1 to 2 weeks from start to finish. Smaller one-page sites can often be ready even sooner. We agree on a clear timeframe up front and I keep you updated along the way.",
    category: "Timeline"
  },
  {
    question: "How does pricing work?",
    answer: "All prices listed on the site are starting prices. Every business needs slightly different things, so I tailor the final quote to what you actually want. If you're working to a tighter budget, just let me know and we can work around it.",
    category: "Pricing"
  },
  {
    question: "Will my website work on iPhones, Androids, and tablets?",
    answer: "Yes, every site I build is designed for phones first. Your pages will load fast and look great on iPhones, Android phones, tablets, and desktop screens.",
    category: "Technical"
  },
  {
    question: "Do I own my domain name, content, and website code?",
    answer: "Yes, 100%. Once your site is finished, you own your domain name, photos, text, and website code completely. You're never locked into a platform.",
    category: "Ownership"
  },
  {
    question: "Why work with a local Stowmarket developer instead of a big agency?",
    answer: "You deal directly with the person building your site, with no sales teams, no tech jargon, and faster replies. Because I keep my overheads low, you get agency-quality work at a fair local price.",
    category: "About Us"
  },
  {
    question: "How do we get started?",
    answer: "Just send a quick message through the contact form or drop me an email with a few lines about your business. I'll reply within 24 hours with a simple plan and next steps, with no pressure or hard sell.",
    category: "Process"
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Structured Data for Google Search FAQ Rich Results
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <section className="my-16 py-12 px-6 md:px-12 bg-white border-2 border-brand-navy shadow-xl max-w-[1400px] mx-auto relative overflow-hidden">
      {/* Embedded FAQ Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <div className="mb-10 text-left border-b-2 border-brand-navy pb-6">
        <div className="inline-flex items-center gap-2 bg-amber-500 text-brand-navy px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest border border-brand-navy shadow-xs mb-3">
          <HelpCircle className="w-3.5 h-3.5" /> Client Questions & Answers
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter text-brand-navy">
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <p className="font-mono text-xs uppercase tracking-wider text-slate-600 mt-2">
          Clear answers about web design, pricing, delivery, and working with Gipping Studios in Stowmarket.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`border-2 border-brand-navy transition-all ${
                isOpen ? "bg-amber-50/60 shadow-md" : "bg-white hover:bg-slate-50"
              }`}
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-extrabold text-amber-800 bg-amber-200/80 px-2 py-0.5 border border-amber-800/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight text-brand-navy">
                    {item.question}
                  </h3>
                </div>
                <div className={`p-1.5 border border-brand-navy rounded-xs transition-transform duration-200 ${isOpen ? "rotate-180 bg-amber-500 text-brand-navy" : "bg-white text-brand-navy"}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 border-t border-brand-navy/15 text-brand-navy text-sm md:text-base leading-relaxed font-medium">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Call to action footer */}
      <div className="mt-10 pt-6 border-t-2 border-brand-navy flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-navy text-white p-6 border">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
              Have another question not answered here?
            </h4>
            <p className="text-xs text-slate-300 mt-0.5">
              We're always happy to chat and help out local Stowmarket businesses.
            </p>
          </div>
        </div>

        <Link
          to="/contact"
          className="bg-amber-500 text-brand-navy hover:bg-amber-400 px-5 py-2.5 font-mono text-xs font-extrabold uppercase tracking-widest flex items-center gap-2 transition-colors border border-brand-navy shadow-sm shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Ask Us Anything</span>
        </Link>
      </div>
    </section>
  );
}

import { useAppData } from "../lib/data-service";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ExternalLink, X, Eye } from "lucide-react";
import { useState } from "react";
import cobaltHero from "../assets/images/cobalt_sculpture_hero_1797548615633.jpg";
import cobaltWhite from "../assets/images/cobalt_sculpture_white_1797548614993.jpg";

export function Portfolio() {
  const { portfolio } = useAppData();
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  return (
    <div className="min-h-screen pt-[61px] sm:pt-[63px] flex flex-col bg-white text-[#0D0D0D] selection:bg-[#0D0D0D] selection:text-white">
      <div className="max-w-[1440px] mx-auto w-full flex-grow flex flex-col border-x border-[#0D0D0D]/0 xl:border-x-[#0D0D0D]">
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#0D0D0D]">
          <div className="lg:col-span-7 p-6 sm:p-12 lg:border-r lg:border-[#0D0D0D] space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
              Selected Work
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-[Syne] text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.98]"
            >
              Websites built for real local businesses.
            </motion.h1>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-12 flex flex-col justify-between gap-4 bg-[#3B9BF5] text-white">
            <span className="font-mono text-xs uppercase tracking-widest text-[#0D0D0D] font-bold tabular-nums block">
              Featured Projects: {portfolio.length < 10 ? `0${portfolio.length}` : portfolio.length}
            </span>
            <p className="text-base font-medium leading-relaxed">
              Every website is built from scratch to look sharp, load quickly, and help local businesses win more enquiries.
            </p>
          </div>
        </div>

        {/* Visual Showcase Split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[#0D0D0D] divide-y sm:divide-y-0 sm:divide-x divide-[#0D0D0D]">
          <div className="relative h-60 sm:h-72 overflow-hidden bg-[#3B9BF5] group">
            <img
              src={cobaltHero}
              alt="Custom web design and development architecture"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent p-6 flex items-end">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-white">
                Handcrafted Code &amp; Interfaces
              </span>
            </div>
          </div>
          <div className="relative h-60 sm:h-72 overflow-hidden bg-white group">
            <img
              src={cobaltWhite}
              alt="Architectural cobalt studio form"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent p-6 flex items-end">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-white">
                Based in Stowmarket, Suffolk
              </span>
            </div>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#0D0D0D] border-b border-[#0D0D0D] flex-grow">
          {portfolio.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelectedProject(item)}
              className="group bg-white p-7 sm:p-10 hover:bg-[#F7FAFE] transition-colors cursor-pointer flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">
                  <span className="text-[#2B8AE8] font-bold">
                    0{i + 1}
                  </span>
                  <span>{item.tags?.[0] || "Website"}</span>
                </div>

                <div className="flex items-center gap-4">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover shrink-0 border border-[#0D0D0D]"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-[#0D0D0D] text-white flex items-center justify-center font-bold text-xl uppercase shrink-0">
                      {item.title.substring(0, 2)}
                    </div>
                  )}
                  <h2 className="font-[Syne] text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#0D0D0D] group-hover:text-[#2B8AE8] transition-colors">
                    {item.title}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#0D0D0D]/15">
                <span className="font-mono text-xs text-[#52525B]">
                  {item.tags?.join(" · ") || "Custom Build"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0D0D0D] group-hover:text-[#2B8AE8] transition-colors">
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0D0D0D]/80 backdrop-blur-sm overflow-y-auto"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.96, y: 16 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 16 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white text-[#0D0D0D] border border-[#0D0D0D] p-6 sm:p-10 max-w-2xl w-full shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto my-auto"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 w-9 h-9 bg-[#0D0D0D] hover:bg-[#2B8AE8] text-white transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>

                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
                  Project Spotlight
                </span>

                <h2 className="font-[Syne] text-3xl sm:text-4xl font-extrabold uppercase tracking-tight pr-12">
                  {selectedProject.title}
                </h2>

                {selectedProject.imageUrl && (
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-56 sm:h-64 object-cover border border-[#0D0D0D]"
                  />
                )}

                <p className="text-base leading-relaxed text-[#52525B]">
                  {selectedProject.description}
                </p>

                {selectedProject.tags && (
                  <div className="font-mono text-xs uppercase tracking-wider text-[#2B8AE8]">
                    {selectedProject.tags.join(" · ")}
                  </div>
                )}

                <div className="pt-6 border-t border-[#0D0D0D]/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  {selectedProject.link ? (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#0D0D0D] hover:bg-[#2B8AE8] text-white px-7 py-3.5 rounded-md text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs uppercase tracking-widest text-[#52525B]">
                      Client Website Launched
                    </span>
                  )}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-xs font-bold uppercase tracking-[0.12em] text-[#52525B] hover:text-[#0D0D0D] cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

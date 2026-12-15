import { useAppData } from "../lib/data-service";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ExternalLink, X, Eye } from "lucide-react";
import { useState } from "react";
import suffolkCoast from "../assets/images/suffolk_coastline_1786142132038.jpg";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";

export function Portfolio() {
  const { portfolio } = useAppData();
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 px-5 sm:px-8 md:px-12 flex flex-col bg-[#F5F8FF] text-[#163237]">
      <div className="max-w-[1440px] mx-auto w-full flex-grow flex flex-col space-y-16">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#163237]/12 items-end">
          <div className="md:col-span-7 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378] block">
              Selected Work
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[96px] uppercase leading-[0.92] tracking-[-0.01em]"
            >
              RECENT WORK FOR LOCAL BUSINESSES.
            </motion.h1>
          </div>
          <div className="md:col-span-5 md:text-right space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5C7378] block">
              Featured Projects: {portfolio.length < 10 ? `0${portfolio.length}` : portfolio.length}
            </span>
            <p className="text-base text-[#5C7378] leading-relaxed">
              Every website is built from scratch to look sharp, load quickly, and help local businesses win more enquiries.
            </p>
          </div>
        </div>

        {/* Clean Visual Pair */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative h-56 sm:h-72 overflow-hidden rounded-2xl bg-[#163237] group">
            <img
              src={studioCraft}
              alt="Custom web design and development workspace"
              className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E2226]/80 via-transparent to-transparent p-6 flex items-end">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F8FF]">
                Handcrafted Code &amp; Interfaces
              </span>
            </div>
          </div>
          <div className="relative h-56 sm:h-72 overflow-hidden rounded-2xl bg-[#163237] group">
            <img
              src={suffolkCoast}
              alt="Suffolk coastal heritage"
              className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E2226]/80 via-transparent to-transparent p-6 flex items-end">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F8FF]">
                Based in Stowmarket, Suffolk
              </span>
            </div>
          </div>
        </div>

        {/* Portfolio List */}
        <div className="flex flex-col w-full divide-y divide-[#163237]/12 border-t border-b border-[#163237]/12">
          {portfolio.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelectedProject(item)}
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-8 sm:py-10 hover:bg-white/70 transition-colors cursor-pointer px-4 -mx-4 rounded-xl"
            >
              <div className="md:col-span-3 hidden lg:flex flex-col gap-1 text-xs uppercase tracking-[0.14em] text-[#5C7378]">
                <span className="font-mono">0{i + 1}</span>
                <span className="font-semibold text-[#2A5C64]">
                  {item.tags?.[0] || "Website"}
                </span>
              </div>

              <div className="md:col-span-12 lg:col-span-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5 sm:gap-6">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#163237] text-[#F5F8FF] rounded-xl flex items-center justify-center font-display text-2xl uppercase shrink-0">
                      {item.title.substring(0, 2)}
                    </div>
                  )}
                  <div className="space-y-1">
                    <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#163237] group-hover:text-[#2A5C64] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#5C7378] line-clamp-2 max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start md:self-auto">
                  <span className="rounded-full bg-[#E4ECF2] group-hover:bg-[#163237] group-hover:text-[#F5F8FF] text-[#163237] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity hidden md:block" />
                </div>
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
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0E2226]/80 backdrop-blur-md overflow-y-auto"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.96, y: 16 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 16 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#F5F8FF] text-[#163237] rounded-2xl p-6 sm:p-10 max-w-2xl w-full shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto my-auto"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-[#E4ECF2] hover:bg-[#163237] text-[#163237] hover:text-[#F5F8FF] transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>

                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7378] block">
                  Project Spotlight
                </span>

                <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight pr-12">
                  {selectedProject.title}
                </h2>

                {selectedProject.imageUrl && (
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-56 sm:h-64 object-cover rounded-xl"
                  />
                )}

                <p className="text-base leading-relaxed text-[#5C7378]">
                  {selectedProject.description}
                </p>

                {selectedProject.tags && (
                  <div className="text-xs font-mono uppercase tracking-wider text-[#2A5C64]">
                    {selectedProject.tags.join(" · ")}
                  </div>
                )}

                <div className="pt-6 border-t border-[#163237]/12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  {selectedProject.link ? (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#163237] hover:bg-[#2A5C64] text-[#F5F8FF] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7378]">
                      Client Website Launched
                    </span>
                  )}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-xs font-semibold uppercase tracking-widest text-[#5C7378] hover:text-[#163237]"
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

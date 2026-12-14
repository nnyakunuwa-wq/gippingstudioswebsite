import { useAppData } from "../lib/data-service";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ExternalLink, X, Eye, Sparkles } from "lucide-react";
import { useState } from "react";
import suffolkCoast from "../assets/images/suffolk_coastline_1786142132038.jpg";
import studioCraft from "../assets/images/studio_craft_1786142276578.jpg";

export function Portfolio() {
  const { portfolio } = useAppData();
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  return (
    <div className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-20 px-4 sm:px-6 md:px-12 flex flex-col bg-brand-bg text-brand-navy">
      <div className="max-w-[1400px] mx-auto w-full flex-grow flex flex-col">
        
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 sm:mb-16 border-b-2 border-brand-navy pb-8 sm:pb-12">
          <div>
            <div className="font-mono text-xs font-extrabold tracking-widest flex items-center gap-2 mb-4 text-amber-800 uppercase">
              <Sparkles className="w-4 h-4" />
              <span>02 / Selected Work</span>
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl md:text-8xl lg:text-[100px] font-extrabold tracking-tighter leading-[0.9] uppercase"
            >
              RECENT WORK FOR<br />LOCAL BUSINESSES.
            </motion.h1>
          </div>
          <div className="flex flex-col justify-between items-start md:items-end gap-4">
            <div className="font-mono text-xs font-extrabold tracking-widest uppercase bg-white px-3 sm:px-4 py-2 border border-brand-navy/20 shadow-xs">
              Active Projects: {portfolio.length < 10 ? `0${portfolio.length}` : portfolio.length}
            </div>
            <p className="text-base sm:text-lg md:text-xl md:text-right max-w-md font-medium leading-snug">
              Every website is built from scratch to look sharp, load quickly, and help local businesses win more customers.
            </p>
          </div>
        </div>

        {/* Studio & Suffolk Showcase Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-12 sm:mb-16">
          <div className="relative h-48 sm:h-64 bg-brand-navy overflow-hidden border-2 border-brand-navy shadow-lg group">
            <img src={studioCraft} alt="Digital Design Studio" referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent p-4 sm:p-6 flex items-end">
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white bg-black/60 px-2.5 sm:px-3 py-1 backdrop-blur-xs">
                💻 Handcrafted Code & Interfaces
              </span>
            </div>
          </div>
          <div className="relative h-48 sm:h-64 bg-brand-navy overflow-hidden border-2 border-brand-navy shadow-lg group">
            <img src={suffolkCoast} alt="Suffolk Coast Inspiration" referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent p-4 sm:p-6 flex items-end">
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white bg-black/60 px-2.5 sm:px-3 py-1 backdrop-blur-xs">
                📍 Based in Stowmarket, Suffolk, UK
              </span>
            </div>
          </div>
        </div>

        {/* Screenshot 2 Style: Giant Typography with Inline Badges */}
        <section className="mb-12 sm:mb-16 py-8 sm:py-12 px-4 sm:px-6 md:px-12 bg-white border-2 border-brand-navy shadow-xl text-center relative overflow-hidden">
          <div className="max-w-5xl mx-auto font-extrabold uppercase tracking-tighter leading-[1.05] text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-brand-navy">
            <span>WE BUILD WEBSITES FOR </span>
            <span className="inline-block bg-brand-navy text-white font-mono text-[10px] sm:text-xs md:text-sm px-2.5 sm:px-3 py-1 align-middle mx-1 border border-brand-navy font-bold tracking-widest rounded-xs transform -rotate-1">
              STOWMARKET SHOPS
            </span>
            <span> SUFFOLK TRADES & </span>
            <span className="inline-block bg-amber-500 text-brand-navy font-mono text-[10px] sm:text-xs md:text-sm px-2.5 sm:px-3 py-1 align-middle mx-1 border border-brand-navy font-bold tracking-widest rounded-xs transform rotate-2">
              LOCAL STARTUPS
            </span>
            <span> THAT WANT TO STAND OUT ONLINE</span>
          </div>
          <p className="font-serif italic text-base sm:text-lg md:text-xl text-amber-900 opacity-80 mt-4 sm:mt-6">
            "Every pixel hand-coded with care in Stowmarket."
          </p>
        </section>

        {/* Portfolio Interactive List / Cards */}
        <div className="flex flex-col w-full border-t-2 border-brand-navy">
          {portfolio.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedProject(item)}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center py-6 sm:py-8 md:py-12 border-b-2 border-brand-navy hover:bg-white transition-all cursor-pointer -mx-4 sm:-mx-6 md:-mx-12 px-4 sm:px-6 md:px-12"
            >
              <div className="md:col-span-3 font-mono text-xs tracking-widest uppercase font-bold opacity-70 hidden lg:flex flex-col gap-1">
                <span>[ PROJECT 0{i + 1} ]</span>
                <span className="text-amber-800">{item.tags?.[0] || 'WEBSITE'}</span>
              </div>
              
              <div className="md:col-span-12 lg:col-span-9 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-center gap-4 sm:gap-6">
                  {item.imageUrl ? (
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 object-cover border-2 border-brand-navy rounded-none shadow-md group-hover:scale-105 transition-transform flex-shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-brand-navy text-white flex items-center justify-center font-extrabold text-xl sm:text-2xl uppercase border-2 border-brand-navy flex-shrink-0">
                      {item.title.substring(0, 2)}
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tighter group-hover:translate-x-2 transition-transform duration-300">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-medium opacity-80 mt-1 line-clamp-2 max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start md:self-auto pt-2 md:pt-0">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest bg-brand-bg group-hover:bg-brand-navy group-hover:text-white px-3 sm:px-4 py-2 border border-brand-navy transition-colors flex items-center gap-1.5 min-h-[40px]">
                    <Eye className="w-3.5 h-3.5" /> Quick View
                  </span>
                  <ArrowUpRight className="w-6 h-6 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all hidden md:block" />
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
              className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-brand-navy/80 backdrop-blur-md overflow-y-auto"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-brand-bg text-brand-navy border-4 border-brand-navy p-6 sm:p-8 md:p-12 max-w-2xl w-full shadow-2xl relative space-y-4 sm:space-y-6 max-h-[90vh] overflow-y-auto my-auto"
              >
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 bg-brand-navy text-white hover:bg-black font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-1 min-h-[40px] min-w-[40px] justify-center"
                >
                  <X className="w-4 h-4" /> <span className="hidden sm:inline">CLOSE</span>
                </button>

                <div className="font-mono text-xs font-bold uppercase tracking-widest text-amber-800">
                  Project Case Study
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tighter pr-12">
                  {selectedProject.title}
                </h2>

                {selectedProject.imageUrl && (
                  <img 
                    src={selectedProject.imageUrl} 
                    alt={selectedProject.title} 
                    className="w-full h-48 sm:h-64 object-cover border-2 border-brand-navy shadow-md"
                  />
                )}

                <p className="text-sm sm:text-base md:text-lg leading-relaxed font-medium opacity-90">
                  {selectedProject.description}
                </p>

                {selectedProject.tags && (
                  <div className="flex gap-2 flex-wrap pt-2">
                    {selectedProject.tags.map((tag: string) => (
                      <span key={tag} className="font-mono text-[11px] sm:text-xs uppercase font-bold bg-white px-2.5 sm:px-3 py-1 border border-brand-navy/30">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-4 sm:pt-6 border-t-2 border-brand-navy flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                  {selectedProject.link ? (
                    <a 
                      href={selectedProject.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-brand-navy text-white px-5 sm:px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors min-h-[44px] text-center"
                    >
                      Visit Live Website <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs font-bold uppercase opacity-60 text-center sm:text-left">Client Website Launched</span>
                  )}
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="font-mono text-xs font-bold uppercase underline min-h-[40px] flex items-center justify-center"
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

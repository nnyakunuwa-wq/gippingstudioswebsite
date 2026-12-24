import { useAppData, type PortfolioItem } from "../lib/data-service";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ExternalLink, X, ArrowUpRight } from "lucide-react";
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { PortfolioThumbnail, isSafeExternalUrl } from "../components/PortfolioThumbnail";

const IMG_DAWN_WILLOWS = "/assets/aistudio/suffolk-123_ec1cde67.webp";
const IMG_COASTAL_BLOOMS = "/assets/aistudio/suffolk-2-2_45ead272.webp";
const IMG_SUNSET_BEACH = "/assets/aistudio/suffolk-35_0520f4cb.webp";
const IMG_TIMBER_COTTAGES = "/assets/aistudio/image-asset_9e2a89a2.webp";

export function Portfolio() {
  const { portfolio } = useAppData();
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [activeTag, setActiveTag] = useState<string>("All");

  const fallbackPhotos = [
    IMG_DAWN_WILLOWS,
    IMG_COASTAL_BLOOMS,
    IMG_SUNSET_BEACH,
    IMG_TIMBER_COTTAGES,
  ];
  const cardTopBorders = [
    "border-t-[#C9727B]",
    "border-t-[#586F61]",
    "border-t-[#4F6480]",
    "border-t-[#C85A32]",
  ];
  const numColors = [
    "text-[#DF9AA1]",
    "text-[#A7BBA9]",
    "text-[#9FB2C9]",
    "text-[#E08E6D]",
  ];

  const availableTags = useMemo(() => {
    const set = new Set<string>();
    portfolio.forEach((p) => {
      p.tags?.forEach((t) => set.add(t));
    });
    return ["All", ...Array.from(set)];
  }, [portfolio]);

  const filteredPortfolio = useMemo(() => {
    if (activeTag === "All") return portfolio;
    return portfolio.filter((p) => p.tags?.includes(activeTag));
  }, [portfolio, activeTag]);

  return (
    <div className="min-h-screen bg-[#F5F1EC] text-[#1B1F23] selection:bg-[#C85A32] selection:text-white flex flex-col">
      {/* Full-Bleed Coastal Blooms Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#14191F] text-[#F5F1EC] pt-28 sm:pt-32 pb-14 sm:pb-16">
        <img
          src={IMG_COASTAL_BLOOMS}
          alt="Pink coastal flowers and fishing boats on the Suffolk coast"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(125deg, rgba(20,25,31,0.92) 0%, rgba(79,100,128,0.68) 48%, rgba(201,114,123,0.58) 100%)",
          }}
        />
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF9AA1] mb-4">
            Selected Work &middot; Stowmarket &amp; Suffolk
          </p>
          <div className="flex items-baseline justify-between gap-4">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-[Archivo] font-normal uppercase tracking-[-0.04em] leading-[0.86] text-[clamp(3.2rem,8.5vw,7.75rem)] text-[#F5F1EC]"
            >
              WORK.
            </motion.h1>
            <span className="font-[Archivo] font-normal tracking-[-0.04em] leading-[0.86] text-[clamp(3.2rem,8.5vw,7.75rem)] text-[#E2A56B] tabular-nums">
              &apos;26
            </span>
          </div>
          <p className="text-sm sm:text-base text-[#F5F1EC]/85 max-w-xl leading-relaxed mt-6">
            Every website is designed and coded from scratch to load quickly, look sharp on phones, and turn local visitors into real enquiries.
          </p>
        </div>
      </section>

      <div className="w-full px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28 flex-grow">
        {/* Interactive Tag Filter Bar */}
        {availableTags.length > 2 && (
          <div className="pt-8 sm:pt-10 pb-2 flex flex-wrap items-center justify-between gap-4 border-b border-[#1B1F23]/12">
            <div className="flex flex-wrap gap-2 pb-4">
              {availableTags.map((tag) => {
                const isActive = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer border ${
                      isActive
                        ? "bg-[#14191F] text-[#F5F1EC] border-[#14191F]"
                        : "bg-[#FBF9F6] text-[#55504B] border-[#1B1F23]/14 hover:border-[#C85A32] hover:text-[#1B1F23]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55504B] pb-4 tabular-nums">
              Showing {String(filteredPortfolio.length).padStart(2, "0")} Projects
            </span>
          </div>
        )}

        <div className="pt-10 sm:pt-12 grid md:grid-cols-2 gap-5 sm:gap-6">
          {filteredPortfolio.map((item, i) => {
            const hasCustomMedia = Boolean(item.imageUrl?.trim() || item.thumbnailHtml?.trim());
            const fallbackPhoto = fallbackPhotos[i % fallbackPhotos.length];
            const topBorder = cardTopBorders[i % cardTopBorders.length];
            const numColor = numColors[i % numColors.length];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedProject(item)}
                className={`group bg-[#14191F] border border-[#1B1F23]/15 border-t-4 ${topBorder} overflow-hidden cursor-pointer flex flex-col justify-between`}
              >
                <div className="p-3 sm:p-4 pb-0">
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#1E252D]">
                    {hasCustomMedia ? (
                      <PortfolioThumbnail item={item} className="w-full h-full" />
                    ) : (
                      <img
                        src={fallbackPhoto}
                        alt={item.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-[#14191F]/0 group-hover:bg-[#14191F]/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all bg-[#F5F1EC] text-[#14191F] text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 flex items-center gap-2">
                        <span>Inspect Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F1EC]/55">
                    <div className="flex items-center gap-2.5 text-[#F5F1EC]">
                      <span className={`${numColor} tabular-nums`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium">{item.title}</span>
                    </div>
                    <span>{item.tags?.[0] || "Custom Build"}</span>
                  </div>

                  <p className="text-sm text-[#F5F1EC]/75 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  <div className="pt-3 border-t border-[#F5F1EC]/10 flex items-center justify-between gap-4 text-xs">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F1EC]/45 truncate">
                      {item.tags?.join(" · ") || "Website Build"}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 font-medium ${numColor} group-hover:text-[#F5F1EC] transition-colors shrink-0`}>
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}

          {filteredPortfolio.length === 1 && activeTag === "All" && (
            <Link
              to="/contact"
              className="group bg-[#F2DFE1] border border-[#C9727B]/35 border-t-4 border-t-[#586F61] overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg"
            >
              <div className="p-3 sm:p-4 pb-0">
                <div className="w-full aspect-[4/3] overflow-hidden bg-[#DDD4C9]">
                  <img
                    src={IMG_TIMBER_COTTAGES}
                    alt="Traditional whitewashed and Suffolk pink timber cottages"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#55504B]">
                  <span className="text-[#586F61] font-semibold tabular-nums">02</span>
                  <span>Availability Open</span>
                </div>
                <p className="font-[Archivo] text-2xl font-semibold tracking-[-0.02em] text-[#1B1F23]">
                  Your business could be next.
                </p>
                <div className="pt-3 border-t border-[#1B1F23]/10 flex items-center justify-between text-xs font-semibold text-[#A8535D]">
                  <span>Start a project</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>

      {/* Closing CTA Banner */}
      <section className="w-full suffolk-dawn-gradient text-[#F5F1EC] px-5 sm:px-8 lg:px-12 py-14 sm:py-18">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-[Archivo] text-3xl sm:text-4xl font-medium uppercase tracking-[-0.03em]">
              Want results like these?
            </h2>
            <p className="text-sm sm:text-base text-[#F5F1EC]/88">
              Let&apos;s plan a clean, fast website tailored to your Suffolk business.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#F5F1EC] hover:bg-[#14191F] text-[#14191F] hover:text-[#F5F1EC] text-sm font-semibold px-7 py-3.5 transition-colors w-fit whitespace-nowrap"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14191F]/85 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F5F1EC] text-[#1B1F23] border-t-4 border-t-[#C85A32] border border-[#1B1F23]/15 p-6 sm:p-10 max-w-2xl w-full shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto my-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 w-9 h-9 bg-[#14191F] hover:bg-[#C85A32] text-[#F5F1EC] transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
                Project Spotlight
              </span>

              <h2 className="font-[Archivo] text-3xl sm:text-4xl font-semibold tracking-[-0.03em] pr-12 text-[#1B1F23]">
                {selectedProject.title}
              </h2>

              <div className="w-full aspect-[16/10] border border-[#1B1F23]/15 overflow-hidden bg-[#EBE4DC]">
                <PortfolioThumbnail
                  item={selectedProject}
                  interactive={true}
                  className="w-full h-full"
                />
              </div>

              <p className="text-base leading-relaxed text-[#55504B]">
                {selectedProject.description}
              </p>

              {selectedProject.tags && (
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#C85A32]">
                  {selectedProject.tags.join(" · ")}
                </div>
              )}

              <div className="pt-6 border-t border-[#1B1F23]/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                {isSafeExternalUrl(selectedProject.link) ? (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#C85A32] hover:bg-[#A94825] text-white px-7 py-3.5 text-sm font-semibold transition-colors"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="font-mono text-xs uppercase tracking-widest text-[#55504B]">
                    Client Website Launched
                  </span>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-sm font-medium text-[#55504B] hover:text-[#1B1F23] cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

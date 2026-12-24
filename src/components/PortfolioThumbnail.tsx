import React, { useEffect, useMemo, useRef, useState } from "react";

export interface PortfolioThumbnailItem {
  title: string;
  imageUrl?: string;
  thumbnailHtml?: string;
  thumbnailMode?: "image" | "html" | "url";
  thumbnailScaleDesktop?: boolean;
}

interface PortfolioThumbnailProps {
  item: PortfolioThumbnailItem;
  className?: string;
  interactive?: boolean;
  showFallbackLabel?: boolean;
}

const SAFE_IMAGE_DATA_RE = /^data:image\/(png|jpe?g|webp|gif|avif|svg\+xml)(;charset=[^;,]+)?(;base64)?,/i;

export function isSafeImageSrc(src?: string): boolean {
  if (!src) return false;
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (SAFE_IMAGE_DATA_RE.test(trimmed)) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isSafeExternalUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function looksLikeHtmlSnippet(value?: string): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (SAFE_IMAGE_DATA_RE.test(trimmed)) return false;
  return /<!doctype\s+html|<html[\s>]|<svg[\s>]|<div[\s>]|<section[\s>]|<main[\s>]|<style[\s>]|<img[\s>]|<iframe[\s>]/i.test(
    trimmed
  );
}

function buildSrcDoc(rawHtml: string, scaleDesktop: boolean): string {
  const trimmed = rawHtml.trim();
  const isFullDocument = /<!doctype\s+html|<html[\s>]/i.test(trimmed);

  if (isFullDocument) {
    return trimmed;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: ${scaleDesktop ? "hidden" : "auto"};
    background: #FFFFFF;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  img, svg {
    max-width: 100%;
  }
</style>
</head>
<body>${trimmed}</body>
</html>`;
}

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

function SandboxedHtmlFrame({
  html,
  title,
  interactive,
  scaleDesktop,
}: {
  html: string;
  title: string;
  interactive: boolean;
  scaleDesktop: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);

  useEffect(() => {
    if (!scaleDesktop) return;
    const node = containerRef.current;
    if (!node) return;

    const updateScale = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nextScale = Math.max(rect.width / DESKTOP_WIDTH, rect.height / DESKTOP_HEIGHT);
        setScale(nextScale);
      }
    };

    updateScale();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateScale);
      observer.observe(node);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [scaleDesktop]);

  const srcDoc = useMemo(() => buildSrcDoc(html, scaleDesktop), [html, scaleDesktop]);

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-white">
      {scaleDesktop ? (
        <div
          style={{
            width: DESKTOP_WIDTH,
            height: DESKTOP_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className="absolute top-0 left-0"
        >
          <iframe
            title={`${title} preview`}
            srcDoc={srcDoc}
            sandbox="allow-scripts"
            loading="lazy"
            scrolling={interactive ? "yes" : "no"}
            className={`w-full h-full border-0 bg-white ${
              interactive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          />
        </div>
      ) : (
        <iframe
          title={`${title} preview`}
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          loading="lazy"
          scrolling={interactive ? "yes" : "no"}
          className={`w-full h-full border-0 bg-white ${
            interactive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        />
      )}
    </div>
  );
}

export function PortfolioThumbnail({
  item,
  className = "",
  interactive = false,
  showFallbackLabel = true,
}: PortfolioThumbnailProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const trimmedImage = item.imageUrl?.trim() || "";
  const trimmedHtml = item.thumbnailHtml?.trim() || "";

  // Reset image error state if URL changes
  useEffect(() => {
    setImgFailed(false);
  }, [trimmedImage]);

  // Support legacy items where the user pasted HTML/SVG directly into imageUrl
  const effectiveHtml =
    trimmedHtml || (looksLikeHtmlSnippet(trimmedImage) ? trimmedImage : "");

  const preferHtml =
    item.thumbnailMode === "html"
      ? Boolean(effectiveHtml)
      : Boolean(trimmedHtml && (!trimmedImage || !isSafeImageSrc(trimmedImage)));

  const canShowImage =
    !preferHtml &&
    Boolean(trimmedImage) &&
    !looksLikeHtmlSnippet(trimmedImage) &&
    isSafeImageSrc(trimmedImage) &&
    !imgFailed;

  const shouldScaleDesktop =
    item.thumbnailScaleDesktop !== undefined
      ? item.thumbnailScaleDesktop
      : /<!doctype\s+html|<html[\s>]/i.test(effectiveHtml);

  const initials = (item.title || "GS")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();

  return (
    <div className={`relative overflow-hidden bg-[#EBE4DC] ${className}`}>
      {preferHtml && effectiveHtml ? (
        <SandboxedHtmlFrame
          html={effectiveHtml}
          title={item.title}
          interactive={interactive}
          scaleDesktop={shouldScaleDesktop}
        />
      ) : canShowImage ? (
        <img
          src={trimmedImage}
          alt={item.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      ) : effectiveHtml ? (
        <SandboxedHtmlFrame
          html={effectiveHtml}
          title={item.title}
          interactive={interactive}
          scaleDesktop={shouldScaleDesktop}
        />
      ) : (
        <div className="w-full h-full bg-[#14191F] text-[#F5F1EC] flex flex-col items-center justify-center p-6 select-none relative">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(224,142,109,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(224,142,109,0.28) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <span className="relative font-[Archivo] font-semibold text-4xl sm:text-5xl tracking-[-0.03em] text-[#E08E6D]">
            {initials || "GS"}
          </span>
          {showFallbackLabel && (
            <span className="relative font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F1EC]/70 mt-2 text-center truncate max-w-full">
              {item.title || "Project Preview"}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

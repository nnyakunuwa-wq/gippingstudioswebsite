import React, { useEffect, useRef, useState } from "react";
import { Crop, Minus, Plus, RotateCcw, X, Check } from "lucide-react";

const MAX_DATA_URL_BYTES = 450000;

interface AspectOption {
  label: string;
  ratio: number;
  hint?: string;
}

const ASPECT_OPTIONS: AspectOption[] = [
  { label: "16:10", ratio: 16 / 10, hint: "Best fit" },
  { label: "16:9", ratio: 16 / 9 },
  { label: "4:3", ratio: 4 / 3 },
  { label: "1:1", ratio: 1 },
];

interface PortfolioImageCropperProps {
  src: string;
  fileName?: string;
  onCancel: () => void;
  onConfirm: (result: { dataUrl: string; approxKb: number }) => void;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

export function PortfolioImageCropper({
  src,
  fileName,
  onCancel,
  onConfirm,
}: PortfolioImageCropperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; startOx: number; startOy: number } | null>(null);

  const [natSize, setNatSize] = useState<{ w: number; h: number } | null>(null);
  const [viewSize, setViewSize] = useState<{ w: number; h: number }>({ w: 640, h: 400 });
  const [aspectIdx, setAspectIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const aspect = ASPECT_OPTIONS[aspectIdx];

  // Load natural image dimensions
  useEffect(() => {
    setError(null);
    const img = new Image();
    if (!src.startsWith("data:")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => {
      imgRef.current = img;
      setNatSize({ w: img.naturalWidth || img.width, h: img.naturalHeight || img.height });
      setZoom(1);
      setOffset({ x: 0, y: 0 });
    };
    img.onerror = () => {
      setError("Could not load that image for cropping. If it is from another website, drag and drop the screenshot instead.");
    };
    img.src = src;
  }, [src]);

  // Measure rendered crop frame
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const measure = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewSize({ w: rect.width, h: rect.height });
      }
    };
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(measure);
      observer.observe(node);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [aspectIdx]);

  const baseScale = natSize
    ? Math.max(viewSize.w / natSize.w, viewSize.h / natSize.h)
    : 1;
  const effectiveScale = baseScale * zoom;
  const drawW = natSize ? natSize.w * effectiveScale : 0;
  const drawH = natSize ? natSize.h * effectiveScale : 0;
  const maxOx = Math.max(0, (drawW - viewSize.w) / 2);
  const maxOy = Math.max(0, (drawH - viewSize.h) / 2);

  // Re-clamp offset whenever zoom/view/aspect changes
  useEffect(() => {
    setOffset((prev) => ({
      x: clamp(prev.x, -maxOx, maxOx),
      y: clamp(prev.y, -maxOy, maxOy),
    }));
  }, [maxOx, maxOy]);

  // Escape closes modal cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!natSize) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startOx: offset.x,
      startOy: offset.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: clamp(dragStartRef.current.startOx + dx, -maxOx, maxOx),
      y: clamp(dragStartRef.current.startOy + dy, -maxOy, maxOy),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer already released
      }
      dragStartRef.current = null;
      setIsDragging(false);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const step = e.deltaY < 0 ? 0.12 : -0.12;
    setZoom((z) => clamp(Number((z + step).toFixed(2)), 1, 3.5));
  };

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleConfirm = async () => {
    if (!natSize || !imgRef.current) return;
    setExporting(true);
    setError(null);

    try {
      const img = imgRef.current;
      const srcW = viewSize.w / effectiveScale;
      const srcH = viewSize.h / effectiveScale;
      const srcX = clamp((natSize.w - srcW) / 2 - offset.x / effectiveScale, 0, Math.max(0, natSize.w - srcW));
      const srcY = clamp((natSize.h - srcH) / 2 - offset.y / effectiveScale, 0, Math.max(0, natSize.h - srcH));

      // Iteratively scale & compress so it fits comfortably in Firestore
      const attempts: Array<{ maxWidth: number; quality: number; mime: string }> = [
        { maxWidth: 1200, quality: 0.85, mime: "image/webp" },
        { maxWidth: 1000, quality: 0.8, mime: "image/webp" },
        { maxWidth: 800, quality: 0.74, mime: "image/webp" },
        { maxWidth: 800, quality: 0.72, mime: "image/jpeg" },
        { maxWidth: 640, quality: 0.65, mime: "image/jpeg" },
      ];

      for (const { maxWidth, quality, mime } of attempts) {
        const outW = Math.max(1, Math.min(maxWidth, Math.round(srcW)));
        const outH = Math.max(1, Math.round(outW / aspect.ratio));

        const canvas = document.createElement("canvas");
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Browser canvas is unavailable.");

        if (mime === "image/jpeg") {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, outW, outH);
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, outW, outH);

        const candidate = canvas.toDataURL(mime, quality);
        if (candidate.length <= MAX_DATA_URL_BYTES) {
          onConfirm({
            dataUrl: candidate,
            approxKb: Math.round((candidate.length * 0.75) / 1024),
          });
          return;
        }
      }

      throw new Error("Cropped image is still too large. Try zooming out slightly or using a smaller screenshot.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not crop that image.");
      setExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#0D0D0D]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl bg-white border border-[#0D0D0D] shadow-2xl flex flex-col max-h-[92vh] overflow-y-auto my-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#0D0D0D] bg-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 bg-[#C85A32] text-white flex items-center justify-center shrink-0">
              <Crop className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="font-[Archivo] font-semibold uppercase tracking-tight text-base sm:text-lg text-[#1B1F23]">
                Crop Thumbnail
              </h3>
              <p className="text-xs text-[#55504B] truncate">
                {fileName ? `${fileName} · ` : ""}Drag to reposition, scroll or slide to zoom.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close cropper"
            className="w-9 h-9 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Aspect Ratio Bar */}
        <div className="px-5 py-3 border-b border-[#0D0D0D]/15 bg-[#F7FAFE] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525B] mr-1">
              Ratio
            </span>
            {ASPECT_OPTIONS.map((opt, idx) => {
              const active = idx === aspectIdx;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    setAspectIdx(idx);
                    setOffset({ x: 0, y: 0 });
                  }}
                  className={`px-3 py-1 text-xs font-mono border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0D0D0D] text-white border-[#0D0D0D]"
                      : "bg-white text-[#0D0D0D] border-[#0D0D0D]/20 hover:border-[#2B8AE8]"
                  }`}
                >
                  {opt.label}
                  {opt.hint ? ` (${opt.hint})` : ""}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#52525B] hover:text-[#0D0D0D] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Crop Viewport */}
        <div className="p-5 sm:p-6 bg-[#111111] flex items-center justify-center">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            style={{ aspectRatio: String(aspect.ratio) }}
            className={`relative w-full max-w-[640px] max-h-[52vh] overflow-hidden bg-[#0D0D0D] border-2 border-white select-none touch-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {natSize && (
              <img
                src={src}
                alt="Crop preview"
                draggable={false}
                style={{
                  width: drawW,
                  height: drawH,
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px)`,
                }}
                className="absolute max-w-none max-h-none pointer-events-none select-none"
              />
            )}

            {/* Rule-of-thirds grid overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-y-0 left-1/3 w-px bg-white/35" />
              <div className="absolute inset-y-0 left-2/3 w-px bg-white/35" />
              <div className="absolute inset-x-0 top-1/3 h-px bg-white/35" />
              <div className="absolute inset-x-0 top-2/3 h-px bg-white/35" />
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#C85A32]" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#C85A32]" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#C85A32]" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#C85A32]" />
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-5 mt-4 p-3 border border-red-300 bg-red-50 text-red-700 text-xs">
            {error}
          </div>
        )}

        {/* Controls Footer */}
        <div className="px-5 py-4 border-t border-[#0D0D0D] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-grow max-w-xs">
            <button
              type="button"
              onClick={() => setZoom((z) => clamp(Number((z - 0.15).toFixed(2)), 1, 3.5))}
              aria-label="Zoom out"
              className="w-8 h-8 border border-[#0D0D0D]/25 hover:border-[#0D0D0D] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="range"
              min={1}
              max={3.5}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              aria-label="Zoom level"
              className="w-full accent-[#2B8AE8] cursor-pointer"
            />
            <button
              type="button"
              onClick={() => setZoom((z) => clamp(Number((z + 0.15).toFixed(2)), 1, 3.5))}
              aria-label="Zoom in"
              className="w-8 h-8 border border-[#0D0D0D]/25 hover:border-[#0D0D0D] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-xs tabular-nums text-[#52525B] w-10 text-right shrink-0">
              {zoom.toFixed(1)}x
            </span>
          </div>

          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 border border-[#0D0D0D] text-xs font-bold uppercase tracking-[0.12em] text-[#0D0D0D] hover:bg-[#F7FAFE] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!natSize || exporting}
              onClick={() => void handleConfirm()}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0D0D0D] hover:bg-[#2B8AE8] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{exporting ? "Cropping..." : "Use Cropped Image"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

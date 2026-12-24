import React, { useRef, useState } from "react";
import { Upload, Code2, Link2, Trash2, AlertCircle, CheckCircle2, Crop } from "lucide-react";
import {
  PortfolioThumbnail,
  isSafeImageSrc,
  looksLikeHtmlSnippet,
} from "./PortfolioThumbnail";
import { PortfolioImageCropper } from "./PortfolioImageCropper";

export interface ThumbnailValue {
  imageUrl: string;
  thumbnailHtml: string;
  thumbnailMode: "image" | "html" | "url";
  thumbnailScaleDesktop: boolean;
}

interface PortfolioThumbnailInputProps {
  title: string;
  value: ThumbnailValue;
  onChange: (next: ThumbnailValue) => void;
}

const MAX_HTML_CHARS = 350000;
const MAX_DATA_URL_BYTES = 450000;

async function compressImageToDataUrl(file: File): Promise<{ dataUrl: string; approxKb: number }> {
  // For SVG files, keep clean text if small enough (avoid corrupting vector via canvas)
  if (file.type === "image/svg+xml") {
    if (file.size > MAX_DATA_URL_BYTES) {
      throw new Error("SVG file is too large. Please keep SVG files under 350 KB.");
    }
    const text = await file.text();
    const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
    if (encoded.length > MAX_DATA_URL_BYTES) {
      throw new Error("SVG file is too large after encoding.");
    }
    return { dataUrl: encoded, approxKb: Math.round(encoded.length / 1024) };
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read that image file."));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("That file could not be decoded as an image."));
    el.src = rawDataUrl;
  });

  // Iteratively scale & compress so it always fits comfortably inside a Firestore document
  const attempts: Array<{ maxDim: number; quality: number; mime: string }> = [
    { maxDim: 1200, quality: 0.84, mime: "image/webp" },
    { maxDim: 1000, quality: 0.78, mime: "image/webp" },
    { maxDim: 800, quality: 0.72, mime: "image/webp" },
    { maxDim: 800, quality: 0.7, mime: "image/jpeg" },
    { maxDim: 640, quality: 0.62, mime: "image/jpeg" },
  ];

  for (const { maxDim, quality, mime } of attempts) {
    const ratio = Math.min(1, maxDim / Math.max(img.width, img.height, 1));
    const width = Math.max(1, Math.round(img.width * ratio));
    const height = Math.max(1, Math.round(img.height * ratio));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Browser canvas is unavailable.");

    if (mime === "image/jpeg") {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(img, 0, 0, width, height);

    const candidate = canvas.toDataURL(mime, quality);
    if (candidate.length <= MAX_DATA_URL_BYTES) {
      return { dataUrl: candidate, approxKb: Math.round((candidate.length * 0.75) / 1024) };
    }
  }

  throw new Error("Image is still too large after compressing. Try a smaller screenshot.");
}

export function PortfolioThumbnailInput({
  title,
  value,
  onChange,
}: PortfolioThumbnailInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "error" | "ok"; text: string } | null>(null);
  const [cropSource, setCropSource] = useState<{ src: string; fileName?: string } | null>(null);
  const [originalImageSrc, setOriginalImageSrc] = useState<{ src: string; fileName?: string } | null>(null);

  const mode = value.thumbnailMode || (value.thumbnailHtml ? "html" : "image");

  const setMode = (nextMode: "image" | "html" | "url") => {
    setFeedback(null);
    onChange({ ...value, thumbnailMode: nextMode });
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFeedback({ type: "error", text: "Please drop a PNG, JPG, WebP, GIF, or SVG image." });
      return;
    }

    setProcessing(true);
    setFeedback(null);
    try {
      // Keep SVG vector format directly without raster cropping
      if (file.type === "image/svg+xml") {
        const { dataUrl, approxKb } = await compressImageToDataUrl(file);
        onChange({
          ...value,
          imageUrl: dataUrl,
          thumbnailMode: "image",
        });
        setOriginalImageSrc(null);
        setFeedback({
          type: "ok",
          text: `Ready: ${file.name} (vector SVG, ~${approxKb} KB).`,
        });
        return;
      }

      const rawDataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("Could not read that image file."));
        reader.readAsDataURL(file);
      });

      setOriginalImageSrc({ src: rawDataUrl, fileName: file.name });
      setCropSource({ src: rawDataUrl, fileName: file.name });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Could not process that image.",
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleFile(file);
      return;
    }

    const droppedText = e.dataTransfer.getData("text/plain")?.trim();
    if (droppedText) {
      if (looksLikeHtmlSnippet(droppedText)) {
        onChange({
          ...value,
          thumbnailHtml: droppedText,
          thumbnailMode: "html",
          thumbnailScaleDesktop: /<!doctype\s+html|<html[\s>]/i.test(droppedText),
        });
        setFeedback({ type: "ok", text: "Detected HTML code and switched to HTML preview." });
      } else if (isSafeImageSrc(droppedText)) {
        onChange({
          ...value,
          imageUrl: droppedText,
          thumbnailMode: "url",
        });
        setFeedback({ type: "ok", text: "Added dropped image URL." });
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          void handleFile(file);
          return;
        }
      }
    }
  };

  const handleUrlChange = (raw: string) => {
    setFeedback(null);
    if (looksLikeHtmlSnippet(raw)) {
      onChange({
        ...value,
        thumbnailHtml: raw,
        thumbnailMode: "html",
        thumbnailScaleDesktop: /<!doctype\s+html|<html[\s>]/i.test(raw),
      });
      setFeedback({
        type: "ok",
        text: "Detected HTML code, switched to the HTML Code tab automatically.",
      });
      return;
    }
    onChange({
      ...value,
      imageUrl: raw,
      thumbnailMode: "url",
    });
  };

  const handleHtmlChange = (raw: string) => {
    if (raw.length > MAX_HTML_CHARS) {
      setFeedback({
        type: "error",
        text: `HTML snippet is over ${Math.round(MAX_HTML_CHARS / 1000)} KB. Please trim embedded images or unused code.`,
      });
      return;
    }
    setFeedback(null);
    onChange({
      ...value,
      thumbnailHtml: raw,
      thumbnailMode: "html",
    });
  };

  const clearCurrent = () => {
    setFeedback(null);
    if (mode === "html") {
      onChange({ ...value, thumbnailHtml: "" });
    } else {
      setOriginalImageSrc(null);
      onChange({ ...value, imageUrl: "" });
    }
  };

  const canCropCurrent =
    mode !== "html" &&
    Boolean(value.imageUrl.trim()) &&
    !value.imageUrl.startsWith("data:image/svg+xml") &&
    isSafeImageSrc(value.imageUrl);

  const hasPreviewContent =
    (mode === "html" && Boolean(value.thumbnailHtml.trim())) ||
    (mode !== "html" && Boolean(value.imageUrl.trim()));

  return (
    <div
      className="border border-foreground/20 bg-surface p-4 space-y-4"
      onPaste={handlePaste}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-widest font-bold text-foreground">
          Project Thumbnail
        </span>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "image" as const, label: "Drop Image", icon: Upload },
            { id: "html" as const, label: "HTML Code", icon: Code2 },
            { id: "url" as const, label: "Image URL", icon: Link2 },
          ].map(({ id, label, icon: Icon }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0D0D0D] text-white border-[#0D0D0D]"
                    : "bg-white text-[#0D0D0D] border-foreground/20 hover:border-[#2B8AE8] hover:text-[#2B8AE8]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode Content */}
      {mode === "image" && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`border-2 border-dashed p-6 text-center cursor-pointer transition-colors ${
            dragging
              ? "border-[#C85A32] bg-[#C85A32]/10"
              : "border-foreground/25 hover:border-[#C85A32] bg-[#F5F1EC]"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
            className="hidden"
            onChange={(e) => {
              void handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <Upload className="w-6 h-6 mx-auto text-[#2B8AE8] mb-2" />
          <p className="text-sm font-semibold text-[#0D0D0D]">
            {processing
              ? "Optimising image..."
              : "Drag & drop a screenshot here, click to browse, or paste (Ctrl/Cmd+V)"}
          </p>
          <p className="text-xs text-[#52525B] mt-1">
            PNG, JPG, WebP, GIF, or SVG. Images are automatically resized to save reliably.
          </p>
        </div>
      )}

      {mode === "html" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52525B]">
            <span>
              Paste HTML, CSS, SVG, or a full landing page snippet. It renders safely inside an isolated frame.
            </span>
            <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-[#0D0D0D] shrink-0">
              <input
                type="checkbox"
                checked={value.thumbnailScaleDesktop}
                onChange={(e) =>
                  onChange({ ...value, thumbnailScaleDesktop: e.target.checked, thumbnailMode: "html" })
                }
                className="accent-[#2B8AE8]"
              />
              <span>Scale as desktop site (1280px)</span>
            </label>
          </div>
          <textarea
            value={value.thumbnailHtml}
            onChange={(e) => handleHtmlChange(e.target.value)}
            rows={7}
            spellCheck={false}
            placeholder={`Paste HTML or SVG code here, e.g.\n<div style="height:100%;display:grid;place-items:center;background:#0D0D0D;color:#fff;font-family:sans-serif;">\n  <h1>Fox Yard Studio</h1>\n</div>`}
            className="w-full border border-foreground/20 p-3 bg-white font-mono text-xs leading-relaxed focus:outline-none focus:border-[#2B8AE8]"
          />
          <div className="flex items-center justify-between text-[11px] font-mono text-[#52525B]">
            <span>
              {Math.round((value.thumbnailHtml.length / 1024) * 10) / 10} KB /{" "}
              {Math.round(MAX_HTML_CHARS / 1024)} KB
            </span>
            <span>Scripts run isolated with zero access to admin data.</span>
          </div>
        </div>
      )}

      {mode === "url" && (
        <div className="space-y-2">
          <input
            type="text"
            value={value.imageUrl.startsWith("data:") ? "" : value.imageUrl}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="https://example.com/screenshot.png (or paste HTML code)"
            className="w-full border border-foreground/20 p-3 bg-white text-sm focus:outline-none focus:border-[#2B8AE8]"
          />
          <p className="text-xs text-[#52525B]">
            Tip: Some websites block hotlinking image URLs. Drag &amp; drop a screenshot instead for guaranteed reliability.
          </p>
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`flex items-start gap-2 text-xs p-2.5 border ${
            feedback.type === "error"
              ? "border-red-300 bg-red-50 text-red-700"
              : "border-emerald-300 bg-emerald-50 text-emerald-800"
          }`}
        >
          {feedback.type === "error" ? (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Live Preview */}
      <div className="space-y-2 pt-2 border-t border-foreground/10">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525B]">
            Live Thumbnail Preview
          </span>
          {hasPreviewContent && (
            <div className="flex items-center gap-3">
              {canCropCurrent && (
                <button
                  type="button"
                  onClick={() =>
                    setCropSource(
                      originalImageSrc || {
                        src: value.imageUrl,
                      }
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#2B8AE8] hover:opacity-75 cursor-pointer"
                >
                  <Crop className="w-3.5 h-3.5" />
                  <span>Crop</span>
                </button>
              )}
              <button
                type="button"
                onClick={clearCurrent}
                className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-red-600 hover:opacity-75 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          )}
        </div>
        <div className="max-w-md border border-[#0D0D0D]">
          <PortfolioThumbnail
            item={{
              title: title || "Preview",
              imageUrl: value.imageUrl,
              thumbnailHtml: value.thumbnailHtml,
              thumbnailMode: mode,
              thumbnailScaleDesktop: value.thumbnailScaleDesktop,
            }}
            className="w-full aspect-[16/10]"
          />
        </div>
      </div>

      {/* Interactive Crop Modal */}
      {cropSource && (
        <PortfolioImageCropper
          src={cropSource.src}
          fileName={cropSource.fileName}
          onCancel={() => setCropSource(null)}
          onConfirm={({ dataUrl, approxKb }) => {
            const label = cropSource.fileName ? `Cropped ${cropSource.fileName}` : "Cropped image ready";
            setCropSource(null);
            onChange({
              ...value,
              imageUrl: dataUrl,
              thumbnailMode: "image",
            });
            setFeedback({
              type: "ok",
              text: `${label} (~${approxKb} KB for fast loading).`,
            });
          }}
        />
      )}
    </div>
  );
}

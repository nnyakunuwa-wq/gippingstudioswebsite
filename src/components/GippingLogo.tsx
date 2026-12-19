import React from "react";

interface GippingLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  variant?: "amber" | "white" | "navy" | "dark" | "light" | "cobalt";
}

export function GippingLogo({
  className = "",
  size = 34,
  showText = false,
  variant = "dark",
}: GippingLogoProps) {
  const isLight = variant === "white" || variant === "light";
  const isCobalt = variant === "cobalt" || variant === "amber";

  if (showText) {
    const heightPx = size ? Math.min(Math.max(size, 24), 44) : 32;
    const src = isLight
      ? "/assets/gipping-studios-logo-obsidian.png"
      : isCobalt
      ? "/assets/gipping-studios-logo-cobalt.png"
      : "/assets/gipping-studios-logo-white-bg.png";

    return (
      <div className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src={src}
          alt="Gipping Studios"
          style={{ height: heightPx }}
          className="w-auto object-contain transition-opacity duration-200 hover:opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center ${className}`}>
      <div
        style={{ width: size, height: size }}
        className={`relative flex items-center justify-center flex-shrink-0 font-extrabold tracking-tighter text-xs transition-colors ${
          isLight
            ? "bg-white text-[#0D0D0D]"
            : isCobalt
            ? "bg-[#2B8AE8] text-white"
            : "bg-[#0D0D0D] text-white"
        }`}
      >
        gs
      </div>
    </div>
  );
}

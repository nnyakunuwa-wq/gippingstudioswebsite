import React from "react";

interface GippingLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  variant?: "amber" | "white" | "navy" | "dark" | "light" | "cobalt" | "steel";
}

export function GippingLogo({
  className = "",
  size = 20,
  showText = false,
  variant = "dark",
}: GippingLogoProps) {
  const isLight = variant === "white" || variant === "light";
  const isAccent = variant === "cobalt" || variant === "amber" || variant === "steel";

  if (showText) {
    const heightPx = size ? Math.min(Math.max(size, 14), 32) : 18;
    const src = isLight
      ? "/assets/gipping-studios-logo-white-ink.png"
      : isAccent
      ? "/assets/gipping-studios-logo-cobalt-ink.png"
      : "/assets/gipping-studios-logo-charcoal-ink.png";

    return (
      <div className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src={src}
          alt="Gipping Studios"
          style={{ height: heightPx }}
          className="w-auto object-contain transition-opacity duration-200 hover:opacity-75"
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
            ? "bg-[#F5F1EC] text-[#14191F]"
            : isAccent
            ? "bg-[#C85A32] text-white"
            : "bg-[#1B1F23] text-[#F5F1EC]"
        }`}
      >
        gs
      </div>
    </div>
  );
}

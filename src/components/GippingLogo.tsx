import React from "react";

interface GippingLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  variant?: "amber" | "white" | "navy" | "dark" | "light";
}

export function GippingLogo({ 
  className = "", 
  size = 38, 
  showText = false,
  variant = "dark" 
}: GippingLogoProps) {
  if (showText) {
    const heightPx = size ? Math.min(Math.max(size, 28), 44) : 36;
    const isLight = variant === "white" || variant === "light";
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src="/assets/gipping-studios-logo-tight.png"
          alt="Gipping Studios"
          style={{ height: heightPx }}
          className={`w-auto object-contain transition-opacity hover:opacity-90 ${
            isLight ? "ring-1 ring-white/25" : ""
          }`}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  const isWhite = variant === "white" || variant === "light";
  return (
    <div className={`inline-flex items-center ${className}`}>
      <div 
        style={{ width: size, height: size }} 
        className={`relative flex items-center justify-center flex-shrink-0 font-extrabold tracking-tighter text-sm transition-transform duration-300 hover:scale-105 ${
          isWhite
            ? "bg-white text-[#163237]"
            : "bg-[#163237] text-[#F5F8FF]"
        }`}
      >
        gs
      </div>
    </div>
  );
}

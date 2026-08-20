import React from "react";
import logoImg from "../assets/images/logo.png";

interface GippingLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  variant?: "amber" | "white" | "navy";
}

export function GippingLogo({ 
  className = "", 
  size = 38, 
  showText = false,
  variant = "amber" 
}: GippingLogoProps) {
  if (showText) {
    // Full Image Logo Lockup as provided by user
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src={logoImg}
          alt="Gipping Studios Web Design Agency Logo"
          style={{ height: size ? (size > 40 ? 44 : size) : 40 }}
          className="w-auto max-h-12 object-contain hover:opacity-95 transition-opacity"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Symbol Icon Only Image
  return (
    <div className={`inline-flex items-center ${className}`}>
      <div 
        style={{ width: size, height: size }} 
        className="relative flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-105"
      >
        <img
          src="/favicon.png"
          alt="Gipping Studios Icon Mark"
          style={{ width: size, height: size }}
          className="object-cover rounded-sm border border-amber-500/50 shadow-sm"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}



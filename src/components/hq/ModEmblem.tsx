"use client";

import React from "react";
import { AtmosphereMode } from "@/data/mods";
import { cn } from "@/lib/utils";

export function ModEmblem({
  atmosphere,
  accent,
  secondary,
  codeName,
  className,
}: {
  atmosphere: AtmosphereMode;
  accent: string;
  secondary: string;
  codeName: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded border border-[#c5a059]/30 bg-[#0d0f0e]",
        className
      )}
    >
      {/* Atmosphere background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${accent}, transparent 70%), radial-gradient(circle at 80% 80%, ${secondary}, transparent 65%)`,
        }}
      />
      {atmosphere === "crt" && (
        <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-70" />
      )}
      {atmosphere === "parchment" && (
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(#e6d5b8 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
      )}

      {/* Tactical SVG Crest */}
      <svg
        viewBox="0 0 120 120"
        className="relative z-10 h-4/5 w-4/5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="60,8 106,30 106,76 60,112 14,76 14,30"
          stroke={accent}
          strokeWidth="2.5"
          fill="#111513"
          fillOpacity="0.88"
        />
        <polygon
          points="60,16 98,35 98,72 60,104 22,72 22,35"
          stroke={secondary}
          strokeWidth="1"
          strokeDasharray="4 3"
          opacity="0.7"
        />
        <circle
          cx="60"
          cy="58"
          r="21"
          stroke="#c5a059"
          strokeWidth="1.2"
          opacity="0.75"
        />
        <path
          d="M60 32 L64 52 L84 58 L64 64 L60 84 L56 64 L36 58 L56 52 Z"
          fill={accent}
          fillOpacity="0.85"
          stroke="#e6e2d8"
          strokeWidth="0.9"
        />
      </svg>

      <span className="absolute bottom-1.5 right-2 z-10 font-mono text-[9px] tracking-[0.2em] text-[#c5a059]/80">
        {codeName}
      </span>
    </div>
  );
}

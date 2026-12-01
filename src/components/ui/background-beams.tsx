"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundBeams = ({
  className,
  accentColor = "#c5a059",
}: {
  className?: string;
  accentColor?: string;
}) => {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* Topographic military grid */}
      <div className="absolute inset-0 topo-grid opacity-70" />

      {/* Concentric radar rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {[260, 440, 640, 860].map((size, idx) => (
          <motion.div
            key={size}
            initial={{ opacity: 0.15, scale: 0.96 }}
            animate={{
              opacity: [0.12, 0.24, 0.12],
              scale: [0.98, 1.01, 0.98],
            }}
            transition={{
              duration: 7 + idx * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              width: size,
              height: size,
              borderColor: `${accentColor}26`,
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed"
          />
        ))}

        {/* Sweeping radar beam */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: `conic-gradient(from 0deg, ${accentColor}1c 0deg, transparent 52deg, transparent 360deg)`,
          }}
        />
      </div>

      {/* Diagonal tactical light beams */}
      <svg
        className="absolute inset-0 h-full w-full opacity-35"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hq-beam-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0" />
            <stop offset="50%" stopColor={accentColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.line
          x1="-10%"
          y1="20%"
          x2="110%"
          y2="65%"
          stroke="url(#hq-beam-1)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0.15, 0.55, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.line
          x1="15%"
          y1="-5%"
          x2="85%"
          y2="105%"
          stroke="url(#hq-beam-1)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0.1, 0.4, 0.1] }}
          transition={{
            duration: 11,
            delay: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </svg>

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#0d0f0e]/40 to-[#0d0f0e]" />
    </div>
  );
};

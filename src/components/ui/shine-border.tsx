"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ShineBorderProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
  active?: boolean;
  borderWidth?: number;
}

export function ShineBorder({
  children,
  className,
  color = "#c5a059",
  active = false,
  borderWidth = 1.5,
}: ShineBorderProps) {
  return (
    <div className={cn("relative rounded-md p-[1px] overflow-hidden", className)}>
      {/* Animated rotating conic shine */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{
          duration: active ? 4.5 : 9,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 260deg, ${color} 310deg, #fff3d1 335deg, ${color} 355deg, transparent 360deg)`,
          opacity: active ? 0.95 : 0.32,
          padding: `${borderWidth}px`,
        }}
        className="pointer-events-none absolute -inset-[100%] transition-opacity duration-300"
      />
      <div className="relative z-10 h-full w-full rounded-[calc(0.375rem-1px)] bg-[#161b18]">
        {children}
      </div>
    </div>
  );
}

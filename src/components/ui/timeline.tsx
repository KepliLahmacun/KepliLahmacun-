"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TimelineEntry {
  era: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
  content: React.ReactNode;
}

export const Timeline = ({
  data,
  className,
}: {
  data: TimelineEntry[];
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const updateHeight = () => {
      if (ref.current) {
        setHeight(ref.current.getBoundingClientRect().height);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 70%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  return (
    <div
      ref={containerRef}
      className={cn("w-full relative font-sans", className)}
    >
      <div ref={ref} className="relative max-w-6xl mx-auto pb-12">
        {data.map((item, index) => (
          <div
            key={`${item.era}-${index}`}
            className="flex justify-start pt-10 md:pt-16 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-20 items-center top-28 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-9 w-9 absolute left-3 md:left-3 rounded-full bg-[#0d0f0e] border border-[#c5a059]/60 flex items-center justify-center shadow-[0_0_15px_rgba(197,160,89,0.2)]">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.accentColor || "#c5a059" }}
                />
              </div>
              <div className="hidden md:block md:pl-16">
                <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#c5a059]">
                  {item.era}
                </span>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-[#f2ede2] mt-1">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="font-typewriter text-xs text-[#949991] mt-1">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="relative pl-16 pr-2 md:pl-4 w-full">
              <div className="md:hidden block mb-3">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#c5a059]">
                  {item.era}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#f2ede2]">
                  {item.title}
                </h3>
              </div>
              {item.content}
            </div>
          </div>
        ))}

        <div
          style={{ height: `${height}px` }}
          className="absolute md:left-7 left-7 top-0 overflow-hidden w-[2px] bg-gradient-to-b from-transparent via-[#c5a059]/20 to-transparent"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-b from-[#c5a059] via-[#e2be76] to-[#8c734b] rounded-full shadow-[0_0_12px_#c5a059]"
          />
        </div>
      </div>
    </div>
  );
};

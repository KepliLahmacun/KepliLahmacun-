"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { HOI4_MODS, Hoi4Mod } from "@/data/mods";
import { Timeline, TimelineEntry } from "@/components/ui/timeline";
import { Button } from "@/components/ui/button";

interface ModTimelineProps {
  onSelectMod: (mod: Hoi4Mod) => void;
  onOpenDossier: (mod: Hoi4Mod) => void;
}

export function ModTimeline({ onSelectMod, onOpenDossier }: ModTimelineProps) {
  const ordered = [...HOI4_MODS].sort(
    (a, b) => a.timelineOrder - b.timelineOrder
  );

  const entries: TimelineEntry[] = ordered.map((mod) => ({
    era: mod.era,
    title: mod.title,
    subtitle: mod.codeName,
    accentColor: mod.theme.accent,
    content: (
      <div
        onMouseEnter={() => onSelectMod(mod)}
        className="rounded-md border border-[#c5a059]/25 bg-[#161b18]/90 p-5 shadow-lg transition-colors hover:border-[#c5a059]/60"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 rounded border"
            style={{
              borderColor: `${mod.theme.accent}66`,
              backgroundColor: mod.theme.surfaceTint,
              color: "#f2ede2",
            }}
          >
            {mod.focusTag}
          </span>
          <span className="font-mono text-[11px] text-[#8c734b]">
            {mod.leaders.length} Lider // {mod.focusTree.nodes.length} Odak Düğümü
          </span>
        </div>

        <p className="font-typewriter text-xs sm:text-sm leading-relaxed text-[#c6c2b6]">
          {mod.summary}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#c5a059]/15 pt-3">
          <span className="font-mono text-[11px] text-[#949991]">
            Manşet: &ldquo;{mod.worldNews.headline.slice(0, 48)}...&rdquo;
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onOpenDossier(mod)}
            className="border-[#c5a059]/40 bg-[#1e2320] text-[#f5efe2] hover:bg-[#c5a059] hover:text-[#0d0f0e] font-headline uppercase tracking-wider text-xs cursor-pointer"
          >
            Karargah Sekmesini Aç
            <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    ),
  }));

  return (
    <section
      id="kronoloji"
      className="relative border-t border-[#c5a059]/20 bg-[#0f1210]/70 py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl mb-6">
        <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#c5a059]">
          // DÖNEMSEL EVREN ÇİZELGESİ
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f5efe2] mt-1">
          1936 Sevr Kırılmasından 12 Eylül 1980&apos;e
        </h2>
      </div>
      <Timeline data={entries} />
    </section>
  );
}

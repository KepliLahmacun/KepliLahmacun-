"use client";

import React, { useState } from "react";
import {
  Newspaper,
  Users,
  GitBranch,
  Map as MapIcon,
  FolderArchive,
  ChevronRight,
} from "lucide-react";
import { Hoi4Mod } from "@/data/mods";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ModEmblem } from "@/components/hq/ModEmblem";
import { FocusTreeCanvas } from "@/components/hq/FocusTreeCanvas";
import { TacticalMapPanel } from "@/components/hq/TacticalMapPanel";

interface ModDetailModalProps {
  mod: Hoi4Mod | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ModDetailModal({ mod, open, onOpenChange }: ModDetailModalProps) {
  const [showMapLayer, setShowMapLayer] = useState(false);

  if (!mod) return null;

  const isCrt = mod.theme.atmosphere === "crt";
  const isParchment = mod.theme.atmosphere === "parchment";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl w-[95vw] max-h-[92vh] bg-[#121614] border border-[#c5a059]/45 text-[#e6e2d8] p-0 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)]">
        {isCrt && (
          <div className="pointer-events-none absolute inset-0 z-30 crt-scanlines opacity-35" />
        )}

        {/* Modal Top Header */}
        <DialogHeader className="border-b border-[#c5a059]/25 bg-[#161b18] px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pr-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge
                  variant="outline"
                  className="font-mono text-[10px] border-[#c5a059]/40 text-[#c5a059]"
                >
                  {mod.codeName}
                </Badge>
                <span className="font-mono text-[11px] text-[#8c734b]">
                  {mod.era} • {mod.version}
                </span>
              </div>
              <DialogTitle className="font-display text-2xl font-bold text-[#f5efe2]">
                {mod.title}
              </DialogTitle>
              <DialogDescription className="font-typewriter text-xs text-[#a7a49a] mt-0.5">
                {mod.subtitle} — Varlık Klasörü: <code>public{mod.assetDir}/</code>
              </DialogDescription>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowMapLayer((prev) => !prev)}
              className="border-[#c5a059]/45 bg-[#1e2320] text-[#f5efe2] hover:bg-[#c5a059] hover:text-[#0d0f0e] font-headline uppercase tracking-wider text-xs cursor-pointer"
            >
              <MapIcon className="mr-1.5 h-3.5 w-3.5" />
              {showMapLayer ? "Harita Katmanını Gizle" : "Harita / Bölge Katmanı"}
            </Button>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(92vh-96px)] px-6 py-5">
          {/* Optional Toggleable Map / Region Panel */}
          {showMapLayer && (
            <div className="mb-6">
              <TacticalMapPanel
                center={mod.mapConfig.center}
                zoom={mod.mapConfig.zoom}
                regions={mod.mapConfig.regions}
                accent={mod.theme.accent}
              />
            </div>
          )}

          <Tabs defaultValue="world-news" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-[#161b18] border border-[#c5a059]/25 p-1 h-auto">
              <TabsTrigger
                value="world-news"
                className="data-[state=active]:bg-[#c5a059] data-[state=active]:text-[#0d0f0e] font-headline uppercase tracking-wider text-xs py-2 cursor-pointer"
              >
                <Newspaper className="mr-1.5 h-3.5 w-3.5" />
                World News &amp; Lore
              </TabsTrigger>
              <TabsTrigger
                value="leaders"
                className="data-[state=active]:bg-[#c5a059] data-[state=active]:text-[#0d0f0e] font-headline uppercase tracking-wider text-xs py-2 cursor-pointer"
              >
                <Users className="mr-1.5 h-3.5 w-3.5" />
                Liderler ({mod.leaders.length})
              </TabsTrigger>
              <TabsTrigger
                value="focus-tree"
                className="data-[state=active]:bg-[#c5a059] data-[state=active]:text-[#0d0f0e] font-headline uppercase tracking-wider text-xs py-2 cursor-pointer"
              >
                <GitBranch className="mr-1.5 h-3.5 w-3.5" />
                Odak Ağacı ({mod.focusTree.nodes.length})
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: HOI4 WORLD NEWS WINDOW */}
            <TabsContent value="world-news" className="mt-5">
              <div
                className={`rounded-md border-2 p-5 sm:p-6 shadow-2xl ${
                  isParchment
                    ? "border-[#8c734b] bg-[#1a1714]"
                    : "border-[#c5a059]/45 bg-[#161a17]"
                }`}
              >
                {/* Newspaper Masthead */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#c5a059]/40 pb-3 mb-4">
                  <span className="font-display text-lg sm:text-xl font-bold tracking-[0.14em] text-[#c5a059]">
                    {mod.worldNews.newspaperName}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#949991]">
                    {mod.worldNews.date}
                  </span>
                </div>

                {/* Headline */}
                <h3 className="font-headline text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#f5efe2] leading-tight">
                  {mod.worldNews.headline}
                </h3>
                <p className="mt-1 font-typewriter text-xs sm:text-sm text-[#c5a059]">
                  {mod.worldNews.subheadline}
                </p>

                {/* Period Visual + Typewriter Lore */}
                <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
                  <ModEmblem
                    atmosphere={mod.theme.atmosphere}
                    accent={mod.theme.accent}
                    secondary={mod.theme.secondary}
                    codeName={mod.codeName}
                    className="h-44 w-full md:col-span-1"
                  />
                  <div className="md:col-span-2 space-y-4">
                    <p className="font-typewriter text-sm leading-relaxed text-[#d8d2c5]">
                      {mod.worldNews.body}
                    </p>
                    <p className="font-typewriter text-xs leading-relaxed text-[#949991] border-l-2 border-[#c5a059]/40 pl-3">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                {/* HOI4 Event Option Button with Stat Tooltip */}
                <div className="mt-6 pt-4 border-t border-[#c5a059]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8c734b]">
                    <FolderArchive className="h-3.5 w-3.5" />
                    Etki önizlemesi için seçenek butonunun üzerine gelin
                  </span>

                  <Tooltip>
                    <TooltipTrigger>
                      <span className="inline-flex items-center justify-between gap-3 rounded border border-[#c5a059]/60 bg-gradient-to-b from-[#252b26] to-[#171b18] px-5 py-2.5 text-left font-typewriter text-xs sm:text-sm text-[#f5efe2] shadow hover:border-[#e2be76] hover:bg-[#2a312b] transition-all cursor-pointer">
                        <span>{mod.worldNews.optionText}</span>
                        <ChevronRight className="h-4 w-4 text-[#c5a059]" />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="border border-[#c5a059]/50 bg-[#0d0f0e] p-3 text-[#e6e2d8]"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#c5a059] mb-1.5">
                        Event Etkileri
                      </p>
                      <ul className="space-y-1 font-typewriter text-xs text-emerald-300">
                        {mod.worldNews.optionEffects.map((eff) => (
                          <li key={eff}>• {eff}</li>
                        ))}
                      </ul>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: LEADERS */}
            <TabsContent value="leaders" className="mt-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mod.leaders.map((leader) => (
                  <div
                    key={leader.id}
                    className="flex gap-4 rounded-md border border-[#c5a059]/30 bg-[#161b18] p-4"
                  >
                    {/* Crisp SVG/CSS Portrait Placeholder */}
                    <div
                      className="relative flex h-28 w-24 shrink-0 flex-col items-center justify-center rounded border border-[#c5a059]/45 bg-[#0d0f0e] overflow-hidden"
                      style={{
                        boxShadow: `inset 0 0 24px ${mod.theme.accent}33`,
                      }}
                    >
                      <span className="font-display text-2xl font-bold text-[#c5a059]">
                        {leader.monogram}
                      </span>
                      <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#8c734b]">
                        PORTRE
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <h4 className="font-display text-lg font-bold text-[#f5efe2]">
                          {leader.name}
                        </h4>
                      </div>
                      <p className="font-headline text-xs uppercase tracking-wider text-[#c5a059]">
                        {leader.title} // {leader.ideology}
                      </p>
                      <p className="mt-2 font-typewriter text-xs leading-relaxed text-[#c6c2b6]">
                        {leader.bio}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {leader.traits.map((trait) => (
                          <Badge
                            key={trait}
                            variant="outline"
                            className="border-[#c5a059]/30 bg-[#1e2320] font-mono text-[10px] text-[#d8d2c5]"
                          >
                            {trait}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* TAB 3: FOCUS TREE */}
            <TabsContent value="focus-tree" className="mt-5">
              <FocusTreeCanvas
                nodes={mod.focusTree.nodes}
                edges={mod.focusTree.edges}
                accent={mod.theme.accent}
              />
            </TabsContent>
          </Tabs>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

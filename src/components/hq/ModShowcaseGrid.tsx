"use client";

import React from "react";
import { FolderOpen, Sparkles } from "lucide-react";
import { HOI4_MODS, Hoi4Mod } from "@/data/mods";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { ShineBorder } from "@/components/ui/shine-border";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ModEmblem } from "@/components/hq/ModEmblem";

interface ModShowcaseGridProps {
  activeModId: string;
  onFocusMod: (mod: Hoi4Mod) => void;
  onOpenDossier: (mod: Hoi4Mod) => void;
}

export function ModShowcaseGrid({
  activeModId,
  onFocusMod,
  onOpenDossier,
}: ModShowcaseGridProps) {
  return (
    <section id="vitrin" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#c5a059]/20 pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#c5a059]">
            // HAREKAT DOSYALARI
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f5efe2] mt-1">
            3D Mod Vitrini
          </h2>
        </div>
        <p className="max-w-md font-typewriter text-xs sm:text-sm text-[#a7a49a]">
          Kartın üzerine gelerek perspektifi inceleyin, atmosferi değiştirmek için
          seçin veya &ldquo;Dosyayı Aç&rdquo; ile World News ve Odak Ağacına girin.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {HOI4_MODS.map((mod) => {
          const isActive = mod.id === activeModId;
          return (
            <div
              key={mod.id}
              onMouseEnter={() => onFocusMod(mod)}
              className="h-full"
            >
              <CardContainer className="h-full">
                <ShineBorder
                  active={isActive}
                  color={isActive ? mod.theme.accent : "#c5a059"}
                  className="h-full"
                >
                  <CardBody className="flex flex-col justify-between p-5 bg-[#161b18] rounded-[calc(0.375rem-2px)] border border-[#c5a059]/15">
                    <div>
                      {/* Top Header */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <CardItem translateZ={25}>
                          <Badge
                            variant="outline"
                            className="font-mono text-[10px] tracking-widest uppercase border-[#c5a059]/35 text-[#c5a059]"
                          >
                            {mod.era}
                          </Badge>
                        </CardItem>
                        <CardItem translateZ={25}>
                          <span
                            className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[10px] uppercase border"
                            style={{
                              borderColor: `${mod.theme.accent}60`,
                              backgroundColor: mod.theme.surfaceTint,
                              color: "#f2ede2",
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: mod.theme.accent }}
                            />
                            {mod.status}
                          </span>
                        </CardItem>
                      </div>

                      {/* Emblem & Visual */}
                      <CardItem translateZ={45} className="w-full mb-4">
                        <ModEmblem
                          atmosphere={mod.theme.atmosphere}
                          accent={mod.theme.accent}
                          secondary={mod.theme.secondary}
                          codeName={mod.codeName}
                          className="h-36 w-full"
                        />
                      </CardItem>

                      {/* Title & Focus Tag */}
                      <CardItem translateZ={35}>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8c734b] mb-1">
                          {mod.focusTag}
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#f5efe2]">
                          {mod.title}
                        </h3>
                        <p className="mt-1 font-headline text-xs tracking-wide uppercase text-[#c5a059]">
                          {mod.subtitle}
                        </p>
                      </CardItem>

                      {/* Summary */}
                      <CardItem translateZ={20}>
                        <p className="mt-3 font-typewriter text-xs leading-relaxed text-[#b5b1a6] line-clamp-3">
                          {mod.summary}
                        </p>
                      </CardItem>
                    </div>

                    {/* Footer Action */}
                    <CardItem
                      translateZ={30}
                      className="mt-5 pt-4 border-t border-[#c5a059]/15 flex items-center justify-between gap-2"
                    >
                      <span className="font-mono text-[11px] text-[#8c734b]">
                        {mod.version}
                      </span>
                      <div className="flex items-center gap-2">
                        {isActive && (
                          <span className="hidden sm:inline-flex items-center text-[10px] font-mono text-[#c5a059]">
                            <Sparkles className="mr-1 h-3 w-3" />
                            ODAKTA
                          </span>
                        )}
                        <Button
                          size="sm"
                          onClick={() => onOpenDossier(mod)}
                          className="bg-[#1e2320] hover:bg-[#c5a059] text-[#f2ede2] hover:text-[#0d0f0e] border border-[#c5a059]/40 font-headline tracking-wider uppercase text-xs cursor-pointer transition-colors"
                        >
                          <FolderOpen className="mr-1.5 h-3.5 w-3.5" />
                          Dosyayı Aç
                        </Button>
                      </div>
                    </CardItem>
                  </CardBody>
                </ShineBorder>
              </CardContainer>
            </div>
          );
        })}
      </div>
    </section>
  );
}

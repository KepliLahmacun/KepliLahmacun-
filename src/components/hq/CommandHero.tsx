"use client";

import React from "react";
import { motion } from "framer-motion";
import { Crosshair, Radio, ShieldAlert, ChevronDown } from "lucide-react";
import { HOI4_MODS, Hoi4Mod } from "@/data/mods";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CommandHeroProps {
  activeMod: Hoi4Mod;
  onSelectMod: (mod: Hoi4Mod) => void;
  onOpenDossier: (mod: Hoi4Mod) => void;
}

export function CommandHero({
  activeMod,
  onSelectMod,
  onOpenDossier,
}: CommandHeroProps) {
  return (
    <section className="relative min-h-[82vh] w-full overflow-hidden border-b border-[#c5a059]/25 pt-10 pb-16 flex flex-col justify-between">
      <BackgroundBeams accentColor={activeMod.theme.accent} />

      {/* Top Military Telemetry Bar */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c5a059]/20 pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#949991]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[#c5a059]">KARARGAH // KOMUTA MERKEZİ</span>
            <span className="hidden sm:inline text-[#5c625b]">|</span>
            <span className="hidden sm:inline">HOI4 MOD KÜLLİYATI</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="px-2 py-0.5 rounded border text-[10px]"
              style={{
                borderColor: `${activeMod.theme.accent}66`,
                backgroundColor: activeMod.theme.surfaceTint,
                color: "#f2ede2",
              }}
            >
              AKTİF ATMOSFER: {activeMod.theme.eraLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-20 mx-auto my-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="mb-4 flex items-center gap-2">
            <Badge
              variant="outline"
              className="border-[#c5a059]/40 bg-[#161b18]/90 font-mono text-[11px] tracking-[0.18em] text-[#c5a059]"
            >
              <Radio className="mr-1.5 h-3 w-3" />
              6 SENARYO // 1936 – 1980
            </Badge>
            <Badge
              variant="outline"
              className="border-[#c5a059]/25 bg-[#1e2320]/70 font-mono text-[11px] text-[#d8d2c5]"
            >
              SEÇİLİ: {activeMod.codeName}
            </Badge>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-wide text-[#f5efe2] sm:text-6xl lg:text-7xl leading-[1.08]">
            TÜRKİYE &amp; ANADOLU
            <span
              className="block mt-1 transition-colors duration-500"
              style={{ color: activeMod.theme.accent === "#7c2d3b" ? "#d97788" : activeMod.theme.accent }}
            >
              STRATEJİ ARŞİVİ
            </span>
          </h1>

          <p className="mt-5 max-w-2xl font-typewriter text-sm sm:text-base leading-relaxed text-[#c6c2b6]">
            Sevr&apos;in parçalanmış haritasında Karadeniz&apos;den yükselen direnişten,
            II. Dünya Savaşı gölge diplomasisine ve 12 Eylül 1980 sıkıyönetim
            kararnamelerine kadar uzanan 6 özgün Hearts of Iron IV modunun
            resmi harekat arşivi.
          </p>

          {/* Quick Jump Mod Buttons */}
          <div className="mt-8">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8c734b]">
              Hızlı Mod Atlama &amp; Atmosfer Kilidi
            </p>
            <div className="flex flex-wrap gap-2">
              {HOI4_MODS.map((mod) => {
                const isSelected = mod.id === activeMod.id;
                return (
                  <button
                    key={mod.id}
                    onClick={() => onSelectMod(mod)}
                    className={`group relative flex items-center gap-2 rounded border px-3 py-2 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#1e2320] text-[#f5efe2] shadow-[0_0_18px_rgba(197,160,89,0.18)]"
                        : "border-[#c5a059]/20 bg-[#121614]/85 text-[#a7a49a] hover:border-[#c5a059]/50 hover:text-[#e6e2d8]"
                    }`}
                    style={{
                      borderColor: isSelected ? mod.theme.accent : undefined,
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                      style={{ backgroundColor: mod.theme.accent }}
                    />
                    <span className="font-headline text-xs tracking-wider uppercase">
                      {mod.title}
                    </span>
                    <span className="font-mono text-[10px] opacity-65">
                      {mod.era}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              onClick={() => onOpenDossier(activeMod)}
              className="bg-[#c5a059] text-[#0d0f0e] hover:bg-[#d8b570] font-headline tracking-wider uppercase px-6 cursor-pointer"
            >
              <Crosshair className="mr-2 h-4 w-4" />
              {activeMod.title} Dosyasını Aç
            </Button>
            <a
              href="#vitrin"
              className="inline-flex items-center gap-2 rounded border border-[#c5a059]/35 bg-[#161b18]/80 px-5 py-2 font-headline text-sm uppercase tracking-wider text-[#e6e2d8] hover:border-[#c5a059] transition-colors"
            >
              <ShieldAlert className="h-4 w-4 text-[#c5a059]" />
              6 Modluk Vitrini İncele
              <ChevronDown className="h-4 w-4 opacity-70" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Corpus Strip */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-[#c5a059]/20 pt-5 font-mono text-xs">
          <div className="bg-[#161b18]/75 border border-[#c5a059]/15 px-3 py-2.5 rounded">
            <span className="block text-[10px] text-[#8c734b]">TOPLAM KÜLLİYAT</span>
            <span className="text-base font-bold text-[#f2ede2]">6 MOD // 14+ ODAK</span>
          </div>
          <div className="bg-[#161b18]/75 border border-[#c5a059]/15 px-3 py-2.5 rounded">
            <span className="block text-[10px] text-[#8c734b]">TARİHSEL KAPSAM</span>
            <span className="text-base font-bold text-[#f2ede2]">1936 – 1980+</span>
          </div>
          <div className="bg-[#161b18]/75 border border-[#c5a059]/15 px-3 py-2.5 rounded">
            <span className="block text-[10px] text-[#8c734b]">SEÇİLİ KOD</span>
            <span className="text-base font-bold text-[#c5a059]">{activeMod.codeName}</span>
          </div>
          <div className="bg-[#161b18]/75 border border-[#c5a059]/15 px-3 py-2.5 rounded">
            <span className="block text-[10px] text-[#8c734b]">DURUM</span>
            <span className="text-base font-bold text-[#f2ede2]">{activeMod.status}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

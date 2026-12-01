"use client";

import React, { useState } from "react";
import { HOI4_MODS, Hoi4Mod } from "@/data/mods";
import { CommandHero } from "@/components/hq/CommandHero";
import { ModShowcaseGrid } from "@/components/hq/ModShowcaseGrid";
import { ModTimeline } from "@/components/hq/ModTimeline";
import { ModDetailModal } from "@/components/hq/ModDetailModal";

export function Hoi4CommandCenter() {
  const [activeMod, setActiveMod] = useState<Hoi4Mod>(HOI4_MODS[0]);
  const [modalMod, setModalMod] = useState<Hoi4Mod | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenDossier = (mod: Hoi4Mod) => {
    setActiveMod(mod);
    setModalMod(mod);
    setModalOpen(true);
  };

  const isCrt = activeMod.theme.atmosphere === "crt";
  const isParchment = activeMod.theme.atmosphere === "parchment";

  return (
    <div className="relative min-h-screen bg-[#0d0f0e] text-[#e6e2d8] transition-colors duration-500">
      {/* Subtle tactical noise overlay */}
      <div className="pointer-events-none fixed inset-0 z-10 hq-noise" />

      {/* Dynamic Era Atmosphere Overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-10 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 15%, ${activeMod.theme.surfaceTint}, transparent 65%)`,
        }}
      />

      {/* 12 Eylül 1980 CRT Scanlines */}
      {isCrt && (
        <div className="pointer-events-none fixed inset-0 z-20 crt-scanlines opacity-30 transition-opacity duration-500" />
      )}

      {/* Sevr'den Doğan Trabzon Parchment Vignette */}
      {isParchment && (
        <div
          className="pointer-events-none fixed inset-0 z-10 opacity-20 transition-opacity duration-500"
          style={{
            boxShadow: "inset 0 0 140px rgba(140, 115, 75, 0.35)",
          }}
        />
      )}

      {/* Main Content */}
      <main className="relative z-20">
        <CommandHero
          activeMod={activeMod}
          onSelectMod={setActiveMod}
          onOpenDossier={handleOpenDossier}
        />

        <ModShowcaseGrid
          activeModId={activeMod.id}
          onFocusMod={setActiveMod}
          onOpenDossier={handleOpenDossier}
        />

        <ModTimeline
          onSelectMod={setActiveMod}
          onOpenDossier={handleOpenDossier}
        />
      </main>

      {/* HQ Footer */}
      <footer className="relative z-20 border-t border-[#c5a059]/25 bg-[#0a0c0b] py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#8c734b]">
          <div>
            KARARGAH // HEARTS OF IRON IV MOD ARŞİVİ — 6 SENARYO KÜLLİYATI
          </div>
          <div className="text-[#949991]">
            VERİ KAYNAĞI: <code className="text-[#c5a059]">src/data/mods.ts</code> •{" "}
            <code className="text-[#c5a059]">public/mods/[slug]/</code>
          </div>
        </div>
      </footer>

      {/* Mod Detail Modal */}
      <ModDetailModal
        mod={modalMod}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}

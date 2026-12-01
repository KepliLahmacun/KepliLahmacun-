"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin, Shield, Factory, Users } from "lucide-react";
import { MapRegionNote } from "@/data/mods";
import { cn } from "@/lib/utils";

interface TacticalMapPanelProps {
  center: [number, number];
  zoom: number;
  regions: MapRegionNote[];
  accent: string;
}

export function TacticalMapPanel({
  center,
  zoom,
  regions,
  accent,
}: TacticalMapPanelProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [selectedRegion, setSelectedRegion] = useState<MapRegionNote | null>(
    regions[0] ?? null
  );
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    setSelectedRegion(regions[0] ?? null);
  }, [regions]);

  useEffect(() => {
    let mapInstance: import("maplibre-gl").Map | null = null;
    let isCancelled = false;

    async function initMap() {
      if (!mapContainerRef.current) return;
      try {
        const maplibregl = await import("maplibre-gl");
        if (isCancelled || !mapContainerRef.current) return;

        const map = new maplibregl.Map({
          container: mapContainerRef.current,
          style: {
            version: 8,
            sources: {
              "carto-dark": {
                type: "raster",
                tiles: [
                  "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
                ],
                tileSize: 256,
                attribution: "© OpenStreetMap © CARTO",
              },
            },
            layers: [
              {
                id: "carto-dark-layer",
                type: "raster",
                source: "carto-dark",
                paint: {
                  "raster-opacity": 0.82,
                  "raster-contrast": 0.15,
                  "raster-saturation": -0.6,
                },
              },
            ],
          },
          center,
          zoom,
          attributionControl: false,
        });
        mapInstance = map;

        map.on("load", () => {
          if (!isCancelled) setMapReady(true);
        });

        regions.forEach((region) => {
          const el = document.createElement("button");
          el.className =
            "h-5 w-5 rounded-full border-2 border-[#0d0f0e] shadow-[0_0_12px_rgba(197,160,89,0.75)] transition-transform hover:scale-125 cursor-pointer";
          el.style.backgroundColor = accent || "#c5a059";
          el.title = region.name;
          el.onclick = () => {
            setSelectedRegion(region);
            map.flyTo({ center: region.coords, zoom: 7, duration: 800 });
          };

          new maplibregl.Marker({ element: el })
            .setLngLat(region.coords)
            .addTo(map);
        });
      } catch {
        setMapReady(false);
      }
    }

    initMap();

    return () => {
      isCancelled = true;
      mapInstance?.remove();
    };
  }, [center, zoom, regions, accent]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 rounded border border-[#c5a059]/30 bg-[#111513] p-3">
      {/* MapLibre Canvas */}
      <div className="relative lg:col-span-3 h-[320px] rounded border border-[#c5a059]/25 bg-[#0d0f0e] overflow-hidden">
        <div ref={mapContainerRef} className="h-full w-full" />
        {!mapReady && (
          <div className="pointer-events-none absolute inset-0 topo-grid flex items-center justify-center bg-[#0d0f0e]/70">
            <span className="font-mono text-xs uppercase tracking-widest text-[#c5a059]">
              Taktik Harita Katmanı Yükleniyor...
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute left-2.5 top-2.5 rounded border border-[#c5a059]/30 bg-[#0d0f0e]/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c5a059]">
          MAPLIBRE GL // BÖLGE İSTİHBARATI
        </div>
      </div>

      {/* Region Notes */}
      <div className="lg:col-span-2 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8c734b]">
            Stratejik Bölgeler ({regions.length})
          </p>
          <div className="flex flex-wrap gap-1.5">
            {regions.map((reg) => {
              const isSelected = selectedRegion?.id === reg.id;
              return (
                <button
                  key={reg.id}
                  onClick={() => setSelectedRegion(reg)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer",
                    isSelected
                      ? "border-[#c5a059] bg-[#1e2320] text-[#f5efe2]"
                      : "border-[#c5a059]/20 bg-[#161b18] text-[#949991] hover:text-[#e6e2d8]"
                  )}
                >
                  <MapPin className="h-3 w-3 text-[#c5a059]" />
                  {reg.name}
                </button>
              );
            })}
          </div>
        </div>

        {selectedRegion && (
          <div className="rounded border border-[#c5a059]/30 bg-[#161b18] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 border-b border-[#c5a059]/15 pb-2">
              <h4 className="font-display text-base font-bold text-[#f5efe2]">
                {selectedRegion.name}
              </h4>
              <span className="font-mono text-[10px] uppercase text-[#c5a059]">
                {selectedRegion.controlStatus}
              </span>
            </div>

            <p className="font-typewriter text-xs leading-relaxed text-[#c6c2b6]">
              {selectedRegion.strategicNote}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
              <div className="flex items-center gap-1.5 rounded bg-[#0d0f0e] px-2.5 py-1.5 border border-[#c5a059]/15">
                <Factory className="h-3.5 w-3.5 text-[#c5a059]" />
                <span className="text-[#d8d2c5]">{selectedRegion.factories}</span>
              </div>
              <div className="flex items-center gap-1.5 rounded bg-[#0d0f0e] px-2.5 py-1.5 border border-[#c5a059]/15">
                <Users className="h-3.5 w-3.5 text-[#c5a059]" />
                <span className="text-[#d8d2c5]">Nüfus: {selectedRegion.manpower}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#8c734b]">
              <Shield className="h-3 w-3" />
              Koordinat: {selectedRegion.coords[1].toFixed(2)}°N,{" "}
              {selectedRegion.coords[0].toFixed(2)}°E
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

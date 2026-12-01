"use client";

import React, { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  NodeProps,
  Node,
  Edge,
} from "@xyflow/react";
import {
  Sword,
  Factory,
  Crown,
  Shield,
  ScrollText,
  Radio,
  Anchor,
  Flame,
  Clock,
} from "lucide-react";
import { FocusNodeData, FocusEdgeData } from "@/data/mods";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ICON_MAP = {
  sword: Sword,
  factory: Factory,
  crown: Crown,
  shield: Shield,
  scroll: ScrollText,
  radio: Radio,
  anchor: Anchor,
  flame: Flame,
};

type CustomFocusNodeData = Record<string, unknown> &
  FocusNodeData & { accent: string };

type CustomFocusNode = Node<CustomFocusNodeData, "hoi4Focus">;

function Hoi4FocusNode({ data }: NodeProps<CustomFocusNode>) {
  const Icon = ICON_MAP[data.icon] || Shield;

  return (
    <Tooltip>
      <TooltipTrigger>
        <div
          className="group relative w-[205px] rounded border bg-[#161b18] p-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.75)] transition-all hover:scale-[1.03] cursor-pointer"
          style={{ borderColor: `${data.accent}99` }}
        >
          <Handle
            type="target"
            position={Position.Top}
            className="!h-2 !w-2 !bg-[#c5a059] !border-[#0d0f0e]"
          />

          <div className="flex items-start gap-2.5">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#c5a059]/40 bg-[#0d0f0e]"
              style={{ boxShadow: `inset 0 0 12px ${data.accent}33` }}
            >
              <Icon className="h-5 w-5 text-[#c5a059]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#8c734b]">
                  {data.branch}
                </span>
                <span className="inline-flex items-center gap-0.5 font-mono text-[9px] text-[#c5a059]">
                  <Clock className="h-2.5 w-2.5" />
                  {data.days} Gün
                </span>
              </div>
              <p className="mt-0.5 font-headline text-xs font-semibold uppercase tracking-wide text-[#f2ede2] leading-tight">
                {data.title}
              </p>
            </div>
          </div>

          <Handle
            type="source"
            position={Position.Bottom}
            className="!h-2 !w-2 !bg-[#c5a059] !border-[#0d0f0e]"
          />
        </div>
      </TooltipTrigger>
      <TooltipContent
        side="bottom"
        className="max-w-xs border border-[#c5a059]/50 bg-[#0d0f0e] p-3 text-[#e6e2d8] shadow-xl"
      >
        <p className="font-headline text-xs uppercase tracking-wider text-[#c5a059] mb-1">
          Odak Etkisi ({data.days} Gün)
        </p>
        <p className="font-typewriter text-xs leading-relaxed text-[#d8d2c5]">
          {data.effect}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}

const nodeTypes = {
  hoi4Focus: Hoi4FocusNode,
};

interface FocusTreeCanvasProps {
  nodes: FocusNodeData[];
  edges: FocusEdgeData[];
  accent: string;
}

export function FocusTreeCanvas({
  nodes,
  edges,
  accent,
}: FocusTreeCanvasProps) {
  const rfNodes: CustomFocusNode[] = useMemo(
    () =>
      nodes.map((n) => ({
        id: n.id,
        type: "hoi4Focus",
        position: n.position,
        data: { ...n, accent },
      })),
    [nodes, accent]
  );

  const rfEdges: Edge[] = useMemo(
    () =>
      edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: "smoothstep",
        animated: true,
        style: {
          stroke: accent || "#c5a059",
          strokeWidth: 2,
          opacity: 0.8,
        },
      })),
    [edges, accent]
  );

  return (
    <div className="relative h-[420px] w-full rounded border border-[#c5a059]/30 bg-[#0c0e0d] overflow-hidden">
      <div className="pointer-events-none absolute left-3 top-2.5 z-10 rounded border border-[#c5a059]/25 bg-[#161b18]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c5a059]">
        Yakınlaştır / Sürükle • Etki için odakların üzerine gel
      </div>
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.28 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#c5a059" gap={28} size={1} style={{ opacity: 0.14 }} />
        <Controls />
      </ReactFlow>
    </div>
  );
}

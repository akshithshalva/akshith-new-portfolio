import React, { useState } from 'react';
import { ArchitectureNode } from '../types';
import { 
  Layers, 
  Terminal, 
  Cpu, 
  Database, 
  Server, 
  Globe, 
  ArrowDown, 
  ArrowRight,
  Info,
  CheckCircle,
  Activity
} from 'lucide-react';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  overview: string;
  projectName: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ 
  nodes, 
  overview, 
  projectName 
}) => {
  const [activeNodeId, setActiveNodeId] = useState<string>(nodes[0]?.id || '');
  const activeNode = nodes.find(n => n.id === activeNodeId) || nodes[0];

  return (
    <div className="rounded-2xl bg-[#090b11] border border-white/[0.08] p-5 sm:p-6 shadow-xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-white/[0.07]">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Layers className="w-4 h-4" />
          <span>SYSTEM ARCHITECTURE &amp; PIPELINE FLOW</span>
        </div>
        <span className="text-[11px] font-mono text-zinc-300">
          Interactive Node Diagram
        </span>
      </div>

      {/* High-level overview quote */}
      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs sm:text-sm text-zinc-300 mb-6 leading-relaxed">
        <span className="text-cyan-400 font-semibold font-mono mr-1">Architecture Concept:</span>
        {overview}
      </div>

      {/* Nodes Pipeline Flow (Horizontal on lg, Vertical on sm) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {nodes.map((node, index) => {
          const isSelected = activeNode.id === node.id;
          return (
            <div key={node.id} className="relative flex flex-col">
              <button
                id={`diagram-node-${node.id}`}
                onClick={() => setActiveNodeId(node.id)}
                onMouseEnter={() => setActiveNodeId(node.id)}
                className={`w-full p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-950/40 border-cyan-400/50 shadow-lg shadow-cyan-500/10'
                    : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.12]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/50 text-cyan-300 border border-white/[0.06]">
                    Step 0{index + 1}
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                  )}
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight mb-0.5 truncate">
                  {node.title}
                </h4>
                <span className="text-[11px] font-mono text-cyan-400/90 block mb-1.5 truncate">
                  {node.technology}
                </span>
                <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                  {node.purpose}
                </p>
              </button>
            </div>
          );
        })}
      </div>

      {/* Deep-Dive Inspection Panel for Selected Node */}
      {activeNode && (
        <div className="p-4 rounded-xl bg-black/60 border border-cyan-500/30 text-xs font-mono">
          <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-white/[0.08]">
            <div className="flex items-center gap-2 text-cyan-300 font-semibold">
              <Terminal className="w-3.5 h-3.5" />
              <span>NODE INSPECTOR: {activeNode.title.toUpperCase()}</span>
            </div>
            <span className="text-[11px] text-zinc-300">{activeNode.technology}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-zinc-300 font-sans text-xs">
            <div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">
                Role &amp; System Purpose
              </span>
              <p className="text-zinc-300 leading-relaxed bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
                {activeNode.purpose}
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">
                Implementation Details &amp; Contracts
              </span>
              <p className="text-zinc-300 leading-relaxed bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
                {activeNode.details}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

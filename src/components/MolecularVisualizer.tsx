import React, { useState } from 'react';
import { BotanicalSpecimen, ChemicalAtom } from '../types';
import { Atom, Sparkles, Layers, Info, Eye, RotateCw } from 'lucide-react';

interface MolecularVisualizerProps {
  specimen: BotanicalSpecimen;
}

export const MolecularVisualizer: React.FC<MolecularVisualizerProps> = ({ specimen }) => {
  const [hoveredAtom, setHoveredAtom] = useState<ChemicalAtom | null>(null);
  const [showBondGlow, setShowBondGlow] = useState(true);
  const [isRotating, setIsRotating] = useState(false);

  const { atoms, bonds, keyFunctionalGroups } = specimen.chemicalStructure;

  return (
    <div className="bg-[#070A08]/90 border border-[#00FF87]/30 rounded-2xl p-5 shadow-[0_0_25px_rgba(0,255,135,0.15)] relative overflow-hidden">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#0D1F17] text-[#00F0FF] border border-[#00F0FF]/30">
              <Atom className="w-4 h-4 animate-spin-slow" />
            </span>
            <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
              MOLECULAR GEOMETRY VISUALIZER
            </h3>
          </div>
          <p className="text-xs text-[#00F0FF] font-mono mt-0.5">
            Skeletal Structure & Bond Topology: <span className="text-white font-semibold">{specimen.primaryActiveCompound}</span>
          </p>
        </div>

        {/* View Mode Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowBondGlow(!showBondGlow)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition-all flex items-center gap-1.5 ${
              showBondGlow
                ? 'bg-[#00F0FF]/20 text-[#00F0FF] border-[#00F0FF]/50 shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                : 'bg-[#0D1F17] text-gray-400 border-white/10'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>{showBondGlow ? 'Neon Glow ON' : 'Standard'}</span>
          </button>

          <button
            onClick={() => setIsRotating(!isRotating)}
            className={`p-1.5 rounded-lg text-xs font-mono border transition-all ${
              isRotating
                ? 'bg-[#00FF87]/20 text-[#00FF87] border-[#00FF87]/50 shadow-[0_0_10px_rgba(0,255,135,0.2)]'
                : 'bg-[#0D1F17] text-gray-400 border-white/10'
            }`}
            title="Toggle Orbital Rotation"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Chemical SVG Stage */}
      <div className="relative my-4 bg-[#050806] rounded-xl border border-[#00FF87]/20 p-4 min-h-[260px] flex items-center justify-center overflow-hidden">
        
        {/* Cyber Grid Background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#00ff87_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

        <svg
          viewBox="0 0 100 100"
          className={`w-full max-w-[340px] h-[220px] transition-transform duration-700 ${
            isRotating ? 'animate-spin-slow' : ''
          }`}
        >
          <defs>
            {/* Glow Filter for Neon Bonds */}
            <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Render Bonds */}
          {bonds.map((bond) => {
            const fromAtom = atoms.find((a) => a.id === bond.from);
            const toAtom = atoms.find((a) => a.id === bond.to);
            if (!fromAtom || !toAtom) return null;

            const isDouble = bond.type === 'double';
            const isAromatic = bond.type === 'aromatic';

            return (
              <g key={bond.id}>
                {/* Single / Primary Bond */}
                <line
                  x1={fromAtom.x}
                  y1={fromAtom.y}
                  x2={toAtom.x}
                  y2={toAtom.y}
                  stroke={showBondGlow ? '#00FF87' : '#4B5563'}
                  strokeWidth={showBondGlow ? '1.8' : '1.2'}
                  strokeLinecap="round"
                  filter={showBondGlow ? 'url(#neon-glow)' : undefined}
                  className="transition-all duration-300"
                />

                {/* Double / Aromatic Parallel Bond Line */}
                {(isDouble || isAromatic) && (
                  <line
                    x1={fromAtom.x + 2}
                    y1={fromAtom.y + 2}
                    x2={toAtom.x + 2}
                    y2={toAtom.y + 2}
                    stroke={showBondGlow ? '#00F0FF' : '#9CA3AF'}
                    strokeWidth={showBondGlow ? '1.2' : '0.9'}
                    strokeDasharray={isAromatic ? '1.5,1.5' : undefined}
                    strokeLinecap="round"
                    filter={showBondGlow ? 'url(#neon-glow)' : undefined}
                  />
                )}
              </g>
            );
          })}

          {/* Render Atom Nodes */}
          {atoms.map((atom) => {
            const isHovered = hoveredAtom?.id === atom.id;
            let nodeColor = '#00FF87';
            if (atom.element === 'O') nodeColor = '#00F0FF';
            if (atom.element === 'N') nodeColor = '#FF007A';
            if (atom.element === 'NO2') nodeColor = '#FFD700';

            return (
              <g
                key={atom.id}
                className="cursor-pointer group"
                onMouseEnter={() => setHoveredAtom(atom)}
                onMouseLeave={() => setHoveredAtom(null)}
              >
                {/* Outer halo on hover */}
                <circle
                  cx={atom.x}
                  cy={atom.y}
                  r={isHovered ? 5 : 3}
                  fill={nodeColor}
                  opacity={isHovered ? 0.9 : 0.6}
                  filter="url(#neon-glow)"
                  className="transition-all duration-200"
                />

                {/* Core Atom Dot */}
                <circle
                  cx={atom.x}
                  cy={atom.y}
                  r={isHovered ? 2.8 : 1.8}
                  fill="#070A08"
                  stroke={nodeColor}
                  strokeWidth="0.8"
                />

                {/* Atom Symbol Label */}
                <text
                  x={atom.x}
                  y={atom.y - 4}
                  fill={isHovered ? '#FFFFFF' : nodeColor}
                  fontSize="3.2"
                  fontFamily="monospace"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="select-none pointer-events-none"
                >
                  {atom.element}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Hover Atom Info Tooltip */}
        {hoveredAtom && (
          <div className="absolute bottom-3 left-3 bg-[#0D1F17]/95 border border-[#00FF87] p-2.5 rounded-lg text-xs font-mono shadow-xl backdrop-blur-md animate-fade-in">
            <div className="text-[#00FF87] font-bold">
              Atom: {hoveredAtom.label || hoveredAtom.element}
            </div>
            {hoveredAtom.functionalGroup && (
              <div className="text-[#00F0FF] text-[11px] mt-0.5">
                Group: {hoveredAtom.functionalGroup}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Formula & Molecular Specs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-[#0D1F17]/60 border border-white/5">
          <div className="text-gray-400 text-[10px] uppercase">Formula</div>
          <div className="text-[#00FF87] font-bold mt-0.5">{specimen.chemicalFormula}</div>
        </div>

        <div className="p-2.5 rounded-xl bg-[#0D1F17]/60 border border-white/5">
          <div className="text-gray-400 text-[10px] uppercase">Molecular Mass</div>
          <div className="text-[#00F0FF] font-bold mt-0.5">{specimen.molecularWeight}</div>
        </div>

        <div className="p-2.5 rounded-xl bg-[#0D1F17]/60 border border-white/5 col-span-2 sm:col-span-1">
          <div className="text-gray-400 text-[10px] uppercase">Chemical Class</div>
          <div className="text-[#D4AF37] font-bold mt-0.5 truncate">{specimen.chemicalClass}</div>
        </div>
      </div>

      {/* IUPAC Name */}
      <div className="mb-4 p-2.5 rounded-xl bg-[#0D1F17]/40 border border-white/5 font-mono text-xs">
        <span className="text-gray-400 text-[10px] uppercase block">IUPAC Nomenclature</span>
        <span className="text-gray-200 select-all font-mono text-[11px] leading-relaxed break-words">
          {specimen.iupacName}
        </span>
      </div>

      {/* Key Functional Groups Breakdown */}
      <div>
        <h4 className="text-xs font-bold text-gray-300 font-mono uppercase mb-2 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#00FF87]" />
          <span>Functional Group Architecture</span>
        </h4>
        <div className="space-y-2">
          {keyFunctionalGroups.map((group, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-[#0D1F17]/80 border border-white/5 flex items-start gap-2.5"
            >
              <div
                className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
                style={{ backgroundColor: group.color, boxShadow: `0 0 8px ${group.color}` }}
              />
              <div>
                <div className="text-xs font-bold text-white font-mono">{group.name}</div>
                <div className="text-[11px] text-gray-300 mt-0.5">{group.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

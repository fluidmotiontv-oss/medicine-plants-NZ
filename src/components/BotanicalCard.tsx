import React from 'react';
import { BotanicalSpecimen } from '../types';
import { Atom, Activity, Zap, ChevronRight, ShieldCheck, Sparkles, Moon } from 'lucide-react';

interface BotanicalCardProps {
  specimen: BotanicalSpecimen;
  isSelected: boolean;
  onSelect: (specimen: BotanicalSpecimen) => void;
}

export const BotanicalCard: React.FC<BotanicalCardProps> = ({
  specimen,
  isSelected,
  onSelect,
}) => {
  return (
    <div
      onClick={() => onSelect(specimen)}
      className={`group relative rounded-2xl p-4 transition-all duration-300 cursor-pointer overflow-hidden ${
        isSelected
          ? 'bg-[#0D1F17] border-2 border-[#00FF87] shadow-[0_0_25px_rgba(0,255,135,0.25)] scale-[1.01]'
          : 'bg-[#0a120d]/80 hover:bg-[#0D1F17]/90 border border-[#00FF87]/20 hover:border-[#00FF87]/50 shadow-lg hover:shadow-[0_0_15px_rgba(0,255,135,0.15)]'
      }`}
    >
      {/* Background Accent Mesh */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-10 pointer-events-none transition-opacity group-hover:opacity-25"
        style={{ backgroundColor: specimen.accentColor }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-3">
        
        {/* Top Bar: Maori Name + Frequency Tag */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white font-mono tracking-wide group-hover:text-[#00FF87] transition-colors">
                {specimen.maoriNameWithMacron}
              </h3>
              {isSelected && (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF87] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF87]"></span>
                </span>
              )}
            </div>
            <p className="text-xs text-gray-400 italic font-serif mt-0.5">
              {specimen.botanicalName}
            </p>
          </div>

          <div
            className="px-2.5 py-1 rounded-full text-[10px] font-mono border flex items-center gap-1 shrink-0"
            style={{
              borderColor: `${specimen.accentColor}50`,
              color: specimen.accentColor,
              backgroundColor: `${specimen.accentColor}10`,
            }}
          >
            <Zap className="w-3 h-3" />
            <span>{specimen.harmonicResonance.frequencyHz} Hz</span>
          </div>
        </div>

        {/* Primary Active Molecule Badge */}
        <div className="p-2.5 rounded-xl bg-[#070A08]/80 border border-white/5 font-mono">
          <div className="text-[10px] text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>Primary Active Molecule</span>
            <Atom className="w-3 h-3 text-[#00F0FF]" />
          </div>
          <div className="text-sm font-semibold text-[#00F0FF] mt-0.5 flex items-center gap-2">
            <span>{specimen.primaryActiveCompound}</span>
            <span className="text-[10px] text-gray-400 font-normal">({specimen.chemicalFormula})</span>
          </div>
          <div className="text-[11px] text-emerald-400/90 truncate mt-0.5">
            {specimen.chemicalClass}
          </div>
        </div>

        {/* Harvesting Window Indicator */}
        <div className="flex items-start gap-2 text-[10px] text-gray-300 font-mono bg-[#0D1F17]/50 p-2 rounded-lg border border-white/5">
          <Moon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
          <span className="leading-tight">
            <span className="text-[#D4AF37] font-semibold mr-1">Harvest Window:</span>
            {specimen.growthRegion.harvestSeason}
          </span>
        </div>

        {/* Action Tags */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {specimen.medicinalCategories.slice(0, 3).map((cat) => (
            <span
              key={cat}
              className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#0D1F17] text-emerald-300 border border-emerald-500/20"
            >
              {cat}
            </span>
          ))}
          {specimen.medicinalCategories.length > 3 && (
            <span className="text-[10px] text-gray-500 font-mono">
              +{specimen.medicinalCategories.length - 3}
            </span>
          )}
        </div>

        {/* Card Footer Arrow indicator */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs font-mono text-gray-400 group-hover:text-[#00FF87] transition-colors">
          <span className="text-[11px] text-gray-400">
            {specimen.etymology.literalMeaning}
          </span>
          <div className="flex items-center gap-1 text-[#00FF87]">
            <span className="text-[10px] font-semibold">{isSelected ? 'ACTIVE' : 'INSPECT'}</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

      </div>
    </div>
  );
};

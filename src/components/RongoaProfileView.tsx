import React from 'react';
import { BotanicalSpecimen } from '../types';
import { Sparkles, ShieldAlert, Compass, Heart, Flame, Leaf } from 'lucide-react';
import { ExtractionEfficiencyGraph } from './ExtractionEfficiencyGraph';

interface RongoaProfileViewProps {
  specimen: BotanicalSpecimen;
}

export const RongoaProfileView: React.FC<RongoaProfileViewProps> = ({ specimen }) => {
  const { rongoaPreparations, growthRegion } = specimen;

  return (
    <div className="bg-[#070A08]/90 border border-emerald-500/30 rounded-2xl p-5 shadow-[0_0_20px_rgba(0,255,135,0.15)] space-y-5">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-[#0D1F17] text-[#00FF87] border border-[#00FF87]/30">
            <Heart className="w-4 h-4 text-[#00FF87]" />
          </span>
          <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
            RONGOĀ MĀORI TRADITIONAL PREPARATION PROFILES
          </h3>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/30 text-xs font-mono">
          Tikanga & Bio-Mechanisms
        </span>
      </div>

      {/* Extraction Efficiency Infographic */}
      <ExtractionEfficiencyGraph preparations={rongoaPreparations} />

      {/* Rongoa Preparations List */}
      <div className="space-y-4">
        {rongoaPreparations.map((prep, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-[#0D1F17]/90 border border-emerald-500/20 hover:border-emerald-500/50 transition-all font-mono space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/5">
              <h4 className="text-sm font-bold text-white tracking-wide">
                {prep.title}
              </h4>
              <span className="px-2.5 py-1 rounded-md bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/30 text-xs font-semibold w-fit">
                {prep.preparationType}
              </span>
            </div>

            <p className="text-xs text-gray-300 font-sans leading-relaxed">
              {prep.description}
            </p>

            {/* Tikanga Protocol Note */}
            <div className="p-3 rounded-lg bg-[#070A08] border border-[#D4AF37]/30 text-xs text-[#D4AF37] leading-relaxed flex items-start gap-2">
              <Compass className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold uppercase block text-[10px] text-[#D4AF37]/80">Tikanga Harvesting Protocol:</span>
                <span>{prep.tikangaProtocol}</span>
              </div>
            </div>

            {/* Chemical Mechanism */}
            <div className="p-3 rounded-lg bg-[#050806] border border-[#00F0FF]/30 text-xs text-[#00F0FF] leading-relaxed flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-[#00F0FF] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold uppercase block text-[10px] text-[#00F0FF]/80">Pharmacological Mechanism:</span>
                <span>{prep.chemicalMechanism}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Habitat & Harvesting Season Grid */}
      <div className="pt-3 border-t border-white/10">
        <h4 className="text-xs font-bold text-gray-300 font-mono uppercase mb-3 flex items-center gap-1.5">
          <Leaf className="w-3.5 h-3.5 text-[#00FF87]" />
          <span>Aotearoa NZ Growth Region & Harvest Protocols</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#0D1F17]/60 border border-white/5">
            <div className="text-gray-400 text-[10px] uppercase">Regional Spread</div>
            <div className="text-white font-semibold mt-1">{growthRegion.nzSpread}</div>
          </div>

          <div className="p-3 rounded-xl bg-[#0D1F17]/60 border border-white/5">
            <div className="text-gray-400 text-[10px] uppercase">Habitat</div>
            <div className="text-[#00FF87] font-semibold mt-1">{growthRegion.habitat}</div>
          </div>

          <div className="p-3 rounded-xl bg-[#0D1F17]/60 border border-white/5">
            <div className="text-gray-400 text-[10px] uppercase">Harvest Season</div>
            <div className="text-[#00F0FF] font-semibold mt-1">{growthRegion.harvestSeason}</div>
          </div>
        </div>
      </div>

    </div>
  );
};

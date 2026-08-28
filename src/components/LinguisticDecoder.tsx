import React from 'react';
import { BotanicalSpecimen } from '../types';
import { BookOpen, Sparkles, ArrowRight, Dna, Compass } from 'lucide-react';

interface LinguisticDecoderProps {
  specimen: BotanicalSpecimen;
}

export const LinguisticDecoder: React.FC<LinguisticDecoderProps> = ({ specimen }) => {
  const { etymology } = specimen;

  return (
    <div className="bg-[#070A08]/90 border border-[#00F0FF]/30 rounded-2xl p-5 shadow-[0_0_20px_rgba(0,240,255,0.15)]">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-[#0D1F17] text-[#00F0FF] border border-[#00F0FF]/30">
            <BookOpen className="w-4 h-4" />
          </span>
          <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
            TE REO MĀORI LINGUISTIC CODE DECODER
          </h3>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30 text-xs font-mono">
          Ety-Chem Mapping
        </span>
      </div>

      {/* Main Meaning Banner */}
      <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#0D1F17] to-[#070A08] border border-[#00FF87]/30 mb-4">
        <div className="text-[10px] text-[#00FF87] font-mono uppercase tracking-wider">
          Literal Linguistic Essence
        </div>
        <div className="text-base font-bold text-white font-serif italic mt-0.5">
          "{etymology.literalMeaning}"
        </div>
        <div className="text-xs text-gray-300 font-sans mt-2 leading-relaxed">
          {etymology.culturalSignificance}
        </div>
      </div>

      {/* Root Word -> Chemical Connection Cards */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-gray-300 font-mono uppercase flex items-center gap-1.5">
          <Dna className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>Linguistic Root → Chemical Group Synergy</span>
        </h4>

        {etymology.roots.map((rootItem, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-[#0D1F17]/80 border border-white/10 hover:border-[#00F0FF]/50 transition-all font-mono"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded-lg bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/30 text-xs font-bold">
                  {rootItem.root}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-gray-500 hidden sm:block" />
                <span className="text-xs text-white font-semibold">{rootItem.meaning}</span>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-white/5 text-xs text-[#00F0FF] leading-relaxed flex items-start gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
              <span>{rootItem.chemicalConnection}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

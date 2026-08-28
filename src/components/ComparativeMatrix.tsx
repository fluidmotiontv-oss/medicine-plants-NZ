import React from 'react';
import { BotanicalSpecimen } from '../types';
import { Table, Atom, Zap, ArrowRight, Check } from 'lucide-react';

interface ComparativeMatrixProps {
  specimens: BotanicalSpecimen[];
  selectedSpecimen: BotanicalSpecimen;
  onSelectSpecimen: (specimen: BotanicalSpecimen) => void;
}

export const ComparativeMatrix: React.FC<ComparativeMatrixProps> = ({
  specimens,
  selectedSpecimen,
  onSelectSpecimen,
}) => {
  return (
    <div className="bg-[#070A08]/90 border border-[#00FF87]/30 rounded-2xl p-5 shadow-[0_0_25px_rgba(0,255,135,0.15)] overflow-hidden">
      
      {/* Table Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-[#0D1F17] text-[#00FF87] border border-[#00FF87]/30">
            <Table className="w-4 h-4" />
          </span>
          <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
            COMPARATIVE BOTANICAL & CHEMICAL MATRIX
          </h3>
        </div>
        <span className="text-xs text-gray-400 font-mono">
          Showing <span className="text-[#00FF87] font-bold">{specimens.length}</span> Native Aotearoa Species
        </span>
      </div>

      {/* Responsive Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="bg-[#0D1F17] border-b border-white/10 text-[#00FF87] uppercase tracking-wider">
              <th className="p-3">Native Specimen</th>
              <th className="p-3">Primary Active Compound</th>
              <th className="p-3">Chemical Class</th>
              <th className="p-3">Primary Action Tags</th>
              <th className="p-3">Frequency</th>
              <th className="p-3 text-right">Inspect</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {specimens.map((item) => {
              const isSelected = selectedSpecimen.id === item.id;
              return (
                <tr
                  key={item.id}
                  onClick={() => onSelectSpecimen(item)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#0D1F17]/90 text-white font-semibold'
                      : 'hover:bg-[#0D1F17]/50 text-gray-300'
                  }`}
                >
                  {/* Plant Name */}
                  <td className="p-3">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span>{item.maoriNameWithMacron}</span>
                      {isSelected && <span className="text-[#00FF87]">●</span>}
                    </div>
                    <div className="text-[10px] text-gray-400 italic font-serif">
                      {item.botanicalName}
                    </div>
                  </td>

                  {/* Active Compound */}
                  <td className="p-3">
                    <div className="text-[#00F0FF] font-bold">{item.primaryActiveCompound}</div>
                    <div className="text-[10px] text-gray-400">{item.chemicalFormula}</div>
                  </td>

                  {/* Chemical Class */}
                  <td className="p-3">
                    <div className="text-emerald-300">{item.chemicalClass}</div>
                  </td>

                  {/* Actions */}
                  <td className="p-3">
                    <div className="flex items-center gap-1 flex-wrap">
                      {item.medicinalCategories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="px-1.5 py-0.5 rounded text-[9px] bg-[#070A08] text-emerald-400 border border-emerald-500/20"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Frequency */}
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 text-[10px]">
                      {item.harmonicResonance.frequencyHz} Hz
                    </span>
                  </td>

                  {/* Action */}
                  <td className="p-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSpecimen(item);
                      }}
                      className="px-2.5 py-1 rounded bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/30 hover:bg-[#00FF87]/20 text-[11px] font-bold transition-all"
                    >
                      {isSelected ? 'Active' : 'Select'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};

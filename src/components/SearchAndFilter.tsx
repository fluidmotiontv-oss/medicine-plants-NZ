import React from 'react';
import { MedicinalCategory } from '../types';
import { Search, Filter, Sparkles, X } from 'lucide-react';

interface SearchAndFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: MedicinalCategory;
  setSelectedCategory: (cat: MedicinalCategory) => void;
  resultCount: number;
  totalCount: number;
}

const CATEGORIES: { id: MedicinalCategory; label: string; icon: string }[] = [
  { id: 'All', label: 'All Native Flora', icon: '🌿' },
  { id: 'Anti-inflammatory', label: 'Anti-inflammatory', icon: '⚡' },
  { id: 'Antimicrobial', label: 'Antimicrobial', icon: '🛡️' },
  { id: 'Antifungal', label: 'Antifungal', icon: '🍄' },
  { id: 'Analgesic', label: 'Analgesic (Pain)', icon: '💎' },
  { id: 'Digestive', label: 'Digestive', icon: '🌀' },
  { id: 'Skin Healing', label: 'Skin Healing', icon: '✨' },
  { id: 'Circulation Stimulant', label: 'Circulation', icon: '🔥' },
  { id: 'Respiratory', label: 'Respiratory', icon: '🫁' },
  { id: 'Astringent', label: 'Astringent', icon: '💧' }
];

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  resultCount,
  totalCount,
}) => {
  return (
    <div className="bg-[#0D1F17]/80 backdrop-blur-md border border-[#00FF87]/20 rounded-2xl p-4 mb-6 shadow-[0_0_20px_rgba(7,10,8,0.8)]">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        
        {/* Search Bar */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#00FF87]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Maori Name (Kawakawa), Compound (Myristicin), or Action (Analgesic)..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#070A08] border border-[#00FF87]/30 text-white placeholder-gray-500 text-sm font-mono focus:outline-none focus:border-[#00FF87] focus:ring-1 focus:ring-[#00FF87] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Counter Indicator */}
        <div className="flex items-center gap-2 font-mono text-xs text-gray-400 px-3 py-1.5 rounded-lg bg-[#070A08] border border-white/5 shrink-0">
          <Filter className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>Specimens:</span>
          <span className="text-[#00FF87] font-bold">{resultCount}</span>
          <span>/</span>
          <span>{totalCount}</span>
        </div>

      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pt-3.5 pb-1 scrollbar-none border-t border-white/5 mt-3">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition-all duration-200 ${
                isSelected
                  ? 'bg-gradient-to-r from-[#00FF87]/20 to-[#00F0FF]/20 text-[#00FF87] border border-[#00FF87] shadow-[0_0_12px_rgba(0,255,135,0.25)] font-semibold'
                  : 'bg-[#070A08]/60 text-gray-400 border border-white/5 hover:border-[#00FF87]/40 hover:text-gray-200'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

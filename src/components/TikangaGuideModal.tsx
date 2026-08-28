import React from 'react';
import { BookOpen, Compass, ShieldAlert, Heart, X, CheckCircle2 } from 'lucide-react';

interface TikangaGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TikangaGuideModal: React.FC<TikangaGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#070A08] border border-[#00FF87]/40 w-full max-w-xl rounded-2xl p-6 shadow-[0_0_40px_rgba(0,255,135,0.25)] space-y-4 max-h-[90vh] overflow-y-auto font-mono">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#0D1F17] text-[#00FF87] border border-[#00FF87]/30">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white uppercase tracking-wide">
                TIKANGA RONGOĀ MĀORI HARVESTING PROTOCOLS
              </h3>
              <p className="text-xs text-[#00F0FF]">Traditional Guidelines for Respectful Botanical Synergy</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Protocol Principles */}
        <div className="space-y-3 text-xs leading-relaxed text-gray-200">
          
          <div className="p-3.5 rounded-xl bg-[#0D1F17] border border-emerald-500/20 space-y-1">
            <div className="text-[#00FF87] font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#00FF87]" />
              <span>1. Karakia & Intent (Karakia Whakaū)</span>
            </div>
            <p className="text-gray-300 font-sans text-xs pl-5">
              Begin every collection with silent or spoken Karakia acknowledging Tāne Mahuta (guardian of forests) and Papatūānuku (Earth Mother). Pure heart and clear intent elevate rongoā efficacy.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D1F17] border border-emerald-500/20 space-y-1">
            <div className="text-[#00F0FF] font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#00F0FF]" />
              <span>2. The First Harvest Offering (Te Utu)</span>
            </div>
            <p className="text-gray-300 font-sans text-xs pl-5">
              The first leaf or snippet harvested is placed back at the base of the plant root as an offering (utu) before gathering further leaves.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D1F17] border border-emerald-500/20 space-y-1">
            <div className="text-[#D4AF37] font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>3. Sustainable Whānau Preservation (Rito Protection)</span>
            </div>
            <p className="text-gray-300 font-sans text-xs pl-5">
              Never cut the central shoot (Rito) or its inner parents (Awhi Rito). Harvest only outer mature leaves or fallen heartwood. Avoid ringing tree bark in complete circles.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D1F17] border border-emerald-500/20 space-y-1">
            <div className="text-[#FF007A] font-bold flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-[#FF007A]" />
              <span>4. Environmental & Weather Timing</span>
            </div>
            <p className="text-gray-300 font-sans text-xs pl-5">
              Gather early in the morning before harsh sun dissipates volatile essential oils. Avoid harvesting in rain or darkness when plant energy recedes.
            </p>
          </div>

        </div>

        <div className="pt-3 border-t border-white/10 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-[#00FF87] text-black font-bold text-xs hover:bg-[#00FF87]/80 transition-colors"
          >
            I Understand & Respect Tikanga
          </button>
        </div>

      </div>
    </div>
  );
};

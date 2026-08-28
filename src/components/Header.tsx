import React from 'react';
import { LayoutTab } from '../types';
import { Atom, Activity, BrainCircuit, Table, BookOpen, Sparkles, Volume2 } from 'lucide-react';

interface HeaderProps {
  activeTab: LayoutTab;
  setActiveTab: (tab: LayoutTab) => void;
  onOpenAiSynthesizer: () => void;
  onOpenTikangaGuide: () => void;
  isAudioPlaying: boolean;
  toggleAudioHarmonics: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAiSynthesizer,
  onOpenTikangaGuide,
  isAudioPlaying,
  toggleAudioHarmonics,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#070A08]/90 backdrop-blur-md border-b border-[#00FF87]/20 px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Title & Pulse Badge */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 rounded-xl bg-[#0D1F17] border border-[#00FF87]/40 shadow-[0_0_15px_rgba(0,255,135,0.2)]">
              <Atom className="w-6 h-6 text-[#00FF87] animate-spin-slow" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg lg:text-xl font-bold tracking-wider text-white font-mono uppercase bg-gradient-to-r from-white via-emerald-100 to-[#00FF87] bg-clip-text text-transparent">
                  AOTEAROA BOTANICAL MEDICINE CODEX
                </h1>
              </div>
              <p className="text-xs text-[#00F0FF]/80 font-mono tracking-wide flex items-center gap-1.5 mt-0.5">
                <span>BIO-GEOMETRIC LAB</span>
                <span>•</span>
                <span>RONGOĀ CHEMISTRY & MOLECULAR GEOMETRY</span>
              </p>
            </div>
          </div>

          {/* Glowing Status Badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1F17]/80 border border-[#00FF87]/30 text-xs text-[#00FF87] font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF87] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF87]"></span>
            </span>
            <span>ORGANIC CODE ONLINE</span>
          </div>
        </div>

        {/* Tab Navigation & Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap justify-center md:justify-end w-full md:w-auto">
          
          {/* Main Navigation Tabs */}
          <div className="flex items-center bg-[#0D1F17] p-1 rounded-xl border border-white/10 text-xs font-mono">
            <button
              onClick={() => setActiveTab('Codex')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'Codex'
                  ? 'bg-[#00FF87]/20 text-[#00FF87] border border-[#00FF87]/40 shadow-[0_0_10px_rgba(0,255,135,0.2)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Atom className="w-3.5 h-3.5" />
              <span>Specimen Codex</span>
            </button>

            <button
              onClick={() => setActiveTab('Comparative Matrix')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'Comparative Matrix'
                  ? 'bg-[#00F0FF]/20 text-[#00F0FF] border border-[#00F0FF]/40 shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Matrix View</span>
            </button>
          </div>

          {/* Action Buttons */}
          <button
            onClick={toggleAudioHarmonics}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono transition-all ${
              isAudioPlaying
                ? 'bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/60 shadow-[0_0_12px_rgba(212,175,55,0.3)]'
                : 'bg-[#0D1F17]/80 text-gray-300 border-white/10 hover:border-[#D4AF37]/40'
            }`}
            title="Toggle 528Hz Solfeggio Audio Resonance"
          >
            <Volume2 className={`w-3.5 h-3.5 ${isAudioPlaying ? 'animate-bounce text-[#D4AF37]' : ''}`} />
            <span className="hidden sm:inline">{isAudioPlaying ? 'Acoustic On' : '528Hz Audio'}</span>
          </button>

          <button
            onClick={onOpenTikangaGuide}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1F17]/80 text-emerald-300 border border-emerald-500/30 hover:border-emerald-400 text-xs font-mono transition-all hover:shadow-[0_0_10px_rgba(0,255,135,0.15)]"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#00FF87]" />
            <span className="hidden lg:inline">Tikanga Rongoā</span>
          </button>

          <button
            onClick={onOpenAiSynthesizer}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#0D1F17] to-[#00FF87]/20 border border-[#00FF87]/50 text-[#00FF87] hover:border-[#00FF87] text-xs font-mono font-semibold transition-all shadow-[0_0_12px_rgba(0,255,135,0.2)] hover:shadow-[0_0_20px_rgba(0,255,135,0.4)]"
          >
            <BrainCircuit className="w-4 h-4 text-[#00FF87]" />
            <span>AI Synthesizer</span>
            <Sparkles className="w-3 h-3 text-[#00F0FF] animate-pulse" />
          </button>

        </div>

      </div>
    </header>
  );
};

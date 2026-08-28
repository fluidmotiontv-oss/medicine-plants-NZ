import React, { useState, useMemo } from 'react';
import { BOTANICAL_SPECIMENS } from './data/botanicalData';
import { BotanicalSpecimen, MedicinalCategory, ViewMode, LayoutTab } from './types';
import { Header } from './components/Header';
import { SearchAndFilter } from './components/SearchAndFilter';
import { BotanicalCard } from './components/BotanicalCard';
import { MolecularVisualizer } from './components/MolecularVisualizer';
import { LinguisticDecoder } from './components/LinguisticDecoder';
import { HarmonicResonanceVisualizer } from './components/HarmonicResonanceVisualizer';
import { RongoaProfileView } from './components/RongoaProfileView';
import { AiRongoaSynthesizer } from './components/AiRongoaSynthesizer';
import { ComparativeMatrix } from './components/ComparativeMatrix';
import { TikangaGuideModal } from './components/TikangaGuideModal';
import { RadarProfileChart } from './components/RadarProfileChart';
import { Atom, Zap, BookOpen, Heart, Sparkles, Layers, ShieldCheck, Activity } from 'lucide-react';

export default function App() {
  const [selectedSpecimen, setSelectedSpecimen] = useState<BotanicalSpecimen>(BOTANICAL_SPECIMENS[0]); // Default: Kawakawa
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MedicinalCategory>('All');
  const [structureViewMode, setStructureViewMode] = useState<ViewMode>('Overview');
  const [activeTab, setActiveTab] = useState<LayoutTab>('Codex');
  const [isAiSynthesizerOpen, setIsAiSynthesizerOpen] = useState(false);
  const [isTikangaGuideOpen, setIsTikangaGuideOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  // Filter Specimens
  const filteredSpecimens = useMemo(() => {
    return BOTANICAL_SPECIMENS.filter((specimen) => {
      // Category Filter
      if (selectedCategory !== 'All') {
        if (!specimen.medicinalCategories.includes(selectedCategory)) {
          return false;
        }
      }

      // Search Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName =
          specimen.nativeName.toLowerCase().includes(query) ||
          specimen.maoriNameWithMacron.toLowerCase().includes(query) ||
          specimen.botanicalName.toLowerCase().includes(query);
        const matchesCompound =
          specimen.primaryActiveCompound.toLowerCase().includes(query) ||
          specimen.secondaryActiveCompounds.some((c) => c.toLowerCase().includes(query));
        const matchesClass = specimen.chemicalClass.toLowerCase().includes(query);
        const matchesAction = specimen.medicinalCategories.some((cat) => cat.toLowerCase().includes(query));

        return matchesName || matchesCompound || matchesClass || matchesAction;
      }

      return true;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#070A08] text-gray-100 font-sans selection:bg-[#00FF87] selection:text-black">
      
      {/* Top Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAiSynthesizer={() => setIsAiSynthesizerOpen(true)}
        onOpenTikangaGuide={() => setIsTikangaGuideOpen(true)}
        isAudioPlaying={isAudioPlaying}
        toggleAudioHarmonics={() => setIsAudioPlaying(!isAudioPlaying)}
      />

      {/* Main App Container */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        
        {/* Search & Category Filter Section */}
        <SearchAndFilter
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          resultCount={filteredSpecimens.length}
          totalCount={BOTANICAL_SPECIMENS.length}
        />

        {/* Tab View Switch: Main Codex View vs Comparative Matrix */}
        {activeTab === 'Comparative Matrix' ? (
          <ComparativeMatrix
            specimens={filteredSpecimens}
            selectedSpecimen={selectedSpecimen}
            onSelectSpecimen={(spec) => {
              setSelectedSpecimen(spec);
              setActiveTab('Codex');
            }}
          />
        ) : (
          /* Main Stage Dual Column Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Panel: Native Plant Grid (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-gray-400 px-1">
                <span className="uppercase tracking-wider font-bold text-[#00FF87]">Native Plant Specimen Grid</span>
                <span>Select plant to inspect</span>
              </div>

              {filteredSpecimens.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#0a120d] border border-white/10 text-center font-mono space-y-2">
                  <div className="text-[#00FF87] text-lg font-bold">No Specimen Found</div>
                  <p className="text-xs text-gray-400">Try adjusting your search filter or category selection.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#0D1F17] text-[#00FF87] border border-[#00FF87]/30 text-xs mt-2"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 max-h-[820px] overflow-y-auto pr-1 scrollbar-thin">
                  {filteredSpecimens.map((specimen) => (
                    <BotanicalCard
                      key={specimen.id}
                      specimen={specimen}
                      isSelected={selectedSpecimen.id === specimen.id}
                      onSelect={(spec) => setSelectedSpecimen(spec)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right Panel: Detailed Specimen View Stage (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Selected Specimen Header Banner */}
              <div className="bg-[#0D1F17] border border-[#00FF87]/30 rounded-2xl p-5 shadow-[0_0_25px_rgba(0,255,135,0.15)] relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-bold text-white font-mono tracking-wide">
                        {selectedSpecimen.maoriNameWithMacron}
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/40 text-xs font-mono font-semibold">
                        {selectedSpecimen.family}
                      </span>
                    </div>
                    <p className="text-sm text-gray-300 italic font-serif mt-0.5">
                      {selectedSpecimen.botanicalName}
                    </p>
                  </div>

                  <button
                    onClick={() => setIsAiSynthesizerOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#00FF87]/20 to-[#00F0FF]/20 border border-[#00FF87] text-[#00FF87] hover:border-[#00FF87] font-mono text-xs font-bold transition-all shadow-[0_0_12px_rgba(0,255,135,0.2)] flex items-center gap-2 shrink-0"
                  >
                    <Sparkles className="w-4 h-4 text-[#00F0FF]" />
                    <span>AI Chemist Synthesis</span>
                  </button>
                </div>

                {/* Structure View Mode Toggle Tabs */}
                <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1 scrollbar-none font-mono text-xs">
                  {[
                    { id: 'Overview', label: 'Overview & Etymology', icon: BookOpen },
                    { id: 'Chemical Code', label: '2D/3D Molecule Geometry', icon: Atom },
                    { id: 'Harmonic Resonance', label: 'Resonance Spectrum', icon: Zap },
                    { id: 'Rongoā Tikanga', label: 'Rongoā Applications', icon: Heart },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = structureViewMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setStructureViewMode(tab.id as ViewMode)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all whitespace-nowrap ${
                          isActive
                            ? 'bg-[#00FF87] text-black font-bold shadow-[0_0_12px_rgba(0,255,135,0.4)]'
                            : 'bg-[#070A08] text-gray-300 border border-white/10 hover:border-[#00FF87]/40'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* View Mode Component Content */}
              {structureViewMode === 'Overview' && (
                <div className="space-y-5">
                  <LinguisticDecoder specimen={selectedSpecimen} />
                  <MolecularVisualizer specimen={selectedSpecimen} />
                  <RadarProfileChart specimen={selectedSpecimen} />
                </div>
              )}

              {structureViewMode === 'Chemical Code' && (
                <MolecularVisualizer specimen={selectedSpecimen} />
              )}

              {structureViewMode === 'Harmonic Resonance' && (
                <HarmonicResonanceVisualizer specimen={selectedSpecimen} />
              )}

              {structureViewMode === 'Rongoā Tikanga' && (
                <RongoaProfileView specimen={selectedSpecimen} />
              )}

            </div>

          </div>
        )}

      </main>

      {/* AI Synthesizer Modal */}
      <AiRongoaSynthesizer
        isOpen={isAiSynthesizerOpen}
        onClose={() => setIsAiSynthesizerOpen(false)}
        selectedSpecimen={selectedSpecimen}
      />

      {/* Tikanga Guide Modal */}
      <TikangaGuideModal
        isOpen={isTikangaGuideOpen}
        onClose={() => setIsTikangaGuideOpen(false)}
      />

    </div>
  );
}

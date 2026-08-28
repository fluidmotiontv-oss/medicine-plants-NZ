export type MedicinalCategory =
  | 'All'
  | 'Antimicrobial'
  | 'Anti-inflammatory'
  | 'Antifungal'
  | 'Analgesic'
  | 'Digestive'
  | 'Skin Healing'
  | 'Circulation Stimulant'
  | 'Respiratory'
  | 'Astringent';

export type ViewMode = 'Overview' | 'Chemical Code' | 'Harmonic Resonance' | 'Rongoā Tikanga';

export type LayoutTab = 'Codex' | 'Comparative Matrix' | 'AI Synthesizer' | 'Tikanga Guidelines';

export interface ChemicalAtom {
  id: string;
  element: 'C' | 'H' | 'O' | 'N' | 'S' | 'NO2';
  x: number; // Percentage or svg grid coordinate
  y: number;
  label?: string;
  functionalGroup?: string;
}

export interface ChemicalBond {
  id: string;
  from: string;
  to: string;
  type: 'single' | 'double' | 'aromatic' | 'wedge' | 'dash';
  label?: string;
}

export interface SpectralPeak {
  waveNumberCm1: number; // e.g. 1650
  bandType: string; // e.g., "C=O Triketone carbonyl stretch"
  intensity: 'Strong' | 'Medium' | 'Sharp' | 'Broad';
}

export interface EtymologyRoot {
  root: string;
  meaning: string;
  chemicalConnection: string;
}

export interface RongoaPreparation {
  title: string;
  preparationType: 'Infusion (Waikawa)' | 'Poultice (Kōpū)' | 'Steam Vapor (Tawhiu)' | 'Topical Balm / Oil' | 'Chew / Decoction' | 'Gargle (Wāhakawa)';
  description: string;
  tikangaProtocol: string;
  chemicalMechanism: string;
}

export interface BotanicalSpecimen {
  id: string;
  nativeName: string;
  maoriNameWithMacron: string;
  botanicalName: string;
  family: string;
  etymology: {
    literalMeaning: string;
    culturalSignificance: string;
    roots: EtymologyRoot[];
  };
  primaryActiveCompound: string;
  secondaryActiveCompounds: string[];
  chemicalClass: string;
  chemicalFormula: string;
  molecularWeight: string; // e.g., "192.21 g/mol"
  iupacName: string;
  bioActivitySummary: string;
  medicinalCategories: MedicinalCategory[];
  chemicalStructure: {
    atoms: ChemicalAtom[];
    bonds: ChemicalBond[];
    keyFunctionalGroups: { name: string; description: string; color: string }[];
  };
  harmonicResonance: {
    frequencyHz: number;
    frequencyTitle: string;
    description: string;
    spectralPeaks: SpectralPeak[];
    elementalAffinity: 'Ahi (Fire)' | 'Wai (Water)' | 'Whenua (Earth)' | 'Hau (Air)';
    vibrationalNote: string;
  };
  rongoaPreparations: RongoaPreparation[];
  growthRegion: {
    nzSpread: string;
    habitat: string;
    harvestSeason: string;
  };
  accentColor: string; // e.g., "#00FF87" or "#00F0FF" or "#D4AF37"
  glowColor: string;
}

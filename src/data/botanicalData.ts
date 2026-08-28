import { BotanicalSpecimen } from '../types';

export const BOTANICAL_SPECIMENS: BotanicalSpecimen[] = [
  {
    id: 'kawakawa',
    nativeName: 'Kawakawa',
    maoriNameWithMacron: 'Kawakawa',
    botanicalName: 'Piper excelsum',
    family: 'Piperaceae (Pepper family)',
    etymology: {
      literalMeaning: 'Bitter/Sacred Leaf Protection',
      culturalSignificance: 'Heart-shaped leaves with moth holes (looper caterpillar choice indicates highest active volatile concentration). Central plant in traditional rongoā Māori.',
      roots: [
        { root: 'Kawa', meaning: 'Bitter or sacred protocol', chemicalConnection: 'Reflects pungent essential oil content and myristicin bitter taste receptors.' },
        { root: 'Kawa-kawa', meaning: 'Doubled intensity / multi-layered defense', chemicalConnection: 'Reflects synergistic combination of phenylpropanoids and lignans.' }
      ]
    },
    primaryActiveCompound: 'Myristicin',
    secondaryActiveCompounds: ['Diayangambin', 'Eugenol', 'Piperine derivatives', 'Elemicin'],
    chemicalClass: 'Lignan / Phenylpropanoid Essential Oil',
    chemicalFormula: 'C11H12O3',
    molecularWeight: '192.21 g/mol',
    iupacName: '4-methoxy-6-prop-2-enyl-1,3-benzodioxole',
    bioActivitySummary: 'Myristicin inhibits COX-2 inflammatory enzymes while Diayangambin acts as a potent immunosuppressive and anti-inflammatory lignan.',
    medicinalCategories: ['Anti-inflammatory', 'Digestive', 'Analgesic', 'Skin Healing'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 25, y: 50, label: 'C1 (Aromatic)' },
        { id: 'c2', element: 'C', x: 35, y: 35, label: 'C2' },
        { id: 'c3', element: 'C', x: 50, y: 35, label: 'C3' },
        { id: 'c4', element: 'C', x: 58, y: 50, label: 'C4' },
        { id: 'c5', element: 'C', x: 50, y: 65, label: 'C5' },
        { id: 'c6', element: 'C', x: 35, y: 65, label: 'C6' },
        { id: 'o1', element: 'O', x: 20, y: 30, label: 'Dioxole O1', functionalGroup: 'Benzodioxole Ring' },
        { id: 'c_diox', element: 'C', x: 12, y: 40, label: 'CH2' },
        { id: 'o2', element: 'O', x: 16, y: 56, label: 'Dioxole O2', functionalGroup: 'Benzodioxole Ring' },
        { id: 'o3', element: 'O', x: 58, y: 22, label: 'Methoxy O3', functionalGroup: 'Methoxy Group' },
        { id: 'c_meth', element: 'C', x: 70, y: 20, label: 'CH3' },
        { id: 'c_allyl1', element: 'C', x: 70, y: 50, label: 'CH2 Allyl', functionalGroup: 'Allyl Sidechain' },
        { id: 'c_allyl2', element: 'C', x: 80, y: 60, label: 'CH=' },
        { id: 'c_allyl3', element: 'C', x: 90, y: 55, label: '=CH2' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'aromatic' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'aromatic' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'aromatic' },
        { id: 'b4', from: 'c4', to: 'c5', type: 'aromatic' },
        { id: 'b5', from: 'c5', to: 'c6', type: 'aromatic' },
        { id: 'b6', from: 'c6', to: 'c1', type: 'aromatic' },
        { id: 'b7', from: 'c2', to: 'o1', type: 'single' },
        { id: 'b8', from: 'o1', to: 'c_diox', type: 'single' },
        { id: 'b9', from: 'c_diox', to: 'o2', type: 'single' },
        { id: 'b10', from: 'o2', to: 'c1', type: 'single' },
        { id: 'b11', from: 'c3', to: 'o3', type: 'single' },
        { id: 'b12', from: 'o3', to: 'c_meth', type: 'single' },
        { id: 'b13', from: 'c4', to: 'c_allyl1', type: 'single' },
        { id: 'b14', from: 'c_allyl1', to: 'c_allyl2', type: 'single' },
        { id: 'b15', from: 'c_allyl2', to: 'c_allyl3', type: 'double' }
      ],
      keyFunctionalGroups: [
        { name: '1,3-Benzodioxole Ring', description: 'Enhances lipophilicity & central nervous receptor interaction.', color: '#00F0FF' },
        { name: 'Allyl Sidechain (-CH2-CH=CH2)', description: 'Key volatile aromatic driver responsible for vascular dilation.', color: '#00FF87' },
        { name: 'Methoxy (-OCH3)', description: 'Modulates enzymatic inhibition speed.', color: '#D4AF37' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 528,
      frequencyTitle: '528 Hz • Solfeggio Molecular Repair',
      description: 'Vibrational frequency associated with cellular transformation, vascular relaxation, and smooth tissue repair.',
      spectralPeaks: [
        { waveNumberCm1: 1635, bandType: 'Allylic C=C Stretch', intensity: 'Sharp' },
        { waveNumberCm1: 1490, bandType: 'Aromatic C=C Skeleton', intensity: 'Strong' },
        { waveNumberCm1: 1040, bandType: 'C-O-C Benzodioxole Ether', intensity: 'Broad' }
      ],
      elementalAffinity: 'Wai (Water)',
      vibrationalNote: 'C (528.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Waikawa (Warm Leaf Infusion / Tea)',
        preparationType: 'Infusion (Waikawa)',
        description: 'Steep 5–7 moth-eaten leaves in hot spring or pure filtered water. Do not boil vigorously to preserve volatile essential oils.',
        tikangaProtocol: 'Pluck leaves facing sunrise with karakia. Leave the first leaf harvested as an offering back to Papatūānuku.',
        chemicalMechanism: 'Water extracts water-soluble lignans (Diayangambin) and light essential oils to calm digestive smooth muscle spasms.'
      },
      {
        title: 'Kōpū Kawakawa (Topical Poultice & Oil)',
        preparationType: 'Poultice (Kōpū)',
        description: 'Crush leaves with warm oil or lard and apply over swollen joints, eczema, or toothache.',
        tikangaProtocol: 'Apply gently with warm pressure, acknowledging the plant’s protective mauri.',
        chemicalMechanism: 'Myristicin & Eugenol rapidly penetrate cutaneous lipophilic barrier, blocking local pain impulses and COX-2 pathways.'
      }
    ],
    growthRegion: {
      nzSpread: 'North Island & Upper South Island (Coastal and lowland forests)',
      habitat: 'Understory canopy, damp forest margins, streamsides',
      harvestSeason: 'Spring to late Summer (Early morning before full sun)'
    },
    accentColor: '#00FF87',
    glowColor: 'rgba(0, 255, 135, 0.4)'
  },
  {
    id: 'manuka',
    nativeName: 'Mānuka',
    maoriNameWithMacron: 'Mānuka',
    botanicalName: 'Leptospermum scoparium',
    family: 'Myrtaceae (Myrtle family)',
    etymology: {
      literalMeaning: 'Anxious / Vigilant / Resilient Pioneer',
      culturalSignificance: 'The resilient re-forester tree that heals scarred land first. Highly revered for its intensely antibacterial nectar and aromatic essential oils.',
      roots: [
        { root: 'Mā', meaning: 'Clean, pure, white blossom', chemicalConnection: 'Reflects antimicrobial purity and volatile ketone activity.' },
        { root: 'Nuka', meaning: 'Trickster / adaptability', chemicalConnection: 'Chemical chemotypes vary significantly across Aotearoa microclimates.' }
      ]
    },
    primaryActiveCompound: 'Leptospermone',
    secondaryActiveCompounds: ['β-Triketones (Flavescone, Isoleptospermone)', 'Methylglyoxal (Nectar derivative)', 'α-Pinene', 'Linalool'],
    chemicalClass: 'Sesquiterpene β-Triketone',
    chemicalFormula: 'C15H22O4',
    molecularWeight: '266.33 g/mol',
    iupacName: '1-(2,4,6-trihydroxy-3,5-isopentenylphenyl)-3-methylbutan-1-one derivative',
    bioActivitySummary: 'β-Triketones disrupt bacterial cell membrane ion gradients (specifically Staphylococcus aureus and MRSA) with profound potency.',
    medicinalCategories: ['Antimicrobial', 'Skin Healing', 'Antifungal', 'Respiratory'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 30, y: 50, label: 'Core Ring C1' },
        { id: 'c2', element: 'C', x: 40, y: 35, label: 'C2' },
        { id: 'c3', element: 'C', x: 55, y: 35, label: 'C3' },
        { id: 'c4', element: 'C', x: 65, y: 50, label: 'C4' },
        { id: 'c5', element: 'C', x: 55, y: 65, label: 'C5' },
        { id: 'c6', element: 'C', x: 40, y: 65, label: 'C6' },
        { id: 'o1', element: 'O', x: 40, y: 20, label: '=O Carbonyl 1', functionalGroup: 'Tri-ketone Core' },
        { id: 'o2', element: 'O', x: 65, y: 30, label: '=O Carbonyl 2', functionalGroup: 'Tri-ketone Core' },
        { id: 'o3', element: 'O', x: 40, y: 80, label: '=O Carbonyl 3', functionalGroup: 'Tri-ketone Core' },
        { id: 'c_acyl', element: 'C', x: 78, y: 50, label: 'Isobutyl Acyl' },
        { id: 'c_tail1', element: 'C', x: 88, y: 40, label: 'CH' },
        { id: 'c_tail2', element: 'C', x: 95, y: 30, label: 'CH3' },
        { id: 'c_tail3', element: 'C', x: 95, y: 55, label: 'CH3' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'single' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'single' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'single' },
        { id: 'b4', from: 'c4', to: 'c5', type: 'single' },
        { id: 'b5', from: 'c5', to: 'c6', type: 'single' },
        { id: 'b6', from: 'c6', to: 'c1', type: 'single' },
        { id: 'b7', from: 'c2', to: 'o1', type: 'double' },
        { id: 'b8', from: 'c3', to: 'o2', type: 'double' },
        { id: 'b9', from: 'c6', to: 'o3', type: 'double' },
        { id: 'b10', from: 'c4', to: 'c_acyl', type: 'single' },
        { id: 'b11', from: 'c_acyl', to: 'c_tail1', type: 'single' },
        { id: 'b12', from: 'c_tail1', to: 'c_tail2', type: 'single' },
        { id: 'b13', from: 'c_tail1', to: 'c_tail3', type: 'single' }
      ],
      keyFunctionalGroups: [
        { name: 'Syncarpic β-Triketone Ring', description: 'Binds bacterial cell wall proteins and collapses lipid bilayer integrity.', color: '#00F0FF' },
        { name: 'Isobutyl Acyl Chain', description: 'Lipophilic key that permits deep tissue penetration.', color: '#00FF87' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 741,
      frequencyTitle: '741 Hz • Toxin & Pathogen Dissolution',
      description: 'Resonance frequency linked with antimicrobial purification, clearing bacterial bio-films, and cellular detoxification.',
      spectralPeaks: [
        { waveNumberCm1: 1720, bandType: 'Conjugated Triketone C=O', intensity: 'Strong' },
        { waveNumberCm1: 1560, bandType: 'Enol C=C Stretch', intensity: 'Sharp' },
        { waveNumberCm1: 1380, bandType: 'Gem-dimethyl bending', intensity: 'Medium' }
      ],
      elementalAffinity: 'Ahi (Fire)',
      vibrationalNote: 'F# (741.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Tawhiu Mānuka (Steam Inhalation for Respiratory Lungs)',
        preparationType: 'Steam Vapor (Tawhiu)',
        description: 'Boil young foliage and seed pods in an open clay pot. Inhale deep steam under a blanket for sinus and bronchial clearing.',
        tikangaProtocol: 'Keep eyes closed in respect of the vapor; express gratitude to Tāne Mahuta for clear breath.',
        chemicalMechanism: 'α-Pinene and volatile triketones enter alveoli directly, breaking down mucus membranes and neutralizing bacterial pathogens.'
      },
      {
        title: 'Paepae Mānuka (Wound & Burn Bark Decoction)',
        preparationType: 'Topical Balm / Oil',
        description: 'Boil inner crushed bark to yield a dark tannin-rich astringent wash for open burns, ulcers, or skin infections.',
        tikangaProtocol: 'Harvest bark only from the sunlit eastern side in narrow vertical strips to prevent ringing the tree.',
        chemicalMechanism: 'High concentration of condensed tannins coagulates damaged cell proteins, sealing wounds against secondary infection.'
      }
    ],
    growthRegion: {
      nzSpread: 'Entire Aotearoa NZ (North, South, Stewart Islands)',
      habitat: 'Scrubland, wetland margins, exposed clay hillsides',
      harvestSeason: 'Late Autumn through Winter for peak triketone content'
    },
    accentColor: '#00F0FF',
    glowColor: 'rgba(0, 240, 255, 0.4)'
  },
  {
    id: 'horopito',
    nativeName: 'Horopito',
    maoriNameWithMacron: 'Horopito',
    botanicalName: 'Pseudowintera colorata',
    family: 'Winteraceae (Pepper Tree family)',
    etymology: {
      literalMeaning: 'Swift / Fiery Pepper Leaf',
      culturalSignificance: 'One of the world’s oldest primitive flowering plant lineages (Gondwanan survivor). Known as the New Zealand Pepper Tree due to its intense burning taste.',
      roots: [
        { root: 'Horo', meaning: 'Swift, quick action or cleansing', chemicalConnection: 'Reflects immediate, sharp pungency of polygodial on tongue receptors.' },
        { root: 'Pito', meaning: 'End point or center / umbilical focus', chemicalConnection: 'Used traditionally for abdominal pain and gut microbial rebalancing.' }
      ]
    },
    primaryActiveCompound: 'Polygodial',
    secondaryActiveCompounds: ['Drimenol', 'Isodrimeninol', 'Quercetin', 'Taxifolin'],
    chemicalClass: 'Dialdehyde Sesquiterpene',
    chemicalFormula: 'C15H22O2',
    molecularWeight: '234.33 g/mol',
    iupacName: '(4aR,5S,8aR)-5,8a-dimethyl-2-methylene-decahydronaphthalene-1,6-dicarbaldehyde',
    bioActivitySummary: 'Polygodial is a formidable antifungal that disrupts Candida albicans membrane permeability by targeting plasma membrane plasma-phosphatidylcholine.',
    medicinalCategories: ['Antifungal', 'Circulation Stimulant', 'Digestive', 'Analgesic'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 25, y: 40, label: 'Ring A C1' },
        { id: 'c2', element: 'C', x: 35, y: 25, label: 'Ring A C2' },
        { id: 'c3', element: 'C', x: 50, y: 25, label: 'Ring A C3' },
        { id: 'c4', element: 'C', x: 58, y: 40, label: 'Junction C4' },
        { id: 'c5', element: 'C', x: 50, y: 60, label: 'Ring A C5' },
        { id: 'c6', element: 'C', x: 35, y: 60, label: 'Ring A C6' },
        { id: 'c7', element: 'C', x: 72, y: 35, label: 'Ring B C7' },
        { id: 'c8', element: 'C', x: 82, y: 48, label: 'Ring B C8' },
        { id: 'c9', element: 'C', x: 75, y: 65, label: 'Ring B C9' },
        { id: 'c_ald1', element: 'C', x: 88, y: 35, label: '-CHO Aldehyde 1', functionalGroup: '1,4-Dialdehyde' },
        { id: 'o_ald1', element: 'O', x: 96, y: 28, label: '=O' },
        { id: 'c_ald2', element: 'C', x: 85, y: 75, label: '-CHO Aldehyde 2', functionalGroup: '1,4-Dialdehyde' },
        { id: 'o_ald2', element: 'O', x: 92, y: 85, label: '=O' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'single' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'single' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'single' },
        { id: 'b4', from: 'c4', to: 'c5', type: 'single' },
        { id: 'b5', from: 'c5', to: 'c6', type: 'single' },
        { id: 'b6', from: 'c6', to: 'c1', type: 'single' },
        { id: 'b7', from: 'c4', to: 'c7', type: 'single' },
        { id: 'b8', from: 'c7', to: 'c8', type: 'double' },
        { id: 'b9', from: 'c8', to: 'c9', type: 'single' },
        { id: 'b10', from: 'c9', to: 'c5', type: 'single' },
        { id: 'b11', from: 'c7', to: 'c_ald1', type: 'single' },
        { id: 'b12', from: 'c_ald1', to: 'o_ald1', type: 'double' },
        { id: 'b13', from: 'c8', to: 'c_ald2', type: 'single' },
        { id: 'b14', from: 'c_ald2', to: 'o_ald2', type: 'double' }
      ],
      keyFunctionalGroups: [
        { name: '1,4-Dialdehyde Motif', description: 'Reacts with fungal membrane sulfhydryl & amine groups.', color: '#D4AF37' },
        { name: 'Bicyclic Drimane Skeleton', description: 'Rigid hydrophobic core that pierces lipid bilayers.', color: '#00F0FF' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 639,
      frequencyTitle: '639 Hz • Cellular Equilibrium & Interconnection',
      description: 'Harmonic frequency promoting systemic micro-circulation, blood vascular stimulation, and fungal balance.',
      spectralPeaks: [
        { waveNumberCm1: 1725, bandType: 'α,β-unsaturated Aldehyde C=O', intensity: 'Sharp' },
        { waveNumberCm1: 1680, bandType: 'Conjugated C=C Stretch', intensity: 'Medium' },
        { waveNumberCm1: 2720, bandType: 'Aldehyde C-H Stretch Fermi doublet', intensity: 'Sharp' }
      ],
      elementalAffinity: 'Ahi (Fire)',
      vibrationalNote: 'E (639.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Horopito Chew for Toothache & Stomach Pain',
        preparationType: 'Chew / Decoction',
        description: 'Masticate a small fresh leaf directly against an aching tooth or steep in warm water for chronic digestive candidiasis.',
        tikangaProtocol: 'Respect the heat: Horopito is potent and should be used sparingly in small doses.',
        chemicalMechanism: 'Polygodial desensitizes TRPA1 pain receptors while killing oral fungal pathogens.'
      },
      {
        title: 'Kōpū Horopito (Circulatory Warmth Poultice)',
        preparationType: 'Poultice (Kōpū)',
        description: 'Crush bruised leaves with warm oil and apply over cold limbs or rheumatic joints to stimulate blood circulation.',
        tikangaProtocol: 'Combine with gentle karakia to encourage arterial warmth and flow.',
        chemicalMechanism: 'Triggers local histamine release and capsaicin-like vasodilation in micro-capillaries.'
      }
    ],
    growthRegion: {
      nzSpread: 'Highland and montane rain forests across South Island & Central North Island',
      habitat: 'Cool, wet, high-altitude podocarp forests',
      harvestSeason: 'Late Summer when red leaf mottling is most vivid'
    },
    accentColor: '#D4AF37',
    glowColor: 'rgba(212, 175, 55, 0.4)'
  },
  {
    id: 'kowhai',
    nativeName: 'Kōwhai',
    maoriNameWithMacron: 'Kōwhai',
    botanicalName: 'Sophora tetraptera',
    family: 'Fabaceae (Pea / Legume family)',
    etymology: {
      literalMeaning: 'Golden Yellow / Spring Awakening',
      culturalSignificance: 'The golden herald of spring in Aotearoa. Highly revered for its inner bark poultices for severe bruises, bone fractures, and pain.',
      roots: [
        { root: 'Kōwhai', meaning: 'Yellow / golden radiance', chemicalConnection: 'Named after its bright yellow flowers and dense alkaloid pigment.' }
      ]
    },
    primaryActiveCompound: 'Cytisine',
    secondaryActiveCompounds: ['Matrine', 'Anagyrine', 'Sophoranol', 'N-methylcytisine'],
    chemicalClass: 'Quinolizidine Alkaloid',
    chemicalFormula: 'C11H14N2O',
    molecularWeight: '190.24 g/mol',
    iupacName: '(1R,5S)-1,2,3,4,5,6-hexahydro-1,5-methanopyrido[1,2-a][1,5]diazocin-8-one',
    bioActivitySummary: 'Cytisine is a high-affinity partial agonist at nicotinic acetylcholine receptors (nAChRs), conferring profound central analgesic and neuromuscular activity.',
    medicinalCategories: ['Analgesic', 'Skin Healing', 'Antimicrobial'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 25, y: 50, label: 'Pyridone C1' },
        { id: 'c2', element: 'C', x: 35, y: 35, label: 'Pyridone C2' },
        { id: 'n1', element: 'N', x: 50, y: 35, label: 'N1 Bridgehead', functionalGroup: 'Diazocine Ring' },
        { id: 'c3', element: 'C', x: 65, y: 35, label: 'Bridge C3' },
        { id: 'c4', element: 'C', x: 75, y: 50, label: 'C4' },
        { id: 'n2', element: 'N', x: 65, y: 65, label: 'N2 Secondary Amine', functionalGroup: 'Secondary Amine' },
        { id: 'c5', element: 'C', x: 50, y: 65, label: 'C5' },
        { id: 'c6', element: 'C', x: 35, y: 65, label: 'C6' },
        { id: 'o1', element: 'O', x: 20, y: 35, label: '=O Pyridone Carbonyl', functionalGroup: 'Pyridone Carbonyl' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'double' },
        { id: 'b2', from: 'c2', to: 'n1', type: 'single' },
        { id: 'b3', from: 'n1', to: 'c3', type: 'single' },
        { id: 'b4', from: 'c3', to: 'c4', type: 'single' },
        { id: 'b5', from: 'c4', to: 'n2', type: 'single' },
        { id: 'b6', from: 'n2', to: 'c5', type: 'single' },
        { id: 'b7', from: 'c5', to: 'c6', type: 'single' },
        { id: 'b8', from: 'c6', to: 'c1', type: 'single' },
        { id: 'b9', from: 'c1', to: 'o1', type: 'double' }
      ],
      keyFunctionalGroups: [
        { name: 'Pyridone Ring System', description: 'Binds nicotinic acetylcholine receptors in the brain & spinal cord.', color: '#FF007A' },
        { name: 'Secondary Amine Bridge (N-H)', description: 'Crucial proton acceptor for neuro-receptor lock-and-key activation.', color: '#00FF87' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 852,
      frequencyTitle: '852 Hz • Neuro-Somatic Realignment',
      description: 'High-spectrum vibrational resonance tied to nerve impulse soothing, pain pathway dampening, and deep tissue recalibration.',
      spectralPeaks: [
        { waveNumberCm1: 1655, bandType: 'Pyridone Amide C=O', intensity: 'Strong' },
        { waveNumberCm1: 1580, bandType: 'Conjugated Aromatic Pyridine', intensity: 'Sharp' },
        { waveNumberCm1: 3300, bandType: 'Amine N-H Stretch', intensity: 'Medium' }
      ],
      elementalAffinity: 'Ahi (Fire)',
      vibrationalNote: 'A (852.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Poultice for Fractures, Bruises & Wounds',
        preparationType: 'Poultice (Kōpū)',
        description: 'Scrape the inner golden bark, boil into a thick paste, and bind firmly over bone fractures, deep bruises, or severe sprains.',
        tikangaProtocol: 'Strict warning: Internal ingestion of seeds or bark is toxic. Outer application only under tohunga guidance.',
        chemicalMechanism: 'Cytisine & Matrine diffuse transdermally to block peripheral pain receptors and suppress local tissue edema.'
      },
      {
        title: 'Kōwhai Bark Bath Wash for Shingles & Ringworm',
        preparationType: 'Topical Balm / Oil',
        description: 'Boil outer bark branches into a bath wash for skin lesions, shingles pain, and fungal rash.',
        tikangaProtocol: 'Dispose of boiled bark back to the base of the Kōwhai tree with blessing.',
        chemicalMechanism: 'Quinolizidine alkaloids exert anti-viral and anti-dermatophytic actions on skin epidermis.'
      }
    ],
    growthRegion: {
      nzSpread: 'Both North and South Islands along river margins and forest edges',
      habitat: 'Stream banks, open woodland, coastal cliffs',
      harvestSeason: 'Late Winter before flowering begins'
    },
    accentColor: '#FFD700',
    glowColor: 'rgba(255, 215, 0, 0.4)'
  },
  {
    id: 'totara',
    nativeName: 'Tōtara',
    maoriNameWithMacron: 'Tōtara',
    botanicalName: 'Podocarpus totara',
    family: 'Podocarpaceae (Podocarp family)',
    etymology: {
      literalMeaning: 'Everlasting Chief / Spiky Shield',
      culturalSignificance: 'The mighty chieftain tree of the forest, famed for its rot-resistant timber used in waka (canoes) and whare (meeting houses). Its heartwood yields Totarol.',
      roots: [
        { root: 'Tō', meaning: 'To drag, anchor, or establish firmly', chemicalConnection: 'Reflects the dense, decay-proof heartwood impregnated with Totarol.' },
        { root: 'Tāra', meaning: 'Spine, point, or protective shield', chemicalConnection: 'Reflects prickly leaves and cellular antimicrobial shield.' }
      ]
    },
    primaryActiveCompound: 'Totarol',
    secondaryActiveCompounds: ['Podocarpic Acid', 'Totarolone', 'Nagilactone C', 'Inumakilactone'],
    chemicalClass: 'Diterpenoid Phenol',
    chemicalFormula: 'C20H30O',
    molecularWeight: '286.45 g/mol',
    iupacName: '(1R,4aS,10aR)-1-isopropyl-1,4a-dimethyl-7-propyl-1,2,3,4,4a,9,10,10a-octahydrophenanthren-6-ol',
    bioActivitySummary: 'Totarol is an ultra-potent natural antimicrobial that destroys Gram-positive bacteria including MRSA, Mycobacterium tuberculosis, and Propionibacterium acnes at sub-micromolar concentrations.',
    medicinalCategories: ['Antimicrobial', 'Skin Healing', 'Anti-inflammatory', 'Antifungal'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 20, y: 50, label: 'Phenolic Ring C1' },
        { id: 'c2', element: 'C', x: 30, y: 35, label: 'C2' },
        { id: 'c3', element: 'C', x: 45, y: 35, label: 'C3' },
        { id: 'c4', element: 'C', x: 55, y: 50, label: 'C4' },
        { id: 'c5', element: 'C', x: 45, y: 65, label: 'C5' },
        { id: 'c6', element: 'C', x: 30, y: 65, label: 'C6' },
        { id: 'oh1', element: 'O', x: 10, y: 50, label: '-OH Phenolic', functionalGroup: 'Phenolic Hydroxyl' },
        { id: 'c_iso', element: 'C', x: 55, y: 35, label: 'Isopropyl C' },
        { id: 'c_ring2', element: 'C', x: 70, y: 50, label: 'Middle Ring' },
        { id: 'c_ring3', element: 'C', x: 85, y: 50, label: 'Diterpene Ring 3' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'aromatic' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'aromatic' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'aromatic' },
        { id: 'b4', from: 'c4', to: 'c5', type: 'aromatic' },
        { id: 'b5', from: 'c5', to: 'c6', type: 'aromatic' },
        { id: 'b6', from: 'c6', to: 'c1', type: 'aromatic' },
        { id: 'b7', from: 'c1', to: 'oh1', type: 'single' },
        { id: 'b8', from: 'c3', to: 'c_iso', type: 'single' },
        { id: 'b9', from: 'c4', to: 'c_ring2', type: 'single' },
        { id: 'b10', from: 'c_ring2', to: 'c_ring3', type: 'single' }
      ],
      keyFunctionalGroups: [
        { name: 'Phenolic Hydroxyl Group (-OH)', description: 'Donates hydrogen ions to break bacterial ATP synthase energy production.', color: '#00FF87' },
        { name: 'Isopropenyl Diterpene Skeleton', description: 'Lipophilic anchor that embeds inside bacterial cell membrane lipids.', color: '#00F0FF' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 432,
      frequencyTitle: '432 Hz • Ancient Earth Foundation & Mauri',
      description: 'Deep grounding frequency resonating with ancient old-growth forest mauri, cellular longevity, and structural stability.',
      spectralPeaks: [
        { waveNumberCm1: 3400, bandType: 'Phenolic -OH Hydrogen Bonded', intensity: 'Broad' },
        { waveNumberCm1: 1610, bandType: 'Aromatic C=C Ring Vibration', intensity: 'Strong' },
        { waveNumberCm1: 1280, bandType: 'Phenolic C-O Stretch', intensity: 'Sharp' }
      ],
      elementalAffinity: 'Whenua (Earth)',
      vibrationalNote: 'A (432.0 Hz Natural Pitch)'
    },
    rongoaPreparations: [
      {
        title: 'Tōtara Resin & Bark Salve for Acne & Chronic Ulcers',
        preparationType: 'Topical Balm / Oil',
        description: 'Extract heartwood resin into warm tallow or manuka oil to treat severe acne vulgaris, chronic boils, and bedsores.',
        tikangaProtocol: 'Gather fallen timber or heartwood resin naturally exuded; never cut into a living chief Tōtara tree trunk.',
        chemicalMechanism: 'Totarol completely inhibits bacterial efflux pumps and halts Propionibacterium acnes growth at 0.1 μg/mL.'
      },
      {
        title: 'Smoke Vapor for Venereal & Fevers',
        preparationType: 'Steam Vapor (Tawhiu)',
        description: 'Burn heartwood shavings on red hot coals in a closed shelter to fumigate skin pathogens and reduce high fevers.',
        tikangaProtocol: 'Conduct under elder oversight with pure intent and smoke cleansing karakia.',
        chemicalMechanism: 'Volatilized diterpenes disperse into mucosal airways and skin pores.'
      }
    ],
    growthRegion: {
      nzSpread: 'Lowland forest across North & South Islands',
      habitat: 'Fertile alluvial river plains and ancient forests',
      harvestSeason: 'Year-round from naturally fallen heartwood'
    },
    accentColor: '#39FF14',
    glowColor: 'rgba(57, 255, 20, 0.4)'
  },
  {
    id: 'kauri',
    nativeName: 'Kauri',
    maoriNameWithMacron: 'Kauri',
    botanicalName: 'Agathis australis',
    family: 'Araucariaceae (Ancient Conifer family)',
    etymology: {
      literalMeaning: 'Noble Monarch of the North',
      culturalSignificance: 'The ancient colossus tree of Northern Aotearoa. Kauri resin (Kapia) was burned as fuel, chewed as gum, and used as tattoo pigment (Tā moko).',
      roots: [
        { root: 'Kau', meaning: 'To swim, arise, or stand majestic', chemicalConnection: 'Reflects its massive height and resinous tree sap flow.' },
        { root: 'Ri', meaning: 'Screen, bond, or protective ring', chemicalConnection: 'Reflects its protective anti-fungal resin barrier against wounds.' }
      ]
    },
    primaryActiveCompound: 'Agathic Acid',
    secondaryActiveCompounds: ['Agatharesinol', 'Kauroic Acid', 'α-Pinene', 'Limonene'],
    chemicalClass: 'Diterpene Resin Acid',
    chemicalFormula: 'C20H30O4',
    molecularWeight: '334.45 g/mol',
    iupacName: '(1S,4aR,5S,8aR)-5-(2-carboxyethyl)-1,4a-dimethyl-6-methylene-decahydronaphthalene-1-carboxylic acid',
    bioActivitySummary: 'Agathic Acid and its resinous diterpenes form an impervious waterproof, antiseptic coating over tissue injuries while displaying broad-spectrum antibacterial activity.',
    medicinalCategories: ['Skin Healing', 'Antimicrobial', 'Respiratory'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 25, y: 45, label: 'Core C1' },
        { id: 'c2', element: 'C', x: 40, y: 30, label: 'C2' },
        { id: 'c3', element: 'C', x: 55, y: 30, label: 'C3' },
        { id: 'c4', element: 'C', x: 65, y: 45, label: 'C4' },
        { id: 'c5', element: 'C', x: 55, y: 60, label: 'C5' },
        { id: 'c6', element: 'C', x: 40, y: 60, label: 'C6' },
        { id: 'cooh1', element: 'C', x: 20, y: 25, label: '-COOH Acid 1', functionalGroup: 'Carboxylic Acid' },
        { id: 'cooh2', element: 'C', x: 80, y: 45, label: '-COOH Acid 2', functionalGroup: 'Carboxylic Acid' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'single' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'single' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'single' },
        { id: 'b4', from: 'c4', to: 'c5', type: 'single' },
        { id: 'b5', from: 'c5', to: 'c6', type: 'single' },
        { id: 'b6', from: 'c6', to: 'c1', type: 'single' },
        { id: 'b7', from: 'c2', to: 'cooh1', type: 'single' },
        { id: 'b8', from: 'c4', to: 'cooh2', type: 'single' }
      ],
      keyFunctionalGroups: [
        { name: 'Dual Carboxylic Acid (-COOH)', description: 'Forms durable resinous polymer matrix upon contact with oxygen.', color: '#00F0FF' },
        { name: 'Exocyclic Methylene (=CH2)', description: 'Target for antimicrobial radical cross-linking.', color: '#D4AF37' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 528,
      frequencyTitle: '528 Hz • Majestic Canopy Protection',
      description: 'Vibrational pitch aligned with ancient forest canopy resonance, crown chakra clarity, and cellular integrity.',
      spectralPeaks: [
        { waveNumberCm1: 1690, bandType: 'Carboxylic Acid C=O Stretch', intensity: 'Strong' },
        { waveNumberCm1: 1640, bandType: 'Exocyclic C=C Stretch', intensity: 'Medium' }
      ],
      elementalAffinity: 'Hau (Air)',
      vibrationalNote: 'C (528.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Kāpia Gum Decoction for Toothaches & Ulcers',
        preparationType: 'Chew / Decoction',
        description: 'Chew soft fresh Kauri resin mixed with PUHA juice to cleanse oral bacteria and seal bleeding gums.',
        tikangaProtocol: 'Collect resin only from natural trunk weeping. Never damage Kauri bark, respecting Kauri Dieback prevention protocols.',
        chemicalMechanism: 'Resin forms a protective barrier preventing bacterial adhesion while releasing steady antiseptic diterpenes.'
      }
    ],
    growthRegion: {
      nzSpread: 'Subtropical Northland & Coromandel Peninsula',
      habitat: 'Ridge tops and well-drained lowland northern forests',
      harvestSeason: 'Summer when resin naturally exudes'
    },
    accentColor: '#00F0FF',
    glowColor: 'rgba(0, 240, 255, 0.4)'
  },
  {
    id: 'harakeke',
    nativeName: 'Harakeke',
    maoriNameWithMacron: 'Harakeke',
    botanicalName: 'Phormium tenax',
    family: 'Asphodelaceae (Flax family)',
    etymology: {
      literalMeaning: 'Breath of the Land / Whānau Weave',
      culturalSignificance: 'The foundational plant of Māori weaving, clothing, ropes, and medicine. The base gel (Rongoā Harakeke) is a natural antiseptic burn gel.',
      roots: [
        { root: 'Hara', meaning: 'Vibrant leaf blade / breath', chemicalConnection: 'Reflects high fiber strength and mucilaginous leaf base gel.' },
        { root: 'Keke', meaning: 'Firmness and elasticity', chemicalConnection: 'Reflects tensile strength of cellulose fibers and hydrating polysaccharide gel.' }
      ]
    },
    primaryActiveCompound: 'Cucurbitacin I',
    secondaryActiveCompounds: ['Polysaccharide Mucilage', 'D-Xylose', 'D-Glucuronic Acid', 'Luteolin'],
    chemicalClass: 'Triterpenoid Glucoside & Mucilaginous Hydrocolloid',
    chemicalFormula: 'C30H42O7',
    molecularWeight: '514.65 g/mol',
    iupacName: '(2β,9β,10α,16α,23E)-2,16,20,25-tetrahydroxy-9-methyl-19-norlanosta-1,5,23-triene-3,11,22-trione',
    bioActivitySummary: 'Cucurbitacin I is a potent anti-inflammatory that inhibits STAT3 signaling pathways, while leaf-base polysaccharide gel hydrates burns and accelerates skin cell regeneration.',
    medicinalCategories: ['Skin Healing', 'Anti-inflammatory', 'Digestive', 'Analgesic'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 20, y: 50, label: 'Triterpene A-ring' },
        { id: 'c2', element: 'C', x: 35, y: 35, label: 'B-ring' },
        { id: 'c3', element: 'C', x: 50, y: 35, label: 'C-ring' },
        { id: 'c4', element: 'C', x: 65, y: 50, label: 'D-ring' },
        { id: 'c_side', element: 'C', x: 80, y: 40, label: 'Oxygenated Sidechain', functionalGroup: 'Cucurbitacin Sidechain' },
        { id: 'o_ket', element: 'O', x: 35, y: 20, label: '=O Ketone' },
        { id: 'oh_hyd', element: 'O', x: 88, y: 30, label: '-OH Hydroxyl' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'single' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'single' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'single' },
        { id: 'b4', from: 'c4', to: 'c_side', type: 'single' },
        { id: 'b5', from: 'c2', to: 'o_ket', type: 'double' },
        { id: 'b6', from: 'c_side', to: 'oh_hyd', type: 'single' }
      ],
      keyFunctionalGroups: [
        { name: 'Cucurbitacin Triterpenoid Core', description: 'Blocks pro-inflammatory cytokine signal transduction.', color: '#00FF87' },
        { name: 'Hydrocolloid Mucilage Gel', description: 'Protective moisture barrier that speeds epidermal re-epithelialization.', color: '#00F0FF' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 432,
      frequencyTitle: '432 Hz • Gentle Soothing & Epidermal Hydration',
      description: 'Harmonic frequency associated with skin cooling, moisture retention, and emotional balance within the whānau structure.',
      spectralPeaks: [
        { waveNumberCm1: 3350, bandType: 'Polysaccharide O-H Stretch', intensity: 'Broad' },
        { waveNumberCm1: 1710, bandType: 'Triterpene Ketone C=O', intensity: 'Strong' }
      ],
      elementalAffinity: 'Wai (Water)',
      vibrationalNote: 'A (432.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Harakeke Leaf Gel for Burns, Scalds & Boils',
        preparationType: 'Topical Balm / Oil',
        description: 'Scrape the fresh translucent gel directly from the leaf base (Rito junction) and apply generously over sunburns, scalds, or open cuts.',
        tikangaProtocol: 'Never harvest the central child leaf (Rito) or its parents (Awhi Rito). Harvest only outer grandparent leaves to keep the bush living.',
        chemicalMechanism: 'Gel polysaccharides trap moisture while Cucurbitacin I prevents burn shock inflammation.'
      },
      {
        title: 'Root Juice Intestinal Cleanse',
        preparationType: 'Infusion (Waikawa)',
        description: 'Boil taproot decoction as a powerful laxative and blood purifier for intestinal parasites.',
        tikangaProtocol: 'Prepare under skilled tohunga direction due to strong purgative action.',
        chemicalMechanism: 'Anthraquinone glucosides stimulate intestinal peristalsis.'
      }
    ],
    growthRegion: {
      nzSpread: 'Entire New Zealand in swamps, coastal margins, and lowland valleys',
      habitat: 'Wetlands, stream banks, open exposed hillsides',
      harvestSeason: 'Year-round (Early morning, avoiding rain)'
    },
    accentColor: '#00FF87',
    glowColor: 'rgba(0, 255, 135, 0.4)'
  },
  {
    id: 'rata',
    nativeName: 'Rātā',
    maoriNameWithMacron: 'Rātā',
    botanicalName: 'Metrosideros umbellata',
    family: 'Myrtaceae (Myrtle family)',
    etymology: {
      literalMeaning: 'Crimson Flame Canopy',
      culturalSignificance: 'The glorious crimson-flowered tree of South Westland rain forests. Its bark produces a deeply astringent, red healing wash.',
      roots: [
        { root: 'Rātā', meaning: 'Fiery crimson bloom / firm embrace', chemicalConnection: 'Reflects its intense red polyphenols and rich tannin astringency.' }
      ]
    },
    primaryActiveCompound: 'Betulinic Acid',
    secondaryActiveCompounds: ['Ellagic Acid', 'Galloylglucose', 'Quercitrin', 'Metrosiderone'],
    chemicalClass: 'Pentacyclic Triterpenoid & Tannin',
    chemicalFormula: 'C30H48O3',
    molecularWeight: '456.70 g/mol',
    iupacName: '(3β)-3-hydroxyLup-20(29)-en-28-oic acid',
    bioActivitySummary: 'Betulinic Acid is a potent anti-inflammatory, anti-retroviral, and anti-melanoma agent that induces apoptosis in damaged cells.',
    medicinalCategories: ['Anti-inflammatory', 'Skin Healing', 'Astringent', 'Antimicrobial'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 20, y: 50, label: 'Lupane Ring A' },
        { id: 'c2', element: 'C', x: 35, y: 35, label: 'Ring B' },
        { id: 'c3', element: 'C', x: 50, y: 35, label: 'Ring C' },
        { id: 'c4', element: 'C', x: 65, y: 50, label: 'Ring D' },
        { id: 'c5', element: 'C', x: 75, y: 65, label: 'Ring E (5-membered)' },
        { id: 'cooh', element: 'C', x: 88, y: 65, label: '-COOH C28', functionalGroup: 'Carboxylic Acid' },
        { id: 'oh', element: 'O', x: 10, y: 50, label: '-OH C3', functionalGroup: '3-Beta Hydroxyl' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'single' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'single' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'single' },
        { id: 'b4', from: 'c4', to: 'c5', type: 'single' },
        { id: 'b5', from: 'c5', to: 'cooh', type: 'single' },
        { id: 'b6', from: 'c1', to: 'oh', type: 'single' }
      ],
      keyFunctionalGroups: [
        { name: 'Pentacyclic Lupane Core', description: 'Inserts into cell mitochondrial membranes to regulate cellular apoptosis.', color: '#FF007A' },
        { name: '28-Carboxylic Acid', description: 'Crucial binding moiety for topoisomerase enzyme inhibition.', color: '#D4AF37' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 639,
      frequencyTitle: '639 Hz • Crimson Vitality & Vascular Tone',
      description: 'Vibrational tone tied to blood tissue regeneration, vascular contraction, and cellular renewal.',
      spectralPeaks: [
        { waveNumberCm1: 1685, bandType: 'Triterpene Carboxylic Acid C=O', intensity: 'Strong' },
        { waveNumberCm1: 3450, bandType: 'Phenolic & Triterpene -OH', intensity: 'Broad' }
      ],
      elementalAffinity: 'Ahi (Fire)',
      vibrationalNote: 'E (639.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Bark Decoction for Ringworm, Diarrhea & Aching Muscles',
        preparationType: 'Infusion (Waikawa)',
        description: 'Boil red inner bark into a rich ruby infusion to halt internal bleeding, chronic diarrhea, or inflamed gums.',
        tikangaProtocol: 'Acknowledge the sacred crimson flowers before bark collection.',
        chemicalMechanism: 'Ellagic acid tannins bind and cross-link mucosal proteins, instantly reducing fluid exudation and inflammation.'
      }
    ],
    growthRegion: {
      nzSpread: 'West Coast South Island & Subantarctic Islands',
      habitat: 'Montane high-rainfall forests',
      harvestSeason: 'Autumn bark collection'
    },
    accentColor: '#FF007A',
    glowColor: 'rgba(255, 0, 122, 0.4)'
  },
  {
    id: 'karaka',
    nativeName: 'Karaka',
    maoriNameWithMacron: 'Karaka',
    botanicalName: 'Corynocarpus laevigatus',
    family: 'Corynocarpaceae (Karaka family)',
    etymology: {
      literalMeaning: 'Orange Fruit / Sacred Grove Tree',
      culturalSignificance: 'Planted by ancestral waka navigators around kainga (villages) as a vital winter food source. Kernels contain Karakin which requires precise traditional baking and running-water washing.',
      roots: [
        { root: 'Karaka', meaning: 'Orange color / calling forth', chemicalConnection: 'Named for its vibrant orange drupes and rich glucoside chemistry.' }
      ]
    },
    primaryActiveCompound: 'Karakin',
    secondaryActiveCompounds: ['Corynocarpin', '3-Nitropropanoic Acid (3-NPA)', 'Lutein'],
    chemicalClass: 'Nitropropanoyl Glucoside Alkaloid',
    chemicalFormula: 'C15H21N3O15',
    molecularWeight: '483.34 g/mol',
    iupacName: '1,2,6-tris-O-(3-nitropropanoyl)-β-D-glucopyranose',
    bioActivitySummary: 'Raw Karakin breaks down into 3-NPA (succinate dehydrogenase inhibitor). Traditional rongoā processing converts this via heat hydrolysis into a non-toxic, highly nourishing staple and poultice ingredient.',
    medicinalCategories: ['Skin Healing', 'Analgesic', 'Antimicrobial'],
    chemicalStructure: {
      atoms: [
        { id: 'c_glu', element: 'C', x: 30, y: 50, label: 'Glucose Ring' },
        { id: 'o_glu', element: 'O', x: 20, y: 40, label: 'Pyranose O' },
        { id: 'nitro1', element: 'NO2', x: 50, y: 30, label: 'Nitro Group 1', functionalGroup: '3-Nitropropanoyl Group' },
        { id: 'nitro2', element: 'NO2', x: 65, y: 50, label: 'Nitro Group 2', functionalGroup: '3-Nitropropanoyl Group' },
        { id: 'nitro3', element: 'NO2', x: 50, y: 70, label: 'Nitro Group 3', functionalGroup: '3-Nitropropanoyl Group' }
      ],
      bonds: [
        { id: 'b1', from: 'c_glu', to: 'o_glu', type: 'single' },
        { id: 'b2', from: 'c_glu', to: 'nitro1', type: 'single' },
        { id: 'b3', from: 'c_glu', to: 'nitro2', type: 'single' },
        { id: 'b4', from: 'c_glu', to: 'nitro3', type: 'single' }
      ],
      keyFunctionalGroups: [
        { name: 'β-D-Glucopyranose Core', description: 'Central sugar matrix hydrolyzed by prolonged thermal cooking.', color: '#00F0FF' },
        { name: 'Nitropropanoyl Ester Branches', description: 'Thermolabile bonds that break apart in boiling running water.', color: '#FFD700' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 741,
      frequencyTitle: '741 Hz • Thermal Alchemy & Detoxification',
      description: 'Resonance associated with molecular transformation, ancestral processing, and deep clearing.',
      spectralPeaks: [
        { waveNumberCm1: 1740, bandType: 'Ester Carbonyl C=O', intensity: 'Strong' },
        { waveNumberCm1: 1550, bandType: 'Aliphatic Nitro -NO2 Asymmetric Stretch', intensity: 'Sharp' }
      ],
      elementalAffinity: 'Whenua (Earth)',
      vibrationalNote: 'F# (741.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Karaka Leaf Poultice for Deep Wounds & Pain',
        preparationType: 'Poultice (Kōpū)',
        description: 'Apply the glossy green upper side of the leaf to draw out infection and soothe wounds; use the underside to speed healing.',
        tikangaProtocol: 'Strict adherence to traditional leaf-orientation rules passed down by tohunga.',
        chemicalMechanism: 'Surface leaf wax prevents air exposure while active flavonoids soothe local cutaneous nerve endings.'
      }
    ],
    growthRegion: {
      nzSpread: 'Coastal North Island, Chatham Islands, and northern South Island',
      habitat: 'Coastal groves and ancient village sites',
      harvestSeason: 'Autumn for fruit, year-round for leaves'
    },
    accentColor: '#FF8C00',
    glowColor: 'rgba(255, 140, 0, 0.4)'
  },
  {
    id: 'tarata',
    nativeName: 'Tarata (Lemonwood)',
    maoriNameWithMacron: 'Tarata',
    botanicalName: 'Pittosporum eugenioides',
    family: 'Pittosporaceae (Lemonwood family)',
    etymology: {
      literalMeaning: 'Resinous Lemon Scented Shield',
      culturalSignificance: 'Bruised leaves release a powerful citrus lemon fragrance. Used traditionally to make scented oils (Piripiri) and resinous gum.',
      roots: [
        { root: 'Tarata', meaning: 'Sharp citrus aroma / clear mind', chemicalConnection: 'Reflects high concentration of monoterpene citrus volatiles.' }
      ]
    },
    primaryActiveCompound: 'Terpinene-4-ol',
    secondaryActiveCompounds: ['Eucalyptol (1,8-Cineole)', 'Saponins', 'Limonene', 'Nonane'],
    chemicalClass: 'Monoterpene Alcohol & Volatile Essential Oil',
    chemicalFormula: 'C10H18O',
    molecularWeight: '154.25 g/mol',
    iupacName: '1-4-isopropyl-1-methylcyclohex-3-en-1-ol',
    bioActivitySummary: 'Terpinene-4-ol and Eucalyptol combine to exert potent broad-spectrum antibacterial, decongestant, and anti-inflammatory activity.',
    medicinalCategories: ['Antimicrobial', 'Respiratory', 'Skin Healing', 'Circulation Stimulant'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 30, y: 50, label: 'Cyclohexene C1' },
        { id: 'c2', element: 'C', x: 45, y: 35, label: 'C2' },
        { id: 'c3', element: 'C', x: 60, y: 35, label: 'C3' },
        { id: 'c4', element: 'C', x: 70, y: 50, label: 'C4' },
        { id: 'oh', element: 'O', x: 82, y: 40, label: '-OH Hydroxyl', functionalGroup: 'Tertiary Alcohol' },
        { id: 'c_iso', element: 'C', x: 80, y: 65, label: 'Isopropyl' }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'double' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'single' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'single' },
        { id: 'b4', from: 'c4', to: 'oh', type: 'single' },
        { id: 'b5', from: 'c4', to: 'c_iso', type: 'single' }
      ],
      keyFunctionalGroups: [
        { name: 'Tertiary Alcohol (-OH)', description: 'Key moiety that disrupts bacterial cellular respiration.', color: '#00FF87' },
        { name: 'Monoterpene Cyclohexene Ring', description: 'Highly volatile aromatic molecule that easily vaporizes into airways.', color: '#00F0FF' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 528,
      frequencyTitle: '528 Hz • Aromatic Clarity & Respiratory Vigor',
      description: 'Vibrational frequency tied to nasal passage clearing, mental focus, and energetic cleansing.',
      spectralPeaks: [
        { waveNumberCm1: 3400, bandType: 'Alcohol -OH Stretch', intensity: 'Broad' },
        { waveNumberCm1: 1660, bandType: 'Cyclohexene C=C Stretch', intensity: 'Medium' }
      ],
      elementalAffinity: 'Hau (Air)',
      vibrationalNote: 'C (528.0 Hz Harmonic)'
    },
    rongoaPreparations: [
      {
        title: 'Tarata Aromatic Steam & Scented Oil Wash',
        preparationType: 'Steam Vapor (Tawhiu)',
        description: 'Crush leaves into hot water for an invigorating facial steam to clear head colds, sinusitis, and skin blemishes.',
        tikangaProtocol: 'Inhale deeply while invoking the refreshing energy of Hau-ora (vital breath).',
        chemicalMechanism: 'Eucalyptol thins airway mucus while Terpinene-4-ol kills respiratory bacterial spores.'
      }
    ],
    growthRegion: {
      nzSpread: 'Lowland forest margins across North & South Islands',
      habitat: 'Stream banks, forest clearings',
      harvestSeason: 'Spring when young leaves produce peak citrus fragrance'
    },
    accentColor: '#39FF14',
    glowColor: 'rgba(57, 255, 20, 0.4)'
  },
  {
    id: 'pohuehue',
    nativeName: 'Pōhuehue (Wire Vine)',
    maoriNameWithMacron: 'Pōhuehue',
    botanicalName: 'Muehlenbeckia complexa',
    family: 'Polygonaceae (Buckwheat family)',
    etymology: {
      literalMeaning: 'The Entwined Living Shield / Tangled Net of Life',
      culturalSignificance: 'A resilient coastal scrambling vine forming springy mounds that anchor fragile sand dunes. Host plant for copper butterflies, sacred binding cordage, and soothing skin poultices.',
      roots: [
        { root: 'Pōhue', meaning: 'Climbing vine / dense entwined growth', chemicalConnection: 'Reflects high tannin concentration and fibrous structural polyphenol networks.' },
        { root: 'Hue', meaning: 'Gourd / holding vessel / protective enclosure', chemicalConnection: 'Signifies protective antioxidant barrier and succulent moisture-retaining mucilage.' }
      ]
    },
    primaryActiveCompound: 'Catechin',
    secondaryActiveCompounds: ['Epicatechin', 'Rutin (Quercetin rutinoside)', 'Gallic Acid', 'Condensed Proanthocyanidins', 'Emodin'],
    chemicalClass: 'Flavan-3-ol Polyphenol & Condensed Tannin',
    chemicalFormula: 'C15H14O6',
    molecularWeight: '290.27 g/mol',
    iupacName: '(2R,3S)-2-(3,4-dihydroxyphenyl)-3,4-dihydro-2H-chromene-3,5,7-triol',
    bioActivitySummary: 'Catechin and condensed tannins precipitate exposed proteins to form a protective antimicrobial barrier over wounds, scavenge free radicals, and promote rapid epidermal tissue repair.',
    medicinalCategories: ['Skin Healing', 'Anti-inflammatory', 'Astringent', 'Antimicrobial'],
    chemicalStructure: {
      atoms: [
        { id: 'c1', element: 'C', x: 20, y: 45, label: 'C5 (A-ring)' },
        { id: 'c2', element: 'C', x: 30, y: 35, label: 'C6' },
        { id: 'c3', element: 'C', x: 42, y: 40, label: 'C7' },
        { id: 'c4', element: 'C', x: 44, y: 55, label: 'C8' },
        { id: 'c5', element: 'C', x: 34, y: 65, label: 'C9' },
        { id: 'c6', element: 'C', x: 22, y: 60, label: 'C10' },
        { id: 'o_pyr', element: 'O', x: 44, y: 70, label: 'O1 (Pyran Ring)', functionalGroup: 'Heterocyclic Ether' },
        { id: 'c_c2', element: 'C', x: 56, y: 65, label: 'C2 (Chiral)' },
        { id: 'c_c3', element: 'C', x: 62, y: 50, label: 'C3 (3-OH)' },
        { id: 'oh3', element: 'O', x: 74, y: 48, label: '3-OH', functionalGroup: 'Aliphatic Hydroxyl' },
        { id: 'c_c4', element: 'C', x: 54, y: 40, label: 'C4' },
        { id: 'c_b1', element: 'C', x: 65, y: 78, label: "C1' (B-ring)" },
        { id: 'c_b2', element: 'C', x: 77, y: 75, label: "C2'" },
        { id: 'c_b3', element: 'C', x: 86, y: 84, label: "C3'" },
        { id: 'oh_b3', element: 'O', x: 96, y: 80, label: "3'-OH", functionalGroup: 'Catechol Di-OH' },
        { id: 'c_b4', element: 'C', x: 83, y: 96, label: "C4'" },
        { id: 'oh_b4', element: 'O', x: 92, y: 104, label: "4'-OH", functionalGroup: 'Catechol Di-OH' },
        { id: 'c_b5', element: 'C', x: 71, y: 99, label: "C5'" },
        { id: 'c_b6', element: 'C', x: 62, y: 90, label: "C6'" }
      ],
      bonds: [
        { id: 'b1', from: 'c1', to: 'c2', type: 'aromatic' },
        { id: 'b2', from: 'c2', to: 'c3', type: 'aromatic' },
        { id: 'b3', from: 'c3', to: 'c4', type: 'aromatic' },
        { id: 'b4', from: 'c4', to: 'c5', type: 'aromatic' },
        { id: 'b5', from: 'c5', to: 'c6', type: 'aromatic' },
        { id: 'b6', from: 'c6', to: 'c1', type: 'aromatic' },
        { id: 'b7', from: 'c5', to: 'o_pyr', type: 'single' },
        { id: 'b8', from: 'o_pyr', to: 'c_c2', type: 'single' },
        { id: 'b9', from: 'c_c2', to: 'c_c3', type: 'single' },
        { id: 'b10', from: 'c_c3', to: 'oh3', type: 'single' },
        { id: 'b11', from: 'c_c3', to: 'c_c4', type: 'single' },
        { id: 'b12', from: 'c_c4', to: 'c4', type: 'single' },
        { id: 'b13', from: 'c_c2', to: 'c_b1', type: 'single' },
        { id: 'b14', from: 'c_b1', to: 'c_b2', type: 'aromatic' },
        { id: 'b15', from: 'c_b2', to: 'c_b3', type: 'aromatic' },
        { id: 'b16', from: 'c_b3', to: 'c_b4', type: 'aromatic' },
        { id: 'b17', from: 'c_b4', to: 'c_b5', type: 'aromatic' },
        { id: 'b18', from: 'c_b5', to: 'c_b6', type: 'aromatic' },
        { id: 'b19', from: 'c_b6', to: 'c_b1', type: 'aromatic' },
        { id: 'b20', from: 'c_b3', to: 'oh_b3', type: 'single' },
        { id: 'b21', from: 'c_b4', to: 'oh_b4', type: 'single' }
      ],
      keyFunctionalGroups: [
        { name: 'Catechol B-ring (3\',4\'-Di-OH)', description: 'Powerful free-radical neutralizing and electron-donating antioxidant center.', color: '#00FF87' },
        { name: 'Flavan-3-ol Chromane Core', description: 'Binds cellular structural proteins to crosslink collagen and tighten damaged tissue.', color: '#00F0FF' },
        { name: '3-Hydroxyl (-OH)', description: 'Chiral hydroxyl contributing to hydrophilic hydrogen-bonding and membrane stabilizing effects.', color: '#D4AF37' }
      ]
    },
    harmonicResonance: {
      frequencyHz: 417,
      frequencyTitle: '417 Hz • Cutaneous Regeneration & Earth Grounding',
      description: 'Vibrational frequency aligned with cellular restoration, tissue repair, and deep bio-matrix stabilization.',
      spectralPeaks: [
        { waveNumberCm1: 3350, bandType: 'Phenolic -OH Broad Stretch', intensity: 'Broad' },
        { waveNumberCm1: 1610, bandType: 'Aromatic C=C Skeletal Vibration', intensity: 'Strong' },
        { waveNumberCm1: 1280, bandType: 'Flavan-3-ol C-O Ether Ring Stretch', intensity: 'Medium' }
      ],
      elementalAffinity: 'Whenua (Earth)',
      vibrationalNote: 'G# (417.0 Hz Solfeggio Repair)'
    },
    rongoaPreparations: [
      {
        title: 'Pōhuehue Leaf & Stem Maceration Poultice',
        preparationType: 'Poultice (Kōpū)',
        description: 'Bruise and crush young wiry vines and leaves into a paste; apply directly to soothe grazes, minor burns, insect bites, and skin abrasions.',
        tikangaProtocol: 'Gather trailing outer runners only; leave the central sand-anchoring root undisturbed. Offer the first cut leaf back to Papatūānuku.',
        chemicalMechanism: 'Condensed tannins precipitate surface proteins to create a natural antiseptic seal while catechin dampens inflammatory cytokine cascades.'
      },
      {
        title: 'Pōhuehue Astringent Wash & Soothing Bath',
        preparationType: 'Infusion (Waikawa)',
        description: 'Steep handfuls of leaves and stems in warm water to yield a golden-amber wash for irritated or sunburned skin.',
        tikangaProtocol: 'Harvest in the early morning light when plant sap and bioflavonoid density are elevated.',
        chemicalMechanism: 'Water-soluble flavonoids and mucilage coat exposed nerve endings to relieve burning and swelling.'
      }
    ],
    growthRegion: {
      nzSpread: 'North, South, and Stewart Islands (widespread in coastal and lowland zones)',
      habitat: 'Coastal sand dunes, gravelly riverbeds, rocky shores, and open shrublands',
      harvestSeason: 'Spring to late summer (peaking during rapid shoot growth and flowering)'
    },
    accentColor: '#00FF87',
    glowColor: 'rgba(0, 255, 135, 0.4)'
  }
];

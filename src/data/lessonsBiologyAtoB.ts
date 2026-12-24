import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

/**
 * IB Biology (2025 Syllabus) — Theme A (Unity & Diversity: 56 subtopics) & Theme B (Form & Function: 61 subtopics)
 * Total in this module: 19 official sections · 117 subtopics
 */
const BIOLOGY_A_TO_B_SPECS: CompactSectionSpec[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // THEME A: UNITY & DIVERSITY (9 sections · 56 subtopics)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bio-1',
    subIndex: 0,
    title: 'A1.1 Water',
    summary:
      'Water’s polar covalent bonds create hydrogen bonding that gives liquid water cohesive, adhesive, solvent, and thermal properties essential for all living cells.',
    concepts: [
      {
        heading: 'A1.1.1 Water as the medium for life',
        detail:
          'The first cells originated in liquid water because aqueous solutions allow dissolved reactants to collide freely and drive metabolic reactions. Roughly 70–85% of a living cell’s cytoplasm is water, serving as both solvent and structural environment.',
      },
      {
        heading: 'A1.1.2 Polar covalent bonds & hydrogen bonding',
        detail:
          'Oxygen attracts shared electrons much more strongly than hydrogen, creating partial negative (δ−) and partial positive (δ+) poles inside each water molecule. Weak electrostatic attractions called hydrogen bonds form between the δ+ H of one molecule and the δ− O of a neighbor.',
      },
      {
        heading: 'A1.1.3 Cohesion & consequences for organisms',
        detail:
          'Cohesion is the attraction between identical water molecules via hydrogen bonds. It enables unbroken columns of water to be pulled up plant xylem vessels under tension and produces surface tension strong enough to support insects such as pond skaters.',
      },
      {
        heading: 'A1.1.4 Adhesion & capillary action in biology',
        detail:
          'Adhesion is the attraction of polar water molecules to other polar or charged surfaces such as cellulose cell walls. Combined with cohesion, adhesion drives capillary action in soil pores and keeps leaf cell walls moist for gas exchange.',
      },
      {
        heading: 'A1.1.5 Solvent properties & biological transport',
        detail:
          'Water dissolves polar and ionic hydrophilic solutes by forming hydration shells around them, allowing blood plasma and plant sap to transport glucose, amino acids, and mineral ions. Non-polar hydrophobic lipids do not dissolve and require lipoprotein carriers.',
      },
      {
        heading: 'A1.1.6 Physical properties in aquatic habitats',
        detail:
          'Compared with air, water has far higher buoyancy, viscosity, thermal conductivity, and specific heat capacity. Aquatic organisms like ringed seals and black-throated loons evolve streamlined bodies and insulating blubber or feathers to balance heat loss and drag.',
      },
      {
        heading: 'A1.1.7 Extraplanetary origin & retention of Earth’s water (HL)',
        hlOnly: true,
        detail:
          'Hypotheses propose that water arrived on early Earth via icy asteroids and comets after the planet cooled. Earth retained liquid oceans because its mass generates sufficient gravity and its orbital distance keeps surface temperatures between 0 °C and 100 °C.',
      },
      {
        heading: 'A1.1.8 Search for extraterrestrial life & the Goldilocks zone (HL)',
        hlOnly: true,
        detail:
          'Astrobiologists focus on exoplanets inside the habitable (Goldilocks) zone where stellar radiation allows liquid water to persist on the surface. Detecting water vapor in exoplanet atmospheres via transit spectroscopy is a primary biosignature filter.',
      },
    ],
    workedExample: {
      scenario:
        'Explain why tall redwood trees can transport liquid water over 100 meters vertically without a mechanical pump.',
      analysis:
        'Evaporation from leaf mesophyll generates negative pressure (tension) that pulls the water column upward. Cohesion via hydrogen bonds prevents the column from snapping, while adhesion to hydrophilic cellulose walls counteracts gravity.',
    },
    markschemeChecklist: [
      'Distinguish intramolecular polar covalent bonds from intermolecular hydrogen bonds.',
      'Link each property (cohesion, adhesion, specific heat) explicitly to a named organismal consequence.',
      'Contrast water with air on buoyancy, viscosity, thermal conductivity, and specific heat capacity.',
    ],
    quickCheck: {
      question: 'Which attraction holds two separate water molecules together during xylem transpiration?',
      options: [
        'Non-polar covalent bonds between hydrogen atoms',
        'Hydrogen bonds between δ+ hydrogen and δ− oxygen of neighboring molecules',
        'Ionic bonds formed by electron transfer',
      ],
      correctIndex: 1,
      explanation:
        'Polar covalent bonds exist within a single H₂O molecule; intermolecular hydrogen bonds link neighboring water molecules to create cohesion.',
    },
  },
  {
    topicId: 'bio-1',
    subIndex: 1,
    title: 'A1.2 Nucleic acids',
    summary:
      'DNA and RNA are polymers of nucleotides whose antiparallel strands and complementary base pairing store and transmit genetic information across all life.',
    concepts: [
      {
        heading: 'A1.2.1 DNA as universal genetic material',
        detail:
          'All cellular organisms use DNA to store hereditary instructions, while some viruses use RNA. Continuity of DNA sequence across generations explains how traits pass reliably from parent to offspring.',
      },
      {
        heading: 'A1.2.2 Nucleotide monomers & covalent backbone',
        detail:
          'Every nucleotide consists of a five-carbon pentose sugar, a phosphate group attached to carbon-5, and a nitrogenous base attached to carbon-1. Condensation reactions join nucleotides via phosphodiester bonds between the 3′ hydroxyl and 5′ phosphate.',
      },
      {
        heading: 'A1.2.3 Sugar-phosphate backbone stability',
        detail:
          'Alternating covalently bonded sugars and phosphates create a strong, chemically stable outer backbone that protects the genetic code from spontaneous breakage while leaving nitrogenous bases exposed inward.',
      },
      {
        heading: 'A1.2.4 Nitrogenous bases & RNA structure',
        detail:
          'RNA is typically a single-stranded polymer built from ribose sugar and the four bases adenine (A), cytosine (C), guanine (G), and uracil (U). Its shorter, flexible strands act as temporary messengers and catalytic scaffolds.',
      },
      {
        heading: 'A1.2.5 DNA double helix & complementary base pairing',
        detail:
          'DNA consists of two antiparallel strands twisted into a double helix held together by hydrogen bonds between complementary bases: A pairs with T (2 H-bonds) and C pairs with G (3 H-bonds).',
      },
      {
        heading: 'A1.2.6 Limitless sequence diversity & information storage',
        detail:
          'Because any of the four bases can occur at any position along a DNA molecule millions of base pairs long (4ⁿ combinations), DNA has virtually infinite capacity to encode unique polypeptides and regulatory elements.',
      },
      {
        heading: 'A1.2.7 Antiparallel 5′→3′ directionality in nucleic acids (HL)',
        hlOnly: true,
        detail:
          'The two DNA strands run in opposite directions (one 5′→3′, the other 3′→5′). Enzymes such as DNA polymerase and RNA polymerase only synthesize new nucleic acid polymers in the 5′→3′ direction.',
      },
      {
        heading: 'A1.2.8 Purine-to-pyrimidine pairing & helix width (HL)',
        hlOnly: true,
        detail:
          'Double-ring purines (A and G) always pair with single-ring pyrimidines (T/U and C). This 1:1 purine-pyrimidine rule keeps the diameter of the DNA double helix uniform at ~2 nm so replication enzymes fit accurately.',
      },
      {
        heading: 'A1.2.9 Nucleosomes & eukaryotic DNA packaging (HL)',
        hlOnly: true,
        detail:
          'Eukaryotic DNA wraps roughly twice around an octamer of positively charged histone proteins, stabilized by an H1 linker histone to form a nucleosome. Nucleosomes compact meters of DNA into chromosomes and help regulate transcription.',
      },
      {
        heading: 'A1.2.10 Hershey–Chase evidence for DNA as genetic material (HL)',
        hlOnly: true,
        detail:
          'Hershey and Chase labeled bacteriophage protein coats with radioactive sulfur (³⁵S) and DNA with radioactive phosphorus (³²P). Only ³²P entered bacterial cells and directed new viral production, falsifying the hypothesis that protein carries heredity.',
      },
    ],
    workedExample: {
      scenario: 'A double-stranded DNA sample contains 22% guanine bases. Deduce the percentage of thymine.',
      analysis:
        'By complementary pairing, G = C = 22%, giving 44% G+C combined. The remaining 56% splits equally between A and T, so thymine makes up 28% of the bases.',
    },
    markschemeChecklist: [
      'Specify phosphodiester bonds along the backbone and hydrogen bonds between complementary bases.',
      'Contrast DNA vs RNA on three features: sugar (deoxyribose vs ribose), bases (T vs U), and strands (double vs single).',
      'Explain Hershey–Chase using why ³²P labels DNA and ³⁵S labels protein.',
    ],
    quickCheck: {
      question: 'Why does DNA maintain a constant helix diameter along its entire length?',
      options: [
        'Each base pair links one double-ring purine with one single-ring pyrimidine.',
        'All four nitrogenous bases have the exact same single-ring molecular size.',
        'Histone proteins physically stretch narrow sections of the helix.',
      ],
      correctIndex: 0,
      explanation: 'Pairing a two-ring purine (A or G) with a one-ring pyrimidine (T or C) keeps every rung three rings wide.',
    },
  },
  {
    topicId: 'bio-1',
    subIndex: 2,
    title: 'A2.1 Origins of cells (HL)',
    summary:
      'Prebiotic chemistry, self-assembling lipid vesicles, catalytic RNA, and deep-sea hydrothermal vents explain how the first cellular life emerged from non-living matter.',
    concepts: [
      {
        heading: 'A2.1.1 Conditions on prebiotic Earth (HL)',
        hlOnly: true,
        detail:
          'Early Earth (~4 billion years ago) had a reducing atmosphere lacking free oxygen and ozone, intense UV radiation, volcanic outgassing, and frequent lightning—conditions that permitted spontaneous synthesis of simple carbon compounds.',
      },
      {
        heading: 'A2.1.2 Cells as the smallest units of self-sustaining life (HL)',
        hlOnly: true,
        detail:
          'A living cell must maintain a distinct internal chemistry separated by a membrane, catalyze metabolism, and replicate heritable instructions. Non-living sub-cellular components cannot sustain all life functions independently.',
      },
      {
        heading: 'A2.1.3 Spontaneous synthesis, Miller–Urey & vesicles (HL)',
        hlOnly: true,
        detail:
          'Miller and Urey sparked methane, ammonia, hydrogen, and water vapor to form amino acids abiotically. Amphipathic fatty acids spontaneously coalesce in water into bilayer vesicles that enclose internal chemistry.',
      },
      {
        heading: 'A2.1.4 RNA world hypothesis & ribozymes (HL)',
        hlOnly: true,
        detail:
          'Before DNA and protein enzymes evolved, RNA likely served both roles simultaneously: storing sequence information and folding into catalytic ribozymes capable of self-replication and peptide bond formation.',
      },
      {
        heading: 'A2.1.5 LUCA & alkaline hydrothermal vents (HL)',
        hlOnly: true,
        detail:
          'The Last Universal Common Ancestor (LUCA) is inferred from shared genetic code and ~355 conserved genes across Bacteria and Archaea. Alkaline hydrothermal vents offered mineral catalysts and natural proton gradients ideal for LUCA’s metabolism.',
      },
    ],
    workedExample: {
      scenario: 'Why can spontaneous biogenesis of cells no longer occur on modern Earth?',
      analysis:
        'Modern Earth has an oxygen-rich atmosphere that rapidly oxidizes organic monomers, an ozone layer blocking high-energy UV synthesis, and existing microbes that immediately consume free organic molecules.',
    },
    markschemeChecklist: [
      'State both roles of RNA (information storage + catalysis) when explaining the RNA world hypothesis.',
      'Cite shared genetic code and conserved genes as evidence for LUCA.',
      'Link alkaline hydrothermal vents to natural proton gradients across mineral pores.',
    ],
    quickCheck: {
      question: 'Why is RNA proposed as the first genetic polymer rather than DNA?',
      options: [
        'RNA is chemically more stable than double-stranded DNA.',
        'RNA can both store genetic sequences and act as a ribozyme catalyst.',
        'RNA contains thymine, which forms spontaneously in lightning.',
      ],
      correctIndex: 1,
      explanation: 'RNA resolves the chicken-and-egg paradox by acting as both hereditary template and catalytic enzyme.',
    },
  },
  {
    topicId: 'bio-1',
    subIndex: 3,
    title: 'A2.2 Cell structure',
    summary:
      'Microscopy reveals how prokaryotic and eukaryotic ultrastructures—and evolutionary endosymbiosis—organize cellular functions across domains of life.',
    concepts: [
      {
        heading: 'A2.2.1 Cells as the structural & functional basis of organisms',
        detail:
          'Every living organism consists of one or more cells performing metabolism, response, homeostasis, growth, reproduction, excretion, and nutrition. Unicellular organisms carry out every function inside one cell.',
      },
      {
        heading: 'A2.2.2 Microscopy, magnification & resolution',
        detail:
          'Light microscopes allow viewing living cells up to ~200 nm resolution, whereas electron microscopes (TEM/SEM) achieve <1 nm resolution to visualize organelles. Always compute Magnification = Image size / Actual size in identical units.',
      },
      {
        heading: 'A2.2.3 Common features of all cells',
        detail:
          'Every cell possesses a plasma membrane regulating transport, cytoplasm hosting aqueous metabolic reactions, DNA encoding proteins, and ribosomes translating mRNA into polypeptides.',
      },
      {
        heading: 'A2.2.4 Prokaryotic cell ultrastructure',
        detail:
          'Prokaryotes lack a nuclear membrane and membrane-bound organelles. They contain a single circular naked DNA chromosome in the nucleoid region, 70S ribosomes, peptidoglycan cell wall, and divide by binary fission.',
      },
      {
        heading: 'A2.2.5 Eukaryotic cell ultrastructure',
        detail:
          'Eukaryotes compartmentalize functions inside membrane-bound organelles: nucleus with nuclear pores, rough and smooth ER, Golgi apparatus, lysosomes, mitochondria, 80S ribosomes, and cytoskeleton.',
      },
      {
        heading: 'A2.2.6 Plant, fungal & animal cell structural contrasts',
        detail:
          'Plant cells have cellulose cell walls, chloroplasts, and a large central vacuole; fungal cells have chitin cell walls without chloroplasts; animal cells lack cell walls and large vacuoles but possess centrioles.',
      },
      {
        heading: 'A2.2.7 Atypical cells challenging simplified cell models',
        detail:
          'Striated skeletal muscle fibers are multinucleated, aseptate fungal hyphae form continuous multinucleated cytoplasm, red blood cells lack nuclei, and phloem sieve tube elements lack nuclei and rely on companion cells.',
      },
      {
        heading: 'A2.2.8 Endosymbiotic origin of mitochondria & chloroplasts (HL)',
        hlOnly: true,
        detail:
          'Mitochondria and chloroplasts originated when ancestral host cells engulfed aerobic prokaryotes and photosynthetic cyanobacteria. Evidence includes double membranes, circular naked DNA, 70S ribosomes, and division resembling binary fission.',
      },
      {
        heading: 'A2.2.9 Cell differentiation & multicellularity (HL)',
        hlOnly: true,
        detail:
          'Multicellular organisms arise when genetically identical cells express different subsets of genes to specialize into tissues. Division of labor enables larger body size, longer lifespan, and complex emergent organ systems.',
      },
    ],
    workedExample: {
      scenario: 'A mitochondrion measures 24 mm on a micrograph taken at ×12,000 magnification. Calculate its actual length in μm.',
      analysis:
        'Convert image size to μm: 24 mm × 1000 = 24,000 μm. Actual size = Image / Magnification = 24,000 / 12,000 = 2.0 μm.',
    },
    markschemeChecklist: [
      'State 70S ribosomes for prokaryotes/mitochondria/chloroplasts and 80S for eukaryotic cytoplasm.',
      'Always convert mm to μm (×1000) before dividing in magnification problems.',
      'Cite at least three lines of evidence for endosymbiosis (double membrane, circular DNA, 70S ribosomes, binary fission).',
    ],
    quickCheck: {
      question: 'Which feature is shared by mitochondria, chloroplasts, and prokaryotic bacteria?',
      options: [
        '80S cytoplasmic ribosomes and linear chromosomes with histones',
        'Circular naked DNA and 70S ribosomes',
        'Peptidoglycan cell walls surrounding the outer membrane',
      ],
      correctIndex: 1,
      explanation: 'Circular DNA without histones and 70S ribosomes provide strong evidence for the endosymbiotic origin of mitochondria and chloroplasts.',
    },
  },
  {
    topicId: 'bio-1',
    subIndex: 4,
    title: 'A2.3 Viruses (HL)',
    summary:
      'Viruses are obligate intracellular parasites with diverse nucleic acid genomes that hijack host machinery via lytic or lysogenic cycles and evolve rapidly.',
    concepts: [
      {
        heading: 'A2.3.1 Structural features & diversity of viruses (HL)',
        hlOnly: true,
        detail:
          'Viruses are acellular particles composed of genetic material (DNA or RNA, single- or double-stranded) enclosed in a protein capsid, sometimes surrounded by a host-derived lipid envelope studded with surface glycoproteins.',
      },
      {
        heading: 'A2.3.2 Lytic & lysogenic replication cycles (HL)',
        hlOnly: true,
        detail:
          'In the lytic cycle (e.g., bacteriophage lambda), viral genes immediately hijack host ribosomes to assemble new virions and lyse the host cell. In the lysogenic cycle, viral DNA integrates as a prophage and replicates passively with the host genome until stress triggers lysis.',
      },
      {
        heading: 'A2.3.3 Rapid viral evolution: influenza & HIV (HL)',
        hlOnly: true,
        detail:
          'RNA viruses like HIV and influenza mutate rapidly because reverse transcriptase and RNA polymerases lack proofreading, and short generation times produce massive populations. Antigenic drift and shift allow evasion of host immunity.',
      },
      {
        heading: 'A2.3.4 Hypotheses for the origins of viruses (HL)',
        hlOnly: true,
        detail:
          'Three hypotheses explain viral origins: progressive (mobile genetic elements like transposons gained protein coats), regressive (parasitic cells lost independent machinery), and virus-first (pre-cellular replicators). Multiple independent origins likely occurred.',
      },
    ],
    workedExample: {
      scenario: 'Why must seasonal influenza vaccines be reformulated annually while measles vaccines last decades?',
      analysis:
        'Influenza has a segmented RNA genome copied without proofreading, causing frequent antigenic drift (point mutations) and antigenic shift (reassortment) in surface hemagglutinin/neuraminidase antigens.',
    },
    markschemeChecklist: [
      'Explain why viruses are considered non-living (no independent metabolism, growth, or reproduction outside a host).',
      'Contrast lytic cell destruction with lysogenic prophage integration.',
      'Link high mutation rate in RNA viruses specifically to lack of polymerase proofreading.',
    ],
    quickCheck: {
      question: 'During the lysogenic cycle of bacteriophage lambda, what happens to the viral genome?',
      options: [
        'It immediately lyses the bacterial membrane within minutes.',
        'It integrates into the host bacterial chromosome as a dormant prophage.',
        'It converts into an 80S ribosome inside the host nucleus.',
      ],
      correctIndex: 1,
      explanation: 'In lysogeny, viral DNA integrates into the host genome and is copied alongside bacterial DNA during binary fission.',
    },
  },
  {
    topicId: 'bio-1',
    subIndex: 5,
    title: 'A3.1 Diversity of organisms',
    summary:
      'Biological classification organizes the vast diversity of species using morphological traits, reproductive isolation, karyograms, and whole-genome sequencing.',
    concepts: [
      {
        heading: 'A3.1.1 Variation between organisms & morphological traits',
        detail:
          'Organisms vary continuously and discontinuously across structural, physiological, and behavioral traits due to genetic differences and environmental influences.',
      },
      {
        heading: 'A3.1.2 Biological species concept & challenges',
        detail:
          'The biological species concept defines a species as a group of organisms capable of interbreeding to produce fertile offspring. It faces limitations for asexual bacteria, fossil organisms, and hybridizing plant populations.',
      },
      {
        heading: 'A3.1.3 Binomial nomenclature system',
        detail:
          'Linnaeus’s binomial system assigns every species a unique two-part Latin name: capitalized Genus followed by lowercase species epithet, italicized in print (e.g., Homo sapiens).',
      },
      {
        heading: 'A3.1.4 Chromosomes, diploid numbers & karyograms',
        detail:
          'Eukaryotic species have characteristic chromosome numbers (e.g., humans 2n = 46, chimpanzees 2n = 48). Karyograms arrange homologous chromosomes by size and banding to diagnose chromosomal abnormalities and compare evolutionary relationships.',
      },
      {
        heading: 'A3.1.5 Genomes & genome size diversity',
        detail:
          'A genome is the complete set of genetic information in an organism. Genome size varies enormously across taxa and does not correlate simply with organismal complexity due to non-coding DNA and polyploidy.',
      },
      {
        heading: 'A3.1.6 Uses of genome sequencing',
        detail:
          'Comparing whole-genome sequences identifies evolutionary relationships, traces pathogen outbreaks, reveals genes linked to disease, and supports personalized medicine.',
      },
      {
        heading: 'A3.1.7 Dichotomous keys, eDNA & DNA barcoding (HL)',
        hlOnly: true,
        detail:
          'Dichotomous keys identify specimens through paired contrasting statements. DNA barcoding sequences short standardized genes (like COI in animals) from specimens or environmental DNA (eDNA) to survey biodiversity rapidly.',
      },
    ],
    workedExample: {
      scenario: 'Why do chimpanzees have 48 chromosomes while humans have 46 despite sharing ~98.8% DNA similarity?',
      analysis:
        'Human chromosome 2 formed by end-to-end fusion of two ancestral ape chromosomes, evidenced by vestigial telomere sequences in the middle of chromosome 2 and a second inactivated centromere.',
    },
    markschemeChecklist: [
      'Format binomial names properly (Capitalized Genus, lowercase species, underlined when handwritten).',
      'State two limitations of the biological species concept (asexual species, fossils, horizontal gene transfer).',
      'Explain how eDNA barcoding detects elusive or microscopic species without physical capture.',
    ],
    quickCheck: {
      question: 'Which scenario exposes a direct limitation of the biological species concept?',
      options: [
        'Lions and tigers mating in captivity to produce sterile ligers',
        'Asexually reproducing bacteria that do not interbreed',
        'Two bird populations separated by a mountain range',
      ],
      correctIndex: 1,
      explanation: 'Because prokaryotes reproduce asexually by binary fission, interbreeding tests cannot define bacterial species.',
    },
  },
  {
    topicId: 'bio-1',
    subIndex: 6,
    title: 'A3.2 Classification and cladistics (HL)',
    summary:
      'Cladistics reconstructs evolutionary trees (cladograms) from shared derived traits and molecular sequences, replacing arbitrary morphology-based hierarchies.',
    concepts: [
      {
        heading: 'A3.2.1 Traditional hierarchy vs. evolutionary cladistics (HL)',
        hlOnly: true,
        detail:
          'Traditional Linnaean ranks (Domain to Species) sometimes group unrelated organisms with superficial similarities. Cladistics insists that every valid taxonomic group must be monophyletic (a clade containing an ancestor and ALL its descendants).',
      },
      {
        heading: 'A3.2.2 Homologous vs. analogous structures (HL)',
        hlOnly: true,
        detail:
          'Homologous traits (e.g., mammalian pentadactyl limb) derive from a common ancestor and indicate relatedness. Analogous traits (e.g., insect wings vs. bird wings) arise from convergent evolution and must be excluded when building clades.',
      },
      {
        heading: 'A3.2.3 Clades, nodes & molecular clocks (HL)',
        hlOnly: true,
        detail:
          'Branching points (nodes) on a cladogram represent hypothetical common ancestors. Neutral mutations accumulate in DNA and amino acid sequences at roughly steady rates, acting as molecular clocks to estimate divergence times.',
      },
      {
        heading: 'A3.2.4 Constructing & interpreting cladograms (HL)',
        hlOnly: true,
        detail:
          'Cladograms use parsimony—selecting the branching pattern requiring the fewest evolutionary changes—based on shared derived characters (synapomorphies) or sequence alignment differences.',
      },
      {
        heading: 'A3.2.5 Taxonomic reclassification: Figworts & three domains (HL)',
        hlOnly: true,
        detail:
          'DNA sequencing revealed the traditional figwort family (Scrophulariaceae) was polyphyletic, forcing botanists to split it into multiple separate families. Similarly, rRNA sequencing established three domains: Bacteria, Archaea, and Eukaryota.',
      },
    ],
    workedExample: {
      scenario: 'Why did ribosomal RNA (rRNA) sequencing split prokaryotes into two distinct domains—Bacteria and Archaea?',
      analysis:
        'rRNA sequences showed Archaea are actually genetically closer to Eukaryota than to Bacteria, with distinct membrane lipids and histone-like proteins, making a single "Prokaryota" kingdom paraphyletic.',
    },
    markschemeChecklist: [
      'Define a clade strictly as an ancestral species and ALL of its descendants.',
      'Explain why DNA/amino acid sequences outperform morphology (avoids convergent evolution bias).',
      'Note that molecular clock estimates have uncertainty because mutation rates vary across lineages.',
    ],
    quickCheck: {
      question: 'What does a branching node on a cladogram represent?',
      options: [
        'A living species that has stopped evolving',
        'A hypothetical common ancestor where two lineages diverged',
        'A point where two unrelated species merged via convergent evolution',
      ],
      correctIndex: 1,
      explanation: 'Each node marks the most recent common ancestor shared by all taxa branching downstream from that point.',
    },
  },
  {
    topicId: 'bio-1',
    subIndex: 7,
    title: 'A4.1 Evolution and speciation',
    summary:
      'Heritable changes across generations—evidenced by fossils, homology, and selective breeding—split lineages into new species through reproductive isolation.',
    concepts: [
      {
        heading: 'A4.1.1 Evolution as heritable change & evidence',
        detail:
          'Evolution is the cumulative change in heritable characteristics of a population over generations. Evidence comes from transitional fossil sequences, base sequence homology, and observable rapid evolution.',
      },
      {
        heading: 'A4.1.2 Selective breeding & homologous pentadactyl limbs',
        detail:
          'Artificial selection of domesticated crops and livestock proves dramatic trait shifts occur over short timescales. Pentadactyl limbs in whales, bats, and humans share the same bone blueprint adapted to swimming, flying, and grasping (adaptive radiation).',
      },
      {
        heading: 'A4.1.3 Convergent evolution & analogous adaptations',
        detail:
          'When unrelated lineages face similar selection pressures (such as streamlined bodies in sharks and dolphins, or water-storing stems in cacti and euphorbias), natural selection independently evolves similar analogous adaptations.',
      },
      {
        heading: 'A4.1.4 Speciation via geographic & reproductive isolation (HL)',
        hlOnly: true,
        detail:
          'Speciation occurs when gene flow between populations stops (allopatric via geographic barriers or sympatric via behavioral/temporal isolation), allowing independent mutations and selection pressures to prevent interbreeding.',
      },
      {
        heading: 'A4.1.5 Adaptive radiation, polyploidy & hybrid infertility (HL)',
        hlOnly: true,
        detail:
          'Adaptive radiation rapidly diversifies one ancestor into multiple ecological niches (e.g., Darwin’s finches). In plants like Allium, whole-genome duplication (polyploidy) causes instant sympatric speciation because polyploids cannot produce fertile offspring with diploids.',
      },
    ],
    workedExample: {
      scenario: 'Distinguish adaptive radiation from convergent evolution using one biological example of each.',
      analysis:
        'Adaptive radiation diverges one common ancestor into distinct forms (pentadactyl limb in bats vs. whales); convergent evolution shapes unrelated ancestors into similar forms (streamlined body in sharks vs. dolphins).',
    },
    markschemeChecklist: [
      'Always link speciation explicitly to cessation of gene flow followed by differential selection and reproductive isolation.',
      'Contrast allopatric (geographic barrier) with sympatric (same habitat, e.g., polyploidy or behavioral shift) speciation.',
      'Explain why mules or triploid hybrids are sterile (unpaired chromosomes fail to synapse in meiosis).',
    ],
    quickCheck: {
      question: 'Which mechanism can generate a brand-new plant species in a single generation inside the same habitat?',
      options: [
        'Gradual geographic drift across an ocean',
        'Polyploidy (whole-genome duplication during faulty meiosis)',
        'Acquired somatic muscle traits passed to seeds',
      ],
      correctIndex: 1,
      explanation: 'A tetraploid (4n) plant cannot produce fertile offspring with diploid (2n) parents, creating instant sympatric reproductive isolation.',
    },
  },
  {
    topicId: 'bio-1',
    subIndex: 8,
    title: 'A4.2 Conservation of biodiversity',
    summary:
      'Human habitat destruction, overexploitation, and climate change drive a sixth mass extinction that conservationists counter through protected reserves, restoration, and ex situ programs.',
    concepts: [
      {
        heading: 'A4.2.1 Levels of biodiversity: ecosystem, species & genetic',
        detail:
          'Biodiversity encompasses variety at three nested levels: ecosystem diversity (range of habitats), species diversity (richness and evenness), and genetic diversity (allele variety within populations enabling adaptation).',
      },
      {
        heading: 'A4.2.2 Anthropogenic drivers of biodiversity loss',
        detail:
          'Current extinction rates far exceed background levels due to habitat fragmentation, deforestation, overharvesting, invasive alien species, chemical pollution, and rapid climate change.',
      },
      {
        heading: 'A4.2.3 In situ & ex situ conservation strategies',
        detail:
          'In situ conservation protects species inside natural ecosystems (national parks, rewilding, wildlife corridors, EDGE priority species). Ex situ conservation backs up critically endangered populations via zoos, botanical gardens, and frozen seed banks.',
      },
    ],
    workedExample: {
      scenario: 'Why is in situ conservation generally prioritized over ex situ captive breeding whenever viable habitat exists?',
      analysis:
        'In situ protection preserves co-evolved ecological interactions, allows natural selection to continue, supports larger gene pools, and protects entire communities rather than isolated individuals.',
    },
    markschemeChecklist: [
      'Name all three tiers of biodiversity: ecosystem, species, and genetic.',
      'Explain the EDGE criterion (Evolutionarily Distinct and Globally Endangered).',
      'Evaluate both strengths and limits of seed banks and captive breeding.',
    ],
    quickCheck: {
      question: 'Why does loss of genetic diversity threaten even a numerically large endangered species?',
      options: [
        'Low allele variety reduces the population’s ability to adapt to new diseases or climate shifts.',
        'Genetically uniform organisms cannot perform cellular respiration.',
        'It immediately increases mutation rates to lethal levels.',
      ],
      correctIndex: 0,
      explanation: 'Genetic diversity supplies the raw heritable variation required for natural selection when environments change.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // THEME B: FORM & FUNCTION (10 sections · 61 subtopics)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bio-2',
    subIndex: 0,
    title: 'B1.1 Carbohydrates and lipids',
    summary:
      'Carbon’s four covalent bonds build structurally diverse monosaccharides, polysaccharides, triglycerides, phospholipids, and steroids tailored for energy storage and membranes.',
    concepts: [
      {
        heading: 'B1.1.1 Carbon’s tetravalent bonding & molecular diversity',
        detail:
          'Each carbon atom forms four strong covalent bonds (single, double, or triple) with other carbons, hydrogen, oxygen, nitrogen, and phosphorus, enabling stable chains, branched skeletons, and rings.',
      },
      {
        heading: 'B1.1.2 Condensation & hydrolysis reactions',
        detail:
          'Condensation joins monomers into polymers by removing a water molecule (H₂O) to form a new covalent bond. Hydrolysis reverses this process by adding water to split polymers back into monomers.',
      },
      {
        heading: 'B1.1.3 Monosaccharides: glucose isomers & solubility',
        detail:
          'Glucose (C₆H₁₂O₆) is a polar, water-soluble hexose that serves as the primary substrate for cellular respiration. Its alpha (α) and beta (β) isomers differ in the orientation of the C1 hydroxyl group, dramatically altering polymer shape.',
      },
      {
        heading: 'B1.1.4 Polysaccharides: starch, glycogen & cellulose',
        detail:
          'Starch (amylose/amylopectin in plants) and highly branched glycogen (in animals) store compact, osmotically inactive α-glucose. Cellulose links β-glucose into straight, H-bonded microfibrils that confer high tensile strength to plant cell walls.',
      },
      {
        heading: 'B1.1.5 Glycoproteins in cell-to-cell recognition',
        detail:
          'Short carbohydrate chains covalently bound to membrane proteins form glycoproteins on the outer cell surface, acting as identity tags (such as ABO blood group antigens) for immune and tissue recognition.',
      },
      {
        heading: 'B1.1.6 Lipids & fatty acid saturation',
        detail:
          'Lipids are hydrophobic non-polar molecules insoluble in water. Saturated fatty acids have only C–C single bonds and pack tightly (solid fats), whereas cis-unsaturated fatty acids have kinks at C=C double bonds that lower melting point (liquid oils).',
      },
      {
        heading: 'B1.1.7 Triglycerides for long-term energy & insulation',
        detail:
          'Triglycerides form by condensing one glycerol with three fatty acids via ester bonds. They store roughly twice as much energy per gram as carbohydrates, store anhydrously without water weight, and provide thermal insulation in adipose tissue.',
      },
      {
        heading: 'B1.1.8 Phospholipids & steroids in biological membranes',
        detail:
          'Phospholipids are amphipathic—bearing a hydrophilic phosphate head and two hydrophobic fatty acid tails—so they self-assemble into cell bilayers. Four-ring steroids (cholesterol, estrogen, testosterone) pass directly through bilayers to regulate fluidity or gene expression.',
      },
    ],
    workedExample: {
      scenario: 'Why do migratory birds store energy primarily as triglycerides rather than glycogen?',
      analysis:
        'Triglycerides yield ~38 kJ/g versus ~17 kJ/g for glycogen and are hydrophobic (storing no associated water), minimizing body mass for flight while providing thermal insulation.',
    },
    markschemeChecklist: [
      'Name glycosidic bonds for carbohydrates and ester bonds for triglycerides.',
      'Contrast α-glucose (starch/glycogen) vs β-glucose (cellulose alternating inversion).',
      'Explain amphipathicity of phospholipids using hydrophilic head + hydrophobic tails.',
    ],
    quickCheck: {
      question: 'Why does cellulose form strong straight fibers whereas starch forms compact coiled granules?',
      options: [
        'Cellulose is built from β-glucose with alternating inverted monomers allowing inter-chain H-bonds.',
        'Cellulose contains ester bonds instead of glycosidic bonds.',
        'Starch is made of amino acids rather than hexose sugars.',
      ],
      correctIndex: 0,
      explanation: 'Flipping every second β-glucose molecule straightens the cellulose chain so parallel chains hydrogen-bond into rigid microfibrils.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 1,
    title: 'B1.2 Proteins',
    summary:
      'Twenty amino acids linked by peptide bonds fold into intricate 3D conformations stabilized by R-group interactions, creating globular enzymes and fibrous structural proteins.',
    concepts: [
      {
        heading: 'B1.2.1 Amino acid structure & peptide bonds',
        detail:
          'Every amino acid has a central alpha carbon bonded to an amine group (–NH₂), a carboxyl group (–COOH), a hydrogen atom, and a variable R-group. Condensation between amine and carboxyl groups forms a covalent peptide bond.',
      },
      {
        heading: 'B1.2.2 Dietary essential vs. non-essential amino acids',
        detail:
          'Humans synthesize 11 non-essential amino acids metabolically but must obtain 9 essential amino acids directly from diet (plant combinations or animal proteins) to avoid protein deficiency.',
      },
      {
        heading: 'B1.2.3 Polypeptide diversity & protein denaturation',
        detail:
          'Because any of 20 amino acids can occupy each position, a chain of length n has 20ⁿ possible sequences. Extreme heat or pH breaks stabilizing non-covalent bonds, causing irreversible unfolding (denaturation) and loss of biological function.',
      },
      {
        heading: 'B1.2.4 Chemical diversity of R-groups',
        detail:
          'Amino acid R-groups vary widely: hydrophobic non-polar, hydrophilic polar, positively charged (basic), or negatively charged (acidic). This chemistry dictates how a polypeptide folds in aqueous cytoplasm or lipid membranes.',
      },
      {
        heading: 'B1.2.5 Primary & secondary protein structure (HL)',
        hlOnly: true,
        detail:
          'Primary structure is the exact genetically encoded amino acid sequence. Secondary structure folds the backbone into α-helices and β-pleated sheets stabilized exclusively by hydrogen bonds between backbone C=O and N–H groups.',
      },
      {
        heading: 'B1.2.6 Tertiary & quaternary structure (HL)',
        hlOnly: true,
        detail:
          'Tertiary structure is the overall 3D fold stabilized by R-group interactions (hydrophobic clustering, ionic bonds, H-bonds, and covalent disulfide bridges). Quaternary structure assembles multiple polypeptide subunits (plus prosthetic groups like heme in hemoglobin).',
      },
      {
        heading: 'B1.2.7 Globular vs. fibrous proteins (HL)',
        hlOnly: true,
        detail:
          'Globular proteins (e.g., insulin, enzymes, hemoglobin) place polar R-groups outward to stay water-soluble for metabolic roles. Fibrous proteins (e.g., collagen triple helix) expose non-polar residues, stay insoluble, and provide high tensile strength.',
      },
    ],
    workedExample: {
      scenario: 'Explain how a single amino acid substitution (glutamate to valine) alters hemoglobin in sickle cell anemia.',
      analysis:
        'Replacing hydrophilic negatively charged glutamate with hydrophobic valine creates a sticky non-polar patch on hemoglobin’s surface, causing deoxygenated hemoglobin molecules to polymerize into rigid fibers that distort red blood cells.',
    },
    markschemeChecklist: [
      'State clearly that secondary structure uses backbone H-bonds while tertiary structure uses R-group interactions.',
      'Explain why polar R-groups cluster on the outside of water-soluble globular proteins and inside transmembrane channel pores.',
      'Specify that denaturation disrupts 3D folding without breaking covalent peptide bonds.',
    ],
    quickCheck: {
      question: 'Which bond specifically stabilizes α-helices and β-pleated sheets in protein secondary structure?',
      options: [
        'Disulfide bridges between cysteine R-groups',
        'Hydrogen bonds between backbone C=O and N–H groups',
        'Ionic attractions between fatty acid tails',
      ],
      correctIndex: 1,
      explanation: 'Secondary structure folds are held strictly by regular hydrogen bonding along the polypeptide backbone, independent of R-groups.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 2,
    title: 'B2.1 Membranes and membrane transport',
    summary:
      'The fluid mosaic phospholipid bilayer acts as a selectively permeable boundary governing diffusion, osmosis, active transport, and vesicular trafficking.',
    concepts: [
      {
        heading: 'B2.1.1 Lipid bilayer & fluid mosaic model',
        detail:
          'Phospholipids form a flexible double layer with hydrophobic tails tucked inward and hydrophilic heads facing water. Integral transmembrane proteins and peripheral surface proteins float laterally across this fluid mosaic.',
      },
      {
        heading: 'B2.1.2 Simple diffusion & osmosis across bilayers',
        detail:
          'Small non-polar molecules (O₂, CO₂) cross the hydrophobic core passively down concentration gradients. Water moves down its water potential gradient (osmosis), sped dramatically by specialized aquaporin channel proteins.',
      },
      {
        heading: 'B2.1.3 Facilitated diffusion & active transport',
        detail:
          'Polar solutes and ions cross passively through specific channel proteins (facilitated diffusion) down their gradients. Protein pumps hydrolyze ATP to drive active transport against concentration gradients (e.g., Na⁺/K⁺ pump).',
      },
      {
        heading: 'B2.1.4 Selective permeability & membrane proteins',
        detail:
          'Membrane proteins perform six core functions: channels, active pumps, hormone receptors, immobilized enzymes, cell adhesion molecules, and electron transport carriers.',
      },
      {
        heading: 'B2.1.5 Glycoproteins & glycolipids in adhesion & immunity',
        detail:
          'Carbohydrate-tagged proteins and lipids project into the extracellular space to mediate cell adhesion into tissues and self/non-self immune recognition.',
      },
      {
        heading: 'B2.1.6 Fatty acid composition & membrane fluidity (HL)',
        hlOnly: true,
        detail:
          'Organisms adapt to cold habitats by incorporating shorter, cis-unsaturated fatty acid tails whose kinks prevent tight packing and stop membranes from solidifying at low temperatures.',
      },
      {
        heading: 'B2.1.7 Role of cholesterol in animal membranes (HL)',
        hlOnly: true,
        detail:
          'Amphipathic cholesterol wedges between phospholipid tails: at high temperatures it restricts excessive lateral motion, while at low temperatures it blocks tight crystallization—acting as a fluidity buffer.',
      },
      {
        heading: 'B2.1.8 Endocytosis, exocytosis & gated ion channels (HL)',
        hlOnly: true,
        detail:
          'Membrane fluidity permits pinching off vesicles to import bulk materials (endocytosis) or fusing vesicles to secrete hormones/neurotransmitters (exocytosis). Voltage- and ligand-gated channels open only upon specific electrical or chemical signals.',
      },
    ],
    workedExample: {
      scenario: 'Explain how the sodium-potassium pump maintains an electrochemical gradient across neuron membranes.',
      analysis:
        'Using energy from one ATP hydrolysis per cycle, the pump exports 3 Na⁺ ions out of the cell and imports 2 K⁺ ions into the cell against both concentration gradients, keeping the cytoplasm negatively charged.',
    },
    markschemeChecklist: [
      'Specify that passive transport requires no ATP and moves down a gradient; active transport requires ATP and moves against a gradient.',
      'Explain cholesterol’s dual stabilizing role at both high and low temperatures.',
      'Link vesicle fusion in exocytosis directly to phospholipid bilayer fluidity.',
    ],
    quickCheck: {
      question: 'How does cholesterol help animal cell membranes survive cold temperatures?',
      options: [
        'It forms covalent bonds linking adjacent phospholipid heads.',
        'It wedges between fatty acid tails, preventing them from packing into a rigid solid.',
        'It hydrolyzes ATP to generate heat inside the bilayer.',
      ],
      correctIndex: 1,
      explanation: 'Cholesterol disrupts tight van der Waals packing of tails in the cold while restraining excess fluidity when warm.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 3,
    title: 'B2.2 Organelles and compartmentalization',
    summary:
      'Internal membranes partition eukaryotic cells into specialized micro-environments, optimizing enzyme efficiency and protecting the genome.',
    concepts: [
      {
        heading: 'B2.2.1 Organelles as discrete functional subunits',
        detail:
          'Organelles—including ribosomes, cytoskeleton, nucleus, mitochondria, and chloroplasts—perform specialized tasks. Ultracentrifugation separates organelles by density to study their biochemistry.',
      },
      {
        heading: 'B2.2.2 Separation of nucleus & cytoplasm',
        detail:
          'Enclosing DNA inside a double nuclear envelope physically separates transcription from cytoplasmic translation, enabling eukaryotic mRNA splicing and quality control before ribosomes see the transcript.',
      },
      {
        heading: 'B2.2.3 Advantages of intracellular compartmentalization',
        detail:
          'Membrane-bound compartments concentrate specific enzymes and substrates together, maintain distinct pH (e.g., acidic lysosomes at pH 4.5), and isolate destructive hydrolytic enzymes safely away from healthy cytoplasm.',
      },
      {
        heading: 'B2.2.4 Structural adaptations of mitochondria & chloroplasts (HL)',
        hlOnly: true,
        detail:
          'Mitochondria fold their inner membrane into cristae to maximize surface area for electron transport and trap H⁺ in a tiny intermembrane space. Chloroplasts stack thylakoids into grana for light harvesting surrounded by enzyme-rich stroma.',
      },
      {
        heading: 'B2.2.5 Double nuclear membrane & secretory pathway (HL)',
        hlOnly: true,
        detail:
          'Ribosomes bound to rough ER synthesize secretory proteins that bud in transport vesicles to the Golgi apparatus for modification and sorting, while free ribosomes make cytoplasmic proteins.',
      },
    ],
    workedExample: {
      scenario: 'Why is the mitochondrial intermembrane space deliberately very narrow?',
      analysis:
        'A tiny volume means pumping relatively few H⁺ ions across the inner membrane rapidly builds a steep proton concentration gradient (proton-motive force) to drive ATP synthase.',
    },
    markschemeChecklist: [
      'Connect each structural adaptation (cristae, narrow intermembrane space, grana stacks) directly to its biochemical advantage.',
      'Explain why separating transcription and translation permits post-transcriptional mRNA modification.',
      'Contrast free ribosomes (intracellular proteins) with rough ER ribosomes (secreted/membrane proteins).',
    ],
    quickCheck: {
      question: 'Why must lysosomal enzymes be sealed inside a membrane-bound organelle?',
      options: [
        'They require alkaline pH and would otherwise stop functioning.',
        'They require acidic pH and would digest vital cytoplasmic proteins and organelles if released.',
        'They can only operate inside a double nuclear envelope.',
      ],
      correctIndex: 1,
      explanation: 'Compartmentalization maintains an acidic lumen optimal for hydrolases while protecting the rest of the cell from self-digestion.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 4,
    title: 'B2.3 Cell specialization',
    summary:
      'Stem cells differentiate through selective gene expression into specialized cells whose geometry obeys surface-area-to-volume limits.',
    concepts: [
      {
        heading: 'B2.3.1 Stem cell potency: totipotent, pluripotent & multipotent',
        detail:
          'Zygote cells are totipotent (can form every embryonic and placental tissue); embryonic stem cells are pluripotent (any body cell); adult tissue stem cells are multipotent (limited to specific lineages like blood cells).',
      },
      {
        heading: 'B2.3.2 Stem cell niches in animals & plants',
        detail:
          'Adult stem cells reside in protected micro-environments (niches) such as bone marrow, hair follicles, and plant apical meristems, where local signals balance self-renewal with tissue repair.',
      },
      {
        heading: 'B2.3.3 Cell size & surface-area-to-volume (SA:V) ratio',
        detail:
          'As a cell grows larger, volume (metabolic demand) rises as radius cubed while surface area (exchange capacity) rises only as radius squared. Small size, flattened shapes, or microvilli preserve rapid diffusion.',
      },
      {
        heading: 'B2.3.4 Specialized adaptations: alveoli & cardiac/striated cells',
        detail:
          'Type I pneumocytes are ultra-thin (<0.2 μm) to shorten diffusion distance; Type II pneumocytes secrete phospholipid surfactant to reduce surface tension and prevent alveolar collapse.',
      },
      {
        heading: 'B2.3.5 Gamete specialization: egg & sperm cells (HL)',
        hlOnly: true,
        detail:
          'Sperm are streamlined with a flagellum, dense midpiece mitochondria, and enzyme-filled acrosome to penetrate the egg. Egg cells are large with nutrient-rich cytoplasm, haploid nucleus, and cortical granules that block polyspermy.',
      },
      {
        heading: 'B2.3.6 Red blood cells & striated muscle fibers (HL)',
        hlOnly: true,
        detail:
          'Erythrocytes eject their nucleus and assume a biconcave disc shape to maximize hemoglobin capacity and SA:V ratio. Striated muscle fibers fuse multiple cells into long multinucleated cylinders packed with contractile myofibrils.',
      },
    ],
    workedExample: {
      scenario: 'Compare the SA:V ratio of a 1 mm cube versus a 3 mm cube and state the biological implication.',
      analysis:
        'A 1 mm cube has SA = 6 mm² and V = 1 mm³ (SA:V = 6:1). A 3 mm cube has SA = 54 mm² and V = 27 mm³ (SA:V = 2:1). Larger cells lose exchange efficiency per unit volume and must divide or fold membranes.',
    },
    markschemeChecklist: [
      'Rank totipotent > pluripotent > multipotent accurately.',
      'Distinguish Type I (thin gas exchange) from Type II (surfactant secretion) pneumocytes.',
      'Always link cell geometry directly to diffusion distance or SA:V ratio.',
    ],
    quickCheck: {
      question: 'Why do premature infants lacking sufficient Type II pneumocyte activity struggle to breathe?',
      options: [
        'Without pulmonary surfactant, water surface tension collapses alveoli upon exhalation.',
        'Type II pneumocytes carry out all oxygen diffusion into capillaries.',
        'Lack of Type II cells eliminates the diaphragm muscle.',
      ],
      correctIndex: 0,
      explanation: 'Surfactant disrupts hydrogen bonding in the alveolar fluid film, sharply reducing surface tension so alveoli stay inflated.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 5,
    title: 'B3.1 Gas exchange',
    summary:
      'Thin, moist, high-surface-area membranes coupled with ventilation and oxygen-binding hemoglobin sustain cellular respiration in animals and photosynthesis in leaves.',
    concepts: [
      {
        heading: 'B3.1.1 Essential features of gas exchange surfaces',
        detail:
          'Efficient diffusion obeys Fick’s principles: large surface area, extremely thin barrier, moist surface for gas dissolution, and a steep concentration gradient maintained by ventilation and blood flow.',
      },
      {
        heading: 'B3.1.2 Mammalian lungs & alveolar architecture',
        detail:
          'Air travels through trachea, bronchi, and bronchioles into hundreds of millions of alveoli wrapped in dense capillary beds, yielding a massive ~70 m² exchange area inside the thorax.',
      },
      {
        heading: 'B3.1.3 Ventilation mechanics & antagonistic muscles',
        detail:
          'Inhalation contracts the diaphragm (flattening downward) and external intercostals (lifting ribs up/out), increasing thoracic volume and dropping air pressure below atmospheric. Exhalation reverses this using elastic recoil and internal intercostals.',
      },
      {
        heading: 'B3.1.4 Measuring lung volumes & spirometry',
        detail:
          'Spirometers quantify tidal volume (normal breath ~0.5 L), vital capacity (maximal breath), ventilation rate, and inspiratory/expiratory reserve volumes to evaluate fitness or respiratory disease.',
      },
      {
        heading: 'B3.1.5 Leaf structure, gas exchange & stomatal control',
        detail:
          'Spongy mesophyll air spaces allow CO₂ to reach photosynthetic palisade cells via stomatal pores. Guard cells open stomata when turgid (K⁺ influx followed by water) and close them during drought to limit transpiration.',
      },
      {
        heading: 'B3.1.6 Cooperative oxygen binding & fetal hemoglobin (HL)',
        hlOnly: true,
        detail:
          'Hemoglobin’s four subunits show cooperative binding, producing an S-shaped (sigmoidal) O₂ dissociation curve. Fetal hemoglobin has a higher O₂ affinity (left-shifted curve) so it extracts oxygen efficiently from maternal blood across the placenta.',
      },
      {
        heading: 'B3.1.7 Carbon dioxide transport & the Bohr shift (HL)',
        hlOnly: true,
        detail:
          'Active tissues release CO₂, which carbonic anhydrase converts to carbonic acid, lowering blood pH. Lower pH alters hemoglobin’s conformation, shifting its dissociation curve rightward (Bohr shift) to unload extra O₂ exactly where respiration is highest.',
      },
    ],
    workedExample: {
      scenario: 'During a 400 m sprint, leg muscle blood pH drops from 7.4 to 7.2. How does the Bohr shift respond?',
      analysis:
        'Higher CO₂ and H⁺ concentration shifts the oxygen dissociation curve to the right, lowering hemoglobin’s affinity for O₂ at tissue pO₂ so significantly more oxygen unloads directly into sprinting muscle fibers.',
    },
    markschemeChecklist: [
      'Always relate pressure changes inversely to thoracic volume (Boyle’s law) when explaining ventilation.',
      'Explain why fetal hemoglobin’s curve lies to the LEFT of adult hemoglobin.',
      'State clearly that the Bohr shift shifts the dissociation curve RIGHTWARD under high CO₂ / low pH.',
    ],
    quickCheck: {
      question: 'Which curve shift occurs in actively respiring muscles with elevated CO₂ levels?',
      options: [
        'Left shift — hemoglobin grips oxygen more tightly',
        'Right shift (Bohr shift) — hemoglobin lowers O₂ affinity to unload more oxygen',
        'Curve becomes a flat horizontal line at 50% saturation',
      ],
      correctIndex: 1,
      explanation: 'Increased CO₂ lowers blood pH, inducing a conformational change in hemoglobin that promotes oxygen release to active cells.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 6,
    title: 'B3.2 Transport',
    summary:
      'Closed vascular networks in mammals and dual xylem/phloem conduits in plants move water, nutrients, and signaling molecules over long distances.',
    concepts: [
      {
        heading: 'B3.2.1 Arteries, capillaries & veins: structure vs. function',
        detail:
          'Arteries carry high-pressure blood away from the heart with thick muscular elastic walls; capillaries are one-cell-thick leaky exchange vessels; veins return low-pressure blood using wide lumens and one-way pocket valves.',
      },
      {
        heading: 'B3.2.2 Pulse measurement & coronary heart disease',
        detail:
          'Arterial pulse reflects ventricular systole stretching elastic walls. Atherosclerotic plaques in coronary arteries restrict oxygen to myocardium, risking myocardial infarction.',
      },
      {
        heading: 'B3.2.3 Transpiration pull & xylem cohesion-tension',
        detail:
          'Dead, hollow, lignified xylem vessels resist collapse under negative pressure. Water evaporating from leaf stomata pulls continuous hydrogen-bonded water columns upward from roots passively using solar energy.',
      },
      {
        heading: 'B3.2.4 Distribution of tissues in plant stems & roots',
        detail:
          'Dicot roots position xylem in a central star surrounded by phloem to resist pulling strain, whereas dicot stems arrange vascular bundles in an outer ring for flexural bending strength.',
      },
      {
        heading: 'B3.2.5 Tissue fluid exchange & lymphatic drainage (HL)',
        hlOnly: true,
        detail:
          'High hydrostatic pressure at the arterial capillary end forces plasma (minus large proteins) out into tissues; osmotic pull draws ~90% back at the venous end, while lymphatic vessels drain excess fluid back to the bloodstream.',
      },
      {
        heading: 'B3.2.6 Double circulation & the cardiac cycle (HL)',
        hlOnly: true,
        detail:
          'Mammals separate low-pressure pulmonary circulation (lungs) from high-pressure systemic circulation (body). Sinoatrial node impulses trigger atrial systole, ventricular systole (AV valves close — "lub"), and diastole (semilunar valves close — "dub").',
      },
      {
        heading: 'B3.2.7 Phloem translocation & pressure-flow model (HL)',
        hlOnly: true,
        detail:
          'Companion cells actively load sucrose into phloem sieve tubes at sources (leaves), drawing water in from xylem by osmosis to raise hydrostatic pressure. Sap flows in bulk toward low-pressure sinks (roots/fruits) where sucrose is unloaded.',
      },
    ],
    workedExample: {
      scenario: 'Contrast xylem transport with phloem translocation on energy requirement and direction of flow.',
      analysis:
        'Xylem transport is passive (driven by solar evaporation and cohesion-tension) and strictly unidirectional upward; phloem translocation requires ATP for active sucrose loading at sources and flows bidirectionally from source to sink.',
    },
    markschemeChecklist: [
      'Link arterial elastic recoil to smoothing pulsatile blood flow between heartbeats.',
      'Explain why xylem requires lignin rings (prevents inward collapse under negative tension).',
      'Trace both active sucrose loading at sources and osmotic water influx in phloem pressure flow.',
    ],
    quickCheck: {
      question: 'What directly generates the high hydrostatic pressure at a phloem source (such as a photosynthesizing leaf)?',
      options: [
        'Active loading of sucrose lowers water potential, drawing water from xylem by osmosis.',
        'Evaporation of sucrose directly through open stomata.',
        'Valves inside sieve tubes pumping sap downward.',
      ],
      correctIndex: 0,
      explanation: 'High solute concentration inside sieve tubes draws water osmotically from adjacent xylem, building turgor pressure that drives bulk flow.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 7,
    title: 'B3.3 Muscle and motility (HL)',
    summary:
      'Antagonistic muscles, synovial joints, and ATP-powered actin-myosin cross-bridges convert chemical energy into controlled animal movement.',
    concepts: [
      {
        heading: 'B3.3.1 Adaptations for motility vs. sessile life (HL)',
        hlOnly: true,
        detail:
          'Motility enables animals to forage, escape predators, find mates, and disperse to new habitats, whereas sessile organisms rely on currents, spores, or growth tropisms.',
      },
      {
        heading: 'B3.3.2 Sarcomere ultrastructure & sliding filament mechanism (HL)',
        hlOnly: true,
        detail:
          'Sarcomeres span from Z-line to Z-line containing thin actin and thick myosin filaments. Ca²⁺ ions released from the sarcoplasmic reticulum bind troponin, shifting tropomyosin so myosin heads bind actin, pull via power strokes, and detach using ATP.',
      },
      {
        heading: 'B3.3.3 Role of titin & antagonistic muscle pairs (HL)',
        hlOnly: true,
        detail:
          'Giant elastic titin proteins anchor myosin to Z-lines, preventing overstretching and aiding passive recoil. Because muscles can only pull (never push), antagonistic pairs (e.g., biceps and triceps) act across joints to flex and extend limbs.',
      },
      {
        heading: 'B3.3.4 Synovial joint architecture & range of motion (HL)',
        hlOnly: true,
        detail:
          'Synovial joints combine smooth hyaline cartilage, lubricating synovial fluid, stabilizing ligaments (bone-to-bone), and force-transmitting tendons (muscle-to-bone), with hinge vs. ball-and-socket shapes setting motion planes.',
      },
      {
        heading: 'B3.3.5 Swimming locomotion in marine mammals (HL)',
        hlOnly: true,
        detail:
          'Marine mammals like dolphins generate powerful thrust using dorsal and ventral muscles flexing a streamlined spine vertically, paired with broad tail flukes and reduced drag.',
      },
    ],
    workedExample: {
      scenario: 'During sarcomere contraction, which bands shorten and which stay the exact same length?',
      analysis:
        'The I-band (light actin-only region) and H-zone (myosin-only center) shorten as actin slides inward, while the A-band (full length of myosin filaments) stays completely constant.',
    },
    markschemeChecklist: [
      'State the exact role of Ca²⁺ (binds troponin to expose actin binding sites) and ATP (detaches myosin head and re-cocks it).',
      'Clarify that actin and myosin filaments slide past each other without changing individual filament length.',
      'Distinguish ligaments (bone to bone) from tendons (muscle to bone).',
    ],
    quickCheck: {
      question: 'What happens immediately if a contracting skeletal muscle fiber runs completely out of ATP (as in rigor mortis)?',
      options: [
        'Myosin heads cannot detach from actin, locking the muscle in a stiff contracted state.',
        'Actin filaments instantly dissolve into glucose.',
        'Calcium pumps accelerate and relax the sarcomere.',
      ],
      correctIndex: 0,
      explanation: 'Binding a fresh ATP molecule is required to break the actin-myosin cross-bridge; without ATP, cross-bridges stay locked.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 8,
    title: 'B4.1 Adaptation to environment',
    summary:
      'Abiotic variables define species tolerance limits and global biome distributions, driving structural and physiological adaptations in extreme habitats.',
    concepts: [
      {
        heading: 'B4.1.1 Habitat & abiotic variables affecting distribution',
        detail:
          'A habitat is the abiotic environment where a species normally lives. Distribution is shaped by temperature, water availability, light intensity, soil pH, salinity, and dissolved oxygen.',
      },
      {
        heading: 'B4.1.2 Range of tolerance & coral reef formation',
        detail:
          'Every species survives best within an optimal abiotic zone flanked by zones of stress and intolerance. Reef-building corals require narrow limits: shallow clear water, 23–29 °C, salinity 32–42 ppt, and alkaline pH.',
      },
      {
        heading: 'B4.1.3 Climate & global terrestrial biomes',
        detail:
          'Mean annual temperature and precipitation largely determine major terrestrial biomes (tropical rainforest, temperate forest, taiga, grassland, hot desert, tundra), producing convergent plant forms on different continents.',
      },
      {
        heading: 'B4.1.4 Adaptations of xerophytes & halophytes',
        detail:
          'Desert xerophytes (e.g., cacti, marram grass) reduce water loss via thick cuticles, sunken stomata, spines, and CAM night-time CO₂ uptake. Coastal halophytes (e.g., mangroves) excrete excess salt through glands and use aerial pneumatophore roots.',
      },
    ],
    workedExample: {
      scenario: 'Why do tropical rainforests and hot deserts occur at different latitudes despite both having high temperatures?',
      analysis:
        'Equatorial air rises and cools, producing heavy year-round rainfall (rainforests), whereas dry air descends around 30° N/S latitude, creating arid high-pressure desert belts.',
    },
    markschemeChecklist: [
      'Plot climate determinants on a temperature-vs-precipitation biome diagram.',
      'Name two specific structural and one physiological adaptation for both xerophytes and halophytes.',
      'Connect transect sampling directly to measuring abiotic gradients across habitats.',
    ],
    quickCheck: {
      question: 'Why do many desert cacti open their stomata only at night (CAM metabolism)?',
      options: [
        'Lower night temperatures and higher humidity drastically reduce transpirational water loss while storing CO₂.',
        'Photosynthesis requires complete darkness to split water.',
        'Soil water only exists in deserts after midnight.',
      ],
      correctIndex: 0,
      explanation: 'Fixing CO₂ into malic acid at night lets CAM plants keep stomata tightly sealed during scorching daytime heat.',
    },
  },
  {
    topicId: 'bio-2',
    subIndex: 9,
    title: 'B4.2 Ecological niches',
    summary:
      'Each species occupies a unique ecological niche shaped by metabolic mode, feeding morphology, and competitive exclusion.',
    concepts: [
      {
        heading: 'B4.2.1 Fundamental vs. realized niche & competitive exclusion',
        detail:
          'A fundamental niche is the full range of conditions a species COULD occupy without competitors; the realized niche is the narrower actual range occupied under biotic competition. Two species cannot share an identical niche indefinitely.',
      },
      {
        heading: 'B4.2.2 Oxygen requirements & metabolic niches',
        detail:
          'Organisms partition habitats by O₂ tolerance: obligate aerobes require oxygen, obligate anaerobes are poisoned by oxygen (living in anoxic muds/guts), and facultative anaerobes switch metabolically as oxygen fluctuates.',
      },
      {
        heading: 'B4.2.3 Nutritional modes: autotrophs, heterotrophs & mixotrophs',
        detail:
          'Photoautotrophs fix light energy; holozoic consumers ingest and internally digest food; saprotrophs secrete external enzymes to decompose dead matter; mixotrophs (like Euglena) switch between photosynthesis and ingestion.',
      },
      {
        heading: 'B4.2.4 Dentition, herbivory & predator-prey adaptations',
        detail:
          'Hominid and mammalian teeth mirror diet (sharp canines/carnassials in carnivores vs. broad ridged molars in herbivores). Plants evolve thorns and toxic alkaloids while predators and prey co-evolve camouflage, venom, and speed.',
      },
    ],
    workedExample: {
      scenario: 'In Connell’s barnacle experiment, Chthamalus lives only high on rocks when Balanus is present, but spreads lower when Balanus is removed. Identify both niches.',
      analysis:
        'Chthamalus’s fundamental niche covers both upper and lower intertidal zones, whereas its realized niche is restricted to the upper zone by competitive exclusion from faster-growing Balanus.',
    },
    markschemeChecklist: [
      'Distinguish fundamental (potential, abiotic only) from realized (actual, restricted by competition/predation) niche.',
      'Contrast holozoic internal digestion with saprotrophic external digestion.',
      'Give a named mixotroph (Euglena or Venus flytrap) and explain why dual nutrition confers an advantage.',
    ],
    quickCheck: {
      question: 'Which nutritional mode describes fungi that secrete digestive enzymes onto fallen logs and absorb the products?',
      options: ['Holozoic heterotrophy', 'Saprotrophic nutrition', 'Obligate photoautotrophy'],
      correctIndex: 1,
      explanation: 'Saprotrophs digest dead organic matter externally and absorb soluble monomers, recycling essential mineral nutrients.',
    },
  },
];

export const LESSONS_BIOLOGY_A_TO_B = buildSubtopicLessonMap(BIOLOGY_A_TO_B_SPECS);

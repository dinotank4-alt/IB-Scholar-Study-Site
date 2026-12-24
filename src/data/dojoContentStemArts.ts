import type { DojoSubtopicPack } from './dojoContentTypes';

/**
 * RevisionDojo-aligned authentic IBDP teaching packs for Biology (2025), Physics (2025),
 * Mathematics: Analysis & Approaches (AA), and Visual Arts.
 */
export const DOJO_STEM_ARTS: Record<string, DojoSubtopicPack> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // BIOLOGY (2025 SYLLABUS) — 12 Subtopics
  // ═══════════════════════════════════════════════════════════════════════════
  'bio-1-0': {
    learningObjectives: [
      'Explain how polarity and intermolecular hydrogen bonding give water its cohesive, adhesive, thermal, and solvent properties.',
      'Compare DNA and RNA structure across pentose sugar, nitrogenous bases, strand polarity (5′→3′), and bonding types.',
      'Evaluate experimental evidence for biogenesis (Pasteur) and endosymbiotic origin of mitochondria and chloroplasts.',
    ],
    keyDefinitions: [
      { term: 'Hydrogen Bond', definition: 'Electrostatic attraction between δ+ hydrogen of one polar molecule and δ− oxygen/nitrogen of an adjacent molecule.' },
      { term: 'Antiparallel Strands', definition: 'Opposite 5′→3′ and 3′→5′ orientation of complementary DNA strands, essential for complementary base pairing.' },
      { term: 'Endosymbiosis', definition: 'Evolutionary engulfment of aerobic/photosynthetic prokaryotes by ancestral eukaryotes, forming mitochondria and chloroplasts.' },
    ],
    formulasOrFrameworks: [
      { label: 'Base Pairing Rules', expression: 'DNA: A = T (2 H-bonds), C ≡ G (3 H-bonds)  |  RNA: A = U, C ≡ G', note: 'Higher G–C content increases DNA thermal stability (denaturation temperature).' },
      { label: 'Endosymbiotic Evidence Checklist', expression: '70S ribosomes · Circular naked DNA · Double membrane · Binary fission · Own transcription/translation', note: 'Cite at least 3 distinct features on IB Paper 2 extended-response questions.' },
    ],
    comparisonTable: {
      title: 'DNA vs. RNA Structural Comparison',
      headers: ['Feature', 'DNA', 'RNA'],
      rows: [
        ['Pentose Sugar', 'Deoxyribose (lacks O on C-2)', 'Ribose (–OH on C-2)'],
        ['Nitrogenous Bases', 'Adenine, Thymine, Cytosine, Guanine', 'Adenine, Uracil, Cytosine, Guanine'],
        ['Strands', 'Double-stranded antiparallel helix', 'Single-stranded (mRNA, tRNA, rRNA)'],
        ['Backbone Bond', '3′–5′ Phosphodiester bonds', '3′–5′ Phosphodiester bonds'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying hydrogen bonds hold atoms together *within* a single H₂O molecule.', correction: 'Polar COVALENT bonds hold H to O inside H₂O; hydrogen bonds occur BETWEEN neighboring water molecules.' },
      { mistake: 'Calling the DNA sugar-phosphate backbone "hydrogen bonded".', correction: 'The backbone is covalently linked by phosphodiester bonds; hydrogen bonds bridge complementary bases across strands.' },
    ],
    extraQuestions: [
      {
        question: 'Which biological process relies directly on cohesion between water molecules driven by hydrogen bonding?',
        options: ['Continuous upward transpiration stream in plant xylem vessels', 'Diffusion of O₂ across alveoli', 'Active transport of Na⁺ in neurons'],
        correctIndex: 0,
        explanation: 'Cohesion holds the unbroken water column together under tension as water evaporates from leaf stomata.',
      },
      {
        question: 'Which observation provides direct evidence for the endosymbiotic origin of mitochondria?',
        options: [
          'Mitochondria contain 80S ribosomes identical to eukaryotic cytoplasm.',
          'Mitochondria possess double membranes, circular naked DNA, and 70S ribosomes and divide by binary fission.',
          'Mitochondria synthesize peptidoglycan cell walls.',
        ],
        correctIndex: 1,
        explanation: '70S ribosomes, circular naked DNA, double membranes, and binary fission mirror free-living prokaryotes.',
      },
    ],
  },

  'bio-1-1': {
    learningObjectives: [
      'Contrast prokaryotic and eukaryotic ultrastructure and deduce cell function from electron micrographs.',
      'Calculate actual cell size and magnification using M = I / A with consistent micrometer/nanometer conversions.',
      'Compare lytic vs. lysogenic bacteriophage cycles and retroviral replication via reverse transcriptase (HL).',
    ],
    keyDefinitions: [
      { term: 'Compartmentalization', definition: 'Separation of incompatible metabolic reactions and concentrated enzymes inside membrane-bound eukaryotic organelles.' },
      { term: 'Resolution', definition: 'Minimum distance between two points that can still be distinguished as separate; TEM (~1 nm) far exceeds light microscopy (~200 nm).' },
    ],
    formulasOrFrameworks: [
      { label: 'Magnification Equation', expression: 'Magnification (M) = Image size (I) / Actual size (A)', note: 'Unit conversions: 1 mm = 1,000 µm; 1 µm = 1,000 nm. Convert I and A to the SAME unit before dividing!' },
    ],
    comparisonTable: {
      title: 'Prokaryotic vs. Eukaryotic Ultrastructure',
      headers: ['Structure', 'Prokaryote (e.g., E. coli)', 'Eukaryote (Animal / Plant)'],
      rows: [
        ['Genetic Material', 'Naked circular DNA in nucleoid (+ plasmids)', 'Linear DNA wound on histones inside double-membraned nucleus'],
        ['Ribosomes', '70S (smaller)', '80S in cytoplasm/rER (70S inside mitochondria/chloroplasts)'],
        ['Cell Division', 'Binary fission', 'Mitosis and Meiosis'],
        ['Membrane Organelles', 'Absent', 'rER, sER, Golgi, mitochondria, lysosomes, chloroplasts (plants)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Measuring an image in millimeters and dividing directly by an actual size in micrometers.', correction: 'Always multiply mm by 1,000 to convert to µm before computing M = I / A.' },
      { mistake: 'Stating that prokaryotes lack ribosomes or DNA.', correction: 'Prokaryotes DO have both DNA (circular, naked) and ribosomes (70S) — they lack a membrane-bound nucleus.' },
    ],
    extraQuestions: [
      {
        question: 'A chloroplast measures 24 mm on a micrograph taken at ×4,000 magnification. What is its actual length in micrometers?',
        options: ['6.0 µm', '60 µm', '0.6 µm'],
        correctIndex: 0,
        explanation: 'I = 24 mm = 24,000 µm. Actual size A = I / M = 24,000 / 4,000 = 6.0 µm.',
      },
      {
        question: 'Which enzyme allows retroviruses such as HIV to convert their RNA genome into double-stranded DNA inside host cells? (HL)',
        options: ['RNA primase', 'Reverse transcriptase', 'DNA ligase'],
        correctIndex: 1,
        explanation: 'Reverse transcriptase synthesizes complementary DNA (cDNA) from a viral RNA template.',
      },
    ],
  },

  'bio-1-2': {
    learningObjectives: [
      'Construct and interpret cladograms using shared derived molecular traits and distinguish homologous vs. analogous structures.',
      'Explain allopatric and sympatric speciation via reproductive isolation and divergent natural selection.',
      'Evaluate in situ vs. ex situ biodiversity conservation strategies.',
    ],
    keyDefinitions: [
      { term: 'Clade', definition: 'A monophyletic group containing a single common ancestor and ALL of its evolutionary descendants.' },
      { term: 'Homologous vs. Analogous', definition: 'Homologous structures share common ancestry (pentadactyl limb); analogous structures arise independently by convergent evolution (bird vs. insect wings).' },
    ],
    formulasOrFrameworks: [
      { label: 'Speciation Causal Chain', expression: 'Isolation (geographic / behavioral / polyploidy) → No gene flow → Independent mutations & selection → Reproductive incompatibility', note: 'Always state that gene flow ceases before allele frequencies diverge.' },
    ],
    comparisonTable: {
      title: 'Allopatric vs. Sympatric Speciation',
      headers: ['Feature', 'Allopatric Speciation', 'Sympatric Speciation'],
      rows: [
        ['Barrier Type', 'Physical / geographic (mountain, river, island)', 'No geographic barrier — same habitat'],
        ['Isolating Mechanism', 'Spatial separation + distinct selection pressures', 'Temporal, behavioral, or polyploidy (common in plants)'],
        ['Example', 'Galápagos finches / snapping shrimp across Panama', 'Allium / wheat polyploidy; apple maggot flies'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying organisms "mutate on purpose to adapt" to a new environment.', correction: 'Random mutations pre-exist or occur spontaneously; natural selection favors individuals carrying advantageous alleles.' },
      { mistake: 'Confusing analogous convergent traits with true shared ancestry.', correction: 'DNA/amino acid sequencing resolves convergent look-alikes by counting molecular base differences.' },
    ],
    extraQuestions: [
      {
        question: 'Why did DNA sequence analysis cause taxonomists to reclassify the figwort family (Scrophulariaceae)?',
        options: [
          'Flower shape had evolved convergently across unrelated lineages, proving the morphological family was not a single clade.',
          'Figworts lacked chloroplast DNA.',
          'Morphology is always more reliable than molecular clocks.',
        ],
        correctIndex: 0,
        explanation: 'Chloroplast gene sequencing revealed shared morphology was analogous rather than inherited from one exclusive ancestor.',
      },
      {
        question: 'Which conservation approach best preserves natural evolutionary selection pressures and species interactions?',
        options: ['Botanical garden seed banks (ex situ)', 'Protected national parks and wildlife corridors (in situ)', 'Cryopreservation of gametes'],
        correctIndex: 1,
        explanation: 'In situ conservation maintains habitats, food webs, and natural evolutionary adaptation.',
      },
    ],
  },

  'bio-2-0': {
    learningObjectives: [
      'Describe the fluid mosaic model of membranes including amphipathic phospholipids, cholesterol, and integral/peripheral proteins.',
      'Distinguish simple diffusion, facilitated diffusion, osmosis, active transport, and vesicular endocytosis/exocytosis.',
      'Explain how surface area-to-volume ratio limits cell size and drives multicellular differentiation.',
    ],
    keyDefinitions: [
      { term: 'Amphipathic Phospholipid', definition: 'Molecule with a hydrophilic phosphate head facing aqueous environments and hydrophobic fatty acid tails facing inward.' },
      { term: 'Osmosis', definition: 'Passive net movement of water molecules across a selectively permeable membrane from lower solute concentration (higher water potential) to higher solute concentration.' },
    ],
    formulasOrFrameworks: [
      { label: 'Surface Area to Volume Ratio (Cube side L)', expression: 'SA = 6L²  |  V = L³  |  SA : V = 6 / L', note: 'As cell radius increases, volume grows faster than surface area, restricting diffusion rate unless folded (microvilli).' },
    ],
    comparisonTable: {
      title: 'Membrane Transport Mechanisms',
      headers: ['Mechanism', 'ATP Required?', 'Gradient Direction', 'Examples'],
      rows: [
        ['Simple Diffusion', 'No (passive)', 'High → Low concentration', 'O₂, CO₂, steroid hormones through bilayer'],
        ['Facilitated Diffusion', 'No (passive)', 'High → Low via channel/carrier', 'Glucose (GLUT), K⁺ / Na⁺ channels, aquaporins'],
        ['Active Transport', 'Yes (ATP)', 'Low → High (against gradient)', 'Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in)'],
        ['Endocytosis / Exocytosis', 'Yes (ATP)', 'Bulk vesicle transport', 'Neurotransmitter release; phagocytosis'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying cholesterol makes membranes completely rigid at all temperatures.', correction: 'Cholesterol is a bidirectional fluidity buffer: it restrains excessive fluidity at high T and prevents phospholipid packing/crystallization at low T.' },
      { mistake: 'Saying water moves from high solute concentration to low solute concentration.', correction: 'Water moves from LOW solute (hypotonic) to HIGH solute (hypertonic) concentration.' },
    ],
    extraQuestions: [
      {
        question: 'What happens to a mammalian red blood cell placed in a strongly hypotonic (distilled water) solution?',
        options: ['It shrinks (crenates) as water leaves.', 'Water enters by osmosis until the cell swells and bursts (lysis).', 'No net water movement occurs.'],
        correctIndex: 1,
        explanation: 'Animal cells lack rigid cell walls, so net osmotic water influx causes lysis.',
      },
      {
        question: 'During one cycle of the sodium–potassium pump in an axon membrane, how are ions moved?',
        options: ['3 Na⁺ pumped OUT and 2 K⁺ pumped IN using ATP', '2 Na⁺ pumped IN and 3 K⁺ pumped OUT passively', '3 K⁺ pumped OUT and 2 Na⁺ pumped IN'],
        correctIndex: 0,
        explanation: 'Hydrolysis of one ATP pumps 3 Na⁺ out and 2 K⁺ into the cytoplasm against their concentration gradients.',
      },
    ],
  },

  'bio-2-1': {
    learningObjectives: [
      'Explain mammalian ventilation mechanics, alveolar adaptations, and the Bohr shift of hemoglobin O₂ dissociation curves.',
      'Compare transpiration-cohesion-tension xylem transport with active phloem translocation (pressure-flow hypothesis).',
      'Trace the sliding filament model of sarcomere contraction involving Ca²⁺, troponin, tropomyosin, myosin, and ATP (HL).',
    ],
    keyDefinitions: [
      { term: 'Bohr Shift', definition: 'Rightward shift of the hemoglobin O₂ dissociation curve at higher CO₂ / lower blood pH, decreasing O₂ affinity so respiring muscles receive more O₂.' },
      { term: 'Translocation', definition: 'Active transport of sucrose and amino acids through phloem sieve tubes from photosynthetic sources to metabolic sinks.' },
    ],
    formulasOrFrameworks: [
      { label: 'Sarcomere Contraction Sequence (HL)', expression: 'Action potential → SR releases Ca²⁺ → binds troponin → shifts tropomyosin → myosin cross-bridge → power stroke (ADP+Pi released) → ATP detaches head', note: 'During contraction: H-zone and I-band shorten; A-band stays constant length!' },
    ],
    comparisonTable: {
      title: 'Xylem vs. Phloem Vascular Transport',
      headers: ['Feature', 'Xylem', 'Phloem'],
      rows: [
        ['Substance Transported', 'Water & dissolved mineral ions', 'Sucrose & amino acids (organic assimilates)'],
        ['Cell State', 'Dead hollow vessels with lignified walls', 'Living sieve tube elements + companion cells'],
        ['Direction & Driving Force', 'Unidirectional (roots → leaves); passive transpiration pull', 'Bidirectional (source → sink); active hydrostatic pressure gradient'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying actin and myosin filaments themselves shrink during muscle contraction.', correction: 'The filaments maintain constant length; actin slides inward over myosin, pulling Z-lines closer together.' },
      { mistake: 'Saying air is "sucked" in by the lungs actively expanding on their own.', correction: 'Diaphragm and external intercostals contract → thoracic volume increases → pressure drops below atmospheric → air flows down the pressure gradient.' },
    ],
    extraQuestions: [
      {
        question: 'Why does fetal hemoglobin sit to the LEFT of adult hemoglobin on an oxygen dissociation curve?',
        options: [
          'Fetal hemoglobin has higher O₂ affinity at low pO₂, allowing it to load O₂ from maternal blood across the placenta.',
          'Fetal hemoglobin carries CO₂ instead of O₂.',
          'Maternal blood has zero oxygen.',
        ],
        correctIndex: 0,
        explanation: 'A leftward curve means higher affinity, ensuring net oxygen transfer from mother to fetus at placental pO₂.',
      },
      {
        question: 'Which band of a sarcomere remains CONSTANT in width during skeletal muscle contraction? (HL)',
        options: ['The I-band', 'The H-zone', 'The A-band (full length of myosin filaments)'],
        correctIndex: 2,
        explanation: 'Myosin filaments do not shorten, so the A-band width remains unchanged while the I-band and H-zone narrow.',
      },
    ],
  },

  'bio-2-2': {
    learningObjectives: [
      'Distinguish fundamental niche from realized niche using competitive exclusion and resource partitioning.',
      'Identify structural, physiological, and behavioral adaptations to extreme abiotic niches (xerophytes, halophytes, coral reefs).',
      'Interpret species distribution transects and chi-squared tests of species association.',
    ],
    keyDefinitions: [
      { term: 'Fundamental vs. Realized Niche', definition: 'Fundamental niche is the full range of conditions a species can theoretically tolerate; realized niche is the narrower range actually occupied due to competition and predation.' },
      { term: 'Competitive Exclusion Principle', definition: 'Two species competing for the exact same limiting resource cannot coexist indefinitely; one outcompetes the other or diverges.' },
    ],
    formulasOrFrameworks: [
      { label: 'Lincoln Index (Capture–Mark–Recapture)', expression: 'N = (n₁ × n₂) / m', note: 'n₁ = first sample marked, n₂ = second total catch, m = marked individuals recaptured. Assumes closed population & random mixing.' },
    ],
    comparisonTable: {
      title: 'Abiotic Niche Adaptations',
      headers: ['Biome / Group', 'Primary Abiotic Stress', 'Key IB Adaptations'],
      rows: [
        ['Xerophytes (e.g., Cacti)', 'Severe water scarcity', 'Sunken stomata, thick waxy cuticle, spines (reduced SA), CAM night stomatal opening'],
        ['Halophytes (e.g., Mangroves)', 'High soil salinity & waterlogging', 'Salt-excreting glands, ultrafiltration roots, aerial pneumatophores'],
        ['Reef-building Corals', 'Light, salinity, narrow 23–29 °C band', 'Mutualistic zooxanthellae algae supply glucose; thermal stress triggers bleaching'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing habitat (where an organism lives) with ecological niche (its functional role and resource range).', correction: 'A niche includes biotic interactions, trophic role, and abiotic tolerance limits—not just physical location.' },
      { mistake: 'Assuming Lincoln Index is accurate when marks make animals easier for predators to spot.', correction: 'If marked animals suffer higher mortality, m drops and estimated population N becomes artificially inflated.' },
    ],
    extraQuestions: [
      {
        question: 'In a mark–recapture survey, 40 beetles are marked and released. One week later, 50 beetles are caught, of which 8 are marked. What is the estimated population?',
        options: ['250 beetles', '160 beetles', '400 beetles'],
        correctIndex: 0,
        explanation: 'N = (n₁ × n₂) / m = (40 × 50) / 8 = 2000 / 8 = 250 beetles.',
      },
      {
        question: 'Why does the barnacle *Chthamalus* occupy only the upper intertidal zone when *Balanus* is present, despite surviving lower down when *Balanus* is removed?',
        options: [
          'Interspecific competition restricts *Chthamalus* from its wider fundamental niche to a narrower realized niche.',
          '*Chthamalus* cannot survive submerged in seawater.',
          '*Balanus* and *Chthamalus* are mutualistic.',
        ],
        correctIndex: 0,
        explanation: 'Connell\'s classic barnacle experiment demonstrates competitive exclusion narrowing a fundamental niche to a realized niche.',
      },
    ],
  },

  'bio-3-0': {
    learningObjectives: [
      'Explain enzyme catalysis via induced fit and lowering of activation energy Ea without altering overall ΔG.',
      'Analyze how temperature, pH, and substrate concentration affect reaction rate and active-site denaturation.',
      'Distinguish competitive, non-competitive, and allosteric end-product inhibition on rate-vs-[S] curves (HL).',
    ],
    keyDefinitions: [
      { term: 'Induced-Fit Model', definition: 'Binding of substrate induces a subtle conformational change in the enzyme active site, straining substrate bonds to lower activation energy.' },
      { term: 'End-Product Inhibition (HL)', definition: 'Negative feedback where the final product of a metabolic pathway binds an allosteric site on the first enzyme, halting excess synthesis.' },
    ],
    formulasOrFrameworks: [
      { label: 'Michaelis–Menten Kinetics Signatures (HL)', expression: 'Competitive: Vmax UNCHANGED, Km INCREASES  |  Non-competitive: Vmax DECREASES, Km UNCHANGED', note: 'High [S] outcompetes a competitive inhibitor, restoring Vmax; high [S] CANNOT overcome non-competitive inhibition.' },
    ],
    comparisonTable: {
      title: 'Competitive vs. Non-Competitive Inhibition',
      headers: ['Feature', 'Competitive Inhibitor', 'Non-Competitive Inhibitor'],
      rows: [
        ['Binding Site', 'Active site (structurally mimics substrate)', 'Allosteric site away from active site'],
        ['Effect on Active Site', 'Blocks substrate entry directly', 'Alters 3D tertiary shape of active site'],
        ['Effect of High [Substrate]', 'Overcomes inhibition → Vmax restored', 'Cannot overcome → Vmax permanently lower'],
        ['Classic IB Example', 'Statins inhibiting HMG-CoA reductase', 'Cyanide inhibiting cytochrome c oxidase'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying enzymes are "killed" at high temperatures.', correction: 'Enzymes are proteins, not living cells—always say they are DENATURED (tertiary hydrogen/ionic bonds break, altering the active site).' },
      { mistake: 'Claiming low temperature denatures enzymes.', correction: 'Low temperature slows kinetic motion and collision frequency reversibly without breaking tertiary structure.' },
    ],
    extraQuestions: [
      {
        question: 'An inhibitor lowers an enzyme\'s maximum reaction velocity (Vmax) even at very high substrate concentrations. What type of inhibitor is it?',
        options: ['Competitive inhibitor', 'Non-competitive inhibitor', 'Coenzyme activator'],
        correctIndex: 1,
        explanation: 'Non-competitive inhibitors bind an allosteric site, distorting active sites so adding more substrate cannot restore Vmax.',
      },
      {
        question: 'Why does the rate of an enzyme-catalyzed reaction plateau at high substrate concentration?',
        options: [
          'The enzyme becomes denatured by excess substrate.',
          'All enzyme active sites are saturated, making enzyme concentration the limiting factor.',
          'Activation energy increases at high substrate concentration.',
        ],
        correctIndex: 1,
        explanation: 'Once every active site is continuously occupied (Vmax), adding more substrate cannot accelerate turnover.',
      },
    ],
  },

  'bio-3-1': {
    learningObjectives: [
      'Trace aerobic cell respiration across glycolysis (cytoplasm), link reaction, Krebs cycle (matrix), and oxidative phosphorylation/chemiosmosis (cristae).',
      'Compare aerobic respiration with anaerobic fermentation in yeast (ethanol + CO₂) and mammals (lactate).',
      'Explain light-dependent photophosphorylation (thylakoids) and the light-independent Calvin cycle (stroma) in photosynthesis.',
    ],
    keyDefinitions: [
      { term: 'Chemiosmosis', definition: 'Diffusion of H⁺ ions down an electrochemical proton gradient through ATP synthase across the inner mitochondrial or thylakoid membrane to synthesize ATP.' },
      { term: 'RuBisCO', definition: 'Enzyme catalyzing carbon fixation in the Calvin cycle by joining CO₂ to 5-carbon RuBP to produce two 3-carbon GP molecules.' },
    ],
    formulasOrFrameworks: [
      { label: 'Respiration vs. Photosynthesis Equations', expression: 'Respiration: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~32–38 ATP  |  Photosynthesis: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂', note: 'In respiration, O₂ is the FINAL electron acceptor at the end of the ETC, forming H₂O.' },
    ],
    comparisonTable: {
      title: 'Aerobic Respiration Stages & Locations',
      headers: ['Stage', 'Cellular Location', 'Key Inputs → Outputs'],
      rows: [
        ['Glycolysis', 'Cytoplasm (anaerobic)', 'Glucose → 2 Pyruvate + 2 net ATP + 2 NADH'],
        ['Link Reaction & Krebs Cycle', 'Mitochondrial matrix', '2 Pyruvate → 6 CO₂ + 2 ATP + 8 NADH + 2 FADH₂'],
        ['Oxidative Phosphorylation', 'Inner membrane (cristae)', 'NADH/FADH₂ + O₂ → H₂O + ~28–34 ATP via chemiosmosis'],
        ['Calvin Cycle (Photosynthesis)', 'Chloroplast stroma', 'CO₂ + ATP + NADPH → Triose phosphate (glucose) + regenerated RuBP'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying oxygen is required directly for glycolysis or the Krebs cycle.', correction: 'O₂ acts ONLY as the terminal electron acceptor in the ETC; without O₂, NADH cannot be re-oxidized so Krebs halts indirectly.' },
      { mistake: 'Saying plants only photosynthesize and do not respire.', correction: 'Plants perform aerobic cellular respiration continuously (day and night) in their mitochondria.' },
    ],
    extraQuestions: [
      {
        question: 'What is the direct role of oxygen (O₂) in aerobic cellular respiration?',
        options: [
          'It breaks down glucose during glycolysis.',
          'It acts as the terminal electron acceptor at the end of the electron transport chain, combining with H⁺ to form water.',
          'It directly phosphorylates ADP to ATP.',
        ],
        correctIndex: 1,
        explanation: 'Removing spent electrons keeps the ETC moving so protons continue being pumped into the intermembrane space.',
      },
      {
        question: 'Where do the light-dependent reactions and the Calvin cycle occur inside a chloroplast?',
        options: [
          'Light-dependent in stroma; Calvin cycle in thylakoid membranes',
          'Light-dependent in thylakoid membranes; Calvin cycle in stroma',
          'Both occur in the cytoplasm',
        ],
        correctIndex: 1,
        explanation: 'Photosystems and ETC sit in thylakoid membranes (producing ATP & NADPH), which then power the Calvin cycle in the surrounding stroma.',
      },
    ],
  },

  'bio-3-2': {
    learningObjectives: [
      'Explain resting potential (−70 mV), depolarization (+40 mV), repolarization, refractory period, and saltatory conduction along myelinated axons.',
      'Trace cholinergic synaptic transmission including Ca²⁺ influx, exocytosis of acetylcholine, EPSP/IPSP summation, and acetylcholinesterase breakdown.',
      'Distinguish non-specific innate defenses from clonal selection, B-cell antibodies, helper T-cells, and immunological memory.',
    ],
    keyDefinitions: [
      { term: 'Saltatory Conduction', definition: 'Rapid "jumping" of action potentials between exposed Nodes of Ranvier along myelinated axons, dramatically accelerating impulse speed.' },
      { term: 'Clonal Selection', definition: 'Activation and rapid mitotic proliferation of only the specific B/T lymphocytes whose receptors match a pathogen\'s antigen.' },
    ],
    formulasOrFrameworks: [
      { label: 'Action Potential Ion Sequence', expression: 'Rest (−70 mV, Na⁺/K⁺ pump) → Threshold (−55 mV) → Voltage-gated Na⁺ OPEN (Depolarization +40 mV) → Na⁺ close, K⁺ OPEN (Repolarization) → Refractory period', note: 'Refractory period guarantees unidirectional impulse propagation.' },
    ],
    comparisonTable: {
      title: 'Innate vs. Adaptive Immunity',
      headers: ['Feature', 'Innate (Non-Specific)', 'Adaptive (Specific)'],
      rows: [
        ['Components', 'Skin, mucous, phagocytes (macrophages), blood clotting', 'Helper T-cells, B-cells, plasma cells, antibodies, memory cells'],
        ['Specificity & Speed', 'Immediate, non-specific to antigen', 'Slower primary response; highly antigen-specific'],
        ['Immunological Memory', 'None', 'Long-term memory cells give rapid, high-antibody secondary response'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying action potentials travel by electrons flowing down the neuron.', correction: 'Nerve impulses are electrochemical waves of Na⁺/K⁺ ion flux across the axon membrane, NOT electron current.' },
      { mistake: 'Saying vaccines give you antibodies directly.', correction: 'Standard vaccines introduce weakened/harmless antigens to stimulate YOUR OWN B/T lymphocytes to create memory cells (active immunity).' },
    ],
    extraQuestions: [
      {
        question: 'Which event directly triggers the exocytosis of neurotransmitter vesicles at the presynaptic knob?',
        options: [
          'Influx of Ca²⁺ ions through voltage-gated calcium channels when an action potential arrives',
          'Outflow of K⁺ ions from the postsynaptic dendrite',
          'Binding of acetylcholinesterase to sodium pumps',
        ],
        correctIndex: 0,
        explanation: 'Arriving depolarization opens voltage-gated Ca²⁺ channels; Ca²⁺ influx causes vesicles to fuse with the presynaptic membrane.',
      },
      {
        question: 'Why is the secondary immune response upon re-exposure to a pathogen far faster and stronger than the primary response?',
        options: [
          'Phagocytes replicate faster the second time.',
          'Pre-existing antigen-specific memory B and T cells rapidly clone into antibody-secreting plasma cells.',
          'Antibiotics remain in the bloodstream permanently.',
        ],
        correctIndex: 1,
        explanation: 'Clonal memory cells bypass the slow initial antigen-presentation delay, producing massive antibody titers rapidly.',
      },
    ],
  },

  'bio-4-0': {
    learningObjectives: [
      'Explain semi-conservative DNA replication (Meselson–Stahl) and leading vs. lagging strand synthesis (helicase, primase, DNA pol III/I, ligase, HL).',
      'Trace transcription (RNA polymerase, introns/exons splicing HL) and translation at ribosomes using mRNA codons and tRNA anticodons.',
      'Explain how DNA methylation and histone acetylation regulate gene expression epigenetically without altering base sequence (HL).',
    ],
    keyDefinitions: [
      { term: 'Semi-Conservative Replication', definition: 'Each newly formed DNA double helix consists of one original parental template strand and one newly synthesized complementary strand.' },
      { term: 'Epigenetics (HL)', definition: 'Heritable changes in gene expression (e.g., DNA methylation silencing genes; histone acetylation activating euchromatin) without changing DNA nucleotide sequence.' },
    ],
    formulasOrFrameworks: [
      { label: 'Central Dogma & Polarity Rule', expression: 'DNA —(Transcription, 5′→3′ RNA)→ mRNA —(Translation at ribosome)→ Polypeptide', note: 'Both DNA polymerase and RNA polymerase ALWAYS add new nucleotides to the free 3′ end (synthesizing 5′ → 3′).' },
    ],
    comparisonTable: {
      title: 'Key Replication Enzymes (HL)',
      headers: ['Enzyme', 'Role at the Replication Fork'],
      rows: [
        ['Helicase', 'Unwinds double helix and breaks H-bonds between complementary bases'],
        ['RNA Primase', 'Synthesizes short RNA primers providing a free 3′–OH start point'],
        ['DNA Polymerase III', 'Extends new DNA strand 5′→3′ (continuous on leading; Okazaki fragments on lagging)'],
        ['DNA Polymerase I & Ligase', 'Pol I replaces RNA primers with DNA; Ligase seals sugar-phosphate nicks'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing the coding (sense) strand with the template (antisense) strand during transcription.', correction: 'RNA polymerase reads the ANTISENSE (template) strand 3′→5′ to synthesize mRNA identical in sequence to the SENSE strand (with U replacing T).' },
      { mistake: 'Saying DNA polymerase synthesizes the lagging strand in the 3′→5′ direction.', correction: 'ALL polymerases synthesize strictly 5′→3′; the lagging strand is made 5′→3′ discontinuously in Okazaki fragments away from the fork.' },
    ],
    extraQuestions: [
      {
        question: 'If a DNA antisense (template) strand reads 3′-TAC GGC ATT-5′, what is the transcribed mRNA sequence?',
        options: ['5′-AUG CCG UAA-3′', '5′-ATG CCG TAA-3′', '5′-UAC GGC AUU-3′'],
        correctIndex: 0,
        explanation: 'Complementary RNA pairing (A→U, T→A, C→G, G→C) synthesized 5′→3′ gives 5′-AUG CCG UAA-3′.',
      },
      {
        question: 'In the Meselson–Stahl experiment, what band pattern appeared after ONE generation of ¹⁵N bacteria dividing in ¹⁴N medium?',
        options: [
          'One heavy band and one light band',
          'A single intermediate hybrid (¹⁵N/¹⁴N) band, ruling out conservative replication',
          'Only a light ¹⁴N band',
        ],
        correctIndex: 1,
        explanation: 'Every daughter DNA duplex contained one heavy parental strand and one light new strand.',
      },
    ],
  },

  'bio-4-1': {
    learningObjectives: [
      'Explain how crossing over (Prophase I) and independent assortment (Metaphase I) during meiosis generate genetic variation.',
      'Solve monohybrid, codominant (ABO), sex-linked, and dihybrid (9:3:3:1 vs. linked genes, HL) inheritance problems.',
      'Calculate and interpret Chi-squared (χ²) tests to accept or reject Mendelian or linkage hypotheses (HL).',
    ],
    keyDefinitions: [
      { term: 'Crossing Over', definition: 'Exchange of corresponding DNA segments between non-sister chromatids of homologous chromosomes at chiasmata during Prophase I.' },
      { term: 'Autosomal Gene Linkage (HL)', definition: 'Genes located on the same chromosome tend to be inherited together unless separated by crossing over, yielding far fewer recombinants than 9:3:3:1.' },
    ],
    formulasOrFrameworks: [
      { label: 'Chi-Squared Test Statistic (HL)', expression: 'χ² = Σ [ (O − E)² / E ]   |   df = (rows − 1)(cols − 1)  or  (categories − 1)', note: 'If χ²_calc > χ²_critical (at p = 0.05), REJECT the null hypothesis (difference is statistically significant).' },
    ],
    comparisonTable: {
      title: 'Mitosis vs. Meiosis',
      headers: ['Feature', 'Mitosis', 'Meiosis'],
      rows: [
        ['Divisions & Daughter Cells', '1 division → 2 genetically identical diploid (2n) cells', '2 divisions → 4 genetically unique haploid (n) gametes'],
        ['Homologous Pairing / Crossing Over', 'Does NOT occur', 'Occurs in Prophase I (synapsis + chiasmata)'],
        ['Biological Role', 'Growth, tissue repair, asexual reproduction', 'Sexual gamete formation & genetic diversity'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying crossing over happens between *sister* chromatids.', correction: 'Sister chromatids are identical; genetic recombination happens between NON-SISTER chromatids of homologous chromosomes.' },
      { mistake: 'Accepting a null hypothesis when χ²_calc is larger than the critical value.', correction: 'Larger χ² means bigger discrepancy between Observed and Expected → REJECT H₀ when χ²_calc > critical value.' },
    ],
    extraQuestions: [
      {
        question: 'A heterozygous dihybrid test cross (AaBb × aabb) yields 420 AaBb, 410 aabb, 85 Aabb, and 85 aaBb offspring instead of a 1:1:1:1 ratio. What does this indicate? (HL)',
        options: [
          'The two genes are autosomally linked on the same chromosome, with ~17% recombinants produced by crossing over.',
          'The genes assort completely independently.',
          'The traits are strictly codominant.',
        ],
        correctIndex: 0,
        explanation: 'High parental phenotypes (830) and low recombinant phenotypes (170) are the hallmark of linked genes with crossing over.',
      },
      {
        question: 'A father with blood type AB (IᴬIᴮ) and a mother with blood type O (ii) have a child. Which blood phenotypes are possible?',
        options: ['Only Type A or Type B (50% each)', 'Type AB or Type O', 'Type A, B, AB, or O'],
        correctIndex: 0,
        explanation: 'Cross IᴬIᴮ × ii yields 50% Iᴬi (Type A) and 50% Iᴮi (Type B); neither AB nor O is possible.',
      },
    ],
  },

  'bio-4-2': {
    learningObjectives: [
      'Explain negative feedback regulation of blood glucose (insulin vs. glucagon) and core body temperature (vasodilation, sweating, shivering).',
      'Trace nephron ultrafiltration, selective reabsorption (PCT), Loop of Henle countercurrent multiplier, and ADH osmoregulation (HL).',
      'Analyze carbon cycle fluxes (Gt C yr⁻¹), enhanced greenhouse effect, and ocean acidification from rising atmospheric CO₂.',
    ],
    keyDefinitions: [
      { term: 'Negative Feedback', definition: 'Homeostatic loop where a deviation from a set point triggers effectors that reverse the change and restore equilibrium.' },
      { term: 'ADH (Antidiuretic Hormone, HL)', definition: 'Pituitary hormone that increases aquaporin insertion in kidney collecting ducts during dehydration, producing small volumes of hypertonic urine.' },
    ],
    formulasOrFrameworks: [
      { label: 'Blood Glucose Negative Feedback', expression: 'High Glucose → Pancreatic β-cells secrete INSULIN → Liver stores glycogen  |  Low Glucose → α-cells secrete GLUCAGON → Glycogenolysis', note: 'Type I diabetes = autoimmune β-cell destruction; Type II = target-cell insulin receptor resistance.' },
    ],
    comparisonTable: {
      title: 'Nephron Functional Segments (HL)',
      headers: ['Nephron Region', 'Primary Process', 'Key Mechanism'],
      rows: [
        ['Glomerulus / Bowman\'s Capsule', 'Ultrafiltration', 'High hydrostatic pressure forces small solutes through fenestrations; retains proteins/RBCs'],
        ['Proximal Convoluted Tubule', 'Selective reabsorption', 'Active co-transport reabsorbs 100% of glucose & amino acids + ~80% water'],
        ['Loop of Henle', 'Medullary salt gradient', 'Descending limb permeable to water; ascending limb actively pumps Na⁺/Cl⁻ out'],
        ['Collecting Duct', 'Osmoregulation (ADH)', 'ADH adds aquaporins so water re-enters hypertonic medulla'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing *glucagon* (the hormone) with *glycogen* (the stored polysaccharide).', correction: 'Spell carefully: GLUCAGON is the α-cell hormone that breaks down stored GLYCOGEN into glucose.' },
      { mistake: 'Saying greenhouse gases trap incoming short-wave solar UV/visible light.', correction: 'Greenhouse gases (CO₂, CH₄, H₂O) transmit incoming short-wave solar radiation and ABSORB/RE-EMIT outgoing LONG-WAVE infrared radiation from Earth.' },
    ],
    extraQuestions: [
      {
        question: 'When a marathon runner becomes dehydrated, how does the posterior pituitary respond to restore blood osmolarity? (HL)',
        options: [
          'It secretes MORE ADH, making collecting ducts more permeable to water so urine becomes concentrated.',
          'It stops secreting ADH, producing large volumes of dilute urine.',
          'It secretes insulin into the nephron.',
        ],
        correctIndex: 0,
        explanation: 'High blood solute concentration stimulates osmoreceptors → ADH release → aquaporins open → more water reabsorbed.',
      },
      {
        question: 'Why does rising atmospheric CO₂ threaten calcifying marine organisms such as reef corals?',
        options: [
          'Dissolved CO₂ forms carbonic acid (H₂CO₃), lowering ocean pH and reducing carbonate ions (CO₃²⁻) needed to build CaCO₃ skeletons.',
          'CO₂ increases ocean pH to strongly alkaline levels.',
          'CO₂ blocks all visible sunlight from entering the ocean.',
        ],
        correctIndex: 0,
        explanation: 'Extra H⁺ ions react with CO₃²⁻ to form HCO₃⁻, depleting carbonate ions required for calcification.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // PHYSICS (2025 SYLLABUS) — 12 Subtopics
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-1-0': {
    learningObjectives: [
      'Apply SUVAT equations and motion graphs (s–t, v–t, a–t) for constant acceleration and 2D projectile trajectories.',
      'Draw clean Free-Body Diagrams (FBDs) and apply Newton\'s Three Laws on inclined planes and connected pulley systems.',
      'Distinguish static friction (F_f ≤ μ_s R) from dynamic friction (F_f = μ_d R) and terminal velocity under fluid drag.',
    ],
    keyDefinitions: [
      { term: 'Impulse vs. Acceleration', definition: 'Acceleration is rate of change of velocity (a = dv/dt); on a v–t graph, gradient = acceleration and area = displacement.' },
      { term: 'Projectile Independence', definition: 'Horizontal motion (constant v_x, a_x = 0) and vertical motion (a_y = −g) are completely independent and linked solely by time t.' },
    ],
    formulasOrFrameworks: [
      { label: 'SUVAT Kinematics Equations', expression: 'v = u + at  |  s = ut + ½at²  |  v² = u² + 2as  |  s = ½(u + v)t', note: 'Valid ONLY when acceleration a is constant! Always define positive direction explicitly.' },
      { label: 'Inclined Plane Force Resolution', expression: 'Parallel down slope = mg sin θ  |  Normal reaction R = mg cos θ  |  Friction F_f = μ R', note: 'Never draw "net force" or "ma" as a separate arrow on a Free-Body Diagram!' },
    ],
    comparisonTable: {
      title: 'Motion Graph Gradient & Area Rules',
      headers: ['Graph', 'Gradient (Slope)', 'Area Under Curve'],
      rows: [
        ['Displacement–Time (s–t)', 'Velocity (v)', 'Not physically meaningful'],
        ['Velocity–Time (v–t)', 'Acceleration (a)', 'Displacement (Δs)'],
        ['Acceleration–Time (a–t)', 'Jerk', 'Change in velocity (Δv)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using SUVAT equations when acceleration is changing (e.g., skydiver with air resistance).', correction: 'With air resistance, net force and acceleration decrease toward zero; use energy/graph area instead of SUVAT.' },
      { mistake: 'Saying normal force R always equals mg.', correction: 'On a ramp at angle θ, R = mg cos θ; in an accelerating elevator, R = m(g ± a).' },
    ],
    extraQuestions: [
      {
        question: 'A projectile is launched horizontally at 20 m s⁻¹ from a 45 m high cliff (g = 10 m s⁻², no air drag). How far horizontally from the cliff base does it land?',
        options: ['60 m', '90 m', '45 m'],
        correctIndex: 0,
        explanation: 'Vertical fall: 45 = ½(10)t² → t² = 9 → t = 3.0 s. Horizontal range = v_x × t = 20 × 3.0 = 60 m.',
      },
      {
        question: 'A 4.0 kg block rests on a smooth 30° incline (g = 10 m s⁻²). What is the component of weight parallel to the incline?',
        options: ['20 N', '34.6 N', '40 N'],
        correctIndex: 0,
        explanation: 'F_parallel = mg sin 30° = 4.0 × 10 × 0.5 = 20 N.',
      },
    ],
  },

  'phys-1-1': {
    learningObjectives: [
      'Apply Work–Energy Theorem (W = Fs cos θ), conservation of mechanical energy, power (P = Fv), and efficiency.',
      'Calculate linear momentum (p = mv) and impulse (J = FΔt = Δp) from Force–Time graphs.',
      'Distinguish elastic (KE conserved) from inelastic collisions and explosions in 1D and 2D.',
    ],
    keyDefinitions: [
      { term: 'Impulse (J)', definition: 'Change in momentum Δp equal to the area under a Force–Time graph (F_avg Δt).' },
      { term: 'Elastic Collision', definition: 'A collision in which BOTH total linear momentum AND total kinetic energy are conserved.' },
    ],
    formulasOrFrameworks: [
      { label: 'Energy, Power & Momentum Relations', expression: 'W = Fs cos θ  |  Ek = ½mv² = p²/(2m)  |  P = ΔW/Δt = Fv  |  F = Δp/Δt', note: 'Airbags and crumple zones keep Δp fixed while INCREASING collision time Δt, reducing peak force F!' },
    ],
    comparisonTable: {
      title: 'Elastic vs. Inelastic Collisions (Closed System)',
      headers: ['Quantity', 'Elastic Collision', 'Inelastic Collision'],
      rows: [
        ['Total Momentum (Σp)', 'Conserved', 'Conserved'],
        ['Total Kinetic Energy (ΣEk)', 'Conserved', 'NOT conserved (lost to heat/sound/deformation)'],
        ['Total Energy (all forms)', 'Conserved', 'Conserved'],
      ],
    },
    commonMistakes: [
      { mistake: 'Forgetting signs for opposite velocities when calculating Δp = m(v − u) for a rebounding ball.', correction: 'If a ball hits a wall at +10 m/s and rebounds at −8 m/s, Δv = −8 − (+10) = −18 m/s (NOT 2 m/s!).' },
      { mistake: 'Assuming kinetic energy is always conserved whenever momentum is conserved.', correction: 'Momentum is conserved in ALL isolated collisions, but KE is conserved ONLY in elastic collisions.' },
    ],
    extraQuestions: [
      {
        question: 'A 2.0 kg trolley moving at 6.0 m s⁻¹ collides and sticks to a stationary 4.0 kg trolley. What is their combined speed after impact?',
        options: ['2.0 m s⁻¹', '3.0 m s⁻¹', '4.0 m s⁻¹'],
        correctIndex: 0,
        explanation: 'Momentum conservation: (2.0 × 6.0) + 0 = (2.0 + 4.0) v → 12 = 6v → v = 2.0 m s⁻¹.',
      },
      {
        question: 'A 0.50 kg ball moving at +10 m s⁻¹ bounces straight back from a wall at −10 m s⁻¹ in 0.050 s. What is the magnitude of the average force on the ball?',
        options: ['100 N', '200 N', '0 N'],
        correctIndex: 1,
        explanation: 'Δp = 0.50 × (−10 − 10) = −10 N s. |F| = |Δp|/Δt = 10 / 0.050 = 200 N.',
      },
    ],
  },

  'phys-1-2': {
    learningObjectives: [
      'Apply rotational kinematics, torque (τ = Fr sin θ = Iα), rotational kinetic energy (½Iω²), and conservation of angular momentum (L = Iω) (HL).',
      'Apply Lorentz factor γ = 1 / √(1 − v²/c²) to time dilation, length contraction, and relativistic velocity addition (HL).',
      'Interpret spacetime (Minkowski) diagrams and invariance of the spacetime interval (HL).',
    ],
    keyDefinitions: [
      { term: 'Moment of Inertia (I, HL)', definition: 'Rotational analogue of mass (I = Σ m r²), measuring resistance to angular acceleration; depends on mass distribution relative to the axis.' },
      { term: 'Proper Time (Δt₀, HL)', definition: 'Shortest time interval measured by a single clock present at BOTH events (in the rest frame of the events).' },
    ],
    formulasOrFrameworks: [
      { label: 'Rotational Dynamics (HL)', expression: 'τ = Fr sin θ = Iα  |  L = Iω  |  Ek_rot = ½ I ω²  |  v = ωr', note: 'When an ice skater pulls arms inward, I decreases → ω increases so L = Iω stays conserved (and Ek_rot INCREASES via muscular work!).' },
      { label: 'Special Relativity (HL)', expression: 'γ = 1 / √(1 − v²/c²)  |  Δt = γ Δt₀  |  L = L₀ / γ', note: 'Moving clocks run slow (Δt > Δt₀); moving lengths contract ONLY parallel to motion (L < L₀).' },
    ],
    comparisonTable: {
      title: 'Linear vs. Rotational Physics Analogues (HL)',
      headers: ['Linear Quantity', 'Rotational Analogue', 'Connecting Equation'],
      rows: [
        ['Mass (m)', 'Moment of Inertia (I)', 'I = Σ m r²'],
        ['Force (F = ma)', 'Torque (τ = Iα)', 'τ = F r sin θ'],
        ['Momentum (p = mv)', 'Angular Momentum (L = Iω)', 'L = I ω (conserved when Στ = 0)'],
        ['Kinetic Energy (½mv²)', 'Rotational KE (½Iω²)', 'Rolling total Ek = ½mv² + ½Iω²'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing which observer measures proper time Δt₀ vs. dilated time Δt.', correction: 'Proper time Δt₀ is ALWAYS measured by the clock at rest relative to the two events (e.g., the muon\'s own rest frame).' },
      { mistake: 'Forgetting rotational KE when a sphere rolls down a ramp.', correction: 'Total gravitational PE splits into BOTH translational AND rotational KE: mgh = ½mv² + ½Iω².' },
    ],
    extraQuestions: [
      {
        question: 'A solid sphere (I = ⅖mR²) and a hollow ring (I = mR²) of equal mass and radius roll without slipping from rest down the same ramp. Which reaches the bottom first? (HL)',
        options: ['The solid sphere, because its smaller moment of inertia puts a greater share of energy into translational speed.', 'The hollow ring.', 'They tie because masses are equal.'],
        correctIndex: 0,
        explanation: 'Smaller I/mR² means less PE goes into rotation and more into ½mv², so the solid sphere wins.',
      },
      {
        question: 'A cosmic-ray muon travels at v = 0.80c (γ = 1.67) with proper lifetime 2.2 µs. What lifetime is measured by an Earth observer? (HL)',
        options: ['1.32 µs', '3.67 µs', '2.20 µs'],
        correctIndex: 1,
        explanation: 'Earth measures dilated time Δt = γ Δt₀ = 1.67 × 2.2 = 3.67 µs, allowing muons to reach sea level.',
      },
    ],
  },

  'phys-2-0': {
    learningObjectives: [
      'Calculate thermal energy changes using Q = mcΔT (temperature change) and Q = mL (phase change) in calorimetry.',
      'Compare conduction, convection, and electromagnetic radiation mechanisms.',
      'Apply Stefan–Boltzmann Law (P = eσAT⁴), Wien\'s Displacement Law (λ_max T = 2.90 × 10⁻³ m K), and Earth albedo/energy balance.',
    ],
    keyDefinitions: [
      { term: 'Specific Latent Heat (L)', definition: 'Thermal energy per unit mass required to change phase at CONSTANT temperature (fusion for s↔l; vaporization for l↔g).' },
      { term: 'Albedo (α)', definition: 'Fraction of incident solar radiation reflected by a surface (Earth average ≈ 0.30; fresh snow ≈ 0.85; dark ocean ≈ 0.06).' },
    ],
    formulasOrFrameworks: [
      { label: 'Thermal & Black-Body Radiation Laws', expression: 'Q = mcΔT  |  Q = mL  |  P = e σ A T⁴  |  λ_max T = 2.90 × 10⁻³ m K', note: 'Doubling Kelvin temperature T increases radiated power by 2⁴ = 16× and halves peak wavelength λ_max!' },
    ],
    comparisonTable: {
      title: 'Thermal Transfer Mechanisms',
      headers: ['Mechanism', 'Medium Required?', 'Key IB Formula / Driver'],
      rows: [
        ['Conduction', 'Yes (solids best)', 'ΔQ/Δt = k A ΔT / Δx (lattice vibrations + free electrons in metals)'],
        ['Convection', 'Yes (fluids: liquids/gases)', 'Density-driven buoyancy currents from thermal expansion'],
        ['Thermal Radiation', 'No (travels through vacuum)', 'P = e σ A T⁴ (infrared/visible EM waves)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using Celsius instead of Kelvin inside P = σAT⁴ or Wien\'s Law.', correction: 'Radiation laws strictly require absolute temperature in KELVIN.' },
      { mistake: 'Forgetting to add BOTH sensible heat (mcΔT) AND latent heat (mL) when heating ice at −10 °C to water at +20 °C.', correction: 'Break multi-phase problems into separate segments: warm ice + melt ice + warm liquid water.' },
    ],
    extraQuestions: [
      {
        question: 'Star X has twice the surface Kelvin temperature and the same radius as Star Y. What is the ratio of Star X\'s luminosity to Star Y\'s?',
        options: ['4 : 1', '16 : 1', '2 : 1'],
        correctIndex: 1,
        explanation: 'By Stefan–Boltzmann Law (L = σAT⁴), L ∝ T⁴, so 2⁴ = 16 times greater luminosity.',
      },
      {
        question: 'If polar ice sheets melt and expose darker ocean water beneath, what happens to regional albedo and absorbed energy?',
        options: [
          'Albedo decreases, causing more solar radiation to be absorbed (positive warming feedback).',
          'Albedo increases, cooling the ocean.',
          'Albedo stays constant at 0.30.',
        ],
        correctIndex: 0,
        explanation: 'Dark ocean absorbs far more incoming solar radiation than reflective white ice, amplifying warming.',
      },
    ],
  },

  'phys-2-1': {
    learningObjectives: [
      'Derive pressure from kinetic theory (PV = ⅓Nmc²_rms) and connect average translational KE directly to Kelvin temperature (Ek = 3/2 k_B T).',
      'Apply the First Law of Thermodynamics (Q = ΔU + W) to isobaric, isochoric, isothermal, and adiabatic processes on P–V diagrams (HL).',
      'Calculate thermal efficiency and maximum Carnot efficiency η_Carnot = 1 − T_cold / T_hot (HL).',
    ],
    keyDefinitions: [
      { term: 'Internal Energy (U) of Monatomic Ideal Gas', definition: 'Sum of random translational kinetic energies of all particles: U = (3/2) nRT (depends ONLY on Kelvin temperature T).' },
      { term: 'Adiabatic Process (HL)', definition: 'Rapid or insulated expansion/compression with ZERO heat exchange (Q = 0), so ΔU = −W and PV^(5/3) = constant.' },
    ],
    formulasOrFrameworks: [
      { label: 'First Law & Carnot Efficiency (HL)', expression: 'Q = ΔU + W  (W = PΔV = area under P–V curve)  |  η_Carnot = 1 − (T_c / T_h)', note: 'Expansion does positive work (+W); compression does negative work (−W). T_c and T_h MUST be in Kelvin.' },
    ],
    comparisonTable: {
      title: 'Four Thermodynamic Processes on a P–V Diagram (HL)',
      headers: ['Process', 'Constant Variable', 'First Law Simplification (Q = ΔU + W)'],
      rows: [
        ['Isobaric', 'Pressure P', 'W = PΔV (horizontal line)'],
        ['Isochoric (Isovolumetric)', 'Volume V', 'W = 0 → Q = ΔU (vertical line)'],
        ['Isothermal', 'Temperature T', 'ΔU = 0 → Q = W (hyperbola PV = const)'],
        ['Adiabatic', 'Zero heat (Q = 0)', 'ΔU = −W (steeper than isotherm; T drops on expansion)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using °C in Carnot efficiency η = 1 − T_c / T_h.', correction: 'Always convert both reservoir temperatures to Kelvin first!' },
      { mistake: 'Thinking work done equals PΔV during an isothermal or adiabatic curve.', correction: 'W = PΔV applies ONLY to isobaric (constant P) steps; for curves, W equals the geometric area enclosed under the P–V graph.' },
    ],
    extraQuestions: [
      {
        question: 'An ideal gas expands isothermally while doing 400 J of work on a piston. How much heat energy Q enters the gas? (HL)',
        options: ['0 J', '+400 J', '−400 J'],
        correctIndex: 1,
        explanation: 'Isothermal means ΔT = 0 → ΔU = 0, so Q = ΔU + W = 0 + 400 = +400 J.',
      },
      {
        question: 'What is the maximum theoretical efficiency of a heat engine operating between 600 K and 300 K? (HL)',
        options: ['50%', '100%', '25%'],
        correctIndex: 0,
        explanation: 'η_Carnot = 1 − (300 / 600) = 1 − 0.50 = 0.50 = 50%.',
      },
    ],
  },

  'phys-2-2': {
    learningObjectives: [
      'Apply Ohm\'s Law (V = IR), resistivity (R = ρL/A), and electrical power (P = IV = I²R = V²/R).',
      'Solve series and parallel resistor networks using Kirchhoff\'s Current and Voltage Laws.',
      'Analyze real cells with EMF (ε) and internal resistance (r) using ε = I(R + r) and V = ε − Ir, plus potential dividers with LDRs/thermistors.',
    ],
    keyDefinitions: [
      { term: 'Electromotive Force (ε)', definition: 'Total chemical-to-electrical energy supplied per unit charge by a cell (measured across terminals when I = 0).' },
      { term: 'Terminal Potential Difference (V)', definition: 'Voltage available to the external circuit: V = ε − Ir (drops below ε due to "lost volts" Ir inside the cell).' },
    ],
    formulasOrFrameworks: [
      { label: 'Circuits & Internal Resistance', expression: 'V = ε − Ir  |  R_series = R₁ + R₂  |  1/R_parallel = 1/R₁ + 1/R₂  |  V_out = V_in × R₂ / (R₁ + R₂)', note: 'On a V vs. I graph for a cell: y-intercept = EMF (ε), and gradient = −r (negative internal resistance).' },
    ],
    comparisonTable: {
      title: 'Series vs. Parallel Circuit Rules',
      headers: ['Quantity', 'Series Circuit', 'Parallel Circuit'],
      rows: [
        ['Current (I)', 'Identical through every component', 'Splits across branches (Kirchhoff 1st Law)'],
        ['Potential Difference (V)', 'Splits across components (V = V₁ + V₂)', 'Identical across every parallel branch'],
        ['Equivalent Resistance', 'Always LARGER than biggest resistor', 'Always SMALLER than smallest branch resistor'],
      ],
    },
    commonMistakes: [
      { mistake: 'Forgetting to invert 1/R_total at the end of a parallel resistance calculation.', correction: 'If 1/R = 1/6 + 1/3 = 3/6, remember to flip it: R = 6/3 = 2 Ω!' },
      { mistake: 'Confusing conventional current (+ to −) with electron drift (− to +).', correction: 'Circuit diagrams use conventional current; actual free electrons drift slowly opposite to conventional current.' },
    ],
    extraQuestions: [
      {
        question: 'A cell of EMF 12.0 V and internal resistance 1.0 Ω is connected to a 5.0 Ω external resistor. What is the terminal potential difference across the resistor?',
        options: ['10.0 V', '12.0 V', '2.0 V'],
        correctIndex: 0,
        explanation: 'I = ε / (R + r) = 12 / (5 + 1) = 2.0 A. Terminal V = IR = 2.0 × 5.0 = 10.0 V (or 12 − 2×1 = 10 V).',
      },
      {
        question: 'In a potential divider with a fixed resistor on top and an NTC thermistor on the bottom, what happens to V_out across the thermistor as temperature rises?',
        options: [
          'V_out decreases, because an NTC thermistor\'s resistance drops as temperature increases.',
          'V_out increases.',
          'V_out stays unchanged.',
        ],
        correctIndex: 0,
        explanation: 'Lower thermistor resistance takes a smaller fraction of the supply voltage V_in.',
      },
    ],
  },

  'phys-3-0': {
    learningObjectives: [
      'State the defining condition of Simple Harmonic Motion (a = −ω²x) and identify the restoring force direction.',
      'Calculate period of a mass–spring (T = 2π√(m/k)) and simple pendulum (T = 2π√(L/g)) and interpret x–t, v–t, and a–t phase shifts.',
      'Analyze continuous kinetic–potential energy exchange (Ek, Ep, E_total) across an oscillation cycle (HL).',
    ],
    keyDefinitions: [
      { term: 'Simple Harmonic Motion (SHM)', definition: 'Periodic oscillation where acceleration is directly proportional to displacement from equilibrium and always directed TOWARD equilibrium (a = −ω²x).' },
      { term: 'Phase Difference (Δφ)', definition: 'Velocity leads displacement by π/2 rad (90°); acceleration is in antiphase (π rad / 180°) with displacement.' },
    ],
    formulasOrFrameworks: [
      { label: 'Core SHM Equations', expression: 'a = −ω²x  |  ω = 2π/T = 2πf  |  v = ±ω√(x₀² − x²)  |  E_T = ½ m ω² x₀²', note: 'At equilibrium (x = 0): speed & Ek are MAX, a = 0. At extremes (x = ±x₀): speed = 0, |a| & Ep are MAX.' },
    ],
    comparisonTable: {
      title: 'SHM Position Snapshot',
      headers: ['Location', 'Displacement (x)', 'Velocity (v)', 'Acceleration (a)', 'Energy Split'],
      rows: [
        ['Equilibrium', '0', 'Maximum (±ωx₀)', '0', '100% Ek, 0% Ep'],
        ['Positive Amplitude', '+x₀', '0', 'Maximum (−ω²x₀)', '0% Ek, 100% Ep'],
        ['Half Amplitude (½x₀)', '½x₀', '0.866 v_max', '−½ a_max', '75% Ek, 25% Ep'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying a pendulum\'s period depends on the mass of the bob.', correction: 'T = 2π√(L/g) is completely independent of bob mass (and small amplitude)!' },
      { mistake: 'Thinking Ek and Ep are equal at x = 0.5 x₀.', correction: 'Since Ep ∝ x², Ep = ½ E_T occurs at x = x₀ / √2 ≈ 0.707 x₀ (at 0.5 x₀, Ep is only 25%!).' },
    ],
    extraQuestions: [
      {
        question: 'If the length L of a simple pendulum is quadrupled (×4), how does its oscillation period T change?',
        options: ['It doubles (×2).', 'It quadruples (×4).', 'It halves (×0.5).'],
        correctIndex: 0,
        explanation: 'Since T = 2π√(L/g), T ∝ √L, so √4 = 2× period.',
      },
      {
        question: 'On a graph of acceleration (a) vs. displacement (x) for SHM, what does the graph look like?',
        options: [
          'A straight line through the origin with a NEGATIVE gradient equal to −ω².',
          'A parabola opening upward.',
          'A straight line with positive gradient +ω².',
        ],
        correctIndex: 0,
        explanation: 'a = −ω²x is linear through the origin with negative slope −ω².',
      },
    ],
  },

  'phys-3-1': {
    learningObjectives: [
      'Apply the wave equation (v = fλ) and distinguish transverse vs. longitudinal waves and electromagnetic spectrum regions.',
      'Use Snell\'s Law (n₁ sin θ₁ = n₂ sin θ₂) and critical angle (sin θ_c = n₂/n₁) to explain total internal reflection.',
      'Solve Young\'s double-slit fringe spacing (s = λD/d) and diffraction grating maxima (nλ = d sin θ) problems.',
    ],
    keyDefinitions: [
      { term: 'Path Difference', definition: 'Difference in distance traveled from two coherent sources: constructive interference occurs at nλ; destructive at (n + ½)λ.' },
      { term: 'Total Internal Reflection (TIR)', definition: 'Complete reflection inside a denser optical medium when light strikes a less-dense boundary at angle θ > θ_c.' },
    ],
    formulasOrFrameworks: [
      { label: 'Wave Optics & Interference Equations', expression: 'n₁ sin θ₁ = n₂ sin θ₂  |  s = λ D / d  |  n λ = d sin θ  (d = 1 / lines per meter)', note: 'Remember: wave FREQUENCY f NEVER changes when entering a new medium — only speed v and wavelength λ change!' },
    ],
    comparisonTable: {
      title: 'Double-Slit vs. Diffraction Grating',
      headers: ['Feature', 'Double Slit (2 slits)', 'Diffraction Grating (N slits)'],
      rows: [
        ['Formula', 's = λ D / d (small-angle approx)', 'n λ = d sin θ (exact at all angles)'],
        ['Fringe Appearance', 'Equally spaced, moderately broad bands', 'Very sharp, narrow, bright widely spaced maxima'],
        ['Use in IB Physics', 'Demonstrates wave interference', 'Precision atomic emission spectroscopy'],
      ],
    },
    commonMistakes: [
      { mistake: 'Measuring angles of incidence/refraction from the boundary surface instead of the NORMAL.', correction: 'All angles in Snell\'s Law (θ₁, θ₂) are strictly measured from the perpendicular NORMAL line.' },
      { mistake: 'Plugging "lines per mm" directly into d in nλ = d sin θ.', correction: 'If a grating has 500 lines mm⁻¹, slit spacing d = 10⁻³ m / 500 = 2.0 × 10⁻⁶ m.' },
    ],
    extraQuestions: [
      {
        question: 'When monochromatic light passes from air (n = 1.00) into glass (n = 1.50), what happens to its frequency and wavelength?',
        options: [
          'Frequency stays constant; wavelength and speed decrease by a factor of 1.50.',
          'Both frequency and wavelength decrease.',
          'Wavelength stays constant while frequency drops.',
        ],
        correctIndex: 0,
        explanation: 'Frequency is fixed by the source; slowing down in glass (v = c/n) shortens λ = v/f proportionally.',
      },
      {
        question: 'In a Young\'s double-slit experiment, how does the fringe spacing s change if slit separation d is halved?',
        options: ['Fringe spacing doubles.', 'Fringe spacing halves.', 'Fringe spacing stays unchanged.'],
        correctIndex: 0,
        explanation: 'Since s = λD / d, halving d doubles fringe spacing s.',
      },
    ],
  },

  'phys-3-2': {
    learningObjectives: [
      'Compare traveling waves and standing (stationary) waves by energy transfer, nodes/antinodes, and phase relationships.',
      'Calculate harmonic wavelengths and frequencies for strings, open–open pipes, and closed–open pipes.',
      'Apply the Doppler effect equations for moving sources and moving observers in sound and astrophysical redshift (HL).',
    ],
    keyDefinitions: [
      { term: 'Node vs. Antinode', definition: 'Nodes are stationary points of permanent zero amplitude (destructive superposition); antinodes oscillate with maximum amplitude. Adjacent nodes are separated by λ/2.' },
      { term: 'Doppler Effect', definition: 'Apparent shift in observed frequency caused by relative motion between wave source and observer (higher f on approach; lower f on recession).' },
    ],
    formulasOrFrameworks: [
      { label: 'Harmonics of Strings & Pipes', expression: 'String / Open–Open Pipe: L = n(λ/2), f_n = n(v/2L) (all n)  |  Closed–Open Pipe: L = n(λ/4), f_n = n(v/4L) (ODD n only!)', note: 'A closed pipe end is ALWAYS a displacement node; an open pipe end is ALWAYS an antinode.' },
      { label: 'Doppler Shift (Sound & Light, HL)', expression: 'Moving source: f′ = f [v / (v ∓ u_s)]  |  Relativistic/EM approx (v << c): Δλ/λ ≈ Δf/f ≈ v/c', note: 'Use minus in denominator when source approaches (raising f′), plus when receding.' },
    ],
    comparisonTable: {
      title: 'Standing Wave Boundary Conditions',
      headers: ['System', 'Ends', 'Fundamental Wavelength (λ₁)', 'Allowed Harmonics'],
      rows: [
        ['Stretched String', 'Node – Node', 'λ₁ = 2L', '1st, 2nd, 3rd, 4th... (all integers)'],
        ['Open–Open Pipe', 'Antinode – Antinode', 'λ₁ = 2L', '1st, 2nd, 3rd, 4th... (all integers)'],
        ['Closed–Open Pipe', 'Node – Antinode', 'λ₁ = 4L', '1st, 3rd, 5th... (ODD harmonics only)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying the distance between two adjacent nodes is one full wavelength λ.', correction: 'Node-to-node distance is ALWAYS HALF a wavelength (λ/2).' },
      { mistake: 'Including even harmonics (2f₁, 4f₁) for a pipe closed at one end.', correction: 'Because one end is a node and the other an antinode, only odd multiples (f₁, 3f₁, 5f₁) satisfy boundary conditions.' },
    ],
    extraQuestions: [
      {
        question: 'A 0.85 m organ pipe is closed at one end and open at the other (speed of sound = 340 m s⁻¹). What is its fundamental frequency?',
        options: ['100 Hz', '200 Hz', '400 Hz'],
        correctIndex: 0,
        explanation: 'For a closed–open pipe, λ₁ = 4L = 3.40 m → f₁ = v / λ₁ = 340 / 3.40 = 100 Hz.',
      },
      {
        question: 'An ambulance siren (f = 600 Hz) approaches a stationary listener at 34 m s⁻¹ (v_sound = 340 m s⁻¹). What frequency does the listener hear? (HL)',
        options: ['667 Hz', '545 Hz', '600 Hz'],
        correctIndex: 0,
        explanation: 'Approaching source compresses wavelengths: f′ = 600 × [340 / (340 − 34)] = 600 × (340/306) = 667 Hz.',
      },
    ],
  },

  'phys-4-0': {
    learningObjectives: [
      'Apply Newton\'s Law of Gravitation, Coulomb\'s Law, field strength, potential, and escape/orbital velocities.',
      'Calculate magnetic force on currents (F = BIL sin θ) and moving charges (F = qvB sin θ) moving in circular paths.',
      'Apply Faraday\'s Law (ε = −N ΔΦ/Δt) and Lenz\'s Law to electromagnetic induction and AC generators (HL).',
    ],
    keyDefinitions: [
      { term: 'Gravitational Potential (V_g, HL)', definition: 'Work done per unit mass in bringing a small test mass from infinity to a point: V_g = −GM/r (always negative because gravity is attractive).' },
      { term: 'Lenz\'s Law (HL)', definition: 'The direction of an induced EMF/current ALWAYS opposes the change in magnetic flux that produced it (conservation of energy).' },
    ],
    formulasOrFrameworks: [
      { label: 'Orbital & Escape Velocities (HL)', expression: 'v_orbit = √(GM / r)  |  v_escape = √(2GM / r) = √2 · v_orbit', note: 'Equating GMm/r² = mv²/r gives orbital speed immediately — independent of satellite mass m!' },
      { label: 'Magnetic & Induction Laws', expression: 'F = qvB sin θ = mv²/r  |  Φ = BA cos θ  |  ε = −N ΔΦ / Δt', note: 'Magnetic force acts perpendicular to velocity, so it does ZERO work and changes direction, never speed!' },
    ],
    comparisonTable: {
      title: 'Gravitational vs. Electric Fields',
      headers: ['Property', 'Gravitational Field', 'Electric Field'],
      rows: [
        ['Force Law', 'F = G M m / r² (always attractive)', 'F = k q₁ q₂ / r² (attractive or repulsive)'],
        ['Field Strength', 'g = F/m = GM/r² (N kg⁻¹)', 'E = F/q = kQ/r² (N C⁻¹ or V m⁻¹)'],
        ['Potential (HL)', 'V_g = −GM/r (always ≤ 0)', 'V_e = kQ/r (+ for +Q, − for −Q)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying a uniform magnetic field speeds up a charged particle moving perpendicular to B.', correction: 'Magnetic force is strictly centripetal (⊥ to v), doing zero work — speed and kinetic energy stay constant.' },
      { mistake: 'Forgetting to measure θ in Φ = BA cos θ between the field B and the NORMAL to the coil area.', correction: 'Flux is MAXIMUM when B is perpendicular to the coil plane (θ = 0° to the normal).' },
    ],
    extraQuestions: [
      {
        question: 'If a satellite is moved to a circular orbit at 4 times its original orbital radius, how does its orbital speed change?',
        options: ['It halves (×0.5).', 'It quarters (×0.25).', 'It doubles (×2).'],
        correctIndex: 0,
        explanation: 'Since v = √(GM/r), v ∝ 1/√r, so quadrupling r divides speed by √4 = 2.',
      },
      {
        question: 'Why does a magnet fall slowly through a hollow copper tube even though copper is non-magnetic? (HL)',
        options: [
          'The changing magnetic flux induces eddy currents in the copper whose magnetic field opposes the magnet\'s motion (Lenz\'s Law).',
          'Copper attracts the magnet electrostatically.',
          'Air resistance disappears inside copper.',
        ],
        correctIndex: 0,
        explanation: 'By Faraday\'s and Lenz\'s laws, induced eddy currents generate an upward braking magnetic force.',
      },
    ],
  },

  'phys-4-1': {
    learningObjectives: [
      'Explain the photoelectric effect using Einstein\'s photon model (hf = Φ + Ek_max) and why classical wave theory fails.',
      'Calculate de Broglie matter wavelengths (λ = h / p) and interpret electron diffraction as wave–particle duality.',
      'Apply Compton scattering wavelength shift (Δλ = (h/m_e c)(1 − cos θ)) to prove photons carry momentum (HL).',
    ],
    keyDefinitions: [
      { term: 'Work Function (Φ)', definition: 'Minimum photon energy needed to liberate a surface electron from a metal (Φ = h f₀, where f₀ is threshold frequency).' },
      { term: 'Stopping Potential (V_s)', definition: 'Reverse voltage that halts the most energetic photoelectrons: e V_s = Ek_max.' },
    ],
    formulasOrFrameworks: [
      { label: 'Photoelectric & de Broglie Equations', expression: 'Ek_max = hf − Φ = e V_s  |  λ = h / p = h / (mv)', note: 'On an Ek_max vs. f graph: gradient = Planck\'s constant h (same for ALL metals!), x-intercept = f₀, y-intercept = −Φ.' },
    ],
    comparisonTable: {
      title: 'Effect of Intensity vs. Frequency in Photoelectric Emission',
      headers: ['Change Made (above f₀)', 'Effect on Ek_max of Each Electron', 'Effect on Photoelectric Current'],
      rows: [
        ['Increase Light Intensity (more photons/s)', 'NO CHANGE', 'Increases proportionally'],
        ['Increase Light Frequency (higher hf)', 'Increases linearly (hf − Φ)', 'Unchanged (if photon rate fixed)'],
        ['Frequency below threshold (f < f₀)', 'No electrons emitted regardless of intensity', 'Zero current'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying higher intensity light ejects faster electrons.', correction: 'Intensity controls the NUMBER of photons per second (current); FREQUENCY controls individual photon energy and Ek_max.' },
      { mistake: 'Forgetting to convert electron-volts (eV) to Joules (× 1.60 × 10⁻¹⁹) when using h = 6.63 × 10⁻³⁴ J s.', correction: 'Always work consistently in Joules when applying E = hf or Ek = ½mv².' },
    ],
    extraQuestions: [
      {
        question: 'Photons of energy 5.0 eV strike a metal surface with work function Φ = 2.2 eV. What is the stopping potential V_s?',
        options: ['2.8 V', '7.2 V', '2.2 V'],
        correctIndex: 0,
        explanation: 'Ek_max = hf − Φ = 5.0 − 2.2 = 2.8 eV → stopping potential V_s = 2.8 V.',
      },
      {
        question: 'In electron diffraction through graphite, increasing the accelerating voltage V makes the diffraction rings shrink. Why?',
        options: [
          'Higher voltage increases electron momentum p, shortening de Broglie wavelength λ = h/p and reducing diffraction angle.',
          'Higher voltage increases electron wavelength.',
          'Electrons stop behaving as waves at high voltage.',
        ],
        correctIndex: 0,
        explanation: 'Faster electrons have larger momentum p and shorter λ = h/p, giving narrower diffraction angles.',
      },
    ],
  },

  'phys-4-2': {
    learningObjectives: [
      'Calculate mass defect, binding energy (E = Δm c²), and binding energy per nucleon to explain why both fusion (light) and fission (heavy) release energy.',
      'Apply the exponential radioactive decay law (N = N₀ e^(−λt)) and half-life relation (T_½ = ln 2 / λ) (HL).',
      'Classify stars on the Hertzsprung–Russell (HR) diagram and trace stellar evolution (white dwarfs, neutron stars, black holes).',
    ],
    keyDefinitions: [
      { term: 'Binding Energy per Nucleon', definition: 'Total energy needed to disassemble a nucleus into free nucleons divided by A; peaks at Iron-56 (~8.8 MeV/nucleon).' },
      { term: 'Chandrasekhar Limit (1.4 M_☉)', definition: 'Maximum core mass electron degeneracy pressure can support; cores above 1.4 M_☉ collapse past white dwarfs into neutron stars or black holes.' },
    ],
    formulasOrFrameworks: [
      { label: 'Nuclear Energy & Radioactive Decay', expression: 'ΔE = Δm c²  (1 u = 931.5 MeV)  |  N = N₀ e^(−λt)  |  λ = ln 2 / T_½  |  A = λN', note: 'Energy is released whenever products have HIGHER binding energy per nucleon (greater stability) than reactants.' },
    ],
    comparisonTable: {
      title: 'Nuclear Fission vs. Fusion & HR Diagram Regions',
      headers: ['Process / Star Class', 'Key Mechanism / HR Position', 'Outcome'],
      rows: [
        ['Nuclear Fusion', 'Light nuclei (e.g., ²H + ³H → ⁴He + n) combine', 'Huge Δ(BE/A) jump → powers Main Sequence stars'],
        ['Nuclear Fission', 'Heavy nucleus (²³⁵U + n) splits into lighter fragments', 'Products sit closer to ⁵⁶Fe peak → ~200 MeV/fission'],
        ['Main Sequence / Red Giants / White Dwarfs', 'Diagonal band / Upper-right (cool, huge) / Lower-left (hot, tiny)', 'Low-mass stars → Red Giant → White Dwarf; High-mass → Supernova'],
      ],
    },
    commonMistakes: [
      { mistake: 'Thinking nuclear fission releases energy because products have *less* binding energy.', correction: 'Products are MORE tightly bound (HIGHER binding energy per nucleon and slightly LOWER total mass); the missing mass Δm is released as kinetic energy.' },
      { mistake: 'Reading temperature on the HR diagram as increasing to the right.', correction: 'HR diagrams plot surface temperature INCREASING TO THE LEFT (hot blue O-stars on left, cool red M-stars on right!).' },
    ],
    extraQuestions: [
      {
        question: 'A radioactive isotope has a half-life of 6.0 hours. What fraction of an initial sample remains undecayed after 18.0 hours?',
        options: ['1/3', '1/8', '1/6'],
        correctIndex: 1,
        explanation: '18.0 / 6.0 = 3 half-lives → remaining fraction = (½)³ = 1/8.',
      },
      {
        question: 'Where on a Hertzsprung–Russell diagram are Red Supergiants located?',
        options: [
          'Top right (high luminosity, low surface temperature, enormous radius)',
          'Bottom left (low luminosity, high surface temperature)',
          'Bottom right (low luminosity, low surface temperature)',
        ],
        correctIndex: 0,
        explanation: 'Cool red surface (right) combined with enormous surface area gives very high luminosity (top).',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MATHEMATICS: ANALYSIS & APPROACHES (AA) — 15 Subtopics
  // ═══════════════════════════════════════════════════════════════════════════
  'math-1-0': {
    learningObjectives: [
      'Derive and apply nth-term and sum formulas for Arithmetic (AP) and Geometric (GP) sequences, including sum to infinity (|r| < 1).',
      'Evaluate sigma notation sums and model compound interest and inflation problems accurately.',
    ],
    keyDefinitions: [
      { term: 'Arithmetic vs. Geometric Sequence', definition: 'AP has constant common difference d (u_n − u_{n-1}); GP has constant common ratio r (u_n / u_{n-1}).' },
      { term: 'Convergent Geometric Series', definition: 'A GP whose infinite sum converges to a finite value S_∞ = u₁ / (1 − r) strictly when |r| < 1.' },
    ],
    formulasOrFrameworks: [
      { label: 'IB Formula Booklet: Series & Finance', expression: 'AP: u_n = u₁ + (n−1)d, S_n = (n/2)[2u₁ + (n−1)d]  |  GP: u_n = u₁rⁿ⁻¹, S_∞ = u₁/(1−r)  |  FV = PV(1 + r/(100k))^(kn)', note: 'Always verify |r| < 1 before claiming S_∞ exists!' },
    ],
    comparisonTable: {
      title: 'AP vs. GP Identification & Formulas',
      headers: ['Property', 'Arithmetic (AP)', 'Geometric (GP)'],
      rows: [
        ['Rule', 'Add constant d each step', 'Multiply by constant r each step'],
        ['nth Term', 'u_n = u₁ + (n − 1)d', 'u_n = u₁ r^(n − 1)'],
        ['Sum of n Terms', 'S_n = (n/2)(u₁ + u_n)', 'S_n = u₁(rⁿ − 1)/(r − 1)'],
        ['Infinite Sum', 'Diverges (unless u₁ = d = 0)', 'S_∞ = u₁ / (1 − r) iff |r| < 1'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using S_∞ = u₁ / (1 − r) when |r| ≥ 1.', correction: 'An infinite geometric sum ONLY converges when −1 < r < 1.' },
      { mistake: 'Miscounting terms in Σ from k = 3 to k = 10 as 10 − 3 = 7 terms.', correction: 'Number of terms from a to b inclusive is (b − a + 1), so 10 − 3 + 1 = 8 terms.' },
    ],
    extraQuestions: [
      {
        question: 'A geometric series has first term u₁ = 12 and sum to infinity S_∞ = 18. What is the common ratio r?',
        options: ['1/3', '2/3', '−1/3'],
        correctIndex: 0,
        explanation: '18 = 12 / (1 − r) → 1 − r = 12/18 = 2/3 → r = 1/3 (valid since |1/3| < 1).',
      },
      {
        question: 'In an arithmetic sequence, u₃ = 11 and u₇ = 23. What is the first term u₁?',
        options: ['5', '3', '8'],
        correctIndex: 0,
        explanation: '4d = 23 − 11 = 12 → d = 3. Then u₁ = u₃ − 2d = 11 − 6 = 5.',
      },
    ],
  },

  'math-1-1': {
    learningObjectives: [
      'Apply laws of logarithms, change-of-base formula, and solve exponential/logarithmic equations checking domain restrictions.',
      'Expand (a + b)ⁿ using the Binomial Theorem (including negative/fractional n for |x| < 1 at HL).',
      'Construct rigorous Proofs by Mathematical Induction (Base case, Inductive hypothesis, Inductive step, Conclusion, HL).',
    ],
    keyDefinitions: [
      { term: 'Logarithm', definition: 'Inverse of exponentiation: log_a(x) = y ⟺ aʸ = x, defined strictly for x > 0 and base a > 0, a ≠ 1.' },
      { term: 'Mathematical Induction (HL)', definition: 'Deductive proof method showing P(n₀) holds and P(k) ⇒ P(k + 1), proving P(n) for all integers n ≥ n₀.' },
    ],
    formulasOrFrameworks: [
      { label: 'Logarithm & Binomial Laws', expression: 'log(ab) = log a + log b  |  log(a/b) = log a − log b  |  log(aᵏ) = k log a  |  T_{r+1} = C(n,r) aⁿ⁻ʳ bʳ', note: 'Always check final roots of log equations against x > 0 to reject extraneous solutions!' },
    ],
    comparisonTable: {
      title: '4-Step Proof by Mathematical Induction (HL)',
      headers: ['Step', 'Exact IB Markscheme Requirement'],
      rows: [
        ['1. Base Case', 'Verify P(n₀) explicitly by computing LHS and RHS separately'],
        ['2. Assumption', 'State "Assume P(k) is true for some k ∈ ℤ⁺" (never "for all k"!)'],
        ['3. Inductive Step', 'Prove P(k+1) clearly substituting the inductive hypothesis P(k)'],
        ['4. Conclusion', 'Write full closing statement: since P(n₀) holds and P(k) ⇒ P(k+1), P(n) holds ∀ n ≥ n₀'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing log(a + b) = log a + log b.', correction: 'Addition inside a logarithm CANNOT be split; log a + log b = log(a × b).' },
      { mistake: 'Saying "Assume true for ALL k" in an induction proof (loses the reasoning mark).', correction: 'Always write "Assume true for n = k (for some positive integer k)".' },
    ],
    extraQuestions: [
      {
        question: 'What is the coefficient of x² in the expansion of (2 − x)⁵?',
        options: ['80', '−80', '40'],
        correctIndex: 0,
        explanation: 'Term with x² is C(5,2)(2)³(−x)² = 10 × 8 × (+x²) = +80x².',
      },
      {
        question: 'Solve log₂(x) + log₂(x − 2) = 3.',
        options: ['x = 4 only', 'x = 4 and x = −2', 'x = 5 only'],
        correctIndex: 0,
        explanation: 'x(x − 2) = 2³ = 8 → x² − 2x − 8 = 0 → (x − 4)(x + 2) = 0. Since x > 2 for domain, x = 4 only.',
      },
    ],
  },

  'math-1-2': {
    learningObjectives: [
      'Convert complex numbers between Cartesian (a + bi), polar/modulus-argument r cis θ, and Euler (r e^(iθ)) forms (HL).',
      'Apply De Moivre\'s Theorem to compute powers, trigonometric multiple-angle identities, and all n distinct nth roots of complex numbers (HL).',
      'Use the Conjugate Root Theorem for real polynomials (HL).',
    ],
    keyDefinitions: [
      { term: 'Modulus & Argument (HL)', definition: 'For z = a + bi: modulus r = √(a² + b²) and principal argument θ ∈ (−π, π] matching the exact Argand quadrant.' },
      { term: 'Conjugate Root Theorem (HL)', definition: 'If a polynomial with REAL coefficients has root a + bi, then its conjugate a − bi is guaranteed to be a root too.' },
    ],
    formulasOrFrameworks: [
      { label: 'Euler & De Moivre\'s Theorem (HL)', expression: 'z = r e^(iθ) = r(cos θ + i sin θ)  |  zⁿ = rⁿ e^(inθ)  |  w_k = r^(1/n) e^(i(θ + 2πk)/n), k = 0..n−1', note: 'The n roots of z = w always lie equally spaced by 2π/n around a circle of radius r^(1/n) on the Argand diagram.' },
    ],
    comparisonTable: {
      title: 'Complex Arithmetic Across Forms (HL)',
      headers: ['Operation', 'Best Form to Use', 'Rule'],
      rows: [
        ['Addition / Subtraction', 'Cartesian (a + bi)', 'Add real parts and imaginary parts separately'],
        ['Multiplication / Division', 'Polar / Euler (r e^(iθ))', 'Multiply/divide moduli; add/subtract arguments'],
        ['Powers & nth Roots', 'Euler + De Moivre', 'Raise r to power n; multiply θ by n (add 2πk for roots)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using arctan(b/a) blindly for Quadrant II or III complex numbers.', correction: 'Always sketch the Argand quadrant first: for −1 + i (QII), arg = 3π/4 (NOT −π/4!).' },
      { mistake: 'Finding only 1 root instead of all n roots when solving zⁿ = w.', correction: 'Always include +2πk for k = 0, 1, ..., n − 1 before dividing the angle by n.' },
    ],
    extraQuestions: [
      {
        question: 'What is the modulus and principal argument of z = −1 + √3 i? (HL)',
        options: ['r = 2, θ = 2π/3', 'r = 2, θ = −π/3', 'r = 4, θ = 2π/3'],
        correctIndex: 0,
        explanation: 'r = √(1 + 3) = 2; located in Quadrant II where tan⁻¹(√3) = π/3 from negative real axis → θ = π − π/3 = 2π/3.',
      },
      {
        question: 'A cubic polynomial with real coefficients has roots x = 2 and x = 1 − 3i. What is its third root? (HL)',
        options: ['1 + 3i', '−1 + 3i', '−2'],
        correctIndex: 0,
        explanation: 'By the Conjugate Root Theorem, real polynomials pair non-real roots in complex conjugate pairs.',
      },
    ],
  },

  'math-2-0': {
    learningObjectives: [
      'Determine maximal domain and range, compute composite functions (f ∘ g), and restrict domains so non-injective functions possess an inverse f⁻¹.',
      'Apply sequences of geometric transformations (translations, stretches, reflections) accurately in the right order.',
    ],
    keyDefinitions: [
      { term: 'Inverse Function (f⁻¹)', definition: 'Exists if and only if f is one-to-one (passes horizontal line test); its graph reflects y = f(x) in the line y = x, swapping domain and range.' },
      { term: 'Composite Function (f ∘ g)(x)', definition: 'f(g(x)) — exists only where the range of the inner function g lies within the domain of the outer function f.' },
    ],
    formulasOrFrameworks: [
      { label: 'Transformation Rules', expression: 'y = a f(b(x − c)) + d  →  Horiz: stretch 1/b, shift +c  |  Vert: stretch a, shift +d', note: 'Inside f(...), operations act HORIZONTALLY and OPPOSITELY to intuition (e.g., f(2x) compresses horizontally by ½).' },
    ],
    comparisonTable: {
      title: 'Graph Transformations Quick Reference',
      headers: ['Notation', 'Geometric Transformation', 'Point Mapping (x, y) →'],
      rows: [
        ['f(x) + d / f(x − c)', 'Vertical shift +d / Horizontal shift +c', '(x, y + d) / (x + c, y)'],
        ['a f(x) / f(bx)', 'Vertical stretch ×a / Horizontal stretch ×(1/b)', '(x, ay) / (x/b, y)'],
        ['−f(x) / f(−x)', 'Reflect in x-axis / Reflect in y-axis', '(x, −y) / (−x, y)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Interpreting f(2x − 6) as shifting right by 6 then compressing by ½.', correction: 'Factor first: f(2(x − 3)) is horizontal compression by ½ and shift right by 3 (or shift right 6 BEFORE compressing by ½ → 6/2 = 3).' },
      { mistake: 'Stating f(x) = x² has an inverse over all real numbers ℝ.', correction: 'Restrict domain to x ≥ 0 (or x ≤ 0) so f becomes one-to-one before writing f⁻¹(x) = √x.' },
    ],
    extraQuestions: [
      {
        question: 'If f(x) = 3x − 1 and g(x) = x² + 2, what is (f ∘ g)(2)?',
        options: ['17', '27', '15'],
        correctIndex: 0,
        explanation: 'First compute g(2) = 2² + 2 = 6; then f(6) = 3(6) − 1 = 17.',
      },
      {
        question: 'If the point (4, −3) lies on y = f(x), where does it map on y = 2f(x − 1) + 5?',
        options: ['(5, −1)', '(3, −1)', '(5, 11)'],
        correctIndex: 0,
        explanation: 'x shifts +1 → 4 + 1 = 5; y stretches ×2 then shifts +5 → 2(−3) + 5 = −1.',
      },
    ],
  },

  'math-2-1': {
    learningObjectives: [
      'Analyze quadratics via vertex form, axis of symmetry (−b/2a), and the discriminant Δ = b² − 4ac.',
      'Find vertical, horizontal, and oblique asymptotes of rational functions.',
      'Apply Factor Theorem, Remainder Theorem, and Vieta\'s sum/product of polynomial roots (HL).',
    ],
    keyDefinitions: [
      { term: 'Discriminant (Δ = b² − 4ac)', definition: 'Δ > 0 gives 2 distinct real roots; Δ = 0 gives 1 repeated root (tangent to x-axis); Δ < 0 gives no real roots (2 complex conjugates).' },
      { term: 'Factor & Remainder Theorems (HL)', definition: 'Dividing P(x) by (x − c) leaves remainder P(c); (x − c) is a factor iff P(c) = 0.' },
    ],
    formulasOrFrameworks: [
      { label: 'Rational Function Asymptotes & Vieta (HL)', expression: 'y = (ax + b)/(cx + d): VA at x = −d/c, HA at y = a/c  |  Sum of roots = −a_{n-1}/a_n, Product = (−1)ⁿ a₀/a_n', note: 'When numerator degree exceeds denominator degree by 1, perform polynomial division to get the oblique asymptote.' },
    ],
    comparisonTable: {
      title: 'Discriminant Sign & Quadratic Geometry',
      headers: ['Discriminant Δ', 'Real Roots', 'Graph Relation to x-axis'],
      rows: [
        ['Δ > 0', '2 distinct real roots', 'Crosses x-axis twice'],
        ['Δ = 0', '1 repeated real root', 'Vertex touches x-axis tangentially'],
        ['Δ < 0', '0 real roots (positive definite if a > 0)', 'Lies entirely above (a > 0) or below (a < 0) x-axis'],
      ],
    },
    commonMistakes: [
      { mistake: 'Solving a quadratic inequality x² − 5x + 6 < 0 by taking x < 2 and x < 3.', correction: 'Always sketch the parabola: (x − 2)(x − 3) < 0 holds strictly BETWEEN roots → 2 < x < 3.' },
      { mistake: 'Forgetting the alternating (−1)ⁿ sign in Vieta\'s product of roots.', correction: 'For cubic ax³ + bx² + cx + d = 0: sum = −b/a, pairwise sum = +c/a, product = −d/a.' },
    ],
    extraQuestions: [
      {
        question: 'For which values of k does kx² + 4x + 2 = 0 have NO real roots?',
        options: ['k > 2', 'k < 2', 'k = 2'],
        correctIndex: 0,
        explanation: 'Δ = 4² − 4(k)(2) = 16 − 8k < 0 → 8k > 16 → k > 2.',
      },
      {
        question: 'What are the vertical and horizontal asymptotes of f(x) = (4x − 1) / (2x + 6)?',
        options: ['VA: x = −3, HA: y = 2', 'VA: x = 3, HA: y = 4', 'VA: x = −6, HA: y = 2'],
        correctIndex: 0,
        explanation: 'Denominator 2x + 6 = 0 gives VA x = −3; leading ratio 4/2 gives HA y = 2.',
      },
    ],
  },

  'math-2-2': {
    learningObjectives: [
      'Sketch |f(x)|, f(|x|), and 1/f(x) accurately from a parent graph f(x) (HL).',
      'Solve modulus equations and inequalities algebraically (squaring or piecewise cases) and graphically (HL).',
      'Test functions formally for even symmetry (f(−x) = f(x)) and odd symmetry (f(−x) = −f(x)) (HL).',
    ],
    keyDefinitions: [
      { term: 'Even vs. Odd Function (HL)', definition: 'Even functions satisfy f(−x) = f(x) (symmetric about y-axis, e.g., cos x, x²); odd functions satisfy f(−x) = −f(x) (180° rotational symmetry about origin, e.g., sin x, x³).' },
      { term: 'Reciprocal Graph y = 1/f(x) (HL)', definition: 'Maps every output y to 1/y: x-intercepts become vertical asymptotes, invariant points remain at y = ±1, and positive local maxima become local minima.' },
    ],
    formulasOrFrameworks: [
      { label: 'Modulus & Reciprocal Graph Rules (HL)', expression: '|f(x)|: reflect negative y upward  |  f(|x|): discard x < 0, mirror x ≥ 0 across y-axis  |  1/f(x): zeros ↔ VAs, ±1 invariant', note: 'Never multiply both sides of an inequality by a variable expression that could be negative — multiply by its SQUARE or use critical points!' },
    ],
    comparisonTable: {
      title: 'Graphing |f(x)| vs. f(|x|) vs. 1/f(x) (HL)',
      headers: ['Transformation', 'Effect on Graph', 'Key Feature to Check'],
      rows: [
        ['y = |f(x)|', 'Reflects portions below x-axis upward', 'Sharp cusps at original x-intercepts'],
        ['y = f(|x|)', 'Deletes left half (x < 0); mirrors right half to left', 'Always an EVEN function'],
        ['y = 1 / f(x)', 'Inverts y-values; x-intercepts become VAs', 'Local max of f ↔ local min of 1/f; y = ±1 stay fixed'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing |f(x)| with f(|x|).', correction: '|f(x)| makes outputs ≥ 0; f(|x|) makes the graph symmetric about the y-axis.' },
      { mistake: 'Not checking extraneous roots after squaring |2x − 1| = x + 4.', correction: 'Always verify that the right-hand side (x + 4) ≥ 0 before accepting solutions.' },
    ],
    extraQuestions: [
      {
        question: 'If y = f(x) has a local maximum at (2, 4) and an x-intercept at (−1, 0), what are the corresponding features of y = 1 / f(x)? (HL)',
        options: [
          'A local minimum at (2, ¼) and a vertical asymptote at x = −1',
          'A local maximum at (2, ¼) and an x-intercept at x = −1',
          'A local minimum at (½, 4) and a horizontal asymptote at y = −1',
        ],
        correctIndex: 0,
        explanation: 'Reciprocating turns maxima (where f > 0) into minima at (x, 1/y) and turns zeros into vertical asymptotes.',
      },
      {
        question: 'Is f(x) = x³ cos(x) even, odd, or neither? (HL)',
        options: ['Odd, because f(−x) = (−x)³ cos(−x) = −x³ cos(x) = −f(x)', 'Even', 'Neither'],
        correctIndex: 0,
        explanation: 'An odd function (x³) multiplied by an even function (cos x) always produces an ODD function.',
      },
    ],
  },

  'math-3-0': {
    learningObjectives: [
      'Apply Sine Rule (checking the ambiguous case!), Cosine Rule, and Triangle Area (½ab sin C) in 2D and 3D.',
      'Calculate radian arc length (l = rθ) and sector area (A = ½r²θ).',
      'Prove and solve trigonometric equations using Pythagorean and double-angle identities (sin 2θ, cos 2θ).',
    ],
    keyDefinitions: [
      { term: 'Radian', definition: 'Angle subtended at a circle center by an arc equal in length to the radius (π rad = 180°).' },
      { term: 'Ambiguous Case (SSA)', definition: 'When solving for an angle with the Sine Rule, sin θ = k yields both acute θ and obtuse (180° − θ) if angle sum stays below 180°.' },
    ],
    formulasOrFrameworks: [
      { label: 'Essential Trig & Radian Formulas', expression: 'l = rθ  |  A_sector = ½r²θ  |  sin²θ + cos²θ = 1  |  sin 2θ = 2 sin θ cos θ  |  cos 2θ = 2cos²θ − 1 = 1 − 2sin²θ', note: 'Always check whether your GDC is in RADIANS or DEGREES before computing!' },
    ],
    comparisonTable: {
      title: 'Choosing Sine Rule vs. Cosine Rule',
      headers: ['Known Information', 'Rule to Use', 'Key Caution'],
      rows: [
        ['AAS / ASA / SSA', 'Sine Rule: a/sin A = b/sin B', 'Check obtuse (180° − θ) in SSA case!'],
        ['SAS / SSS', 'Cosine Rule: c² = a² + b² − 2ab cos C', 'Cosine Rule gives obtuse angles unambiguously (cos < 0)'],
        ['Circular Sector (θ in rad)', 'l = rθ, A = ½r²θ, Segment = ½r²(θ − sin θ)', 'Convert degrees to radians first!'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using degrees inside l = rθ or A = ½r²θ.', correction: 'Arc length and sector area formulas ONLY work when θ is in RADIANS.' },
      { mistake: 'Dividing both sides of sin x cos x = sin x by sin x and losing roots where sin x = 0.', correction: 'Never divide by a variable trig expression; factor instead: sin x(cos x − 1) = 0!' },
    ],
    extraQuestions: [
      {
        question: 'A sector of radius 6 cm subtends an angle of 1.5 radians. What are its arc length and area?',
        options: ['Arc = 9 cm, Area = 27 cm²', 'Arc = 9 cm, Area = 54 cm²', 'Arc = 4 cm, Area = 27 cm²'],
        correctIndex: 0,
        explanation: 'l = rθ = 6 × 1.5 = 9 cm; A = ½r²θ = ½(36)(1.5) = 27 cm².',
      },
      {
        question: 'If sin θ = 3/5 and θ is obtuse (π/2 < θ < π), what is the exact value of cos 2θ?',
        options: ['7/25', '−7/25', '24/25'],
        correctIndex: 0,
        explanation: 'cos 2θ = 1 − 2sin²θ = 1 − 2(9/25) = 1 − 18/25 = 7/25 (independent of cos θ sign!).',
      },
    ],
  },

  'math-3-1': {
    learningObjectives: [
      'Compute 3D dot products (angles & orthogonality) and cross products (normal vectors & triangle/parallelogram areas, HL).',
      'Write vector, parametric, and Cartesian equations of 3D lines and planes (HL).',
      'Classify pairs of 3D lines as parallel, coincident, intersecting, or skew (HL).',
    ],
    keyDefinitions: [
      { term: 'Dot (Scalar) Product', definition: 'a · b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃; equals ZERO iff non-zero vectors are perpendicular.' },
      { term: 'Cross (Vector) Product (HL)', definition: 'a × b produces a vector perpendicular to BOTH a and b with magnitude |a||b| sin θ (area of parallelogram; ½|a × b| = triangle area).' },
    ],
    formulasOrFrameworks: [
      { label: '3D Lines & Planes (HL)', expression: 'Line: r = a + λd  |  Plane: r · n = a · n  (n₁x + n₂y + n₃z = D)  |  Line–Plane angle: sin φ = |d · n| / (|d||n|)', note: 'Notice SIN φ (not cos!) for the angle between a line and a plane, because n is perpendicular to the plane!' },
    ],
    comparisonTable: {
      title: 'Dot Product vs. Cross Product (HL)',
      headers: ['Operation', 'Output Type', 'Zero Condition', 'Geometric Meaning'],
      rows: [
        ['a · b', 'Scalar (number)', 'a ⊥ b (perpendicular)', 'Angle between vectors via cos θ'],
        ['a × b', 'Vector (⊥ to both)', 'a ∥ b (parallel)', '|a × b| = parallelogram area; gives plane normal n'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using cos θ instead of sin θ for the acute angle between a line and a plane.', correction: 'The dot product of direction d and normal n gives the angle to the NORMAL; the angle to the PLANE is 90° − θ, so use sin φ = |d · n|/(|d||n|).' },
      { mistake: 'Checking only x and y equations and concluding two 3D lines intersect.', correction: 'Always substitute your (λ, μ) solution into the THIRD (z) component — if inconsistent, the lines are SKEW.' },
    ],
    extraQuestions: [
      {
        question: 'What is the area of the triangle formed by vectors u = (2, 0, 0) and v = (0, 3, 4)? (HL)',
        options: ['5 units²', '10 units²', '12 units²'],
        correctIndex: 0,
        explanation: 'u × v = (0, −8, 6) → |u × v| = √(64 + 36) = 10. Triangle area = ½ × 10 = 5 units².',
      },
      {
        question: 'What is a normal vector to the plane 3x − 2y + 5z = 12? (HL)',
        options: ['(3, −2, 5)', '(3, 2, 5)', '(12, −2, 5)'],
        correctIndex: 0,
        explanation: 'In Cartesian plane form n₁x + n₂y + n₃z = D, coefficients (3, −2, 5) directly give the normal vector n.',
      },
    ],
  },

  'math-3-2': {
    learningObjectives: [
      'Find the shortest perpendicular distance from a point to a 3D line or plane using projections (HL).',
      'Compute the shortest distance between two skew lines using the common perpendicular d₁ × d₂ (HL).',
      'Find the line of intersection of two non-parallel planes and solve 3×3 plane systems geometrically (HL).',
    ],
    keyDefinitions: [
      { term: 'Skew Lines (HL)', definition: 'Non-parallel 3D lines that do not intersect; their unique shortest segment is perpendicular to BOTH direction vectors.' },
      { term: 'Line of Intersection of Two Planes (HL)', definition: 'Any two non-parallel planes in ℝ³ intersect along an infinite straight line whose direction vector is n₁ × n₂ (perpendicular to both normals).' },
    ],
    formulasOrFrameworks: [
      { label: '3D Shortest Distance Formulas (HL)', expression: 'Point P to Plane r·n = D: |p·n − D| / |n|  |  Skew Lines: |(a₂ − a₁) · (d₁ × d₂)| / |d₁ × d₂|', note: 'Projecting the connecting vector (a₂ − a₁) onto the unit common normal gives the exact perpendicular gap.' },
    ],
    comparisonTable: {
      title: '3×3 Linear System Plane Geometries (HL)',
      headers: ['Algebraic Row-Reduction Outcome', 'Geometric Meaning of 3 Planes'],
      rows: [
        ['Unique solution (x, y, z)', 'All three planes intersect at one single point'],
        ['0 = 0 row (infinite solutions, 1 parameter)', 'Sheaf of planes intersecting along one common line'],
        ['0 = k (k ≠ 0, inconsistent)', 'No common intersection (parallel planes or triangular prism)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Forgetting to divide by |n| when projecting onto the normal vector.', correction: 'Shortest distance requires the UNIT normal n / |n|.' },
      { mistake: 'Assuming two non-parallel planes don\'t intersect in 3D.', correction: 'Any two non-parallel planes in ℝ³ ALWAYS intersect along an infinite straight line with direction n₁ × n₂.' },
    ],
    extraQuestions: [
      {
        question: 'What is the shortest distance from the point P(1, 2, 2) to the plane 2x − y + 2z = 10? (HL)',
        options: ['2 units', '6 units', '4/3 units'],
        correctIndex: 0,
        explanation: '|2(1) − (2) + 2(2) − 10| / √(2² + (−1)² + 2²) = |4 − 10| / 3 = 6 / 3 = 2 units.',
      },
      {
        question: 'The direction vector of the line of intersection of two planes with normals n₁ and n₂ is given by: (HL)',
        options: ['n₁ × n₂', 'n₁ + n₂', 'n₁ · n₂'],
        correctIndex: 0,
        explanation: 'The intersection line lies in both planes, so it is perpendicular to both n₁ and n₂ → parallel to n₁ × n₂.',
      },
    ],
  },

  'math-4-0': {
    learningObjectives: [
      'Apply Venn diagrams, tree diagrams, conditional probability P(A|B) = P(A ∩ B)/P(B), and Bayes\' Theorem (HL).',
      'Distinguish mutually exclusive events (P(A ∩ B) = 0) from independent events (P(A ∩ B) = P(A)P(B)).',
      'Calculate expected value E(X) and variance Var(X) for discrete and continuous probability distributions (HL).',
    ],
    keyDefinitions: [
      { term: 'Independent vs. Mutually Exclusive', definition: 'Independent: P(A|B) = P(A) so P(A ∩ B) = P(A)P(B). Mutually exclusive: cannot occur together so P(A ∩ B) = 0.' },
      { term: 'Continuous PDF (HL)', definition: 'Function f(x) ≥ 0 with total integral ∫ f(x) dx = 1; probability over an interval equals area under f(x).' },
    ],
    formulasOrFrameworks: [
      { label: 'Probability & Expectation Laws', expression: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)  |  P(A|B) = P(A ∩ B) / P(B)  |  Var(X) = E(X²) − [E(X)]²', note: 'For linear scaling: E(aX + b) = aE(X) + b, while Var(aX + b) = a² Var(X) (adding a constant b never changes spread!).' },
    ],
    comparisonTable: {
      title: 'Discrete vs. Continuous Random Variables (HL)',
      headers: ['Metric', 'Discrete X', 'Continuous X (PDF f(x))'],
      rows: [
        ['Total Probability', 'Σ P(X = x) = 1', '∫ f(x) dx = 1'],
        ['Mean μ = E(X)', 'Σ x · P(X = x)', '∫ x f(x) dx'],
        ['Variance σ²', 'Σ x² P(X = x) − μ²', '∫ x² f(x) dx − μ²'],
        ['Single-Point P(X = a)', 'Can be > 0', 'Always 0 (only intervals have area)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing mutually exclusive with independent (two non-zero mutually exclusive events are NEVER independent!).', correction: 'If P(A ∩ B) = 0 while P(A)P(B) > 0, knowing A happened makes P(B|A) = 0 ≠ P(B) — maximally dependent!' },
      { mistake: 'Forgetting to square the coefficient in Var(3X + 2) = 9 Var(X).', correction: 'Variance scales by a² and ignores constant shifts +b.' },
    ],
    extraQuestions: [
      {
        question: 'If P(A) = 0.4, P(B) = 0.5, and A and B are independent, what is P(A ∪ B)?',
        options: ['0.70', '0.90', '0.20'],
        correctIndex: 0,
        explanation: 'Independence gives P(A ∩ B) = 0.4 × 0.5 = 0.20. Thus P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.70.',
      },
      {
        question: 'If E(X) = 5 and Var(X) = 4, what are E(2X − 3) and Var(2X − 3)? (HL)',
        options: ['E = 7, Var = 16', 'E = 7, Var = 8', 'E = 10, Var = 13'],
        correctIndex: 0,
        explanation: 'E(2X − 3) = 2(5) − 3 = 7; Var(2X − 3) = 2² × 4 = 16.',
      },
    ],
  },

  'math-4-1': {
    learningObjectives: [
      'Identify Binomial conditions (BINS: Binary, Independent, Fixed n, Constant p) and compute P(X = r), P(X ≤ r), E(X) = np, and Var(X) = np(1 − p).',
      'Standardize Normal variables using Z = (X − μ)/σ to find unknown mean μ or standard deviation σ via inverse normal.',
    ],
    keyDefinitions: [
      { term: 'Z-Score (Standard Normal)', definition: 'Number of standard deviations a value x lies above or below mean μ: Z = (x − μ) / σ ~ N(0, 1).' },
      { term: 'Binomial BINS Conditions', definition: 'Four requirements for X ~ B(n, p): Binary outcomes (success/failure), Independent trials, fixed Number of trials n, and Same probability p per trial.' },
    ],
    formulasOrFrameworks: [
      { label: 'Binomial & Normal Formulas', expression: 'X ~ B(n, p): P(X = r) = C(n,r) pʳ(1−p)ⁿ⁻ʳ, μ = np, σ² = np(1−p)  |  X ~ N(μ, σ²): Z = (X − μ)/σ', note: 'Be careful on discrete complements: P(X ≥ 3) = 1 − P(X ≤ 2), NOT 1 − P(X ≤ 3)!' },
    ],
    comparisonTable: {
      title: 'Binomial vs. Normal Distribution',
      headers: ['Feature', 'Binomial B(n, p)', 'Normal N(μ, σ²)'],
      rows: [
        ['Variable Type', 'Discrete counts (0, 1, ..., n)', 'Continuous measurements (−∞ to +∞)'],
        ['Parameters', 'Trials n, success probability p', 'Mean μ, variance σ² (SD = σ!)'],
        ['Symmetry', 'Symmetric only when p = 0.5', 'Always bell-shaped & symmetric about μ'],
      ],
    },
    commonMistakes: [
      { mistake: 'Entering variance σ² instead of standard deviation σ into the GDC Normal function.', correction: 'Notation N(50, 16) means variance σ² = 16, so σ = √16 = 4!' },
      { mistake: 'Computing P(X > 4) for Binomial as 1 − P(X ≤ 3).', correction: 'X > 4 starts at 5, so P(X > 4) = 1 − P(X ≤ 4).' },
    ],
    extraQuestions: [
      {
        question: 'If X ~ B(20, 0.25), what are the mean and standard deviation of X?',
        options: ['Mean = 5, SD = √3.75 ≈ 1.94', 'Mean = 5, SD = 3.75', 'Mean = 15, SD = 5'],
        correctIndex: 0,
        explanation: 'μ = np = 20 × 0.25 = 5; Var = np(1 − p) = 5 × 0.75 = 3.75 → SD = √3.75 ≈ 1.94.',
      },
      {
        question: 'Exam scores follow N(70, 25). What Z-score corresponds to a score of 80?',
        options: ['Z = +2.0', 'Z = +0.4', 'Z = +10'],
        correctIndex: 0,
        explanation: 'Variance σ² = 25 → σ = 5. Z = (80 − 70) / 5 = +2.0.',
      },
    ],
  },

  'math-4-2': {
    learningObjectives: [
      'Interpret Pearson\'s correlation coefficient r and the least-squares regression line y = ax + b (passing through (x̄, ȳ)).',
      'Distinguish reliable interpolation from risky extrapolation and correlation from causation.',
      'Calculate median, mode, and variance of continuous random variables via integration (HL).',
    ],
    keyDefinitions: [
      { term: 'Pearson\'s r', definition: 'Measures strength and direction of LINEAR correlation from −1 (perfect negative) to +1 (perfect positive); r ≈ 0 only rules out linear trends.' },
      { term: 'Continuous Median (m, HL)', definition: 'Value m solving ∫_{−∞}^{m} f(x) dx = 0.5.' },
    ],
    formulasOrFrameworks: [
      { label: 'Regression Line Guarantee', expression: 'y = ax + b ALWAYS passes through the mean point (x̄, ȳ)  |  Use y-on-x ONLY to predict y from x!', note: 'Never invert the y-on-x regression line to predict x from y unless r = ±1; use x-on-y instead.' },
    ],
    comparisonTable: {
      title: 'Interpreting Correlation Coefficient r',
      headers: ['Range of |r|', 'Linear Strength', 'Prediction Reliability'],
      rows: [
        ['0.75 – 1.00', 'Strong linear correlation', 'Reliable for interpolation within data range'],
        ['0.40 – 0.74', 'Moderate linear correlation', 'Cautious interpolation only'],
        ['0.00 – 0.39', 'Weak / negligible linear correlation', 'Unreliable (check scatter plot for curved trend!)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Concluding r = 0.94 proves x CAUSES y.', correction: 'Correlation never proves causation — a confounding lurking variable may drive both.' },
      { mistake: 'Extrapolating a regression line far beyond the observed x range without caveat.', correction: 'Always flag extrapolation as unreliable because the linear trend may not continue outside measured bounds.' },
    ],
    extraQuestions: [
      {
        question: 'A dataset has mean x̄ = 10, ȳ = 28, and y-on-x regression line y = 2.5x + c. What is the value of c?',
        options: ['3', '25', '−3'],
        correctIndex: 0,
        explanation: 'Since (x̄, ȳ) lies on the line: 28 = 2.5(10) + c → c = 28 − 25 = 3.',
      },
      {
        question: 'A continuous PDF is f(x) = 2x on [0, 1]. What is the median m of X? (HL)',
        options: ['1 / √2 ≈ 0.707', '0.500', '0.667'],
        correctIndex: 0,
        explanation: '∫₀ᵐ 2x dx = m² = 0.5 → m = √0.5 = 1/√2 ≈ 0.707.',
      },
    ],
  },

  'math-5-0': {
    learningObjectives: [
      'Differentiate composite, product, quotient, exponential, logarithmic, and trigonometric functions fluently.',
      'Classify stationary points (max, min, horizontal inflection) and points of inflection using f′ and f″ tests.',
      'Solve implicit differentiation, related rates, and L\'Hôpital\'s Rule limit problems (HL).',
    ],
    keyDefinitions: [
      { term: 'Point of Inflection', definition: 'Point where concavity changes sign (f″(x) = 0 AND f″ changes sign across x; f″ = 0 alone is NOT sufficient!).' },
      { term: 'Related Rates (HL)', definition: 'Chain-rule technique connecting rates with respect to time: dy/dt = (dy/dx)(dx/dt).' },
    ],
    formulasOrFrameworks: [
      { label: 'Core Differentiation Rules', expression: 'Product: (uv)′ = u′v + uv′  |  Quotient: (u/v)′ = (u′v − uv′)/v²  |  Chain: d/dx[f(g(x))] = f′(g(x))·g′(x)', note: 'Trig derivatives (d/dx sin x = cos x) are valid ONLY when x is in RADIANS!' },
    ],
    comparisonTable: {
      title: 'Curve Analysis Using f′(x) and f″(x)',
      headers: ['Condition', 'Geometric Feature on y = f(x)'],
      rows: [
        ['f′(x) > 0  /  f′(x) < 0', 'Strictly increasing  /  Strictly decreasing'],
        ['f′(c) = 0 and f″(c) < 0', 'Local Maximum (concave down)'],
        ['f′(c) = 0 and f″(c) > 0', 'Local Minimum (concave up)'],
        ['f″(c) = 0 and f″ changes sign', 'Point of Inflection'],
      ],
    },
    commonMistakes: [
      { mistake: 'Claiming x = 0 is a point of inflection of f(x) = x⁴ just because f″(0) = 0.', correction: 'For x⁴, f″(x) = 12x² ≥ 0 on BOTH sides of 0 — no sign change, so x = 0 is a local minimum, NOT an inflection point!' },
      { mistake: 'Forgetting dy/dx when differentiating y-terms implicitly (e.g., d/dx(y²) = 2y · dy/dx).', correction: 'Apply the chain rule to every y-term when differentiating with respect to x.' },
    ],
    extraQuestions: [
      {
        question: 'What is the derivative of y = x² e^(3x)?',
        options: ['e^(3x) (2x + 3x²)', '6x e^(3x)', 'e^(3x) (2x + x²)'],
        correctIndex: 0,
        explanation: 'By Product + Chain rules: y′ = (2x)e^(3x) + x²(3e^(3x)) = e^(3x)(2x + 3x²).',
      },
      {
        question: 'A spherical balloon\'s radius expands at dr/dt = 0.5 cm s⁻¹. How fast is its volume V = (4/3)πr³ increasing when r = 4 cm? (HL)',
        options: ['32π cm³ s⁻¹', '16π cm³ s⁻¹', '64π cm³ s⁻¹'],
        correctIndex: 0,
        explanation: 'dV/dt = 4πr² (dr/dt) = 4π(16)(0.5) = 32π cm³ s⁻¹.',
      },
    ],
  },

  'math-5-1': {
    learningObjectives: [
      'Evaluate indefinite and definite integrals using u-substitution, integration by parts (HL), and partial fractions (HL).',
      'Calculate total enclosed area between curves (splitting at intersections) and displacement vs. total distance in kinematics.',
      'Compute volumes of revolution around the x-axis (π ∫ y² dx) and y-axis (π ∫ x² dy, HL).',
    ],
    keyDefinitions: [
      { term: 'Displacement vs. Total Distance', definition: 'Displacement = ∫ v(t) dt (signed); Total Distance = ∫ |v(t)| dt (split where v(t) = 0 and sum absolute values).' },
      { term: 'Integration by Parts (HL)', definition: '∫ u dv = uv − ∫ v du; choose u following LIATE priority (Logs, Inverse trig, Algebraic, Trig, Exponential).' },
    ],
    formulasOrFrameworks: [
      { label: 'Area & Volume of Revolution', expression: 'Area = ∫ₐᵇ (y_upper − y_lower) dx  |  V_x = π ∫ₐᵇ y² dx  |  V_y = π ∫_c^d x² dy (HL)', note: 'Never forget "+ C" on indefinite integrals, and ALWAYS change limits when using u-substitution!' },
    ],
    comparisonTable: {
      title: 'Choosing the Right Integration Technique',
      headers: ['Integrand Pattern', 'Best Technique', 'Example'],
      rows: [
        ['f′(x) · g(f(x)) or f′(x)/f(x)', 'u-Substitution (or ln|f(x)|)', '∫ 2x e^(x²) dx → u = x²'],
        ['Product of unrelated types (x·eˣ, x·ln x)', 'Integration by Parts (LIATE, HL)', 'u = ln x, dv = x dx'],
        ['Rational with factorable denominator', 'Partial Fractions (HL)', '∫ 1/((x−1)(x+2)) dx'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing V = π ∫ (y₁ − y₂)² dx for a hollow washer volume between two curves.', correction: 'Always subtract the SQUARES, not square the difference: V = π ∫ (y_outer² − y_inner²) dx!' },
      { mistake: 'Integrating a function that crosses the x-axis directly to find total geometric area.', correction: 'Negative lobes cancel positive lobes; split at x-intercepts or integrate |f(x)|.' },
    ],
    extraQuestions: [
      {
        question: 'What is the exact volume generated when y = √x from x = 0 to x = 4 is rotated 2π radians about the x-axis?',
        options: ['8π', '16π', '4π'],
        correctIndex: 0,
        explanation: 'V = π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx = π [½x²]₀⁴ = 8π.',
      },
      {
        question: 'Using integration by parts, what is ∫ x eˣ dx? (HL)',
        options: ['x eˣ − eˣ + C', 'x eˣ + eˣ + C', '½ x² eˣ + C'],
        correctIndex: 0,
        explanation: 'Set u = x (du = dx), dv = eˣ dx (v = eˣ): uv − ∫ v du = x eˣ − eˣ + C.',
      },
    ],
  },

  'math-5-2': {
    learningObjectives: [
      'Solve first-order differential equations by separation of variables, homogeneous substitution (y = vx), and integrating factor (HL).',
      'Approximate ODE solutions numerically using Euler\'s method y_{n+1} = y_n + h · f(x_n, y_n) (HL).',
      'Construct Maclaurin series expansions using derivatives or standard series substitutions (eˣ, sin x, cos x, ln(1+x)) (HL).',
    ],
    keyDefinitions: [
      { term: 'Integrating Factor (HL)', definition: 'For linear ODE dy/dx + P(x)y = Q(x), multiplying by I(x) = e^(∫ P(x) dx) collapses LHS into d/dx[I(x)·y].' },
      { term: 'Maclaurin Series (HL)', definition: 'Polynomial expansion of f(x) centered at x = 0: f(0) + f′(0)x + f″(0)x²/2! + ...' },
    ],
    formulasOrFrameworks: [
      { label: 'Core HL ODE & Maclaurin Formulas', expression: 'Euler: y_{n+1} = y_n + h f(x_n, y_n)  |  eˣ = 1 + x + x²/2! + x³/3! + ...  |  sin x = x − x³/3! + x⁵/5! − ...', note: 'Keep the constant +C inside the integral BEFORE dividing by the integrating factor I(x)!' },
    ],
    comparisonTable: {
      title: 'Selecting First-Order ODE Methods (HL)',
      headers: ['ODE Structure', 'Method to Use'],
      rows: [
        ['dy/dx = f(x)·g(y)', 'Separation of Variables: ∫ (1/g(y)) dy = ∫ f(x) dx'],
        ['dy/dx + P(x)y = Q(x)', 'Integrating Factor I(x) = e^(∫ P(x) dx)'],
        ['dy/dx = F(y/x)', 'Homogeneous substitution y = vx → dy/dx = v + x(dv/dx)'],
        ['No closed-form integral', 'Euler\'s Method step-by-step numerical table'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing +C outside after dividing by I(x) in an integrating-factor ODE.', correction: 'Always integrate first (I(x)·y = ∫ I(x)Q(x) dx + C), THEN divide the ENTIRE RHS including C by I(x).' },
      { mistake: 'Forgetting to divide by n! in Maclaurin series terms.', correction: 'The xⁿ term is always f⁽ⁿ⁾(0) · xⁿ / n!.' },
    ],
    extraQuestions: [
      {
        question: 'What is the integrating factor I(x) for the linear differential equation dy/dx + (2/x)y = x³ (x > 0)? (HL)',
        options: ['x²', '2 ln x', 'e^(2x)'],
        correctIndex: 0,
        explanation: 'I(x) = e^(∫ 2/x dx) = e^(2 ln x) = e^(ln x²) = x².',
      },
      {
        question: 'Using the Maclaurin series for eˣ, what are the first three non-zero terms of e^(−x²)? (HL)',
        options: ['1 − x² + x⁴/2', '1 + x² + x⁴/2', '1 − x² + x⁴/4'],
        correctIndex: 0,
        explanation: 'Substitute u = −x² into 1 + u + u²/2! → 1 − x² + (−x²)²/2 = 1 − x² + x⁴/2.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // VISUAL ARTS — 9 Subtopics
  // ═══════════════════════════════════════════════════════════════════════════
  'va-1-0': {
    learningObjectives: [
      'Analyze artworks using precise formal vocabulary: composition, value contrast, line quality, color harmony, scale, and materiality.',
      'Link visual formal decisions directly to emotional impact and conceptual meaning rather than mere description.',
    ],
    keyDefinitions: [
      { term: 'Chiaroscuro / Value Contrast', definition: 'Dramatic interplay of light and shadow used to sculpt 3D volume and direct viewer focal hierarchy.' },
      { term: 'Materiality', definition: 'Physical substance, surface texture, and cultural associations of the artist\'s chosen medium.' },
    ],
    formulasOrFrameworks: [
      { label: 'Formal Analysis Sentence Formula', expression: 'Visual Element (What) + Specific Location/Technique (How) → Viewer Effect & Conceptual Meaning (Why)', note: 'Never stop at "the artist uses dark colors" — specify how low-key umber glazes compress pictorial depth and evoke claustrophobia.' },
    ],
    comparisonTable: {
      title: 'Core Formal Elements for IB Criterion A',
      headers: ['Element', 'Specific Analytical Terms to Use', 'Conceptual Effect'],
      rows: [
        ['Composition', 'Rule of thirds, pyramidal stability, diagonal tension, negative space', 'Controls eye movement & power hierarchy'],
        ['Color & Value', 'Chiaroscuro, complementary contrast, desaturated palette, impasto', 'Constructs mood, focus, and symbolic emphasis'],
        ['Scale & Medium', 'Monumental vs. intimate scale, found objects, site-specific', 'Shapes physical relationship with viewer\'s body'],
      ],
    },
    commonMistakes: [
      { mistake: 'Narrating the plot of what is pictured instead of analyzing formal construction.', correction: 'Focus on HOW line, value, framing, and medium construct meaning rather than summarizing the story.' },
      { mistake: 'Ignoring physical scale and medium when studying digital reproductions.', correction: 'Always cite exact dimensions (cm) and medium — a 4-meter oil canvas hits differently from a 12 cm etching.' },
    ],
    extraQuestions: [
      {
        question: 'Which statement demonstrates Band 7 formal analysis for the Comparative Study?',
        options: [
          'The painting is very sad because the people look dark and lonely.',
          'Severe diagonal sightlines and high-contrast chiaroscuro isolate the central figure against an empty ochre ground, amplifying psychological vulnerability.',
          'The artist was born in 1881 and painted this in oil.',
        ],
        correctIndex: 1,
        explanation: 'It pairs precise formal terminology (diagonal sightlines, chiaroscuro, ochre ground) with exact psychological effect.',
      },
      {
        question: 'Why must physical dimensions be noted when analyzing an artwork in the Comparative Study?',
        options: [
          'Scale governs bodily immersion, intimacy, and monumentality when encountered in real space.',
          'Larger artworks automatically receive higher grades.',
          'Scale has no effect on viewer interpretation.',
        ],
        correctIndex: 0,
        explanation: 'A palm-sized miniature invites private scrutiny, whereas a room-scale installation physically overwhelms the viewer.',
      },
    ],
  },

  'va-1-1': {
    learningObjectives: [
      'Connect each chosen artwork\'s function and purpose to its specific cultural, political, religious, or economic context.',
      'Select culturally diverse artists from genuinely distinct times, places, and traditions for Criterion B.',
    ],
    keyDefinitions: [
      { term: 'Cultural Context', definition: 'Historical moment, patronage system, ideology, technology, and audience norms shaping how an artwork was produced and received.' },
      { term: 'Function & Purpose', definition: 'The intended social, sacred, political, commercial, or personal role an artwork performs within its original viewing environment.' },
    ],
    formulasOrFrameworks: [
      { label: 'Context → Form → Purpose Link', expression: 'Historical/Cultural Context → Influences Patronage & Medium → Shapes Formal Choices → Fulfils Social/Political Purpose', note: 'Avoid standalone biography timelines — include ONLY biographical/historical facts that explain what appears on the canvas/sculpture.' },
    ],
    comparisonTable: {
      title: 'Artwork Functions Across Contexts',
      headers: ['Function', 'Typical Contextual Driver', 'Analytical Focus'],
      rows: [
        ['Ceremonial / Sacred', 'Religious patronage, ritual spaces', 'Iconography, gold leaf/precious materials, hierarchical scale'],
        ['Political / Protest', 'War, censorship, postcolonial critique', 'Satire, mass-reproducible print media, public accessibility'],
        ['Personal / Identity', 'Migration, gender, trauma, memory', 'Intimate materials, bodily indexicality, domestic objects'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing half a slide of Wikipedia biography unrelated to the chosen artwork.', correction: 'Every contextual sentence must explain a visible visual choice or purpose in the specific artwork.' },
      { mistake: 'Choosing three contemporary Western painters from the same city and decade.', correction: 'IB requires contrasting cultural contexts (distinct eras, geographic regions, or artistic traditions).' },
    ],
    extraQuestions: [
      {
        question: 'What is the strongest way to integrate historical context into a Comparative Study screen?',
        options: [
          'List ten dates from the artist\'s childhood in a sidebar.',
          'Explain directly how contemporary censorship or patronage shaped the artwork\'s symbolic imagery and public function.',
          'Omit context completely to focus only on color.',
        ],
        correctIndex: 1,
        explanation: 'Criterion B rewards linking cultural/historical forces directly to visual decisions and communicative purpose.',
      },
      {
        question: 'Which artwork selection best satisfies IB Comparative Study cultural diversity?',
        options: [
          'A 17th-century Edo woodblock print, a 20th-century Mexican mural, and a contemporary West African textile installation.',
          'Three paintings by Monet from the same year.',
          'Three anonymous Pinterest sketches without provenance.',
        ],
        correctIndex: 0,
        explanation: 'Spanning distinct eras, geographies, and mediums enables rich cross-cultural comparison.',
      },
    ],
  },

  'va-1-2': {
    learningObjectives: [
      'Design visually communicative Comparative Study screens using annotated callouts, Venn/matrix diagrams, and colour swatches.',
      'Synthesize direct point-by-point comparisons (and HL studio links) without dense unbroken text walls.',
    ],
    keyDefinitions: [
      { term: 'Visual Annotation', definition: 'Direct leader lines, zoomed detail crops, and compositional overlay lines pointing straight from analytical text to evidence on the artwork.' },
      { term: 'Comparative Synthesis', definition: 'Side-by-side critical analysis identifying meaningful similarities and tensions across artworks\' form, cultural context, and conceptual intent.' },
    ],
    formulasOrFrameworks: [
      { label: 'IB Comparative Study Screen Architecture', expression: 'High-res Artwork + Full Citation + Overlay Compositional Diagram + Concise Point-by-Point Comparative Matrix', note: 'HL students must dedicate 3–5 additional screens explicitly demonstrating how comparative insights transformed their OWN studio work.' },
    ],
    comparisonTable: {
      title: 'Weak vs. High-Scoring Comparative Study Layouts',
      headers: ['Element', 'Low-Scoring Layout', 'Band 7 Visual Layout'],
      rows: [
        ['Text Density', '8 pt wall-to-wall paragraphs', 'Readable 11–12 pt concise analytical blocks with whitespace'],
        ['Comparison Style', 'Artwork A on slides 1–4, Artwork B on slides 5–8 (isolated)', 'Side-by-side integrated synthesis screens comparing form, context & meaning'],
        ['Visual Proof', 'Tiny unannotated thumbnail', 'Zoomed detail crops + directional compositional vector lines'],
      ],
    },
    commonMistakes: [
      { mistake: 'Treating the Comparative Study like a text essay pasted onto slides.', correction: 'Examiners assess visual communication — use annotated details, color palettes, and direct side-by-side diagrams.' },
      { mistake: 'Forgetting accurate captions (Artist, Title, Year, Medium, Dimensions, Source).', correction: 'Every reproduced artwork requires complete citation for academic integrity.' },
    ],
    extraQuestions: [
      {
        question: 'How does an HL Visual Arts student earn full marks on Criterion F (Making Connections to Own Art-Making)?',
        options: [
          'By copying one of the studied artworks identically.',
          'By documenting visually how specific formal techniques, materials, or conceptual strategies from the studied artists evolved inside their own original studio experiments.',
          'By adding a single sentence at the end saying "I was inspired by these artists."',
        ],
        correctIndex: 1,
        explanation: 'Criterion F demands visual and critical evidence showing genuine studio synthesis—not superficial copying.',
      },
      {
        question: 'Why are overlaid compositional lines and cropped detail callouts prized in the Comparative Study?',
        options: [
          'They visually prove formal claims instantly without forcing the examiner to hunt through dense paragraphs.',
          'They replace the need for citations.',
          'They hide low-resolution images.',
        ],
        correctIndex: 0,
        explanation: 'Direct visual annotation demonstrates analytical precision and strong presentation design.',
      },
    ],
  },

  'va-2-0': {
    learningObjectives: [
      'Document genuine studio experimentation: material tests, colour studies, compositional thumbnails, and risk-taking iterations.',
      'Show clear visual progression from initial inquiry to resolved studio pieces in the Process Portfolio.',
    ],
    keyDefinitions: [
      { term: 'Process Portfolio (PP)', definition: 'Curated visual record (SL: 9–18 screens; HL: 13–25 screens) showcasing studio skills, experimentation, media exploration, and critical reflection.' },
      { term: 'Iterative Experimentation', definition: 'Structured studio cycles of testing materials, substrates, colour studies, and compositional thumbnails to refine technical and conceptual control.' },
    ],
    formulasOrFrameworks: [
      { label: 'Process Portfolio Inquiry Cycle', expression: 'Artist / Contextual Inquiry → Material & Technique Test → Compositional Thumbnails → Trial Failure & Pivot → Resolved Technique', note: 'Never submit ONLY finished pieces in the PP — examiners specifically score messy process evidence!' },
    ],
    comparisonTable: {
      title: 'What Belongs in the Process Portfolio vs. Exhibition',
      headers: ['Component', 'Primary Evidence Scored', 'Unresolved Experiments?'],
      rows: [
        ['Process Portfolio (40%)', 'Experimentation, technical skill growth, risk-taking, critical reflection', 'YES — essential!'],
        ['Exhibition (40%)', 'Resolved artworks, conceptual coherence, curatorial rationale', 'NO — resolved works only'],
      ],
    },
    commonMistakes: [
      { mistake: 'Retroactively fabricating neat sketchbook pages after finishing a piece.', correction: 'Authentic material swatches, failed glaze/ink tests, and annotated rough thumbnails score far higher than polished retrospectives.' },
      { mistake: 'Showing only one draft with zero alternatives explored.', correction: 'Include at least 3–4 compositional thumbnails or substrate tests comparing outcomes.' },
    ],
    extraQuestions: [
      {
        question: 'Why should abandoned material trials and compositional thumbnails be included in the Process Portfolio?',
        options: [
          'They prove iterative problem-solving, risk-taking, and authentic artistic decision-making across Criteria A and B.',
          'They fill extra slides quickly.',
          'Examiners ignore finished work.',
        ],
        correctIndex: 0,
        explanation: 'The Process Portfolio explicitly rewards documented experimentation, refinement, and studio exploration.',
      },
      {
        question: 'How many screens may an HL student submit in the Process Portfolio?',
        options: ['13–25 screens across at least three art-making forms from at least two columns', 'Exactly 5 screens in one medium', 'Up to 60 screens'],
        correctIndex: 0,
        explanation: 'IB HL Process Portfolios require 13–25 screens demonstrating breadth across at least three art-making forms.',
      },
    ],
  },

  'va-2-1': {
    learningObjectives: [
      'Meet the IB art-making forms matrix requirements across 2D, 3D, and lens-based/electronic/screen-based columns.',
      'Demonstrate authentic technical mastery rather than superficial token attempts in each chosen medium.',
    ],
    keyDefinitions: [
      { term: 'IB Art-Making Forms Columns', definition: 'Three official categories: (1) Two-dimensional (drawing, painting, printmaking), (2) Three-dimensional (sculpture, ceramics, installation), (3) Lens-based/digital (photography, film, digital painting).' },
      { term: 'Two-Column Breadth Rule', definition: 'Mandatory IB assessment requirement that SL students work in ≥2 forms and HL students in ≥3 forms drawn from AT LEAST TWO distinct columns.' },
    ],
    formulasOrFrameworks: [
      { label: 'SL vs. HL Breadth Requirement', expression: 'SL: ≥ 2 art-making forms from ≥ 2 columns  |  HL: ≥ 3 art-making forms from ≥ 2 columns', note: 'Combining oil painting + printmaking alone uses only Column 1 (2D) — you MUST cross into 3D or Lens-based/Digital!' },
    ],
    comparisonTable: {
      title: 'IB Art-Making Forms Matrix',
      headers: ['Column 1 · 2D Forms', 'Column 2 · 3D Forms', 'Column 3 · Lens / Digital'],
      rows: [
        ['Drawing & Painting', 'Sculpture & Ceramics', 'Photography (analog / digital)'],
        ['Printmaking (linocut, etching)', 'Designed Objects & Architecture', 'Moving Image / Film / Animation'],
        ['Graphics & Collage', 'Site-Specific Installation & Textiles', 'Digital Painting & Interactive Media'],
      ],
    },
    commonMistakes: [
      { mistake: 'Working exclusively in 2D (e.g., charcoal, acrylic, and watercolor) and violating the two-column rule.', correction: 'Always include sustained work from at least TWO different columns (e.g., 2D painting + 3D sculpture or photography).' },
      { mistake: 'Dropping a single unrefined 10-minute phone snapshot onto one slide to tick the digital box.', correction: 'Show deliberate technical control (aperture, lighting, composition, post-production intent) in every medium.' },
    ],
    extraQuestions: [
      {
        question: 'An HL student submits oil painting, charcoal drawing, and linocut printmaking in their Process Portfolio. Does this meet the IB breadth requirement?',
        options: [
          'No — all three belong to Column 1 (2D); at least one form must come from 3D or Lens-based/Digital.',
          'Yes — three different mediums are always sufficient.',
          'Yes — printmaking counts as 3D.',
        ],
        correctIndex: 0,
        explanation: 'Both SL and HL require art-making forms selected from a MINIMUM of two distinct columns.',
      },
      {
        question: 'How can cross-media experimentation strengthen an artist\'s conceptual investigation?',
        options: [
          'Translating a motif from 2D drawing into 3D relief or time-based film reveals spatial and temporal meanings impossible in a single medium.',
          'It eliminates the need for artistic intent.',
          'It reduces exhibition preparation.',
        ],
        correctIndex: 0,
        explanation: 'Each art-making form brings unique material affordances that deepen conceptual inquiry.',
      },
    ],
  },

  'va-2-2': {
    learningObjectives: [
      'Write substantive critical reflection evaluating HOW technical failures or surprises redirected conceptual and studio choices.',
      'Integrate visual reflection (annotated progress photos) seamlessly with concise analytical commentary.',
    ],
    keyDefinitions: [
      { term: 'Critical Reflection (Criterion D)', definition: 'Analytical evaluation of what succeeded, what failed, why it happened materially/conceptually, and the exact next studio pivot.' },
      { term: 'Studio Pivot', definition: 'Deliberate technical or conceptual redirection triggered by honest critique of a test swatch, compositional weakness, or unexpected material behaviour.' },
    ],
    formulasOrFrameworks: [
      { label: 'Critical Reflection Loop', expression: 'Intent → Studio Action → Honest Evaluation of Tension/Failure → Informed Conceptual or Technical Pivot', note: 'Replace diary narration ("I liked how it turned out") with material/conceptual critique ("Heavy impasto cracked on raw linen, prompting a switch to gessoed birch panel").' },
    ],
    comparisonTable: {
      title: 'Diary Narration vs. Band 7 Critical Reflection',
      headers: ['Diary Narration (Low Marks)', 'Critical Reflection (Band 7)'],
      rows: [
        ['"Today I painted the background blue because I like blue."', '"Glazing Prussian blue over warm ochre muted chroma, receding the ground so the foreground figure reads forward."'],
        ['"My clay cracked so I started over."', '"Uneven 18 mm wall thickness caused kiln cracking; hollowing to uniform 6 mm and slow bisque firing resolved structural stress."'],
      ],
    },
    commonMistakes: [
      { mistake: 'Hiding technical mistakes to make the portfolio look flawless.', correction: 'Documenting a genuine failure and showing how your technical/conceptual response solved it is prime Criterion D evidence.' },
      { mistake: 'Writing long unformatted paragraphs with no connection to visual images.', correction: 'Anchor every reflective note directly to the adjacent progress photo or test swatch.' },
    ],
    extraQuestions: [
      {
        question: 'Which reflection note earns the highest Process Portfolio Criterion D credit?',
        options: [
          '"I spent four hours on this sketch and really enjoyed using charcoal."',
          '"Smudged vine charcoal flattened facial planes; switching to compressed charcoal on toothy rag paper and erasing specular highlights restored sculptural contrast."',
          '"This is my favorite piece in the portfolio."',
        ],
        correctIndex: 1,
        explanation: 'It diagnoses a specific visual problem, names exact material adjustments, and evaluates the visual result.',
      },
      {
        question: 'When should studio reflection be recorded?',
        options: [
          'Continuously throughout creation so genuine turning points and abandoned directions are captured accurately.',
          'Only on the final night before IB upload.',
          'Reflection is optional in Visual Arts.',
        ],
        correctIndex: 0,
        explanation: 'Ongoing documentation preserves authentic iterative shifts and technical problem-solving.',
      },
    ],
  },

  'va-3-0': {
    learningObjectives: [
      'Establish a cohesive conceptual thread unifying 4–7 (SL) or 8–11 (HL) resolved exhibition works without visual monotony.',
      'Write an incisive Curatorial Rationale (SL: max 400 words; HL: max 700 words) articulating artistic intent and viewer journey.',
    ],
    keyDefinitions: [
      { term: 'Conceptual Coherence', definition: 'Underlying thematic, emotional, or material dialogue uniting an exhibition while allowing individual pieces to explore diverse facets.' },
      { term: 'Curatorial Rationale', definition: 'Concise written statement (max 400 words SL / 700 words HL) explaining artistic intent, thematic connections, and how spatial staging guides viewer response.' },
    ],
    formulasOrFrameworks: [
      { label: 'Curatorial Rationale Structure', expression: '1. Overarching Conceptual Inquiry → 2. Formal & Material Diversity → 3. Spatial Sequencing & Viewer Experience', note: 'HL allows up to 700 words (8–11 works); SL allows up to 400 words (4–7 works). Never exceed the word cap!' },
    ],
    comparisonTable: {
      title: 'Monotonous Series vs. Cohesive Exhibition',
      headers: ['Weak Approach', 'Band 7 Curatorial Coherence'],
      rows: [
        ['8 nearly identical portraits in the same size & medium', 'Varied scales, 2D/3D/lens forms exploring identity from multiple angles'],
        ['Unrelated school assignments forced under a vague title like "Life"', 'Focused inquiry (e.g., "Domestic Thresholds & Memory") woven across every work'],
      ],
    },
    commonMistakes: [
      { mistake: 'Summarizing each piece one by one in the Curatorial Rationale like an inventory list.', correction: 'Synthesize how pieces converse across the room as a unified viewer experience.' },
      { mistake: 'Exceeding the 400-word (SL) or 700-word (HL) limit.', correction: 'Examiners stop reading past the word limit — edit ruthlessly for precision.' },
    ],
    extraQuestions: [
      {
        question: 'What is the official artwork count required for an HL Visual Arts Exhibition?',
        options: ['8–11 resolved artworks plus a Curatorial Rationale (max 700 words)', '3–5 artworks plus a 2,000-word essay', '15–20 unresolved sketches'],
        correctIndex: 0,
        explanation: 'HL candidates curate 8–11 resolved pieces with a rationale up to 700 words (SL: 4–7 works, 400 words).',
      },
      {
        question: 'How does an exhibition maintain coherence without becoming visually repetitive?',
        options: [
          'By anchoring diverse mediums, scales, and compositions to a focused recurring conceptual inquiry.',
          'By using the exact same canvas size and color palette on every work.',
          'By omitting a curatorial theme altogether.',
        ],
        correctIndex: 0,
        explanation: 'Conceptual unity paired with formal/material variation keeps viewers engaged across the gallery.',
      },
    ],
  },

  'va-3-1': {
    learningObjectives: [
      'Plan gallery sequencing, sightlines, lighting, plinth heights, and spacing to choreograph the viewer\'s physical experience.',
      'Document the curated space cleanly with two exhibition overview photographs showing spatial dialogue between works.',
    ],
    keyDefinitions: [
      { term: 'Sightline & Anchor Piece', definition: 'Visual path drawing a visitor into the gallery toward a commanding focal artwork, establishing rhythm for surrounding works.' },
      { term: 'Spatial Dialogue', definition: 'Intentional interplay of scale, adjacency, negative wall space, lighting, and plinth heights causing neighbouring works to amplify each other\'s meaning.' },
    ],
    formulasOrFrameworks: [
      { label: 'Gallery Curatorial Checklist', expression: 'Eye-Level Centerline (~145–152 cm) · Breathing Whitespace · Lighting Contrast · Entry Anchor → Intimate Cluster → Closing Reflection', note: 'Your two overview photos are direct Criterion D evidence of curatorial intention.' },
    ],
    comparisonTable: {
      title: 'Curatorial Display Choices & Viewer Effect',
      headers: ['Spatial Choice', 'Viewer Psychological Impact'],
      rows: [
        ['Generous spacing on white wall', 'Elevates quiet contemplation and formal precision'],
        ['Tightly clustered salon hang', 'Creates narrative density, archive feel, or sensory urgency'],
        ['Low plinth / floor installation + directional spotlight', 'Engages full bodily presence and dramatic shadow'],
      ],
    },
    commonMistakes: [
      { mistake: 'Hanging artworks randomly wherever wall space is empty with uneven spacing and messy cables.', correction: 'Align centerlines intentionally, conceal mounting hardware, and justify every adjacency in your Curatorial Rationale.' },
      { mistake: 'Submitting crooked, dimly lit exhibition photos with clutter in the frame.', correction: 'Photograph clean, level gallery angles showing how multiple pieces relate spatially.' },
    ],
    extraQuestions: [
      {
        question: 'Why might a curator place a monumental dark canvas directly opposite the gallery entrance?',
        options: [
          'It creates an immediate sightline anchor that establishes emotional tone and pulls visitors into the exhibition.',
          'To hide smaller works behind it.',
          'Because large paintings cannot be hung on side walls.',
        ],
        correctIndex: 0,
        explanation: 'Strategic sightline anchoring frames the viewer\'s entry mood and spatial pacing.',
      },
      {
        question: 'What should the two mandatory Exhibition photographs demonstrate?',
        options: [
          'Overall spatial arrangement, lighting, scale relationships, and visual dialogue between displayed works.',
          'Only close-up signatures on the back of canvases.',
          'Unmounted works lying on a desk.',
        ],
        correctIndex: 0,
        explanation: 'Exhibition photographs document curated installation quality and spatial coherence.',
      },
    ],
  },

  'va-3-2': {
    learningObjectives: [
      'Write concise, non-repetitive exhibition wall texts (maximum 500 characters each) detailing title, medium, size, and conceptual intent.',
      'Avoid stating the obvious visually visible in the artwork, using the 500-character budget to unlock deeper meaning.',
    ],
    keyDefinitions: [
      { term: 'Exhibition Text (500-Character Cap)', definition: 'Compact museum wall label accompanying each resolved artwork, illuminating conceptual intent and material resonance without duplicating the Curatorial Rationale.' },
      { term: 'Material Resonance', definition: 'How the physical properties and cultural history of a chosen substrate or medium reinforce the artwork\'s conceptual tension.' },
    ],
    formulasOrFrameworks: [
      { label: '500-Character Label Formula', expression: 'Title · Medium · Dimensions (cm) + 2–3 razor-sharp sentences connecting material choice to conceptual tension', note: '500 characters (including spaces!) is ~70–80 words — every single word must add fresh insight.' },
    ],
    comparisonTable: {
      title: 'Weak vs. Museum-Grade Exhibition Text',
      headers: ['Weak Wall Text', 'Strong IB Exhibition Text'],
      rows: [
        ['"This is a painting of my grandmother\'s hands made with acrylic paint. It took three weeks."', '"Layered matte gesso and cracked linen echo decades of domestic labor, framing weathered hands not as fragility but quiet permanence."'],
        ['"I used scrap wire and glass to make a sculpture about nature and technology."', '"Oxidized copper wire tightens around blown glass vessels, materializing the uneasy boundary between organic resilience and industrial containment."'],
      ],
    },
    commonMistakes: [
      { mistake: 'Copy-pasting the same generic sentence across all 8 exhibition texts.', correction: 'Tailor each label to the unique material or conceptual contribution of that specific piece.' },
      { mistake: 'Describing what the viewer can already see ("There is a red chair in the middle").', correction: 'Use the 500-character space to reveal WHY that material, motif, or juxtaposition matters.' },
    ],
    extraQuestions: [
      {
        question: 'What is the strict IB length limit for each individual Exhibition Text?',
        options: ['Maximum 500 characters (including spaces)', 'Maximum 500 words', 'No limit'],
        correctIndex: 0,
        explanation: 'IB enforces a 500-character limit per artwork exhibition text to mirror concise museum wall labels.',
      },
      {
        question: 'Which detail should be prioritized inside a 500-character exhibition text?',
        options: [
          'How the specific medium and formal tension deepen the work\'s conceptual meaning.',
          'How many hours the piece took to dry.',
          'A full copy of the Curatorial Rationale.',
        ],
        correctIndex: 0,
        explanation: 'Concise conceptual and material insight elevates viewer engagement without redundancy.',
      },
    ],
  },
};

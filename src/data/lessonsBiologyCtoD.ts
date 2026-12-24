import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

/**
 * IB Biology (2025 Syllabus) — Theme C (Interaction & Interdependence: 58 subtopics) & Theme D (Continuity & Change: 63 subtopics)
 * Total in this module: 21 official sections · 121 subtopics
 */
const BIOLOGY_C_TO_D_SPECS: CompactSectionSpec[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // THEME C: INTERACTION & INTERDEPENDENCE (9 sections · 58 subtopics)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bio-3',
    subIndex: 0,
    title: 'C1.1 Enzymes and metabolism',
    summary:
      'Globular protein enzymes accelerate anabolic and catabolic pathways by lowering activation energy, regulated by temperature, pH, inhibitors, and feedback loops.',
    concepts: [
      {
        heading: 'C1.1.1 Enzymes as biological catalysts',
        detail:
          'Enzymes speed up specific biochemical reactions by factors of millions without being consumed, allowing metabolism to proceed rapidly at mild body temperatures.',
      },
      {
        heading: 'C1.1.2 Anabolism, catabolism & metabolic pathways',
        detail:
          'Metabolism is the web of all enzyme-catalyzed reactions in a cell: anabolism uses energy to build complex polymers via condensation, while catabolism breaks molecules via hydrolysis or oxidation to release energy.',
      },
      {
        heading: 'C1.1.3 Active site specificity & induced fit model',
        detail:
          'Substrates bind a complementary 3D pocket called the active site. Upon binding, the enzyme subtly changes conformation (induced fit), straining substrate bonds and stabilizing the transition state.',
      },
      {
        heading: 'C1.1.4 Effects of temperature, pH & substrate concentration',
        detail:
          'Rising temperature increases kinetic collisions up to an optimum, beyond which denaturation destroys the active site. Extreme pH alters R-group ionization; rising substrate concentration plateaus at Vmax once all active sites are saturated.',
      },
      {
        heading: 'C1.1.5 Activation energy & intracellular vs. extracellular enzymes (HL)',
        hlOnly: true,
        detail:
          'Enzymes provide an alternative reaction pathway with lower activation energy (Ea) without altering overall ΔG. Intracellular enzymes act inside cells (e.g., glycolysis), whereas extracellular enzymes are secreted (e.g., digestive amylase).',
      },
      {
        heading: 'C1.1.6 Competitive & non-competitive inhibition (HL)',
        hlOnly: true,
        detail:
          'Competitive inhibitors mimic substrate shape and block the active site (overcome by excess substrate, raising Km without lowering Vmax). Non-competitive inhibitors bind an allosteric site, distorting the active site and lowering Vmax.',
      },
      {
        heading: 'C1.1.7 End-product feedback & mechanism-based inhibition (HL)',
        hlOnly: true,
        detail:
          'In end-product inhibition (e.g., isoleucine inhibiting threonine deaminase), excess pathway product allosterically inhibits the first enzyme to prevent waste. Mechanism-based inhibitors (e.g., penicillin) covalently and irreversibly inactivate target enzymes.',
      },
    ],
    workedExample: {
      scenario: 'Adding high substrate concentration restores maximum reaction rate in the presence of Inhibitor X. Identify Inhibitor X.',
      analysis:
        'Inhibitor X is a competitive inhibitor: abundant substrate molecules outcompete the inhibitor for active-site access, allowing the reaction to reach the same Vmax.',
    },
    markschemeChecklist: [
      'Never say enzymes are "killed" by heat—state they are denatured (3D active site conformation lost).',
      'Distinguish competitive (active site, reversible by high [S]) from non-competitive (allosteric site, lowers Vmax).',
      'Explain end-product inhibition as negative feedback preventing overproduction.',
    ],
    quickCheck: {
      question: 'Why does an enzyme-catalyzed reaction level off at Vmax when substrate concentration becomes very high?',
      options: [
        'Excess substrate denatures the enzyme.',
        'All available enzyme active sites are saturated with substrate molecules.',
        'Activation energy drops below zero.',
      ],
      correctIndex: 1,
      explanation: 'At saturation, enzyme concentration becomes the limiting factor because every active site is continuously occupied.',
    },
  },
  {
    topicId: 'bio-3',
    subIndex: 1,
    title: 'C1.2 Cell respiration',
    summary:
      'Cells oxidize glucose and lipids to regenerate ATP—either partially via anaerobic glycolysis or completely via the Krebs cycle and mitochondrial chemiosmosis.',
    concepts: [
      {
        heading: 'C1.2.1 ATP structure & immediate cellular energy transfer',
        detail:
          'ATP (adenosine triphosphate) stores usable chemical energy in its terminal phosphoanhydride bond. Hydrolysis to ADP + Pi releases quick, small packets of energy coupled to muscle contraction, active transport, and macromolecule synthesis.',
      },
      {
        heading: 'C1.2.2 Aerobic vs. anaerobic cell respiration',
        detail:
          'Anaerobic respiration occurs in the cytoplasm without O₂, yielding just 2 net ATP per glucose plus lactate (animals) or ethanol + CO₂ (yeast). Aerobic respiration fully oxidizes glucose inside mitochondria to CO₂ + H₂O, yielding ~32–36 ATP.',
      },
      {
        heading: 'C1.2.3 Respirometers & variables affecting respiration rate',
        detail:
          'Respirometers absorb released CO₂ with KOH/soda lime so the inward movement of a manometer fluid drop directly measures O₂ consumption rate across temperature or substrate trials.',
      },
      {
        heading: 'C1.2.4 Glycolysis & the link reaction (HL)',
        hlOnly: true,
        detail:
          'Glycolysis in the cytoplasm phosphorylates glucose, lyses it into two 3C triose phosphates, and oxidizes them into 2 pyruvate, 2 net ATP, and 2 NADH. In the mitochondrial matrix, the link reaction decarboxylates pyruvate into 2C acetyl-CoA + CO₂ + NADH.',
      },
      {
        heading: 'C1.2.5 The Krebs (citric acid) cycle (HL)',
        hlOnly: true,
        detail:
          'Inside the mitochondrial matrix, acetyl-CoA joins 4C oxaloacetate to form 6C citrate. Successive decarboxylations and oxidations release 2 CO₂, regenerate oxaloacetate, and produce 1 ATP, 3 NADH, and 1 FADH₂ per turn (doubled per glucose).',
      },
      {
        heading: 'C1.2.6 Electron transport chain, chemiosmosis & oxygen (HL)',
        hlOnly: true,
        detail:
          'NADH and FADH₂ donate high-energy electrons to cristae carriers; released energy pumps H⁺ into the intermembrane space. Protons flow back through ATP synthase to phosphorylate ADP, while O₂ acts as the terminal electron acceptor forming water.',
      },
    ],
    workedExample: {
      scenario: 'Why does the Krebs cycle halt immediately in the absence of oxygen even though oxygen is not a direct reactant in the Krebs cycle?',
      analysis:
        'Without O₂ as the terminal electron acceptor, the electron transport chain backs up, NADH/FADH₂ cannot be oxidized back to NAD⁺/FAD, and Krebs dehydrogenases run out of electron carriers.',
    },
    markschemeChecklist: [
      'Never write "energy is created"—write "chemical energy is transferred to synthesize ATP".',
      'Locate every stage accurately: glycolysis (cytoplasm), link & Krebs (matrix), ETC/chemiosmosis (inner membrane/cristae).',
      'Specify oxygen’s exact role: terminal electron acceptor combining with electrons and H⁺ to form H₂O.',
    ],
    quickCheck: {
      question: 'Where does the proton gradient directly drive ATP synthesis during aerobic respiration?',
      options: [
        'Protons diffuse from the intermembrane space into the matrix through ATP synthase.',
        'Protons move from the cytoplasm directly out of the plasma membrane.',
        'Protons flow into the nucleus during glycolysis.',
      ],
      correctIndex: 0,
      explanation: 'Chemiosmosis harnesses H⁺ flowing down its electrochemical gradient across the inner mitochondrial membrane via ATP synthase.',
    },
  },
  {
    topicId: 'bio-3',
    subIndex: 2,
    title: 'C1.3 Photosynthesis',
    summary:
      'Chloroplasts capture red and blue photons to split water and generate ATP/NADPH, then fix atmospheric CO₂ into carbohydrates via the Calvin cycle.',
    concepts: [
      {
        heading: 'C1.3.1 Conversion of light to chemical energy',
        detail:
          'Photosynthesis transforms solar electromagnetic energy into stable chemical energy stored in carbon compounds, releasing O₂ as a byproduct from water photolysis and powering nearly all ecosystems.',
      },
      {
        heading: 'C1.3.2 Photosynthetic pigments & action vs. absorption spectra',
        detail:
          'Chlorophyll a, chlorophyll b, and accessory carotenoids absorb strongly in blue (~450 nm) and red (~660 nm) wavelengths while reflecting green light. The action spectrum (rate of photosynthesis) closely matches the combined absorption spectrum.',
      },
      {
        heading: 'C1.3.3 Separating leaf pigments by chromatography',
        detail:
          'Paper or thin-layer chromatography separates pigments by solubility in solvent and affinity for the stationary phase. Each pigment is identified by its Rf value = distance moved by pigment / distance moved by solvent front.',
      },
      {
        heading: 'C1.3.4 Limiting factors & FACE enrichment experiments',
        detail:
          'Light intensity, CO₂ concentration, and temperature limit photosynthetic rate depending on which is closest to its minimum. Free-Air CO₂ Enrichment (FACE) field trials test real-world crop and forest responses to elevated atmospheric CO₂.',
      },
      {
        heading: 'C1.3.5 Photosystems, photolysis & light-dependent reactions (HL)',
        hlOnly: true,
        detail:
          'In thylakoid membranes, Photosystem II absorbs light to excite electrons and splits H₂O (photolysis) into O₂, H⁺, and replacement electrons. Electron transport pumps H⁺ into the thylakoid lumen to synthesize ATP via chemiosmosis.',
      },
      {
        heading: 'C1.3.6 Photosystem I, NADPH & cyclic photophosphorylation (HL)',
        hlOnly: true,
        detail:
          'Electrons reach Photosystem I, get re-excited by light, and reduce NADP⁺ to NADPH (non-cyclic). When extra ATP is needed without NADPH, electrons cycle back to the cytochrome complex (cyclic photophosphorylation).',
      },
      {
        heading: 'C1.3.7 Light-independent Calvin cycle & RuBisCO (HL)',
        hlOnly: true,
        detail:
          'In the chloroplast stroma, the enzyme RuBisCO fixes CO₂ onto 5C RuBP to form 3C glycerate-3-phosphate (GP). ATP and NADPH reduce GP into triose phosphate (TP), which builds glucose and regenerates RuBP.',
      },
    ],
    workedExample: {
      scenario: 'A chlorophyll pigment travels 4.2 cm while the solvent front travels 7.0 cm on a chromatogram. Compute its Rf value.',
      analysis: 'Rf = 4.2 cm / 7.0 cm = 0.60 (dimensionless ratio always between 0 and 1).',
    },
    markschemeChecklist: [
      'State clearly that O₂ comes from photolysis of water, NOT from CO₂.',
      'Locate light-dependent reactions on thylakoid membranes and Calvin cycle in the stroma.',
      'Name RuBisCO, RuBP, GP (glycerate-3-phosphate), and TP (triose phosphate) in HL Calvin cycle answers.',
    ],
    quickCheck: {
      question: 'Where do the oxygen molecules released during photosynthesis directly originate?',
      options: [
        'Splitting of carbon dioxide inside the Calvin cycle',
        'Photolysis of water molecules at Photosystem II',
        'Breakdown of glucose in the chloroplast stroma',
      ],
      correctIndex: 1,
      explanation: 'Light energy at Photosystem II splits H₂O into 2 H⁺, 2 e⁻, and ½ O₂.',
    },
  },
  {
    topicId: 'bio-3',
    subIndex: 3,
    title: 'C2.1 Chemical signaling (HL)',
    summary:
      'Cells coordinate physiology across distances using ligands, specific receptors, bacterial quorum sensing, second-messenger cascades, and feedback loops.',
    concepts: [
      {
        heading: 'C2.1.1 Receptors, ligands & signaling specificity (HL)',
        hlOnly: true,
        detail:
          'A signaling molecule (ligand) triggers a cellular response only in target cells expressing a complementary receptor protein, enabling precise communication even when hormones circulate throughout the bloodstream.',
      },
      {
        heading: 'C2.1.2 Quorum sensing in bacterial populations (HL)',
        hlOnly: true,
        detail:
          'Bacteria such as Vibrio fischeri secrete autoinducer molecules; once population density crosses a threshold, autoinducer binding activates synchronized gene expression (such as bioluminescence or biofilm formation).',
      },
      {
        heading: 'C2.1.3 Chemical classes of animal hormones & neurotransmitters (HL)',
        hlOnly: true,
        detail:
          'Signaling molecules include hydrophilic peptides/amines (insulin, epinephrine, acetylcholine) and hydrophobic steroids (estradiol, testosterone, progesterone), whose solubility dictates where their receptors sit.',
      },
      {
        heading: 'C2.1.4 Transmembrane vs. intracellular receptors (HL)',
        hlOnly: true,
        detail:
          'Hydrophilic ligands cannot cross the bilayer and bind cell-surface transmembrane receptors (GPCRs, tyrosine kinases, ion channels). Hydrophobic steroids diffuse directly across the membrane to bind intracellular receptors that alter DNA transcription.',
      },
      {
        heading: 'C2.1.5 Epinephrine & insulin signal transduction cascades (HL)',
        hlOnly: true,
        detail:
          'Epinephrine binds a GPCR, activating adenylyl cyclase to produce cAMP (second messenger), amplifying a cascade that converts glycogen into glucose. Insulin binds a receptor tyrosine kinase, causing GLUT4 vesicles to fuse with the membrane for glucose uptake.',
      },
      {
        heading: 'C2.1.6 Positive & negative feedback in endocrine control (HL)',
        hlOnly: true,
        detail:
          'Negative feedback stabilizes physiological variables around a set point (e.g., thyroxine inhibiting TRH/TSH). Positive feedback amplifies a change until completion (e.g., oxytocin intensifying uterine contractions during childbirth).',
      },
    ],
    workedExample: {
      scenario: 'Why can a tiny nanomolar pulse of epinephrine mobilize millions of glucose molecules inside liver cells within seconds?',
      analysis:
        'Each activated GPCR activates multiple G-proteins and adenylyl cyclase enzymes, producing abundant cAMP that activates protein kinase cascades—providing massive signal amplification at each step.',
    },
    markschemeChecklist: [
      'Match ligand chemistry directly to receptor location (hydrophilic -> surface; steroid -> intracellular).',
      'Name cAMP as the second messenger in the epinephrine GPCR pathway.',
      'Explain how insulin triggers translocation of GLUT4 channels to muscle and adipose membranes.',
    ],
    quickCheck: {
      question: 'Why do steroid hormones like testosterone bind receptors inside the cytoplasm or nucleus rather than on the plasma membrane?',
      options: [
        'They are hydrophobic lipids that diffuse freely through the phospholipid bilayer.',
        'They are too large to fit on extracellular membrane proteins.',
        'They are actively imported by voltage-gated sodium channels.',
      ],
      correctIndex: 0,
      explanation: 'Non-polar steroids cross the hydrophobic membrane core directly and act with intracellular receptors to regulate gene transcription.',
    },
  },
  {
    topicId: 'bio-3',
    subIndex: 4,
    title: 'C2.2 Neural signaling',
    summary:
      'Neurons transmit rapid electrical action potentials along myelinated axons and convert them into chemical neurotransmitter signals across synapses.',
    concepts: [
      {
        heading: 'C2.2.1 Neuron anatomy & resting membrane potential',
        detail:
          'Neurons carry impulses from dendrites through the cell body and along an axon. At rest (−70 mV inside), the Na⁺/K⁺ pump exports 3 Na⁺ per 2 K⁺ imported while leak K⁺ channels keep the cytoplasm negatively charged.',
      },
      {
        heading: 'C2.2.2 Action potentials: depolarization & repolarization',
        detail:
          'If stimulation crosses threshold (−55 mV), voltage-gated Na⁺ channels fly open and Na⁺ rushes in (depolarization to +30 mV). Then Na⁺ channels inactivate and voltage-gated K⁺ channels open, letting K⁺ exit (repolarization and brief hyperpolarization).',
      },
      {
        heading: 'C2.2.3 Myelination, axon diameter & saltatory conduction',
        detail:
          'Wider axons have lower internal resistance. Schwann cells wrap vertebrate axons in insulating myelin sheaths so action potentials jump rapidly between Nodes of Ranvier (saltatory conduction), accelerating speed up to 100 m/s.',
      },
      {
        heading: 'C2.2.4 Synaptic transmission & acetylcholine',
        detail:
          'Arriving impulses open presynaptic voltage-gated Ca²⁺ channels; Ca²⁺ influx triggers exocytosis of neurotransmitter (e.g., acetylcholine) across the synaptic cleft to bind postsynaptic ligand-gated Na⁺ channels. Acetylcholinesterase then breaks down ACh to reset the synapse.',
      },
      {
        heading: 'C2.2.5 Oscilloscope traces & the refractory period (HL)',
        hlOnly: true,
        detail:
          'Following depolarization, inactivated Na⁺ channels create a brief refractory period during which the axon cannot refire. This guarantees impulses travel strictly in one direction and caps maximum firing frequency.',
      },
      {
        heading: 'C2.2.6 Excitatory/inhibitory synapses & summation (HL)',
        hlOnly: true,
        detail:
          'Excitatory neurotransmitters (ACh, glutamate) open Na⁺ channels (EPSP), while inhibitory ones (GABA) open Cl⁻ or K⁺ channels (IPSP). The postsynaptic neuron sums temporal and spatial inputs at the axon hillock to decide whether to cross threshold.',
      },
      {
        heading: 'C2.2.7 Pain receptors, anesthetics & consciousness (HL)',
        hlOnly: true,
        detail:
          'Nociceptors detect tissue-damaging heat, acid, or pressure via specialized ion channels. Local anesthetics block voltage-gated Na⁺ channels to halt pain signals, while consciousness emerges from integrated neural network activity.',
      },
    ],
    workedExample: {
      scenario: 'How do neonicotinoid insecticides paralyze insects without harming mammals at the same dose?',
      analysis:
        'Neonicotinoids bind irreversibly to insect acetylcholine receptors (which cannot be cleared by acetylcholinesterase), causing continuous overstimulation and paralysis while having much lower affinity for mammalian receptors.',
    },
    markschemeChecklist: [
      'Cite exact voltages: resting −70 mV, threshold −55 mV, peak ~+30 mV.',
      'Clearly separate voltage-gated channels (axon/presynaptic Ca²⁺) from ligand-gated channels (postsynaptic membrane).',
      'Explain why saltatory conduction saves ATP as well as increasing velocity.',
    ],
    quickCheck: {
      question: 'Which ion event directly causes the sharp upward depolarization phase of an action potential?',
      options: [
        'Opening of voltage-gated Na⁺ channels allowing Na⁺ to rush into the axon',
        'Opening of voltage-gated K⁺ channels allowing K⁺ to rush out',
        'Active pumping of Ca²⁺ out of the axon hillock',
      ],
      correctIndex: 0,
      explanation: 'Rapid inward diffusion of positive Na⁺ ions reverses membrane polarity from −70 mV to approximately +30 mV.',
    },
  },
  {
    topicId: 'bio-3',
    subIndex: 5,
    title: 'C3.1 Integration of body systems',
    summary:
      'Nervous and endocrine pathways integrate organs into emergent self-regulating systems in animals, paralleled by phytohormone tropisms in plants.',
    concepts: [
      {
        heading: 'C3.1.1 Emergent properties & nervous/endocrine coordination',
        detail:
          'Integrating cells into tissues, organs, and systems produces emergent capabilities (like cognition and locomotion). Nervous signals act fast and locally; endocrine hormones act slower but sustain widespread body-wide effects.',
      },
      {
        heading: 'C3.1.2 Reflex arcs & spinal cord processing',
        detail:
          'Pain-withdrawal reflexes route signals from receptor → sensory neuron → spinal relay neuron → motor neuron → effector muscle, protecting tissues before conscious brain processing occurs.',
      },
      {
        heading: 'C3.1.3 Brain regions: cerebrum, cerebellum & medulla',
        detail:
          'The cerebral hemispheres govern conscious thought and memory, the cerebellum coordinates balance and fine motor timing, and the medulla oblongata automatically regulates heart rate, blood pressure, and breathing.',
      },
      {
        heading: 'C3.1.4 Hypothalamus, pituitary, melatonin & epinephrine',
        detail:
          'The hypothalamus links nervous perception to the pituitary gland’s hormone output. The pineal gland secretes melatonin in darkness to set circadian sleep cycles, while adrenal epinephrine drives fight-or-flight responses.',
      },
      {
        heading: 'C3.1.5 Baroreceptors, chemoreceptors & heart/breathing control',
        detail:
          'Blood pH drops when exercise raises CO₂; chemoreceptors signal the medulla to increase ventilation and sympathetic cardiac output. Baroreceptors monitor arterial blood pressure to balance sympathetic and parasympathetic tone.',
      },
      {
        heading: 'C3.1.6 Plant phototropism & auxin efflux pumps (HL)',
        hlOnly: true,
        detail:
          'Blue light detected by phototropins redistributes PIN3 auxin efflux pumps to shift auxin (IAA) to the shaded side of a shoot. Auxin activates proton pumps that acidify and loosen cell walls, causing shaded cells to elongate and bend the stem toward light.',
      },
      {
        heading: 'C3.1.7 Phytohormones: cytokinins, gibberellins & ethylene (HL)',
        hlOnly: true,
        detail:
          'Auxin-to-cytokinin ratios coordinate root vs. shoot growth. Ethylene gas triggers fruit ripening via positive feedback—ripening fruit releases more ethylene, synchronizing ripening across neighboring fruits.',
      },
    ],
    workedExample: {
      scenario: 'Trace why breathing rate stays elevated immediately after finishing an intense sprint.',
      analysis:
        'Accumulated blood CO₂ and lactic acid lower blood pH, stimulating aortic/carotid and medullary chemoreceptors to maintain rapid diaphragm and intercostal contraction until blood pH returns to 7.4.',
    },
    markschemeChecklist: [
      'Order the 5 reflex arc components accurately: receptor -> sensory -> relay -> motor -> effector.',
      'Explain phototropism via cell ELONGATION (acid growth hypothesis), not cell division.',
      'Identify ethylene fruit ripening as a classic plant positive feedback loop.',
    ],
    quickCheck: {
      question: 'Which brain structure automatically increases heart rate and ventilation when blood CO₂ rises?',
      options: ['Cerebellum', 'Medulla oblongata', 'Pineal gland'],
      correctIndex: 1,
      explanation: 'Chemoreceptor signals feed directly into the medulla oblongata’s cardiovascular and respiratory control centers.',
    },
  },
  {
    topicId: 'bio-3',
    subIndex: 6,
    title: 'C3.2 Defense against disease',
    summary:
      'Layered physical barriers, innate phagocytes, adaptive B/T lymphocytes, vaccines, and antibiotics protect organisms against infectious pathogens.',
    concepts: [
      {
        heading: 'C3.2.1 Pathogens & primary physical/chemical barriers',
        detail:
          'Pathogens (bacteria, viruses, fungi, protists) cause infectious disease. Intact skin (keratin + acidic sebum) and mucous membranes (trapping mucus + lysozyme) block initial entry.',
      },
      {
        heading: 'C3.2.2 Blood clotting cascade at wound sites',
        detail:
          'Damaged vessels and platelets release clotting factors that convert prothrombin into thrombin; thrombin catalyzes soluble fibrinogen into insoluble fibrin meshwork that traps blood cells to seal wounds.',
      },
      {
        heading: 'C3.2.3 Innate immunity & phagocytic white blood cells',
        detail:
          'Innate immunity reacts non-specifically and immediately. Phagocytes (macrophages and neutrophils) squeeze out of capillaries, engulf pathogens by endocytosis, digest them with lysosomes, and present antigens.',
      },
      {
        heading: 'C3.2.4 Adaptive immunity: helper T cells, B cells & antibodies',
        detail:
          'Macrophages present antigens to complementary helper T cells, which activate matching B lymphocytes to undergo clonal expansion into antibody-secreting plasma cells and long-lived memory cells.',
      },
      {
        heading: 'C3.2.5 HIV transmission & progression to AIDS',
        detail:
          'HIV selectively infects and destroys helper T lymphocytes (CD4⁺ cells). As helper T counts plummet, B-cell activation and antibody production collapse, leaving patients vulnerable to opportunistic infections (AIDS).',
      },
      {
        heading: 'C3.2.6 Antibiotics & evolution of antibiotic resistance',
        detail:
          'Antibiotics block bacterial-specific structures (70S ribosomes, peptidoglycan cell walls) and have ZERO effect on viruses. Overuse selects for resistant mutants (e.g., MRSA) that multiply unchecked.',
      },
      {
        heading: 'C3.2.7 Vaccination, memory cells & herd immunity',
        detail:
          'Vaccines introduce harmless pathogen antigens (or mRNA encoding them) to generate primary memory B/T cells. Upon real infection, a faster, larger secondary antibody response clears the pathogen; high vaccination coverage establishes herd immunity.',
      },
    ],
    workedExample: {
      scenario: 'Why do doctors refuse to prescribe penicillin for viral influenza infections?',
      analysis:
        'Penicillin inhibits bacterial cell-wall cross-linking; viruses have no cell walls or independent metabolism, so penicillin cannot harm the virus and only selects for resistant commensal bacteria.',
    },
    markschemeChecklist: [
      'Write the exact clotting cascade: clotting factors -> prothrombin to thrombin -> fibrinogen to fibrin.',
      'Connect helper T cells explicitly to activating B-cell clonal selection.',
      'Distinguish primary immune response (slow, low peak) from secondary memory response (rapid, high antibody peak).',
    ],
    quickCheck: {
      question: 'Which enzyme converts soluble fibrinogen into insoluble fibrin threads during blood clotting?',
      options: ['Lysozyme', 'Thrombin', 'Amylase'],
      correctIndex: 1,
      explanation: 'Activated thrombin cleaves soluble plasma fibrinogen into insoluble fibrin polymers that form the clot mesh.',
    },
  },
  {
    topicId: 'bio-3',
    subIndex: 7,
    title: 'C4.1 Populations and communities',
    summary:
      'Population sizes fluctuate under carrying capacity limits, interspecific competition, mutualism, predation cycles, and invasive species disruption.',
    concepts: [
      {
        heading: 'C4.1.1 Estimating population size: quadrats & capture-mark-recapture',
        detail:
          'Sessile organisms are sampled randomly with quadrats; motile animals use the Lincoln Index: N = (M × n) / m, assuming marks do not affect survival, no migration occurs, and marked individuals mix randomly.',
      },
      {
        heading: 'C4.1.2 Exponential growth, carrying capacity (K) & sigmoid curves',
        detail:
          'Unconstrained populations grow exponentially until resource limits slow growth (transition phase) and births balance deaths at the environment’s carrying capacity (K), forming an S-shaped sigmoid curve.',
      },
      {
        heading: 'C4.1.3 Density-dependent vs. density-independent factors',
        detail:
          'Density-dependent factors (competition, disease, predation) intensify as crowding rises, providing negative feedback around K. Density-independent factors (wildfires, droughts, frosts) kill regardless of population size.',
      },
      {
        heading: 'C4.1.4 Community interactions: competition, herbivory & mutualism',
        detail:
          'Communities combine all interacting populations in a habitat. Mutualism benefits both partners—such as root nodules (Rhizobium), mycorrhizal fungi, and coral-zooxanthellae symbioses.',
      },
      {
        heading: 'C4.1.5 Predator-prey cycles & allelopathy',
        detail:
          'Predator populations (e.g., Canadian lynx) lag behind prey cycles (snowshoe hare) due to time-delayed negative feedback. Some plants and microbes practice allelopathy, secreting chemicals (like penicillin) to suppress nearby competitors.',
      },
      {
        heading: 'C4.1.6 Invasive species & top-down vs. bottom-up control',
        detail:
          'Endemic species evolve locally, whereas invasive alien species lack natural predators and outcompete natives. Communities are shaped by bottom-up nutrient supply and top-down predator cascades.',
      },
    ],
    workedExample: {
      scenario: 'Researchers mark 40 beetles, release them, and later recapture 50 beetles of which 8 are marked. Estimate total population size.',
      analysis: 'Using the Lincoln Index: N = (40 × 50) / 8 = 2000 / 8 = 250 beetles.',
    },
    markschemeChecklist: [
      'State three assumptions of the Lincoln Index when evaluating population estimates.',
      'Use chi-squared contingency tests to evaluate whether two species associate positively or negatively in quadrats.',
      'Give one named mutualism example explaining what EACH partner supplies.',
    ],
    quickCheck: {
      question: 'In a classic lynx-and-hare predator-prey cycle, why does the lynx peak occur slightly AFTER the hare peak?',
      options: [
        'Lynx reproduction increases only after abundant hare prey boosts survival, creating a time lag.',
        'Hares eat lynx during winter months.',
        'Lynx only reproduce during solar eclipses.',
      ],
      correctIndex: 0,
      explanation: 'Predator population growth responds with a generational delay to surges and crashes in prey availability.',
    },
  },
  {
    topicId: 'bio-3',
    subIndex: 8,
    title: 'C4.2 Transfers of energy and matter',
    summary:
      'Ecosystems are open to continuous sunlight energy flow that dissipates as heat across trophic levels, while chemical elements like carbon cycle continuously.',
    concepts: [
      {
        heading: 'C4.2.1 Ecosystems as open systems & primary energy sources',
        detail:
          'Ecosystems exchange both energy and matter with surroundings. Sunlight powers nearly all food webs via photoautotrophs, while deep-sea vent chemoautotrophs oxidize inorganic compounds like H₂S.',
      },
      {
        heading: 'C4.2.2 Food chains, food webs & trophic levels',
        detail:
          'Arrows in food webs always point in the direction of energy and biomass transfer (from eaten to eater). Omnivores often feed across multiple trophic levels simultaneously.',
      },
      {
        heading: 'C4.2.3 Pyramids of energy & the ~10% transfer efficiency rule',
        detail:
          'Only ~10% of energy passes from one trophic level to the next because ~90% is lost as cellular respiration heat, uneaten biomass, or undigested feces. This strictly limits food chain length to 4–5 levels.',
      },
      {
        heading: 'C4.2.4 Carbon cycle pools, fluxes & fossilization',
        detail:
          'Carbon moves between atmosphere, oceans, biomass, and lithosphere via photosynthesis (sink), respiration/combustion (sources), and incomplete anaerobic decomposition forming peat, coal, oil, and limestone.',
      },
      {
        heading: 'C4.2.5 Keeling curve & nutrient recycling by decomposers',
        detail:
          'The Keeling curve reveals both a steady upward CO₂ trend from fossil fuels and an annual sawtooth oscillation driven by Northern Hemisphere summer photosynthesis vs. winter respiration. Saprotrophs recycle finite mineral nutrients.',
      },
    ],
    workedExample: {
      scenario: 'Why are pyramids of energy ALWAYS stepped and upright, whereas pyramids of numbers can be inverted?',
      analysis:
        'A single large tree can support thousands of insects (inverted numbers), but energy is measured per unit area per year (kJ m⁻² yr⁻¹) and thermodynamic losses forbid higher trophic levels from holding more energy than lower ones.',
    },
    markschemeChecklist: [
      'Always label pyramid of energy units accurately: kJ m⁻² yr⁻¹.',
      'State clearly that energy FLOWS (non-cyclic, lost as heat) while matter CYCLES.',
      'Explain BOTH the upward trend and annual seasonal oscillation of the Keeling curve.',
    ],
    quickCheck: {
      question: 'What explains the regular yearly up-and-down sawtooth wiggle on the Mauna Loa Keeling curve?',
      options: [
        'Seasonal Northern Hemisphere vegetation absorbing CO₂ in summer and releasing CO₂ in winter',
        'Earth moving closer to the Sun every July',
        'Oceans freezing completely every winter',
      ],
      correctIndex: 0,
      explanation: 'Because the Northern Hemisphere holds more landmass and forests, summer photosynthesis pulls atmospheric CO₂ down before autumn/winter respiration lifts it.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // THEME D: CONTINUITY & CHANGE (12 sections · 63 subtopics)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bio-4',
    subIndex: 0,
    title: 'D1.1 DNA replication',
    summary:
      'Semi-conservative DNA replication copies genomes with extraordinary accuracy via helicase, polymerases, and Okazaki synthesis, harnessed in vitro by PCR and gel electrophoresis.',
    concepts: [
      {
        heading: 'D1.1.1 Semi-conservative replication & Meselson–Stahl',
        detail:
          'Each daughter DNA helix retains one original parental template strand paired with one newly synthesized strand. Meselson and Stahl proved this using ¹⁵N and ¹⁴N density-gradient centrifugation, showing an intermediate hybrid band after one generation.',
      },
      {
        heading: 'D1.1.2 Roles of helicase & DNA polymerase',
        detail:
          'Helicase unwinds the double helix by breaking hydrogen bonds between complementary bases. DNA polymerase aligns free complementary deoxyribonucleoside triphosphates (A–T, C–G) and catalyzes phosphodiester bonds along the new strand.',
      },
      {
        heading: 'D1.1.3 Polymerase Chain Reaction (PCR)',
        detail:
          'PCR amplifies tiny DNA samples exponentially through repeated thermal cycles: denaturation (~95 °C), primer annealing (~55 °C), and extension (~72 °C) using heat-stable Taq DNA polymerase from Thermus aquaticus.',
      },
      {
        heading: 'D1.1.4 Gel electrophoresis & DNA profiling',
        detail:
          'Negatively charged DNA fragments migrate toward the positive electrode through an agarose gel sieve; shorter fragments travel faster and farther, separating tandem repeat bands for forensic and paternity profiling.',
      },
      {
        heading: 'D1.1.5 Leading vs. lagging strand & Okazaki fragments (HL)',
        hlOnly: true,
        detail:
          'Because DNA polymerase only adds nucleotides to a 3′ end (5′→3′ synthesis), the leading strand builds continuously toward the replication fork while the lagging strand builds discontinuously away from it in short Okazaki fragments.',
      },
      {
        heading: 'D1.1.6 Primase, DNA ligase & proofreading accuracy (HL)',
        hlOnly: true,
        detail:
          'RNA primase lays short RNA primers to start DNA polymerase III; DNA polymerase I replaces RNA primers with DNA; DNA ligase seals sugar-phosphate nicks. Proofreading exonuclease activity keeps error rates near 1 in 10⁹ bases.',
      },
    ],
    workedExample: {
      scenario: 'Why is Taq polymerase essential in PCR instead of human DNA polymerase?',
      analysis:
        'PCR requires heating DNA to ~95 °C every cycle to separate strands; human DNA polymerase would irreversibly denature, whereas thermophilic Taq polymerase remains active across dozens of thermal cycles.',
    },
    markschemeChecklist: [
      'Specify that DNA polymerase always synthesizes in the 5′→3′ direction while reading the template 3′→5′.',
      'Name the three PCR temperatures/stages: denaturation, annealing, extension.',
      'Distinguish DNA Pol III (main synthesis), DNA Pol I (primer replacement), primase, and ligase (HL).',
    ],
    quickCheck: {
      question: 'Why must the lagging strand be synthesized discontinuously as Okazaki fragments?',
      options: [
        'Helicase only unwinds one strand of DNA at a time.',
        'DNA strands are antiparallel and DNA polymerase can only synthesize in the 5′→3′ direction.',
        'Lagging strands contain uracil instead of thymine.',
      ],
      correctIndex: 1,
      explanation: 'Because the lagging template runs 5′→3′ toward the fork, polymerase must move away from the fork in short 5′→3′ segments.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 1,
    title: 'D1.2 Protein synthesis',
    summary:
      'Genetic instructions flow from DNA to mRNA (transcription) and from mRNA codons to folded polypeptides at ribosomes (translation) via a universal degenerate code.',
    concepts: [
      {
        heading: 'D1.2.1 Transcription by RNA polymerase',
        detail:
          'RNA polymerase binds a gene promoter, unwinds a short DNA section, reads the antisense (template) strand, and builds a complementary single-stranded mRNA copy using uracil (U) in place of thymine (T).',
      },
      {
        heading: 'D1.2.2 Universal & degenerate genetic code',
        detail:
          'Every three mRNA bases form a codon specifying one amino acid (or START AUG / STOP UAA, UAG, UGA). The code is universal across nearly all life (supporting common ancestry) and degenerate (multiple codons encode one amino acid, buffering silent mutations).',
      },
      {
        heading: 'D1.2.3 Translation at ribosomes & tRNA anticodons',
        detail:
          'Ribosomes bind mRNA and step codon by codon: tRNA molecules carrying specific amino acids pair their complementary anticodons to mRNA codons while the ribosome catalyzes peptide bonds to elongate the polypeptide.',
      },
      {
        heading: 'D1.2.4 Complementary base pairing in gene expression',
        detail:
          'Hydrogen-bonded complementary base pairing governs fidelity twice: DNA template to mRNA during transcription, and mRNA codon to tRNA anticodon during translation.',
      },
      {
        heading: 'D1.2.5 Directionality & post-transcriptional splicing (HL)',
        hlOnly: true,
        detail:
          'Eukaryotic pre-mRNA receives a 5′ cap and 3′ poly-A tail, and spliceosomes remove non-coding introns while joining exons. Alternative splicing allows one gene to produce multiple distinct protein isoforms.',
      },
      {
        heading: 'D1.2.6 tRNA-activating enzymes & polysomes (HL)',
        hlOnly: true,
        detail:
          'Aminoacyl-tRNA synthetases use ATP to charge each tRNA with its exact amino acid. Multiple ribosomes simultaneously translate one mRNA strand in a polysome (coupled with transcription in prokaryotes) to rapidly boost protein yield.',
      },
      {
        heading: 'D1.2.7 Post-translational modification & proteasomes (HL)',
        hlOnly: true,
        detail:
          'Polypeptides may undergo cleavage (e.g., proinsulin to active insulin) or chemical tagging before becoming functional. Damaged or obsolete proteins are tagged with ubiquitin and recycled into amino acids by proteasomes.',
      },
    ],
    workedExample: {
      scenario: 'A DNA antisense template reads 3′-TAC GGA CCT-5′. Deduce the mRNA sequence and tRNA anticodons.',
      analysis: 'mRNA (5′→3′): 5′-AUG CCU GGA-3′. Matching tRNA anticodons: UAC, GGA, CCU.',
    },
    markschemeChecklist: [
      'Always read the genetic code table from mRNA CODONS (never DNA or tRNA anticodons).',
      'Distinguish antisense (template, transcribed) from sense (coding, matches mRNA except T/U) strands.',
      'Explain how alternative splicing allows ~20,000 human genes to encode >100,000 proteins (HL).',
    ],
    quickCheck: {
      question: 'What does it mean that the genetic code is "degenerate"?',
      options: [
        'It mutates rapidly over a single cell cycle.',
        'Multiple different codons can specify the exact same amino acid.',
        'Each codon codes for three different amino acids randomly.',
      ],
      correctIndex: 1,
      explanation: 'With 64 possible codons and 20 amino acids, redundancy means many third-base substitutions remain silent.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 2,
    title: 'D1.3 Mutation and gene editing',
    summary:
      'Random DNA sequence changes generate new alleles—sometimes neutral, sometimes harmful, sometimes beneficial—while CRISPR-Cas9 lets scientists edit genes with pinpoint accuracy.',
    concepts: [
      {
        heading: 'D1.3.1 Point substitutions, insertions & deletions',
        detail:
          'Base substitutions can be silent (same amino acid), missense (different amino acid, e.g., sickle cell HbS), or nonsense (premature stop codon). Insertions or deletions not divisible by 3 cause devastating frameshifts downstream.',
      },
      {
        heading: 'D1.3.2 Causes of mutation & somatic vs. germ-line effects',
        detail:
          'Mutations arise spontaneously during DNA replication errors or from mutagens (ionizing radiation, UV light, chemical carcinogens). Only germ-line mutations in gametes are inherited by offspring; somatic mutations affect only the individual.',
      },
      {
        heading: 'D1.3.3 Mutation as the ultimate source of genetic variation',
        detail:
          'Although most functional mutations are neutral or deleterious, rare beneficial mutations create brand-new alleles upon which natural selection acts to drive evolutionary adaptation.',
      },
      {
        heading: 'D1.3.4 Gene knockout & CRISPR-Cas9 genome editing (HL)',
        hlOnly: true,
        detail:
          'Gene knockouts intentionally disable a gene in model organisms to discover its function. CRISPR-Cas9 pairs a programmable guide RNA (gRNA) with the Cas9 endonuclease to cut DNA at an exact target sequence for deletion or precision repair.',
      },
      {
        heading: 'D1.3.5 Conserved & highly conserved sequences (HL)',
        hlOnly: true,
        detail:
          'Essential genes (such as rRNA, histone, and Hox developmental genes) remain nearly identical across distant species because purifying selection eliminates individuals carrying harmful mutations in these critical sequences.',
      },
    ],
    workedExample: {
      scenario: 'Why is a single-base deletion near the start of a gene usually far more damaging than a single-base substitution?',
      analysis:
        'A deletion shifts the triplet reading frame for every downstream codon (frameshift), altering nearly every subsequent amino acid and often creating an early stop codon, whereas a substitution affects at most one codon.',
    },
    markschemeChecklist: [
      'Clarify that mutations are RANDOM—organisms do NOT mutate "in order to" adapt.',
      'Explain why germ-line mutations are heritable while somatic mutations are not.',
      'Name both components of CRISPR: guide RNA (target recognition) and Cas9 (DNA cleavage).',
    ],
    quickCheck: {
      question: 'In CRISPR-Cas9 gene editing, what directs the Cas9 nuclease to the exact target locus on a chromosome?',
      options: [
        'A complementary programmable guide RNA (gRNA) sequence',
        'Random thermal motion inside the nucleus',
        'A histone H1 linker protein',
      ],
      correctIndex: 0,
      explanation: 'Base pairing between the engineered guide RNA and target DNA positions Cas9 precisely where cutting is needed.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 3,
    title: 'D2.1 Cell and nuclear division',
    summary:
      'Mitosis produces genetically identical diploid cells for growth and repair, meiosis generates varied haploid gametes, and cyclin checkpoints guard against uncontrolled tumor division.',
    concepts: [
      {
        heading: 'D2.1.1 Mitosis phases & equal cytokinesis',
        detail:
          'Mitosis segregates sister chromatids cleanly through Prophase, Metaphase, Anaphase, and Telophase to produce two genetically identical nuclei. Cytokinesis divides cytoplasm via a cleavage furrow in animals or a vesicle-built cell plate in plants.',
      },
      {
        heading: 'D2.1.2 Meiosis, crossing over & random orientation',
        detail:
          'Meiosis halves chromosome number from diploid (2n) to haploid (n) across two divisions. Crossing over between non-sister chromatids in Prophase I and random orientation of homologous pairs in Metaphase I create vast genetic variation.',
      },
      {
        heading: 'D2.1.3 Non-disjunction & Down syndrome (Trisomy 21)',
        detail:
          'Failure of homologous chromosomes (Anaphase I) or sister chromatids (Anaphase II) to separate produces gametes with extra or missing chromosomes. Fertilization of a disomic chromosome-21 egg yields Trisomy 21 (Down syndrome).',
      },
      {
        heading: 'D2.1.4 Interphase & the eukaryotic cell cycle',
        detail:
          'Cells spend ~90% of their life in Interphase: G1 (growth, organelle duplication, transcription), S phase (semi-conservative DNA replication), and G2 (final preparations for M phase).',
      },
      {
        heading: 'D2.1.5 Cyclins, CDKs & cell-cycle checkpoints (HL)',
        hlOnly: true,
        detail:
          'Four cyclin classes rise and fall sequentially, binding cyclin-dependent kinases (CDKs) to phosphorylate target proteins and trigger transitions across G1, G2, and M checkpoints only when DNA is undamaged.',
      },
      {
        heading: 'D2.1.6 Proto-oncogenes, tumor suppressors & mitotic index (HL)',
        hlOnly: true,
        detail:
          'Gain-of-function mutations turn proto-oncogenes into oncogenes; loss-of-function mutations disable tumor suppressors (like p53), allowing unchecked division and metastasis. Mitotic index = cells in mitosis / total cells observed.',
      },
    ],
    workedExample: {
      scenario: 'A tissue biopsy shows 28 cells in visible mitosis out of 200 cells counted. Calculate the mitotic index and interpret it.',
      analysis:
        'Mitotic index = 28 / 200 = 0.14 (14%). An abnormally elevated mitotic index compared with healthy adjacent tissue suggests rapid tumor proliferation.',
    },
    markschemeChecklist: [
      'State that homologous chromosomes separate in Meiosis I while sister chromatids separate in Meiosis II (and Mitosis).',
      'Contrast animal cytokinesis (actin-myosin contractile ring) with plant cytokinesis (Golgi vesicles forming cell plate).',
      'Link rising maternal age statistically to increased risk of meiotic non-disjunction.',
    ],
    quickCheck: {
      question: 'During which exact stage of meiosis does crossing over exchange alleles between non-sister chromatids?',
      options: ['Prophase I', 'Metaphase II', 'Anaphase II'],
      correctIndex: 0,
      explanation: 'Homologous chromosomes synapse into bivalents during Prophase I, forming chiasmata where DNA segments swap.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 4,
    title: 'D2.2 Gene expression (HL)',
    summary:
      'Epigenetic chemical tags and transcription factors determine which genes are active in each cell type without changing the underlying DNA base sequence.',
    concepts: [
      {
        heading: 'D2.2.1 Regulation of transcription: promoters & transcription factors (HL)',
        hlOnly: true,
        detail:
          'Gene expression is controlled primarily at transcription initiation: activator or repressor transcription factors bind enhancers and promoters to recruit or block RNA polymerase.',
      },
      {
        heading: 'D2.2.2 DNA methylation & histone acetylation (HL)',
        hlOnly: true,
        detail:
          'Adding methyl groups directly to DNA cytosine bases generally condenses chromatin and silences transcription. Adding acetyl groups to histone tails neutralizes positive charge, loosening DNA coiling and activating transcription.',
      },
      {
        heading: 'D2.2.3 Epigenetic inheritance across cell divisions (HL)',
        hlOnly: true,
        detail:
          'Epigenetic tags persist through mitosis so liver cells divide into liver cells, and occasional tags escape reprogramming during gamete formation to influence offspring phenotypes without altering DNA sequence.',
      },
      {
        heading: 'D2.2.4 Monozygotic twin studies & epigenomic divergence (HL)',
        hlOnly: true,
        detail:
          'Identical twins share 100% identical DNA sequences yet accumulate diverging DNA methylation patterns with age due to distinct diets, stress, and lifestyles—explaining why one twin may develop a disease while the other does not.',
      },
      {
        heading: 'D2.2.5 External environmental triggers & gene regulation (HL)',
        hlOnly: true,
        detail:
          'External signals—such as lactose activating the bacterial lac operon, temperature setting reptile sex, or air pollution altering methylation—dynamically adjust gene expression to match environmental demands.',
      },
    ],
    workedExample: {
      scenario: 'Explain how histone acetylation increases the rate of transcription of a target gene.',
      analysis:
        'Acetyl groups neutralize positive charges on histone tails, weakening electrostatic attraction to negatively charged DNA phosphate backbones so chromatin opens (euchromatin) for RNA polymerase binding.',
    },
    markschemeChecklist: [
      'Emphasize that epigenetics alters gene EXPRESSION without modifying the underlying DNA base sequence.',
      'Pair DNA methylation -> generally silences; histone acetylation -> opens chromatin and activates.',
      'Use monozygotic twins as direct evidence for environmental reshaping of the epigenome.',
    ],
    quickCheck: {
      question: 'How does increased histone acetylation typically affect nearby genes?',
      options: [
        'Loosens DNA wrapping around histones, making genes easier to transcribe',
        'Permanently deletes exons from the chromosome',
        'Tightly condenses chromatin to silence transcription',
      ],
      correctIndex: 0,
      explanation: 'Acetylation reduces positive charge on histone tails, relaxing nucleosome packing so transcription factors and RNA polymerase can bind.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 5,
    title: 'D2.3 Water potential',
    summary:
      'Water always diffuses passively from higher (less negative) to lower (more negative) water potential, governing turgor in plants and osmotic survival in animals.',
    concepts: [
      {
        heading: 'D2.3.1 Solvation shells & free water movement',
        detail:
          'Polar water molecules cluster around dissolved solute ions and molecules, reducing the kinetic freedom of water and lowering its potential energy relative to pure water (defined as 0 kPa).',
      },
      {
        heading: 'D2.3.2 Osmosis in plant & animal cells',
        detail:
          'In hypotonic solutions, animal cells swell and burst (lysis), while rigid cellulose walls allow plant cells to become firm (turgid). In hypertonic solutions, animal cells shrivel (crenation) and plant protoplasts pull away from cell walls (plasmolysis).',
      },
      {
        heading: 'D2.3.3 Isotonic medical solutions & organ preservation',
        detail:
          'Intravenous drips and transplant organ baths use isotonic saline (matched osmolarity to human plasma ~300 mOsm) so net water movement is zero and patient cells neither lyse nor crenate.',
      },
      {
        heading: 'D2.3.4 Water potential equation: Ψw = Ψs + Ψp (HL)',
        hlOnly: true,
        detail:
          'Total water potential equals solute potential (Ψs, always ≤ 0 as solutes lower potential) plus pressure potential (Ψp, positive hydrostatic turgor inside walled cells or negative tension in xylem). Water moves from higher Ψw to lower Ψw.',
      },
      {
        heading: 'D2.3.5 Dynamic turgor, incipient plasmolysis & wilting (HL)',
        hlOnly: true,
        detail:
          'At equilibrium inside a turgid plant cell, outward wall pressure raises Ψp until Ψw equals the surrounding solution. When water loss drops Ψp to 0, cells lose turgor and herbaceous stems wilt.',
      },
    ],
    workedExample: {
      scenario: 'A plant cell has Ψs = −800 kPa and Ψp = +300 kPa. It is placed in a sucrose bath with Ψs = −400 kPa (open beaker, Ψp = 0). Predict net water flow.',
      analysis:
        'Cell Ψw = −800 + 300 = −500 kPa. Bath Ψw = −400 kPa. Since −400 kPa > −500 kPa, water moves INTO the cell until cell Ψp rises to +400 kPa.',
    },
    markschemeChecklist: [
      'Remember pure water at atmospheric pressure has Ψw = 0; adding solutes makes Ψs MORE negative.',
      'Always compare total Ψw (not just Ψs) to predict direction of net water flow.',
      'Contrast lysis/crenation (animal) with turgidity/plasmolysis (plant).',
    ],
    quickCheck: {
      question: 'Cell A has Ψw = −250 kPa and adjacent Cell B has Ψw = −600 kPa. Which direction will water move by osmosis?',
      options: [
        'From Cell A to Cell B (higher/less negative to lower/more negative water potential)',
        'From Cell B to Cell A',
        'No net movement occurs because both values are negative',
      ],
      correctIndex: 0,
      explanation: '−250 kPa is higher than −600 kPa, so water diffuses down its water potential gradient from Cell A into Cell B.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 6,
    title: 'D3.1 Reproduction',
    summary:
      'Sexual reproduction fuses haploid gametes to fuel genetic diversity, coordinated by reproductive hormones in mammals and pollination/germination mechanisms in flowering plants.',
    concepts: [
      {
        heading: 'D3.1.1 Asexual vs. sexual reproduction trade-offs',
        detail:
          'Asexual reproduction clones well-adapted genotypes rapidly without needing a mate, but leaves populations vulnerable to new diseases. Sexual reproduction costs time and energy yet generates adaptive genetic diversity.',
      },
      {
        heading: 'D3.1.2 Human reproductive anatomy & menstrual cycle hormones',
        detail:
          'FSH stimulates follicle maturation and estrogen secretion; estrogen thickens the endometrium and triggers an LH surge causing ovulation; the corpus luteum secretes progesterone to maintain the uterine lining.',
      },
      {
        heading: 'D3.1.3 Fertilization & in vitro fertilization (IVF)',
        detail:
          'Fertilization merges haploid sperm and egg nuclei into a diploid zygote. IVF uses synthetic hormone injections to superovulate follicles, fertilizes eggs externally, and implants healthy embryos.',
      },
      {
        heading: 'D3.1.4 Flowering plant pollination, seed dispersal & germination',
        detail:
          'Flowers transfer pollen (by wind or insect mutualists) to stigmas; fertilization produces seeds containing an embryo and food store. Germination requires water (activating gibberellin and amylase), oxygen, and suitable warmth.',
      },
      {
        heading: 'D3.1.5 Spermatogenesis & oogenesis contrasts (HL)',
        hlOnly: true,
        detail:
          'Spermatogenesis produces four equal motile sperm continuously from puberty onward. Oogenesis begins before birth, pauses in meiosis, divides cytoplasm unequally to yield one nutrient-rich ovum plus polar bodies, and finishes Meiosis II only upon fertilization.',
      },
      {
        heading: 'D3.1.6 Cortical reaction, hCG, placenta & childbirth feedback (HL)',
        hlOnly: true,
        detail:
          'Sperm entry triggers cortical granules to harden the zona pellucida, blocking polyspermy. The embryo secretes hCG to maintain the corpus luteum until the placenta takes over progesterone; oxytocin drives positive-feedback uterine contractions at birth.',
      },
    ],
    workedExample: {
      scenario: 'Explain how a sudden drop in progesterone triggers menstruation when fertilization does not occur.',
      analysis:
        'Without embryonic hCG, the corpus luteum degenerates, causing progesterone and estrogen to fall; the thickened endometrium breaks down and is shed while FSH inhibition lifts to start a new cycle.',
    },
    markschemeChecklist: [
      'Name all four menstrual hormones (FSH, LH, estrogen, progesterone) with exact gland of origin and target.',
      'Explain why pollen transfer (pollination) is distinct from gamete fusion (fertilization) and seed dispersal.',
      'State the exact role of hCG (prevents degeneration of the corpus luteum in early pregnancy).',
    ],
    quickCheck: {
      question: 'Which hormone surge directly triggers ovulation around day 14 of the human menstrual cycle?',
      options: ['Progesterone', 'Luteinizing hormone (LH)', 'Melatonin'],
      correctIndex: 1,
      explanation: 'High estrogen switches to brief positive feedback on the pituitary, causing an LH spike that ruptures the mature follicle.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 7,
    title: 'D3.2 Inheritance',
    summary:
      'Allele segregation, dominance patterns, sex linkage, polygenic variation, gene linkage, and chi-squared testing predict how traits transmit across generations.',
    concepts: [
      {
        heading: 'D3.2.1 Haploid gametes, diploid zygotes & alleles',
        detail:
          'Diploid organisms carry two alleles per autosomal locus (homozygous if identical, heterozygous if different). Dominant alleles mask recessive alleles in heterozygotes.',
      },
      {
        heading: 'D3.2.2 Monohybrid crosses & Punnett grids',
        detail:
          'Crossing two heterozygotes (Aa × Aa) predicts a 1:2:1 genotypic ratio and 3:1 phenotypic ratio. Test crosses with a homozygous recessive (aa) reveal unknown dominant parent genotypes.',
      },
      {
        heading: 'D3.2.3 Codominance, ABO blood groups & X-linked inheritance',
        detail:
          'In ABO blood types, Iᴬ and Iᴮ are codominant (both expressed in AB) and both dominate i (O). X-linked recessive disorders (hemophilia, red-green color blindness) appear far more frequently in XY males because they carry only one X chromosome.',
      },
      {
        heading: 'D3.2.4 Pedigree analysis & polygenic continuous variation',
        detail:
          'Pedigree charts diagnose autosomal vs. sex-linked and dominant vs. recessive inheritance. Traits like human height or skin color are polygenic—controlled by many additive genes plus environment—producing smooth bell-shaped variation.',
      },
      {
        heading: 'D3.2.5 Dihybrid crosses & independent assortment (HL)',
        hlOnly: true,
        detail:
          'Two unlinked genes on separate chromosomes assort independently during Metaphase I, producing a classic 9:3:3:1 phenotypic ratio from AaBb × AaBb (or 1:1:1:1 in a dihybrid test cross).',
      },
      {
        heading: 'D3.2.6 Autosomal gene linkage, recombinants & chi-squared (HL)',
        hlOnly: true,
        detail:
          'Genes located on the SAME chromosome are linked and tend to be inherited together unless separated by crossing over (yielding fewer recombinant offspring). Chi-squared (χ²) tests whether observed ratios deviate significantly from Mendelian expectations.',
      },
    ],
    workedExample: {
      scenario: 'Two phenotypically normal parents have a son with X-linked hemophilia (XʰY). State the parents’ genotypes and probability their next child is a carrier daughter.',
      analysis:
        'Father must be XᴴY and mother must be carrier XᴴXʰ. Possible offspring: XᴴXᴴ, XᴴXʰ, XᴴY, XʰY -> 25% probability of a carrier daughter (XᴴXʰ).',
    },
    markschemeChecklist: [
      'Always define allele symbols clearly and write gametes inside circles on Punnett grids.',
      'Use proper superscript notation for ABO (Iᴬ, Iᴮ, i) and sex-linked (Xᴴ, Xʰ) alleles.',
      'Compare calculated χ² against critical value at df = n − 1 and p = 0.05 to reject or accept the null hypothesis.',
    ],
    quickCheck: {
      question: 'What offspring ratio in a dihybrid test cross (AaBb × aabb) indicates autosomal gene linkage?',
      options: [
        'Roughly 1:1:1:1 equal parental and recombinant phenotypes',
        'A large excess of parental phenotypes and very few recombinant phenotypes',
        'All offspring displaying the double-recessive phenotype',
      ],
      correctIndex: 1,
      explanation: 'Linked genes travel together on the same chromosome, so recombinants appear only when crossing over occurs between their loci.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 8,
    title: 'D3.3 Homeostasis',
    summary:
      'Negative feedback loops maintain constant internal blood glucose, core body temperature, and blood osmolarity despite changing external conditions.',
    concepts: [
      {
        heading: 'D3.3.1 Principles of homeostasis & negative feedback',
        detail:
          'Homeostasis keeps internal physiological variables within narrow limits using sensors (receptors), a control center, and effectors that counteract deviations back toward the set point.',
      },
      {
        heading: 'D3.3.2 Regulation of blood glucose & diabetes',
        detail:
          'High blood glucose stimulates pancreatic β-cells to secrete insulin (promoting liver glycogen storage); low glucose stimulates α-cells to secrete glucagon (triggering glycogenolysis). Type 1 diabetes stems from autoimmune β-cell loss; Type 2 from insulin resistance.',
      },
      {
        heading: 'D3.3.3 Human thermoregulation',
        detail:
          'Hypothalamic thermoreceptors respond to heat via vasodilation of skin arterioles and evaporative sweating, and respond to cold via vasoconstriction, shivering, hair erection, and brown adipose thermogenesis.',
      },
      {
        heading: 'D3.3.4 Kidney nephron: ultrafiltration & selective reabsorption (HL)',
        hlOnly: true,
        detail:
          'High glomerular blood pressure filters water, urea, glucose, and salts into Bowman’s capsule while retaining cells and plasma proteins. The proximal convoluted tubule actively reabsorbs 100% of glucose and amino acids plus most water and salts.',
      },
      {
        heading: 'D3.3.5 Loop of Henle, collecting duct & ADH osmoregulation (HL)',
        hlOnly: true,
        detail:
          'The Loop of Henle builds a hypertonic kidney medulla. When dehydrated, pituitary ADH inserts aquaporins into collecting duct walls, letting water exit by osmosis to produce small volumes of concentrated urine.',
      },
    ],
    workedExample: {
      scenario: 'Why is glucose normally completely absent from urine even though it freely enters glomerular filtrate?',
      analysis:
        'Microvilli-lined proximal convoluted tubule cells actively transport 100% of filtered glucose back into peritubular capillaries unless blood glucose exceeds renal threshold (as in untreated diabetes).',
    },
    markschemeChecklist: [
      'Name pancreatic islet α-cells (glucagon) and β-cells (insulin) accurately—never mix glycogen with glucagon!',
      'Specify that vasodilation widens SKIN ARTERIOLES (not capillaries moving closer to the skin).',
      'Link ADH directly to inserting aquaporin channels in the collecting duct (HL).',
    ],
    quickCheck: {
      question: 'How does ADH (antidiuretic hormone) conserve body water during dehydration?',
      options: [
        'It stops glomerular ultrafiltration completely.',
        'It increases collecting duct permeability via aquaporins so more water is reabsorbed into the hypertonic medulla.',
        'It stimulates sweating to cool the kidneys.',
      ],
      correctIndex: 1,
      explanation: 'ADH inserts aquaporin water channels into collecting duct cells, recovering water osmotically and concentrating urine.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 9,
    title: 'D4.1 Natural selection',
    summary:
      'Differential survival and reproduction shift population allele frequencies over time—quantified by Hardy–Weinberg equilibrium and shaped by selection pressures.',
    concepts: [
      {
        heading: 'D4.1.1 Overproduction, heritable variation & differential survival',
        detail:
          'Populations produce more offspring than habitats can sustain, creating competition. Individuals carrying advantageous heritable alleles survive and reproduce more successfully, passing those alleles at higher frequency to the next generation.',
      },
      {
        heading: 'D4.1.2 Abiotic/biotic selection pressures & antibiotic resistance',
        detail:
          'Selection pressures include predation, climate, drought (Darwin’s finch beak depth), and antibiotics. Natural selection acts on existing random variation—never by creating traits on demand.',
      },
      {
        heading: 'D4.1.3 Sexual selection & mate choice',
        detail:
          'Traits that appear costly for survival (such as a peacock’s elaborate tail) evolve when they signal genetic vigor and sharply boost mating success via female choice or male-male competition.',
      },
      {
        heading: 'D4.1.4 Gene pools & Hardy–Weinberg equilibrium (HL)',
        hlOnly: true,
        detail:
          'In a non-evolving population (infinite size, random mating, no mutation, migration, or selection), allele frequencies obey p + q = 1 and genotype frequencies obey p² + 2pq + q² = 1. Deviations prove evolution is occurring.',
      },
      {
        heading: 'D4.1.5 Stabilizing, directional, disruptive & artificial selection (HL)',
        hlOnly: true,
        detail:
          'Stabilizing selection favors average phenotypes (human birth weight); directional selection shifts the mean toward one extreme (industrial melanism); disruptive selection favors both extremes (bimodal beak sizes), potentially driving speciation.',
      },
    ],
    workedExample: {
      scenario: 'In a Hardy–Weinberg population, 9% of individuals show a recessive phenotype (aa). Calculate the frequency of heterozygous carriers (Aa).',
      analysis:
        'q² = 0.09 -> q = √0.09 = 0.30. Then p = 1 − 0.30 = 0.70. Heterozygous carrier frequency 2pq = 2(0.70)(0.30) = 0.42 (42%).',
    },
    markschemeChecklist: [
      'Always start natural selection essays with: random mutation/meiosis creates variation -> selection pressure -> differential survival & reproduction -> allele frequency rises.',
      'Start Hardy–Weinberg calculations from q² (homozygous recessive frequency), never from dominant phenotype.',
      'State all five Hardy–Weinberg assumptions cleanly.',
    ],
    quickCheck: {
      question: 'If a population has recessive allele frequency q = 0.2 under Hardy–Weinberg equilibrium, what fraction are heterozygous carriers (2pq)?',
      options: ['0.04 (4%)', '0.32 (32%)', '0.64 (64%)'],
      correctIndex: 1,
      explanation: 'p = 1 − 0.2 = 0.8, so 2pq = 2 × 0.8 × 0.2 = 0.32 (32%).',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 10,
    title: 'D4.2 Stability and change',
    summary:
      'Biodiverse ecosystems maintain resilience through keystone species and nutrient cycling, yet deforestation, eutrophication, and biomagnification can push them past tipping points.',
    concepts: [
      {
        heading: 'D4.2.1 Ecosystem stability, resilience & mesocosms',
        detail:
          'Stable ecosystems resist disturbance and recover quickly thanks to high biodiversity, redundant food-web links, continuous sunlight, and closed mineral recycling—demonstrated in sealed glass mesocosms.',
      },
      {
        heading: 'D4.2.2 Keystone species & deforestation tipping points',
        detail:
          'Keystone species (e.g., sea otters controlling sea urchins in kelp forests) exert disproportionate ecological impact. Clearing too much Amazon rainforest risks crossing a hydrological tipping point where self-sustaining rainfall collapses into savanna.',
      },
      {
        heading: 'D4.2.3 Eutrophication & biomagnification of toxins',
        detail:
          'Fertilizer runoff fuels algal blooms; decomposing algae consume dissolved oxygen, creating aquatic dead zones (eutrophication). Fat-soluble pollutants (DDT, methylmercury) concentrate exponentially up food chains (biomagnification), harming apex predators.',
      },
      {
        heading: 'D4.2.4 Primary & secondary ecological succession',
        detail:
          'Primary succession colonizes bare rock (lichens -> mosses -> grasses -> climax forest), building soil depth and biodiversity over centuries. Secondary succession recovers disturbed habitats faster because soil and seed banks remain.',
      },
    ],
    workedExample: {
      scenario: 'Distinguish bioaccumulation from biomagnification using methylmercury in a marine food chain.',
      analysis:
        'Bioaccumulation is toxin build-up within one organism over its lifetime; biomagnification is the progressive increase in toxin concentration per gram of tissue at each higher trophic level (plankton -> herring -> tuna).',
    },
    markschemeChecklist: [
      'Trace eutrophication step by step: nitrate runoff -> algal bloom -> light blocked -> plant death -> aerobic bacterial decomposition -> hypoxia/fish death.',
      'Contrast primary succession (no soil) with secondary succession (soil present).',
      'Explain why apex predators suffer the most severe biomagnification effects.',
    ],
    quickCheck: {
      question: 'What directly depletes dissolved oxygen in water during severe eutrophication?',
      options: [
        'Aerobic saprotrophic bacteria respiring rapidly as they decompose dead algae and plants',
        'Living algae consuming all oxygen during daytime photosynthesis',
        'Nitrate ions reacting chemically with O₂ gas',
      ],
      correctIndex: 0,
      explanation: 'Bacterial decomposers multiplying on dead algal biomass create huge biochemical oxygen demand (BOD), suffocating fish.',
    },
  },
  {
    topicId: 'bio-4',
    subIndex: 11,
    title: 'D4.3 Climate change',
    summary:
      'Anthropogenic greenhouse gases drive rapid global warming, amplifying positive feedback loops, shifting species ranges and phenology, and requiring urgent carbon sequestration.',
    concepts: [
      {
        heading: 'D4.3.1 Anthropogenic climate change & greenhouse gases',
        detail:
          'Burning fossil fuels, cement production, and livestock farming elevate atmospheric CO₂ and CH₄. These greenhouse gases absorb outgoing long-wave infrared radiation re-emitted by Earth’s surface, trapping heat and acidifying oceans (threatening calcifying corals).',
      },
      {
        heading: 'D4.3.2 Positive feedback loops: albedo, permafrost & fires',
        detail:
          'Melting bright Arctic sea ice exposes dark ocean water (lower albedo), absorbing more heat and accelerating further melting. Thawing permafrost releases trapped methane and CO₂, while hotter droughts intensify boreal forest wildfires.',
      },
      {
        heading: 'D4.3.3 Phenological shifts, range shifts & carbon sequestration',
        detail:
          'Warming shifts species poleward and upslope and alters seasonal timing (phenology), causing trophic mismatches (e.g., birds hatching after peak caterpillar emergence). Afforestation, peatland restoration, and emission cuts sequester atmospheric carbon.',
      },
    ],
    workedExample: {
      scenario: 'Explain why ocean acidification directly harms reef-building corals and pteropods.',
      analysis:
        'Dissolved CO₂ forms carbonic acid, releasing H⁺ ions that bind carbonate ions (CO₃²⁻) into bicarbonate; fewer free carbonate ions remain for marine calcifiers to build calcium carbonate (CaCO₃) skeletons.',
    },
    markschemeChecklist: [
      'Specify that greenhouse gases transmit incoming short-wave solar light and absorb outgoing long-wave infrared radiation.',
      'Explain the ice-albedo positive feedback loop clearly.',
      'Give a concrete phenological mismatch example (e.g., great tits and winter moth caterpillars, or caribou and Arctic plants).',
    ],
    quickCheck: {
      question: 'Why does melting Arctic sea ice act as a positive feedback loop in global warming?',
      options: [
        'Dark open ocean has lower albedo than white ice, absorbing more solar energy and warming faster.',
        'Melting sea ice releases frozen carbon dioxide directly from solid H₂O molecules.',
        'Exposed ocean water reflects 100% of sunlight back into space.',
      ],
      correctIndex: 0,
      explanation: 'Replacing high-albedo ice with low-albedo dark water increases solar absorption, amplifying regional and global warming.',
    },
  },
];

export const LESSONS_BIOLOGY_C_TO_D = buildSubtopicLessonMap(BIOLOGY_C_TO_D_SPECS);

import type { SubtopicLesson } from './lessonTypes';

/**
 * Complete IBDP Chemistry (First Assessment 2025) Syllabus Lessons
 * 6 Strands (Structure 1–3, Reactivity 1–3) · 22 Major Sub-Topics (S1.1–R3.4) · 110 Nested Sub-Topic Lessons
 */
export const LESSONS_CHEMISTRY: Record<string, SubtopicLesson> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // STRUCTURE 1: MODELS OF THE PARTICULATE NATURE OF MATTER (23 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'chem-s1-0': {
    id: 'chem-s1-0',
    topicId: 'chem-s1',
    subIndex: 0,
    title: 'S1.1 Introduction to the particulate nature of matter',
    readTime: '6 min',
    summary:
      'Macroscopic mixtures, pure substances, and state changes emerge from particle kinetic energy and intermolecular attractions governed by Kelvin temperature.',
    coreConcepts: [
      {
        heading: 'S1.1.1 Elements, Compounds & Mixtures',
        detail:
          'Elements consist of one atom type; compounds combine elements in fixed stoichiometric ratios with distinct chemical properties; homogeneous mixtures (solutions) have uniform composition while heterogeneous mixtures display visible phase boundaries separable by filtration, distillation, evaporation, or paper chromatography.',
      },
      {
        heading: 'S1.1.2 Kinetic Molecular Theory & State Changes',
        detail:
          'Solids vibrate in fixed lattices, liquids slide past neighbors with fixed volume, and gases move randomly to fill containers. During melting, boiling, or sublimation, absorbed thermal energy overcomes intermolecular attractions at CONSTANT temperature (phase-change plateaus).',
      },
      {
        heading: 'S1.1.3 Kelvin Temperature & Average Kinetic Energy',
        detail:
          'Absolute temperature T(K) = T(°C) + 273.15 is directly proportional to the average translational kinetic energy of particles; 0 K (absolute zero) represents minimal zero-point kinetic motion.',
      },
    ],
    workedExample: {
      scenario:
        'A heating curve of pure naphthalene shows a flat plateau at 80 °C for 4 minutes while heat is supplied continuously. Explain at the particle level.',
      analysis:
        'At 80 °C (the melting point), supplied thermal energy increases intermolecular potential energy to overcome lattice attractions rather than increasing average kinetic energy, so temperature remains constant until all solid has melted.',
    },
    markschemeChecklist: [
      'State explicitly that Kelvin temperature measures *average* kinetic energy, NOT total thermal energy.',
      'Explain phase-change plateaus by contrasting constant kinetic energy against rising potential energy.',
      'Match separation techniques directly to physical property differences (boiling point -> distillation; solubility/affinity -> chromatography).',
    ],
    quickCheck: {
      question:
        'Why does the temperature of boiling ethanol stay constant at 78 °C even while the burner keeps transferring heat?',
      options: [
        'Heat stops entering the liquid once boiling begins.',
        'Supplied energy overcomes intermolecular forces (increasing potential energy) while average kinetic energy stays constant.',
        'Covalent C–C bonds break inside the ethanol molecules.',
      ],
      correctIndex: 1,
      explanation:
        'During vaporization, thermal energy breaks intermolecular attractions between ethanol molecules rather than raising their average translational kinetic energy.',
    },
  },
  'chem-s1-1': {
    id: 'chem-s1-1',
    topicId: 'chem-s1',
    subIndex: 1,
    title: 'S1.2 The nuclear atom',
    readTime: '7 min',
    summary:
      'A dense positively charged nucleus of protons and neutrons surrounded by quantized electrons defines atomic identity, isotopes, and mass-spectrometric relative atomic mass.',
    coreConcepts: [
      {
        heading: 'S1.2.1 Subatomic Particles & Nuclear Notation (A/Z X)',
        detail:
          'Protons (+1, 1 u) and neutrons (0, 1 u) occupy the tiny dense nucleus; electrons (−1, ~1/1836 u) occupy surrounding space. Atomic number Z = protons (defines the element); Mass number A = protons + neutrons; Charge = protons − electrons.',
      },
      {
        heading: 'S1.2.2 Isotopes & Relative Atomic Mass (Ar)',
        detail:
          'Isotopes are atoms of the same element (identical Z and valence electron configuration -> identical chemical reactivity) with different neutron counts (different mass number A -> distinct density, effusion rate, and slightly different melting/boiling points).',
      },
      {
        heading: 'S1.2.3 Mass Spectrometry & Abundance Calculations (HL)',
        hlOnly: true,
        detail:
          'Mass spectrometry separates gaseous ions by mass-to-charge ratio (m/z). Ar is the abundance-weighted mean Σ(mass × % abundance) / 100 relative to 1/12 of carbon-12; solve unknown isotope ratios cleanly using x and (100 − x).',
      },
    ],
    workedExample: {
      scenario:
        'Boron has two naturally occurring isotopes, ¹⁰B and ¹¹B, and a relative atomic mass Ar = 10.81. Calculate the percentage abundance of ¹⁰B.',
      analysis:
        'Let % of ¹⁰B = x and % of ¹¹B = (100 − x). Then [10x + 11(100 − x)] / 100 = 10.81 -> 1100 − x = 1081 -> x = 19.0% ¹⁰B (and 81.0% ¹¹B).',
    },
    markschemeChecklist: [
      'Write mass number A top-left and atomic number Z bottom-left of the element symbol.',
      'Explain identical chemical properties of isotopes by citing identical valence electron configuration.',
      'Check ion charge z on mass spectra: a 2+ ion appears at m/2.',
    ],
    quickCheck: {
      question: 'How many protons, neutrons, and electrons are in the sulfide ion ³⁴₁₆S²⁻?',
      options: [
        '16 protons, 18 neutrons, 18 electrons',
        '16 protons, 34 neutrons, 14 electrons',
        '18 protons, 16 neutrons, 16 electrons',
      ],
      correctIndex: 0,
      explanation:
        'Z = 16 protons; neutrons = A − Z = 34 − 16 = 18; a 2− charge adds 2 electrons (16 + 2 = 18).',
    },
  },
  'chem-s1-2': {
    id: 'chem-s1-2',
    topicId: 'chem-s1',
    subIndex: 2,
    title: 'S1.3 Electron configurations',
    readTime: '8 min',
    summary:
      'Line emission spectra, subshells, orbital filling rules, and successive ionization energies directly map the quantized electronic architecture of atoms.',
    coreConcepts: [
      {
        heading: 'S1.3.1 Emission Spectra & Quantized Photon Transitions',
        detail:
          'Excited electrons returning to lower main energy levels emit discrete photons of energy ΔE = hν = hc/λ, proving atomic energy levels are quantized rather than continuous.',
      },
      {
        heading: 'S1.3.2 The Hydrogen Line Spectrum & Convergence',
        detail:
          'Transitions dropping to n = 1 produce the UV Lyman series, to n = 2 the visible Balmer series, and to n = 3 the IR Paschen series. Lines converge at higher frequency because adjacent energy levels grow progressively closer.',
      },
      {
        heading: 'S1.3.3 Main Energy Levels, Sublevels & Atomic Orbitals',
        detail:
          'Main energy level n holds up to 2n² electrons divided into s (1 spherical orbital), p (3 dumbbell orbitals px, py, pz), d (5 orbitals), and f (7 orbitals) sublevels, each holding at most 2 opposite-spin electrons.',
      },
      {
        heading: 'S1.3.4 Aufbau Principle, Hund\'s Rule & Pauli Exclusion',
        detail:
          'Fill sublevels in order of increasing energy (1s 2s 2p 3s 3p 4s 3d 4p), placing electrons singly with parallel spins across degenerate orbitals (Hund) before spin-pairing opposite spins (Pauli).',
      },
      {
        heading: 'S1.3.5 Condensed Configurations, Cr/Cu Exceptions & Ions',
        detail:
          'Memorize Cr ([Ar] 4s¹ 3d⁵) and Cu ([Ar] 4s¹ 3d¹⁰) for extra half-filled/full d-subshell stability. When forming transition-metal cations (e.g., Fe²⁺, Cu²⁺), ALWAYS remove 4s electrons before 3d electrons.',
      },
      {
        heading: 'S1.3.6 First Ionization Energy Trends & Convergence Limit (HL)',
        hlOnly: true,
        detail:
          'At the convergence limit of the Lyman series, E = hν_limit equals the first ionization energy of a single hydrogen atom; multiply by Avogadro\'s constant N_A to obtain kJ mol⁻¹. Dips at Group 13 (p¹ vs s²) and Group 16 (paired p⁴ repulsion) confirm sublevels and orbitals.',
      },
      {
        heading: 'S1.3.7 Successive Ionization Energies & Shell Evidence (HL)',
        hlOnly: true,
        detail:
          'Plotting log(IE) against electron number removed reveals sharp jumps whenever an electron is removed from an inner, lower-energy main shell closer to the nucleus, identifying an element\'s valence group immediately.',
      },
    ],
    workedExample: {
      scenario:
        'Write the condensed electron configuration of Fe²⁺ (Z = 26) and explain why Oxygen has a lower first ionization energy than Nitrogen.',
      analysis:
        'Fe is [Ar] 4s² 3d⁶ -> removing two 4s electrons gives Fe²⁺: [Ar] 3d⁶. Oxygen (2p⁴) experiences spin-pair repulsion between two paired electrons in one 2p orbital, making removal easier than Nitrogen\'s half-filled 2p³.',
    },
    markschemeChecklist: [
      'Always remove 4s electrons before 3d electrons when writing d-block cation configurations.',
      'State Balmer (n -> 2, visible) vs. Lyman (n -> 1, UV) accurately.',
      'Cite sublevel energy (2p > 2s) for Group 13 dips and electron-pair repulsion in p⁴ for Group 16 dips.',
    ],
    quickCheck: {
      question: 'Which condensed electron configuration is correct for the Cr atom (Z = 24)?',
      options: ['[Ar] 4s² 3d⁴', '[Ar] 4s¹ 3d⁵', '[Ar] 3d⁶'],
      correctIndex: 1,
      explanation:
        'Chromium promotes one 4s electron to achieve extra stability from a symmetrically half-filled 3d⁵ subshell: [Ar] 4s¹ 3d⁵.',
    },
  },
  'chem-s1-3': {
    id: 'chem-s1-3',
    topicId: 'chem-s1',
    subIndex: 3,
    title: 'S1.4 Counting particles by mass: The mole',
    readTime: '7 min',
    summary:
      'The mole bridges atomic particle counts with laboratory masses, empirical and molecular formulas, solution molarity, and Avogadro gas volume ratios.',
    coreConcepts: [
      {
        heading: 'S1.4.1 The Mole Concept & Avogadro\'s Constant (N_A)',
        detail:
          'One mole contains exactly N_A = 6.02 × 10²³ elementary entities (atoms, molecules, ions, or formula units). Convert between particle count N and moles n via n = N / N_A.',
      },
      {
        heading: 'S1.4.2 Relative Atomic, Molecular & Formula Mass',
        detail:
          'Relative molecular mass (Mr) sums Ar values for covalent molecules; relative formula mass applies to ionic lattices (e.g., NaCl). Neither carries units because both are dimensionless ratios against ¹²C.',
      },
      {
        heading: 'S1.4.3 Molar Mass (M) & Mass–Mole Conversions',
        detail:
          'Molar mass M (g mol⁻¹) has the same numerical value as Mr or Ar, enabling laboratory mass conversions via n = m / M and m = n × M.',
      },
      {
        heading: 'S1.4.4 Empirical & Molecular Formulas from Composition',
        detail:
          'Divide percentage or gram masses by Ar, divide through by the smallest mole quantity, and scale to integers for the empirical formula. Multiply by (M_molecular / M_empirical) to obtain the molecular formula.',
      },
      {
        heading: 'S1.4.5 Molar Concentration, Dilution & Standard Solutions',
        detail:
          'Molarity c = n / V (mol dm⁻³) with V strictly in dm³ (divide cm³ by 1,000); mass concentration uses g dm⁻³. Dilutions conserve solute moles: c₁V₁ = c₂V₂.',
      },
      {
        heading: 'S1.4.6 Avogadro\'s Law & Molar Gas Volume at STP',
        detail:
          'Equal volumes of all ideal gases at the same temperature and pressure contain equal numbers of molecules, so gas volume ratios match stoichiometric mole ratios directly. At IB STP (273.15 K, 100 kPa), V_m = 22.7 dm³ mol⁻¹.',
      },
    ],
    workedExample: {
      scenario:
        'A hydrocarbon is 85.6% C and 14.4% H by mass with molar mass 42.09 g mol⁻¹. Find its empirical and molecular formulas.',
      analysis:
        'Moles C = 85.6 / 12.01 = 7.13; Moles H = 14.4 / 1.01 = 14.26 -> 1:2 ratio -> Empirical formula CH2 (14.03 g mol⁻¹). Multiplier = 42.09 / 14.03 = 3 -> Molecular formula C3H6.',
    },
    markschemeChecklist: [
      'Convert cm³ to dm³ (÷ 1,000) before applying c = n / V.',
      'Use IB Data Booklet STP molar volume 22.7 dm³ mol⁻¹ (at 100 kPa and 273.15 K).',
      'Show every division step cleanly when deriving empirical ratios (watch for .5 -> ×2, .33 -> ×3).',
    ],
    quickCheck: {
      question:
        'What volume does 0.50 mol of O2 gas occupy at IB Standard Temperature and Pressure (273.15 K, 100 kPa)?',
      options: ['11.35 dm³', '22.7 dm³', '45.4 dm³'],
      correctIndex: 0,
      explanation: 'At IB STP, molar volume V_m = 22.7 dm³ mol⁻¹, so V = 0.50 × 22.7 = 11.35 dm³.',
    },
  },
  'chem-s1-4': {
    id: 'chem-s1-4',
    topicId: 'chem-s1',
    subIndex: 4,
    title: 'S1.5 Ideal gases',
    readTime: '6 min',
    summary:
      'Ideal gas assumptions link macroscopic pressure, volume, and Kelvin temperature via PV = nRT while explaining exactly why real gases deviate under extreme conditions.',
    coreConcepts: [
      {
        heading: 'S1.5.1 The Ideal Gas Model & Assumptions',
        detail:
          'An ideal gas assumes point-mass particles with negligible volume compared to the container, zero intermolecular attractions or repulsions, random continuous motion, and perfectly elastic collisions.',
      },
      {
        heading: 'S1.5.2 Real Gas Deviations at High Pressure & Low Temperature',
        detail:
          'Real gases deviate MOST from ideal behavior at HIGH pressure (particle volume is no longer negligible -> PV/nRT > 1) and LOW temperature (slow-moving molecules feel intermolecular attractions -> PV/nRT < 1). Polar gases deviate more than small nonpolar gases like He.',
      },
      {
        heading: 'S1.5.3 Molar Volume & Combined Gas Law (P₁V₁/T₁ = P₂V₂/T₂)',
        detail:
          'Boyle\'s Law (P ∝ 1/V), Charles\'s Law (V ∝ T), and Gay-Lussac\'s Law (P ∝ T) combine into P₁V₁/T₁ = P₂V₂/T₂ for a fixed amount of gas — temperature MUST be in Kelvin.',
      },
      {
        heading: 'S1.5.4 The Ideal Gas Equation (PV = nRT)',
        detail:
          'Match SI units strictly with R = 8.314 J K⁻¹ mol⁻¹: use P in Pa with V in m³ (or equivalently P in kPa with V in dm³) and T in K. Rearrange M = mRT / PV to determine molar mass of a volatile liquid.',
      },
    ],
    workedExample: {
      scenario:
        'A 0.250 g sample of an unknown volatile gas occupies 120 cm³ at 100 kPa and 27 °C. Calculate its molar mass.',
      analysis:
        'Convert V = 0.120 dm³, T = 300.15 K. n = PV/RT = (100 × 0.120) / (8.314 × 300.15) = 0.00481 mol. Molar mass M = 0.250 / 0.00481 = 52.0 g mol⁻¹.',
    },
    markschemeChecklist: [
      'Always convert °C -> K (+273.15) in every gas law calculation.',
      'Pair kPa with dm³ OR Pa with m³ so PV yields Joules matching R = 8.314 J K⁻¹ mol⁻¹.',
      'Name BOTH failed ideal gas assumptions (finite particle volume & intermolecular forces) when explaining real gas deviations.',
    ],
    quickCheck: {
      question: 'Under which conditions does a real gas deviate MOST from ideal gas behavior?',
      options: [
        'High temperature and low pressure',
        'Low temperature and high pressure',
        'High temperature and vacuum',
      ],
      correctIndex: 1,
      explanation:
        'At low temperature particles move slowly enough for IMFs to pull them together; at high pressure particle volume becomes a significant fraction of container volume.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // STRUCTURE 2: MODELS OF BONDING & STRUCTURE (20 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'chem-s2-0': {
    id: 'chem-s2-0',
    topicId: 'chem-s2',
    subIndex: 0,
    title: 'S2.1 The ionic model',
    readTime: '6 min',
    summary:
      'Electron transfer between metals and non-metals forms oppositely charged ions held in 3D electrostatic crystal lattices with characteristic melting points, brittleness, and conductivity.',
    coreConcepts: [
      {
        heading: 'S2.1.1 Cation & Anion Formation from Periodic Position',
        detail:
          'Metals lose valence electrons to form cations (Group 1 -> 1+, Group 2 -> 2+, Al -> 3+); non-metals gain electrons to form anions (Group 15 -> 3−, Group 16 -> 2−, Group 17 -> 1−). Memorize polyatomic ions: NH4⁺, OH⁻, NO3⁻, CO3²⁻, SO4²⁻, PO4³⁻.',
      },
      {
        heading: 'S2.1.2 Electrostatic Ionic Bonding & Formula Balancing',
        detail:
          'An ionic bond is the non-directional electrostatic attraction between oppositely charged ions. Formula units balance total positive and negative charges to zero (e.g., Al2(SO4)3).',
      },
      {
        heading: 'S2.1.3 Giant Ionic Lattice Structures & Physical Properties',
        detail:
          'Strong electrostatic lattice attractions produce high melting points and low volatility; lattice enthalpy increases with greater ionic charge and smaller ionic radius (MgO >> NaCl). Ionic solids are brittle (layer shift causes like-charge repulsion) and conduct electricity ONLY when molten or aqueous (mobile ions).',
      },
    ],
    workedExample: {
      scenario:
        'Explain why MgO (m.p. 2852 °C) has a dramatically higher melting point than NaF (m.p. 993 °C) even though both have similar interionic distances.',
      analysis:
        'Mg²⁺ and O²⁻ carry doubly charged ions (2+ and 2−) compared to Na⁺ and F⁻ (1+ and 1−), creating roughly four times stronger electrostatic lattice attraction that requires far more thermal energy to overcome.',
    },
    markschemeChecklist: [
      'Never say ionic compounds conduct via "delocalized electrons" — state "mobile ions" when molten or aqueous.',
      'Cite BOTH ionic charge magnitude and ionic radius when comparing lattice strengths.',
      'Explain brittleness by describing displacement of lattice layers aligning like-charged ions that repel.',
    ],
    quickCheck: {
      question:
        'Why does solid sodium chloride fail to conduct electricity, whereas molten sodium chloride conducts readily?',
      options: [
        'Solid NaCl contains covalent bonds that break upon melting.',
        'Ions are locked in fixed lattice positions in the solid but become free-moving charge carriers when molten.',
        'Electrons become delocalized only in molten NaCl.',
      ],
      correctIndex: 1,
      explanation:
        'Electrical conduction in ionic compounds requires mobile ions, which are immobilized in the solid crystal lattice.',
    },
  },
  'chem-s2-1': {
    id: 'chem-s2-1',
    topicId: 'chem-s2',
    subIndex: 1,
    title: 'S2.2 The covalent model',
    readTime: '9 min',
    summary:
      'Shared electron pairs create directional molecules and covalent networks whose shapes, polarity, intermolecular forces, resonance, and orbital hybridization dictate physical and chemical behavior.',
    coreConcepts: [
      {
        heading: 'S2.2.1–2.2.2 Covalent Bonding, Octet Rule & Lewis Formulas',
        detail:
          'A covalent bond is the electrostatic attraction between a shared pair of electrons and both positively charged nuclei. Single, double, and triple bonds decrease in length and increase in bond strength (C≡C > C=C > C–C).',
      },
      {
        heading: 'S2.2.3 Coordination (Dative Covalent) Bonds',
        detail:
          'A coordination bond forms when BOTH shared electrons originate from a single donor atom\'s lone pair (e.g., NH4⁺, H3O⁺, CO, Al2Cl6). Once formed, it is identical in length and strength to an ordinary covalent bond.',
      },
      {
        heading: 'S2.2.4 VSEPR Theory & 3D Molecular Geometry',
        detail:
          'Electron domains (single/multiple bonds and lone pairs) repel to maximize separation: 2 linear (180°), 3 trigonal planar (120°), 4 tetrahedral (109.5°). Greater lone-pair repulsion compresses angles (NH3 ~107°, H2O ~104.5°).',
      },
      {
        heading: 'S2.2.5 Bond Polarity & Molecular Dipole Cancellation',
        detail:
          'Electronegativity differences polarize individual bonds (δ+ / δ−). Net molecular polarity depends on 3D symmetry: CO2, BF3, and CCl4 are nonpolar because symmetric bond dipoles cancel, whereas H2O and NH3 retain net dipoles.',
      },
      {
        heading: 'S2.2.6 Giant Covalent Networks & Carbon Allotropes',
        detail:
          'Diamond (sp³ 3D tetrahedral, ultra-hard electrical insulator), Graphite (sp² hexagonal layers with delocalized π electrons -> conductor & lubricant), Graphene, C60 fullerene (molecular), and SiO2 exhibit very high melting points because covalent bonds must break.',
      },
      {
        heading: 'S2.2.7–2.2.10 Intermolecular Forces, H-Bonding & Chromatography',
        detail:
          'London dispersion forces rise with electron count and surface area; polar molecules add dipole-dipole forces; H-bonding (H directly on N, O, or F) is strongest. Paper/TLC chromatography separates mixtures by differential IMF affinity between mobile and stationary phases (Rf = d_spot / d_solvent).',
      },
      {
        heading: 'S2.2.11–2.2.12 Resonance Structures & Delocalization (HL)',
        hlOnly: true,
        detail:
          'When multiple valid Lewis structures differ only in π-electron placement (e.g., CO3²⁻, NO3⁻, O3, benzene), true electrons delocalize across a resonance hybrid with equal intermediate bond lengths and extra stability.',
      },
      {
        heading: 'S2.2.13–2.2.14 Formal Charge & Expanded Octets (HL)',
        hlOnly: true,
        detail:
          'Period 3+ atoms (P, S, Cl, Xe) accommodate 5 or 6 electron domains (trigonal bipyramidal, octahedral, seesaw, square planar). Calculate FC = V − N − ½B; preferred structures minimize |FC| and place negative FC on the most electronegative atom.',
      },
      {
        heading: 'S2.2.15–2.2.16 Sigma/Pi Bonds & Hybridization (HL)',
        hlOnly: true,
        detail:
          'Sigma (σ) bonds form by head-on orbital overlap along the internuclear axis; pi (π) bonds form by lateral p-orbital overlap above/below the axis. Match electron domains directly: 2 -> sp (180°), 3 -> sp² (120°), 4 -> sp³ (109.5°).',
      },
    ],
    workedExample: {
      scenario:
        'Determine the C–O bond order and carbon hybridization in the carbonate ion CO3²⁻.',
      analysis:
        'Carbon has 3 electron domains -> sp² hybridized (120°, trigonal planar). One π bond delocalizes equally across three C–O links, giving bond order 4/3 = 1.33 and three identical bond lengths.',
    },
    markschemeChecklist: [
      'Distinguish electron-domain geometry from molecular geometry when lone pairs are present.',
      'Never state covalent bonds break when boiling simple molecular compounds — name the exact IMF overcome.',
      'Verify sum of formal charges equals overall molecule/ion charge.',
    ],
    quickCheck: {
      question: 'Why is CO2 nonpolar even though C=O bonds are strongly polar?',
      options: [
        'Carbon and oxygen have identical electronegativity.',
        'Its 180° linear geometry causes the two equal and opposite bond dipoles to cancel out.',
        'It forms an ionic crystal lattice.',
      ],
      correctIndex: 1,
      explanation:
        'Symmetric linear geometry cancels the two opposing C=O dipole vectors, giving zero net dipole moment.',
    },
  },
  'chem-s2-2': {
    id: 'chem-s2-2',
    topicId: 'chem-s2',
    subIndex: 2,
    title: 'S2.3 The metallic model',
    readTime: '5 min',
    summary:
      'Delocalized valence electrons binding a regular lattice of metal cations explain malleability, conductivity, and the elevated melting points of transition elements.',
    coreConcepts: [
      {
        heading: 'S2.3.1 Metallic Bonding & Delocalized Electron Sea',
        detail:
          'A metallic bond is the electrostatic attraction between a lattice of positive metal cations and a sea of mobile delocalized valence electrons, producing high electrical/thermal conductivity and malleability/ductility as cation layers slide without shattering.',
      },
      {
        heading: 'S2.3.2 Factors Affecting Metallic Bond Strength',
        detail:
          'Metallic bond strength (and melting point) increases with greater cation charge (more delocalized electrons per atom) and smaller ionic radius: across Period 3, Na < Mg < Al; down Group 1, melting point decreases as atomic radius increases.',
      },
      {
        heading: 'S2.3.3 Transition Element Metallic Bonding (HL)',
        hlOnly: true,
        detail:
          'Transition metals possess close 4s and 3d energy levels, allowing BOTH 4s and 3d electrons to delocalize into the metallic sea — creating high charge density, very high melting points, and strong electrical conductivity.',
      },
    ],
    workedExample: {
      scenario: 'Account for why aluminium (m.p. 660 °C) melts far higher than sodium (m.p. 98 °C).',
      analysis:
        'Al³⁺ has a higher ionic charge (+3 vs +1), smaller ionic radius, and contributes three delocalized valence electrons per atom instead of one, producing far stronger electrostatic attraction in the metallic lattice.',
    },
    markschemeChecklist: [
      'Define metallic bonding precisely as electrostatic attraction between a lattice of cations and delocalized electrons.',
      'Explain malleability via non-directional attraction persisting as cation layers slide over one another.',
      'Cite 3d + 4s electron delocalization for HL transition-metal melting point questions.',
    ],
    quickCheck: {
      question: 'Which trend explains why metallic bond strength increases from Na to Mg to Al?',
      options: [
        'Increasing atomic radius and fewer valence electrons.',
        'Higher cation charge (+1 -> +2 -> +3), smaller ionic radius, and more delocalized electrons.',
        'Stronger intermolecular hydrogen bonds.',
      ],
      correctIndex: 1,
      explanation:
        'Higher charge density and more delocalized electrons strengthen electrostatic attraction across the metallic lattice.',
    },
  },
  'chem-s2-3': {
    id: 'chem-s2-3',
    topicId: 'chem-s2',
    subIndex: 3,
    title: 'S2.4 From models to materials',
    readTime: '6 min',
    summary:
      'Real materials sit along a continuous bonding triangle connecting ionic, covalent, and metallic extremes, inspiring engineered alloys and addition/condensation polymers.',
    coreConcepts: [
      {
        heading: 'S2.4.1 The Bonding Continuum & Bonding Triangle',
        detail:
          'Plot average electronegativity (Σχ/2) on the x-axis against electronegativity difference (Δχ) on the y-axis (Data Booklet Section 17) to classify substances as metallic (low Σχ, low Δχ), covalent (high Σχ, low Δχ), ionic (high Δχ), or polar-covalent intermediates.',
      },
      {
        heading: 'S2.4.2–2.4.3 Alloys & Enhanced Mechanical Properties',
        detail:
          'Alloys are homogeneous mixtures of a metal with other metals or non-metals (e.g., steel, brass, bronze). Differently sized solute atoms disrupt regular cation lattice planes, hindering sliding and increasing hardness and strength.',
      },
      {
        heading: 'S2.4.4 Addition Polymers from Alkene Monomers',
        detail:
          'Addition polymerization breaks the C=C π bond of alkene monomers (e.g., ethene -> poly(ethene), chloroethene -> PVC) to link thousands of monomers into saturated carbon backbones with 100% atom economy.',
      },
      {
        heading: 'S2.4.5 Polymer Structure, Branching & Environmental Impact',
        detail:
          'Unbranched chains (HDPE) pack closely with stronger London dispersion forces (higher density and rigidity) than branched chains (LDPE). Strong non-polar C–C and C–H backbones make addition plastics non-biodegradable.',
      },
      {
        heading: 'S2.4.6 Condensation Polymers: Polyesters & Polyamides (HL)',
        hlOnly: true,
        detail:
          'Difunctional monomers react via ester (–COO–) or amide (–CONH–) linkages while eliminating a small molecule (typically H2O or HCl). Ester and amide links are polar and susceptible to hydrolysis, aiding chemical recycling.',
      },
    ],
    workedExample: {
      scenario:
        'Using electronegativities Al = 1.6 and Cl = 3.2, locate AlCl3 on the bonding triangle and interpret its structure.',
      analysis:
        'Average χ = (1.6 + 3.2)/2 = 2.4; Δχ = 1.6. This places AlCl3 in the polar covalent region near the ionic border, explaining why anhydrous AlCl3 sublimes easily as Al2Cl6 covalent dimers.',
    },
    markschemeChecklist: [
      'Compute BOTH average electronegativity and Δχ when using the Data Booklet bonding triangle.',
      'Draw polymer repeating units with extending side-bonds through square brackets and subscript n.',
      'Identify the eliminated small molecule (H2O or HCl) in every HL condensation polymerization equation.',
    ],
    quickCheck: {
      question: 'Why is steel (iron alloyed with carbon) harder and less malleable than pure iron?',
      options: [
        'Carbon forms ionic bonds with iron cations.',
        'Differently sized carbon atoms disrupt regular iron lattice layers, resisting slippage under stress.',
        'Alloying removes all delocalized electrons.',
      ],
      correctIndex: 1,
      explanation:
        'Foreign atoms of different radii distort the uniform metallic lattice planes so layers cannot easily slide past each other.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // STRUCTURE 3: CLASSIFICATION OF MATTER (15 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'chem-s3-0': {
    id: 'chem-s3-0',
    topicId: 'chem-s3',
    subIndex: 0,
    title: 'S3.1 The periodic table: Classification of elements',
    readTime: '8 min',
    summary:
      'Effective nuclear charge and electron shielding drive systematic trends across periods and down groups, while partially filled d-orbitals grant transition metals distinctive redox and optical chemistry.',
    coreConcepts: [
      {
        heading: 'S3.1.1 Blocks, Periods & Groups in the Periodic Table',
        detail:
          'Periods equal the highest occupied main energy level n; groups reflect valence electron count; s, p, d, and f blocks identify the highest-energy sublevel being filled.',
      },
      {
        heading: 'S3.1.2–3.1.3 Atomic/Ionic Radius, Ionization Energy & Electronegativity',
        detail:
          'Across a period, increasing nuclear charge with similar shielding pulls electrons tighter (radius decreases; IE and electronegativity rise). Down a group, added energy shells increase distance and shielding (radius increases; IE and electronegativity fall). Cations are smaller than parent atoms; anions are larger.',
      },
      {
        heading: 'S3.1.4 Group 1 Alkali Metals & Group 17 Halogens Reactivity',
        detail:
          'Group 1 reactivity increases down the group (outer s¹ electron is lost more easily -> vigorous H2 + alkaline MOH with water). Group 17 reactivity decreases down the group (smaller halogens gain electrons more strongly -> Cl2 displaces Br⁻ and I⁻).',
      },
      {
        heading: 'S3.1.5 Period 3 Oxides & Acid–Base Character',
        detail:
          'Across Period 3, oxides shift from basic ionic (Na2O, MgO -> alkaline solutions) to amphoteric (Al2O3 reacts with both acids and bases) to acidic covalent (SiO2 insoluble acidic; P4O10 -> H3PO4; SO2/SO3 -> H2SO3/H2SO4).',
      },
      {
        heading: 'S3.1.6 Oxidation States & Systematic Inorganic Naming',
        detail:
          'Assign oxidation states systematically (F = −1, O = −2 except peroxides/OF2, H = +1 except metal hydrides) and express variable oxidation numbers with Roman numerals (e.g., iron(III) chloride, manganate(VII)).',
      },
      {
        heading: 'S3.1.7–3.1.8 Discontinuities & d-Block Transition Characteristics (HL)',
        hlOnly: true,
        detail:
          'True transition elements form at least one stable ion with an INCOMPLETELY filled d-subshell (excluding Zn²⁺ 3d¹⁰ and Sc³⁺ 3d⁰). They display variable oxidation states, catalytic activity, magnetism, and complex-ion formation.',
      },
      {
        heading: 'S3.1.9 Transition Metal Complex Ions & Polydentate Ligands (HL)',
        hlOnly: true,
        detail:
          'Ligands (H2O, NH3, Cl⁻, CN⁻, EDTA⁴⁻) donate lone pairs via coordination bonds to central metal ions. Deduce overall complex charge and coordination number (e.g., octahedral [Fe(H2O)6]³⁺, tetrahedral [CuCl4]²⁻).',
      },
      {
        heading: 'S3.1.10 d-Orbital Splitting & Coloured Complexes (HL)',
        hlOnly: true,
        detail:
          'Ligand electrostatic repulsion splits degenerate 3d orbitals by ΔE. Absorption of a visible photon matching ΔE promotes an electron (d–d transition); the COMPLEMENTARY color on the IB color wheel is observed. ΔE depends on metal identity, oxidation state, ligand field strength, and geometry.',
      },
    ],
    workedExample: {
      scenario: 'Explain why [Cu(H2O)6]²⁺ is pale blue whereas [Zn(H2O)6]²⁺ is completely colorless.',
      analysis:
        'Cu²⁺ (3d⁹) has a partially filled d-subshell so visible orange light promotes an electron across split d-orbitals (transmitting complementary blue). Zn²⁺ (3d¹⁰) has a completely full d-subshell, preventing d–d transitions.',
    },
    markschemeChecklist: [
      'Always anchor periodic trends in nuclear charge, shell distance, and inner-electron shielding.',
      'Memorize balanced water reaction equations for Na2O, MgO, P4O10, and SO3.',
      'State "complementary color transmitted" rather than "emitted" when explaining transition-metal colors.',
    ],
    quickCheck: {
      question: 'Which Period 3 oxide is amphoteric, reacting with both HCl(aq) and NaOH(aq)?',
      options: ['MgO', 'Al2O3', 'P4O10'],
      correctIndex: 1,
      explanation:
        'Al2O3 sits at the metal/non-metal boundary of Period 3 and reacts as a base with acids and as an acid with strong alkalis.',
    },
  },
  'chem-s3-1': {
    id: 'chem-s3-1',
    topicId: 'chem-s3',
    subIndex: 1,
    title: 'S3.2 Functional groups: Classification of organic compounds',
    readTime: '8 min',
    summary:
      'Systematic IUPAC rules, stereoisomerism, and combined MS/IR/¹H NMR spectroscopy enable complete 3D identification of organic molecules.',
    coreConcepts: [
      {
        heading: 'S3.2.1 Empirical, Molecular, Structural & Skeletal Formulas',
        detail:
          'Represent organic compounds cleanly using full structural, condensed (CH3CH2OH), stereochemical (wedges/dashes), and skeletal formulas (each vertex = carbon with implied hydrogens filling valency 4).',
      },
      {
        heading: 'S3.2.2–3.2.3 Homologous Series & Functional Groups',
        detail:
          'Members of a homologous series share a general formula and functional group, differing by successive –CH2– units (creating gradual boiling-point trends while sharing chemical reactivity). Recognize alkenes, alkynes, alcohols, ethers, aldehydes, ketones, carboxylic acids, esters, amines, amides, nitriles, and phenyl rings.',
      },
      {
        heading: 'S3.2.4 IUPAC Nomenclature & Structural Isomers',
        detail:
          'Name the longest carbon chain containing the principal functional group with lowest locants; classify structural isomers as chain, positional, or functional-group isomers (e.g., propanal vs propanone).',
      },
      {
        heading: 'S3.2.5–3.2.6 Stereoisomerism: Cis–Trans, E/Z & Enantiomers (HL)',
        hlOnly: true,
        detail:
          'Restricted rotation around C=C or rings gives cis/trans (or CIP-priority E/Z) diastereomers with different physical properties. Chiral carbons bonded to four different groups form non-superimposable mirror-image enantiomers rotating plane-polarized light oppositely (racemates are optically inactive).',
      },
      {
        heading: 'S3.2.7–3.2.8 Mass Spectrometry Fragmentation & IHD (HL)',
        hlOnly: true,
        detail:
          'Calculate IHD = (2C + 2 + N − H − X) / 2 to count rings + π bonds (IHD = 4 suggests benzene). Read the molecular ion M⁺ peak for Mr and key fragment losses (−15 CH3, −17 OH, −29 C2H5/CHO, −45 COOH).',
      },
      {
        heading: 'S3.2.9–3.2.10 Infrared (IR) Spectroscopy Analysis (HL)',
        hlOnly: true,
        detail:
          'IR radiation excites covalent bond vibrations causing dipole moment changes. Match Data Booklet Section 20 peaks: sharp C=O (~1700–1750 cm⁻¹), broad hydrogen-bonded O–H (3200–3600 cm⁻¹ alcohol; very broad 2500–3000 cm⁻¹ carboxylic acid), and fingerprint region (<1500 cm⁻¹).',
      },
      {
        heading: 'S3.2.11–3.2.12 ¹H NMR Splitting & Combined Structural Elucidation (HL)',
        hlOnly: true,
        detail:
          'Extract four facts from high-res ¹H NMR: number of signals (distinct H environments), chemical shift δ ppm (deshielding near O/C=O/aryl), integration ratio (relative H counts), and (n + 1) spin-spin splitting from adjacent non-equivalent H atoms. Combine IHD + MS + IR + NMR to verify one unique structure.',
      },
    ],
    workedExample: {
      scenario:
        'C3H6O2 (IHD = 1) has a sharp IR peak at 1740 cm⁻¹ (no broad O–H) and ¹H NMR signals: singlet 3H (3.7 ppm), quartet 2H (2.3 ppm), triplet 3H (1.1 ppm). Identify the compound.',
      analysis:
        'C=O without O–H -> ester. Quartet (2H) + triplet (3H) = ethyl group; 3H singlet at 3.7 ppm = –OCH3 bonded to oxygen. Compound is methyl propanoate (CH3CH2COOCH3).',
    },
    markschemeChecklist: [
      'Always verify every carbon in a drawn structure has exactly 4 bonds.',
      'Quote exact IB Data Booklet wavenumber (IR) and chemical shift (NMR) ranges to earn evidence marks.',
      'Explain NMR multiplicities explicitly using the (n + 1) rule.',
    ],
    quickCheck: {
      question:
        'In high-resolution ¹H NMR, what splitting pattern does a –CH2– group adjacent ONLY to a –CH3 group show?',
      options: ['Singlet', 'Triplet (3 peaks)', 'Quartet (4 peaks)'],
      correctIndex: 2,
      explanation: 'Three neighboring protons (n = 3) split the –CH2– peak into n + 1 = 4 lines (a quartet).',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // REACTIVITY 1: WHAT DRIVES CHEMICAL REACTIONS? (15 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'chem-r1-0': {
    id: 'chem-r1-0',
    topicId: 'chem-r1',
    subIndex: 0,
    title: 'R1.1 Measuring enthalpy changes',
    readTime: '6 min',
    summary:
      'Chemical reactions exchange heat between system and surroundings under conservation of energy, quantified experimentally by calorimetry and standard enthalpy definitions.',
    coreConcepts: [
      {
        heading: 'R1.1.1 Energy Conservation: System vs. Surroundings',
        detail:
          'Total energy is conserved during chemical change: heat lost by the chemical system enters the surroundings (temperature rises) and vice versa. Distinguish heat (energy transferred, J) from temperature (average particle kinetic energy, K).',
      },
      {
        heading: 'R1.1.2 Exothermic & Endothermic Enthalpy Profiles',
        detail:
          'Exothermic reactions release heat to surroundings (ΔH < 0; products are lower in enthalpy and more thermodynamically stable than reactants). Endothermic reactions absorb heat (ΔH > 0; surroundings cool).',
      },
      {
        heading: 'R1.1.3 Calorimetry & q = mcΔT Calculations',
        detail:
          'Calculate heat absorbed by water/solution via q = m c ΔT (c = 4.18 J g⁻¹ K⁻¹, m = mass of solution/water heated in grams), then convert to molar enthalpy ΔH = −q / (1000 × n_limiting) kJ mol⁻¹. Evaluate heat-loss errors and cooling-curve extrapolation.',
      },
      {
        heading: 'R1.1.4 Standard Enthalpy Changes (ΔH°)',
        detail:
          'Standard enthalpy ΔH° is measured at 100 kPa and a stated temperature (usually 298 K) with all reactants and products in their standard states — including ΔH°_f (forming 1 mol compound from elements) and ΔH°_c (complete combustion of 1 mol fuel).',
      },
    ],
    workedExample: {
      scenario:
        '50.0 cm³ of 1.00 mol dm⁻³ HCl reacts with 50.0 cm³ of 1.00 mol dm⁻³ NaOH; temperature rises by 6.6 °C. Calculate ΔH_neut.',
      analysis:
        'Total solution mass m = 100.0 g; q = 100.0 × 4.18 × 6.6 = 2758.8 J = 2.759 kJ. Moles H2O formed = 0.0500 mol. ΔH = −2.759 / 0.0500 = −55.2 kJ mol⁻¹.',
    },
    markschemeChecklist: [
      'Always use total mass of aqueous solution heated (NOT mass of added solid reactant) in q = mcΔT.',
      'Include the negative sign explicitly for exothermic ΔH and units kJ mol⁻¹.',
      'Identify heat loss to surroundings and incomplete combustion as primary systematic errors in spirit-burner calorimetry.',
    ],
    quickCheck: {
      question:
        'In a coffee-cup calorimeter, mixing two aqueous solutions causes the thermometer reading to drop by 4.2 °C. What is the sign of ΔH?',
      options: [
        'ΔH < 0 (exothermic)',
        'ΔH > 0 (endothermic — system absorbed heat from the solution)',
        'ΔH = 0',
      ],
      correctIndex: 1,
      explanation:
        'When the surroundings (solution) cool down, thermal energy has flowed into the chemical system, meaning the reaction is endothermic (ΔH > 0).',
    },
  },
  'chem-r1-1': {
    id: 'chem-r1-1',
    topicId: 'chem-r1',
    subIndex: 1,
    title: 'R1.2 Energy cycles in reactions',
    readTime: '7 min',
    summary:
      'Because enthalpy is a state function, indirect reaction enthalpies can be computed precisely using average bond enthalpies, Hess\'s Law cycles, and HL Born–Haber cycles.',
    coreConcepts: [
      {
        heading: 'R1.2.1 Average Bond Enthalpies & Gaseous Estimates',
        detail:
          'Bond breaking is endothermic (+) and bond forming is exothermic (−), so ΔH_rxn = ΣBE(bonds broken in reactants) − ΣBE(bonds formed in products). Values differ slightly from experimental ΔH because Data Booklet bond enthalpies are gaseous averages across many compounds.',
      },
      {
        heading: 'R1.2.2 Hess\'s Law & Thermodynamic Cycles',
        detail:
          'Hess\'s Law states that total enthalpy change is independent of pathway, depending only on initial and final states. Flip signs when reversing an equation and scale ΔH when multiplying stoichiometry.',
      },
      {
        heading: 'R1.2.3 Using ΔH°_f and ΔH°_c Data in Hess\'s Law',
        detail:
          'With enthalpies of formation (ΔH°_f of elements in standard states = 0): ΔH°_rxn = ΣΔH°_f(products) − ΣΔH°_f(reactants). With enthalpies of combustion: ΔH°_rxn = ΣΔH°_c(reactants) − ΣΔH°_c(products).',
      },
      {
        heading: 'R1.2.4–1.2.5 Born–Haber Cycles, Lattice & Solution Enthalpies (HL)',
        hlOnly: true,
        detail:
          'Born–Haber cycles connect ΔH°_f of an ionic lattice to atomization, ionization energy, electron affinity, and lattice enthalpy (ΔH°_lat). Combine lattice enthalpy and hydration enthalpies to compute enthalpy of solution: ΔH°_sol = ΔH°_lat + ΣΔH°_hyd.',
      },
    ],
    workedExample: {
      scenario:
        'Estimate ΔH for H2(g) + Cl2(g) -> 2HCl(g) using BE(H–H) = 436, BE(Cl–Cl) = 242, BE(H–Cl) = 431 kJ mol⁻¹.',
      analysis:
        'Broken = 436 + 242 = 678 kJ; Formed = 2 × 431 = 862 kJ. ΔH = 678 − 862 = −184 kJ mol⁻¹.',
    },
    markschemeChecklist: [
      'Double-check subtraction order: Broken − Formed (Bonds); Reactants − Products (Combustion); Products − Reactants (Formation).',
      'Watch factor of 2 or ½ carefully on diatomic atomization steps in Born–Haber cycles (e.g., ½Cl2(g) -> Cl(g)).',
      'Remember the second electron affinity of O⁻ -> O²⁻ is endothermic due to electrostatic repulsion.',
    ],
    quickCheck: {
      question:
        'Which formula correctly calculates ΔH°_rxn from standard enthalpies of formation (ΔH°_f)?',
      options: [
        'ΣΔH°_f(reactants) − ΣΔH°_f(products)',
        'ΣΔH°_f(products) − ΣΔH°_f(reactants)',
        'ΣΔH°_f(products) + ΣΔH°_f(reactants)',
      ],
      correctIndex: 1,
      explanation:
        'Formation arrows point from elements to both reactants and products, yielding Products minus Reactants.',
    },
  },
  'chem-r1-2': {
    id: 'chem-r1-2',
    topicId: 'chem-r1',
    subIndex: 2,
    title: 'R1.3 Energy from fuels',
    readTime: '6 min',
    summary:
      'Combustion of fossil fuels and biofuels releases chemical energy with distinct CO2 footprints, while electrochemical fuel cells convert fuel enthalpy directly into electricity.',
    coreConcepts: [
      {
        heading: 'R1.3.1 Complete vs. Incomplete Combustion of Fuels',
        detail:
          'Complete combustion in excess O2 yields CO2 and H2O with maximum energy output; limited O2 produces toxic CO (binds hemoglobin irreversibly) and soot (C) with lower enthalpy release.',
      },
      {
        heading: 'R1.3.2–1.3.3 Fossil Fuels, Biofuels & Specific Energy',
        detail:
          'Compare coal, crude oil, natural gas (CH4 releases least CO2 per kJ due to high H:C ratio), and renewable biofuels (bioethanol from fermentation, biodiesel via transesterification) using specific energy (kJ g⁻¹), energy density, and carbon-neutrality trade-offs.',
      },
      {
        heading: 'R1.3.4–1.3.5 Hydrogen & Methanol Fuel Cells',
        detail:
          'Fuel cells convert chemical energy directly to electrical energy continuously while fuel/O2 are supplied, achieving higher thermodynamic efficiency than combustion engines. Write acidic/alkaline half-equations (acidic H2 cell: anode H2 -> 2H⁺ + 2e⁻; cathode O2 + 4H⁺ + 4e⁻ -> 2H2O).',
      },
    ],
    workedExample: {
      scenario:
        'Compare methane (CH4, ΔH_c = −891 kJ mol⁻¹, M = 16.05) and octane (C8H18, ΔH_c = −5470 kJ mol⁻¹, M = 114.26) by specific energy.',
      analysis:
        'CH4 specific energy = 891 / 16.05 = 55.5 kJ g⁻¹; C8H18 = 5470 / 114.26 = 47.9 kJ g⁻¹. Methane yields more energy per gram AND less CO2 per kJ.',
    },
    markschemeChecklist: [
      'Balance combustion equations in strict C -> H -> O order.',
      'Contrast hydrogen fuel cell advantages (water-only tailpipe emission, high efficiency) with storage/production challenges.',
      'Distinguish specific energy (kJ g⁻¹ or MJ kg⁻¹) from energy density (kJ dm⁻³).',
    ],
    quickCheck: {
      question:
        'Why does natural gas (CH4) produce less CO2 per megajoule of heat than coal (mostly carbon)?',
      options: [
        'Methane does not contain carbon.',
        'Methane has a higher hydrogen-to-carbon ratio, so a larger share of combustion energy comes from forming H2O.',
        'Coal undergoes endothermic combustion.',
      ],
      correctIndex: 1,
      explanation:
        'Oxidizing H atoms releases substantial energy as H2O without emitting CO2, giving CH4 a lower carbon intensity per kJ.',
    },
  },
  'chem-r1-3': {
    id: 'chem-r1-3',
    topicId: 'chem-r1',
    subIndex: 3,
    title: 'R1.4 Entropy and spontaneity (HL)',
    readTime: '7 min',
    summary:
      'Higher Level thermodynamics unites enthalpy and entropy dispersal into Gibbs free energy (ΔG° = ΔH° − TΔS°) to predict thermodynamic spontaneity across temperatures.',
    coreConcepts: [
      {
        heading: 'R1.4.1 Entropy (S) & Matter/Energy Dispersal (HL)',
        hlOnly: true,
        detail:
          'Entropy S (J K⁻¹ mol⁻¹) quantifies the dispersal of matter and energy across accessible microstates. Entropy increases dramatically from solid -> liquid -> gas, when gas moles increase (Δn_gas > 0), during dissolution, and as temperature rises.',
      },
      {
        heading: 'R1.4.2 Predicting & Calculating Standard Entropy Change ΔS° (HL)',
        hlOnly: true,
        detail:
          'Compute ΔS°_rxn = ΣS°(products) − ΣS°(reactants) using Data Booklet absolute entropies (unlike ΔH°_f, elements have NON-ZERO positive S° at 298 K).',
      },
      {
        heading: 'R1.4.3 Gibbs Free Energy: ΔG° = ΔH° − TΔS° (HL)',
        hlOnly: true,
        detail:
          'Calculate ΔG° = ΔH° − TΔS° (ALWAYS divide ΔS° in J K⁻¹ mol⁻¹ by 1,000 to match kJ mol⁻¹!) or ΔG° = ΣΔG°_f(products) − ΣΔG°_f(reactants). ΔG° < 0 indicates a thermodynamically spontaneous reaction.',
      },
      {
        heading: 'R1.4.4 Temperature Dependence & Spontaneity Thresholds (HL)',
        hlOnly: true,
        detail:
          'Analyze all four (ΔH, ΔS) sign quadrants: (−, +) spontaneous at all T; (+, −) never spontaneous; (−, −) spontaneous at LOW T; (+, +) spontaneous at HIGH T above crossover temperature T = ΔH / ΔS. Note spontaneity says NOTHING about kinetic rate.',
      },
    ],
    workedExample: {
      scenario:
        'For CaCO3(s) -> CaO(s) + CO2(g), ΔH° = +178 kJ mol⁻¹ and ΔS° = +161 J K⁻¹ mol⁻¹. Find the minimum temperature for spontaneity.',
      analysis:
        'Set ΔG° = 0: T = ΔH° / ΔS° = 178 / 0.161 = 1106 K (833 °C). Above 1106 K, TΔS° > ΔH° so ΔG° < 0 and thermal decomposition becomes spontaneous.',
    },
    markschemeChecklist: [
      'Divide ΔS° by 1,000 before multiplying by T(K) and subtracting from ΔH° (kJ mol⁻¹).',
      'Predict the sign of ΔS° by inspecting Δn_gas first (e.g., 2 mol gas -> 3 mol gas means ΔS° > 0).',
      'Distinguish thermodynamic spontaneity (ΔG° < 0) from kinetic feasibility (high Ea can make a spontaneous reaction imperceptibly slow).',
    ],
    quickCheck: {
      question:
        'A reaction has ΔH° < 0 and ΔS° < 0. Under what temperature condition is it thermodynamically spontaneous?',
      options: [
        'At all temperatures',
        'At low temperatures (where |ΔH°| > |TΔS°|)',
        'At high temperatures only',
      ],
      correctIndex: 1,
      explanation:
        'Since −TΔS° is positive when ΔS° < 0, ΔG° = ΔH° − TΔS° stays negative only when T is low enough that the negative ΔH° dominates.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // REACTIVITY 2: HOW MUCH, HOW FAST & HOW FAR? (15 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'chem-r2-0': {
    id: 'chem-r2-0',
    topicId: 'chem-r2',
    subIndex: 0,
    title: 'R2.1 How much? The amount of chemical change',
    readTime: '6 min',
    summary:
      'Balanced chemical equations quantify exact reactant consumption, limiting reagents, titration analysis, percentage yield, and green-chemistry atom economy.',
    coreConcepts: [
      {
        heading: 'R2.1.1 Balancing Chemical & Net Ionic Equations',
        detail:
          'Stoichiometric coefficients conserve both atoms and total electric charge. Write net ionic equations by canceling aqueous spectator ions that remain unchanged on both sides.',
      },
      {
        heading: 'R2.1.2 Stoichiometric Mole Ratios & Titration Calculations',
        detail:
          'Follow the universal IB 3-step mole bridge: (1) convert known mass/volume/gas to moles, (2) multiply by the balanced equation mole ratio, (3) convert target moles back to mass, concentration, or volume — including back-titrations.',
      },
      {
        heading: 'R2.1.3 Limiting & Excess Reactants',
        detail:
          'Identify the limiting reactant by comparing (moles available / stoichiometric coefficient); the smallest ratio caps maximum product formation and determines leftover excess reactant.',
      },
      {
        heading: 'R2.1.4 Theoretical & Percentage Yield',
        detail:
          'Percentage yield = (actual experimental yield / theoretical stoichiometric yield) × 100%. Yields fall below 100% due to incomplete reaction, side reactions, reversible equilibria, or mechanical transfer losses.',
      },
      {
        heading: 'R2.1.5 Atom Economy & Green Chemistry',
        detail:
          'Atom economy = (molar mass of desired product / total molar mass of all reactants) × 100%. Addition reactions achieve 100% atom economy, whereas substitution and elimination routes generate waste by-products.',
      },
    ],
    workedExample: {
      scenario:
        '4.86 g of Mg reacts with 100 cm³ of 1.50 mol dm⁻³ HCl (Mg + 2HCl -> MgCl2 + H2). Identify the limiting reactant and moles of H2 formed.',
      analysis:
        'n(Mg) = 4.86 / 24.31 = 0.200 mol; n(HCl) = 0.100 × 1.50 = 0.150 mol. Required HCl for 0.200 mol Mg is 0.400 mol -> HCl is limiting! Moles H2 = 0.150 / 2 = 0.0750 mol.',
    },
    markschemeChecklist: [
      'Always prove which reactant is limiting with explicit mole-ratio working.',
      'Distinguish percentage yield (experimental efficiency) from atom economy (stoichiometric green-chemistry design).',
      'Keep full calculator precision during intermediate steps; round only the final answer to proper sig figs.',
    ],
    quickCheck: {
      question:
        'Why can a chemical reaction have a 95% experimental yield yet a poor 35% atom economy?',
      options: [
        'Yield measures experimental conversion efficiency, whereas atom economy reflects how much reactant mass ends up in unwanted stoichiometric by-products.',
        'Atom economy can never exceed percentage yield.',
        'Because the limiting reactant was calculated incorrectly.',
      ],
      correctIndex: 0,
      explanation:
        'Even if a reaction runs nearly to completion (high yield), generating heavy unwanted by-products gives a low atom economy.',
    },
  },
  'chem-r2-1': {
    id: 'chem-r2-1',
    topicId: 'chem-r2',
    subIndex: 1,
    title: 'R2.2 How fast? The rate of chemical change',
    readTime: '8 min',
    summary:
      'Collision geometry and Maxwell–Boltzmann energy distributions govern reaction rates, while HL rate laws, multi-step mechanisms, and the Arrhenius equation quantify activation barriers.',
    coreConcepts: [
      {
        heading: 'R2.2.1 Defining & Measuring Reaction Rate',
        detail:
          'Rate = −Δ[reactant]/Δt = +Δ[product]/Δt (mol dm⁻³ s⁻¹), measured experimentally by gas syringe volume, mass loss, colorimetry/absorbance, conductivity, or titration quenching. Instantaneous rate equals the tangent gradient of a concentration–time curve.',
      },
      {
        heading: 'R2.2.2–2.2.3 Collision Theory & Activation Energy (Ea)',
        detail:
          'Reactions occur only when colliding particles possess kinetic energy E ≥ Ea AND collide with correct steric orientation. Higher concentration, pressure, and surface area increase collision frequency.',
      },
      {
        heading: 'R2.2.4–2.2.5 Maxwell–Boltzmann Curves & Catalysts',
        detail:
          'Raising temperature flattens and shifts the Maxwell–Boltzmann curve right (constant area), sharply boosting the fraction of particles with E ≥ Ea. Catalysts provide an alternative pathway with LOWER Ea without altering ΔH or shifting the curve.',
      },
      {
        heading: 'R2.2.6–2.2.8 Rate Expressions, Reaction Order & Rate Constant k (HL)',
        hlOnly: true,
        detail:
          'Determine Rate = k[A]^m[B]^n from initial-rates tables (NOT overall stoichiometry!). Recognize 0th, 1st (constant half-life t½), and 2nd order concentration–time and rate–concentration graphs, and derive units of k cleanly.',
      },
      {
        heading: 'R2.2.9–2.2.11 Reaction Mechanisms & Rate-Determining Step (HL)',
        hlOnly: true,
        detail:
          'Elementary steps sum to the overall equation; intermediates are formed then consumed while catalysts are consumed then regenerated. Molecularity of the slow Rate-Determining Step (plus any fast pre-equilibrium) must match the experimental rate expression.',
      },
      {
        heading: 'R2.2.12–2.2.13 The Arrhenius Equation & Frequency Factor A (HL)',
        hlOnly: true,
        detail:
          'k = A e^(−Ea/RT) -> linear form ln k = (−Ea/R)(1/T) + ln A. Plotting ln k vs 1/T gives gradient = −Ea / R and y-intercept = ln A (where Arrhenius factor A accounts for collision frequency and steric orientation).',
      },
    ],
    workedExample: {
      scenario:
        'Doubling [A] doubles rate; doubling [B] quadruples rate. Write the rate law and deduce units of k.',
      analysis:
        '1st order in A, 2nd order in B -> Rate = k[A][B]² (overall order 3). Units of k = (mol dm⁻³ s⁻¹) / (mol dm⁻³)³ = dm⁶ mol⁻² s⁻¹.',
    },
    markschemeChecklist: [
      'Sketch Maxwell–Boltzmann curves starting at (0,0), asymmetric tail approaching x-axis, with equal total area at T1 and T2.',
      'State BOTH "higher collision frequency" AND "larger fraction of collisions with E ≥ Ea" (dominant effect!) when explaining temperature effects.',
      'Convert Ea from J mol⁻¹ to kJ mol⁻¹ (÷ 1,000) after multiplying Arrhenius slope by R = 8.314.',
    ],
    quickCheck: {
      question:
        'In a linear Arrhenius plot of ln(k) on the y-axis against 1/T (K⁻¹) on the x-axis, what does the gradient equal?',
      options: ['−Ea / R', '+Ea × R', 'ln(A)'],
      correctIndex: 0,
      explanation:
        'From ln k = (−Ea/R)(1/T) + ln A, the slope of ln k vs 1/T is strictly −Ea / R.',
    },
  },
  'chem-r2-2': {
    id: 'chem-r2-2',
    topicId: 'chem-r2',
    subIndex: 2,
    title: 'R2.3 How far? The extent of chemical change',
    readTime: '7 min',
    summary:
      'Reversible reactions in closed systems settle into dynamic equilibrium quantified by Kc, compared via reaction quotient Q, shifted by Le Chatelier\'s principle, and linked to ΔG° at HL.',
    coreConcepts: [
      {
        heading: 'R2.3.1 Dynamic Equilibrium in Closed Systems',
        detail:
          'At dynamic equilibrium in a closed system, forward and reverse reaction rates are EQUAL, macroscopic concentrations remain constant (NOT necessarily equal!), and reactions continue microscopically in both directions.',
      },
      {
        heading: 'R2.3.2–2.3.3 The Equilibrium Law (Kc) & Reaction Quotient (Q)',
        detail:
          'For aA + bB ⇌ cC + dD, Kc = [C]^c[D]^d / ([A]^a[B]^b) (omit pure solids and pure liquids). Compare non-equilibrium Q to Kc: Q < Kc shifts forward; Q > Kc shifts reverse; Q = Kc is at equilibrium.',
      },
      {
        heading: 'R2.3.4 Le Chatelier\'s Principle & Industrial Compromises',
        detail:
          'Changing concentration or pressure shifts equilibrium position to partially oppose the stress WITHOUT changing Kc. ONLY temperature changes Kc (raising T favors the endothermic direction). Catalysts speed approach to equilibrium equally without altering position or Kc.',
      },
      {
        heading: 'R2.3.5–2.3.7 ICE Tables & Linking ΔG° = −RT ln K (HL)',
        hlOnly: true,
        detail:
          'Use ICE tables (in moles, then divide by volume V!) to solve equilibrium concentrations and Kc. Connect thermodynamics to equilibrium via ΔG° = −RT ln K: K > 1 corresponds to ΔG° < 0 (product-favored); K < 1 to ΔG° > 0.',
      },
    ],
    workedExample: {
      scenario:
        '1.00 mol H2 and 1.00 mol I2 react in a 2.00 dm³ flask (H2 + I2 ⇌ 2HI). At equilibrium, 1.60 mol HI is present. Calculate Kc.',
      analysis:
        'Eq moles: H2 = 0.20, I2 = 0.20, HI = 1.60. Divide by 2.00 dm³: [H2] = [I2] = 0.10, [HI] = 0.80. Kc = (0.80)² / (0.10 × 0.10) = 64.',
    },
    markschemeChecklist: [
      'Always state that ONLY temperature changes the numerical value of Kc.',
      'Divide equilibrium moles by container volume BEFORE substituting into Kc.',
      'In ΔG° = −RT ln K, convert ΔG° from kJ mol⁻¹ to J mol⁻¹ (× 1,000) to match R = 8.314 J K⁻¹ mol⁻¹.',
    ],
    quickCheck: {
      question:
        'If the reaction quotient Q is currently GREATER than Kc (Q > Kc), how does the system respond?',
      options: [
        'Shifts forward to make more products.',
        'Shifts reverse toward reactants until Q falls to equal Kc.',
        'Kc increases automatically to match Q.',
      ],
      correctIndex: 1,
      explanation:
        'Q > Kc means excess product is present relative to equilibrium, so the reverse reaction dominates until Q = Kc.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // REACTIVITY 3: WHAT ARE THE MECHANISMS OF CHEMICAL CHANGE? (22 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'chem-r3-0': {
    id: 'chem-r3-0',
    topicId: 'chem-r3',
    subIndex: 0,
    title: 'R3.1 Proton transfer reactions',
    readTime: '9 min',
    summary:
      'Brønsted–Lowry proton transfers govern pH scales, strong vs. weak equilibria, titration curves, salt hydrolysis, indicators, and quantitative buffer design.',
    coreConcepts: [
      {
        heading: 'R3.1.1–3.1.2 Brønsted–Lowry Acids, Bases & Conjugate Pairs',
        detail:
          'A Brønsted–Lowry acid donates a proton (H⁺); a base accepts a proton. Conjugate acid–base pairs differ by exactly ONE proton (e.g., CH3COOH / CH3COO⁻, NH4⁺ / NH3).',
      },
      {
        heading: 'R3.1.3 Amphiprotic Species',
        detail:
          'Amphiprotic species (e.g., H2O, HCO3⁻, H2PO4⁻) can act as EITHER a proton donor or proton acceptor depending on their reaction partner.',
      },
      {
        heading: 'R3.1.4–3.1.5 The pH Scale & Ionic Product of Water (Kw)',
        detail:
          'pH = −log₁₀[H⁺] and [H⁺] = 10^(−pH); each 1-unit pH drop reflects a 10× jump in [H⁺]. Water auto-ionizes endothermically with Kw = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ at 298 K; raising temperature increases Kw and lowers neutral pH below 7 (while remaining neutral since [H⁺] = [OH⁻]!).',
      },
      {
        heading: 'R3.1.6–3.1.7 Strong vs. Weak Acids/Bases & Neutralization',
        detail:
          'Strong acids (HCl, HNO3, H2SO4) and bases (NaOH, KOH) dissociate completely; weak acids/bases establish reversible equilibria with lower electrical conductivity, slower Mg/carbonate rate, and higher pH for equimolar acids. Neutralization forms salt + water (exothermic).',
      },
      {
        heading: 'R3.1.8–3.1.10 pOH, Ka, Kb, pKa & pKb Relationships (HL)',
        hlOnly: true,
        detail:
          'At 298 K, pH + pOH = 14 and pKa + pKb = pKw = 14 (Ka × Kb = Kw for conjugate pairs). Stronger weak acids have larger Ka and smaller pKa; solve weak-acid pH using Ka ≈ [H⁺]² / [HA]_initial.',
      },
      {
        heading: 'R3.1.11–3.1.13 Acid–Base Titration Curves & Indicators (HL)',
        hlOnly: true,
        detail:
          'Sketch pH curves for all 4 strong/weak pairings: weak acid + strong base features a buffer region where half-equivalence pH = pKa and equivalence pH > 7. Choose an indicator whose pKa (color-change range pKa ± 1) lies strictly within the vertical equivalence jump.',
      },
      {
        heading: 'R3.1.14–3.1.15 Salt Hydrolysis & Buffer Action (HL)',
        hlOnly: true,
        detail:
          'Conjugate bases of weak acids hydrolyze water to give basic salts (e.g., CH3COONa, pH > 7); conjugate acids of weak bases give acidic salts (NH4Cl, pH < 7). Buffer solutions combine a weak acid/base with its conjugate salt to neutralize small additions of H⁺ or OH⁻.',
      },
      {
        heading: 'R3.1.16–3.1.17 Quantitative Buffer pH & Dilution Effects (HL)',
        hlOnly: true,
        detail:
          'Apply Henderson–Hasselbalch: pH = pKa + log([A⁻]/[HA]) (or pOH = pKb + log([BH⁺]/[B])). Buffer capacity peaks when [A⁻] = [HA] (pH = pKa); modest dilution leaves the ratio [A⁻]/[HA] — and therefore buffer pH — unchanged, though capacity decreases.',
      },
    ],
    workedExample: {
      scenario:
        'A buffer contains 0.20 mol dm⁻³ ethanoic acid (pKa = 4.76) and 0.40 mol dm⁻³ sodium ethanoate. Calculate its pH.',
      analysis:
        'pH = pKa + log([A⁻]/[HA]) = 4.76 + log(0.40 / 0.20) = 4.76 + 0.30 = 5.06.',
    },
    markschemeChecklist: [
      'Clarify that pure water at 50 °C (pH ≈ 6.6) is STILL neutral because [H⁺] = [OH⁻].',
      'Always distinguish concentration (mol dm⁻³) from strength (degree of ionization).',
      'Locate the half-equivalence point on weak-acid titration curves directly: pH = pKa.',
    ],
    quickCheck: {
      question:
        'During the titration of a weak acid with strong NaOH(aq), what is true at the half-equivalence point?',
      options: ['pH = 7.00 always', 'pH = pKa of the weak acid', '[H⁺] = [OH⁻]'],
      correctIndex: 1,
      explanation:
        'At half-equivalence, exactly half the weak acid has been neutralized into its conjugate base ([HA] = [A⁻]), so pH = pKa + log(1) = pKa.',
    },
  },
  'chem-r3-1': {
    id: 'chem-r3-1',
    topicId: 'chem-r3',
    subIndex: 1,
    title: 'R3.2 Electron transfer reactions',
    readTime: '8 min',
    summary:
      'Redox reactions transfer electrons across species — powering spontaneous voltaic cells, rechargeable batteries, electrolytic cells, organic oxidation/reduction, and electroplating.',
    coreConcepts: [
      {
        heading: 'R3.2.1–3.2.3 Oxidation States, Redox Agents & Half-Equations',
        detail:
          'OIL RIG: Oxidation is loss of electrons (oxidation state increases); Reduction is gain (oxidation state decreases). Oxidizing agents are reduced; reducing agents are oxidized. Balance acidic half-equations using H2O, H⁺, and e⁻ before equalizing electrons.',
      },
      {
        heading: 'R3.2.4–3.2.5 Activity Series & Metal/Halogen Displacement',
        detail:
          'More reactive metals (stronger reducing agents) displace less reactive metal ions from solution (e.g., Zn + Cu²⁺ -> Zn²⁺ + Cu); more reactive halogens (stronger oxidizing agents) displace less reactive halide ions.',
      },
      {
        heading: 'R3.2.6–3.2.7 Voltaic (Galvanic) Cells & Batteries',
        detail:
          'Spontaneous redox reactions generate electrical current: oxidation occurs at the negative anode, reduction at the positive cathode, electrons flow anode -> cathode via the wire, and a salt bridge supplies mobile ions to maintain electrical neutrality.',
      },
      {
        heading: 'R3.2.8–3.2.9 Electrolytic Cells & Molten/Aqueous Electrolysis',
        detail:
          'An external power supply drives non-spontaneous redox: oxidation STILL occurs at the anode (now +) and reduction at the cathode (now −). In aqueous electrolysis, water competes with dissolved ions depending on E° and concentration (e.g., concentrated NaCl yields Cl2 at the anode).',
      },
      {
        heading: 'R3.2.10–3.2.12 Standard Electrode Potentials (E°) & ΔG° = −nFE° (HL)',
        hlOnly: true,
        detail:
          'Referenced against the Standard Hydrogen Electrode (SHE = 0.00 V, 298 K, 100 kPa, 1 mol dm⁻³ H⁺). Compute E°_cell = E°(cathode) − E°(anode) without scaling E° by stoichiometry. Spontaneous when E°_cell > 0, linked via ΔG° = −nFE°_cell.',
      },
      {
        heading: 'R3.2.13–3.2.16 Organic Redox & Electroplating Applications (HL)',
        hlOnly: true,
        detail:
          'Primary alcohols oxidize with acidified Cr2O7²⁻ to aldehydes (distillation) or carboxylic acids (reflux); secondary alcohols yield ketones; tertiary resist oxidation. Reduce carbonyls/carboxylic acids with NaBH4 or LiAlH4. Electroplating places the target object at the cathode to deposit a uniform metal layer from an electrolyte of its ions.',
      },
    ],
    workedExample: {
      scenario:
        'Given E°(Ag⁺/Ag) = +0.80 V and E°(Mg²⁺/Mg) = −2.37 V, calculate E°_cell and ΔG° (F = 96,500 C mol⁻¹).',
      analysis:
        'Ag⁺ is reduced at cathode; Mg is oxidized at anode (n = 2 mol e⁻). E°_cell = +0.80 − (−2.37) = +3.17 V. ΔG° = −2 × 96500 × 3.17 / 1000 = −612 kJ mol⁻¹.',
    },
    markschemeChecklist: [
      'Never multiply E° values when balancing electron stoichiometry — E° is an intensive property.',
      'State "Anode = Oxidation, Cathode = Reduction" for BOTH voltaic and electrolytic cells.',
      'Specify "acidified K2Cr2O7(aq) + distillation" (aldehyde) vs "reflux" (carboxylic acid) in organic redox.',
    ],
    quickCheck: {
      question: 'Which statement holds true for BOTH voltaic cells and electrolytic cells?',
      options: [
        'The anode is always negatively charged.',
        'Oxidation always occurs at the anode and reduction always occurs at the cathode.',
        'E°_cell is always positive.',
      ],
      correctIndex: 1,
      explanation:
        'Electrode sign flips between voltaic and electrolytic cells, but Anode = Oxidation and Cathode = Reduction universally.',
    },
  },
  'chem-r3-2': {
    id: 'chem-r3-2',
    topicId: 'chem-r3',
    subIndex: 2,
    title: 'R3.3 Electron sharing reactions',
    readTime: '5 min',
    summary:
      'UV light cleaves halogen bonds homolytically to create reactive free radicals with unpaired electrons, driving chain substitution reactions with otherwise unreactive alkanes.',
    coreConcepts: [
      {
        heading: 'R3.3.1 Radicals & Unpaired Electron Species',
        detail:
          'A free radical (e.g., Cl•, •CH3) is an electrically neutral molecular entity possessing an unpaired electron, making it highly reactive as it seeks to pair its lone electron.',
      },
      {
        heading: 'R3.3.2 Homolytic Fission & UV Initiation',
        detail:
          'Homolytic fission breaks a covalent bond symmetrically so each fragment keeps ONE bonding electron (drawn with single-barbed fish-hook arrows at HL): Cl–Cl —(UV)→ 2 Cl•. Strong C–C and C–H alkane bonds do not cleave under typical UV halogenation.',
      },
      {
        heading: 'R3.3.3 Free-Radical Substitution of Alkanes',
        detail:
          'Proceeds via Initiation (Cl2 -> 2Cl•), Propagation (CH4 + Cl• -> •CH3 + HCl; •CH3 + Cl2 -> CH3Cl + Cl•, regenerating Cl•), and Termination (any two radicals combine: •CH3 + •CH3 -> C2H6). Further substitution produces a mixture of polychlorinated products (CH2Cl2, CHCl3, CCl4).',
      },
    ],
    workedExample: {
      scenario:
        'Write both propagation steps and one termination step explaining why trace ethane (C2H6) forms during chlorination of methane.',
      analysis:
        'Propagation 1: CH4 + Cl• -> •CH3 + HCl. Propagation 2: •CH3 + Cl2 -> CH3Cl + Cl•. Trace ethane forms via radical–radical termination: •CH3 + •CH3 -> C2H6.',
    },
    markschemeChecklist: [
      'Show the radical dot (•) explicitly on every radical species in initiation, propagation, and termination equations.',
      'Ensure each propagation step consumes one radical and generates one new radical.',
      'Never include H• radicals in alkane halogenation propagation — H abstracts cleanly to form HCl.',
    ],
    quickCheck: {
      question:
        'What distinguishes homolytic fission from heterolytic fission of a covalent bond?',
      options: [
        'Homolytic fission gives one electron to each atom (forming radicals); heterolytic gives both electrons to one atom (forming ions).',
        'Homolytic fission produces carbocations.',
        'Heterolytic fission requires UV light.',
      ],
      correctIndex: 0,
      explanation:
        'Homolytic cleavage splits the shared pair equally (1e⁻ each -> two radicals), whereas heterolytic cleavage sends both electrons to the more electronegative fragment.',
    },
  },
  'chem-r3-3': {
    id: 'chem-r3-3',
    topicId: 'chem-r3',
    subIndex: 3,
    title: 'R3.4 Electron-pair sharing reactions',
    readTime: '8 min',
    summary:
      'Electron-rich nucleophiles donate electron pairs to electron-deficient electrophiles — unifying Lewis acid–base chemistry, SN1/SN2 substitution, alkene addition, and aromatic substitution.',
    coreConcepts: [
      {
        heading: 'R3.4.1–3.4.3 Nucleophiles, Heterolytic Fission & Nucleophilic Substitution',
        detail:
          'A nucleophile donates an electron pair (e.g., OH⁻, CN⁻, NH3) to an electron-deficient carbon (δ+ in C–X) while heterolytic fission departs the halide leaving group (X⁻). Reaction rate follows C–X bond strength: C–I > C–Br > C–Cl.',
      },
      {
        heading: 'R3.4.4–3.4.5 Electrophiles & Electrophilic Addition to Alkenes',
        detail:
          'Electron-rich C=C π bonds attract electrophiles (H⁺, Br2, H2O/H⁺) across the double bond, breaking the π bond to form saturated addition products (bromine water decolorizes from orange-brown to colorless as the classic alkene test).',
      },
      {
        heading: 'R3.4.6–3.4.7 Lewis Acids, Lewis Bases & Coordination Complexes (HL)',
        hlOnly: true,
        detail:
          'A Lewis base is an electron-pair donor (nucleophile/ligand); a Lewis acid is an electron-pair acceptor (electrophile/metal cation or BF3). Transition-metal complex formation is a classic Lewis acid–base reaction.',
      },
      {
        heading: 'R3.4.8–3.4.10 SN1 vs. SN2 Mechanisms & Stereospecificity (HL)',
        hlOnly: true,
        detail:
          'Primary haloalkanes react via concerted bimolecular SN2 (Rate = k[RX][Nu⁻], backside attack -> Walden inversion, polar aprotic solvent). Tertiary haloalkanes react via two-step unimolecular SN1 (Rate = k[RX], planar carbocation intermediate -> racemic mixture, polar protic solvent).',
      },
      {
        heading: 'R3.4.11–3.4.13 Markovnikov Addition & Electrophilic Substitution of Benzene (HL)',
        hlOnly: true,
        detail:
          'Unsymmetrical alkene addition favors the more substituted carbocation intermediate (3° > 2° > 1° due to positive inductive stabilization -> Markovnikov\'s rule). Benzene undergoes electrophilic substitution (e.g., nitration with NO2⁺ from conc. HNO3/H2SO4) rather than addition to preserve its stabilized delocalized π ring.',
      },
    ],
    workedExample: {
      scenario:
        'Predict the major product when HBr adds to propene (CH3CH=CH2) and explain via carbocation stability.',
      analysis:
        'Electrophilic H⁺ attaches to C-1, forming the secondary carbocation CH3–CH⁺–CH3 (stabilized by two electron-donating methyl groups) rather than the less stable primary carbocation. Br⁻ then attacks C-2 to give 2-bromopropane as the major product.',
    },
    markschemeChecklist: [
      'Draw double-barbed curly arrows starting STRICTLY from a lone pair or covalent bond and pointing to an electron-deficient atom.',
      'Show partial charges (δ+/δ−), full transition-state brackets (SN2), or planar carbocation intermediate (SN1).',
      'Always state that benzene resists addition to preserve its delocalized π aromatic stabilization energy.',
    ],
    quickCheck: {
      question:
        'Why does 2-bromo-2-methylpropane (a tertiary haloalkane) react predominantly by an SN1 rather than SN2 mechanism?',
      options: [
        'Three bulky methyl groups sterically hinder backside SN2 attack AND stabilize the planar tertiary carbocation intermediate.',
        'Tertiary carbons cannot bond to bromine.',
        'SN1 requires a polar aprotic solvent.',
      ],
      correctIndex: 0,
      explanation:
        'Steric hindrance blocks concerted SN2 backside attack while three electron-donating alkyl groups stabilize the 3° carbocation via the positive inductive effect.',
    },
  },
};

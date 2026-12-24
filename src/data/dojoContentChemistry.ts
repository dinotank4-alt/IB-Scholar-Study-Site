import type { DojoSubtopicPack } from './dojoContentTypes';

/**
 * RevisionDojo-aligned authentic IBDP Chemistry (First Assessment 2025) teaching packs
 * Covers all 22 syllabus subtopics (S1.1–R3.4) spanning all 110 micro-lessons.
 */
export const DOJO_CHEMISTRY: Record<string, DojoSubtopicPack> = {
  'chem-s1-0': {
    learningObjectives: [
      'Distinguish pure elements and compounds from homogeneous and heterogeneous mixtures and select the appropriate physical separation method.',
      'Explain solid, liquid, and gas properties and heating-curve plateaus using Kinetic Molecular Theory (KMT).',
      'Convert between Celsius and Kelvin temperatures and link Kelvin temperature directly to average particle kinetic energy.',
    ],
    keyDefinitions: [
      {
        term: 'Homogeneous Mixture',
        definition: 'A mixture with uniform composition and a single visible phase throughout (e.g., aqueous NaCl, bronze alloy, clean air).',
      },
      {
        term: 'Sublimation vs. Deposition',
        definition: 'Sublimation is the direct endothermic transition from solid to gas (e.g., dry ice CO₂); deposition is the reverse exothermic transition from gas to solid.',
      },
      {
        term: 'Kelvin Temperature (T)',
        definition: 'Absolute temperature scale directly proportional to average translational kinetic energy of particles (0 K = −273.15 °C).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Temperature Conversion',
        expression: 'T (K) = T (°C) + 273.15',
        note: 'Always convert temperatures to Kelvin before using gas laws or thermodynamic equations; ΔT in K equals ΔT in °C.',
      },
      {
        label: 'Chromatography Retardation Factor',
        expression: 'Rf = (distance moved by solute) / (distance moved by solvent front)',
        note: 'Rf is dimensionless and always between 0 and 1; measured from the pencil baseline.',
      },
    ],
    comparisonTable: {
      title: 'States of Matter & Separation Techniques',
      headers: ['State / Method', 'Particle Arrangement & Motion', 'Key Physical Property Used'],
      rows: [
        ['Solid (s)', 'Closely packed in fixed lattice; vibrate about fixed positions', 'Fixed shape and fixed volume; highest IMF relative to KE'],
        ['Liquid (l)', 'Close together but disordered; particles slide past neighbors', 'Fixed volume, takes shape of container'],
        ['Gas (g)', 'Far apart; rapid random translational motion', 'Compressible; fills entire container volume'],
        ['Distillation / Chromatography', 'Separates miscible liquids / dissolved pigments', 'Difference in boiling points / differential solubility & affinity'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Saying temperature increases during melting or boiling because heat is still being added.',
        correction: 'During a phase change, absorbed thermal energy increases potential energy to overcome intermolecular forces while average kinetic energy (and temperature) stays constant.',
      },
      {
        mistake: 'Claiming covalent bonds inside H₂O break when liquid water boils.',
        correction: 'Boiling breaks intermolecular hydrogen bonds between H₂O molecules; intramolecular O–H covalent bonds remain intact.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which physical separation technique is best suited to separate a mixture of miscible ethanol (bp 78 °C) and water (bp 100 °C)?',
        options: ['Filtration', 'Fractional distillation', 'Paper chromatography'],
        correctIndex: 1,
        explanation: 'Miscible liquids with different boiling points are separated by fractional distillation; filtration only separates insoluble solids from liquids.',
      },
      {
        question: 'A gas sample is warmed from 27 °C to 327 °C. By what factor does the average translational kinetic energy of its particles increase?',
        options: ['It doubles (×2), because 300 K rises to 600 K.', 'It increases by a factor of 12 (327 / 27).', 'It stays constant because molar mass is unchanged.'],
        correctIndex: 0,
        explanation: 'Average KE is proportional to Kelvin temperature: 27 °C = 300 K and 327 °C = 600 K, so average KE doubles.',
      },
    ],
  },

  'chem-s1-1': {
    learningObjectives: [
      'Deduce proton, neutron, and electron counts for neutral atoms, isotopes, cations, and anions from nuclide notation ᴬ_Z X.',
      'Explain why isotopes share virtually identical chemical properties yet differ slightly in mass-dependent physical properties.',
      'Interpret mass spectra (m/z vs. % abundance) to calculate relative atomic mass (Ar) or unknown isotopic abundances.',
    ],
    keyDefinitions: [
      {
        term: 'Atomic Number (Z)',
        definition: 'Number of protons in the nucleus; uniquely identifies the element.',
      },
      {
        term: 'Mass Number (A)',
        definition: 'Total number of nucleons (protons + neutrons) in the nucleus of an atom.',
      },
      {
        term: 'Relative Atomic Mass (Ar)',
        definition: 'Weighted average mass of an atom of an element relative to 1/12 the mass of one carbon-12 atom (dimensionless).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Subatomic Particle Counts',
        expression: 'Protons = Z  |  Neutrons = A − Z  |  Electrons = Z − charge',
        note: 'Cations (+) lose electrons; anions (−) gain electrons. Protons never change during chemical ionization.',
      },
      {
        label: 'Weighted Relative Atomic Mass',
        expression: 'Ar = Σ (isotopic mass × % abundance) / 100',
        note: 'For two unknown abundances, assign x and (100 − x) and solve linearly.',
      },
    ],
    comparisonTable: {
      title: 'Subatomic Particles Summary',
      headers: ['Particle', 'Relative Mass', 'Relative Charge', 'Location'],
      rows: [
        ['Proton (p⁺)', '1', '+1', 'Nucleus'],
        ['Neutron (n⁰)', '1', '0', 'Nucleus'],
        ['Electron (e⁻)', '≈ 1/1836 (negligible)', '−1', 'Shells / orbitals outside nucleus'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Adding electrons to positive ions (e.g., saying Fe³⁺ has 26 + 3 = 29 electrons).',
        correction: 'Positive charge means electrons were LOST: Fe³⁺ has 26 − 3 = 23 electrons.',
      },
      {
        mistake: 'Writing units like g mol⁻¹ after Relative Atomic Mass (Ar).',
        correction: 'Ar is a dimensionless ratio relative to 1/12 of ¹²C; Molar Mass (M) carries units of g mol⁻¹.',
      },
    ],
    extraQuestions: [
      {
        question: 'Gallium has two natural isotopes: ⁶⁹Ga (60.1%) and ⁷¹Ga (39.9%). What is the relative atomic mass (Ar) of gallium?',
        options: ['70.00', '69.80', '70.20'],
        correctIndex: 1,
        explanation: 'Ar = (69 × 60.1 + 71 × 39.9) / 100 = (4146.9 + 2832.9) / 100 = 69.80.',
      },
      {
        question: 'Why do ¹²C and ¹⁴C undergo the same chemical reactions with oxygen gas?',
        options: [
          'They have the same mass number and density.',
          'They have the same atomic number and identical electron configurations.',
          'They contain the same number of neutrons in the nucleus.',
        ],
        correctIndex: 1,
        explanation: 'Chemical reactivity depends on valence electrons; isotopes have identical proton and electron arrangements.',
      },
    ],
  },

  'chem-s1-2': {
    learningObjectives: [
      'Explain how discrete line emission spectra and convergence limits provide direct evidence for quantized atomic energy levels.',
      'Write full and condensed electron configurations for atoms and ions up to Z = 36, including Cr, Cu, and transition-metal cations.',
      'Interpret first ionization energy trends across periods and successive ionization energy jumps to deduce valence shells (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Atomic Orbital',
        definition: 'A region of space around the nucleus with high probability of finding up to two electrons of opposite spin.',
      },
      {
        term: 'Convergence Limit',
        definition: 'High-frequency limit of a spectral series where adjacent energy levels merge (n → ∞), corresponding to complete ionization.',
      },
      {
        term: 'First Ionization Energy (IE₁)',
        definition: 'Minimum energy required to remove one mole of electrons from one mole of gaseous atoms: X(g) → X⁺(g) + e⁻.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Planck–Einstein Photon Energy',
        expression: 'E = hν = hc / λ   (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹)',
        note: 'Higher frequency ν and shorter wavelength λ mean higher photon energy ΔE.',
      },
      {
        label: 'Orbital Filling & Exceptions',
        expression: '1s 2s 2p 3s 3p 4s 3d 4p  |  Cr: [Ar] 4s¹ 3d⁵  |  Cu: [Ar] 4s¹ 3d¹⁰',
        note: 'When ionizing d-block metals (e.g., Fe → Fe²⁺), ALWAYS remove 4s electrons before 3d electrons.',
      },
    ],
    comparisonTable: {
      title: 'Hydrogen Spectral Series & Sublevel Capacities',
      headers: ['Series / Sublevel', 'Transition / Orbitals', 'Spectral Region / Max Electrons'],
      rows: [
        ['Lyman Series', 'Transitions ending at n = 1', 'Ultraviolet (highest energy)'],
        ['Balmer Series', 'Transitions ending at n = 2', 'Visible light'],
        ['Paschen Series', 'Transitions ending at n = 3', 'Infrared (lowest energy)'],
        ['s / p / d / f sublevels', '1 / 3 / 5 / 7 orbitals', '2 / 6 / 10 / 14 electrons max'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing Fe²⁺ as [Ar] 4s² 3d⁴ by removing 3d electrons first.',
        correction: 'Once occupied, 4s lies higher in energy than 3d, so 4s electrons are always lost first: Fe²⁺ is [Ar] 3d⁶.',
      },
      {
        mistake: 'Forgetting state symbols (g) when writing ionization energy equations.',
        correction: 'IB markschemes strictly require gaseous state symbols: X(g) → X⁺(g) + e⁻.',
      },
    ],
    extraQuestions: [
      {
        question: 'Why is the first ionization energy of Aluminum (13) lower than that of Magnesium (12)?',
        options: [
          'Aluminum has a smaller nuclear charge than Magnesium.',
          'Aluminum loses an electron from a higher-energy 3p orbital that is shielded by the filled 3s² subshell.',
          'Magnesium has spin-paired electrons in its 3p orbital.',
        ],
        correctIndex: 1,
        explanation: 'Mg is [Ne] 3s² while Al is [Ne] 3s² 3p¹; the 3p electron sits further from the nucleus and is shielded by 3s², requiring less energy to remove.',
      },
      {
        question: 'An element shows successive ionization energies (kJ mol⁻¹): 738, 1451, 7733, 10543. Which group does it belong to?',
        options: ['Group 1', 'Group 2', 'Group 13'],
        correctIndex: 1,
        explanation: 'The massive jump occurs between the 2nd and 3rd ionization energies, proving there are 2 valence electrons (Group 2, specifically Mg).',
      },
    ],
  },

  'chem-s1-3': {
    learningObjectives: [
      'Convert fluently between mass, moles, number of particles (Avogadro constant), and molar concentration.',
      'Determine empirical and molecular formulas from percentage composition or combustion analysis data.',
      'Calculate solution concentrations, serial dilutions (C₁V₁ = C₂V₂), and standard solution preparations accurately.',
    ],
    keyDefinitions: [
      {
        term: 'The Mole (mol)',
        definition: 'Amount of substance containing exactly 6.02 × 10²³ elementary entities (Avogadro constant N_A).',
      },
      {
        term: 'Empirical Formula',
        definition: 'Simplest whole-number ratio of atoms of each element in a compound.',
      },
      {
        term: 'Molar Concentration (c)',
        definition: 'Amount of solute in moles dissolved per cubic decimeter (dm³ = 1 L) of solution.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Core Mole Equations',
        expression: 'n = m / M  |  N = n × N_A  |  n = c × V (dm³)',
        note: 'Convert cm³ to dm³ by dividing by 1,000 before using n = cV.',
      },
      {
        label: 'Dilution & Molecular Formula Ratio',
        expression: 'c₁V₁ = c₂V₂   |   Multiplier = M(molecular) / M(empirical)',
        note: 'In dilution, moles of solute remain constant while solvent volume increases.',
      },
    ],
    comparisonTable: {
      title: 'Empirical Formula Workflow (Percent → Formula)',
      headers: ['Step', 'Operation', 'Example (CH₂O, M = 180 g mol⁻¹)'],
      rows: [
        ['1. Mass → Moles', 'Divide each % or mass by Ar', 'C: 40/12=3.33, H: 6.7/1=6.7, O: 53.3/16=3.33'],
        ['2. Divide by smallest', 'Divide all mole values by lowest value', 'C: 1, H: 2, O: 1 → Empirical = CH₂O'],
        ['3. Scale to Molecular', 'Multiply empirical by M_actual / M_emp', '180 / 30 = 6 → Molecular = C₆H₁₂O₆'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using cm³ directly in n = cV without dividing by 1000.',
        correction: 'Concentration is in mol dm⁻³, so 25.0 cm³ must be entered as 0.0250 dm³.',
      },
      {
        mistake: 'Rounding 1.5 or 1.33 to 1 during empirical formula calculation.',
        correction: 'Multiply all ratios by 2 (for .5) or 3 (for .33/.67) to obtain exact whole numbers.',
      },
    ],
    extraQuestions: [
      {
        question: 'What volume of 2.00 mol dm⁻³ HCl is needed to prepare 250 cm³ of 0.400 mol dm⁻³ HCl by dilution?',
        options: ['50.0 cm³', '100 cm³', '12.5 cm³'],
        correctIndex: 0,
        explanation: 'Using c₁V₁ = c₂V₂: 2.00 × V₁ = 0.400 × 250 → V₁ = 100 / 2.00 = 50.0 cm³.',
      },
      {
        question: 'A hydrocarbon contains 80.0% carbon and 20.0% hydrogen by mass and has Mr = 30.0. What is its molecular formula?',
        options: ['CH₃', 'C₂H₆', 'C₂H₄'],
        correctIndex: 1,
        explanation: 'Moles: C = 80/12 = 6.67, H = 20/1 = 20 → ratio 1:3 (CH₃, Mr = 15). Multiplier = 30 / 15 = 2 → C₂H₆.',
      },
    ],
  },

  'chem-s1-4': {
    learningObjectives: [
      'State the kinetic assumptions of an ideal gas and explain the exact conditions under which real gases deviate.',
      'Apply the ideal gas equation PV = nRT and combined gas law P₁V₁/T₁ = P₂V₂/T₂ with consistent SI units.',
      'Use Avogadro\'s law and molar gas volume at STP (22.7 dm³ mol⁻¹ at 273 K, 100 kPa) in gas stoichiometry.',
    ],
    keyDefinitions: [
      {
        term: 'Ideal Gas Assumptions',
        definition: 'Gas particles have negligible individual volume compared to container volume and zero intermolecular attractive forces; collisions are perfectly elastic.',
      },
      {
        term: 'STP (IB Standard)',
        definition: '273.15 K (0 °C) and 100 kPa, where 1.00 mol of any ideal gas occupies 22.7 dm³.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Ideal Gas Equation',
        expression: 'PV = nRT   (R = 8.31 J K⁻¹ mol⁻¹)',
        note: 'Unit pairs that work directly: (P in Pa, V in m³) OR (P in kPa, V in dm³). T MUST be in Kelvin!',
      },
      {
        label: 'Combined Gas Law & Molar Mass Form',
        expression: 'P₁V₁ / T₁ = P₂V₂ / T₂   |   M = mRT / (PV)',
        note: 'Rearranging PV = (m/M)RT lets you determine molar mass of a volatile liquid directly.',
      },
    ],
    comparisonTable: {
      title: 'Ideal vs. Real Gas Behavior',
      headers: ['Condition', 'Behavior Relative to Ideal', 'Molecular Reason'],
      rows: [
        ['High T, Low P', 'Approaches ideal behavior', 'Particles far apart; high KE overcomes IMFs'],
        ['Low Temperature', 'Deviates negatively (PV/nRT < 1)', 'Low KE allows intermolecular attractions to pull particles together'],
        ['High Pressure', 'Deviates positively (PV/nRT > 1)', 'Finite molecular volume becomes a significant fraction of container V'],
        ['Polar gases (NH₃, H₂O)', 'Stronger deviation than He / H₂', 'Strong hydrogen bonding violates zero-IMF assumption'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using 24.0 dm³ mol⁻¹ at STP or plugging °C into PV = nRT.',
        correction: 'IB STP (273 K, 100 kPa) uses V_m = 22.7 dm³ mol⁻¹, and T must always be converted to Kelvin.',
      },
      {
        mistake: 'Mixing Pa with dm³ (off by a factor of 1000).',
        correction: 'Match kPa with dm³, or Pa with m³ (1 m³ = 1000 dm³).',
      },
    ],
    extraQuestions: [
      {
        question: 'Under which conditions does a real gas such as CO₂ behave MOST like an ideal gas?',
        options: ['Low temperature and high pressure', 'High temperature and low pressure', 'Low temperature and low pressure'],
        correctIndex: 1,
        explanation: 'At high T (high KE) and low P (large spacing), both intermolecular attractions and particle volume become negligible.',
      },
      {
        question: 'A 0.50 mol sample of an ideal gas occupies 12.4 dm³ at 298 K. What is its pressure in kPa? (R = 8.31)',
        options: ['100 kPa', '200 kPa', '50 kPa'],
        correctIndex: 0,
        explanation: 'P = nRT / V = (0.50 × 8.31 × 298) / 12.4 ≈ 1238 / 12.4 ≈ 100 kPa.',
      },
    ],
  },

  'chem-s2-0': {
    learningObjectives: [
      'Describe ionic bonding as non-directional electrostatic attraction between oppositely charged ions in a 3D crystal lattice.',
      'Write formulas for ionic compounds containing polyatomic ions (NH₄⁺, OH⁻, NO₃⁻, CO₃²⁻, SO₄²⁻, PO₄³⁻).',
      'Explain melting point, brittleness, solubility, and electrical conductivity of ionic solids vs. molten/aqueous states.',
    ],
    keyDefinitions: [
      {
        term: 'Ionic Bond',
        definition: 'Electrostatic attraction between positively charged cations and negatively charged anions arranged in a giant 3D lattice.',
      },
      {
        term: 'Lattice Enthalpy',
        definition: 'Enthalpy change when 1 mole of solid ionic compound separates into gaseous ions; increases with higher ionic charge and smaller ionic radii.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Coulombic Lattice Strength Trend',
        expression: 'Lattice strength ∝ (q⁺ × q⁻) / (r⁺ + r⁻)',
        note: 'MgO (2+, 2−; small radii) has a far higher melting point (~2852 °C) than NaCl (1+, 1−; ~801 °C).',
      },
      {
        label: 'Essential IB Polyatomic Ions',
        expression: 'NH₄⁺ · OH⁻ · NO₃⁻ · HCO₃⁻ · CO₃²⁻ · SO₄²⁻ · PO₄³⁻',
        note: 'Balance total positive and negative charges to zero when writing formulas (e.g., Al₂(SO₄)₃).',
      },
    ],
    comparisonTable: {
      title: 'Physical Properties of Ionic Compounds Explained',
      headers: ['Property', 'Observation', 'Structural Explanation'],
      rows: [
        ['Melting / Boiling Point', 'Very high (typically > 700 °C)', 'Large thermal energy needed to overcome strong electrostatic lattice forces'],
        ['Electrical Conductivity (Solid)', 'Non-conductor', 'Ions are locked in fixed lattice positions and cannot move'],
        ['Conductivity (Molten / Aqueous)', 'Good conductor', 'Mobile ions are free to move and carry charge to electrodes'],
        ['Mechanical Behavior', 'Brittle (shatters under stress)', 'Shifting a layer aligns like charges (+/+ and −/−), causing repulsion'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Saying molten NaCl conducts electricity because of "free electrons".',
        correction: 'Ionic conductors carry charge via mobile IONS, never delocalized electrons.',
      },
      {
        mistake: 'Referring to "molecules of NaCl".',
        correction: 'Ionic compounds form continuous giant lattices, not discrete molecules; NaCl is an empirical formula unit.',
      },
    ],
    extraQuestions: [
      {
        question: 'Why is the melting point of MgO (2852 °C) significantly higher than that of NaF (993 °C)?',
        options: [
          'MgO forms covalent molecules while NaF is ionic.',
          'Mg²⁺ and O²⁻ carry double the ionic charges of Na⁺ and F⁻, creating much stronger electrostatic attractions.',
          'Oxygen has a larger molar mass than fluorine.',
        ],
        correctIndex: 1,
        explanation: 'Greater ionic charges (+2/−2 vs. +1/−1) dramatically increase lattice enthalpy and melting point.',
      },
      {
        question: 'What is the correct chemical formula for ammonium sulfate?',
        options: ['NH₄SO₄', '(NH₄)₂SO₄', 'NH₄(SO₄)₂'],
        correctIndex: 1,
        explanation: 'Ammonium is NH₄⁺ (+1) and sulfate is SO₄²⁻ (−2), requiring two NH₄⁺ ions per SO₄²⁻.',
      },
    ],
  },

  'chem-s2-1': {
    learningObjectives: [
      'Draw Lewis structures (including expanded octets and coordinate covalent bonds) and predict 3D shapes and bond angles using VSEPR.',
      'Compare London dispersion, dipole–dipole, and hydrogen bonding to explain boiling point and solubility trends.',
      'Explain resonance, formal charge, σ/π bonding, and sp/sp²/sp³ hybridization in molecules and giant covalent networks (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Coordinate (Dative) Covalent Bond',
        definition: 'A covalent bond in which both shared electrons originate from the same atom (e.g., NH₄⁺, CO, H₃O⁺).',
      },
      {
        term: 'Hydrogen Bond',
        definition: 'Strong dipole–dipole attraction between an H atom covalently bonded to highly electronegative N, O, or F and a lone pair on an adjacent N, O, or F.',
      },
      {
        term: 'Formal Charge (HL)',
        definition: 'FC = Valence e⁻ − Non-bonding e⁻ − ½(Bonding e⁻); the most stable Lewis structure minimizes |FC| and puts negative FC on the most electronegative atom.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'VSEPR Repulsion Hierarchy',
        expression: 'Lone pair–Lone pair > Lone pair–Bond pair > Bond pair–Bond pair',
        note: 'Each lone pair compresses bond angles by ~2.5° (CH₄ 109.5° → NH₃ 107° → H₂O 104.5°).',
      },
      {
        label: 'Bond Order & Hybridization (HL)',
        expression: 'Single = 1σ  |  Double = 1σ + 1π  |  Triple = 1σ + 2π  |  4 domains = sp³, 3 = sp², 2 = sp',
        note: 'Multiple bonds count as ONE electron domain in VSEPR.',
      },
    ],
    comparisonTable: {
      title: 'Essential VSEPR Geometries & Bond Angles',
      headers: ['Electron Domains', 'Bond / Lone Pairs', 'Molecular Geometry', 'Bond Angle'],
      rows: [
        ['2 (e.g., CO₂, BeCl₂)', '2 BP, 0 LP', 'Linear', '180°'],
        ['3 (e.g., BF₃ / SO₂)', '3 BP / 2 BP + 1 LP', 'Trigonal planar / Bent', '120° / ~117°'],
        ['4 (CH₄ / NH₃ / H₂O)', '4 BP / 3+1 / 2+2', 'Tetrahedral / Trigonal pyramidal / Bent', '109.5° / 107° / 104.5°'],
        ['5 & 6 (HL: PCl₅, SF₆)', '5 BP / 6 BP', 'Trigonal bipyramidal / Octahedral', '90° & 120° / 90°'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Confusing electron domain geometry with molecular geometry (e.g., calling H₂O "tetrahedral").',
        correction: 'H₂O has tetrahedral electron domain geometry (4 domains) but BENT (V-shaped) molecular geometry (2 bonding pairs, 2 lone pairs).',
      },
      {
        mistake: 'Claiming CO₂ is polar because C=O bonds are polar.',
        correction: 'CO₂ is linear and symmetrical, so the two equal and opposite C=O bond dipoles cancel to give zero net dipole moment.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which molecule has a trigonal pyramidal shape and a bond angle of approximately 107°?',
        options: ['BF₃', 'NH₃', 'H₂O'],
        correctIndex: 1,
        explanation: 'NH₃ has 3 bonding pairs and 1 lone pair (4 electron domains), compressing the tetrahedral angle from 109.5° to 107°.',
      },
      {
        question: 'Why does graphite conduct electricity whereas diamond does not?',
        options: [
          'Graphite contains mobile ions between layers.',
          'Each sp² carbon in graphite has one unhybridized p electron delocalized across hexagonal layers; diamond carbons are sp³ with all 4 electrons localized.',
          'Diamond has weaker covalent bonds than graphite.',
        ],
        correctIndex: 1,
        explanation: 'Delocalized π electrons in graphite layers carry electric charge; diamond has no delocalized electrons.',
      },
    ],
  },

  'chem-s2-2': {
    learningObjectives: [
      'Describe metallic bonding as electrostatic attraction between a lattice of positive metal cations and a sea of delocalized valence electrons.',
      'Explain how cation charge, ionic radius, and delocalized electron count determine metallic melting points.',
      'Explain malleability, ductility, electrical/thermal conductivity, and transition-metal properties (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Metallic Bond',
        definition: 'Non-directional electrostatic attraction between positive metal ions in a lattice and mobile delocalized valence electrons.',
      },
      {
        term: 'Malleability & Ductility',
        definition: 'Ability of a metal to be hammered into sheets or drawn into wires because cation layers slide over one another without breaking the delocalized electron sea.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Metallic Bond Strength Trend',
        expression: 'Strength ∝ (Number of delocalized e⁻ × Cation charge) / Cation radius',
        note: 'Across Period 3: Na (1+) < Mg (2+) < Al (3+) in melting point; down Group 1: Li > Na > K as atomic radius increases.',
      },
      {
        label: 'Transition Metal Strength (HL)',
        expression: 'Both 4s and 3d electrons delocalize → very high melting points & densities',
        note: 'Strong 3d + 4s delocalization explains why Fe, Cr, and W melt far higher than s-block metals.',
      },
    ],
    comparisonTable: {
      title: 'Period 3 Metallic Melting Point Progression',
      headers: ['Metal', 'Cation Formed', 'Delocalized e⁻ / Atom', 'Melting Point Trend'],
      rows: [
        ['Sodium (Na)', 'Na⁺', '1', 'Lowest (98 °C) — largest radius, lowest charge'],
        ['Magnesium (Mg)', 'Mg²⁺', '2', 'Higher (650 °C) — smaller ion, +2 charge'],
        ['Aluminum (Al)', 'Al³⁺', '3', 'Highest of the three (660 °C) — smallest radius, +3 charge'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Saying metals are malleable because metallic bonds are weak.',
        correction: 'Metallic bonds are strong; metals are malleable because the bonding is NON-DIRECTIONAL, so sliding cation planes remain attracted to the electron sea.',
      },
      {
        mistake: 'Forgetting to mention BOTH cation charge AND ionic radius when comparing metallic strength.',
        correction: 'Higher charge density (smaller radius + higher charge) plus more delocalized electrons produces stronger electrostatic attraction.',
      },
    ],
    extraQuestions: [
      {
        question: 'Why does the melting point of Group 1 metals decrease from Lithium down to Potassium?',
        options: [
          'The number of delocalized valence electrons decreases down the group.',
          'Ionic radius increases down the group, weakening electrostatic attraction between cations and delocalized electrons.',
          'Group 1 metals become covalent down the group.',
        ],
        correctIndex: 1,
        explanation: 'All Group 1 ions are 1+, but larger ionic radius down the group increases distance to the electron sea, lowering metallic bond strength.',
      },
      {
        question: 'Why do solid metals conduct electricity while solid ionic crystals do not?',
        options: [
          'Metals contain mobile delocalized electrons that flow under a potential difference; solid ionic lattices hold ions in fixed positions.',
          'Metal atoms have lower molar masses than ions.',
          'Solid ionic compounds contain no charged particles.',
        ],
        correctIndex: 0,
        explanation: 'Electrical conduction requires mobile charge carriers: delocalized electrons in metals vs. fixed ions in solid ionic crystals.',
      },
    ],
  },

  'chem-s2-3': {
    learningObjectives: [
      'Use the bonding triangle (average electronegativity vs. Δχ) to classify materials along the ionic–covalent–metallic continuum.',
      'Explain why alloys are harder and less malleable than pure metals using lattice distortion.',
      'Write addition and condensation (HL) polymerization equations and identify repeating units and monomers.',
    ],
    keyDefinitions: [
      {
        term: 'Alloy',
        definition: 'A homogeneous mixture (solid solution) of a metal with one or more other elements whose different atomic radii disrupt regular cation layers.',
      },
      {
        term: 'Addition Polymer',
        definition: 'Long-chain macromolecule formed when unsaturated alkene monomers open their C=C double bonds with 100% atom economy.',
      },
      {
        term: 'Condensation Polymer (HL)',
        definition: 'Polymer formed from bifunctional monomers (forming polyesters or polyamides) with elimination of a small molecule such as H₂O or HCl.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'van Arkel–Ketelaar Bonding Triangle Coordinates',
        expression: 'x-axis = Average χ = (χ_A + χ_B)/2   |   y-axis = Δχ = |χ_A − χ_B|',
        note: 'High Δχ → Ionic; High avg χ + Low Δχ → Covalent; Low avg χ + Low Δχ → Metallic.',
      },
      {
        label: 'Polymer Repeat Unit Rule',
        expression: 'n [CH₂=CHR] → —[CH₂—CHR]ₙ—  (Addition)  |  Diacid + Diol → Polyester + H₂O (HL)',
        note: 'To find the monomer of an addition polymer, remove end brackets and restore the C=C double bond.',
      },
    ],
    comparisonTable: {
      title: 'Materials Classification Along the Bonding Continuum',
      headers: ['Material Type', 'Bonding Character', 'Key Industrial Property'],
      rows: [
        ['Pure Metal (e.g., Fe)', 'Metallic (low avg χ, Δχ = 0)', 'Malleable, ductile, conductive'],
        ['Alloy (e.g., Steel: Fe + C)', 'Distorted metallic lattice', 'Harder & stronger — differently sized atoms prevent plane slipping'],
        ['Polar Ceramic (e.g., Al₂O₃, SiO₂)', 'Ionic–covalent intermediate', 'Very high melting point, hard, electrically insulating'],
        ['Addition Polymer (e.g., Polyethene)', 'Covalent chains + LDF between chains', 'Moldable, low density, chemically inert (non-biodegradable)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Drawing an addition polymer repeat unit with a C=C double bond still inside the brackets.',
        correction: 'The π bond breaks during polymerization, leaving only C–C single bonds inside the repeat unit with trailing bonds crossing both brackets.',
      },
      {
        mistake: 'Treating bonding types as rigid binary boxes rather than a continuum.',
        correction: 'AlCl₃ and SiO₂ sit in intermediate regions of the bonding triangle with mixed ionic and covalent character.',
      },
    ],
    extraQuestions: [
      {
        question: 'Why is steel (iron alloyed with small amounts of carbon) significantly harder than pure iron?',
        options: [
          'Carbon forms ionic bonds with iron cations.',
          'Differently sized carbon atoms distort the regular iron lattice, making it harder for layers of atoms to slide past each other.',
          'Steel has fewer delocalized electrons than iron.',
        ],
        correctIndex: 1,
        explanation: 'Lattice distortion blocks slip planes, increasing hardness and tensile strength.',
      },
      {
        question: 'Which small molecule is eliminated when a dicarboxylic acid reacts with a diamine to form a polyamide (nylon)?',
        options: ['Hydrogen gas (H₂)', 'Water (H₂O)', 'Carbon dioxide (CO₂)'],
        correctIndex: 1,
        explanation: 'Each amide linkage (–CONH–) forms by condensation of –COOH and –NH₂, eliminating one H₂O molecule.',
      },
    ],
  },

  'chem-s3-0': {
    learningObjectives: [
      'Explain periodic trends in atomic radius, ionic radius, ionization energy, electron affinity, and electronegativity using nuclear charge and shielding.',
      'Compare chemical reactivity of Group 1 alkali metals with water and Group 17 halogen displacement reactions.',
      'Explain Period 3 oxide acid–base transitions and transition-metal variable oxidation states, complex ions, and d–d color (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Effective Nuclear Charge (Z_eff)',
        definition: 'Net positive pull experienced by valence electrons after accounting for inner-shell electron shielding.',
      },
      {
        term: 'Amphoteric Oxide',
        definition: 'An oxide such as Al₂O₃ that reacts as both an acid and a base depending on the reagent.',
      },
      {
        term: 'Ligand (HL)',
        definition: 'A molecule or anion with at least one lone pair that forms a coordinate covalent bond to a central transition-metal ion.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Period 3 Oxide Acid–Base Reactions',
        expression: 'Na₂O + H₂O → 2 NaOH (basic)  |  Al₂O₃ (amphoteric)  |  SO₃ + H₂O → H₂SO₄ (acidic)',
        note: 'Oxide character shifts smoothly from basic ionic (Na₂O, MgO) → amphoteric (Al₂O₃) → acidic covalent (SiO₂, P₄O₁₀, SO₂/SO₃).',
      },
      {
        label: 'Transition Metal Color Origin (HL)',
        expression: 'Ligands split 3d orbitals by ΔE → electron absorbs visible photon (d→d) → complementary color transmitted',
        note: 'Sc³⁺ (3d⁰) and Zn²⁺ (3d¹⁰) are colorless because d–d transitions are impossible.',
      },
    ],
    comparisonTable: {
      title: 'Core Periodic Trends Reference',
      headers: ['Property', 'Across a Period (→)', 'Down a Group (↓)', 'Primary Cause'],
      rows: [
        ['Atomic Radius', 'Decreases', 'Increases', 'Higher Z_eff (same shell) vs. added electron shells'],
        ['First Ionization Energy', 'Increases (dips G13/G16)', 'Decreases', 'Stronger nuclear attraction vs. increased distance & shielding'],
        ['Electronegativity', 'Increases (max F)', 'Decreases', 'Smaller radius pulls bonding pair closer to nucleus'],
        ['Group 1 / Group 17 Reactivity', '—', 'G1 ↑ / G17 ↓', 'Easier e⁻ loss down G1 vs. harder e⁻ gain down G17'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Saying transition-metal solutions are colored because electrons *emit* light when falling back down.',
        correction: 'Complex ions appear colored because they ABSORB specific wavelengths of visible light for d–d excitation and transmit the COMPLEMENTARY color.',
      },
      {
        mistake: 'Saying Cl₂ is displaced by I⁻.',
        correction: 'Halogen oxidizing power decreases down Group 17 (Cl₂ > Br₂ > I₂), so Cl₂ displaces Br⁻ and I⁻, never the reverse.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which Period 3 oxide is amphoteric, reacting with both HCl(aq) and NaOH(aq)?',
        options: ['MgO', 'Al₂O₃', 'P₄O₁₀'],
        correctIndex: 1,
        explanation: 'Al₂O₃ is amphoteric; MgO is strictly basic and P₄O₁₀ is strictly acidic.',
      },
      {
        question: 'Why is an aqueous solution of Zn²⁺(aq) colorless whereas Cu²⁺(aq) is blue? (HL)',
        options: [
          'Zn²⁺ has a completely filled 3d¹⁰ subshell so no d–d electronic transitions can occur.',
          'Zn²⁺ cannot attract water ligands.',
          'Cu²⁺ has no 3d electrons.',
        ],
        correctIndex: 0,
        explanation: 'Visible color in d-block complexes requires a partially filled d subshell (d¹–d⁹); Zn²⁺ is [Ar] 3d¹⁰.',
      },
    ],
  },

  'chem-s3-1': {
    learningObjectives: [
      'Identify homologous series, functional groups, and IUPAC names for alkanes, alkenes, alkynes, alcohols, aldehydes, ketones, carboxylic acids, esters, ethers, amines, amides, and arenes.',
      'Distinguish structural isomers (chain, position, functional group) from stereoisomers (cis–trans / E–Z and enantiomers, HL).',
      'Deduce unknown organic structures by integrating Mass Spectrometry, IR spectroscopy, and ¹H NMR splitting/integration (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Homologous Series',
        definition: 'Family of organic compounds with the same functional group, same general formula, successive members differing by –CH₂–, and graded physical properties.',
      },
      {
        term: 'Chiral Carbon (HL)',
        definition: 'A tetrahedral carbon bonded to four DIFFERENT atoms or groups, generating non-superimposable mirror-image enantiomers.',
      },
      {
        term: 'Index of Hydrogen Deficiency (IHD)',
        definition: 'Number of rings plus π bonds in an organic molecule: IHD = ½(2C + 2 + N − H − X).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Key IR Absorptions (IB Data Booklet)',
        expression: 'O–H (alcohol): 3200–3600 cm⁻¹ broad  |  C=O: 1700–1750 cm⁻¹ sharp  |  O–H (acid): 2500–3000 cm⁻¹ very broad',
        note: 'Combining O–H (2500–3000) + C=O (1710) confirms a carboxylic acid immediately.',
      },
      {
        label: '¹H NMR (n + 1) Splitting Rule (HL)',
        expression: 'Number of peaks in a multiplet = n (adjacent non-equivalent H atoms) + 1',
        note: 'Quartet (2H) + Triplet (3H) is the unmistakable signature of an ethyl group (–CH₂CH₃).',
      },
    ],
    comparisonTable: {
      title: 'Key Carbonyl & Oxygen Functional Groups',
      headers: ['Class', 'Functional Group', 'IUPAC Suffix', 'Example'],
      rows: [
        ['Alcohol', '–OH (hydroxyl)', '-ol', 'Propan-1-ol (CH₃CH₂CH₂OH)'],
        ['Aldehyde', '–CHO (terminal)', '-al', 'Propanal (CH₃CH₂CHO)'],
        ['Ketone', '–CO– (internal)', '-one', 'Propanone (CH₃COCH₃)'],
        ['Carboxylic Acid', '–COOH', '-oic acid', 'Propanoic acid (CH₃CH₂COOH)'],
        ['Ester', '–COO–', 'alkyl ...oate', 'Ethyl ethanoate (CH₃COOCH₂CH₃)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Numbering the carbon chain from the wrong end when naming alkenes or alcohols.',
        correction: 'Always number to give the principal functional group (–COOH > –CHO > –CO– > –OH > C=C) the LOWEST possible locant.',
      },
      {
        mistake: 'Claiming an equimolar racemic mixture rotates plane-polarized light.',
        correction: 'A 50:50 racemic mixture of (+) and (−) enantiomers is optically INACTIVE because equal and opposite rotations cancel.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which pair represents functional-group isomers with the molecular formula C₃H₆O?',
        options: ['Propanal and propanone', 'Propan-1-ol and propan-2-ol', 'Propane and propene'],
        correctIndex: 0,
        explanation: 'Propanal (aldehyde) and propanone (ketone) share C₃H₆O but contain different functional groups.',
      },
      {
        question: 'In a high-resolution ¹H NMR spectrum, an ethyl group (–CH₂CH₃) attached to oxygen produces which splitting pattern? (HL)',
        options: ['Two singlets in a 2:3 ratio', 'A quartet (2H) and a triplet (3H)', 'A doublet (2H) and a triplet (3H)'],
        correctIndex: 1,
        explanation: 'The CH₂ protons have 3 neighbors (3+1 = quartet); the CH₃ protons have 2 neighbors (2+1 = triplet).',
      },
    ],
  },

  'chem-r1-0': {
    learningObjectives: [
      'Distinguish exothermic (ΔH < 0) and endothermic (ΔH > 0) reactions on enthalpy level diagrams and interpret activation energy Ea.',
      'Calculate experimental enthalpy changes from calorimetry data using q = mcΔT and ΔH = −q / n.',
      'Evaluate major calorimetry systematic errors (heat loss to surroundings, incomplete combustion) and graphical cooling-curve corrections.',
    ],
    keyDefinitions: [
      {
        term: 'Standard Enthalpy Change (ΔH°)',
        definition: 'Heat energy transferred at constant pressure under standard conditions (100 kPa, typically 298 K, 1.0 mol dm⁻³ solutions).',
      },
      {
        term: 'Specific Heat Capacity (c)',
        definition: 'Energy required to raise 1 g (or 1 kg) of a substance by 1 K; for water, c = 4.18 J g⁻¹ K⁻¹ (4.18 kJ kg⁻¹ K⁻¹).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Calorimetry Heat & Molar Enthalpy',
        expression: 'q = m × c × ΔT   |   ΔH = − q / n_limiting (in kJ mol⁻¹)',
        note: 'Remember: m is the mass of the WATER / SOLUTION heated (not the burned fuel!), and divide q in J by 1000 for kJ.',
      },
    ],
    comparisonTable: {
      title: 'Exothermic vs. Endothermic Energetics',
      headers: ['Feature', 'Exothermic Reaction', 'Endothermic Reaction'],
      rows: [
        ['Sign of ΔH', 'Negative (ΔH < 0)', 'Positive (ΔH > 0)'],
        ['Heat Flow', 'System → Surroundings (T rises)', 'Surroundings → System (T falls)'],
        ['Product vs. Reactant Stability', 'Products lower in enthalpy (more stable)', 'Products higher in enthalpy (less stable)'],
        ['Bond Balance', 'Energy released forming bonds > energy absorbed breaking bonds', 'Energy absorbed breaking bonds > energy released forming bonds'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Plugging the mass of the burned alcohol into m in q = mcΔT instead of the mass of water in the calorimeter.',
        correction: 'm in q = mcΔT is always the mass of the substance whose temperature ΔT was measured (the water/solution).',
      },
      {
        mistake: 'Forgetting the negative sign on ΔH when temperature rises.',
        correction: 'A rising thermometer indicates heat exited the reaction (exothermic), so ΔH MUST carry a minus sign.',
      },
    ],
    extraQuestions: [
      {
        question: 'When 0.020 mol of ethanol burns, it heats 100.0 g of water from 20.0 °C to 45.0 °C (c = 4.18 J g⁻¹ K⁻¹). What is ΔH_c?',
        options: ['−522.5 kJ mol⁻¹', '+522.5 kJ mol⁻¹', '−10.45 kJ mol⁻¹'],
        correctIndex: 0,
        explanation: 'q = 100 × 4.18 × 25 = 10,450 J = 10.45 kJ. ΔH = −10.45 / 0.020 = −522.5 kJ mol⁻¹.',
      },
      {
        question: 'Why are experimental spirit-burner combustion enthalpies almost always LESS exothermic than IB Data Booklet values?',
        options: [
          'Heat is lost to the surrounding air/beaker and incomplete combustion forms soot/CO.',
          'Water has a higher specific heat capacity than 4.18.',
          'Combustion reactions are endothermic in open air.',
        ],
        correctIndex: 0,
        explanation: 'Heat loss to surroundings and incomplete combustion reduce the measured ΔT, yielding a less negative ΔH.',
      },
    ],
  },

  'chem-r1-1': {
    learningObjectives: [
      'Calculate reaction enthalpy using average bond enthalpies (Bonds Broken − Bonds Formed) and explain why values are approximate.',
      'Apply Hess\'s Law via algebraic manipulation and standard enthalpies of formation (ΔH_f°) or combustion (ΔH_c°).',
      'Construct Born–Haber cycles for ionic lattices using atomization, ionization energy, electron affinity, and lattice enthalpy (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Hess\'s Law',
        definition: 'The total enthalpy change of a chemical reaction is independent of the pathway taken, provided initial and final states are identical.',
      },
      {
        term: 'Average Bond Enthalpy',
        definition: 'Average energy required to break 1 mole of a specific covalent bond in the gaseous state across a range of similar compounds.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Bond Enthalpy Formula',
        expression: 'ΔH = Σ E(bonds broken, reactants) − Σ E(bonds formed, products)',
        note: 'Applies ONLY when all reactants and products are GASEOUS.',
      },
      {
        label: 'Hess\'s Law via Formation & Combustion',
        expression: 'ΔH° = Σ ΔH_f°(products) − Σ ΔH_f°(reactants)   |   ΔH° = Σ ΔH_c°(reactants) − Σ ΔH_c°(products)',
        note: 'ΔH_f° of any element in its standard state (e.g., O₂(g), C(graphite)) is exactly 0 kJ mol⁻¹.',
      },
    ],
    comparisonTable: {
      title: 'Choosing the Right Enthalpy Formula',
      headers: ['Data Given', 'Exact Formula (Watch Subtraction Order!)', 'Key Catch'],
      rows: [
        ['Bond Enthalpies', 'Reactants (broken) − Products (formed)', 'Approximate averages; gases only'],
        ['Enthalpies of Formation (ΔH_f°)', 'Products − Reactants', 'Elements in standard state = 0'],
        ['Enthalpies of Combustion (ΔH_c°)', 'Reactants − Products', 'Opposite order from formation!'],
        ['Born–Haber Cycle (HL)', 'ΔH_f° = ΔH_at + IE + EA − ΔH_lat', 'Multiply ΔH_at / EA by stoichiometry (e.g., 2 Cl)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Computing Products − Reactants for bond enthalpies (giving the opposite sign!).',
        correction: 'Breaking bonds absorbs energy (+), forming bonds releases energy (−), so Bond Enthalpy is ALWAYS Broken − Formed (Reactants − Products).',
      },
      {
        mistake: 'Forgetting to double the bond enthalpy of Cl₂ when forming MgCl₂ in a Born–Haber cycle.',
        correction: '1 mol of Cl₂(g) yields 2 mol of Cl(g) atoms, so ΔH_at(Cl) × 2 = E(Cl–Cl) and EA₁(Cl) must be multiplied by 2.',
      },
    ],
    extraQuestions: [
      {
        question: 'Given E(H–H) = 436, E(Cl–Cl) = 242, and E(H–Cl) = 431 kJ mol⁻¹, what is ΔH for H₂(g) + Cl₂(g) → 2 HCl(g)?',
        options: ['−184 kJ mol⁻¹', '+184 kJ mol⁻¹', '+247 kJ mol⁻¹'],
        correctIndex: 0,
        explanation: 'ΔH = Broken − Formed = (436 + 242) − (2 × 431) = 678 − 862 = −184 kJ mol⁻¹.',
      },
      {
        question: 'Why does ΔH calculated from average bond enthalpies often differ slightly from the value obtained via Hess\'s Law using ΔH_f°?',
        options: [
          'Hess\'s Law does not conserve energy.',
          'Bond enthalpies are averages across many molecules and assume all species are gaseous.',
          'ΔH_f° ignores covalent bonds.',
        ],
        correctIndex: 1,
        explanation: 'Average bond enthalpies ignore specific molecular environments and phase-change enthalpies (liquid/solid states).',
      },
    ],
  },

  'chem-r1-2': {
    learningObjectives: [
      'Write balanced equations for complete and incomplete combustion of hydrocarbons and alcohols.',
      'Compare fossil fuels (coal, oil, natural gas) and biofuels (ethanol, biodiesel) by specific energy, energy density, and carbon neutrality.',
      'Explain operation, half-equations, and efficiency advantages of hydrogen fuel cells vs. combustion engines.',
    ],
    keyDefinitions: [
      {
        term: 'Specific Energy',
        definition: 'Energy released per unit mass of fuel (kJ g⁻¹ or MJ kg⁻¹); crucial for aviation and spacecraft.',
      },
      {
        term: 'Carbon Neutral Fuel',
        definition: 'A biofuel whose combustion CO₂ matches the CO₂ absorbed during photosynthesis (though farming/refining inputs often add net emissions).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Specific Energy & Energy Density',
        expression: 'Specific Energy = |ΔH_c| / M (kJ g⁻¹)   |   Energy Density = Specific Energy × Density (kJ cm⁻³)',
        note: 'Hydrogen has the highest specific energy (~142 kJ g⁻¹) but low energy density as a gas.',
      },
      {
        label: 'Acidic Hydrogen Fuel Cell Half-Equations',
        expression: 'Anode: H₂ → 2H⁺ + 2e⁻   |   Cathode: ½O₂ + 2H⁺ + 2e⁻ → H₂O   |   Overall: H₂ + ½O₂ → H₂O',
        note: 'Direct electrochemical conversion avoids Carnot heat-engine losses and emits only water at point of use.',
      },
    ],
    comparisonTable: {
      title: 'Fuel Comparison for IB Evaluation Questions',
      headers: ['Fuel', 'Key Advantage', 'Key Environmental / Practical Limitation'],
      rows: [
        ['Natural Gas (CH₄)', 'Highest H:C ratio among fossil fuels → least CO₂ per kJ', 'Non-renewable; methane leaks are a potent greenhouse gas'],
        ['Coal', 'Abundant, cheap, easy to transport', 'Highest CO₂ per kJ plus SO₂ (acid rain) and particulates'],
        ['Bioethanol (C₂H₅OH)', 'Renewable; lowers net CO₂ lifecycle emissions', 'Lower specific energy than octane; land/food competition'],
        ['Hydrogen Fuel Cell', 'Zero tailpipe CO₂; high specific energy & efficiency', 'Storage/compression challenge; H₂ production often uses fossil fuels'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Confusing Specific Energy (per gram) with Energy Density (per unit volume).',
        correction: 'Specific energy divides by MASS (kJ g⁻¹); energy density divides by VOLUME (kJ dm⁻³).',
      },
      {
        mistake: 'Saying biofuels produce zero CO₂ when burned.',
        correction: 'Biofuels DO emit CO₂ during combustion; their carbon-neutral claim rests on photosynthesis re-absorbing atmospheric CO₂.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which products form during the incomplete combustion of butane in a limited oxygen supply?',
        options: ['Only CO₂ and H₂O', 'Carbon monoxide (CO), solid carbon (soot), and H₂O', 'Hydrogen gas and oxygen gas'],
        correctIndex: 1,
        explanation: 'Insufficient O₂ oxidizes carbon only partially to toxic CO and/or elemental carbon soot alongside water.',
      },
      {
        question: 'Why does methane (CH₄) release less CO₂ per kilojoule of energy than octane (C₈H₁₈) or coal?',
        options: [
          'Methane has a higher hydrogen-to-carbon ratio, so more energy comes from forming H₂O relative to CO₂.',
          'Methane does not contain carbon.',
          'Coal has a higher specific energy than methane.',
        ],
        correctIndex: 0,
        explanation: 'Higher H:C ratio maximizes O–H bond formation per mole of CO₂ produced.',
      },
    ],
  },

  'chem-r1-3': {
    learningObjectives: [
      'Predict the sign of entropy change ΔS° from changes in physical state, temperature, and moles of gas.',
      'Calculate Gibbs free energy change ΔG° = ΔH° − TΔS° (remembering to convert ΔS° from J to kJ!) and determine spontaneity.',
      'Relate ΔG° directly to the equilibrium constant K using ΔG° = −RT ln K.',
    ],
    keyDefinitions: [
      {
        term: 'Entropy (S)',
        definition: 'Measure of dispersal of energy and matter (number of accessible microstates); S(gas) >> S(liquid) > S(solid).',
      },
      {
        term: 'Spontaneous Process',
        definition: 'A process that is thermodynamically favored to proceed without continuous external energy input (ΔG < 0).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Gibbs Free Energy Equation',
        expression: 'ΔG° = ΔH° − TΔS°   (Convert ΔS° from J K⁻¹ mol⁻¹ → kJ K⁻¹ mol⁻¹ by ÷ 1000!)',
        note: 'Spontaneous when ΔG° < 0; at equilibrium when ΔG° = 0 (T_eq = ΔH° / ΔS°); non-spontaneous when ΔG° > 0.',
      },
      {
        label: 'Thermodynamics–Equilibrium Link',
        expression: 'ΔG° = −RT ln K',
        note: 'If ΔG° < 0 then K > 1 (products favored); if ΔG° = 0 then K = 1; if ΔG° > 0 then K < 1 (reactants favored).',
      },
    ],
    comparisonTable: {
      title: 'Four Sign Combinations of ΔH and ΔS (Spontaneity Matrix)',
      headers: ['ΔH', 'ΔS', 'ΔG = ΔH − TΔS', 'Spontaneity'],
      rows: [
        ['Negative (−)', 'Positive (+)', 'Always negative', 'Spontaneous at ALL temperatures'],
        ['Positive (+)', 'Negative (−)', 'Always positive', 'Never spontaneous at any temperature'],
        ['Negative (−)', 'Negative (−)', 'Negative when |ΔH| > |TΔS|', 'Spontaneous at LOW temperatures only'],
        ['Positive (+)', 'Positive (+)', 'Negative when |TΔS| > |ΔH|', 'Spontaneous at HIGH temperatures only'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Forgetting to divide ΔS° by 1000 when combining ΔH° (kJ mol⁻¹) and ΔS° (J K⁻¹ mol⁻¹).',
        correction: 'This is the #1 HL thermodynamics unit error: always convert ΔS° to kJ K⁻¹ mol⁻¹ before computing ΔH° − TΔS°.',
      },
      {
        mistake: 'Assuming a negative ΔG° means the reaction happens rapidly.',
        correction: 'ΔG° governs THERMODYNAMIC feasibility only; high activation energy Ea can make a spontaneous reaction kinetically slow (e.g., diamond → graphite).',
      },
    ],
    extraQuestions: [
      {
        question: 'A reaction has ΔH° = +120 kJ mol⁻¹ and ΔS° = +200 J K⁻¹ mol⁻¹. Above what temperature does it become spontaneous?',
        options: ['600 K', '0.6 K', '327 K'],
        correctIndex: 0,
        explanation: 'At ΔG° = 0: T = ΔH° / ΔS° = 120 kJ / 0.200 kJ K⁻¹ = 600 K. Above 600 K, TΔS° > ΔH° so ΔG° < 0.',
      },
      {
        question: 'Which reaction has a clearly NEGATIVE entropy change (ΔS° < 0)?',
        options: ['CaCO₃(s) → CaO(s) + CO₂(g)', 'N₂(g) + 3 H₂(g) → 2 NH₃(g)', 'H₂O(l) → H₂O(g)'],
        correctIndex: 1,
        explanation: '4 moles of gas decrease to 2 moles of gas, sharply reducing particle dispersal and entropy.',
      },
    ],
  },

  'chem-r2-0': {
    learningObjectives: [
      'Balance chemical and net ionic equations and identify the limiting reactant from initial amounts.',
      'Calculate theoretical yield, percentage yield, and percentage atom economy to evaluate green chemistry efficiency.',
      'Solve titration and back-titration stoichiometry problems accurately.',
    ],
    keyDefinitions: [
      {
        term: 'Limiting Reactant',
        definition: 'The reactant completely consumed first, capping the maximum theoretical amount of product formed.',
      },
      {
        term: 'Atom Economy',
        definition: 'Measure of the proportion of reactant atoms incorporated into the desired product (theoretical, independent of lab skill).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Percentage Yield & Atom Economy',
        expression: '% Yield = (Actual / Theoretical) × 100   |   % Atom Economy = (M_desired / Σ M_all reactants) × 100',
        note: 'Addition reactions (A + B → C) always have 100% atom economy even if % yield is lower.',
      },
      {
        label: 'Limiting Reactant Shortcut',
        expression: 'Compare (moles available / stoichiometric coefficient) for each reactant — smallest wins!',
        note: 'Never compare raw masses directly without converting to moles and dividing by balanced coefficients.',
      },
    ],
    comparisonTable: {
      title: 'Percentage Yield vs. Atom Economy',
      headers: ['Metric', 'What It Measures', 'How to Improve It'],
      rows: [
        ['Percentage Yield', 'Practical efficiency in the lab / plant', 'Reduce side reactions, improve separation/purification, shift equilibrium'],
        ['Atom Economy', 'Inherent stoichiometric waste of the reaction route', 'Redesign synthetic pathway (e.g., use addition instead of substitution)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Assuming the reactant with the smaller mass in grams is automatically the limiting reactant.',
        correction: 'Always convert to moles AND divide by the stoichiometric coefficient in the balanced equation.',
      },
      {
        mistake: 'Confusing percentage yield with atom economy.',
        correction: 'A reaction can have 98% lab yield yet poor 35% atom economy if it generates heavy unwanted byproducts.',
      },
    ],
    extraQuestions: [
      {
        question: 'In the reaction 2 H₂ + O₂ → 2 H₂O, 4.0 mol of H₂ is mixed with 3.0 mol of O₂. What is the maximum amount of H₂O formed?',
        options: ['4.0 mol', '6.0 mol', '3.0 mol'],
        correctIndex: 0,
        explanation: 'H₂ ratio = 4.0/2 = 2.0; O₂ ratio = 3.0/1 = 3.0. H₂ is limiting and produces 4.0 mol H₂O (leaving 1.0 mol O₂ in excess).',
      },
      {
        question: 'Why does the catalytic addition of ethene and steam (C₂H₄ + H₂O → C₂H₅OH) have 100% atom economy?',
        options: [
          'Every atom in the reactants is incorporated into the single desired product ethanol.',
          'The reaction always gives 100% experimental yield.',
          'The catalyst supplies extra atoms.',
        ],
        correctIndex: 0,
        explanation: 'With only one product formed and zero byproducts, M_desired equals Σ M_reactants → 100% atom economy.',
      },
    ],
  },

  'chem-r2-1': {
    learningObjectives: [
      'Explain how concentration, pressure, surface area, temperature, and catalysts affect rate using Collision Theory and Maxwell–Boltzmann curves.',
      'Determine reaction orders, rate expressions, and rate constant units (k) from initial-rates data (HL).',
      'Link reaction mechanisms to the rate-determining step (RDS) and calculate Ea from the Arrhenius equation (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Activation Energy (Ea)',
        definition: 'Minimum kinetic energy colliding particles must possess (with correct geometric orientation) to react.',
      },
      {
        term: 'Rate-Determining Step (RDS, HL)',
        definition: 'The slowest elementary step in a multi-step mechanism, which governs the overall experimental rate law.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Rate Law & Overall Order (HL)',
        expression: 'Rate = k [A]ᵐ [B]ⁿ   |   Units of k = mol¹⁻⁽ᵐ⁺ⁿ⁾ dm³⁽ᵐ⁺ⁿ⁾⁻³ s⁻¹',
        note: 'Exponents m and n MUST be determined experimentally — never read from the overall balanced equation!',
      },
      {
        label: 'Arrhenius Equation (HL)',
        expression: 'k = A e^(−Ea / RT)   |   ln k = −(Ea / R)(1/T) + ln A',
        note: 'Plotting ln k vs. 1/T gives a straight line with gradient = −Ea / R.',
      },
    ],
    comparisonTable: {
      title: 'Collision Theory & Rate Law Order Signatures',
      headers: ['Factor / Order', 'Effect on Rate / Graph Shape', 'Explanation'],
      rows: [
        ['Higher Temperature', 'Rate rises sharply (often ~2× per +10 K)', 'Maxwell–Boltzmann curve flattens & shifts right → far more particles have E ≥ Ea'],
        ['Catalyst', 'Rate increases; ΔH unchanged', 'Provides alternative pathway with lower Ea'],
        ['0th / 1st / 2nd Order (HL)', 'Rate vs [A]: flat / linear / parabolic', 'Doubling [A] scales rate by ×1 / ×2 / ×4'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Saying higher temperature increases rate mainly because particles collide more frequently.',
        correction: 'The dominant factor is that a MUCH larger proportion of particles now have kinetic energy ≥ Ea on the Maxwell–Boltzmann distribution.',
      },
      {
        mistake: 'Copying stoichiometric coefficients from the overall equation directly into the rate expression.',
        correction: 'Rate orders reflect the stoichiometry of the rate-determining step (and prior fast equilibria), NOT the overall equation.',
      },
    ],
    extraQuestions: [
      {
        question: 'When [A] is doubled at constant [B], the initial rate quadruples. When [B] is doubled at constant [A], the rate is unchanged. What is the rate expression? (HL)',
        options: ['Rate = k[A][B]', 'Rate = k[A]²', 'Rate = k[A]²[B]'],
        correctIndex: 1,
        explanation: 'Doubling [A] → ×4 rate means 2nd order in A; [B] has no effect means 0th order in B → Rate = k[A]².',
      },
      {
        question: 'On a Maxwell–Boltzmann curve, how does adding a catalyst increase reaction rate?',
        options: [
          'It shifts the distribution curve to the right.',
          'It lowers the activation energy threshold Ea to the left without changing the curve shape.',
          'It increases the total area under the curve.',
        ],
        correctIndex: 1,
        explanation: 'A catalyst leaves particle kinetic energies unchanged while shifting Ea left so a larger fraction of collisions succeed.',
      },
    ],
  },

  'chem-r2-2': {
    learningObjectives: [
      'Define dynamic equilibrium in a closed system and write Kc expressions (excluding pure solids and pure liquids).',
      'Predict equilibrium shifts using Le Chatelier\'s Principle and compare Q vs. K to determine reaction direction.',
      'Solve ICE-table equilibrium concentrations and explain why ONLY temperature changes the value of K (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Dynamic Equilibrium',
        definition: 'State in a closed system where forward and reverse reaction rates are equal and macroscopic concentrations remain constant.',
      },
      {
        term: 'Reaction Quotient (Q)',
        definition: 'Same ratio as K evaluated at any non-equilibrium moment: Q < K shifts forward; Q > K shifts reverse.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Equilibrium Constant (Kc)',
        expression: 'For aA + bB ⇌ cC + dD:   Kc = ([C]ᶜ [D]ᵈ) / ([A]ᵃ [B]ᵇ)',
        note: 'Reversing a reaction inverts K (1/K); doubling coefficients squares K (K²).',
      },
      {
        label: 'Effect of Temperature on K',
        expression: 'Exothermic (ΔH < 0): ↑T decreases K   |   Endothermic (ΔH > 0): ↑T increases K',
        note: 'Concentration, pressure, and catalysts NEVER alter the numerical value of K!',
      },
    ],
    comparisonTable: {
      title: 'Le Chatelier\'s Principle Stress–Response Table',
      headers: ['Imposed Stress', 'Equilibrium Shift Direction', 'Effect on Numerical K'],
      rows: [
        ['Add reactant / Remove product', 'Shifts RIGHT (forward)', 'Unchanged'],
        ['Increase pressure (decrease V)', 'Shifts toward FEWER moles of gas', 'Unchanged'],
        ['Increase temperature', 'Shifts in ENDOTHERMIC direction', 'Changes K!'],
        ['Add catalyst', 'No shift (equilibrium reached faster)', 'Unchanged'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Saying "at equilibrium, the concentrations of reactants and products are equal."',
        correction: 'Concentrations are CONSTANT (not equal); it is the forward and reverse RATES that are equal.',
      },
      {
        mistake: 'Claiming increasing pressure changes the value of Kc.',
        correction: 'Pressure shifts the position of equilibrium to restore Q = K, but ONLY temperature changes K itself.',
      },
    ],
    extraQuestions: [
      {
        question: 'For N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) (ΔH = −92 kJ mol⁻¹), which change increases BOTH the equilibrium yield of NH₃ and the value of Kc?',
        options: ['Increasing pressure', 'Lowering temperature', 'Adding an iron catalyst'],
        correctIndex: 1,
        explanation: 'Only temperature alters Kc; lowering T shifts an exothermic equilibrium right, raising both yield and Kc.',
      },
      {
        question: 'If Q = 4.5 and Kc = 1.2 for a reversible reaction, which way will the system proceed to reach equilibrium?',
        options: ['Forward (to make more products)', 'Reverse (to make more reactants)', 'It is already at equilibrium'],
        correctIndex: 1,
        explanation: 'Since Q > K, the product-to-reactant ratio is too large, so the reverse reaction predominates until Q = K.',
      },
    ],
  },

  'chem-r3-0': {
    learningObjectives: [
      'Identify Brønsted–Lowry conjugate acid–base pairs and amphiprotic species (e.g., H₂O, HCO₃⁻).',
      'Calculate pH, pOH, [H⁺], and [OH⁻] for strong acids/bases and distinguish strong vs. weak acid conductivity and rate.',
      'Perform weak acid/base Ka, Kb, buffer (Henderson–Hasselbalch), salt hydrolysis, and titration curve calculations (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Brønsted–Lowry Acid / Base',
        definition: 'An acid is a proton (H⁺) donor; a base is a proton (H⁺) acceptor. Conjugate pairs differ by exactly one H⁺.',
      },
      {
        term: 'Buffer Solution (HL)',
        definition: 'A mixture of a weak acid and its conjugate base (or weak base + conjugate acid) that resists pH change upon small additions of acid or base.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'pH & Ionic Product of Water',
        expression: 'pH = −log₁₀[H⁺]  |  [H⁺] = 10⁻ᵖᴴ  |  Kw = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ (298 K)',
        note: 'Each 1-unit drop in pH means a 10× increase in [H⁺] concentration.',
      },
      {
        label: 'Weak Acid & Buffer Equations (HL)',
        expression: 'Ka × Kb = Kw  |  pH = pKa + log([A⁻]/[HA])  |  At half-equivalence: pH = pKa',
        note: 'For a weak acid HA: [H⁺] ≈ √(Ka × [HA]_initial) when dissociation is small.',
      },
    ],
    comparisonTable: {
      title: 'Equivalence Point pH & Indicator Selection (HL)',
      headers: ['Titration Type', 'Equivalence Point pH', 'Suitable Indicator'],
      rows: [
        ['Strong Acid + Strong Base', 'pH = 7.0', 'Phenolphthalein or Methyl orange (steep pH 3–11 jump)'],
        ['Weak Acid + Strong Base', 'pH > 7 (basic salt hydrolysis)', 'Phenolphthalein (pKa ~ 9.3)'],
        ['Strong Acid + Weak Base', 'pH < 7 (acidic salt hydrolysis)', 'Methyl orange (pKa ~ 3.7)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Confusing a *concentrated* acid with a *strong* acid.',
        correction: 'Strength refers to degree of dissociation (HCl ~100% vs. CH₃COOH <1%); concentration refers to mol dm⁻³.',
      },
      {
        mistake: 'Assuming pure water is acidic at 50 °C because its pH drops below 7 (to ~6.63).',
        correction: 'Water self-ionization is endothermic, so Kw rises with T; [H⁺] still equals [OH⁻], meaning pure water remains strictly NEUTRAL at all temperatures.',
      },
    ],
    extraQuestions: [
      {
        question: 'What is the pH of a 0.0050 mol dm⁻³ solution of strong diprotic acid H₂SO₄ (assuming full dissociation of both protons)?',
        options: ['2.30', '2.00', '12.00'],
        correctIndex: 1,
        explanation: 'Complete diprotic dissociation yields [H⁺] = 2 × 0.0050 = 0.010 mol dm⁻³, so pH = −log₁₀(0.010) = 2.00.',
      },
      {
        question: 'During a titration of ethanoic acid (pKa = 4.76) with NaOH(aq), what is the pH at the half-equivalence point? (HL)',
        options: ['7.00', '4.76', '8.80'],
        correctIndex: 1,
        explanation: 'At half-equivalence, [HA] = [A⁻], so log([A⁻]/[HA]) = 0 and pH = pKa = 4.76.',
      },
    ],
  },

  'chem-r3-1': {
    learningObjectives: [
      'Assign oxidation states and balance redox half-equations in acidic medium (H⁺ / H₂O / e⁻) and trace Winkler BOD titrations.',
      'Compare voltaic (galvanic) cells and electrolytic cells by electrode polarity, electron flow, and ion migration.',
      'Calculate standard cell potentials E°_cell = E°_cathode − E°_anode, predict spontaneity (ΔG° = −nFE°), and predict aqueous electrolysis products (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Oxidation vs. Reduction (OIL RIG)',
        definition: 'Oxidation is loss of electrons (oxidation state increases); Reduction is gain of electrons (oxidation state decreases).',
      },
      {
        term: 'Anode vs. Cathode (Universal Rule)',
        definition: 'Oxidation ALWAYS occurs at the Anode (An Ox); Reduction ALWAYS occurs at the Cathode (Red Cat) — in BOTH voltaic and electrolytic cells.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Standard Cell Potential & Free Energy (HL)',
        expression: 'E°_cell = E°(reduction/cathode) − E°(oxidation/anode)   |   ΔG° = −n F E°_cell',
        note: 'Never multiply E° values by stoichiometric coefficients! Spontaneous when E°_cell > 0 (so ΔG° < 0).',
      },
      {
        label: 'Redox Half-Equation Balancing Sequence',
        expression: '1. Main atoms → 2. Balance O with H₂O → 3. Balance H with H⁺ → 4. Balance charge with e⁻',
        note: 'Match electrons between oxidation and reduction half-equations before adding.',
      },
    ],
    comparisonTable: {
      title: 'Voltaic (Galvanic) vs. Electrolytic Cells',
      headers: ['Feature', 'Voltaic Cell (Battery)', 'Electrolytic Cell'],
      rows: [
        ['Energy Conversion', 'Chemical → Electrical (spontaneous, ΔG < 0)', 'Electrical → Chemical (non-spontaneous, ΔG > 0)'],
        ['Anode (Oxidation)', 'Negative (−) electrode', 'Positive (+) electrode'],
        ['Cathode (Reduction)', 'Positive (+) electrode', 'Negative (−) electrode'],
        ['Electron Flow', 'Anode → Cathode through external wire', 'Anode → Cathode driven by power supply'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Multiplying a standard electrode potential E° by 2 when doubling a half-equation.',
        correction: 'E° is an intensive voltage (J C⁻¹); doubling moles doubles charge and energy proportionally so E° stays unchanged.',
      },
      {
        mistake: 'Saying electrons flow through the salt bridge.',
        correction: 'Electrons travel ONLY through the external metal wire; IONS migrate through the salt bridge to maintain electrical neutrality.',
      },
    ],
    extraQuestions: [
      {
        question: 'What is the oxidation state of chromium in the dichromate ion Cr₂O₇²⁻?',
        options: ['+3', '+6', '+7'],
        correctIndex: 1,
        explanation: '2x + 7(−2) = −2 → 2x = +12 → x = +6.',
      },
      {
        question: 'Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V, what is E°_cell for the spontaneous Zn/Cu voltaic cell? (HL)',
        options: ['+1.10 V', '−0.42 V', '+0.42 V'],
        correctIndex: 0,
        explanation: 'Cu²⁺ (more positive E°) is reduced at the cathode and Zn is oxidized at the anode: E°_cell = (+0.34) − (−0.76) = +1.10 V.',
      },
    ],
  },

  'chem-r3-2': {
    learningObjectives: [
      'Distinguish homolytic fission (forming free radicals with unpaired electrons) from heterolytic fission (forming ions).',
      'Write the complete 3-stage Free Radical Substitution (FRS) mechanism of alkanes with halogens under UV light.',
      'Explain why alkanes are relatively unreactive unless UV light initiates halogen radicals.',
    ],
    keyDefinitions: [
      {
        term: 'Free Radical',
        definition: 'A reactive species possessing an unpaired electron (e.g., Cl•, •CH₃), formed by homolytic bond cleavage.',
      },
      {
        term: 'Homolytic Fission',
        definition: 'Symmetrical cleavage of a covalent bond where each atom retains one bonding electron (drawn with half-headed fish-hook arrows).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Free Radical Substitution (FRS) Stages',
        expression: 'Init: Cl₂ —(UV)→ 2 Cl•  |  Prop: CH₄ + Cl• → •CH₃ + HCl; •CH₃ + Cl₂ → CH₃Cl + Cl•  |  Term: 2 radicals → molecule',
        note: 'Termination combining •CH₃ + •CH₃ → C₂H₆ explains why trace ethane appears as a byproduct!',
      },
    ],
    comparisonTable: {
      title: 'Three Stages of Free Radical Substitution',
      headers: ['Stage', 'Radical Count Change', 'Example Equation'],
      rows: [
        ['Initiation', '0 → 2 radicals (requires UV light)', 'Cl–Cl → 2 Cl•'],
        ['Propagation', '1 → 1 radical (chain continues)', '•CH₃ + Cl₂ → CH₃Cl + Cl•'],
        ['Termination', '2 → 0 radicals (chain stops)', '•CH₃ + Cl• → CH₃Cl  or  2 •CH₃ → C₂H₆'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing CH₄ + Cl• → CH₃Cl + H• in the first propagation step.',
        correction: 'The chlorine radical abstracts a HYDROGEN atom to form HCl and a methyl radical •CH₃; H• is never formed in FRS.',
      },
      {
        mistake: 'Using double-headed curly arrows for homolytic bond breaking.',
        correction: 'Single-electron movement uses fish-hook (half-headed) arrows; double-headed arrows denote electron PAIRS.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which product provides direct mechanistic evidence that methyl radicals (•CH₃) form during chlorination of methane?',
        options: ['Hydrogen gas (H₂)', 'Trace ethane (C₂H₆)', 'Carbon dioxide (CO₂)'],
        correctIndex: 1,
        explanation: 'Two •CH₃ radicals can collide in a termination step to form C₂H₆, proving free •CH₃ intermediates exist.',
      },
      {
        question: 'Why does UV light break the Cl–Cl bond rather than a C–H bond during initiation?',
        options: [
          'The Cl–Cl bond enthalpy (242 kJ mol⁻¹) is much weaker than the C–H bond enthalpy (414 kJ mol⁻¹).',
          'C–H bonds are ionic.',
          'Chlorine has a lower molar mass than methane.',
        ],
        correctIndex: 0,
        explanation: 'UV photons supply sufficient energy to cleave the weaker Cl–Cl bond homolytically first.',
      },
    ],
  },

  'chem-r3-3': {
    learningObjectives: [
      'Identify nucleophiles (Lewis bases, electron-pair donors) and electrophiles (Lewis acids, electron-pair acceptors).',
      'Draw curly-arrow mechanisms for SN1 vs. SN2 nucleophilic substitution of halogenoalkanes and electrophilic addition to alkenes (HL).',
      'Predict Markovnikov regioselectivity via carbocation stability (3° > 2° > 1°) and explain electrophilic aromatic substitution of benzene (HL).',
    ],
    keyDefinitions: [
      {
        term: 'Nucleophile',
        definition: 'An electron-rich Lewis base (e.g., OH⁻, CN⁻, NH₃, H₂O) that donates a lone pair to an electron-deficient carbon.',
      },
      {
        term: 'Electrophile',
        definition: 'An electron-deficient Lewis acid (e.g., H⁺, Br₂/Br⁺, NO₂⁺, BF₃) that accepts an electron pair to form a covalent bond.',
      },
      {
        term: 'Markovnikov\'s Rule (HL)',
        definition: 'In unsymmetrical alkene addition (HX), H adds to the carbon with more H atoms so the reaction proceeds through the MORE STABLE (more substituted) carbocation.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'SN1 vs. SN2 Rate Laws (HL)',
        expression: 'SN2 (1° RX): Rate = k[RX][Nu⁻] (1-step, inversion)  |  SN1 (3° RX): Rate = k[RX] (2-step, racemic)',
        note: 'Leaving group reactivity follows weakest C–X bond: R–I > R–Br > R–Cl > R–F.',
      },
      {
        label: 'Carbocation Stability Order (HL)',
        expression: 'Tertiary (3°) > Secondary (2°) > Primary (1°) > Methyl',
        note: 'Alkyl groups donate electron density via the positive inductive effect, stabilizing the positive carbon.',
      },
    ],
    comparisonTable: {
      title: 'SN2 vs. SN1 Nucleophilic Substitution (HL)',
      headers: ['Feature', 'SN2 Mechanism', 'SN1 Mechanism'],
      rows: [
        ['Favored Substrate', 'Primary (1°) halogenoalkanes (low steric hindrance)', 'Tertiary (3°) halogenoalkanes (stable 3° carbocation)'],
        ['Steps & Intermediate', '1 concerted step via 5-coordinate transition state', '2 steps via planar carbocation intermediate'],
        ['Stereochemistry', '100% Walden inversion of configuration', 'Racemic mixture (50:50 attack from both faces)'],
        ['Favored Solvent', 'Polar aprotic (e.g., propanone, DMSO)', 'Polar protic (e.g., water, ethanol)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Drawing curly arrows starting from a positive charge (δ+) toward a lone pair.',
        correction: 'Curly arrows ALWAYS start at an ELECTRON SOURCE (lone pair or π bond) and point toward an electron-deficient atom.',
      },
      {
        mistake: 'Saying benzene undergoes addition with Br₂ like alkenes.',
        correction: 'Benzene undergoes electrophilic SUBSTITUTION (requiring a catalyst like FeBr₃) to preserve its stable delocalized aromatic π ring.',
      },
    ],
    extraQuestions: [
      {
        question: 'When propene (CH₃CH=CH₂) reacts with HBr, why is 2-bromopropane the major product? (HL)',
        options: [
          'The secondary carbocation intermediate is more stable than the primary carbocation due to the inductive effect of two alkyl groups.',
          'Bromide ions can only bond to the middle carbon.',
          'Propene reacts by an SN2 pathway.',
        ],
        correctIndex: 0,
        explanation: 'Protonation at C-1 creates the more stable 2° carbocation at C-2, which Br⁻ then attacks to form 2-bromopropane.',
      },
      {
        question: 'Which halogenoalkane reacts fastest with NaOH(aq) via an SN1 mechanism? (HL)',
        options: ['1-chlorobutane', '2-chloro-2-methylpropane', '2-iodo-2-methylpropane'],
        correctIndex: 2,
        explanation: 'Tertiary substrate stabilizes the carbocation (SN1), and C–I has the weakest bond enthalpy, making iodide the best leaving group.',
      },
    ],
  },
};

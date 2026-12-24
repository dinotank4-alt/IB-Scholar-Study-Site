import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

/**
 * Complete IBDP Physics (First Assessment 2025) Syllabus Lessons
 * 5 Themes (A–E) · 24 Official Sections (A.1–E.5) · 68 SL Subtopics · 96 HL Subtopics
 */
const PHYSICS_SPECS: CompactSectionSpec[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // THEME A: SPACE, TIME & MOTION (5 sections · 12 SL / 20 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'phys-1',
    subIndex: 0,
    title: 'A.1 Kinematics',
    summary:
      'Position, velocity, and acceleration describe motion through graphical slopes/areas, constant-acceleration SUVAT equations, and independent 2D projectile components.',
    concepts: [
      {
        heading: 'A.1.1 Distance, displacement, speed & velocity',
        detail:
          'Distance and speed are scalars (magnitude only), whereas displacement and velocity are vectors including direction. Instantaneous velocity is the tangent gradient of a displacement-time graph.',
      },
      {
        heading: 'A.1.2 Motion graphs: gradients & areas under curves',
        detail:
          'On a velocity-time graph, the gradient equals acceleration and the signed area under the curve equals displacement. On an acceleration-time graph, the area equals change in velocity (Δv).',
      },
      {
        heading: 'A.1.3 Uniformly accelerated motion (SUVAT equations)',
        detail:
          'For constant acceleration only: v = u + at, s = ut + ½at², v² = u² + 2as, and s = ½(u + v)t. Always define a positive axis direction consistently before substituting signs.',
      },
      {
        heading: 'A.1.4 Projectile motion & fluid drag effects',
        detail:
          'Without air resistance, horizontal velocity stays constant (ax = 0) while vertical velocity undergoes constant downward gravitational acceleration (ay = −g). Air drag opposes velocity, reducing maximum height, range, and making trajectories asymmetric.',
      },
    ],
    workedExample: {
      scenario: 'A ball is launched at 20 m s⁻¹ at 30° above horizontal ground (ignore drag, g = 9.8 m s⁻²). Find flight time and range.',
      analysis:
        'uy = 20 sin 30° = 10 m s⁻¹, ux = 20 cos 30° = 17.3 m s⁻¹. Time to peak = 10 / 9.8 = 1.02 s -> total flight time = 2.04 s. Horizontal range = 17.3 × 2.04 = 35.3 m.',
    },
    markschemeChecklist: [
      'Check that acceleration is CONSTANT before applying SUVAT equations.',
      'Resolve initial projectile velocity into orthogonal horizontal and vertical components immediately.',
    ],
    quickCheck: {
      question: 'At the very highest point of a projectile’s parabolic flight (no air drag), what are its velocity and acceleration?',
      options: [
        'Velocity is zero and acceleration is zero.',
        'Vertical velocity is zero, horizontal velocity is unchanged, and acceleration is still g downward.',
        'Acceleration reverses upward.',
      ],
      correctIndex: 1,
      explanation: 'Gravity acts continuously downward at 9.8 m s⁻² throughout the entire trajectory, even when vy momentarily hits zero.',
    },
  },
  {
    topicId: 'phys-1',
    subIndex: 1,
    title: 'A.2 Forces and momentum',
    summary:
      'Free-body diagrams, Newton’s three laws, friction/buoyancy forces, linear impulse-momentum conservation, and circular centripetal dynamics govern how interactions change motion.',
    concepts: [
      {
        heading: 'A.2.1 Free-body diagrams & Newton’s three laws',
        detail:
          'Newton I defines inertia (zero net force -> constant velocity); Newton II states F_net = ma = Δp/Δt; Newton III pairs equal and opposite forces acting on TWO DIFFERENT bodies.',
      },
      {
        heading: 'A.2.2 Contact forces: friction, normal reaction, Hooke’s law & drag',
        detail:
          'Static friction resists incipient sliding up to μsR while kinetic friction equals μdR. Springs obey F = −kx; fluids exert upward buoyancy Fb = ρVg (Archimedes) and viscous Stokes drag Fd = 6πηrv.',
      },
      {
        heading: 'A.2.3 Momentum, impulse & elastic vs. inelastic collisions',
        detail:
          'Impulse J = FΔt = Δp equals the area under a force-time graph. Total momentum is ALWAYS conserved in isolated collisions; kinetic energy is conserved ONLY in perfectly elastic collisions.',
      },
      {
        heading: 'A.2.4 Uniform circular motion & centripetal force',
        detail:
          'An object moving at steady speed v around radius r accelerates continuously toward the center (ac = v²/r = ω²r), supplied by an existing real force (gravity, tension, friction, or normal reaction)—never an extra "centrifugal" force.',
      },
    ],
    workedExample: {
      scenario: 'A 1,200 kg car rounds a flat circular curve of radius 50 m at 15 m s⁻¹. Calculate the required inward static friction.',
      analysis: 'Fc = mv²/r = (1200 × 15²) / 50 = 270,000 / 50 = 5,400 N directed toward the center of the turn.',
    },
    markschemeChecklist: [
      'Never draw "centripetal force" as a separate arrow on a free-body diagram—label the physical force providing it.',
      'Check signs carefully in 1D momentum problems when objects rebound in the opposite direction.',
    ],
    quickCheck: {
      question: 'Why do car crumple zones and airbags reduce passenger injury during a crash?',
      options: [
        'They reduce the passenger’s initial momentum before impact.',
        'They extend collision duration Δt for the same Δp, sharply lowering average impact force F = Δp/Δt.',
        'They eliminate Newton’s Third Law.',
      ],
      correctIndex: 1,
      explanation: 'Increasing stopping time Δt reduces peak force exerted on the body for an identical change in momentum.',
    },
  },
  {
    topicId: 'phys-1',
    subIndex: 2,
    title: 'A.3 Work, energy and power',
    summary:
      'Energy transfers cleanly between kinetic, gravitational, and elastic stores via mechanical work, tracked by power output and system efficiency.',
    concepts: [
      {
        heading: 'A.3.1 Mechanical work done & force-displacement graphs',
        detail:
          'Work W = F s cos θ transfers energy whenever a force component acts along displacement. For varying forces (like stretching a spring), work equals the area under the force-displacement graph.',
      },
      {
        heading: 'A.3.2 Kinetic, gravitational & elastic potential energy',
        detail:
          'Ek = ½mv² = p²/(2m), ΔEp = mgΔh, and elastic spring energy Eh = ½kx². In frictionless isolated systems, total mechanical energy stays strictly constant.',
      },
      {
        heading: 'A.3.3 Conservation of energy & dissipative losses',
        detail:
          'Energy is never created or destroyed; when friction or drag acts, mechanical energy converts into thermal internal energy (W_friction = ΔE_mech), lowering useful output.',
      },
      {
        heading: 'A.3.4 Mechanical power, Sankey diagrams & efficiency',
        detail:
          'Power P = ΔW/Δt = Fv measures the rate of energy transfer (Watts). Efficiency η = Useful Power Out ÷ Total Power In (always < 100% in real machines).',
      },
    ],
    workedExample: {
      scenario: 'A 600 W winch lifts a 150 kg crate vertically at steady speed 0.30 m s⁻¹. Calculate its efficiency.',
      analysis:
        'Useful mechanical power = Fv = (150 × 9.81) × 0.30 = 441 W. Efficiency η = 441 / 600 = 0.736 (73.6%).',
    },
    markschemeChecklist: [
      'Remember a centripetal force perpendicular to velocity (cos 90° = 0) does ZERO mechanical work.',
      'Use p²/(2m) shortcut when comparing kinetic energies of particles with equal momentum.',
    ],
    quickCheck: {
      question: 'A satellite orbits Earth in a perfectly circular orbit at constant speed. How much work does Earth’s gravity do on it per orbit?',
      options: ['Zero joules, because gravitational force is always perpendicular to displacement', 'mg × 2πr', '½mv²'],
      correctIndex: 0,
      explanation: 'Since θ = 90° everywhere along a circular orbit, W = Fs cos 90° = 0 and kinetic energy stays constant.',
    },
  },
  {
    topicId: 'phys-1',
    subIndex: 3,
    title: 'A.4 Rigid body mechanics (HL)',
    summary:
      'Rotational kinematics, torque, moment of inertia, and angular momentum conservation generalize Newton’s laws to spinning extended objects.',
    concepts: [
      {
        heading: 'A.4.1 Rotational kinematics & angular SUVAT (HL)',
        hlOnly: true,
        detail:
          'Angular displacement θ (rad), angular velocity ω (rad s⁻¹), and angular acceleration α (rad s⁻²) mirror linear SUVAT equations and link to rim motion via s = rθ, v = rω, and at = rα.',
      },
      {
        heading: 'A.4.2 Torque, rotational equilibrium & couples (HL)',
        hlOnly: true,
        detail:
          'Torque τ = Fr sin θ measures rotational turning effect about a pivot. Static equilibrium demands BOTH ΣF = 0 and Στ = 0 about any chosen pivot.',
      },
      {
        heading: 'A.4.3 Moment of inertia & rotational Newton II (HL)',
        hlOnly: true,
        detail:
          'Moment of inertia I = Σmr² measures resistance to angular acceleration—depending strongly on how far mass sits from the rotation axis. Rotational Newton II states τ_net = Iα.',
      },
      {
        heading: 'A.4.4 Rotational kinetic energy & angular momentum conservation (HL)',
        hlOnly: true,
        detail:
          'Spinning bodies store Ek,rot = ½Iω² (rolling balls split potential energy between translational and rotational KE). With zero external torque, angular momentum L = Iω is strictly conserved (e.g., an ice skater pulling arms inward spins faster).',
      },
    ],
    workedExample: {
      scenario: 'A solid sphere (I = 2/5 mr²) and hollow hoop (I = mr²) roll down a ramp from rest. Which reaches the bottom first?',
      analysis:
        'The solid sphere has smaller moment of inertia, putting a larger fraction of mgh into linear ½mv² rather than ½Iω², so the sphere accelerates faster and wins.',
    },
    markschemeChecklist: [
      'Always work in RADIANS for θ, ω, and α.',
      'Check if a rolling object obeys the no-slip constraint v = ωr.',
    ],
    quickCheck: {
      question: 'When a spinning figure skater pulls her outstretched arms tightly to her chest, what happens to her angular velocity ω and rotational kinetic energy?',
      options: [
        'I decreases, so ω increases (L = Iω conserved) and rotational kinetic energy increases due to muscular work done.',
        'Both ω and rotational kinetic energy stay unchanged.',
        'Angular momentum drops to zero.',
      ],
      correctIndex: 0,
      explanation: 'Halving I doubles ω to conserve L = Iω, while ½Iω² doubles because the skater does internal mechanical work pulling her arms inward.',
    },
  },
  {
    topicId: 'phys-1',
    subIndex: 4,
    title: 'A.5 Galilean and special relativity (HL)',
    summary:
      'The constancy of the speed of light c across all inertial frames revolutionizes space and time through Lorentz transformations, time dilation, length contraction, and spacetime diagrams.',
    concepts: [
      {
        heading: 'A.5.1 Inertial reference frames & Einstein’s two postulates (HL)',
        hlOnly: true,
        detail:
          'Galilean velocity addition fails for light. Special relativity rests on two postulates: (1) all laws of physics are identical in all inertial frames; (2) the speed of light in vacuum c is invariant for every inertial observer.',
      },
      {
        heading: 'A.5.2 Lorentz factor γ, time dilation & muon decay (HL)',
        hlOnly: true,
        detail:
          'Lorentz factor γ = 1 / √(1 − v²/c²) ≥ 1. Moving clocks run slow: Δt = γ Δt₀ (where Δt₀ is proper time measured at one spot in the clock’s rest frame). Cosmic-ray muons reach Earth’s surface because their dilated lifetime is ~10× longer.',
      },
      {
        heading: 'A.5.3 Length contraction & relativistic velocity addition (HL)',
        hlOnly: true,
        detail:
          'Objects contract strictly along their direction of motion: L = L₀ / γ (L₀ is proper length in the object’s rest frame). Velocities combine via u′ = (u − v) / (1 − uv/c²), ensuring nothing surpasses c.',
      },
      {
        heading: 'A.5.4 Minkowski spacetime diagrams & relativity of simultaneity (HL)',
        hlOnly: true,
        detail:
          'Spacetime diagrams plot ct vs. x with light cones at 45° and moving axes tilted inward by angle θ where tan θ = v/c. Events simultaneous in one frame occur at different times in a moving frame, yet spacetime interval (cΔt)² − (Δx)² stays invariant.',
      },
    ],
    workedExample: {
      scenario: 'A spaceship travels at 0.80c (γ = 1.67) past a 100 m station. Find the station’s length measured by the pilot.',
      analysis: 'Proper length L₀ = 100 m (station’s rest frame). Contracted length L = L₀ / γ = 100 / 1.67 = 60 m.',
    },
    markschemeChecklist: [
      'Identify PROPER time Δt₀ (both events at SAME location) and PROPER length L₀ (object AT REST) first.',
      'Confirm Δt > Δt₀ (time dilates) and L < L₀ (length contracts).',
    ],
    quickCheck: {
      question: 'In Earth’s frame, high-speed atmospheric muons survive long enough to reach the ground due to time dilation. How do muons explain reaching the ground in THEIR OWN rest frame?',
      options: [
        'Earth’s atmosphere is length-contracted into a much thinner distance.',
        'The muons travel faster than c.',
        'Gravity stops muon decay.',
      ],
      correctIndex: 0,
      explanation: 'Both frames agree on physical reality: Earth sees dilated muon time, while the muon sees contracted atmospheric thickness.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // THEME B: THE PARTICULATE NATURE OF MATTER (5 sections · 16 SL / 20 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'phys-2',
    subIndex: 0,
    title: 'B.1 Thermal energy transfers',
    summary:
      'Temperature tracks average random kinetic energy while calorimetry, latent heat, conduction, convection, Stefan–Boltzmann radiation, and Wien’s law quantify heat transfer.',
    concepts: [
      {
        heading: 'B.1.1 Internal energy, Kelvin temperature & thermal equilibrium',
        detail:
          'Internal energy sums random molecular kinetic energy plus intermolecular potential energy. Kelvin temperature T(K) = T(°C) + 273 measures average kinetic energy; heat flows spontaneously from higher to lower temperature until equilibrium.',
      },
      {
        heading: 'B.1.2 Specific heat capacity & specific latent heat',
        detail:
          'During temperature change, Q = mcΔT. During phase change (melting/boiling), temperature stays constant while supplied thermal energy Q = mL breaks intermolecular attractions.',
      },
      {
        heading: 'B.1.3 Conduction & convection thermal transfer',
        detail:
          'Thermal conduction rate ΔQ/Δt = kA(ΔT/Δx) transfers energy via lattice vibrations and free electrons in metals. Convection transfers heat through bulk fluid circulation driven by density differences.',
      },
      {
        heading: 'B.1.4 Black-body radiation: Stefan–Boltzmann & Wien’s Law',
        detail:
          'Hot bodies emit thermal radiation with total power P = eσAT⁴ (Stefan–Boltzmann) and peak wavelength λmaxT = 2.90 × 10⁻³ m K (Wien’s displacement law: hotter stars glow bluer).',
      },
    ],
    workedExample: {
      scenario: 'Doubling a black-body star’s surface temperature from 3,000 K to 6,000 K at fixed radius multiplies its luminosity by what factor?',
      analysis: 'By P = σAT⁴, doubling T increases power by 2⁴ = 16 times, while peak wavelength halves from 967 nm (IR) to 483 nm (visible blue).',
    },
    markschemeChecklist: [
      'Always convert Celsius to Kelvin (+273) for Stefan–Boltzmann and Wien’s law.',
      'Account for BOTH sensible heat (mcΔT) and latent heat (mL) on multi-phase calorimetry problems.',
    ],
    quickCheck: {
      question: 'According to Wien’s displacement law, how does the peak emission wavelength change when a star’s surface temperature increases?',
      options: [
        'Peak wavelength shifts to shorter (bluer) wavelengths.',
        'Peak wavelength shifts to longer (redder) wavelengths.',
        'Peak wavelength stays fixed at 550 nm.',
      ],
      correctIndex: 0,
      explanation: 'Since λmax T = constant, higher temperature yields a shorter peak wavelength.',
    },
  },
  {
    topicId: 'phys-2',
    subIndex: 1,
    title: 'B.2 Greenhouse effect',
    summary:
      'Solar irradiance, planetary albedo, molecular infrared resonance, and radiative energy balance govern Earth’s surface temperature.',
    concepts: [
      {
        heading: 'B.2.1 Solar constant, intensity & inverse-square law',
        detail:
          'Solar intensity falls off as I = P / (4πd²), delivering S ≈ 1360 W m⁻² at the top of Earth’s atmosphere. Averaged across Earth’s rotating sphere (area 4πR² vs. cross-section πR²), mean incoming intensity is S/4 ≈ 340 W m⁻².',
      },
      {
        heading: 'B.2.2 Albedo & planetary radiative energy balance',
        detail:
          'Albedo α = scattered power ÷ incident power (high for snow/ice ~0.85, low for ocean ~0.06). Absorbed power (1 − α)S/4 balances emitted surface radiation eσT⁴ to establish equilibrium temperature.',
      },
      {
        heading: 'B.2.3 Molecular mechanism of the greenhouse effect',
        detail:
          'Incoming short-wave solar visible light passes easily through the atmosphere. Earth re-radiates long-wave infrared photons whose frequencies match vibrational modes of CO₂, H₂O, and CH₄, which absorb and re-emit IR in all directions—warming the surface.',
      },
      {
        heading: 'B.2.4 Enhanced greenhouse effect & climate feedbacks',
        detail:
          'Fossil-fuel combustion raises greenhouse gas concentrations, increasing downward IR back-radiation (radiative forcing) and triggering ice-albedo and water-vapor feedbacks.',
      },
    ],
    workedExample: {
      scenario: 'Why is the mean solar flux averaged over Earth’s entire surface equal to S/4 rather than S?',
      analysis:
        'Earth intercepts sunlight over a circular cross-section πR², but distributes that energy across its full spherical surface area 4πR²; the ratio πR² / 4πR² = ¼.',
    },
    markschemeChecklist: [
      'Specify that greenhouse gases absorb outgoing LONG-WAVE INFRARED (not incoming short-wave UV/visible) via vibrational resonance.',
      'Include the factor (1 − α) when calculating absorbed planetary solar power.',
    ],
    quickCheck: {
      question: 'Why does atmospheric N₂ and O₂ NOT act as greenhouse gases whereas CO₂ and CH₄ do?',
      options: [
        'Symmetric diatomic N₂/O₂ lack a changing dipole moment in IR vibrations, whereas CO₂/CH₄ resonate with outgoing IR photons.',
        'Nitrogen absorbs only X-rays.',
        'Oxygen reflects all sunlight directly into space.',
      ],
      correctIndex: 0,
      explanation: 'Infrared absorption requires vibrational modes that alter molecular electric dipole moment.',
    },
  },
  {
    topicId: 'phys-2',
    subIndex: 2,
    title: 'B.3 Gas laws',
    summary:
      'Macroscopic pressure, volume, and temperature emerge directly from microscopic molecular collisions obeying the ideal gas equation PV = nRT.',
    concepts: [
      {
        heading: 'B.3.1 Pressure, moles & Avogadro’s constant',
        detail:
          'Gas pressure P = F/A arises from elastic molecular collisions transferring momentum Δp = 2mv against container walls. One mole contains NA = 6.02 × 10²³ particles.',
      },
      {
        heading: 'B.3.2 Empirical gas laws & ideal gas equation PV = nRT',
        detail:
          'Boyle’s (P ∝ 1/V), Charles’s (V ∝ T), and Gay-Lussac’s (P ∝ T) laws unify into PV = nRT = NkBT, with P in Pa, V in m³, and T strictly in Kelvin.',
      },
      {
        heading: 'B.3.3 Kinetic theory assumptions & microscopic pressure',
        detail:
          'An ideal gas assumes point-volume particles, negligible intermolecular forces except during brief elastic collisions, random motion, and Newton’s laws—deriving P = (1/3)ρc̄².',
      },
      {
        heading: 'B.3.4 Average kinetic energy & monatomic internal energy',
        detail:
          'Average translational kinetic energy depends solely on Kelvin temperature: Ek,avg = (3/2)kBT. Total internal energy of a monatomic ideal gas is purely kinetic: U = (3/2)nRT.',
      },
    ],
    workedExample: {
      scenario: 'Heating an ideal gas at fixed volume from 300 K to 600 K changes its pressure and rms molecular speed by what factors?',
      analysis:
        'Pressure doubles (P ∝ T). Since ½mc_rms² ∝ T, root-mean-square speed increases by √2 ≈ 1.41 times.',
    },
    markschemeChecklist: [
      'Never use °C in PV = nRT or P₁V₁/T₁ = P₂V₂/T₂.',
      'State clearly that real gases approach ideal behavior at LOW pressure and HIGH temperature.',
    ],
    quickCheck: {
      question: 'At the same Kelvin temperature, how does the average translational kinetic energy of light He atoms compare with heavy Ar atoms?',
      options: [
        'They have the EXACT same average kinetic energy (He moves faster to compensate for lower mass).',
        'Argon has 10 times more average kinetic energy.',
        'Helium has zero kinetic energy.',
      ],
      correctIndex: 0,
      explanation: 'Ek,avg = (3/2)kBT depends strictly on temperature T, independent of molecular mass.',
    },
  },
  {
    topicId: 'phys-2',
    subIndex: 3,
    title: 'B.4 Thermodynamics (HL)',
    summary:
      'The First and Second Laws of Thermodynamics govern heat engines, PV work loops, entropy increase, and the Carnot efficiency ceiling.',
    concepts: [
      {
        heading: 'B.4.1 First Law of Thermodynamics & PV work (HL)',
        hlOnly: true,
        detail:
          'Energy conservation states Q = ΔU + W, where Q is heat added to the gas, ΔU = (3/2)nRΔT is internal energy change, and W = PΔV (area under a PV curve) is work done BY the gas.',
      },
      {
        heading: 'B.4.2 Isobaric, isochoric, isothermal & adiabatic processes (HL)',
        hlOnly: true,
        detail:
          'Isochoric (ΔV = 0 -> W = 0); Isobaric (W = PΔV); Isothermal (ΔT = 0 -> ΔU = 0, PV = const); Adiabatic (Q = 0 -> steeper curve PV^(5/3) = const, rapid expansion cools gas).',
      },
      {
        heading: 'B.4.3 Cyclic heat engines & Carnot efficiency limit (HL)',
        hlOnly: true,
        detail:
          'Clockwise PV cycles convert heat QH into net mechanical work W = enclosed loop area = QH − QC. No engine operating between reservoirs TH and TC can exceed ideal reversible Carnot efficiency η_Carnot = 1 − TC/TH.',
      },
      {
        heading: 'B.4.4 Entropy & the Second Law of Thermodynamics (HL)',
        hlOnly: true,
        detail:
          'Entropy S = kB ln Ω counts accessible microstates (disorder); ΔS = ΔQ/T. Total entropy of an isolated system can never decrease (ΔS_total ≥ 0), setting the arrow of time and forbidding 100% heat-to-work conversion.',
      },
    ],
    workedExample: {
      scenario: 'A steam turbine runs between TH = 600 K and TC = 300 K. Find its maximum theoretical efficiency.',
      analysis: 'η_Carnot = 1 − (300 / 600) = 0.50 (50.0%). Real turbines achieve lower efficiency due to friction and irreversible heat leaks.',
    },
    markschemeChecklist: [
      'Track signs cleanly in Q = ΔU + W: expansion W > 0, compression W < 0, heating Q > 0.',
      'Clarify that local entropy CAN decrease (e.g., freezing water) only if surrounding entropy increases MORE.',
    ],
    quickCheck: {
      question: 'During a rapid adiabatic expansion of an ideal gas (Q = 0), what happens to its internal energy and temperature?',
      options: [
        'Work done by the expanding gas comes from internal energy, so U and T both drop.',
        'Temperature stays strictly constant.',
        'Internal energy increases.',
      ],
      correctIndex: 0,
      explanation: 'With Q = 0, First Law gives ΔU = −W < 0, so gas cools as it expands adiabatically.',
    },
  },
  {
    topicId: 'phys-2',
    subIndex: 4,
    title: 'B.5 Current and circuits',
    summary:
      'Charge conservation, energy conservation, Ohm’s law, internal cell resistance, and potential dividers govern every DC electrical circuit.',
    concepts: [
      {
        heading: 'B.5.1 Electric current, potential difference & Ohm’s law',
        detail:
          'Current I = Δq/Δt is charge flow rate; potential difference V = W/q is energy transferred per coulomb; resistance R = V/I (ohmic conductors keep constant R at constant T; filament lamps curve upward as heating raises R).',
      },
      {
        heading: 'B.5.2 Resistivity, electrical power & Kirchhoff’s laws',
        detail:
          'Wire resistance obeys R = ρL/A; power dissipates as P = VI = I²R = V²/R. Kirchhoff’s First Law (ΣI_in = ΣI_out, charge conservation) and Second Law (ΣV = 0 around loops, energy conservation) solve any network.',
      },
      {
        heading: 'B.5.3 Series vs. parallel resistors & potential dividers',
        detail:
          'Series shares identical current (R_tot = R₁ + R₂); parallel shares identical voltage (1/R_tot = 1/R₁ + 1/R₂). Potential dividers pair fixed resistors with LDRs or NTC thermistors to sense light or temperature.',
      },
      {
        heading: 'B.5.4 Electromotive force (emf) & internal resistance',
        detail:
          'Real batteries have internal resistance r: terminal voltage V = ε − Ir drops as current rises. Plotting V vs. I yields y-intercept = emf (ε) and gradient = −r.',
      },
    ],
    workedExample: {
      scenario: 'A 12.0 V cell with internal resistance 0.50 Ω powers a 5.5 Ω lamp. Find current and terminal potential difference.',
      analysis: 'I = ε / (R + r) = 12.0 / (5.5 + 0.5) = 2.0 A. Terminal pd V = ε − Ir = 12.0 − (2.0 × 0.5) = 11.0 V.',
    },
    markschemeChecklist: [
      'Remember ideal ammeters have ZERO resistance (connected in series) and ideal voltmeters have INFINITE resistance (in parallel).',
      'Read V-vs-I internal-resistance graphs carefully: y-intercept = ε, magnitude of slope = r.',
    ],
    quickCheck: {
      question: 'Adding another identical resistor in PARALLEL across a fixed battery does what to total circuit resistance and total battery current?',
      options: [
        'Total resistance decreases and total current drawn from the battery increases.',
        'Total resistance increases and current decreases.',
        'Both stay unchanged.',
      ],
      correctIndex: 0,
      explanation: 'Each parallel branch creates an extra conducting path, lowering equivalent resistance and increasing total current.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // THEME C: WAVE BEHAVIOUR (5 sections · 16 SL / 20 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'phys-3',
    subIndex: 0,
    title: 'C.1 Simple harmonic motion',
    summary:
      'Restoring forces proportional to displacement drive periodic oscillations with smooth trade-offs between kinetic and potential energy.',
    concepts: [
      {
        heading: 'C.1.1 Defining equation of SHM (a = −ω²x)',
        detail:
          'Simple Harmonic Motion occurs whenever acceleration is directly proportional to displacement from equilibrium and always directed back toward equilibrium: a = −ω²x, where ω = 2πf = 2π/T.',
      },
      {
        heading: 'C.1.2 Mass-spring & simple pendulum periods',
        detail:
          'A mass-spring system oscillates with T = 2π√(m/k) (independent of amplitude and gravity); a small-angle simple pendulum obeys T = 2π√(L/g) (independent of bob mass).',
      },
      {
        heading: 'C.1.3 Energy exchange during SHM oscillations',
        detail:
          'Total energy ET = ½mω²x₀² remains constant without damping: at equilibrium (x = 0) energy is 100% kinetic; at turning points (x = ±x₀) energy is 100% potential.',
      },
      {
        heading: 'C.1.4 Phase angle, sinusoidal solutions & velocity equations (HL)',
        hlOnly: true,
        detail:
          'Exact time evolution obeys x = x₀ sin(ωt + φ), v = ωx₀ cos(ωt + φ) = ±ω√(x₀² − x²), and a = −ω²x, with velocity leading displacement by π/2 rad and acceleration out of phase by π rad.',
      },
    ],
    workedExample: {
      scenario: 'A pendulum has period 2.0 s on Earth. What must happen to its length L to double its period to 4.0 s?',
      analysis: 'Since T ∝ √L, doubling T requires quadrupling length (4L).',
    },
    markschemeChecklist: [
      'Always include BOTH parts of the SHM definition: proportional to displacement AND opposite in direction.',
      'Ensure calculators are in RADIANS when evaluating sin(ωt + φ).',
    ],
    quickCheck: {
      question: 'Where along an SHM oscillation are kinetic energy and speed at their maximum values?',
      options: [
        'At equilibrium (x = 0), where restoring acceleration is momentarily zero',
        'At maximum amplitude (x = +x₀)',
        'Halfway between equilibrium and amplitude',
      ],
      correctIndex: 0,
      explanation: 'At equilibrium all potential energy has converted to kinetic energy, producing maximum speed v_max = ωx₀.',
    },
  },
  {
    topicId: 'phys-3',
    subIndex: 1,
    title: 'C.2 Wave model',
    summary:
      'Traveling waves transfer energy without net matter transport across transverse electromagnetic spectra and longitudinal sound waves.',
    concepts: [
      {
        heading: 'C.2.1 Transverse vs. longitudinal traveling waves',
        detail:
          'Transverse waves (light, string waves) oscillate perpendicular to energy travel; longitudinal waves (sound) oscillate parallel via compressions and rarefactions.',
      },
      {
        heading: 'C.2.2 Universal wave equation (v = fλ) & phase',
        detail:
          'Wave speed v = fλ links frequency f (set by source) and wavelength λ (set by medium). Displacement-distance graphs reveal λ; displacement-time graphs reveal period T.',
      },
      {
        heading: 'C.2.3 Electromagnetic spectrum & wave intensity',
        detail:
          'All EM waves travel at c = 3.00 × 10⁸ m s⁻¹ in vacuum from radio to gamma rays. Wave intensity is proportional to amplitude squared (I ∝ A²).',
      },
      {
        heading: 'C.2.4 Sound waves & medium speed dependence',
        detail:
          'Mechanical sound waves require a material medium (faster in stiff solids than gases) and cannot propagate through a vacuum.',
      },
    ],
    workedExample: {
      scenario: 'A sound wave of frequency 680 Hz travels in air at 340 m s⁻¹. Calculate its wavelength and period.',
      analysis: 'λ = v / f = 340 / 680 = 0.50 m; T = 1 / f = 1 / 680 = 1.47 × 10⁻³ s.',
    },
    markschemeChecklist: [
      'Check horizontal axis labels immediately: distance -> wavelength λ; time -> period T.',
      'Remember frequency stays CONSTANT when a wave enters a new medium; speed and wavelength change proportionally.',
    ],
    quickCheck: {
      question: 'When a light wave enters glass from air and slows down, which wave quantity remains unchanged?',
      options: ['Wavelength λ', 'Frequency f', 'Wave speed v'],
      correctIndex: 1,
      explanation: 'Frequency is fixed by the oscillating source; slower speed shortens wavelength proportionally.',
    },
  },
  {
    topicId: 'phys-3',
    subIndex: 2,
    title: 'C.3 Wave phenomena',
    summary:
      'Reflection, Snell’s law refraction, diffraction, and Young’s coherent interference reveal the wave nature of light and sound.',
    concepts: [
      {
        heading: 'C.3.1 Reflection, Snell’s law refraction & total internal reflection',
        detail:
          'Refraction obeys n₁ sin θ₁ = n₂ sin θ₂ = v₂/v₁. Passing from higher to lower refractive index above critical angle sin θc = n₂/n₁ produces Total Internal Reflection (used in optical fibers).',
      },
      {
        heading: 'C.3.2 Superposition & coherent double-slit interference',
        detail:
          'Waves add algebraically by superposition. Constructive interference occurs when path difference = nλ; destructive at (n + ½)λ. Young’s double slit gives fringe spacing s = λD/d.',
      },
      {
        heading: 'C.3.3 Single-slit diffraction & aperture size',
        detail:
          'Waves spread out most dramatically when aperture width b is comparable to wavelength λ (explaining why sound diffracts easily around doorways while light casts sharp shadows).',
      },
      {
        heading: 'C.3.4 Single-slit modulation & diffraction gratings (HL)',
        hlOnly: true,
        detail:
          'Single-slit diffraction minima obey θ ≈ λ/b (modulating double-slit fringe brightness). Multi-slit diffraction gratings obey nλ = d sin θ, creating razor-sharp, widely spaced bright maxima ideal for atomic spectroscopy.',
      },
    ],
    workedExample: {
      scenario: 'Light of λ = 600 nm strikes a grating with 500 lines/mm. Find the angle of the first-order maximum.',
      analysis: 'Slit spacing d = 10⁻³ m / 500 = 2.0 × 10⁻⁶ m. sin θ = (1 × 600 × 10⁻⁹) / (2.0 × 10⁻⁶) = 0.30 -> θ = 17.5°.',
    },
    markschemeChecklist: [
      'Measure all reflection/refraction angles from the NORMAL line, never from the mirror/surface.',
      'Convert grating "lines per mm" into meters per slit via d = 10⁻³ / N (HL).',
    ],
    quickCheck: {
      question: 'In Young’s double-slit experiment, how does fringe spacing s change if you use red light (longer λ) instead of blue light?',
      options: ['Fringes spread farther apart (s increases).', 'Fringes move closer together.', 'Fringes disappear completely.'],
      correctIndex: 0,
      explanation: 'Since s = λD/d, longer wavelength λ directly increases fringe separation s.',
    },
  },
  {
    topicId: 'phys-3',
    subIndex: 3,
    title: 'C.4 Standing waves and resonance',
    summary:
      'Opposing identical waves trap energy in stationary nodes and antinodes, setting musical harmonics and resonance peaks.',
    concepts: [
      {
        heading: 'C.4.1 Formation of standing waves: nodes & antinodes',
        detail:
          'Two identical waves traveling in opposite directions interfere to form stationary nodes (zero amplitude) spaced λ/2 apart and antinodes (maximum amplitude) with zero net energy propagation.',
      },
      {
        heading: 'C.4.2 Boundary conditions & harmonics in strings and pipes',
        detail:
          'Strings (fixed ends) and open-open pipes support all harmonics fn = nv/(2L). One-end-closed pipes enforce a node at the closed end and antinode at the open end, supporting ODD harmonics only: fn = nv/(4L) (n = 1, 3, 5...).',
      },
      {
        heading: 'C.4.3 Free vs. forced oscillations & resonance',
        detail:
          'Driving an oscillator at its natural frequency causes resonance—maximum energy transfer and sharp amplitude spikes (useful in musical instruments and MRI, hazardous in bridges).',
      },
      {
        heading: 'C.4.4 Light, critical & heavy damping curves (HL)',
        hlOnly: true,
        detail:
          'Damping dissipates energy, lowering resonance peak height and slightly reducing resonant frequency. Critical damping (e.g., car shock absorbers) returns a system to rest in minimum time without overshooting.',
      },
    ],
    workedExample: {
      scenario: 'A 0.85 m organ pipe is closed at one end (v_sound = 340 m s⁻¹). Find its fundamental and next allowed harmonic frequency.',
      analysis: 'Fundamental f₁ = 340 / (4 × 0.85) = 100 Hz. Next allowed harmonic is the 3rd harmonic: f₃ = 3 × 100 = 300 Hz.',
    },
    markschemeChecklist: [
      'Remember adjacent nodes are ALWAYS separated by HALF a wavelength (λ/2), NOT λ.',
      'Check pipe ends carefully: open-open -> all integers n; open-closed -> odd integers only.',
    ],
    quickCheck: {
      question: 'On a standing wave, what is the distance between two consecutive nodes?',
      options: ['One full wavelength (λ)', 'Half a wavelength (λ/2)', 'One quarter wavelength (λ/4)'],
      correctIndex: 1,
      explanation: 'One complete standing-wave loop spans from node to node, representing λ/2.',
    },
  },
  {
    topicId: 'phys-3',
    subIndex: 4,
    title: 'C.5 Doppler effect',
    summary:
      'Relative motion between wave source and observer shifts observed frequency and wavelength—measuring everything from ambulance speeds to cosmic redshift.',
    concepts: [
      {
        heading: 'C.5.1 Qualitative Doppler wavefront compression & stretching',
        detail:
          'Approaching sources bunch wavefronts closer (shorter λ, higher observed frequency/pitch); receding sources stretch wavefronts apart (longer λ, lower pitch).',
      },
      {
        heading: 'C.5.2 Relativistic light Doppler shift: redshift & blueshift',
        detail:
          'For stars and galaxies moving at v ≪ c, fractional wavelength shift obeys Δλ/λ ≈ Δf/f ≈ v/c. Redshift of distant galaxies provides primary evidence for cosmic expansion.',
      },
      {
        heading: 'C.5.3 Applications: Doppler radar, ultrasound & binary stars',
        detail:
          'Doppler shifts measure blood flow velocity in medical ultrasound, storm rotation in weather radar, and exoplanet/binary-star orbital speeds.',
      },
      {
        heading: 'C.5.4 Exact mechanical Doppler equations for sound (HL)',
        hlOnly: true,
        detail:
          'For sound in air: moving source gives f′ = f [v / (v ∓ us)]; moving observer gives f′ = f [(v ± uo) / v]. Always verify physical sense: approaching MUST raise f′!',
      },
    ],
    workedExample: {
      scenario: 'A galaxy’s hydrogen line (lab λ = 656 nm) is observed at 662.56 nm. Deduce its recession speed.',
      analysis: 'Δλ = +6.56 nm (redshift -> receding). v = c(Δλ/λ) = (3.00 × 10⁸)(6.56 / 656) = 3.00 × 10⁶ m s⁻¹.',
    },
    markschemeChecklist: [
      'Sanity-check sign choices in HL Doppler formulas: approaching ALWAYS gives f′ > f, receding ALWAYS gives f′ < f.',
      'Distinguish sound Doppler (depends on medium speed v) from EM Doppler (depends only on relative velocity).',
    ],
    quickCheck: {
      question: 'An ambulance siren emits 600 Hz while racing directly away from a pedestrian. What does the pedestrian hear?',
      options: ['A frequency lower than 600 Hz (longer wavelength)', 'A frequency higher than 600 Hz', 'Exactly 600 Hz'],
      correctIndex: 0,
      explanation: 'Receding motion stretches wavefront spacing, reducing the rate at which crests arrive at the listener.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // THEME D: FIELDS (4 sections · 10 SL / 16 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'phys-4',
    subIndex: 0,
    title: 'D.1 Gravitational fields',
    summary:
      'Universal inverse-square gravity governs orbital periods, Kepler’s third law, gravitational potential wells, and escape velocity.',
    concepts: [
      {
        heading: 'D.1.1 Newton’s law of universal gravitation & field strength g',
        detail:
          'Every pair of masses attracts with F = GMm/r². Gravitational field strength g = F/m = GM/r² points radially inward toward mass centers and falls off as 1/r².',
      },
      {
        heading: 'D.1.2 Circular orbits & Kepler’s third law',
        detail:
          'Equating gravitational pull to centripetal force (GMm/r² = mv²/r) yields orbital speed v = √(GM/r) and Kepler’s Third Law: T² = (4π²/GM)r³.',
      },
      {
        heading: 'D.1.3 Gravitational field lines & uniform near-surface g',
        detail:
          'Field lines show direction of force on a small test mass, with line density indicating field strength—radial around planets, uniform close to Earth’s surface.',
      },
      {
        heading: 'D.1.4 Gravitational potential, equipotentials & escape speed (HL)',
        hlOnly: true,
        detail:
          'Gravitational potential Vg = −GM/r is always negative (zero at infinity) and perpendicular to equipotential surfaces; g = −ΔVg/Δr. Escape speed v_esc = √(2GM/R) raises total energy to zero; orbital total energy is E_tot = −GMm/(2r).',
      },
    ],
    workedExample: {
      scenario: 'Why is total mechanical energy of a bound orbiting satellite always NEGATIVE?',
      analysis:
        'Kinetic energy is +GMm/(2r) while gravitational potential energy is −GMm/r, summing to E = −GMm/(2r) < 0—meaning energy must be supplied to escape to infinity (E = 0).',
    },
    markschemeChecklist: [
      'Measure r from planet CENTER (R_planet + altitude h), never from the surface!',
      'Keep scalar potential (Vg = −GM/r) distinct from vector field strength (g = GM/r²).',
    ],
    quickCheck: {
      question: 'If a satellite moves to a circular orbit at twice its original orbital radius (2r), what happens to its orbital speed?',
      options: ['It decreases by a factor of √2.', 'It doubles.', 'It stays identical.'],
      correctIndex: 0,
      explanation: 'Since v = √(GM/r), higher orbits actually move SLOWER than low-altitude orbits.',
    },
  },
  {
    topicId: 'phys-4',
    subIndex: 1,
    title: 'D.2 Electric and magnetic fields',
    summary:
      'Coulomb’s law and magnetic field mappings mirror gravitational inverse-square geometry while introducing both attractive and repulsive charge forces.',
    concepts: [
      {
        heading: 'D.2.1 Charge quantization, Coulomb’s law & electric field E',
        detail:
          'Electric charge is quantized in multiples of e = 1.60 × 10⁻¹⁹ C. Coulomb’s law gives F = kq₁q₂/r²; electric field strength E = F/q = kQ/r² points away from + charges and toward − charges.',
      },
      {
        heading: 'D.2.2 Uniform electric fields between parallel plates',
        detail:
          'Parallel charged plates create a uniform field E = V/d doing work W = qΔV to accelerate ions or balance charged droplets (Millikan’s oil-drop experiment).',
      },
      {
        heading: 'D.2.3 Magnetic field patterns around magnets, wires & solenoids',
        detail:
          'Magnetic field lines loop closed from North to South outside magnets, circle straight current-carrying wires (right-hand grip rule), and run uniformly down the interior of solenoids.',
      },
      {
        heading: 'D.2.4 Electric potential, equipotentials & field gradient (HL)',
        hlOnly: true,
        detail:
          'Electric potential Ve = kQ/r is positive around +Q and negative around −Q, with electric field E = −ΔVe/Δr directed perpendicular to equipotentials from high to low potential.',
      },
    ],
    workedExample: {
      scenario: 'An electron accelerates from rest across parallel plates separated by 2.0 cm with 500 V pd. Find its final kinetic energy in eV and Joules.',
      analysis: 'Ek = qV = 1 e × 500 V = 500 eV = 500 × 1.60 × 10⁻¹⁹ J = 8.0 × 10⁻¹⁷ J.',
    },
    markschemeChecklist: [
      'Draw electric field lines ALWAYS perpendicular to conducting surfaces and never crossing each other.',
      'Remember work done moving a charge along an equipotential surface is ZERO.',
    ],
    quickCheck: {
      question: 'Which statement compares electric field strength E and gravitational field strength g around point sources?',
      options: [
        'Both obey inverse-square (1/r²) laws, but electric fields can attract or repel while gravity only attracts.',
        'Gravity obeys 1/r while electricity obeys 1/r³.',
        'Neither can act through a vacuum.',
      ],
      correctIndex: 0,
      explanation: 'Both fields follow identical 1/r² geometry, differing because electric charge comes in two signs (+ and −).',
    },
  },
  {
    topicId: 'phys-4',
    subIndex: 2,
    title: 'D.3 Motion in electromagnetic fields',
    summary:
      'Lorentz magnetic forces deflect moving charges into circular paths without altering their speed and drive electric motors and mass spectrometers.',
    concepts: [
      {
        heading: 'D.3.1 Magnetic force on moving charges (F = qvB sin θ)',
        detail:
          'A magnetic field exerts force ONLY on moving charges crossing field lines: F = qvB sin θ, perpendicular to both v and B (use Fleming’s left-hand rule with conventional + charge direction).',
      },
      {
        heading: 'D.3.2 Circular trajectories & mass spectrometry',
        detail:
          'Because magnetic force is always perpendicular to velocity, it does zero work and bends charges into circles of radius r = mv/(qB)—allowing mass spectrometers to separate isotopes by m/q.',
      },
      {
        heading: 'D.3.3 Magnetic force on current-carrying wires (F = BIL sin θ)',
        detail:
          'Current-carrying conductors in magnetic fields experience force F = BIL sin θ, producing torque on rectangular DC motor coils and loudspeakers.',
      },
      {
        heading: 'D.3.4 Force between parallel current-carrying conductors',
        detail:
          'Two parallel wires carrying currents in the SAME direction attract (F/L = μ₀I₁I₂ / 2πr); opposite currents repel—historically defining the Ampere.',
      },
    ],
    workedExample: {
      scenario: 'A proton enters a uniform 0.40 T magnetic field perpendicularly at 2.0 × 10⁶ m s⁻¹. Find its circular path radius.',
      analysis: 'r = mv/(qB) = (1.67 × 10⁻²⁷ × 2.0 × 10⁶) / (1.60 × 10⁻¹⁹ × 0.40) = 0.052 m (5.2 cm).',
    },
    markschemeChecklist: [
      'Flip current/velocity finger direction for NEGATIVE electrons when applying the left-hand rule!',
      'Explain why magnetic fields change velocity DIRECTION without changing kinetic energy or speed.',
    ],
    quickCheck: {
      question: 'A proton and an electron travel at the same speed perpendicularly into a uniform magnetic field. Which curves in a tighter (smaller) circle?',
      options: [
        'The electron, because its mass m is ~1,836 times smaller (r = mv/qB).',
        'The proton, because it is positive.',
        'Both follow identical radii.',
      ],
      correctIndex: 0,
      explanation: 'Same |q|, v, and B means radius is directly proportional to mass m—so the lightweight electron turns tightly.',
    },
  },
  {
    topicId: 'phys-4',
    subIndex: 3,
    title: 'D.4 Induction (HL)',
    summary:
      'Changing magnetic flux induces electromotive forces obeying Faraday’s and Lenz’s laws, powering AC generators and high-voltage grid transformers.',
    concepts: [
      {
        heading: 'D.4.1 Magnetic flux Φ & flux linkage NΦ (HL)',
        hlOnly: true,
        detail:
          'Magnetic flux Φ = BA cos θ measures field lines threading area A (in Webers, Wb), where θ is the angle between B and the area’s NORMAL. For an N-turn coil, flux linkage = NΦ.',
      },
      {
        heading: 'D.4.2 Faraday’s law & motional emf (ε = BvL) (HL)',
        hlOnly: true,
        detail:
          'Faraday’s law states induced emf equals the rate of change of magnetic flux linkage: ε = −N(ΔΦ/Δt). A straight rod of length L sweeping across B at speed v induces ε = BvL.',
      },
      {
        heading: 'D.4.3 Lenz’s law & energy conservation (HL)',
        hlOnly: true,
        detail:
          'The minus sign in Faraday’s law expresses Lenz’s law: induced current ALWAYS flows to create a magnetic field opposing the flux change that caused it—enforcing energy conservation so mechanical work must be done to generate electrical power.',
      },
      {
        heading: 'D.4.4 Rotating AC generators & sinusoidal output (HL)',
        hlOnly: true,
        detail:
          'Spinning a coil at angular speed ω in uniform B generates sinusoidal emf ε = NBAω sin(ωt). Doubling rotation speed doubles BOTH peak emf AND output frequency.',
      },
    ],
    workedExample: {
      scenario: 'Dropping a bar magnet down a vertical copper tube makes it fall dramatically slower than down a plastic tube. Explain via Lenz’s law.',
      analysis:
        'Falling flux induces eddy currents in conductive copper whose magnetic field opposes the magnet’s downward motion (magnetic braking), converting gravitational potential energy into Joule heat.',
    },
    markschemeChecklist: [
      'Clarify that steady flux produces ZERO emf—only CHANGING flux linkage induces emf.',
      'Connect Lenz’s law explicitly to conservation of energy (otherwise self-accelerating magnets would create free energy).',
    ],
    quickCheck: {
      question: 'When a coil rotates twice as fast inside an AC generator, how does its output voltage waveform change?',
      options: [
        'Both peak emf AND frequency double.',
        'Only frequency doubles while peak emf stays constant.',
        'Peak emf halves.',
      ],
      correctIndex: 0,
      explanation: 'Since ε_max = NBAω and f = ω/(2π), doubling ω doubles both amplitude and oscillation frequency.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // THEME E: NUCLEAR & QUANTUM PHYSICS (5 sections · 14 SL / 20 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'phys-5',
    subIndex: 0,
    title: 'E.1 Structure of the atom',
    summary:
      'Rutherford scattering uncovered the dense atomic nucleus while discrete emission and absorption spectra proved electron energies are quantized.',
    concepts: [
      {
        heading: 'E.1.1 Rutherford alpha-scattering & the nuclear model',
        detail:
          'Most alpha particles passed straight through gold foil (atoms are mostly empty space), while rare large-angle rebounds (>90°) proved positive charge and mass concentrate in a tiny dense nucleus.',
      },
      {
        heading: 'E.1.2 Quantized atomic energy levels & photon transitions',
        detail:
          'Electrons occupy discrete bound energy levels. Dropping from E₂ to E₁ emits a photon with exact energy E = hf = hc/λ = E₂ − E₁, creating unique elemental line emission spectra.',
      },
      {
        heading: 'E.1.3 Absorption spectra & identifying stellar elements',
        detail:
          'Cool gas atoms absorb only photons matching exact upward energy-level gaps, leaving dark absorption lines in stellar spectra that reveal star composition and Doppler velocity.',
      },
      {
        heading: 'E.1.4 Nuclear radius R = R₀A^(1/3) & Bohr hydrogen quantization (HL)',
        hlOnly: true,
        detail:
          'Closest-approach scattering shows nuclear radius obeys R = R₀A^(1/3), implying constant nuclear density across all elements. Bohr quantized angular momentum (mvr = nh/2π), deriving hydrogen levels En = −13.6/n² eV.',
      },
    ],
    workedExample: {
      scenario: 'An electron in hydrogen drops from n = 3 (−1.51 eV) to n = 2 (−3.40 eV). Find emitted photon energy and wavelength.',
      analysis: 'ΔE = 1.89 eV = 3.02 × 10⁻¹⁹ J. λ = hc / ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (3.02 × 10⁻¹⁹) = 658 nm (red H-alpha line).',
    },
    markschemeChecklist: [
      'Convert eV to Joules (× 1.60 × 10⁻¹⁹) before using E = hf or hc/λ.',
      'Explain why nuclear density is independent of nucleon number A (volume ∝ R³ ∝ A, cancelling mass ∝ A).',
    ],
    quickCheck: {
      question: 'Why do hydrogen gas discharge lamps emit only sharp colored lines instead of a continuous rainbow?',
      options: [
        'Electrons can only exist in discrete quantized energy levels, so transitions emit specific photon energies only.',
        'Glass tubes block all intermediate wavelengths.',
        'Hydrogen atoms have zero protons.',
      ],
      correctIndex: 0,
      explanation: 'Discrete transitions ΔE = hf allow only specific wavelengths to be emitted.',
    },
  },
  {
    topicId: 'phys-5',
    subIndex: 1,
    title: 'E.2 Quantum physics (HL)',
    summary:
      'The photoelectric effect, Compton scattering, and de Broglie electron diffraction shatter classical physics by proving wave-particle duality for both light and matter.',
    concepts: [
      {
        heading: 'E.2.1 Photoelectric effect & Einstein’s photon equation (HL)',
        hlOnly: true,
        detail:
          'Classical waves failed to explain threshold frequency f₀ and instant emission. Einstein proposed quantized photons (E = hf): Ek,max = hf − Φ = eVs, where intensity controls photon rate (current) while frequency controls maximum photoelectron kinetic energy.',
      },
      {
        heading: 'E.2.2 Compton scattering & photon momentum (HL)',
        hlOnly: true,
        detail:
          'X-rays scattering off electrons lose energy and increase wavelength by Δλ = (h/mec)(1 − cos θ), proving massless photons carry quantized momentum p = h/λ.',
      },
      {
        heading: 'E.2.3 Matter waves & de Broglie wavelength (HL)',
        hlOnly: true,
        detail:
          'All moving particles display wave behavior with de Broglie wavelength λ = h/p = h/(mv)—confirmed when fast electrons diffract through graphite crystals into circular interference rings.',
      },
      {
        heading: 'E.2.4 Quantum wave-particle duality & probability interpretation (HL)',
        hlOnly: true,
        detail:
          'Even single photons or electrons sent one-by-one through a double slit build up an interference pattern governed by wavefunction probability amplitude squared (|ψ|²).',
      },
    ],
    workedExample: {
      scenario: 'Light of frequency 1.0 × 10¹⁵ Hz strikes a metal with work function Φ = 2.14 eV. Find stopping voltage Vs.',
      analysis:
        'Photon energy E = (6.63 × 10⁻³⁴ × 10¹⁵) / (1.60 × 10⁻¹⁹) = 4.14 eV. Ek,max = 4.14 − 2.14 = 2.00 eV -> stopping potential Vs = 2.00 V.',
    },
    markschemeChecklist: [
      'Remember on Ek,max vs. f graphs: gradient ALWAYS equals Planck’s constant h, x-intercept = f₀, y-intercept = −Φ.',
      'Clarify that doubling intensity above f₀ doubles photocurrent WITHOUT changing Ek,max.',
    ],
    quickCheck: {
      question: 'Dim violet light ejects electrons from sodium metal immediately, while intense bright red light ejects zero electrons. Why?',
      options: [
        'Each individual violet photon exceeds the work function (hf > Φ), whereas red photons fall below threshold frequency regardless of intensity.',
        'Red light moves slower than violet light in vacuum.',
        'Sodium reflects 100% of red photons.',
      ],
      correctIndex: 0,
      explanation: 'Photoemission is a one-photon-to-one-electron interaction governed by photon frequency f, not total beam intensity.',
    },
  },
  {
    topicId: 'phys-5',
    subIndex: 2,
    title: 'E.3 Radioactive decay',
    summary:
      'Strong nuclear attraction vs. electrostatic repulsion sets nuclear stability, driving random alpha, beta, and gamma decay quantified by half-life and binding energy.',
    concepts: [
      {
        heading: 'E.3.1 Mass defect, E = mc² & binding energy per nucleon',
        detail:
          'Bound nuclei weigh slightly less than their separate nucleons (mass defect Δm); binding energy BE = Δmc² is the energy needed to separate a nucleus completely. Iron-56 / Nickel-62 sit at the peak of the BE/A stability curve.',
      },
      {
        heading: 'E.3.2 Alpha, beta-minus, beta-plus & gamma decay',
        detail:
          'Alpha emits ⁴₂He (short range, highly ionizing); β⁻ converts a neutron into proton + e⁻ + antineutrino; β⁺ emits positron + neutrino; gamma releases high-energy nuclear photons without changing A or Z.',
      },
      {
        heading: 'E.3.3 Random exponential decay & half-life',
        detail:
          'Radioactive decay is spontaneous and random—unaffected by heat or chemistry. Half-life T½ is the constant time for half the undecayed nuclei (and activity A) to decay.',
      },
      {
        heading: 'E.3.4 Decay constant λ, exponential law & neutrino energy spectrum (HL)',
        hlOnly: true,
        detail:
          'N = N₀e^(−λt) and A = λN = A₀e^(−λt), linked to half-life via λ = ln 2 / T½. Continuous beta kinetic energy spectra proved the existence of the neutral, near-massless neutrino sharing decay energy.',
      },
    ],
    workedExample: {
      scenario: 'A sample has initial activity 800 Bq and half-life 6.0 hours. Find its activity after 18.0 hours.',
      analysis: '18.0 h / 6.0 h = 3 half-lives -> A = 800 × (½)³ = 100 Bq.',
    },
    markschemeChecklist: [
      'Always conserve BOTH mass number A and atomic charge Z (and include ν̄e in β⁻ or νe in β⁺) in nuclear equations.',
      'Remember 1 unified atomic mass unit u ≈ 931.5 MeV c⁻² for fast binding energy calculations.',
    ],
    quickCheck: {
      question: 'Why did the continuous range of electron energies in beta-minus decay originally puzzle physicists?',
      options: [
        'It appeared to violate energy conservation until Pauli proposed a third invisible particle (the antineutrino) carrying away the missing energy.',
        'Beta particles carry no electric charge.',
        'Gamma rays never accompany beta decay.',
      ],
      correctIndex: 0,
      explanation: 'Sharing fixed decay energy between an electron and an antineutrino produces a smooth continuous beta energy spectrum.',
    },
  },
  {
    topicId: 'phys-5',
    subIndex: 3,
    title: 'E.4 Fission',
    summary:
      'Splitting heavy Uranium-235 nuclei releases binding energy via controlled neutron chain reactions moderated and cooled inside nuclear reactors.',
    concepts: [
      {
        heading: 'E.4.1 Induced nuclear fission & binding energy release',
        detail:
          'Heavy nuclei (like U-235) absorbing a slow thermal neutron split into two lighter daughter nuclei higher on the BE/A curve plus 2–3 fast neutrons, releasing ~200 MeV per fission.',
      },
      {
        heading: 'E.4.2 Self-sustaining chain reactions & critical mass',
        detail:
          'A steady chain reaction occurs when, on average, exactly one released neutron triggers another fission; below critical mass too many neutrons escape through the surface.',
      },
      {
        heading: 'E.4.3 Reactor components: moderator, control rods & heat exchanger',
        detail:
          'Moderators (water, graphite) slow fast neutrons via elastic collisions so U-235 captures them; boron/cadmium control rods absorb excess neutrons to regulate power; coolant transfers heat to steam turbines.',
      },
      {
        heading: 'E.4.4 Nuclear safety, radioactive waste & energy density',
        detail:
          'Fission delivers carbon-free baseload power with ~10⁶× higher energy density than coal, balanced against long-lived high-level radioactive waste disposal, thermal pollution, and proliferation risks.',
      },
    ],
    workedExample: {
      scenario: 'Explain why raising boron control rods slightly OUT of a reactor core increases electrical power output.',
      analysis:
        'Boron absorbs neutrons; withdrawing control rods leaves more thermal neutrons available to trigger U-235 fissions, increasing fission rate and heat output.',
    },
    markschemeChecklist: [
      'Distinguish MODERATOR (slows neutrons down) from CONTROL RODS (absorbs neutrons completely)—never confuse their roles!',
      'Calculate fission energy released as (Total BE of products) − (Total BE of reactants).',
    ],
    quickCheck: {
      question: 'What is the exact job of the moderator (water or graphite) inside a thermal nuclear fission reactor?',
      options: [
        'To slow fast fission neutrons down to thermal speeds so U-235 can capture them efficiently',
        'To permanently absorb every neutron to shut the reactor off',
        'To fuse hydrogen nuclei into helium',
      ],
      correctIndex: 0,
      explanation: 'Slowing neutrons via elastic collisions with light moderator nuclei dramatically boosts U-235 fission cross-section.',
    },
  },
  {
    topicId: 'phys-5',
    subIndex: 4,
    title: 'E.5 Fusion and stars',
    summary:
      'High-temperature nuclear fusion powers stars in hydrostatic equilibrium, tracing evolutionary tracks across the Hertzsprung–Russell diagram from main sequence to white dwarfs or supernovae.',
    concepts: [
      {
        heading: 'E.5.1 Nuclear fusion & Coulomb repulsion barrier',
        detail:
          'Fusing light hydrogen nuclei into helium jumps sharply up the BE/A curve, releasing enormous energy per kg. Extremely high core temperatures (~10⁷ K) and densities are required to overcome electrostatic proton-proton repulsion.',
      },
      {
        heading: 'E.5.2 Stellar equilibrium, luminosity & apparent brightness',
        detail:
          'Main-sequence stars balance inward gravitational collapse against outward radiation and gas pressure. Apparent brightness obeys b = L / (4πd²), while luminosity obeys L = σAT⁴.',
      },
      {
        heading: 'E.5.3 Stellar parallax & Hertzsprung–Russell (H–R) diagram',
        detail:
          'Stellar parallax measures nearby star distances d(pc) = 1 / p(arcsec). The H–R diagram plots Luminosity vs. reverse Surface Temperature, cleanly separating Main Sequence, Red Giants, Supergiants, and White Dwarfs.',
      },
      {
        heading: 'E.5.4 Stellar evolution: Chandrasekhar & Oppenheimer–Volkoff limits',
        detail:
          'Sun-like stars expand into red giants and leave electron-degenerate white dwarfs (if remnant mass < Chandrasekhar limit 1.4 M☉). Massive stars fuse up to iron, explode as supernovae, and leave neutron stars (below ~2–3 M☉) or black holes.',
      },
    ],
    workedExample: {
      scenario: 'Star X has the same surface temperature as the Sun but 100× its luminosity. Compare Star X’s radius to the Sun’s.',
      analysis: 'From L = 4πR²σT⁴, equal T means L ∝ R². So R_X / R_Sun = √100 = 10 times larger radius.',
    },
    markschemeChecklist: [
      'Notice the H–R diagram horizontal temperature axis runs BACKWARDS (hot blue on LEFT, cool red on RIGHT)!',
      'State the Chandrasekhar limit (1.4 M☉) as the upper mass ceiling for stable white dwarfs.',
    ],
    quickCheck: {
      question: 'Where on a standard Hertzsprung–Russell (H–R) diagram are hot, dim, very small white dwarf stars located?',
      options: ['Bottom-left corner', 'Top-right corner', 'Top-left corner'],
      correctIndex: 0,
      explanation: 'High temperature places them on the LEFT, and tiny surface area gives low luminosity at the BOTTOM.',
    },
  },
];

export const LESSONS_PHYSICS = buildSubtopicLessonMap(PHYSICS_SPECS);

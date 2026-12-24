export interface FlashcardItem {
  id: string;
  subject: string;
  group: number;
  level: 'Core' | 'SL/HL' | 'HL';
  category: 'Definition' | 'Formula' | 'Key Concept' | 'Exam Framework' | 'Case Study';
  prompt: string;
  answer: string;
  markschemeTip: string;
}

export interface CommandTermItem {
  term: string;
  ao: 'AO1' | 'AO2' | 'AO3' | 'AO4';
  aoLabel: string;
  definition: string;
  strategy: string;
}

export interface PracticeQuestion {
  id: string;
  subject: string;
  paper: string;
  level: 'SL/HL' | 'HL';
  question: string;
  options: string[];
  correctIndex: number;
  markschemeExplanation: string;
}

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    subject: 'Economics',
    group: 3,
    level: 'SL/HL',
    category: 'Definition',
    prompt: 'Negative Externality of Production',
    answer:
      'A market failure where producing a good imposes external costs (such as pollution) on third parties not involved in the transaction. Marginal Social Cost (MSC) exceeds Marginal Private Cost (MPC), causing overproduction (Q_m > Q_opt) and a deadweight welfare loss.',
    markschemeTip: 'Always specify that allocative efficiency requires MSB = MSC, and point the welfare loss triangle toward Q_opt.',
  },
  {
    id: 'fc-2',
    subject: 'Economics',
    group: 3,
    level: 'HL',
    category: 'Formula',
    prompt: 'Keynesian Spending Multiplier (k)',
    answer:
      'k = 1 / (1 − MPC) = 1 / (MPS + MPT + MPM). Measures how many times an initial autonomous injection (e.g., government spending or investment) multiplies equilibrium real GDP. Example: if MPC = 0.75, k = 4, so a $20M injection raises real GDP by $80M.',
    markschemeTip: 'State the assumption of spare capacity (horizontal/upward Keynesian AS); at full employment the impact is primarily inflationary.',
  },
  {
    id: 'fc-3',
    subject: 'Biology',
    group: 4,
    level: 'SL/HL',
    category: 'Definition',
    prompt: 'The Bohr Shift',
    answer:
      'The rightward shift of the oxygen dissociation curve of hemoglobin caused by increased CO₂ and lower blood pH in actively respiring tissues. Higher H⁺ concentration changes hemoglobin conformation, lowering its affinity for O₂ so more oxygen unloads to muscles.',
    markschemeTip: 'Mention both "lower pH / higher CO₂" and "decreased affinity of hemoglobin for oxygen" for full marks.',
  },
  {
    id: 'fc-4',
    subject: 'Biology',
    group: 4,
    level: 'HL',
    category: 'Key Concept',
    prompt: 'Competitive vs. Non-Competitive Enzyme Inhibition',
    answer:
      'Competitive inhibitors bind the active site: V_max stays unchanged (overcome at high substrate concentration [S]), while apparent K_m increases. Non-competitive inhibitors bind an allosteric site, distorting the active site: V_max decreases while K_m remains unchanged.',
    markschemeTip: 'Be ready to sketch both curves on a Reaction Rate vs. Substrate Concentration graph.',
  },
  {
    id: 'fc-5',
    subject: 'Chemistry',
    group: 4,
    level: 'SL/HL',
    category: 'Key Concept',
    prompt: 'VSEPR Bond Angle Compression (H₂O 104.5° vs. CH₄ 109.5°)',
    answer:
      'Both H₂O and CH₄ have 4 electron domains (tetrahedral electron-domain geometry), but oxygen has 2 lone pairs and 2 bonding pairs. Lone pair–lone pair repulsion > lone pair–bonding pair > bonding–bonding repulsion, compressing the H–O–H bond angle to 104.5°.',
    markschemeTip: 'Never say "2 bonds"; explicitly state "4 electron domains" and compare repulsion strength.',
  },
  {
    id: 'fc-6',
    subject: 'Chemistry',
    group: 4,
    level: 'HL',
    category: 'Formula',
    prompt: 'Gibbs Free Energy Equation (ΔG° = ΔH° − TΔS°)',
    answer:
      'Determines thermodynamic spontaneity at constant temperature and pressure: a reaction is spontaneous when ΔG° < 0. When ΔH° < 0 (exothermic) and ΔS° > 0 (entropy increases), ΔG° is negative at all Kelvin temperatures T.',
    markschemeTip: 'Convert ΔS° from J K⁻¹ mol⁻¹ to kJ K⁻¹ mol⁻¹ (divide by 1000) and always use Kelvin for T.',
  },
  {
    id: 'fc-7',
    subject: 'Physics',
    group: 4,
    level: 'SL/HL',
    category: 'Definition',
    prompt: 'Simple Harmonic Motion (SHM)',
    answer:
      'Oscillatory motion in which (1) acceleration is directly proportional to displacement from the equilibrium position (a ∝ −x) and (2) acceleration is always directed toward the equilibrium position (opposite in direction to displacement). Defining equation: a = −ω²x.',
    markschemeTip: 'Writing only "a = −ω²x" without defining the variables or mentioning equilibrium loses a mark.',
  },
  {
    id: 'fc-8',
    subject: 'Physics',
    group: 4,
    level: 'HL',
    category: 'Key Concept',
    prompt: 'Photoelectric Effect (E_k,max = hf − Φ)',
    answer:
      'Emission of electrons from a metal surface only when incident light exceeds a threshold frequency f₀, regardless of intensity. Each photon transfers discrete energy E = hf; maximum kinetic energy (hf − Φ) depends solely on frequency, while intensity controls photon rate (current).',
    markschemeTip: 'Link intensity strictly to the rate of photon arrival (current) and frequency strictly to energy per photon.',
  },
  {
    id: 'fc-9',
    subject: 'Math AA',
    group: 5,
    level: 'SL/HL',
    category: 'Definition',
    prompt: 'Inverse Function f⁻¹(x)',
    answer:
      'A function that reverses the mapping of f(x), satisfying f(f⁻¹(x)) = f⁻¹(f(x)) = x. Geometrically, f⁻¹(x) is the reflection of f(x) in the line y = x; the domain of f becomes the range of f⁻¹, and f must be one-to-one (horizontal line test) on its domain.',
    markschemeTip: 'When solving f(x) = f⁻¹(x), check y = x intersections first, though decreasing functions can also intersect off y = x.',
  },
  {
    id: 'fc-10',
    subject: 'Math AA',
    group: 5,
    level: 'HL',
    category: 'Formula',
    prompt: "De Moivre's Theorem & nth Roots of Complex Numbers",
    answer:
      '[r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ). For the n distinct nth roots of z = r·e^(iθ), add 2πk to the argument before dividing by n: w_k = r^(1/n)·e^(i(θ + 2πk)/n) for k = 0, 1, …, n − 1.',
    markschemeTip: 'Remember that the n roots form the vertices of a regular n-gon centered at the origin on the Argand diagram.',
  },
  {
    id: 'fc-11',
    subject: 'English A L&L',
    group: 1,
    level: 'SL/HL',
    category: 'Exam Framework',
    prompt: 'Individual Oral — Global Issue Criteria',
    answer:
      'A valid IB Global Issue must satisfy three criteria: (1) significance on a wide/large scale, (2) transnational scope (crossing national borders), and (3) tangible impact felt in everyday local contexts.',
    markschemeTip: 'Phrase your Global Issue as a focused conceptual claim rather than a single word (e.g., "The erosion of cultural identity through forced linguistic assimilation").',
  },
  {
    id: 'fc-12',
    subject: 'History',
    group: 3,
    level: 'SL/HL',
    category: 'Exam Framework',
    prompt: 'OPCVL Source Evaluation (Origin, Purpose, Content)',
    answer:
      'Analytical framework for Paper 1 Question 2: assess specific Values and Limitations tied explicitly to a source\'s Origin (who/when/where), Purpose (why it was produced and for whom), and Content (what it includes or omits). Being a secondary source is never automatically a limitation.',
    markschemeTip: 'Tie every Value and Limitation explicitly to Origin, Purpose, or Content with specific historical reasoning.',
  },
  {
    id: 'fc-13',
    subject: 'Psychology',
    group: 3,
    level: 'SL/HL',
    category: 'Case Study',
    prompt: 'Loftus & Palmer (1974) — Reconstructive Memory',
    answer:
      'Laboratory experiment showing leading questions distort eyewitness memory. Participants hearing the verb "smashed" estimated higher crash speeds (40.5 mph vs. 31.8 mph for "contacted") and were far more likely a week later to falsely recall broken glass, supporting schema-based reconstruction.',
    markschemeTip: 'Evaluate ecological validity (video clips in a lab lack real emotional stress) alongside high control over extraneous variables.',
  },
  {
    id: 'fc-14',
    subject: 'TOK Core',
    group: 0,
    level: 'Core',
    category: 'Definition',
    prompt: 'TOK Knowledge Question (KQ)',
    answer:
      'An open-ended, second-order question about how knowledge itself is produced, justified, or evaluated—rather than a first-order subject fact. Framed using TOK concepts such as certainty, evidence, perspective, bias, or power.',
    markschemeTip: 'Avoid closed yes/no phrasing; use stems like "To what extent…" or "How does… shape the reliability of…".',
  },
  {
    id: 'fc-15',
    subject: 'French B',
    group: 2,
    level: 'SL/HL',
    category: 'Exam Framework',
    prompt: 'French B Paper 1 — Register & Complex Syntax',
    answer:
      'Top marks combine the optimal text type (courriel formel, tribune, discours, billet de blogue), strict tu vs. vous consistency, authentic salutations, and idiomatic structures such as le subjonctif présent (bien que, il faut que) and si + imparfait → conditionnel.',
    markschemeTip: 'Keep cleanly inside 250–400 words (SL) or 450–600 words (HL) and never mix tu and vous.',
  },
  {
    id: 'fc-15b',
    subject: 'Mandarin B',
    group: 2,
    level: 'SL/HL',
    category: 'Exam Framework',
    prompt: 'Mandarin B Paper 1 — Text-Type Conventions & 书面语',
    answer:
      'Authentic Chinese layout (标题、称呼、正文、祝福语、署名与日期), consistent 您 vs. 你 register, paired conjunctions (不但……而且……, 尽管……但是……), and accurate 把/被 structures within 300–480 characters (SL) or 540–720 characters (HL).',
    markschemeTip: 'Use idioms (成语) sparingly where they fit naturally rather than forcing memorized phrases.',
  },
  {
    id: 'fc-15c',
    subject: 'Spanish B',
    group: 2,
    level: 'SL/HL',
    category: 'Exam Framework',
    prompt: 'Spanish B Paper 1 — Text Types & Subjuntivo',
    answer:
      'Selecting the optimal text type (carta formal, artículo de opinión, discurso, entrada de blog), consistent tú vs. usted register, accurate pretérito vs. imperfecto contrast, and natural subjuntivo triggers (es imprescindible que, aunque, para que).',
    markschemeTip: 'Check por vs. para, ser vs. estar, and write cleanly within 250–400 words (SL) or 450–600 words (HL).',
  },
  {
    id: 'fc-16',
    subject: 'Visual Arts',
    group: 6,
    level: 'SL/HL',
    category: 'Exam Framework',
    prompt: 'IB Visual Arts Process Portfolio',
    answer:
      'Assessed body of developmental work documenting iterative artistic inquiry: material experimentation, compositional trials, critical reflection, artist connections, and conceptual pivots across multiple art-making forms—not just finished pieces.',
    markschemeTip: 'Annotate directly next to sketches explaining why you changed medium, scale, or lighting.',
  },
  {
    id: 'fc-17',
    subject: 'Business Mgmt',
    group: 3,
    level: 'SL/HL',
    category: 'Key Concept',
    prompt: 'Profit vs. Cash Flow (Profitability vs. Liquidity)',
    answer:
      'Profit (Profit & Loss account) equals Total Revenue minus Total Costs when sales are invoiced. Cash Flow tracks actual cash entering and leaving the bank. A profitable firm can still become insolvent if slow receivables, heavy stock purchases, or loan repayments empty its cash balance.',
    markschemeTip: 'Always distinguish profitability (P&L margins) from liquidity (Cash Flow & Current/Acid-Test ratios).',
  },
  {
    id: 'fc-18',
    subject: 'Business Mgmt',
    group: 3,
    level: 'SL/HL',
    category: 'Formula',
    prompt: 'Unit Contribution & Margin of Safety',
    answer:
      'Unit Contribution = Selling Price − Variable Cost per Unit (contribution of each unit toward fixed costs). Break-Even Quantity = Fixed Costs ÷ Unit Contribution. Margin of Safety = Current Output − Break-Even Output (the sales cushion before losses occur).',
    markschemeTip: 'Round break-even quantity UP to the next whole unit and discuss at least one limitation of linear TR/TC assumptions.',
  },
];

export const COMMAND_TERMS: CommandTermItem[] = [
  {
    term: 'Define',
    ao: 'AO1',
    aoLabel: 'Knowledge & Understanding',
    definition: 'Give the precise meaning of a word, phrase, concept, or physical quantity.',
    strategy: 'Keep it concise and exact (1–2 sentences); include formula definitions only if every symbol is defined.',
  },
  {
    term: 'State',
    ao: 'AO1',
    aoLabel: 'Knowledge & Understanding',
    definition: 'Give a specific name, value, or other brief answer without explanation or calculation.',
    strategy: 'Do not waste exam time explaining; one sharp, accurate phrase or value with units earns the full mark.',
  },
  {
    term: 'Outline',
    ao: 'AO1',
    aoLabel: 'Knowledge & Understanding',
    definition: 'Give a brief account or summary.',
    strategy: 'Identify the main mechanism or sequence in 2–3 crisp points without deep evaluation.',
  },
  {
    term: 'Describe',
    ao: 'AO2',
    aoLabel: 'Application & Analysis',
    definition: 'Give a detailed account or picture of a situation, event, pattern, or process.',
    strategy: 'For graphs, cite the overall trend, quantitative coordinates with units, and any turning points or plateaus.',
  },
  {
    term: 'Distinguish',
    ao: 'AO2',
    aoLabel: 'Application & Analysis',
    definition: 'Make clear the differences between two or more concepts or items.',
    strategy: 'Always use explicit contrast connectives ("whereas", "in contrast") rather than defining A and B in isolation.',
  },
  {
    term: 'Explain',
    ao: 'AO2',
    aoLabel: 'Application & Analysis',
    definition: 'Give a detailed account including reasons or causes.',
    strategy: 'Build an unbroken cause-and-effect chain ("because X occurs, Y increases, which causes Z").',
  },
  {
    term: 'Calculate',
    ao: 'AO2',
    aoLabel: 'Application & Analysis',
    definition: 'Obtain a numerical answer showing the relevant stages in the working.',
    strategy: 'Write the un-substituted formula, substituted values, intermediate precision, and final answer to 3 s.f. with units.',
  },
  {
    term: 'Analyse',
    ao: 'AO3',
    aoLabel: 'Synthesis & Evaluation',
    definition: 'Break down in order to bring out the essential elements or structure.',
    strategy: 'Deconstruct underlying relationships, patterns, and implications — never settle for surface summary.',
  },
  {
    term: 'Compare and contrast',
    ao: 'AO3',
    aoLabel: 'Synthesis & Evaluation',
    definition: 'Give an account of similarities and differences between two (or more) items, referring to both throughout.',
    strategy: 'Use integrated thematic paragraphs that address both items on the same criterion; include BOTH similarities and differences.',
  },
  {
    term: 'Discuss',
    ao: 'AO3',
    aoLabel: 'Synthesis & Evaluation',
    definition: 'Offer a considered and balanced review that includes a range of arguments, factors, or hypotheses.',
    strategy: 'Present competing perspectives supported by evidence, then synthesize a clear, justified concluding judgment.',
  },
  {
    term: 'Evaluate',
    ao: 'AO3',
    aoLabel: 'Synthesis & Evaluation',
    definition: 'Make an appraisal by weighing up the strengths and limitations.',
    strategy: 'Move beyond listing pros and cons: weigh which factors matter most in the short run vs. long run or across stakeholders.',
  },
  {
    term: 'To what extent',
    ao: 'AO3',
    aoLabel: 'Synthesis & Evaluation',
    definition: 'Consider the merits or otherwise of an argument or concept, supported with appropriate evidence.',
    strategy: 'Establish a nuanced thesis early ("To a significant extent, although constrained by...") and substantiate both sides before judging.',
  },
  {
    term: 'Justify',
    ao: 'AO3',
    aoLabel: 'Synthesis & Evaluation',
    definition: 'Give valid reasons or evidence to support an answer or conclusion.',
    strategy: 'Cite quantitative data, syllabus principles, or real-world cases directly linked to your chosen claim.',
  },
  {
    term: 'Sketch',
    ao: 'AO4',
    aoLabel: 'Use of Skills',
    definition: 'Represent by means of a diagram or graph (labeled as appropriate), showing general shape and key features.',
    strategy: 'Always label axes with units, mark intercepts, asymptotes, and equilibrium coordinates cleanly.',
  },
  {
    term: 'Deduce',
    ao: 'AO4',
    aoLabel: 'Use of Skills',
    definition: 'Reach a conclusion from the information given.',
    strategy: 'Ground your answer strictly in the provided stimulus or preceding calculation rather than external speculation.',
  },
  {
    term: 'Show that',
    ao: 'AO4',
    aoLabel: 'Use of Skills',
    definition: 'Obtain the required result (possibly using information given) without the formality of proof.',
    strategy: 'Never plug the given final answer back into the start; show every step leading to at least one extra significant figure.',
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'pq-1',
    subject: 'Economics',
    paper: 'Paper 1 / 2 Core',
    level: 'SL/HL',
    question:
      'A government imposes a specific indirect tax on sugary beverages, whose price elasticity of demand (PED) is −0.35 and price elasticity of supply (PES) is +1.40. Which statement is correct?',
    options: [
      'Producers bear the majority of the tax incidence because supply is more elastic than demand.',
      'Consumers bear the majority of the tax incidence because demand is relatively price inelastic.',
      'Tax revenue will fall compared to taxing a product with PED = −2.10.',
      'The supply curve shifts downward vertically by the amount of the specific tax.',
    ],
    correctIndex: 1,
    markschemeExplanation:
      'Because |PED| (0.35) < PES (1.40), consumers are less responsive to price hikes than producers, so consumers absorb the larger share of the tax burden. A specific tax shifts supply vertically UPWARD, and inelastic demand generates higher, not lower, tax revenue.',
  },
  {
    id: 'pq-2',
    subject: 'Biology',
    paper: 'Paper 1A',
    level: 'SL/HL',
    question:
      'During the light-dependent reactions of photosynthesis in the chloroplast, where do protons (H+) accumulate to establish the electrochemical gradient for chemiosmosis?',
    options: [
      'In the stroma, pumped from the thylakoid lumen',
      'In the intermembrane space of the chloroplast envelope',
      'In the thylakoid lumen, pumped via the electron transport chain and released by photolysis',
      'In the cytoplasm surrounding the outer chloroplast membrane',
    ],
    correctIndex: 2,
    markschemeExplanation:
      'Protons accumulate inside the small volume of the thylakoid lumen (creating low pH) via both photolysis of water and proton pumping by the electron transport chain, then diffuse down their gradient back into the stroma through ATP synthase.',
  },
  {
    id: 'pq-3',
    subject: 'Chemistry',
    paper: 'Paper 1A',
    level: 'SL/HL',
    question:
      'Which species has the smallest bond angle according to VSEPR theory?',
    options: ['BF3', 'CH4', 'NH3', 'H2O'],
    correctIndex: 3,
    markschemeExplanation:
      'BF3 is trigonal planar (120°). CH4 (109.5°), NH3 (107°), and H2O (104.5°) all have 4 electron domains, but H2O has two lone pairs exerting maximum repulsion on the two bonding pairs.',
  },
  {
    id: 'pq-4',
    subject: 'Chemistry',
    paper: 'Paper 1A',
    level: 'HL',
    question:
      'For the reaction N2(g) + 3H2(g) ⇌ 2NH3(g), ΔH° = −92 kJ mol⁻¹. Which change increases the numerical value of the equilibrium constant Kc?',
    options: [
      'Increasing total pressure at constant temperature',
      'Adding an iron catalyst',
      'Decreasing the temperature',
      'Increasing the initial concentration of N2(g)',
    ],
    correctIndex: 2,
    markschemeExplanation:
      'The equilibrium constant Kc depends ONLY on temperature. Because the forward reaction is exothermic (ΔH° < 0), lowering temperature shifts equilibrium toward products (NH3) and strictly increases Kc.',
  },
  {
    id: 'pq-5',
    subject: 'Physics',
    paper: 'Paper 1A',
    level: 'SL/HL',
    question:
      'A projectile is launched horizontally from a cliff of height h with initial speed v. Neglecting air resistance, if the launch speed is doubled to 2v from the same height h, what happens to the time of flight and horizontal range?',
    options: [
      'Time doubles; range quadruples.',
      'Time remains unchanged; range doubles.',
      'Time halves; range remains unchanged.',
      'Time remains unchanged; range quadruples.',
    ],
    correctIndex: 1,
    markschemeExplanation:
      'Vertical motion is independent of horizontal velocity: h = ½gt² depends only on height h and g, so time t is unchanged. Horizontal range R = v·t therefore doubles when v doubles.',
  },
  {
    id: 'pq-6',
    subject: 'Physics',
    paper: 'Paper 1A',
    level: 'HL',
    question:
      'Monochromatic light strikes a metallic surface and ejects photoelectrons with maximum kinetic energy E_k. If the intensity of the light is doubled while frequency remains constant, what happens?',
    options: [
      'Both E_k and the rate of photoelectron emission double.',
      'E_k remains unchanged, while the rate of photoelectron emission doubles.',
      'E_k doubles, while the rate of photoelectron emission remains unchanged.',
      'The threshold frequency halves.',
    ],
    correctIndex: 1,
    markschemeExplanation:
      'In the photon model (E_k = hf − Φ), maximum kinetic energy depends strictly on photon frequency f and work function Φ. Doubling intensity doubles the number of incident photons per second, doubling the photoelectric current.',
  },
  {
    id: 'pq-7',
    subject: 'Math AA',
    paper: 'Paper 1 (No GDC)',
    level: 'SL/HL',
    question:
      'Given f(x) = ln(2x² + 1), what is the derivative f\'(x)?',
    options: [
      '1 / (2x² + 1)',
      '4x / (2x² + 1)',
      '2x / (2x² + 1)',
      '4x · ln(2x² + 1)',
    ],
    correctIndex: 1,
    markschemeExplanation:
      'By the chain rule, d/dx[ln(u)] = u\' / u. Here u = 2x² + 1 and u\' = 4x, yielding f\'(x) = 4x / (2x² + 1).',
  },
  {
    id: 'pq-8',
    subject: 'Math AA',
    paper: 'Paper 1 (No GDC)',
    level: 'HL',
    question:
      'What is the modulus and principal argument of the complex number z = −1 + √3 i?',
    options: [
      '|z| = 2, arg(z) = π/3',
      '|z| = 2, arg(z) = 2π/3',
      '|z| = 4, arg(z) = 2π/3',
      '|z| = 2, arg(z) = −π/3',
    ],
    correctIndex: 1,
    markschemeExplanation:
      '|z| = √((-1)² + (√3)²) = √4 = 2. Because the real part is negative and the imaginary part is positive, z lies in Quadrant II: arg(z) = π − arctan(√3) = π − π/3 = 2π/3.',
  },
  {
    id: 'pq-9',
    subject: 'Psychology',
    paper: 'Paper 1 Core',
    level: 'SL/HL',
    question:
      'Which methodological strength best characterizes Maguire et al.\'s (2000) study of London taxi drivers\' hippocampi?',
    options: [
      'Random assignment established definitive cause-and-effect between driving and gray matter growth.',
      'Objective MRI neuroimaging scans eliminated self-report social desirability bias.',
      'A longitudinal design tracked the same drivers before and after passing "The Knowledge".',
      'Findings automatically generalize to female drivers across all age groups.',
    ],
    correctIndex: 1,
    markschemeExplanation:
      'Maguire et al. (2000) was a quasi-experimental / correlational study (not randomized or longitudinal) using male right-handed taxi drivers; its key strength was objective quantitative MRI measurement comparing drivers against matched controls.',
  },
  {
    id: 'pq-10',
    subject: 'History',
    paper: 'Paper 1 OPCVL',
    level: 'SL/HL',
    question:
      'When evaluating a 1938 speech by a head of state addressing a domestic rally in Paper 1 Question 2, which statement earns credit for a Limitation?',
    options: [
      'It is a primary source, so it is biased and unreliable.',
      'Because its purpose is to rally domestic public support, the speaker likely exaggerates national unity and omits private diplomatic concessions.',
      'It does not mention events that happened in 1945.',
      'It is too short to cover the entire decade.',
    ],
    correctIndex: 1,
    markschemeExplanation:
      'IB History examiners reject generic complaints ("it is biased" or "it doesn\'t cover later years"). Linking the specific Purpose (domestic propaganda at a rally) to concrete omissions earns full marks.',
  },
  {
    id: 'pq-11',
    subject: 'English A L&L',
    paper: 'Paper 1 Analysis',
    level: 'SL/HL',
    question:
      'In a Paper 1 Guided Textual Analysis of an editorial cartoon, which thesis approach aligns best with Criterion A & B?',
    options: [
      'Summarizing what is drawn in the foreground and background in chronological order.',
      'Arguing how caricature, spatial scale, and ironic captioning combine to critique institutional complacency for an informed newspaper readership.',
      'Listing ten rhetorical terms without connecting them to the cartoonist\'s target audience.',
      'Comparing the cartoon to a novel studied in class.',
    ],
    correctIndex: 1,
    markschemeExplanation:
      'Paper 1 rewards conceptual theses that connect concrete visual/linguistic authorial choices directly to meaning, purpose, and target audience effect.',
  },
  {
    id: 'pq-12',
    subject: 'TOK Core',
    paper: 'Diploma Eligibility',
    level: 'SL/HL',
    question:
      'A student earns 34 points across their six subjects, a grade A in the Extended Essay, and a grade E in Theory of Knowledge. What is their Diploma outcome?',
    options: [
      'Awarded the Diploma with 35 points (1 bonus point).',
      'Awarded the Diploma with 34 points (0 bonus points).',
      'Failing condition — the IB Diploma is not awarded regardless of total subject points.',
      'Awarded the Diploma only if HL subjects sum to 15 or more.',
    ],
    correctIndex: 2,
    markschemeExplanation:
      'Under official IB Diploma regulations, an elementary grade E in EITHER Theory of Knowledge OR the Extended Essay is an automatic failing condition regardless of total subject points.',
  },
  {
    id: 'pq-13',
    subject: 'Business Mgmt',
    paper: 'Paper 2 Quantitative',
    level: 'SL/HL',
    question:
      'A social enterprise sells solar lanterns for $45 each with variable costs of $20 per lantern and monthly fixed costs of $15,000. If it currently sells 800 lanterns per month, what is its Margin of Safety?',
    options: ['200 lanterns', '600 lanterns', '333 lanterns', '450 lanterns'],
    correctIndex: 0,
    markschemeExplanation:
      'Unit contribution = $45 − $20 = $25. Break-even quantity = $15,000 / $25 = 600 lanterns. Margin of Safety = Current Output (800) − BEQ (600) = 200 lanterns.',
  },
  {
    id: 'pq-14',
    subject: 'Business Mgmt',
    paper: 'Paper 1 Case Study',
    level: 'SL/HL',
    question:
      'According to Herzberg\'s Two-Factor Theory, which intervention directly introduces a *motivator* rather than merely improving a hygiene factor?',
    options: [
      'Upgrading office air-conditioning and ergonomic chairs.',
      'Matching competitor base salary rates across all junior roles.',
      'Empowering technicians with job enrichment, project ownership, and public recognition for innovation.',
      'Rewriting the employee attendance handbook.',
    ],
    correctIndex: 2,
    markschemeExplanation:
      'Working conditions, base salary, and company policy are hygiene factors that prevent dissatisfaction. Job enrichment, responsibility, and recognition are intrinsic motivators.',
  },
];

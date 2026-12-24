import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

/**
 * Complete IBDP Economics (First Assessment 2022) Syllabus Lessons
 * 4 Units · 31 Official Sections (1.1–4.10) · 68 SL Subtopics · 92 HL Subtopics
 */
const ECONOMICS_SPECS: CompactSectionSpec[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 1: INTRODUCTION TO ECONOMICS (2 sections · 6 SL / 6 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'econ-1',
    subIndex: 0,
    title: '1.1 What is economics?',
    summary:
      'Scarcity forces every society to make choices carrying opportunity costs, illustrated by Production Possibility Curves and solved across market, planned, or mixed systems.',
    concepts: [
      {
        heading: '1.1.1 Scarcity, choice, opportunity cost & factors of production',
        detail:
          'Economics studies how finite factors of production (Land, Labor, Capital, Entrepreneurship) satisfy infinite human wants. Every choice sacrifices the next best foregone alternative—its opportunity cost.',
      },
      {
        heading: '1.1.2 Production Possibility Curves (PPC) & economic growth',
        detail:
          'Points on a bowed-out PPC show full employment and productive efficiency; points inside show unemployment; outward shifts reflect potential economic growth from improved resource quantity or quality.',
      },
      {
        heading: '1.1.3 Basic economic questions, circular flow & economic systems',
        detail:
          'Free markets allocate resources via the price mechanism, planned economies via state directives, and mixed economies combine both. The circular flow traces income, output, leakages (S, T, M), and injections (I, G, X).',
      },
    ],
    workedExample: {
      scenario: 'A country moves from a point inside its PPC toward the frontier. Distinguish this from an outward shift of the PPC.',
      analysis:
        'Moving from inside toward the curve represents actual growth using previously idle resources; shifting the entire curve outward represents potential growth in productive capacity.',
    },
    markschemeChecklist: [
      'Define opportunity cost strictly as the NEXT BEST alternative foregone (not all alternatives).',
      'Distinguish bowed-out PPC (increasing opportunity cost) from straight-line PPC (constant opportunity cost).',
      'Name the 9 IB Economics key concepts (scarcity, choice, efficiency, equity, economic well-being, sustainability, change, interdependence, intervention).',
    ],
    quickCheck: {
      question: 'Which event shifts a country’s Production Possibility Curve (PPC) outward?',
      options: [
        'Reducing cyclical unemployment during a recovery',
        'Breakthrough AI automation and nationwide workforce retraining',
        'Raising consumer sales taxes',
      ],
      correctIndex: 1,
      explanation: 'Improvements in technology and human capital expand maximum productive capacity, shifting the PPC outward.',
    },
  },
  {
    topicId: 'econ-1',
    subIndex: 1,
    title: '1.2 How do economists approach the world?',
    summary:
      'Economists build ceteris paribus models separating testable positive claims from value-laden normative judgments across evolving schools of economic thought.',
    concepts: [
      {
        heading: '1.2.1 Positive vs. normative statements & ceteris paribus',
        detail:
          'Positive statements are objective, testable claims about what IS ("a 10% tax reduces cigarette sales"); normative statements express value judgments about what OUGHT to be ("the government should ban cigarettes"). Ceteris paribus holds all other variables constant.',
      },
      {
        heading: '1.2.2 Economic methodology, logic & empirical modeling',
        detail:
          'Economists construct simplified models to isolate causal relationships, test hypotheses against real-world data, and refine theories when real behavior diverges from idealized assumptions.',
      },
      {
        heading: '1.2.3 Evolution of economic thought & circular economy',
        detail:
          'Economic thought evolved from Adam Smith’s invisible hand and 19th-century classical utility to Keynesian demand management, monetarism, behavioral economics, and 21st-century regenerative circular economy models.',
      },
    ],
    workedExample: {
      scenario: 'Classify: "Raising the minimum wage by 12% is unfair to small cafés."',
      analysis: 'Normative statement—the word "unfair" expresses a subjective value judgment that cannot be proven true or false solely by data.',
    },
    markschemeChecklist: [
      'State ceteris paribus ("all other things being equal") whenever describing cause-and-effect curve relationships.',
      'Explain why positive claims can still be factually wrong—the test is whether they are empirically falsifiable.',
    ],
    quickCheck: {
      question: 'Which statement is a positive economic statement?',
      options: [
        'Governments ought to spend more on public healthcare than defense.',
        'When fuel prices rose 20% last year, public transit ridership increased by 8%.',
        'Income inequality is morally unacceptable in a wealthy nation.',
      ],
      correctIndex: 1,
      explanation: 'A positive statement describes a measurable, empirically verifiable relationship without value judgments.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 2: MICROECONOMICS (12 sections · 22 SL / 36 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'econ-2',
    subIndex: 0,
    title: '2.1 Demand',
    summary:
      'Demand captures inverse price-quantity relationships driven by diminishing marginal utility, distinguishing price movements from shifts caused by non-price determinants.',
    concepts: [
      {
        heading: '2.1.1 Law of demand & individual vs. market demand',
        detail:
          'Ceteris paribus, as price falls, quantity demanded rises (downward-sloping curve). Market demand sums individual quantities demanded horizontally at every price level.',
      },
      {
        heading: '2.1.2 Non-price determinants & shifts vs. movements along demand',
        detail:
          'A price change causes a movement along the curve. Changes in income (normal vs. inferior goods), tastes, prices of substitutes/complements, population, or expectations shift the entire demand curve left or right.',
      },
      {
        heading: '2.1.3 Income effect, substitution effect & diminishing marginal utility (HL)',
        hlOnly: true,
        detail:
          'Three foundations explain downward-sloping demand: falling price raises real purchasing power (income effect), makes the good cheaper than rivals (substitution effect), and each extra unit yields less added satisfaction (diminishing marginal utility).',
      },
    ],
    workedExample: {
      scenario: 'Coffee bean prices double while tea prices stay unchanged. Show the effect on the market for tea.',
      analysis:
        'Coffee and tea are substitutes: higher coffee prices increase demand for tea, shifting the tea demand curve rightward (D1 → D2) and lifting tea’s equilibrium price and quantity.',
    },
    markschemeChecklist: [
      'NEVER say a price change "shifts the demand curve"—it causes a movement along the curve (change in quantity demanded).',
      'Distinguish normal goods (demand rises with income) from inferior goods (demand falls as income rises).',
    ],
    quickCheck: {
      question: 'Which event shifts the demand curve for electric bicycles to the RIGHT?',
      options: [
        'A 15% discount on electric bicycles themselves',
        'A sharp rise in gasoline prices making car commuting more expensive',
        'A drop in consumer incomes (assuming e-bikes are normal goods)',
      ],
      correctIndex: 1,
      explanation: 'Higher costs for a substitute transport mode increase demand for e-bikes at every price, shifting demand rightward.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 1,
    title: '2.2 Supply',
    summary:
      'Profit-motivated firms supply more at higher prices due to rising marginal costs, while input costs, technology, taxes, and subsidies shift the entire supply curve.',
    concepts: [
      {
        heading: '2.2.1 Law of supply & market supply',
        detail:
          'Ceteris paribus, higher prices incentivize higher quantity supplied because greater profit margins cover higher production costs. Market supply horizontally sums all firms’ output at each price.',
      },
      {
        heading: '2.2.2 Non-price determinants of supply',
        detail:
          'Costs of factors of production, technological advances, indirect taxes, subsidies, prices of related goods (joint/competitive supply), firm count, and weather shocks shift supply left or right.',
      },
      {
        heading: '2.2.3 Law of diminishing marginal returns & rising MC (HL)',
        hlOnly: true,
        detail:
          'In the short run, adding variable labor to fixed capital eventually lowers marginal product (diminishing returns), pushing marginal cost upward—explaining why firms require higher prices to supply additional units.',
      },
    ],
    workedExample: {
      scenario: 'A government introduces a $2 per-unit subsidy for solar panel manufacturers. Trace the supply impact.',
      analysis:
        'The subsidy lowers effective unit production cost, shifting the supply curve vertically downward/rightward by $2 so equilibrium price falls and quantity rises.',
    },
    markschemeChecklist: [
      'Keep movements along supply (caused by price) strictly separate from shifts (caused by non-price factors).',
      'Explain joint supply (e.g., beef and leather) vs. competitive supply (e.g., wheat vs. corn on the same farmland).',
    ],
    quickCheck: {
      question: 'Which factor shifts the supply curve for smartphones to the LEFT?',
      options: [
        'A surge in the price of semiconductor chips used inside phones',
        'A new robotic assembly line cutting unit labor costs',
        'A fall in the retail price of smartphones',
      ],
      correctIndex: 0,
      explanation: 'Higher input costs reduce profitability at every price, decreasing supply (leftward shift).',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 2,
    title: '2.3 Competitive market equilibrium',
    summary:
      'Price signals clear shortages and surpluses automatically, maximizing combined consumer and producer surplus where marginal social benefit equals marginal social cost.',
    concepts: [
      {
        heading: '2.3.1 Market equilibrium, shortages & surpluses',
        detail:
          'Equilibrium occurs where Qd = Qs with zero tendency to change. Above equilibrium, excess supply (surplus) forces sellers to cut prices; below equilibrium, excess demand (shortage) bids prices up until the market clears.',
      },
      {
        heading: '2.3.2 Price mechanism: signaling, incentive & rationing functions',
        detail:
          'Rising prices SIGNAL scarcity to buyers and producers, INCENTIVIZE firms to allocate more resources to profitable goods, and RATION limited output to buyers willing and able to pay.',
      },
      {
        heading: '2.3.3 Consumer surplus, producer surplus & allocative efficiency',
        detail:
          'Consumer surplus is the area below demand and above market price; producer surplus sits above supply and below price. At competitive equilibrium (MB = MC), total social surplus is maximized—achieving allocative efficiency.',
      },
    ],
    workedExample: {
      scenario: 'A sudden frost destroys 30% of Brazil’s coffee crop. Explain the adjustment via the price mechanism.',
      analysis:
        'Supply shifts left, creating a shortage at the old price P1. Rising price signals scarcity, incentivizes remaining growers to expand supply along S2, and rations coffee to buyers valuing it most until new equilibrium (P2, Q2) clears.',
    },
    markschemeChecklist: [
      'Always narrate the disequilibrium step (shortage or surplus at P1) when explaining transitions from P1,Q1 to P2,Q2.',
      'Calculate consumer/producer surplus triangles cleanly: ½ × base × height.',
    ],
    quickCheck: {
      question: 'When is allocative efficiency achieved in a competitive market with no externalities?',
      options: [
        'When marginal benefit equals marginal cost (MB = MC) and community surplus is maximized',
        'When producer surplus equals zero',
        'When excess supply creates permanent unsold inventory',
      ],
      correctIndex: 0,
      explanation: 'At MB = MC, society produces the exact quantity where the last unit’s value equals its opportunity cost.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 3,
    title: '2.4 Critique of maximizing behaviour (HL)',
    summary:
      'Behavioral economics challenges perfectly rational Homo economicus by demonstrating cognitive biases, bounded rationality, nudges, and alternative business goals.',
    concepts: [
      {
        heading: '2.4.1 Rational consumer assumptions vs. cognitive biases (HL)',
        hlOnly: true,
        detail:
          'Standard theory assumes perfect information and utility maximization. Behavioral economics proves humans rely on heuristics, suffer framing, anchoring, availability bias, loss aversion, and bounded self-control.',
      },
      {
        heading: '2.4.2 Choice architecture & nudge theory (HL)',
        hlOnly: true,
        detail:
          'Governments and firms shape decisions without bans via choice architecture—default opt-in pension enrollment, mandated choice, and placing healthy foods at eye level ("nudges").',
      },
      {
        heading: '2.4.3 Alternative business objectives beyond profit maximization (HL)',
        hlOnly: true,
        detail:
          'Because managers are often separated from shareholders, firms may pursue satisficing (acceptable profit), revenue/market-share maximization, or corporate social responsibility (CSR) rather than strict MC = MR profit maximization.',
      },
    ],
    workedExample: {
      scenario: 'Why do countries with opt-out organ donation policies achieve ~90% enrollment versus ~25% under opt-in policies?',
      analysis:
        'Default choice architecture harnesses status-quo bias and bounded self-control without restricting individual freedom to opt out.',
    },
    markschemeChecklist: [
      'Name specific behavioral biases (anchoring, framing, availability, bounded rationality) with real-world examples.',
      'Evaluate nudge ethics (libertarian paternalism vs. subtle manipulation).',
    ],
    quickCheck: {
      question: 'Which behavioral economics concept explains why employees rarely switch out of an automatic workplace retirement plan?',
      options: ['Perfect information', 'Default choice architecture & status-quo bias', 'Allocative efficiency'],
      correctIndex: 1,
      explanation: 'Humans tend to accept pre-selected defaults due to cognitive effort and status-quo inertia.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 4,
    title: '2.5 Elasticities of demand (PED & YED)',
    summary:
      'Price and income elasticities quantify how sharply buyer demand responds to price or income shifts, governing firm total revenue and primary-commodity volatility.',
    concepts: [
      {
        heading: '2.5.1 Price Elasticity of Demand (PED) calculation & determinants',
        detail:
          'PED = |%ΔQd ÷ %ΔP|. Demand is elastic (PED > 1) when close substitutes exist, the good is a luxury, takes a large income share, or has a long time horizon; inelastic (PED < 1) for addictive necessities with few substitutes.',
      },
      {
        heading: '2.5.2 PED, total revenue & tax burden implications',
        detail:
          'When demand is inelastic, raising price INCREASES total revenue; when elastic, raising price DECREASES total revenue. Governments tax inelastic goods (fuel, tobacco) for reliable revenue, though consumers bear most of the tax burden.',
      },
      {
        heading: '2.5.3 Income Elasticity of Demand (YED) & Engel shifts',
        detail:
          'YED = %ΔQd ÷ %ΔY. Inferior goods have YED < 0; normal necessities have 0 < YED < 1; luxuries have YED > 1. As economies grow, demand shifts away from low-YED primary commodities toward high-YED services and manufactures.',
      },
      {
        heading: '2.5.4 Varying PED along a linear demand curve (HL)',
        hlOnly: true,
        detail:
          'Even though a straight demand curve has constant slope, PED falls continuously as you move downward: elastic on the upper half, unit elastic (PED = 1, maximum TR) at the exact midpoint, and inelastic on the lower half.',
      },
    ],
    workedExample: {
      scenario: 'A cinema raises ticket price from $10 to $12 (+20%) and sales fall from 500 to 450 (−10%). Compute PED and revenue change.',
      analysis:
        'PED = |−10% / +20%| = 0.5 (price inelastic). Total revenue rises from $5,000 ($10×500) to $5,400 ($12×450).',
    },
    markschemeChecklist: [
      'Report PED as an absolute positive value (or state minus sign clearly) and ALWAYS preserve the sign (+/-) for YED.',
      'Connect inelastic PED directly to steep curves, revenue rises on price hikes, and heavy consumer tax incidence.',
    ],
    quickCheck: {
      question: 'A product has YED = −0.6. What happens to demand during an economic boom when household incomes rise 10%?',
      options: [
        'Quantity demanded falls by 6% (it is an inferior good).',
        'Quantity demanded rises by 6% (it is a normal necessity).',
        'Quantity demanded rises by 16% (it is a luxury good).',
      ],
      correctIndex: 0,
      explanation: 'Negative YED identifies an inferior good: as incomes rise, consumers switch away toward higher-quality substitutes.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 5,
    title: '2.6 Price elasticity of supply (PES)',
    summary:
      'PES measures how rapidly producers adjust output when prices change, explaining wild price swings in agricultural commodities vs. flexible manufactured goods.',
    concepts: [
      {
        heading: '2.6.1 PES formula, curves & key determinants',
        detail:
          'PES = %ΔQs ÷ %ΔP (always positive). Supply is more elastic when firms hold spare capacity, storable inventory, mobile factors of production, and longer adjustment time; inelastic in the immediate short run.',
      },
      {
        heading: '2.6.2 Primary commodities vs. manufactured goods price volatility',
        detail:
          'Agricultural crops and minerals have low PES (long growing cycles, fixed mines) and low PED, so small supply shocks trigger dramatic price swings—creating unstable export revenues for developing economies.',
      },
    ],
    workedExample: {
      scenario: 'Price of copper rises 25% and mine output expands 5% within six months. Calculate PES and interpret.',
      analysis:
        'PES = 5% / 25% = 0.20 (highly price inelastic) because opening new mine shafts takes years of capital investment.',
    },
    markschemeChecklist: [
      'Remember visual shortcut: any linear supply curve cutting the vertical (P) axis has PES > 1; cutting the horizontal (Q) axis has PES < 1; through the origin has PES = 1.',
      'Link inelastic PES + inelastic PED directly to sharp primary-commodity price instability.',
    ],
    quickCheck: {
      question: 'Which factor makes a manufacturer’s Price Elasticity of Supply (PES) MORE elastic?',
      options: [
        'Operating at 100% factory capacity with zero warehouse inventory',
        'Holding abundant spare factory capacity and easily storable stock',
        'A three-year biological growing cycle',
      ],
      correctIndex: 1,
      explanation: 'Spare capacity and stored inventory let producers ramp up quantity supplied quickly when prices rise.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 6,
    title: '2.7 Role of government in microeconomics',
    summary:
      'Price ceilings, price floors, indirect taxes, and subsidies reshape market prices and stakeholder welfare—often producing unintended shortages, surpluses, or deadweight loss.',
    concepts: [
      {
        heading: '2.7.1 Price ceilings (maximum prices) & rent controls',
        detail:
          'Set BELOW equilibrium to keep necessities affordable, price ceilings create persistent shortages, non-price rationing (queues, parallel black markets), underinvestment in maintenance, and welfare loss.',
      },
      {
        heading: '2.7.2 Price floors (minimum prices) & minimum wages',
        detail:
          'Set ABOVE equilibrium to support farmer incomes or low-wage workers, price floors create surpluses (requiring costly government storage/disposal in agriculture) or potential structural unemployment in labor markets.',
      },
      {
        heading: '2.7.3 Indirect taxes & tax incidence (HL math)',
        detail:
          'Specific (per-unit) and ad valorem (%) taxes shift supply vertically upward, raising consumer price, shrinking output, generating government revenue, and causing deadweight loss. The more inelastic side of the market bears the larger share of the tax.',
      },
      {
        heading: '2.7.4 Subsidies & stakeholder evaluation',
        detail:
          'Per-unit subsidies shift supply downward/rightward, lowering consumer price and expanding output to encourage merit goods—at the cost of taxpayer opportunity cost and potential producer inefficiency.',
      },
    ],
    workedExample: {
      scenario: 'A $3 per-unit tax shifts supply up so market price rises from $10 to $12 and quantity falls from 100 to 80. Compute consumer tax share and government revenue.',
      analysis:
        'Consumers pay $2 of the $3 tax ($12 − $10) and producers absorb $1 ($10 − $9 net). Government revenue = $3 × 80 = $240.',
    },
    markschemeChecklist: [
      'Always check binding placement: ceiling BELOW Pe; floor ABOVE Pe.',
      'Evaluate every intervention across 4 stakeholders: consumers, producers, government budget, and society (welfare loss).',
    ],
    quickCheck: {
      question: 'If demand for insulin is nearly perfectly inelastic while supply is elastic, who pays almost all of a new per-unit tax?',
      options: ['Consumers', 'Producers', 'Foreign exporters'],
      correctIndex: 0,
      explanation: 'When PED < PES, buyers have no viable substitutes and absorb nearly the entire tax through higher prices.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 7,
    title: '2.8 Market failure: externalities & common pool resources',
    summary:
      'When private decisions impose unpaid third-party costs or benefits—or deplete rival, non-excludable shared resources—markets misallocate output unless governments intervene.',
    concepts: [
      {
        heading: '2.8.1 Negative externalities of production & consumption',
        detail:
          'Negative production externalities (factory carbon emissions: MSC > MPC) and negative consumption externalities (smoking, demerit goods: MPB > MSB) lead to overproduction/overconsumption and a deadweight welfare loss triangle.',
      },
      {
        heading: '2.8.2 Positive externalities of production & consumption',
        detail:
          'Positive production externalities (worker R&D spillovers: MPC > MSC) and positive consumption externalities (vaccines, education—merit goods: MSB > MPB) cause underallocation relative to the social optimum Qopt.',
      },
      {
        heading: '2.8.3 Common pool resources & Tragedy of the Commons',
        detail:
          'Common pool resources (ocean fisheries, aquifers, atmosphere) are rivalrous yet non-excludable: self-interested users overexploit them to depletion unless governed by quotas, Pigouvian taxes, or Elinor Ostrom’s collective self-governance.',
      },
      {
        heading: '2.8.4 Corrective policies: Pigouvian taxes, cap-and-trade & regulation',
        detail:
          'Governments internalize externalities via Pigouvian carbon taxes, tradable emissions permits (cap-and-trade), subsidies, direct regulation, and nudges—weighing valuation difficulty and regressive impacts.',
      },
    ],
    workedExample: {
      scenario: 'On a negative production externality diagram for coal power, state which curves diverge and where the welfare loss triangle points.',
      analysis:
        'MSC lies vertically above MPC (S); market equilibrium occurs at MPC = MPB (Qm > Qopt). The welfare loss triangle points left toward the social optimum (MSC = MSB).',
    },
    markschemeChecklist: [
      'Always label axes "Price, Costs & Benefits ($)" and "Quantity", and point every welfare loss triangle directly toward Qopt.',
      'Cite Elinor Ostrom’s collective self-governance as a non-state alternative for local common pool resources.',
    ],
    quickCheck: {
      question: 'Which pair of characteristics defines a common pool resource such as an open-ocean fishery?',
      options: [
        'Excludable and non-rivalrous',
        'Non-excludable and rivalrous',
        'Non-excludable and non-rivalrous',
      ],
      correctIndex: 1,
      explanation: 'Anyone can access the fishery (non-excludable), yet each fish caught leaves fewer for others (rivalrous).',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 8,
    title: '2.9 Market failure: public goods',
    summary:
      'Non-excludable, non-rivalrous goods invite free riding, causing private profit-seeking markets to underprovide or completely fail to supply them.',
    concepts: [
      {
        heading: '2.9.1 Non-excludability, non-rivalry & the free-rider problem',
        detail:
          'Pure public goods (national defense, street lighting, flood barriers) cannot exclude non-payers and one person’s use does not reduce availability to others. Rational individuals free ride, leaving private firms unable to charge and causing missing markets.',
      },
      {
        heading: '2.9.2 Government provision & contracting out of public goods',
        detail:
          'Governments overcome free riding by funding public goods via general taxation—either delivering them directly or contracting private firms—while balancing opportunity cost and political preference measurement.',
      },
    ],
    workedExample: {
      scenario: 'Why is a private toll highway NOT a pure public good?',
      analysis:
        'Toll gates make it excludable, and rush-hour traffic congestion makes it rivalrous—classifying it as a club/quasi-public good rather than a pure public good.',
    },
    markschemeChecklist: [
      'Define BOTH non-excludability and non-rivalry explicitly and link them directly to the free-rider problem.',
      'Avoid calling merit goods like healthcare or schools "public goods" (they are rivalrous and excludable).',
    ],
    quickCheck: {
      question: 'Why do profit-maximizing private firms typically fail to supply public lighthouses or national flood defenses?',
      options: [
        'Non-excludability creates a free-rider problem so firms cannot collect revenue from beneficiaries.',
        'Consumers place zero value on flood protection.',
        'Marginal social benefit equals zero.',
      ],
      correctIndex: 0,
      explanation: 'Because people benefit without paying, private firms cannot cover costs and do not enter the market.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 9,
    title: '2.10 Market failure: asymmetric information (HL)',
    summary:
      'When buyers or sellers possess superior private information, adverse selection and moral hazard distort trade unless solved by signaling, screening, or regulation.',
    concepts: [
      {
        heading: '2.10.1 Adverse selection: hidden pre-transaction information (HL)',
        hlOnly: true,
        detail:
          'Adverse selection arises BEFORE a deal when one side hides quality (e.g., used "lemon" cars or high-risk insurance applicants), driving high-quality sellers out and causing markets to shrink or collapse.',
      },
      {
        heading: '2.10.2 Moral hazard & remedies: signaling, screening & regulation (HL)',
        hlOnly: true,
        detail:
          'Moral hazard arises AFTER a contract when insulated parties take reckless risks (e.g., insured drivers or "too-big-to-fail" banks). Markets counter this via warranties/credentials (signaling), deductibles/inspections (screening), and mandatory disclosure laws.',
      },
    ],
    workedExample: {
      scenario: 'Why do car insurers include a $500 deductible (excess) on collision policies?',
      analysis:
        'Requiring policyholders to pay the first $500 of any crash shares financial risk, reducing post-contract moral hazard and encouraging cautious driving.',
    },
    markschemeChecklist: [
      'Separate Adverse Selection (BEFORE transaction) from Moral Hazard (AFTER transaction) cleanly.',
      'Contrast Signaling (informed party reveals quality, e.g., warranty) with Screening (uninformed party checks quality, e.g., mechanic inspection).',
    ],
    quickCheck: {
      question: 'A homeowner stops locking the back door after purchasing full burglary insurance. Which market failure is this?',
      options: ['Adverse selection', 'Moral hazard', 'Positive production externality'],
      correctIndex: 1,
      explanation: 'Moral hazard occurs when insurance shields a party from the full consequences of riskier post-contract behavior.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 10,
    title: '2.11 Market failure: market power (HL)',
    summary:
      'Imperfectly competitive firms restrict output and charge above marginal cost (P > MC), creating abnormal profits and welfare loss across monopoly, oligopoly, and monopolistic competition.',
    concepts: [
      {
        heading: '2.11.1 Revenue, costs, MC = MR & shut-down rules (HL)',
        hlOnly: true,
        detail:
          'Firms maximize profit where MC = MR. Normal profit occurs when P = ATC; abnormal (supernormal) profit when P > ATC. In the short run a firm continues operating if P ≥ AVC (covering variable costs), shutting down if P < AVC.',
      },
      {
        heading: '2.11.2 Perfect competition vs. monopoly efficiency (HL)',
        hlOnly: true,
        detail:
          'Long-run perfect competition achieves both allocative (P = MC) and productive (minimum ATC) efficiency with normal profit. Monopolies protected by barriers to entry charge P > MC, earn persistent abnormal profit, and create deadweight loss—unless natural-monopoly economies of scale justify regulation.',
      },
      {
        heading: '2.11.3 Monopolistic competition: differentiation & excess capacity (HL)',
        hlOnly: true,
        detail:
          'Many firms sell differentiated goods with low barriers to entry: short-run abnormal profits attract entrants until long-run P = ATC (normal profit), leaving product variety alongside slight excess capacity (Q < min ATC).',
      },
      {
        heading: '2.11.4 Oligopoly, game theory & competition policy (HL)',
        hlOnly: true,
        detail:
          'Few interdependent firms dominate via concentration ratios, risking collusive cartels or Prisoner’s Dilemma price wars; non-price competition (branding, R&D) dominates. Governments use antitrust fines, merger blocks, and price-cap regulation.',
      },
    ],
    workedExample: {
      scenario: 'Draw/verify a natural monopoly regulated at socially optimal P = MC pricing. What financial issue arises?',
      analysis:
        'Because natural-monopoly ATC is still falling across market demand, MC lies below ATC—so forcing P = MC causes the utility to make a loss requiring a government lump-sum subsidy (or fair-return P = ATC pricing).',
    },
    markschemeChecklist: [
      'Ensure MC ALWAYS cuts ATC and AVC at their exact minimum points, and MR bisects the horizontal distance from axis to AR.',
      'Check Prisoner’s Dilemma payoff matrices by identifying each player’s dominant strategy and Nash equilibrium.',
    ],
    quickCheck: {
      question: 'At what output condition does any profit-maximizing firm (perfect competitor or monopolist) operate?',
      options: ['Where Marginal Cost equals Marginal Revenue (MC = MR)', 'Where Average Cost equals zero', 'Where Price equals Fixed Cost'],
      correctIndex: 0,
      explanation: 'As long as MR > MC, another unit adds profit; stopping exactly at MC = MR maximizes total profit.',
    },
  },
  {
    topicId: 'econ-2',
    subIndex: 11,
    title: '2.12 The market’s inability to achieve equity (HL)',
    summary:
      'Even allocatively efficient markets distribute goods solely by willingness and ability to pay, leaving stark gaps in equity and economic opportunity.',
    concepts: [
      {
        heading: '2.12.1 Equity vs. equality in market resource allocation (HL)',
        hlOnly: true,
        detail:
          'Equality means identical outcomes for all, whereas equity means fairness and equal opportunity. Free markets reward unequal factor ownership (inherited wealth, capital, elite skills), widening disparities in life chances.',
      },
      {
        heading: '2.12.2 Market distribution limits & equity-efficiency trade-offs (HL)',
        hlOnly: true,
        detail:
          'Correcting market inequity through progressive taxation, transfers, and public services lifts human capital and social cohesion, though excessive marginal tax rates can dampen work and investment incentives.',
      },
    ],
    workedExample: {
      scenario: 'Explain why an allocatively efficient housing market can still fail society’s equity objective.',
      analysis:
        'Market prices allocate homes strictly to highest bidders; low-income essential workers may be priced out completely even when MB = MC holds.',
    },
    markschemeChecklist: [
      'Define equity (fairness) separately from equality (identical shares) in every evaluation.',
      'Connect redistribution policies to both short-run incentive trade-offs and long-run human capital gains.',
    ],
    quickCheck: {
      question: 'How does equity differ from equality in IB Economics?',
      options: [
        'Equity concerns fairness and justice; equality means every person receives an identical amount.',
        'Equity applies only to stock markets; equality applies only to wages.',
        'They are identical synonyms.',
      ],
      correctIndex: 0,
      explanation: 'Equitable policy may distribute unequal support (e.g., targeted aid to low-income families) to achieve fairness.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 3: MACROECONOMICS (7 sections · 18 SL / 24 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'econ-3',
    subIndex: 0,
    title: '3.1 Measuring economic activity & variations',
    summary:
      'GDP, GNI, real per-capita adjustments, well-being indices, and the business cycle measure national output and living standards.',
    concepts: [
      {
        heading: '3.1.1 National income accounting: GDP, GNI & three methods',
        detail:
          'GDP measures final goods/services produced within borders using Expenditure (C + I + G + X − M), Income, or Output approaches. GNI adjusts GDP by adding net property income from abroad.',
      },
      {
        heading: '3.1.2 Nominal vs. Real GDP, per capita & alternative well-being indices',
        detail:
          'Real GDP divides Nominal GDP by the GDP deflator (×100) to strip out inflation; per-capita divides by population. Because GDP omits inequality, unpaid work, and pollution, economists supplement it with OECD Better Life Index and Happy Planet Index.',
      },
      {
        heading: '3.1.3 The business cycle: expansions, peaks, recessions & output gaps',
        detail:
          'Actual real GDP fluctuates around long-term potential growth through booms (inflationary gaps) and recessions (two consecutive quarters of negative growth, deflationary gaps).',
      },
    ],
    workedExample: {
      scenario: 'Nominal GDP is $550B and the GDP deflator is 110. Calculate Real GDP.',
      analysis: 'Real GDP = ($550B / 110) × 100 = $500B.',
    },
    markschemeChecklist: [
      'Always state Real GDP per capita (PPP-adjusted) when comparing living standards across countries.',
      'Note that GDP omits parallel/informal markets, environmental depletion, and leisure value.',
    ],
    quickCheck: {
      question: 'What is the main reason economists convert Nominal GDP into Real GDP?',
      options: [
        'To remove the distorting effect of price inflation so changes reflect actual output volume',
        'To include illegal black-market transactions',
        'To subtract all government spending',
      ],
      correctIndex: 0,
      explanation: 'Nominal GDP can rise solely because prices rose; Real GDP isolates true growth in physical goods and services.',
    },
  },
  {
    topicId: 'econ-3',
    subIndex: 1,
    title: '3.2 Aggregate demand & aggregate supply (AD/AS)',
    summary:
      'Macroeconomic equilibrium, inflationary/deflationary gaps, and long-run growth emerge from shifts in AD, SRAS, and competing Monetarist vs. Keynesian AS models.',
    concepts: [
      {
        heading: '3.2.1 Aggregate Demand (AD = C + I + G + X − M) & determinants',
        detail:
          'AD slopes downward via wealth, interest-rate, and international-trade effects. Shifts stem from consumer/business confidence, interest rates, income taxes, government outlays, exchange rates, and foreign GDP.',
      },
      {
        heading: '3.2.2 Short-Run Aggregate Supply (SRAS) & cost shocks',
        detail:
          'SRAS slopes upward because wages are sticky in the short run. Changes in wage rates, raw material/oil prices, business taxes/subsidies, and supply shocks shift SRAS left (stagflation) or right.',
      },
      {
        heading: '3.2.3 Monetarist/New Classical LRAS vs. Keynesian AS curve',
        detail:
          'Monetarists draw vertical LRAS at full employment (Yp), arguing flexible wages self-correct gaps automatically. Keynesians draw a three-section AS curve (horizontal spare capacity -> upward bottleneck -> vertical full employment), proving economies can stay stuck in recession without fiscal stimulus.',
      },
      {
        heading: '3.2.4 Shifts in LRAS / Keynesian full-employment capacity (HL)',
        hlOnly: true,
        detail:
          'Both schools agree long-run sustainable growth shifts full-employment potential output Yp rightward via improved technology, education, infrastructure, institutional efficiency, and capital accumulation.',
      },
    ],
    workedExample: {
      scenario: 'Global crude oil prices spike 60%. Show the impact on a Monetarist AD/SRAS diagram.',
      analysis:
        'Higher energy costs shift SRAS left (SRAS1 → SRAS2), raising the price level (cost-push inflation) while lowering real GDP and raising unemployment—classic stagflation.',
    },
    markschemeChecklist: [
      'ALWAYS label macro axes "Average Price Level (PL)" and "Real GDP (Y)"—never "Price" and "Quantity"!',
      'Specify whether you are using the Monetarist (vertical LRAS) or Keynesian (L-shaped) model.',
    ],
    quickCheck: {
      question: 'On the horizontal (flat) section of a Keynesian AS curve, what happens when Aggregate Demand shifts rightward?',
      options: [
        'Real GDP expands significantly with little or no upward pressure on the price level.',
        'Pure inflation occurs with zero gain in real GDP.',
        'Unemployment increases immediately.',
      ],
      correctIndex: 0,
      explanation: 'Abundant spare capacity and unemployed workers allow firms to raise output without bidding up wages or prices.',
    },
  },
  {
    topicId: 'econ-3',
    subIndex: 2,
    title: '3.3 Macroeconomic objectives',
    summary:
      'Governments juggle steady growth, low unemployment, low stable inflation (~2%), and sustainable public debt—navigating Phillips Curve trade-offs.',
    concepts: [
      {
        heading: '3.3.1 Low unemployment: types, measurement & costs',
        detail:
          'Unemployment rate = (Unemployed ÷ Labor Force) × 100%, omitting discouraged workers. Types include cyclical (AD-deficient), structural (skill/location mismatch), frictional (between jobs), and seasonal.',
      },
      {
        heading: '3.3.2 Low & stable inflation: CPI, demand-pull, cost-push & deflation',
        detail:
          'CPI tracks a weighted household basket. Demand-pull inflation stems from excess AD; cost-push from leftward SRAS shifts. Deflation (falling average prices) can trigger deferred spending, rising real debt burdens, and recession spirals.',
      },
      {
        heading: '3.3.3 Sustainable economic growth & consequences',
        detail:
          'Steady real GDP growth boosts living standards, employment, and tax revenue, yet unchecked growth risks demand-pull inflation, widening inequality, current-account deficits, and ecological damage.',
      },
      {
        heading: '3.3.4 Sustainable government debt & fiscal balance',
        detail:
          'Budget deficits (G > T) add to cumulative national debt (% of GDP). High debt-service payments crowd out healthcare/education spending and risk credit downgrades if growth lags interest rates.',
      },
      {
        heading: '3.3.5 Short-run vs. long-run Phillips Curve & NRU (HL)',
        hlOnly: true,
        detail:
          'The short-run Phillips Curve shows an inverse trade-off between inflation and unemployment. In the long run, rational wage expectations restore unemployment to the vertical Natural Rate of Unemployment (LRPC), with higher inflation only.',
      },
    ],
    workedExample: {
      scenario: 'A country has 40M employed, 4M actively seeking work, and 16M retirees/students. Calculate the unemployment rate.',
      analysis: 'Labor force = 40M + 4M = 44M (retirees/students excluded). Unemployment rate = (4 / 44) × 100% = 9.09%.',
    },
    markschemeChecklist: [
      'Distinguish DISINFLATION (slower positive inflation, e.g., 5% → 2%) from DEFLATION (negative inflation, e.g., −1%).',
      'Match each unemployment type to its exact policy fix (cyclical -> AD stimulus; structural -> retraining/supply-side).',
    ],
    quickCheck: {
      question: 'Coal miners lose their jobs permanently as electricity utilities switch to automated wind and solar farms. Which type of unemployment is this?',
      options: ['Frictional unemployment', 'Structural unemployment', 'Seasonal unemployment'],
      correctIndex: 1,
      explanation: 'Structural unemployment arises from long-term shifts in industry demand and skill mismatches.',
    },
  },
  {
    topicId: 'econ-3',
    subIndex: 3,
    title: '3.4 Economics of inequality and poverty',
    summary:
      'Lorenz curves, Gini coefficients, progressive taxation, and transfer payments measure and address income/wealth disparities and absolute vs. relative poverty.',
    concepts: [
      {
        heading: '3.4.1 Income vs. wealth inequality, Lorenz curve & Gini coefficient',
        detail:
          'Income is a flow; wealth is an accumulated stock of assets. The Lorenz curve plots cumulative % of income against cumulative % of population; Gini = Area A ÷ (A + B) ranges from 0 (perfect equality) to 1 (complete inequality).',
      },
      {
        heading: '3.4.2 Absolute vs. relative poverty & multidimensional indices',
        detail:
          'Absolute poverty falls below a fixed survival income threshold (e.g., $2.15/day PPP); relative poverty falls below a share (e.g., 50%) of national median income. The Multidimensional Poverty Index (MPI) tracks health, education, and living standards.',
      },
      {
        heading: '3.4.3 Policies to reduce inequality: progressive tax, transfers & universal services',
        detail:
          'Progressive income taxes (higher marginal rates on top brackets), means-tested transfers, universal basic income, minimum wages, and free education/healthcare narrow the Gini coefficient while debating work-incentive effects.',
      },
      {
        heading: '3.4.4 Calculating average & marginal tax rates (HL)',
        hlOnly: true,
        detail:
          'Marginal tax rate is the % paid on the NEXT dollar earned; average tax rate is Total Tax Paid ÷ Total Income. In a progressive bracket system, the marginal rate always exceeds the average tax rate.',
      },
    ],
    workedExample: {
      scenario: 'Tax brackets: 0% up to $10k; 20% on $10k–$40k; 40% above $40k. Compute total tax and average tax rate on $50k income.',
      analysis:
        'Tax = $0 + (20% × $30k = $6k) + (40% × $10k = $4k) = $10,000. Average tax rate = ($10k / $50k) × 100% = 20% (marginal rate = 40%).',
    },
    markschemeChecklist: [
      'Remember indirect taxes like VAT/GST are REGRESSIVE (taking a larger % of low-income budgets).',
      'Always label Lorenz curve axes: Cumulative % of Population (x) and Cumulative % of Income (y).',
    ],
    quickCheck: {
      question: 'If Country X’s Gini coefficient rises from 0.29 to 0.44 over ten years, what happened?',
      options: [
        'Income inequality widened and the Lorenz curve bowed farther away from the 45° line of equality.',
        'Income became more equally distributed.',
        'Absolute GDP fell to zero.',
      ],
      correctIndex: 0,
      explanation: 'A higher Gini coefficient (closer to 1) reflects greater inequality and a larger area between the Lorenz curve and the 45° diagonal.',
    },
  },
  {
    topicId: 'econ-3',
    subIndex: 4,
    title: '3.5 Demand management: monetary policy',
    summary:
      'Independent central banks steer interest rates and money supply to keep inflation near target and stabilize business-cycle fluctuations.',
    concepts: [
      {
        heading: '3.5.1 Central bank roles & transmission of interest rates',
        detail:
          'Central banks issue currency, act as lender of last resort, and target inflation (~2%). Cutting base interest rates lowers borrowing costs, weakens the exchange rate, and boosts C, I, and (X − M) to shift AD right.',
      },
      {
        heading: '3.5.2 Expansionary vs. contractionary monetary policy evaluation',
        detail:
          'Monetary policy acts rapidly without parliamentary deadlock and is easily reversible in small 0.25% steps, yet suffers 12–18 month transmission lags and loses potency near zero interest rates during low-confidence recessions.',
      },
      {
        heading: '3.5.3 Money creation, open market operations & Quantitative Easing (HL)',
        hlOnly: true,
        detail:
          'Commercial banks create credit via fractional reserves. Central banks steer base rates via open market bond operations, minimum reserve ratios, and unconventional Quantitative Easing (buying long-term bonds to inject liquidity).',
      },
    ],
    workedExample: {
      scenario: 'Inflation climbs to 7.5% due to booming demand. Outline contractionary monetary policy and one side effect.',
      analysis:
        'The central bank raises base interest rates, encouraging saving and curbing borrowing/investment (shifting AD left to cool inflation)—at the risk of slower GDP growth, higher mortgage stress, and currency appreciation hurting exporters.',
    },
    markschemeChecklist: [
      'Clarify that monetary policy is run by the CENTRAL BANK (not the elected treasury/parliament).',
      'Explain why monetary policy struggles to fix cost-push stagflation (raising rates worsens recession; cutting worsens inflation).',
    ],
    quickCheck: {
      question: 'How does cutting central bank interest rates help close a deflationary (recessionary) gap?',
      options: [
        'Lower borrowing costs stimulate consumption (C) and business investment (I), shifting AD rightward.',
        'It immediately increases income tax rates.',
        'It shifts LRAS leftward.',
      ],
      correctIndex: 0,
      explanation: 'Cheaper credit lowers debt service and encourages household spending and firm capital investment.',
    },
  },
  {
    topicId: 'econ-3',
    subIndex: 5,
    title: '3.6 Demand management: fiscal policy',
    summary:
      'Governments adjust public spending and taxation to stabilize demand—amplified by the Keynesian multiplier yet constrained by time lags, debt, and crowding out.',
    concepts: [
      {
        heading: '3.6.1 Expansionary vs. contractionary fiscal policy & automatic stabilizers',
        detail:
          'Expansionary fiscal policy raises government spending (G) or cuts taxes (T) to fight recession; contractionary does the opposite to curb inflation. Progressive taxes and unemployment benefits act automatically without new legislation.',
      },
      {
        heading: '3.6.2 Fiscal evaluation: time lags, budget deficits & crowding out',
        detail:
          'Fiscal stimulus targets deep recessions directly and can simultaneously boost LRAS (e.g., green infrastructure), yet faces legislative delays, rising national debt, and crowding out (government borrowing bidding up interest rates against private investment).',
      },
      {
        heading: '3.6.3 The Keynesian multiplier (k) calculation & application (HL)',
        hlOnly: true,
        detail:
          'An initial autonomous injection circulates through incomes and re-spending: k = 1 ÷ (1 − MPC) = 1 ÷ (MPS + MPT + MPM). Total ΔReal GDP = k × ΔInitial Injection.',
      },
    ],
    workedExample: {
      scenario: 'If MPS = 0.10, MPT = 0.15, and MPM = 0.15, calculate the Keynesian multiplier and total GDP gain from $20B new rail spending.',
      analysis:
        'Total leakage = 0.10 + 0.15 + 0.15 = 0.40 (so MPC = 0.60). k = 1 / 0.40 = 2.5. Total ΔY = 2.5 × $20B = $50B.',
    },
    markschemeChecklist: [
      'Remember government spending (G) enters the circular flow 100% immediately, whereas a tax cut leaks partly into saving first.',
      'Explain crowding out clearly via higher government bond borrowing -> higher interest rates -> lower private I.',
    ],
    quickCheck: {
      question: 'In an open economy with MPC = 0.75 (total marginal propensity to withdraw = 0.25), what is the Keynesian multiplier?',
      options: ['1.33', '4.0', '0.75'],
      correctIndex: 1,
      explanation: 'k = 1 ÷ (1 − 0.75) = 1 ÷ 0.25 = 4.0.',
    },
  },
  {
    topicId: 'econ-3',
    subIndex: 6,
    title: '3.7 Supply-side policies',
    summary:
      'Interventionist investments in education/infrastructure and market-based deregulation expand long-run productive capacity (LRAS) to unlock non-inflationary growth.',
    concepts: [
      {
        heading: '3.7.1 Interventionist vs. market-based supply-side policies',
        detail:
          'Interventionist policies use public funding for education, healthcare, R&D subsidies, and transport infrastructure to boost human/physical capital. Market-based policies pursue deregulation, privatization, trade liberalization, lower corporate taxes, and labor-market flexibility.',
      },
      {
        heading: '3.7.2 Long-run growth vs. equity & time-lag evaluation (HL)',
        hlOnly: true,
        detail:
          'Supply-side policies shift LRAS rightward—delivering lasting growth without inflation—but require long time lags (years for schooling/infrastructure), heavy fiscal cost (interventionist), or higher inequality and weaker worker protections (market-based).',
      },
    ],
    workedExample: {
      scenario: 'Explain how building high-speed national broadband affects BOTH AD and LRAS.',
      analysis:
        'In the short run, construction outlays raise G and shift AD rightward; in the long run, faster digital productivity raises potential output and shifts LRAS rightward.',
    },
    markschemeChecklist: [
      'Always contrast interventionist (budget cost, improves equity) with market-based (low fiscal cost, risks wider inequality).',
      'Show dual AD + LRAS rightward shifts on diagrams when evaluating infrastructure or education outlays.',
    ],
    quickCheck: {
      question: 'Which policy is a classic market-based supply-side reform?',
      options: [
        'Removing licensing barriers and privatizing a state telecom monopoly to intensify competition',
        'Increasing public funding for national university research labs',
        'Cutting central bank interest rates during a downturn',
      ],
      correctIndex: 0,
      explanation: 'Deregulation and privatization rely on private competition and market incentives to lift efficiency.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 4: THE GLOBAL ECONOMY (10 sections · 22 SL / 26 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'econ-4',
    subIndex: 0,
    title: '4.1 Benefits of international trade',
    summary:
      'Open trade lowers prices, expands consumer choice, unlocks economies of scale, and allows nations to specialize by comparative advantage.',
    concepts: [
      {
        heading: '4.1.1 Gains from trade: lower prices, efficiency & economies of scale',
        detail:
          'International trade boosts competition, spreads technology, supplies scarce raw materials, lets domestic firms scale to global demand, and lowers consumer living costs.',
      },
      {
        heading: '4.1.2 Free-trade diagram: export gains & import surplus',
        detail:
          'When world price Pw sits below domestic equilibrium, importing expands consumer surplus far more than domestic producer surplus falls—generating a net national welfare gain.',
      },
      {
        heading: '4.1.3 Absolute vs. comparative advantage & limitations (HL)',
        hlOnly: true,
        detail:
          'A nation holds comparative advantage when it produces a good at a LOWER OPPORTUNITY COST. Even if one country holds absolute advantage in everything, both gain by specializing and trading—subject to transport costs, over-specialization risk, and job displacement.',
      },
    ],
    workedExample: {
      scenario: 'Country A makes 10 cars or 20 bikes; Country B makes 4 cars or 16 bikes. Identify comparative advantage.',
      analysis:
        'Opportunity cost of 1 car: A = 2 bikes, B = 4 bikes -> A has comparative advantage in cars. Opportunity cost of 1 bike: A = 0.5 car, B = 0.25 car -> B has comparative advantage in bikes.',
    },
    markschemeChecklist: [
      'Compute opportunity cost ratios cleanly before declaring comparative advantage.',
      'Critique comparative advantage assumptions (zero transport costs, constant opportunity costs, perfect factor mobility).',
    ],
    quickCheck: {
      question: 'Even if Country A produces both wheat and textiles more efficiently than Country B, why can both still gain from trade?',
      options: [
        'Each specializes in the good where it has the lower opportunity cost (comparative advantage).',
        'Tariffs automatically generate free output.',
        'Transport costs increase domestic productivity.',
      ],
      correctIndex: 0,
      explanation: 'Mutual trade gains depend on differences in relative opportunity costs, not absolute productivity.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 1,
    title: '4.2 Types of trade protection',
    summary:
      'Tariffs, import quotas, production subsidies, and administrative barriers shield domestic producers while raising domestic prices and distorting global efficiency.',
    concepts: [
      {
        heading: '4.2.1 Import tariffs & welfare loss analysis',
        detail:
          'A tariff taxes imports (lifting Pw to Pw + T), expanding domestic supply, shrinking imports, and earning government tariff revenue—while hurting consumers and creating two deadweight welfare loss triangles (inefficient production + lost consumption).',
      },
      {
        heading: '4.2.2 Import quotas & quota rent',
        detail:
          'Quotas cap physical import volume strictly, raising domestic price and protecting local firms without generating government tax revenue (unless licenses are auctioned—otherwise quota rent goes to foreign exporters).',
      },
      {
        heading: '4.2.3 Production subsidies & administrative non-tariff barriers',
        detail:
          'Domestic production subsidies shift domestic supply right to boost local output WITHOUT raising consumer price above Pw—leaving only one production-inefficiency welfare loss alongside taxpayer cost. Red tape and safety standards act as hidden barriers.',
      },
    ],
    workedExample: {
      scenario: 'Compare a tariff versus a domestic production subsidy from a low-income consumer’s perspective.',
      analysis:
        'A tariff raises the market price paid by all consumers (regressive), whereas a subsidy keeps consumer price at the lower world price Pw while spreading the cost across progressive taxpayers.',
    },
    markschemeChecklist: [
      'Calculate tariff revenue rectangle = Tariff per unit × Post-tariff imports, and welfare triangles = ½ × base × height.',
      'Highlight that subsidies avoid consumer surplus loss (price stays at Pw).',
    ],
    quickCheck: {
      question: 'Which protectionist tool shields domestic producers WITHOUT raising the market price paid by domestic consumers?',
      options: ['Import tariff', 'Import quota', 'Domestic production subsidy'],
      correctIndex: 2,
      explanation: 'Subsidies shift domestic supply rightward while consumers continue buying at the unchanged world price Pw.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 2,
    title: '4.3 Arguments for and against trade control',
    summary:
      'Protectionism defends infant industries, national security, and anti-dumping standards, yet risks retaliation, higher input costs, and lazy uncompetitive monopolies.',
    concepts: [
      {
        heading: '4.3.1 Valid & debated arguments for protectionism',
        detail:
          'Key arguments include nurturing infant industries until they achieve economies of scale, preventing predatory foreign dumping, safeguarding defense/food security, protecting domestic jobs, and raising tariff revenue in developing states.',
      },
      {
        heading: '4.3.2 Costs of protectionism & WTO multilateralism',
        detail:
          'Protectionism raises raw material costs for downstream firms, triggers retaliatory trade wars, reduces consumer choice, and breeds complacency. The WTO arbitrates trade disputes and negotiates lower barriers.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate a 40% tariff designed to protect a young domestic solar-panel industry.',
      analysis:
        'Temporary protection may help firms gain scale and skills (infant industry), but if never phased out it inflates clean-energy costs for utilities and risks retaliatory tariffs on domestic exports.',
    },
    markschemeChecklist: [
      'Always evaluate whether infant-industry protection has a credible sunset clause.',
      'Note downstream harm: steel tariffs protect steel mills but hurt domestic automakers and builders.',
    ],
    quickCheck: {
      question: 'What is "dumping" in international trade?',
      options: [
        'Selling exports in a foreign market below domestic production cost to wipe out local rivals',
        'Lowering domestic VAT rates on food',
        'Forming a customs union with neighboring states',
      ],
      correctIndex: 0,
      explanation: 'Anti-dumping duties counter foreign exporters pricing below cost to capture market power.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 3,
    title: '4.4 Economic integration',
    summary:
      'Trading blocs deepen progressively from free trade areas and customs unions to common markets and monetary unions—balancing trade creation against lost policy sovereignty.',
    concepts: [
      {
        heading: '4.4.1 Stages of regional economic integration',
        detail:
          'Preferential agreements -> Free Trade Area (zero internal tariffs, e.g., USMCA) -> Customs Union (plus common external tariff) -> Common Market (plus free movement of labor & capital) -> Monetary Union (single currency & central bank, e.g., Eurozone).',
      },
      {
        heading: '4.4.2 Trade creation vs. trade diversion & monetary union trade-offs',
        detail:
          'Integration lowers transaction costs and stimulates trade creation (shifting from high-cost domestic to low-cost partner producers), but risks trade diversion away from cheaper non-members. Monetary unions remove exchange-rate risk at the cost of surrendering independent interest rates.',
      },
    ],
    workedExample: {
      scenario: 'Why did Eurozone members face extra difficulty during asymmetric national recessions?',
      analysis:
        'Sharing the Euro meant individual countries could not devalue their own currency or cut domestic interest rates independently, relying solely on constrained fiscal policy.',
    },
    markschemeChecklist: [
      'Memorize the exact feature added at EACH stage (FTA -> CET -> Factor mobility -> Single currency).',
      'Distinguish trade creation (efficiency gain) from trade diversion (efficiency loss).',
    ],
    quickCheck: {
      question: 'Which additional feature turns a Free Trade Area into a Customs Union?',
      options: [
        'Adoption of a single shared currency',
        'A Common External Tariff (CET) applied to non-member countries',
        'Complete elimination of national parliaments',
      ],
      correctIndex: 1,
      explanation: 'Customs unions eliminate internal tariffs AND negotiate one unified external tariff wall against non-members.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 4,
    title: '4.5 Exchange rates',
    summary:
      'Floating, fixed, and managed exchange rates respond to trade flows, interest differentials, and speculation—reshaping export competitiveness and imported inflation.',
    concepts: [
      {
        heading: '4.5.1 Floating exchange rates: appreciation & depreciation',
        detail:
          'In floating regimes, currency value is set purely by forex demand (exports, FDI, high interest rates, speculation) and supply (imports, outward investment). Higher demand causes appreciation; higher supply causes depreciation.',
      },
      {
        heading: '4.5.2 Fixed & managed exchange rate regimes',
        detail:
          'Central banks maintain fixed pegs or managed bands by buying/selling foreign currency reserves and adjusting interest rates—providing business certainty at the expense of domestic monetary autonomy and reserve depletion risks.',
      },
      {
        heading: '4.5.3 Macroeconomic effects of currency movements',
        detail:
          'Depreciation makes exports cheaper and imports pricier—boosting net exports (X − M) and AD while risking imported cost-push inflation. Appreciation cools import inflation yet squeezes exporters and tourism.',
      },
    ],
    workedExample: {
      scenario: 'Japan’s central bank raises interest rates sharply relative to the US. Show the effect on the Japanese Yen (JPY).',
      analysis:
        'Higher Japanese yields attract global "hot money" capital inflows, increasing demand for JPY and reducing supply of JPY, appreciating the yen.',
    },
    markschemeChecklist: [
      'Use APPRECIATION/DEPRECIATION strictly for floating regimes, and REVALUATION/DEVALUATION for fixed pegs.',
      'Label forex vertical axis clearly as "Price of Currency A in terms of Currency B" (e.g., USD per EUR).',
    ],
    quickCheck: {
      question: 'How does a 15% depreciation of a country’s floating currency typically impact its domestic economy?',
      options: [
        'Exports become cheaper for foreign buyers while imported raw materials become more expensive.',
        'Foreign holidays become cheaper for domestic residents.',
        'Imported inflation drops immediately to zero.',
      ],
      correctIndex: 0,
      explanation: 'A weaker currency boosts export price competitiveness while raising the domestic price of imported inputs.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 5,
    title: '4.6 Balance of payments',
    summary:
      'The Balance of Payments records all cross-border transactions across the Current, Capital, and Financial accounts—which must sum to zero under floating rates.',
    concepts: [
      {
        heading: '4.6.1 Current, Capital & Financial accounts structure',
        detail:
          'The Current Account logs trade in goods, trade in services, primary income (dividends/interest), and secondary income (remittances/aid). The Financial Account tracks FDI, portfolio investment, and reserve assets. A current account deficit must be financed by a financial account surplus.',
      },
      {
        heading: '4.6.2 Persistent current account deficits & policy remedies',
        detail:
          'Chronic deficits financed by volatile short-term borrowing risk currency crises and rising foreign debt. Remedies include expenditure-switching (depreciation, protectionism), expenditure-reducing (tight monetary/fiscal), and supply-side competitiveness reforms.',
      },
      {
        heading: '4.6.3 Marshall–Lerner condition & the J-Curve effect (HL)',
        hlOnly: true,
        detail:
          'Currency depreciation improves a trade deficit ONLY if |PEDx + PEDm| > 1 (Marshall–Lerner). Because trade contracts are inelastic in the short run, a deficit often worsens first before improving later—tracing a J-Curve.',
      },
    ],
    workedExample: {
      scenario: 'Balance of goods = −$30B, services = +$12B, primary income = +$4B, secondary income = −$2B. Calculate Current Account balance.',
      analysis: 'Current Account = −30 + 12 + 4 − 2 = −$16B deficit (balanced by +$16B net Capital + Financial Account surplus).',
    },
    markschemeChecklist: [
      'Remember credits (+) bring money IN (exports, inward FDI); debits (−) send money OUT (imports, outward FDI).',
      'State the Marshall–Lerner threshold (PEDx + PEDm > 1) and explain short-run contract inelasticity for the J-Curve (HL).',
    ],
    quickCheck: {
      question: 'According to the J-Curve effect, why does a currency depreciation often WORSEN a current account deficit during the first few months?',
      options: [
        'Short-run import and export demand are price inelastic while existing contracts keep volumes fixed, raising the import bill immediately.',
        'Foreigners refuse to buy cheaper exports permanently.',
        'The financial account stops recording transactions.',
      ],
      correctIndex: 0,
      explanation: 'Until buyers and firms switch suppliers over time (|PEDx + PEDm| > 1), pricier imports widen the deficit before higher export volume reverses it.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 6,
    title: '4.7 Sustainable development',
    summary:
      'True economic development improves human well-being across generations without crossing planetary ecological limits, guided by the UN Sustainable Development Goals.',
    concepts: [
      {
        heading: '4.7.1 Economic growth vs. sustainable economic development',
        detail:
          'Growth is a narrow quantitative rise in real GDP; development is a broad multidimensional improvement in health, schooling, political freedom, gender equality, and environmental stewardship.',
      },
      {
        heading: '4.7.2 UN Sustainable Development Goals (SDGs) & intergenerational equity',
        detail:
          'The 17 UN SDGs integrate poverty eradication, clean energy, decent work, and climate action—insisting present prosperity must not degrade natural capital needed by future generations.',
      },
    ],
    workedExample: {
      scenario: 'How can a nation record 7% annual GDP growth yet experience stagnant economic development?',
      analysis:
        'If export revenues from extractive oil or logging concentrate among an elite few while rural schools, clinics, and clean water remain underfunded, GDP climbs without lifting broad human well-being.',
    },
    markschemeChecklist: [
      'Always contrast growth (quantitative real GDP) against development (multidimensional human capabilities).',
      'Tie ecological sustainability directly to long-term development resilience.',
    ],
    quickCheck: {
      question: 'Which statement best captures sustainable economic development?',
      options: [
        'Maximizing quarterly industrial output regardless of resource depletion',
        'Improving broad human well-being and opportunity today without compromising future generations’ environmental needs',
        'Keeping real GDP constant at zero growth forever',
      ],
      correctIndex: 1,
      explanation: 'Sustainable development balances economic progress, social equity, and ecological preservation across generations.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 7,
    title: '4.8 Measuring development',
    summary:
      'Single indicators like GNI per capita PPP must be paired with composite indices (HDI, IHDI, GII, MPI) to capture real living conditions accurately.',
    concepts: [
      {
        heading: '4.8.1 Single indicators: GNI/capita (PPP), literacy & life expectancy',
        detail:
          'Purchasing Power Parity (PPP) adjusts income for local cost-of-living differences so international comparisons reflect true buying power. Health (infant mortality, life expectancy) and schooling indicators reveal social outcomes.',
      },
      {
        heading: '4.8.2 Composite indices: HDI, IHDI, GII & MPI',
        detail:
          'The Human Development Index (HDI) combines life expectancy, mean/expected years of schooling, and GNI/capita (PPP) on a 0–1 scale. Inequality-Adjusted HDI (IHDI), Gender Inequality Index (GII), and MPI expose hidden disparities.',
      },
    ],
    workedExample: {
      scenario: 'Country A has higher GNI/capita than Country B, yet Country B scores higher on HDI. Explain how.',
      analysis:
        'Country B channels public resources more effectively into universal healthcare and education, yielding longer life expectancy and higher mean years of schooling despite slightly lower average income.',
    },
    markschemeChecklist: [
      'Name all three HDI dimensions exactly: long/healthy life, knowledge (mean + expected schooling), decent standard of living (GNI/capita PPP).',
      'Explain why PPP exchange rates are essential when comparing developing and developed economies.',
    ],
    quickCheck: {
      question: 'Which three components make up the UN Human Development Index (HDI)?',
      options: [
        'Inflation rate, tariff rate, and Gini coefficient',
        'Life expectancy at birth, education (mean/expected years of schooling), and GNI per capita (PPP)',
        'Military spending, stock market value, and total population',
      ],
      correctIndex: 1,
      explanation: 'HDI synthesizes health, education, and PPP-adjusted income into one composite score from 0 to 1.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 8,
    title: '4.9 Barriers to economic growth & development',
    summary:
      'Poverty traps, weak institutions, primary-product dependence, debt overhangs, and gender barriers lock developing regions out of self-sustaining growth.',
    concepts: [
      {
        heading: '4.9.1 Poverty cycle, infrastructure gaps & institutional barriers',
        detail:
          'Low incomes restrict saving and investment, keeping productivity and incomes low (the poverty trap). Weak property rights, corruption, inadequate power/transport networks, and banking exclusion deter entrepreneurship.',
      },
      {
        heading: '4.9.2 International barriers: primary commodity dependence & debt',
        detail:
          'Over-reliance on volatile raw commodities exposes export earnings to sudden crashes and deteriorating terms of trade, while heavy foreign-currency debt drains public budgets away from schools and hospitals.',
      },
      {
        heading: '4.9.3 Social & geographic barriers: gender inequality & climate vulnerability (HL)',
        hlOnly: true,
        detail:
          'Excluding women from education, credit, and land ownership wastes half a nation’s human capital, while landlocked geography, tropical disease burdens, and climate shocks compound development hurdles.',
      },
    ],
    workedExample: {
      scenario: 'Explain how weak formal property rights prevent small farmers from escaping the poverty cycle.',
      analysis:
        'Without legal land titles, farmers cannot pledge land as collateral for bank loans to buy irrigation or higher-yield seeds, trapping productivity at subsistence levels.',
    },
    markschemeChecklist: [
      'Trace the full poverty cycle loop: low income -> low saving -> low investment -> low capital/human capital -> low productivity -> low income.',
      'Separate domestic institutional barriers from international trade/debt barriers.',
    ],
    quickCheck: {
      question: 'Why does heavy reliance on exporting a single unprocessed commodity (like cocoa or copper) hinder stable development?',
      options: [
        'Inelastic PED and PES cause extreme global price volatility, making public budgets and farmer incomes unpredictable.',
        'Primary commodities always have YED greater than +5.',
        'Developed countries never import raw materials.',
      ],
      correctIndex: 0,
      explanation: 'Wild price swings disrupt tax revenues, investment planning, and current-account stability.',
    },
  },
  {
    topicId: 'econ-4',
    subIndex: 9,
    title: '4.10 Economic growth & development strategies',
    summary:
      'Successful development combines export diversification, merit-good investment, responsible FDI, microfinance, institutional reform, and targeted aid.',
    concepts: [
      {
        heading: '4.10.1 Trade strategies: export promotion, diversification & fair trade',
        detail:
          'Diversifying from raw exports into processed manufactures and services stabilizes revenue; import substitution risks sheltered inefficiency; fair trade guarantees minimum prices and community premiums for smallholders.',
      },
      {
        heading: '4.10.2 Market vs. interventionist strategies: FDI, aid, microfinance & institutions',
        detail:
          'FDI brings capital and technology (if profit repatriation and labor standards are governed); microfinance empowers unbanked women entrepreneurs; targeted foreign aid and debt relief complement domestic healthcare/education investments.',
      },
      {
        heading: '4.10.3 Evaluating balanced market + state development pathways (HL)',
        hlOnly: true,
        detail:
          'Purely market-led deregulation often neglects rural infrastructure and equity, while purely state-led planning risks corruption and inefficiency—making transparent institutions blending private enterprise with public merit goods the strongest path.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate microfinance loans as a standalone strategy for national poverty reduction.',
      analysis:
        'Microfinance unlocks grassroots female entrepreneurship and income smoothing, yet small loans alone cannot build highways, power grids, or hospitals—and high interest rates can trap borrowers in debt.',
    },
    markschemeChecklist: [
      'Always evaluate development strategies using balanced synthesis: market incentives + targeted state investment in human capital.',
      'Distinguish humanitarian aid (short-term disaster relief) from development aid (long-term infrastructure/education projects).',
    ],
    quickCheck: {
      question: 'Which strategy most directly reduces a developing country’s vulnerability to raw-commodity price crashes?',
      options: [
        'Diversifying into higher-value manufactured exports, agro-processing, and digital services',
        'Eliminating all investments in secondary education',
        'Fixing export prices permanently above world levels',
      ],
      correctIndex: 0,
      explanation: 'Export diversification spreads risk across goods with higher income elasticity and steadier terms of trade.',
    },
  },
];

export const LESSONS_ECONOMICS = buildSubtopicLessonMap(ECONOMICS_SPECS);

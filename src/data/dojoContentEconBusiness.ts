import type { DojoSubtopicPack } from './dojoContentTypes';

/**
 * RevisionDojo-aligned authentic IBDP teaching packs for Economics & Business Management
 * Covers all 12 Economics subtopics and all 15 Business Management subtopics.
 */
export const DOJO_ECON_BUSINESS: Record<string, DojoSubtopicPack> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // ECONOMICS — 12 Subtopics
  // ═══════════════════════════════════════════════════════════════════════════
  'econ-1-0': {
    learningObjectives: [
      'Distinguish movements along Demand/Supply curves (price changes) from shifts (non-price determinants) and trace price-mechanism adjustment.',
      'Calculate and shade Consumer Surplus, Producer Surplus, and Social (Community) Surplus on a competitive market diagram.',
      'Explain why competitive equilibrium achieves allocative efficiency where Marginal Benefit (MB) = Marginal Cost (MC).',
    ],
    keyDefinitions: [
      { term: 'Allocative Efficiency', definition: 'Resource allocation maximizing social surplus, achieved where P = MC (or MB = MC) so society produces the exact quantity consumers value most.' },
      { term: 'Consumer & Producer Surplus', definition: 'CS = area below Demand and above equilibrium price; PS = area above Supply and below equilibrium price.' },
    ],
    formulasOrFrameworks: [
      { label: 'Linear Demand & Supply Equilibrium (HL)', expression: 'Qd = a − bP  |  Qs = c + dP  |  Set Qd = Qs → P*, Q*  |  CS = ½ × Q* × (P_max − P*)', note: 'Always check axis intercepts (set Q = 0 for P-intercept) before shading CS/PS triangles!' },
    ],
    comparisonTable: {
      title: 'Price Mechanism Functions & Non-Price Shifters',
      headers: ['Mechanism / Curve', 'Key Drivers'],
      rows: [
        ['Signaling & Incentive Functions', 'Shortage → P rises → signals scarcity & incentivizes firms to expand Qs and consumers to contract Qd'],
        ['Demand Shifters (Non-Price)', 'Income (normal vs. inferior), substitutes/complements, tastes, expectations, population'],
        ['Supply Shifters (Non-Price)', 'Input costs, technology, indirect taxes/subsidies, productivity, number of firms'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying a rise in price "shifts the demand curve to the left".', correction: 'Own-price changes cause a MOVEMENT (contraction/expansion) along an unchanged curve; only non-price factors SHIFT curves.' },
      { mistake: 'Omitting axis labels (Price P, Quantity Q) or equilibrium arrows on IB diagrams.', correction: 'Unlabeled or un-shifted diagrams lose up to half of IB AO4 diagram marks.' },
    ],
    extraQuestions: [
      {
        question: 'If Qd = 100 − 2P and Qs = 20 + 2P, what are equilibrium price P* and quantity Q*?',
        options: ['P* = $20, Q* = 60', 'P* = $30, Q* = 40', 'P* = $25, Q* = 50'],
        correctIndex: 0,
        explanation: '100 − 2P = 20 + 2P → 4P = 80 → P* = $20; Q* = 100 − 2(20) = 60 units.',
      },
      {
        question: 'Using the equilibrium P* = $20, Q* = 60 with Demand P-intercept = $50 (Qd = 100 − 2P), what is Consumer Surplus?',
        options: ['$900', '$1,800', '$600'],
        correctIndex: 0,
        explanation: 'CS = ½ × base × height = ½ × 60 × (50 − 20) = 30 × 30 = $900.',
      },
    ],
  },

  'econ-1-1': {
    learningObjectives: [
      'Calculate and interpret PED, YED, and PES using percentage changes and explain their real-world determinants.',
      'Link |PED| to Total Revenue changes when price rises or falls.',
      'Analyze indirect tax incidence (consumer vs. producer burden), subsidy welfare effects, and price ceilings/floors.',
    ],
    keyDefinitions: [
      { term: 'Price Elasticity of Demand (PED)', definition: 'Responsiveness of quantity demanded to a change in price: PED = %ΔQd / %ΔP (inelastic if |PED| < 1; elastic if |PED| > 1).' },
      { term: 'Income Elasticity of Demand (YED)', definition: 'YED = %ΔQd / %ΔY: negative for inferior goods, 0 < YED < 1 for necessities, YED > 1 for luxury/superior goods.' },
    ],
    formulasOrFrameworks: [
      { label: 'Elasticity & Revenue Rules', expression: 'PED = %ΔQd / %ΔP  |  YED = %ΔQd / %ΔY  |  PES = %ΔQs / %ΔP', note: 'If |PED| < 1 (inelastic): ↑P INCREASES Total Revenue. If |PED| > 1 (elastic): ↑P DECREASES Total Revenue!' },
    ],
    comparisonTable: {
      title: 'Elasticity Values & Tax Incidence Rules',
      headers: ['Case', 'Meaning', 'Real-World Example / Policy Effect'],
      rows: [
        ['|PED| < 1 (Inelastic)', 'Few substitutes, addictive, necessity', 'Consumers bear MAJORITY of indirect tax; ↑P raises TR'],
        ['|PED| > 1 (Elastic)', 'Many close substitutes, luxury', 'Producers bear MAJORITY of indirect tax; ↓P raises TR'],
        ['YED < 0', 'Inferior good', 'Demand rises during recessions (e.g., instant noodles, bus travel)'],
        ['Price Ceiling (P_max < P*)', 'Binding maximum price', 'Creates excess demand (shortage), black markets, welfare loss'],
      ],
    },
    commonMistakes: [
      { mistake: 'Drawing a binding price ceiling ABOVE equilibrium price P*.', correction: 'A price ceiling (maximum legal price, e.g., rent control) is ONLY binding when set BELOW P*; a price floor is binding ABOVE P*.' },
      { mistake: 'Claiming indirect taxes always split 50/50 between buyers and sellers.', correction: 'The MORE INELASTIC side of the market absorbs the greater share of an indirect tax.' },
    ],
    extraQuestions: [
      {
        question: 'A coffee shop raises latte prices from $4.00 to $4.40 (+10%) and daily sales drop from 200 to 190 (−5%). What is |PED| and what happens to Total Revenue?',
        options: ['|PED| = 0.5 (inelastic); Total Revenue RISES from $800 to $836.', '|PED| = 2.0 (elastic); Total Revenue falls.', '|PED| = 1.0 (unit); Total Revenue stays unchanged.'],
        correctIndex: 0,
        explanation: '|PED| = 5% / 10% = 0.5 < 1. Because demand is inelastic, raising price increases TR ($4.40 × 190 = $836 > $800).',
      },
      {
        question: 'If a consumer\'s income rises by 8% and their demand for budget frozen meals falls by 4%, what is YED?',
        options: ['−0.5 (inferior good)', '+0.5 (normal necessity)', '−2.0 (luxury good)'],
        correctIndex: 0,
        explanation: 'YED = −4% / +8% = −0.5; negative YED identifies an inferior good.',
      },
    ],
  },

  'econ-1-2': {
    learningObjectives: [
      'Draw and evaluate all four externality diagrams (negative/positive × production/consumption) highlighting welfare loss triangles.',
      'Explain public goods (non-excludable, non-rivalrous → free-rider problem), common pool resources, and asymmetric information.',
      'Compare market-based policies (Pigouvian taxes, cap-and-trade, subsidies) with regulation and government provision.',
    ],
    keyDefinitions: [
      { term: 'Externality', definition: 'Spillover cost or benefit affecting an uninvolved third party, causing MSC ≠ MPC (production) or MSB ≠ MPB (consumption).' },
      { term: 'Common Pool Resource', definition: 'Rivalrous yet non-excludable resource (e.g., ocean fisheries, atmosphere) vulnerable to over-exploitation ("tragedy of the commons").' },
    ],
    formulasOrFrameworks: [
      { label: 'Externality Diagram Arrow Tip', expression: 'Deadweight Welfare Loss triangle ALWAYS points like an arrowhead toward Q_opt (where MSB = MSC)!', note: 'Over-allocation (negative externalities): Q_m > Q_opt. Under-allocation (positive externalities): Q_m < Q_opt.' },
    ],
    comparisonTable: {
      title: 'The Four Externality Market Failures',
      headers: ['Externality Type', 'Diverging Curves', 'Market Outcome vs. Q_opt', 'Classic Corrective Policy'],
      rows: [
        ['Negative Production (pollution)', 'MSC > MPC', 'Overproduction (Q_m > Q_opt)', 'Carbon tax (Pigouvian) or tradable permits'],
        ['Negative Consumption (cigarettes)', 'MPB > MSB', 'Overconsumption (Q_m > Q_opt)', 'Excise tax, age laws, graphic warnings'],
        ['Positive Production (R&D/training)', 'MPC > MSC', 'Underproduction (Q_m < Q_opt)', 'Producer subsidy, state grants'],
        ['Positive Consumption (vaccines)', 'MSB > MPB', 'Underconsumption (Q_m < Q_opt)', 'Subsidy, free state provision, nudges'],
      ],
    },
    commonMistakes: [
      { mistake: 'Drawing a Pigouvian carbon tax shifting the Demand curve instead of Supply (MPC).', correction: 'A tax on polluting producers raises private marginal cost, shifting MPC upward toward MSC.' },
      { mistake: 'Calling public healthcare or education a "pure public good".', correction: 'Healthcare and education are MERIT goods (excludable & rivalrous); pure public goods are streetlights or national defense.' },
    ],
    extraQuestions: [
      {
        question: 'In a market with a negative externality of production (factory air pollution), how do free-market output Q_m and price P_m compare to the social optimum?',
        options: ['Q_m > Q_opt and P_m < P_opt (overproduction and underpricing)', 'Q_m < Q_opt and P_m > P_opt', 'Q_m = Q_opt'],
        correctIndex: 0,
        explanation: 'Firms ignore external pollution costs (MSC > MPC), producing too much at too low a price.',
      },
      {
        question: 'Which two characteristics define a pure public good such as a lighthouse?',
        options: ['Non-excludable and non-rivalrous', 'Excludable and rivalrous', 'Non-excludable and rivalrous'],
        correctIndex: 0,
        explanation: 'Non-excludability triggers the free-rider problem so private markets fail to provide the good.',
      },
    ],
  },

  'econ-2-0': {
    learningObjectives: [
      'Compare Perfect Competition, Monopolistic Competition, Oligopoly, and Monopoly by firm count, barriers to entry, product differentiation, and efficiency (HL).',
      'Draw short-run and long-run equilibrium diagrams showing how free entry eliminates abnormal profit in competitive structures (HL).',
    ],
    keyDefinitions: [
      { term: 'Productive vs. Allocative Efficiency (HL)', definition: 'Productive efficiency occurs at minimum ATC (MC = ATC); allocative efficiency occurs where P = MC. Only long-run Perfect Competition achieves BOTH.' },
      { term: 'Barriers to Entry (HL)', definition: 'Structural, legal, or strategic obstacles (economies of scale, patents, licensing, brand loyalty) preventing new firms from entering an industry and competing away abnormal profits.' },
    ],
    formulasOrFrameworks: [
      { label: 'Market Power Demand Slopes (HL)', expression: 'Perfect Comp: Horizontal D = AR = MR = P  |  Monopoly / Monop Comp: Downward-sloping D = AR with MR twice as steep', note: 'Whenever a firm faces downward-sloping Demand, MR lies strictly BELOW AR.' },
    ],
    comparisonTable: {
      title: 'Four Market Structures Compared (HL)',
      headers: ['Structure', 'Barriers to Entry', 'Long-Run Profit', 'Allocative / Productive Efficiency'],
      rows: [
        ['Perfect Competition', 'None', 'Normal profit only (P = min ATC)', 'Both Allocative (P=MC) & Productive (min ATC)'],
        ['Monopolistic Comp', 'Low', 'Normal profit (excess capacity)', 'Neither — P > MC and Q < Q_min ATC'],
        ['Oligopoly', 'High', 'Abnormal profit possible', 'Neither (but potential dynamic R&D efficiency)'],
        ['Monopoly', 'Very High', 'Persistent abnormal profit', 'Neither (unless Natural Monopoly economies of scale)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Drawing MR = AR for a monopoly or monopolistically competitive firm.', correction: 'Only price-taking perfectly competitive firms have P = AR = MR; downward-sloping AR always has a steeper MR below it.' },
      { mistake: 'Saying monopolies are always harmful without evaluating economies of scale or R&D.', correction: 'In natural monopolies (water grids) or pharma R&D, monopolies can achieve lower ATC or dynamic innovation.' },
    ],
    extraQuestions: [
      {
        question: 'Why can a perfectly competitive firm earn ONLY normal profit in the long run? (HL)',
        options: [
          'Zero barriers to entry allow new firms to enter when abnormal profits exist, shifting market supply right until P falls to minimum ATC.',
          'Governments tax away 100% of profit.',
          'Marginal cost always equals zero.',
        ],
        correctIndex: 0,
        explanation: 'Free entry and exit drive price directly to the break-even minimum of ATC.',
      },
      {
        question: 'Why does a natural monopoly (such as a municipal water pipe network) often result in a single firm?',
        options: [
          'Enormous fixed infrastructure costs mean Long-Run Average Cost falls continuously across the entire market demand.',
          'Water has zero demand.',
          'Perfectly competitive firms have higher barriers to entry.',
        ],
        correctIndex: 0,
        explanation: 'Duplicating pipe networks would split output and raise average costs for every household.',
      },
    ],
  },

  'econ-2-1': {
    learningObjectives: [
      'Apply the profit-maximization condition (MC = MR), revenue maximization (MR = 0), and sales maximization (AR = ATC) on cost/revenue graphs (HL).',
      'Distinguish short-run shut-down price (P < min AVC) from long-run break-even price (P = min ATC) (HL).',
    ],
    keyDefinitions: [
      { term: 'Normal Profit (Zero Economic Profit, HL)', definition: 'Total revenue equals total economic cost (explicit + implicit opportunity costs), occurring where P = ATC.' },
      { term: 'Short-Run Shut-Down Rule (HL)', definition: 'A firm continues operating at a loss as long as P ≥ min AVC (covering variable costs and contributing toward sunk fixed costs); shut down if P < min AVC.' },
    ],
    formulasOrFrameworks: [
      { label: 'Firm Objectives & Cost Rules (HL)', expression: 'Profit Max: MC = MR  |  Revenue Max: MR = 0  |  Break-Even: P = min ATC  |  Shut-Down: P = min AVC', note: 'Read price P from the AR (Demand) curve vertically ABOVE the Q where MC = MR!' },
    ],
    comparisonTable: {
      title: 'Short-Run Operating Decisions (HL)',
      headers: ['Price Relative to Costs', 'Economic Profit', 'Short-Run Decision'],
      rows: [
        ['P > ATC', 'Abnormal (supernormal) profit', 'Produce at MC = MR'],
        ['P = min ATC', 'Normal profit (zero economic profit)', 'Produce (break-even)'],
        ['min AVC ≤ P < ATC', 'Economic loss, but P covers AVC', 'KEEP OPERATING in short run (minimizes loss)'],
        ['P < min AVC', 'Loss exceeds fixed costs', 'SHUT DOWN immediately (Q = 0)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Reading a monopoly\'s price horizontally across from the MC = MR intersection instead of going UP to the Demand (AR) curve.', correction: 'MC = MR determines QUANTITY Q*; ALWAYS project straight UP to the Demand curve to find price P*!' },
      { mistake: 'Claiming a firm making an economic loss must shut down immediately.', correction: 'If P > AVC, operating recovers part of fixed costs that must be paid either way.' },
    ],
    extraQuestions: [
      {
        question: 'A firm has ATC = $15, AVC = $10, and market price P = $12 at MC = MR. What should it do in the short run? (HL)',
        options: [
          'Continue operating in the short run because $12 > $10 (AVC), contributing $2/unit toward fixed costs.',
          'Shut down immediately because P < ATC.',
          'Raise price to $20 as a price taker.',
        ],
        correctIndex: 0,
        explanation: 'Shutting down loses all $5/unit of fixed cost; operating loses only $3/unit ($15 − $12).',
      },
      {
        question: 'At what output does a firm maximize Total Revenue rather than Profit? (HL)',
        options: ['Where MR = 0', 'Where MC = MR', 'Where ATC is minimized'],
        correctIndex: 0,
        explanation: 'Total Revenue rises whenever MR > 0 and peaks precisely where MR = 0 (unitary elasticity |PED| = 1).',
      },
    ],
  },

  'econ-2-2': {
    learningObjectives: [
      'Analyze oligopolistic interdependence using a 2×2 Prisoner\'s Dilemma payoff matrix to identify dominant strategies and Nash equilibrium (HL).',
      'Distinguish formal/tacit collusion (cartels) from non-collusive competition and non-price rivalry (branding, R&D, loyalty).',
    ],
    keyDefinitions: [
      { term: 'Nash Equilibrium (HL)', definition: 'Outcome where neither firm can improve its own payoff by unilaterally changing its strategy, given what its rival chooses.' },
      { term: 'Dominant Strategy (HL)', definition: 'A strategy that yields a strictly better payoff for a player regardless of whichever action the rival takes.' },
    ],
    formulasOrFrameworks: [
      { label: 'Prisoner\'s Dilemma Insight (HL)', expression: 'Joint profit is maximized by Colluding (High Price), yet individual incentive to cheat pushes BOTH firms to Low Price (Nash Eq)!', note: 'This explains why real-world cartels like OPEC are inherently unstable and why oligopolies favor non-price competition.' },
    ],
    comparisonTable: {
      title: 'Collusive vs. Non-Collusive Oligopoly (HL)',
      headers: ['Strategy Type', 'Mechanism', 'Key Risk / Outcome'],
      rows: [
        ['Formal Collusion (Cartel)', 'Explicit price/quota agreement (acts like Monopoly)', 'Illegal in most countries; cheating incentive'],
        ['Tacit Collusion', 'Unspoken price leadership following dominant firm', 'Harder to prosecute; still vulnerable to price wars'],
        ['Non-Price Competition', 'Advertising, product differentiation, R&D, service', 'Preserves margins & builds brand loyalty without destructive price wars'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing the Pareto-optimal collusive cell with the Nash Equilibrium cell in a Prisoner\'s Dilemma.', correction: 'Collusion gives the highest JOINT profit, but (Cheat, Cheat) is the Nash Equilibrium because each firm gains by undercutting alone.' },
      { mistake: 'Assuming formal cartels remain stable indefinitely.', correction: 'Cartels frequently collapse due to secret quota cheating, differing cost structures, and antitrust enforcement.' },
    ],
    extraQuestions: [
      {
        question: 'In a classic pricing Prisoner\'s Dilemma between Firm A and Firm B, why do both firms often end up charging low prices despite earning more if both kept prices high? (HL)',
        options: [
          'Cutting price is each firm\'s dominant strategy to capture rival market share or defend against being undercut.',
          'Low prices always maximize industry profit.',
          'Firms are unaware of each other\'s existence.',
        ],
        correctIndex: 0,
        explanation: 'Individual self-interest without enforceable contracts drives rivals to the lower-profit Nash equilibrium.',
      },
      {
        question: 'Why do oligopolistic smartphone makers compete heavily on cameras, ecosystems, and branding rather than slashing prices?',
        options: [
          'Price cuts are easily matched by rivals (triggering profit-destroying price wars), whereas non-price differentiation builds inelastic brand loyalty.',
          'Consumers ignore product features.',
          'Oligopolies face horizontal demand curves.',
        ],
        correctIndex: 0,
        explanation: 'Non-price competition expands demand and reduces |PED| without sparking retaliatory price cuts.',
      },
    ],
  },

  'econ-3-0': {
    learningObjectives: [
      'Calculate Nominal vs. Real GDP using GDP deflator, CPI inflation rates, and unemployment rates.',
      'Distinguish frictional, structural, seasonal, and cyclical (demand-deficient) unemployment and demand-pull vs. cost-push inflation.',
      'Interpret Lorenz curves and Gini coefficients (0 to 1) to evaluate income inequality.',
    ],
    keyDefinitions: [
      { term: 'Real GDP', definition: 'Total value of final goods and services produced within a country\'s borders in one year, adjusted for inflation (constant base-year prices).' },
      { term: 'Gini Coefficient', definition: 'Area between the 45° line of perfect equality and the Lorenz curve divided by the total triangle under the 45° line (0 = perfect equality, 1 = maximal inequality).' },
    ],
    formulasOrFrameworks: [
      { label: 'Core Macroeconomic Calculations', expression: 'GDP = C + I + G + (X − M)  |  Real GDP = (Nominal / Deflator) × 100  |  Inflation % = [(CPI₂ − CPI₁)/CPI₁] × 100', note: 'Unemployment Rate = (Unemployed / Labor Force) × 100 — exclude discouraged workers & retirees from the labor force!' },
    ],
    comparisonTable: {
      title: 'Types of Unemployment & Policy Remedies',
      headers: ['Unemployment Type', 'Root Cause', 'Appropriate Policy'],
      rows: [
        ['Cyclical (Demand-Deficient)', 'Recession / fall in AD', 'Expansionary fiscal or monetary policy'],
        ['Structural', 'Skills mismatch, automation, geographic immobility', 'Supply-side retraining, education, infrastructure'],
        ['Frictional', 'Temporary transition between jobs', 'Job-matching portals, labor market information'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing *disinflation* (falling rate of inflation, e.g., 6% → 3%) with *deflation* (negative inflation, falling price level).', correction: 'During disinflation, average prices are STILL RISING — just more slowly!' },
      { mistake: 'Using total population instead of the Labor Force as the denominator for the unemployment rate.', correction: 'Divide unemployed by (Employed + Unemployed) = Labor Force.' },
    ],
    extraQuestions: [
      {
        question: 'If a country\'s CPI rises from 120.0 to 126.0 in one year, what is the annual inflation rate?',
        options: ['5.0%', '6.0%', '4.8%'],
        correctIndex: 0,
        explanation: 'Inflation = [(126 − 120) / 120] × 100 = (6 / 120) × 100 = 5.0%.',
      },
      {
        question: 'If a nation\'s Lorenz curve bows FURTHER outward away from the 45° line of equality, what happens to its Gini coefficient?',
        options: ['The Gini coefficient increases toward 1 (greater income inequality).', 'The Gini coefficient falls toward 0.', 'The Gini coefficient remains unchanged.'],
        correctIndex: 0,
        explanation: 'A larger area between the 45° line and Lorenz curve produces a higher Gini coefficient.',
      },
    ],
  },

  'econ-3-1': {
    learningObjectives: [
      'Contrast the vertical Monetarist/New Classical LRAS curve with the 3-section Keynesian AS curve (horizontal, upward-sloping, vertical).',
      'Illustrate inflationary gaps, deflationary (recessionary) gaps, and stagflation using AD–AS diagrams.',
      'Explain how long-run self-correction works in New Classical theory vs. persistent recessionary equilibrium in Keynesian theory.',
    ],
    keyDefinitions: [
      { term: 'Stagflation', definition: 'Simultaneous rise in price level (cost-push inflation) and fall in Real GDP (rising unemployment), caused by a leftward shift in SRAS.' },
      { term: 'Sticky Wages (Keynesian)', definition: 'Downward rigidity of nominal wages due to contracts, minimum wages, and unions, preventing rapid self-correction during recessions.' },
    ],
    formulasOrFrameworks: [
      { label: 'Keynesian AS Three Sections', expression: 'Section 1 (Spare capacity): ↑AD raises Y with ZERO inflation  |  Section 2 (Bottlenecks): ↑Y & ↑PL  |  Section 3 (Y_fe): ↑AD causes PURE inflation', note: 'Always label axes "Average Price Level (PL)" and "Real GDP (Y)" — NEVER "Price" and "Quantity" on macro diagrams!' },
    ],
    comparisonTable: {
      title: 'Monetarist/New Classical vs. Keynesian AS',
      headers: ['Feature', 'Monetarist / New Classical', 'Keynesian'],
      rows: [
        ['Long-Run Curve Shape', 'Vertical LRAS at full employment Y_fe', 'Single curve: horizontal → curved → vertical'],
        ['Recessionary Gap Outcome', 'Falling wages shift SRAS right → self-corrects to Y_fe', 'Wages sticky downward → economy stays stuck below Y_fe'],
        ['Policy Implication', 'Prioritize supply-side & stable money growth', 'Active expansionary fiscal policy needed to restore Y_fe'],
      ],
    },
    commonMistakes: [
      { mistake: 'Labeling macroeconomic AD–AS axes "P" and "Q" instead of "Average Price Level" and "Real GDP".', correction: 'Macro diagrams require Average Price Level (vertical) and Real GDP (horizontal).' },
      { mistake: 'Drawing AD shifting right to explain stagflation.', correction: 'Stagflation comes from an adverse supply shock shifting SRAS LEFT (higher costs like oil spikes).' },
    ],
    extraQuestions: [
      {
        question: 'On the horizontal (spare capacity) section of a Keynesian AS curve, what is the impact of an expansionary fiscal stimulus shifting AD right?',
        options: [
          'Real GDP increases and unemployment falls with little or no upward pressure on the price level.',
          'Pure inflation occurs with zero rise in Real GDP.',
          'Real GDP falls.',
        ],
        correctIndex: 0,
        explanation: 'Abundant idle labor and capital allow firms to expand output without bidding up resource prices.',
      },
      {
        question: 'A sudden global surge in energy and raw-material prices shifts which curve on a Monetarist AD–AS diagram?',
        options: ['SRAS shifts LEFT, raising the price level and reducing Real GDP (stagflation).', 'AD shifts RIGHT.', 'LRAS shifts RIGHT.'],
        correctIndex: 0,
        explanation: 'Higher production input costs shift SRAS left, triggering cost-push inflation and lower output.',
      },
    ],
  },

  'econ-3-2': {
    learningObjectives: [
      'Compare Fiscal Policy (G, T), Monetary Policy (interest rates, OMOs, QE), and Market-Based vs. Interventionist Supply-Side Policies.',
      'Calculate the Keynesian spending multiplier k = 1 / (1 − MPC) = 1 / (MPS + MPT + MPM) and total GDP impact (HL).',
      'Evaluate policy trade-offs including crowding out, time lags, zero lower bound, and equity vs. efficiency.',
    ],
    keyDefinitions: [
      { term: 'Keynesian Multiplier (k, HL)', definition: 'Ratio of final change in Real GDP to an initial autonomous injection (ΔG, ΔI, ΔX): k = 1 / (1 − MPC) = 1 / MPW.' },
      { term: 'Crowding Out', definition: 'Government deficit borrowing raises interest rates, discouraging private sector investment (I) and dampening fiscal stimulus.' },
    ],
    formulasOrFrameworks: [
      { label: 'Keynesian Multiplier Formula (HL)', expression: 'k = 1 / (1 − MPC) = 1 / (MPS + MPT + MPM)   |   ΔY = k × ΔInjection', note: 'The smaller the leakages (savings, taxes, imports), the LARGER the multiplier!' },
    ],
    comparisonTable: {
      title: 'Macroeconomic Policy Toolkit Evaluation',
      headers: ['Policy Type', 'Main Strengths', 'Main Limitations'],
      rows: [
        ['Fiscal Policy (G, T)', 'Directly targets recessionary gaps & specific sectors', 'Implementation time lags, budget deficits, crowding out'],
        ['Monetary Policy (Central Bank)', 'Fast, reversible, politically independent', 'Weak in deep recessions (low confidence / zero lower bound)'],
        ['Supply-Side (Interventionist vs. Market)', 'Shifts LRAS right → non-inflationary growth', 'Long time lags (education); deregulation can widen inequality'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying the central bank controls government spending and income tax.', correction: 'Government (Treasury/Ministry of Finance) runs FISCAL policy; the Central Bank runs MONETARY policy (interest rates & money supply).' },
      { mistake: 'Using MPC instead of (1 − MPC) in the denominator of the multiplier.', correction: 'If MPC = 0.75, k = 1 / (1 − 0.75) = 1 / 0.25 = 4 (NOT 1/0.75!).' },
    ],
    extraQuestions: [
      {
        question: 'In an economy where MPS = 0.10, MPT = 0.15, and MPM = 0.25, the government increases infrastructure spending by $400 million. What is the maximum potential rise in Real GDP? (HL)',
        options: ['$800 million', '$1,600 million', '$200 million'],
        correctIndex: 0,
        explanation: 'Total leakage MPW = 0.10 + 0.15 + 0.25 = 0.50 → k = 1 / 0.50 = 2.0 → ΔY = 2.0 × $400m = $800 million.',
      },
      {
        question: 'Which policy simultaneously shifts AD right in the short run AND shifts LRAS right in the long run?',
        options: [
          'Government investment in public infrastructure, R&D, and workforce education',
          'Raising central bank interest rates',
          'Increasing indirect VAT taxes',
        ],
        correctIndex: 0,
        explanation: 'Public capital/education spending boosts G (AD) immediately while raising productive capacity (LRAS) over time.',
      },
    ],
  },

  'econ-4-0': {
    learningObjectives: [
      'Calculate opportunity costs to distinguish Absolute Advantage from Comparative Advantage (HL) and identify mutually beneficial terms of trade.',
      'Draw and calculate welfare effects of Tariffs, Import Quotas, and Domestic Production Subsidies.',
      'Evaluate arguments for and against protectionism (infant industries, anti-dumping, domestic employment vs. consumer welfare & retaliation).',
    ],
    keyDefinitions: [
      { term: 'Comparative Advantage (HL)', definition: 'Ability of a country to produce a good at a LOWER opportunity cost than a trading partner, enabling gains from specialization even without absolute advantage.' },
      { term: 'Tariff Welfare Loss', definition: 'Two deadweight triangles: inefficient domestic production loss + lost consumer surplus from higher price.' },
    ],
    formulasOrFrameworks: [
      { label: 'Tariff Revenue & Welfare Geometry', expression: 'Tariff Revenue = (P_w + t − P_w) × (Q_imports after tariff)  |  Deadweight Loss = Production Loss + Consumption Loss', note: 'Production subsidies avoid raising consumer price above P_w, eliminating the consumption deadweight loss triangle!' },
    ],
    comparisonTable: {
      title: 'Protectionist Tools Compared',
      headers: ['Tool', 'Domestic Price', 'Government Budget', 'Key Trade-Off'],
      rows: [
        ['Tariff (import tax)', 'Rises to P_w + t', 'Earns tariff revenue', 'Hurts domestic consumers & raises imported input costs'],
        ['Import Quota', 'Rises to P_quota', 'Zero revenue (unless licenses auctioned)', 'Foreign exporters capture quota rents'],
        ['Production Subsidy', 'Stays at P_w', 'Costs taxpayer funds (opportunity cost)', 'Protects consumers from higher prices, still causes inefficient domestic output'],
      ],
    },
    commonMistakes: [
      { mistake: 'Thinking a country with Absolute Advantage in BOTH goods cannot benefit from trade.', correction: 'Comparative advantage depends on RELATIVE opportunity costs; both nations gain whenever opportunity costs differ.' },
      { mistake: 'Drawing a production subsidy shifting the world supply curve instead of DOMESTIC supply right.', correction: 'Subsidies lower domestic firms\' costs, shifting S_domestic right while P_world stays unchanged.' },
    ],
    extraQuestions: [
      {
        question: 'Country A can produce 20 laptops or 40 bicycles; Country B can produce 10 laptops or 30 bicycles. Which country has a comparative advantage in laptops? (HL)',
        options: [
          'Country A (opportunity cost = 2 bicycles per laptop vs. Country B\'s 3 bicycles per laptop)',
          'Country B',
          'Neither country',
        ],
        correctIndex: 0,
        explanation: 'Country A sacrifices fewer bicycles (2 vs. 3) to produce each laptop, giving A comparative advantage in laptops.',
      },
      {
        question: 'Which protectionist instrument leaves the domestic market price unchanged at the world price P_w?',
        options: ['A domestic production subsidy', 'An import tariff', 'An import quota'],
        correctIndex: 0,
        explanation: 'Subsidies expand domestic supply without taxing or restricting imports, keeping consumer prices at P_w.',
      },
    ],
  },

  'econ-4-1': {
    learningObjectives: [
      'Explain appreciation/depreciation in floating exchange rates vs. revaluation/devaluation in fixed/managed regimes.',
      'Construct the Balance of Payments (Current Account, Capital Account, Financial Account summing to zero).',
      'Apply the Marshall–Lerner condition (|PED_x + PED_m| > 1) and the J-curve effect to evaluate currency depreciation (HL).',
    ],
    keyDefinitions: [
      { term: 'Marshall–Lerner Condition (HL)', definition: 'Currency depreciation improves a Current Account deficit ONLY IF the sum of export and import demand elasticities exceeds 1 (|PED_x + PED_m| > 1).' },
      { term: 'J-Curve Effect (HL)', definition: 'Immediately after depreciation, trade elasticities are inelastic (contracts fixed) so the trade deficit WORSENS before improving in the long run as volumes adjust.' },
    ],
    formulasOrFrameworks: [
      { label: 'Balance of Payments Identity', expression: 'Current Account + Capital Account + Financial Account (+ Errors & Omissions) = 0', note: 'A persistent Current Account deficit must be financed by a net Financial Account surplus (FDI, portfolio inflows, or reserve sales).' },
    ],
    comparisonTable: {
      title: 'Exchange Rate Regimes',
      headers: ['Regime', 'How Rate Is Determined', 'Key Advantage & Risk'],
      rows: [
        ['Floating', 'Market supply & demand for currency', 'Automatic BoP adjustment & monetary autonomy; high volatility'],
        ['Fixed (Pegged)', 'Central bank buys/sells forex reserves & adjusts interest rates', 'Trade certainty & low inflation anchor; loses domestic monetary policy & reserve exhaustion risk'],
        ['Managed Float', 'Market forces with occasional central bank intervention', 'Limits extreme swings while preserving flexibility'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using "devaluation" to describe a floating currency falling in market value.', correction: 'Floating currencies APPRECIATE/DEPRECIATE; fixed currencies are REVALUED/DEVALUED by central bank decree.' },
      { mistake: 'Saying higher domestic interest rates depreciate a currency.', correction: 'Higher interest rates attract hot-money financial inflows, increasing demand for the currency and causing APPRECIATION.' },
    ],
    extraQuestions: [
      {
        question: 'If the Bank of England raises UK interest rates relative to the US, what happens to the British pound (£) in a floating exchange rate system?',
        options: [
          'Demand for £ rises due to financial capital inflows, causing the pound to appreciate.',
          'The pound depreciates immediately.',
          'The exchange rate cannot move.',
        ],
        correctIndex: 0,
        explanation: 'Higher yields attract foreign savers who buy £, shifting Demand for £ right and appreciating the pound.',
      },
      {
        question: 'Why does a currency depreciation often WORSEN a country\'s trade balance in the short run (J-curve)? (HL)',
        options: [
          'Import prices jump immediately while existing contracts make short-run |PED_x + PED_m| < 1 before buyers switch quantities.',
          'Exports immediately stop altogether.',
          'Depreciation makes imports cheaper.',
        ],
        correctIndex: 0,
        explanation: 'Inelastic short-run trade volumes raise the import bill faster than export revenue rises.',
      },
    ],
  },

  'econ-4-2': {
    learningObjectives: [
      'Distinguish economic growth (narrow GDP/capita) from multidimensional economic development (HDI, IHDI, MPI, GII).',
      'Diagnose structural barriers to development (poverty cycle, primary-commodity dependence, debt, weak institutions, capital flight).',
      'Evaluate market-oriented vs. interventionist development strategies (trade liberalization, FDI, microfinance, foreign aid, Fairtrade).',
    ],
    keyDefinitions: [
      { term: 'Human Development Index (HDI)', definition: 'Composite index (0 to 1) combining Health (life expectancy), Education (mean & expected years of schooling), and Standard of Living (GNI per capita PPP).' },
      { term: 'Poverty Cycle (Trap)', definition: 'Self-reinforcing loop: low income → low savings → low investment in physical/human capital → low productivity → persistent low income.' },
    ],
    formulasOrFrameworks: [
      { label: 'Development Strategy Evaluation Lens', expression: 'Market-Oriented (FDI, export promotion, microfinance) vs. Interventionist (public health/education, infrastructure, conditional cash transfers)', note: 'Top-band IB essays argue that BOTH complementary market incentives and targeted state human-capital investment are required.' },
    ],
    comparisonTable: {
      title: 'Key Development Indicators',
      headers: ['Indicator', 'What It Captures', 'Key Limitation'],
      rows: [
        ['GNI per capita (PPP)', 'Average purchasing-power income', 'Hides inequality, health, education & sustainability'],
        ['HDI (0–1)', 'Life expectancy + Schooling + GNI/capita (PPP)', 'Ignores income inequality, political freedom & ecology'],
        ['Multidimensional Poverty Index (MPI)', 'Deprivations across health, education & living standards (sanitation, fuel, electricity)', 'Data collection gaps in conflict zones'],
      ],
    },
    commonMistakes: [
      { mistake: 'Treating rapid GDP growth as automatically equivalent to economic development.', correction: 'Growth can bypass the poor or degrade ecosystems; development requires sustained gains in health, education, equity, and freedom.' },
      { mistake: 'Claiming FDI always benefits developing countries without caveats.', correction: 'Evaluate profit repatriation, capital-intensive tech (few local jobs), environmental laxity, and transfer pricing.' },
    ],
    extraQuestions: [
      {
        question: 'Which three dimensions make up the United Nations Human Development Index (HDI)?',
        options: [
          'Life expectancy at birth, mean & expected years of schooling, and GNI per capita (PPP)',
          'Inflation rate, trade balance, and military spending',
          'Gini coefficient, exchange rate, and tax rate',
        ],
        correctIndex: 0,
        explanation: 'HDI aggregates health, education, and PPP-adjusted income into a single score between 0 and 1.',
      },
      {
        question: 'Why does heavy reliance on exporting a single unprocessed primary commodity (e.g., cocoa or copper) hinder economic development?',
        options: [
          'Inelastic supply/demand creates volatile export earnings and deteriorating terms of trade, discouraging long-term investment.',
          'Primary commodities have infinite income elasticity.',
          'Primary exports eliminate the need for infrastructure.',
        ],
        correctIndex: 0,
        explanation: 'Price volatility and low value-added trap commodity exporters in unstable revenue cycles.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BUSINESS MANAGEMENT (2024/2025 SYLLABUS) — 15 Subtopics
  // ═══════════════════════════════════════════════════════════════════════════
  'bm-1-0': {
    learningObjectives: [
      'Compare Sole Traders, Partnerships, Private Limited Companies (Ltd), and Public Limited Companies (PLC) across liability, capital, control, and continuity.',
      'Distinguish For-Profit Social Enterprises (cooperatives, microfinance, B-Corps) from Non-Profit Social Enterprises (NGOs/charities).',
    ],
    keyDefinitions: [
      { term: 'Limited Liability', definition: 'Legal separation between company and owners: shareholders can lose at most the capital they invested, protecting personal assets.' },
      { term: 'Triple Bottom Line', definition: 'Performance framework balancing People (social impact), Planet (environmental sustainability), and Profit (financial viability).' },
    ],
    formulasOrFrameworks: [
      { label: 'Choosing a Legal Entity Framework', expression: 'Evaluate: Liability Risk · Capital Needed · Founder Control · Privacy/Disclosure · Continuity', note: 'In IB case studies, link legal structure directly to the company\'s expansion funding and family-control goals.' },
    ],
    comparisonTable: {
      title: 'Business Entities Comparison',
      headers: ['Entity', 'Liability', 'Share Sale / Capital Access', 'Control & Privacy'],
      rows: [
        ['Sole Trader', 'Unlimited', 'Personal savings / bank loans only', 'Total founder control; private accounts'],
        ['Partnership', 'Unlimited (typically)', 'Pooled partner capital (up to 20 partners)', 'Shared decisions; risk of partner conflict'],
        ['Private Limited (Ltd)', 'Limited', 'Shares sold privately to invited investors', 'Retains founder/family control; no hostile takeover'],
        ['Public Limited (PLC)', 'Limited', 'IPO flotation on stock exchange (huge equity)', 'Public accounts; risk of takeover & short-termism'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying social enterprises do not earn revenue or surplus.', correction: 'For-profit social enterprises earn commercial revenue and reinvest surplus directly into their social/environmental mission.' },
      { mistake: 'Claiming an Ltd sells shares to the general public on the stock exchange.', correction: 'Only PLCs trade on public stock exchanges; Ltd shares require board/shareholder approval.' },
    ],
    extraQuestions: [
      {
        question: 'Which feature is a major disadvantage of converting a family-owned Private Limited Company (Ltd) into a Public Limited Company (PLC)?',
        options: [
          'Founders risk losing strategic control through hostile takeovers and face pressure for short-term dividends.',
          'Shareholders lose limited liability.',
          'The company can no longer raise equity finance.',
        ],
        correctIndex: 0,
        explanation: 'Public share trading opens ownership to outside buyers and mandates transparent financial reporting.',
      },
      {
        question: 'How does a worker cooperative differ from a traditional PLC?',
        options: [
          'It is owned and democratically controlled by its employees (one member, one vote) who share surpluses equitably.',
          'It is owned solely by the national government.',
          'It cannot sell products to consumers.',
        ],
        correctIndex: 0,
        explanation: 'Cooperatives prioritize member welfare and democratic governance over external shareholder maximization.',
      },
    ],
  },

  'bm-1-1': {
    learningObjectives: [
      'Distinguish Vision statements, Mission statements, strategic/tactical objectives, and SMART criteria.',
      'Map internal and external stakeholders and analyze root causes and resolutions of stakeholder conflicts.',
      'Apply SWOT (internal vs. external) and STEEPLE environmental scanning to strategic case decisions.',
    ],
    keyDefinitions: [
      { term: 'Vision vs. Mission', definition: 'Vision outlines long-term future aspiration ("what we want to become"); Mission defines core present purpose ("who we serve and why we exist").' },
      { term: 'STEEPLE Analysis', definition: 'External audit across Social, Technological, Economic, Environmental, Political, Legal, and Ethical forces.' },
    ],
    formulasOrFrameworks: [
      { label: 'SMART Objectives Checklist', expression: 'Specific · Measurable · Achievable · Relevant · Time-bound', note: 'Always rewrite vague goals ("grow sales") into SMART form ("grow EU online sales by 12% within 18 months").' },
    ],
    comparisonTable: {
      title: 'Common IB Stakeholder Conflicts',
      headers: ['Stakeholder Pair', 'Competing Priorities', 'Practical Compromise'],
      rows: [
        ['Shareholders vs. Employees', 'Higher dividends / cost-cutting vs. higher wages & job security', 'Profit-sharing / employee share-ownership schemes'],
        ['Managers vs. Local Community', '24/7 factory expansion vs. noise & emissions', 'Clean filtration tech + local hiring commitments'],
        ['Customers vs. Suppliers', 'Lowest retail prices vs. fair prompt supplier payments', 'Long-term ethical supply contracts + lean waste cuts'],
      ],
    },
    commonMistakes: [
      { mistake: 'Putting external market trends (e.g., rising inflation) under Weaknesses in SWOT.', correction: 'Weaknesses are INTERNAL controllable flaws; external headwinds belong under Threats.' },
      { mistake: 'Listing stakeholders without explaining WHY their interests collide in the specific case.', correction: 'Always name the exact trade-off (e.g., automated checkout raises margins but threatens unionized cashiers).' },
    ],
    extraQuestions: [
      {
        question: 'A new government law mandates 100% recyclable packaging by 2027. Where does this factor belong in SWOT and STEEPLE?',
        options: [
          'External Threat/Opportunity in SWOT; Legal & Environmental in STEEPLE',
          'Internal Weakness in SWOT; Social in STEEPLE',
          'Internal Strength in SWOT; Technological in STEEPLE',
        ],
        correctIndex: 0,
        explanation: 'Legislation originates outside the firm (SWOT external) and falls under Legal/Environmental STEEPLE forces.',
      },
      {
        question: 'Which statement is a properly formulated SMART objective?',
        options: [
          'Increase regional market share from 14% to 18% by December 2027 through three new retail outlets.',
          'Become the happiest and most beloved café brand on Earth.',
          'Improve profitability soon.',
        ],
        correctIndex: 0,
        explanation: 'It is Specific, Measurable (14%→18%), Achievable, Relevant, and Time-bound (Dec 2027).',
      },
    ],
  },

  'bm-1-2': {
    learningObjectives: [
      'Distinguish internal economies of scale (purchasing, technical, financial, managerial, marketing) from diseconomies of scale.',
      'Compare Internal (organic) vs. External growth methods (M&A, takeovers, joint ventures, strategic alliances, franchising).',
      'Evaluate the impact of Multinational Companies (MNCs) on host countries.',
    ],
    keyDefinitions: [
      { term: 'Economies of Scale', definition: 'Reduction in average unit cost as scale of production increases (e.g., bulk-buying discounts, specialized machinery).' },
      { term: 'Joint Venture vs. Strategic Alliance', definition: 'A Joint Venture creates a NEW separate legal entity co-owned by partner firms; a Strategic Alliance shares resources/distribution while partners remain legally independent.' },
    ],
    formulasOrFrameworks: [
      { label: 'Integration Directions', expression: 'Horizontal (competitor, same stage)  |  Forward Vertical (closer to customer)  |  Backward Vertical (supplier)  |  Conglomerate (unrelated)', note: 'Franchising scales brand footprint rapidly using franchisee capital, but risks quality inconsistency.' },
    ],
    comparisonTable: {
      title: 'Internal vs. External Growth',
      headers: ['Dimension', 'Internal (Organic) Growth', 'External (Inorganic) Growth (M&A / JV)'],
      rows: [
        ['Speed & Market Share', 'Gradual, funded by retained profit', 'Rapid market share & instant distribution access'],
        ['Culture & Control', 'Preserves founder culture & lower risk', 'High risk of culture clash & debt burden'],
        ['Key Examples', 'Opening new branches, R&D launches', 'Mergers, acquisitions, joint ventures, franchising'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying economies of scale mean TOTAL costs go down.', correction: 'Total costs rise as output grows — it is AVERAGE COST PER UNIT that falls!' },
      { mistake: 'Confusing a Joint Venture with a Merger.', correction: 'In a JV, both parent companies stay independent and create a third shared venture; in a merger, two firms combine permanently into one.' },
    ],
    extraQuestions: [
      {
        question: 'A coffee roaster acquires a chain of 150 retail cafés to control how its beans are brewed and sold directly to drinkers. What type of integration is this?',
        options: ['Forward vertical integration', 'Backward vertical integration', 'Horizontal integration'],
        correctIndex: 0,
        explanation: 'Moving downstream closer to the final consumer is forward vertical integration.',
      },
      {
        question: 'Which outcome is a classic example of a diseconomy of scale?',
        options: [
          'Slow bureaucratic decision-making and worker alienation raising average unit costs in a sprawling conglomerate.',
          'Negotiating a 15% bulk discount from steel suppliers.',
          'Borrowing at lower bank interest rates due to collateral.',
        ],
        correctIndex: 0,
        explanation: 'Coordination breakdowns and poor communication push average unit costs upward when a firm grows too large.',
      },
    ],
  },

  'bm-2-0': {
    learningObjectives: [
      'Analyze organizational charts using hierarchy levels, chain of command, span of control, delegation, and bureaucracy.',
      'Compare tall/centralized vs. flat/decentralized structures and Charles Handy\'s Shamrock Organization.',
      'Identify formal vs. informal communication channels and barriers to effective communication.',
    ],
    keyDefinitions: [
      { term: 'Span of Control', definition: 'Number of subordinates directly accountable to a single manager (wide span in flat structures; narrow span in tall structures).' },
      { term: 'Delayering', definition: 'Removing one or more layers of middle management to cut overhead costs, shorten chains of command, and speed up communication.' },
    ],
    formulasOrFrameworks: [
      { label: 'Handy\'s Shamrock Organization (3 Leaves)', expression: '1. Core Staff (full-time essential)  ·  2. Contractual Fringe (outsourced specialists)  ·  3. Flexible Workforce (part-time / temporary)', note: 'Lowers fixed wage costs while raising risks of lower loyalty among contingent workers.' },
    ],
    comparisonTable: {
      title: 'Tall vs. Flat Organizational Structures',
      headers: ['Feature', 'Tall Structure', 'Flat Structure'],
      rows: [
        ['Chain of Command', 'Long (slow upward/downward messages)', 'Short (rapid agile communication)'],
        ['Span of Control', 'Narrow (tight supervision)', 'Wide (greater employee autonomy & delegation)'],
        ['Management Overhead', 'Higher managerial salary costs', 'Lower costs; risk of manager overload'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing delegation (assigning authority while retaining accountability) with abdication.', correction: 'Managers delegate tasks to empower staff, but the manager ALWAYS remains ultimately accountable for the result.' },
      { mistake: 'Assuming a flat structure is automatically superior for every business.', correction: 'Very wide spans of control can overwhelm managers and fail where staff are inexperienced or strict safety supervision is required.' },
    ],
    extraQuestions: [
      {
        question: 'When a corporation removes two layers of middle management (delayering), what happens to remaining managers\' span of control?',
        options: [
          'Span of control widens, increasing delegation and autonomy but risking managerial overload.',
          'Span of control narrows.',
          'Chain of command becomes longer.',
        ],
        correctIndex: 0,
        explanation: 'Fewer managerial tiers mean each remaining manager oversees more direct reports.',
      },
      {
        question: 'In Handy\'s Shamrock model, a software firm hiring an external accounting agency for annual tax audits uses which leaf?',
        options: ['The Contractual Fringe', 'The Core Staff', 'The Flexible Workforce'],
        correctIndex: 0,
        explanation: 'Specialized non-core functions contracted out to third-party firms belong to the Contractual Fringe.',
      },
    ],
  },

  'bm-2-1': {
    learningObjectives: [
      'Compare Autocratic, Paternalistic, Democratic, Laissez-Faire, and Situational leadership styles.',
      'Apply motivation theories (Taylor, Maslow, Herzberg Two-Factor, McClelland, Deci & Ryan, Adams Equity, Pink) to diagnose low morale or high turnover.',
      'Evaluate financial rewards (salary, piece-rate, commission, profit-sharing) vs. non-financial rewards (job enrichment, empowerment, teamwork).',
    ],
    keyDefinitions: [
      { term: 'Herzberg\'s Two-Factor Theory', definition: 'Hygiene factors (pay, working conditions, policies) prevent DISSATISFACTION but do not motivate long-term; Motivators (achievement, recognition, responsibility, growth) drive genuine motivation.' },
      { term: 'Job Enrichment vs. Job Enlargement', definition: 'Enrichment adds vertical responsibility and autonomy (motivating); Enlargement merely adds more horizontal tasks of the same skill level.' },
    ],
    formulasOrFrameworks: [
      { label: 'Daniel Pink\'s Intrinsic Motivation Triad', expression: 'Autonomy (self-direction) + Mastery (skill growth) + Purpose (meaningful mission)', note: 'Crucial for creative/knowledge workers where Taylor\'s piece-rate pay backfires!' },
    ],
    comparisonTable: {
      title: 'Leadership Styles & Optimal Contexts',
      headers: ['Style', 'Decision Making', 'Best Used When...'],
      rows: [
        ['Autocratic', 'Top-down, zero consultation', 'Urgent crises, unskilled/new workers, strict safety protocols'],
        ['Democratic', 'Consults team & values input', 'Skilled staff, creative problem-solving, building buy-in'],
        ['Laissez-Faire', 'Minimal interference; high autonomy', 'Highly self-motivated experts (R&D scientists, senior designers)'],
        ['Situational', 'Adapts style to task & team maturity', 'Dynamic businesses facing shifting operational demands'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying higher base salary is a Herzberg "Motivator".', correction: 'In Herzberg\'s model, base pay and job security are HYGIENE factors — improving them removes dissatisfaction ("movement"), while true motivation requires achievement, autonomy, and growth.' },
      { mistake: 'Claiming Democratic leadership is always best in every scenario.', correction: 'During emergencies, tight deadlines, or with untrained workers, decisive Autocratic leadership prevents costly paralysis.' },
    ],
    extraQuestions: [
      {
        question: 'According to Herzberg\'s Two-Factor Theory, upgrading office air conditioning and raising base salaries slightly will primarily:',
        options: [
          'Remove employee dissatisfaction (hygiene factors) without necessarily generating long-term intrinsic motivation.',
          'Guarantee maximum creativity and loyalty.',
          'Act as job enrichment.',
        ],
        correctIndex: 0,
        explanation: 'Working conditions and base pay are hygiene factors; motivators come from meaningful work and recognition.',
      },
      {
        question: 'Which motivation theorist emphasized dividing work into standardized tasks paid strictly by piece-rate output?',
        options: ['Frederick Taylor (Scientific Management)', 'Abraham Maslow', 'Daniel Pink'],
        correctIndex: 0,
        explanation: 'Taylor viewed workers primarily as motivated by economic reward tied to measurable unit output.',
      },
    ],
  },

  'bm-2-2': {
    learningObjectives: [
      'Classify corporate cultures using Charles Handy\'s Four Gods of Management (Power, Role, Task, Person) and diagnose culture clashes during M&A (HL).',
      'Compare employer vs. employee industrial dispute tactics (strikes, work-to-rule, lockouts) and resolution mechanisms (collective bargaining, conciliation, arbitration) (HL).',
    ],
    keyDefinitions: [
      { term: 'Culture Clash (HL)', definition: 'Conflict arising when two organizations with incompatible norms/values merge (e.g., an informal startup Task culture acquired by a bureaucratic Role conglomerate).' },
      { term: 'Conciliation vs. Arbitration (HL)', definition: 'Conciliation uses a neutral mediator to facilitate voluntary agreement; Arbitration empowers an independent third party to impose a legally BINDING ruling.' },
    ],
    formulasOrFrameworks: [
      { label: 'Handy\'s Four Organizational Cultures (HL)', expression: 'Power (Spider web, central founder) · Role (Greek temple, bureaucracy) · Task (Matrix/net, project teams) · Person (Cluster of autonomous experts)', note: 'Match the culture to industry speed: tech/consulting thrives on Task; government/banks lean toward Role.' },
    ],
    comparisonTable: {
      title: 'Industrial Conflict Resolution Ladder (HL)',
      headers: ['Method', 'Third Party Involved?', 'Legally Binding?'],
      rows: [
        ['Collective Bargaining', 'No (union & management directly)', 'Agreement signed voluntarily'],
        ['Conciliation / Mediation', 'Yes (neutral facilitator)', 'No — parties must mutually agree'],
        ['Arbitration', 'Yes (independent arbitrator)', 'YES — final decision is binding on both sides'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing conciliation (non-binding guidance) with arbitration (binding ruling).', correction: 'Think "Arbitrator = Judge": arbitration delivers a binding decision when talks deadlock.' },
      { mistake: 'Assuming a Role culture is inherently dysfunctional.', correction: 'Role cultures deliver high predictability, legal compliance, and efficiency in stable regulated industries like banking or aviation.' },
    ],
    extraQuestions: [
      {
        question: 'A small law firm exists primarily to provide office infrastructure so its elite individual barristers can pursue their own independent cases. Which Handy culture is this? (HL)',
        options: ['Person culture', 'Role culture', 'Power culture'],
        correctIndex: 0,
        explanation: 'In a Person culture, the organization serves the autonomy and prestige of its individual specialist members.',
      },
      {
        question: 'When railway union negotiations deadlock and both sides agree to accept whatever final wage settlement an independent panel decides, which method is used? (HL)',
        options: ['Arbitration', 'Work-to-rule', 'Lockout'],
        correctIndex: 0,
        explanation: 'Agreeing in advance to abide by an independent third party\'s binding ruling is arbitration.',
      },
    ],
  },

  'bm-3-0': {
    learningObjectives: [
      'Select appropriate internal vs. external sources of finance (retained profit, share capital, loans, venture capital, crowdfunding, leasing).',
      'Construct Profit & Loss Accounts and Balance Sheets (including straight-line vs. units-of-production depreciation, HL).',
      'Calculate and evaluate GPM, NPM, ROCE, Current Ratio, and Acid-Test Ratio.',
    ],
    keyDefinitions: [
      { term: 'Gross vs. Net Profit Margin', definition: 'GPM = (Gross Profit / Sales) × 100 measures direct production efficiency; NPM = (Profit before interest & tax / Sales) × 100 reflects overhead control.' },
      { term: 'Acid-Test (Quick) Ratio', definition: '(Current Assets − Stock) / Current Liabilities; strips out slow-moving inventory to test immediate liquidity (benchmark ~1:1).' },
    ],
    formulasOrFrameworks: [
      { label: 'IB Core Financial Ratios', expression: 'GPM = (GP/Rev)×100  |  NPM = (NP/Rev)×100  |  ROCE = (PBIT / Capital Employed)×100  |  Current = CA / CL  |  Acid Test = (CA − Stock)/CL', note: 'Capital Employed = Non-Current Liabilities + Total Equity (equals Total Assets − Current Liabilities).' },
    ],
    comparisonTable: {
      title: 'Profitability vs. Liquidity Ratios',
      headers: ['Ratio', 'Healthy Benchmark', 'How to Improve'],
      rows: [
        ['Gross Profit Margin (GPM)', 'Higher is better (industry-specific)', 'Raise selling price or negotiate cheaper direct materials (COGS)'],
        ['ROCE', 'Must exceed bank savings/loan interest rate', 'Boost PBIT or divest underperforming idle assets'],
        ['Current Ratio', '1.5 : 1 to 2.0 : 1', 'Convert short-term overdrafts to long-term loans; speed up debtor collection'],
        ['Acid-Test Ratio', '≈ 1.0 : 1 (avoid < 0.8)', 'Avoid over-holding perishable/obsolete inventory'],
      ],
    },
    commonMistakes: [
      { mistake: 'Assuming a Current Ratio of 5:1 is ideal.', correction: 'An excessively high Current Ratio signals idle cash or bloated unsold inventory that isn\'t earning productive returns!' },
      { mistake: 'Leaving out the minus-stock step in the Acid-Test Ratio.', correction: 'Always subtract inventory/stock from Current Assets before dividing by Current Liabilities.' },
    ],
    extraQuestions: [
      {
        question: 'A retailer has Current Assets = $120,000 (including $45,000 inventory) and Current Liabilities = $75,000. What is its Acid-Test Ratio?',
        options: ['1.00 : 1', '1.60 : 1', '0.60 : 1'],
        correctIndex: 0,
        explanation: 'Acid-Test = ($120,000 − $45,000) / $75,000 = $75,000 / $75,000 = 1.00 : 1.',
      },
      {
        question: 'A business earns $500,000 revenue, $300,000 COGS, and $120,000 operating expenses. What is its Gross Profit Margin (GPM)?',
        options: ['40%', '16%', '60%'],
        correctIndex: 0,
        explanation: 'Gross Profit = $500k − $300k = $200k. GPM = ($200k / $500k) × 100 = 40%.',
      },
    ],
  },

  'bm-3-1': {
    learningObjectives: [
      'Construct and interpret monthly Cash Flow Forecasts (opening balance, net cash flow, closing balance) and distinguish profit from cash flow.',
      'Calculate Break-Even Quantity (BEQ), Margin of Safety, and Target Profit Output and interpret break-even charts.',
      'Propose practical remedies for cash-flow shortfalls (overdrafts, debt factoring, trade credit terms, sale-and-leaseback).',
    ],
    keyDefinitions: [
      { term: 'Contribution per Unit', definition: 'Selling Price minus Variable Cost per unit (P − VC); the amount each unit sold contributes toward covering Fixed Costs and generating profit.' },
      { term: 'Margin of Safety', definition: 'Current (or forecast) Output minus Break-Even Quantity — the buffer by which sales can drop before the firm enters a loss.' },
    ],
    formulasOrFrameworks: [
      { label: 'Cash Flow & Break-Even Equations', expression: 'Closing Balance = Opening + (Inflows − Outflows)  |  BEQ = Fixed Costs / (P − VC)  |  Target Profit Q = (FC + Target Profit) / (P − VC)', note: 'A profitable company CAN still go bankrupt if customers pay on 90-day credit while rent and wages are due today!' },
    ],
    comparisonTable: {
      title: 'Fixing Cash-Flow Deficits',
      headers: ['Strategy', 'Cash Impact', 'Drawback to Evaluate'],
      rows: [
        ['Bank Overdraft', 'Instant short-term working capital buffer', 'High variable interest; bank can call it in on demand'],
        ['Tighten Debtor Credit (60 → 30 days)', 'Accelerates cash inflows', 'May drive credit-dependent B2B customers to rivals'],
        ['Negotiate Longer Supplier Credit', 'Delays cash outflows', 'Loses early-payment discounts or strains supplier trust'],
        ['Debt Factoring', 'Immediate ~80–85% cash on invoices', 'Factor keeps fee (15–20% cut in margin)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Forgetting that Month 1 Closing Balance becomes Month 2 Opening Balance.', correction: 'Always carry the exact closing balance (including negative brackets!) straight to next month\'s opening row.' },
      { mistake: 'Dividing Fixed Costs by Selling Price instead of Unit Contribution (P − VC).', correction: 'BEQ = FC / (P − VC); every unit also incurs variable cost!' },
    ],
    extraQuestions: [
      {
        question: 'A bakery has monthly fixed costs of $18,000, sells cakes at $45 each, and incurs $15 variable cost per cake. How many cakes must it sell to earn $6,000 profit?',
        options: ['800 cakes', '600 cakes', '400 cakes'],
        correctIndex: 0,
        explanation: 'Unit contribution = $45 − $15 = $30. Target Q = ($18,000 + $6,000) / $30 = $24,000 / $30 = 800 cakes.',
      },
      {
        question: 'How can a rapidly growing, profitable business run out of cash (overtrading)?',
        options: [
          'It pays upfront for extra inventory and staff while B2B customers take 60–90 days to settle credit invoices.',
          'Profit and cash inflows are always legally identical.',
          'Depreciation drains cash from the bank account.',
        ],
        correctIndex: 0,
        explanation: 'Timing lags between cash outflows (production) and credit inflows (receivables) trigger liquidity crunches.',
      },
    ],
  },

  'bm-3-2': {
    learningObjectives: [
      'Calculate and evaluate Investment Appraisal metrics: Payback Period, Average Rate of Return (ARR), and Net Present Value (NPV, HL).',
      'Construct variance tables distinguishing Favorable (F) from Adverse (A) cost and revenue variances (HL).',
    ],
    keyDefinitions: [
      { term: 'Net Present Value (NPV, HL)', definition: 'Sum of discounted future net cash flows minus initial capital outlay; accounts for the time value of money (inflation & opportunity cost).' },
      { term: 'Favorable vs. Adverse Variance (HL)', definition: 'Favorable (F) increases profit (higher revenue OR lower cost than budget); Adverse (A) decreases profit (lower revenue OR higher cost).' },
    ],
    formulasOrFrameworks: [
      { label: 'Investment Appraisal Equations', expression: 'ARR (%) = [(Total Net Return − Initial Cost) / Years] / Initial Cost × 100  |  NPV = Σ (Cash Flow_t × Discount Factor_t) − Initial Outlay', note: 'Never just pick the highest ARR/NPV — weigh qualitative factors (risk, brand alignment, employee training, cash liquidity)!' },
    ],
    comparisonTable: {
      title: 'Payback vs. ARR vs. NPV',
      headers: ['Method', 'Key Strength', 'Key Weakness'],
      rows: [
        ['Payback Period', 'Simple; prioritizes quick cash recovery & lower risk', 'Ignores cash flows AFTER payback and time value of money'],
        ['ARR (%)', 'Measures overall profitability across full project life', 'Ignores timing of cash flows (time value of money)'],
        ['NPV (HL)', 'Discounts future cash flows for inflation & opportunity cost', 'Sensitive to chosen discount rate; harder to explain to non-finance managers'],
      ],
    },
    commonMistakes: [
      { mistake: 'Labeling actual costs BELOW budget as an "Adverse" variance just because actual < budget.', correction: 'Think PROFIT IMPACT: spending LESS than budgeted is FAVORABLE (F) because it boosts profit!' },
      { mistake: 'Forgetting to subtract the initial capital cost when computing Total Net Profit for ARR or NPV.', correction: 'Both ARR numerator and NPV MUST subtract the initial investment outlay.' },
    ],
    extraQuestions: [
      {
        question: 'A $100,000 machine generates $40,000 net cash flow per year for 4 years ($160,000 total). What are its Payback Period and ARR?',
        options: ['Payback = 2 years 6 months; ARR = 15%', 'Payback = 2 years; ARR = 40%', 'Payback = 4 years; ARR = 60%'],
        correctIndex: 0,
        explanation: 'Payback = 100/40 = 2.5 years (2 yr 6 mo). Total profit = $160k − $100k = $60k → avg annual profit = $15k → ARR = 15/100 = 15%.',
      },
      {
        question: 'A restaurant budgeted $14,000 for food ingredients in June, and actual spending came in at $12,800. What is the variance?',
        options: ['$1,200 Favorable (F)', '$1,200 Adverse (A)', '$12,800 Favorable (F)'],
        correctIndex: 0,
        explanation: 'Lower-than-budgeted cost increases profit by $1,200 → Favorable (F).',
      },
    ],
  },

  'bm-4-0': {
    learningObjectives: [
      'Contrast market orientation (customer-led) vs. product orientation (innovation-led) and calculate market share and market growth.',
      'Apply segmentation (demographic, geographic, psychographic), targeting, and positioning (perception maps).',
      'Calculate moving averages to identify sales trends and seasonal variation for sales forecasting (HL).',
    ],
    keyDefinitions: [
      { term: 'Unique Selling Point (USP)', definition: 'Distinctive product or service attribute differentiating a brand from rivals and justifying customer loyalty or premium pricing.' },
      { term: 'Market Share (%)', definition: '(Firm\'s Sales / Total Industry Sales) × 100 — tracks competitive strength relative to rivals.' },
    ],
    formulasOrFrameworks: [
      { label: 'Market Share & Growth Calculations', expression: 'Market Share = (Firm Sales / Total Market Sales) × 100  |  Market Growth = [(Sales₂ − Sales₁) / Sales₁] × 100', note: 'A firm can grow revenue by 8% yet LOSE market share if the overall industry grew by 15%!' },
    ],
    comparisonTable: {
      title: 'Niche vs. Mass Marketing',
      headers: ['Dimension', 'Niche Marketing', 'Mass Marketing'],
      rows: [
        ['Target Audience', 'Narrow, specialized segment with distinct needs', 'Broad market with standardized appeal'],
        ['Pricing & Margin', 'Higher profit margins, less direct competition', 'Lower margins reliant on high volume & economies of scale'],
        ['Key Risk', 'Vulnerable if niche tastes shift or big rival enters', 'Fierce price competition and high promotional spend'],
      ],
    },
    commonMistakes: [
      { mistake: 'Equating higher sales revenue automatically with higher market share.', correction: 'Always compare firm growth rate against total market growth rate.' },
      { mistake: 'Treating moving-average sales forecasts as guaranteed predictions.', correction: 'Time-series extrapolation assumes past trends continue and cannot foresee disruptive rivals, shocks, or sudden regulation.' },
    ],
    extraQuestions: [
      {
        question: 'A skincare brand\'s annual sales rise from $10M to $11M (+10%), while total industry sales jump from $100M to $125M (+25%). What happened to its market share?',
        options: ['Market share FELL from 10.0% to 8.8%.', 'Market share rose to 11.0%.', 'Market share stayed at 10%.'],
        correctIndex: 0,
        explanation: 'New share = $11M / $125M = 8.8%, down from $10M / $100M = 10.0%.',
      },
      {
        question: 'Why do businesses smooth quarterly sales data using 4-point centered moving averages? (HL)',
        options: [
          'To strip out predictable seasonal peaks/troughs and reveal the underlying long-term sales trend.',
          'To hide declining profits from auditors.',
          'To calculate break-even output.',
        ],
        correctIndex: 0,
        explanation: 'Averaging across all four quarters removes seasonal distortion so managers can extrapolate the true trend.',
      },
    ],
  },

  'bm-4-1': {
    learningObjectives: [
      'Compare Primary (field) research (surveys, interviews, focus groups, observations) vs. Secondary (desk) research (reports, census, media).',
      'Distinguish Quantitative vs. Qualitative data and evaluate sampling methods (quota, random, stratified, cluster, snowballing, convenience).',
    ],
    keyDefinitions: [
      { term: 'Stratified Sampling', definition: 'Dividing the target population into key subgroups (strata, e.g., age brackets) and sampling randomly in exact proportion to population share.' },
      { term: 'Sampling Bias', definition: 'Systematic distortion when the chosen sample fails to represent the target market (e.g., surveying only shoppers outside a luxury mall).' },
    ],
    formulasOrFrameworks: [
      { label: 'Research Design Trade-Off', expression: 'Primary = Tailored & up-to-date (but costly & slow)  |  Secondary = Fast & cheap (but potentially outdated & available to rivals)', note: 'Best practice: conduct secondary desk research FIRST to frame hypotheses, then targeted primary research!' },
    ],
    comparisonTable: {
      title: 'Sampling Methods Evaluation',
      headers: ['Method', 'Strength', 'Weakness'],
      rows: [
        ['Random', 'Every member has equal chance → minimizes bias', 'Requires full sampling frame; small sample may skew'],
        ['Stratified', 'Accurately reflects exact population proportions', 'Slow and costly to classify population first'],
        ['Convenience', 'Fastest and cheapest to collect', 'High selection bias; poor generalizability'],
        ['Snowballing', 'Reaches hard-to-find niche groups via referrals', 'Socially clustered → unrepresentative'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying focus groups yield statistically generalizable quantitative percentages.', correction: 'Focus groups provide rich QUALITATIVE insights ("why" customers feel a certain way), NOT large-sample statistics.' },
      { mistake: 'Treating convenience sampling as unbiased random sampling.', correction: 'Interviewing whoever walks past skews demographics and introduces severe selection bias.' },
    ],
    extraQuestions: [
      {
        question: 'A university café wants feedback reflecting its exact student mix (60% undergraduates, 30% postgraduates, 10% faculty). Which sampling method is best?',
        options: ['Stratified sampling', 'Convenience sampling', 'Snowball sampling'],
        correctIndex: 0,
        explanation: 'Stratified sampling ensures every subgroup is represented in exact proportion to the overall population.',
      },
      {
        question: 'What is a key limitation of relying solely on secondary market research before launching a brand-new product category?',
        options: [
          'Existing reports may be outdated, not tailored to the specific product, and equally accessible to competitors.',
          'Secondary data is always more expensive than primary field trials.',
          'Secondary data cannot contain numbers.',
        ],
        correctIndex: 0,
        explanation: 'Desk research lacks proprietary specificity for genuinely novel launches.',
      },
    ],
  },

  'bm-4-2': {
    learningObjectives: [
      'Apply the Extended Marketing Mix (7 Ps: Product, Price, Place, Promotion, People, Processes, Physical Evidence) to goods and service firms.',
      'Manage the Product Life Cycle (PLC) with extension strategies and map portfolios using the Boston Consulting Group (BCG) Matrix.',
      'Select pricing strategies (penetration, price skimming, cost-plus, loss leader, competitive, dynamic pricing).',
    ],
    keyDefinitions: [
      { term: 'BCG Matrix', definition: 'Portfolio tool classifying products by Market Growth & Market Share: Stars (high/high), Cash Cows (low growth/high share), Question Marks (high/low), Dogs (low/low).' },
      { term: 'Price Skimming vs. Penetration', definition: 'Skimming launches high to recoup R&D from early adopters (e.g., flagship tech); Penetration launches low to capture mass share quickly.' },
    ],
    formulasOrFrameworks: [
      { label: 'Service Marketing Extra 3 Ps', expression: 'People (staff skill/attitude) · Processes (delivery speed & UX) · Physical Evidence (tangible venue, packaging, website)', note: 'Always evaluate whether all 7 Ps are internally CONSISTENT (e.g., luxury skimming price requires premium Place & Physical Evidence!).' },
    ],
    comparisonTable: {
      title: 'BCG Matrix Strategic Cash Flow',
      headers: ['Quadrant', 'Market Growth / Share', 'Recommended Strategy'],
      rows: [
        ['Cash Cows', 'Low Growth / High Share', 'Harvest steady surplus cash to fund Stars & Question Marks'],
        ['Stars', 'High Growth / High Share', 'Invest heavily to defend share until market matures into Cash Cow'],
        ['Question Marks', 'High Growth / Low Share', 'Selectively invest to build share OR divest'],
        ['Dogs', 'Low Growth / Low Share', 'Phase out, reposition into niche, or divest'],
      ],
    },
    commonMistakes: [
      { mistake: 'Forgetting the extra 3 Ps (People, Processes, Physical Evidence) on service-sector IB case studies (hotels, airlines, clinics).', correction: 'Services are intangible, so People, Processes, and Physical Evidence drive customer perception.' },
      { mistake: 'Recommending price skimming for an undifferentiated commodity with many close substitutes.', correction: 'Skimming only works with strong IP, USP, or brand prestige — otherwise elastic demand sends buyers straight to cheaper rivals.' },
    ],
    extraQuestions: [
      {
        question: 'In the BCG Matrix, how should a conglomerate use surplus cash generated by its mature "Cash Cow" products?',
        options: [
          'Reinvest it into growing "Stars" and high-potential "Question Marks" to secure future revenue.',
          'Spend it exclusively on declining "Dogs".',
          'Discontinue the Cash Cows immediately.',
        ],
        correctIndex: 0,
        explanation: 'Balanced portfolios milk Cash Cows to finance tomorrow\'s growth leaders.',
      },
      {
        question: 'A luxury watchmaker launches a patented tourbillon timepiece at $18,000 before releasing more affordable models two years later. Which pricing strategy is this?',
        options: ['Price skimming', 'Penetration pricing', 'Loss-leader pricing'],
        correctIndex: 0,
        explanation: 'Price skimming maximizes margin from price-inelastic early adopters and recovers R&D quickly.',
      },
    ],
  },

  'bm-5-0': {
    learningObjectives: [
      'Compare Job, Batch, Mass/Flow, and Mass Customization/Cellular production methods.',
      'Apply Lean Production principles (Kaizen, Just-in-Time [JIT], Kanban, Andon, Cradle-to-Cradle) to cut waste and boost efficiency.',
    ],
    keyDefinitions: [
      { term: 'Just-in-Time (JIT)', definition: 'Lean inventory system receiving components exactly when needed on the line, slashing storage/obsolescence costs while creating high vulnerability to supply-chain delays.' },
      { term: 'Kaizen', definition: 'Japanese philosophy of continuous, incremental everyday improvements initiated by frontline workers.' },
    ],
    formulasOrFrameworks: [
      { label: 'Capacity Utilization & Productivity', expression: 'Capacity Utilization (%) = (Actual Output / Max Productive Capacity) × 100  |  Labor Productivity = Output / Workers', note: 'Running at 99% capacity looks efficient but leaves zero buffer for maintenance or rush orders!' },
    ],
    comparisonTable: {
      title: 'Production Methods Trade-Offs',
      headers: ['Method', 'Customization', 'Unit Cost', 'Example'],
      rows: [
        ['Job Production', 'Highest (one-off bespoke)', 'Highest', 'Custom wedding gown, bespoke yacht'],
        ['Batch Production', 'Moderate (grouped runs)', 'Moderate', 'Artisan bakery loaves, seasonal clothing lines'],
        ['Mass / Flow Production', 'Low (standardized)', 'Lowest (economies of scale)', 'Bottled beverages, standard car chassis'],
        ['Mass Customization', 'High (modular options)', 'Low–Moderate', 'Build-to-order laptops & custom sneakers'],
      ],
    },
    commonMistakes: [
      { mistake: 'Recommending JIT for a business with unreliable overseas suppliers without noting stockout risk.', correction: 'JIT requires rock-solid supplier reliability, accurate demand forecasting, and smooth logistics; otherwise Just-in-Case (JIC) buffer stock is safer.' },
      { mistake: 'Equating 100% capacity utilization with optimal performance.', correction: 'Running at full capacity leaves zero slack for urgent orders, equipment maintenance, or staff fatigue, risking quality breakdowns.' },
    ],
    extraQuestions: [
      {
        question: 'What is the primary operational risk of switching from Just-in-Case (JIC) to Just-in-Time (JIT) inventory management?',
        options: [
          'Zero buffer stock means any supplier strike, port delay, or sudden demand spike can halt production immediately.',
          'Warehouse storage costs double.',
          'Workers can no longer suggest Kaizen improvements.',
        ],
        correctIndex: 0,
        explanation: 'Eliminating buffer inventory saves holding costs at the price of supply-chain fragility.',
      },
      {
        question: 'Which production method lets a bakery switch ovens from sourdough loaves in the morning to cinnamon rolls in the afternoon?',
        options: ['Batch production', 'Mass/flow production', 'Job production'],
        correctIndex: 0,
        explanation: 'Batch production manufactures identical groups before resetting equipment for the next batch.',
      },
    ],
  },

  'bm-5-1': {
    learningObjectives: [
      'Evaluate quantitative and qualitative location factors (proximity to market/materials, labor costs, infrastructure, clustering, taxes).',
      'Compare outsourcing/offshoring vs. reshoring/insourcing and apply Make-or-Buy cost analysis (HL).',
      'Contrast Crisis Management (reactive) with Contingency Planning (proactive) across transparency, speed, and control (HL).',
    ],
    keyDefinitions: [
      { term: 'Make-or-Buy Analysis (HL)', definition: 'Comparing Cost to Make (FC + VC × Q) against Cost to Buy (Price × Q) alongside quality control, IP protection, and spare capacity.' },
      { term: 'Reshoring', definition: 'Bringing previously offshored production back to the firm\'s home country due to rising overseas wages, automation, supply delays, or quality/ESG concerns.' },
    ],
    formulasOrFrameworks: [
      { label: 'Make vs. Buy Quantitative Formula (HL)', expression: 'Cost to Make (CTM) = FC + (VC × Q)  |  Cost to Buy (CTB) = Supplier Price × Q', note: 'Choose cheaper option quantitatively, THEN evaluate qualitative risks (supplier reliability, brand ethics, IP leaks).' },
    ],
    comparisonTable: {
      title: 'Crisis Management vs. Contingency Planning (HL)',
      headers: ['Dimension', 'Contingency Planning (Before)', 'Crisis Management (During)'],
      rows: [
        ['Timing', 'Proactive preparation before disaster hits', 'Reactive emergency execution during a crisis'],
        ['Core Actions', 'Risk audits, backup servers, PR drills, insurance', 'Rapid transparent communication, recalls, leadership control'],
        ['Cost vs. Value', 'Upfront time/money even if crisis never happens', 'Limits reputational damage and legal liability when crisis strikes'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using "outsourcing" and "offshoring" as exact synonyms.', correction: 'Outsourcing contracts work to an EXTERNAL company (domestically or abroad); offshoring relocates operations OVERSEAS (in-house or outsourced).' },
      { mistake: 'Making a Make-or-Buy recommendation purely on lowest dollar cost.', correction: 'Always balance quantitative savings against qualitative risks like quality control, intellectual property security, and supplier reliability.' },
    ],
    extraQuestions: [
      {
        question: 'A firm needs 5,000 components. Making in-house costs $20,000 fixed + $6/unit variable; buying externally costs $9/unit. Which option is cheaper and by how much? (HL)',
        options: ['Buying externally is cheaper by $5,000 ($45,000 vs. $50,000).', 'Making in-house is cheaper by $5,000.', 'Both cost the exact same.'],
        correctIndex: 0,
        explanation: 'CTM = 20,000 + (6 × 5,000) = $50,000; CTB = 9 × 5,000 = $45,000 → Buying saves $5,000.',
      },
      {
        question: 'Why are some European and North American manufacturers reshoring factories once located overseas?',
        options: [
          'Automation narrows wage gaps while reshoring shortens supply chains, lowers shipping emissions, and improves quality oversight.',
          'Overseas shipping has become instantaneous and free.',
          'Domestic consumers dislike locally made goods.',
        ],
        correctIndex: 0,
        explanation: 'Reshoring reduces lead times, geopolitical supply risk, and carbon footprint.',
      },
    ],
  },

  'bm-5-2': {
    learningObjectives: [
      'Distinguish Quality Control (reactive inspection) from Quality Assurance & Total Quality Management (proactive company-wide culture).',
      'Construct Critical Path Analysis (CPA) network diagrams (EST, LFT, Float, Critical Path) to manage projects on time (HL).',
      'Evaluate Research & Development (R&D), intellectual property protection (patents, copyrights, trademarks), and incremental vs. disruptive innovation (HL).',
    ],
    keyDefinitions: [
      { term: 'Critical Path (HL)', definition: 'Longest-duration path of dependent activities through a network diagram; activities on the critical path have ZERO total float so any delay delays the whole project.' },
      { term: 'Total Quality Management (TQM)', definition: 'Organization-wide culture where every employee treats the next stage as an "internal customer" aiming for zero defects.' },
    ],
    formulasOrFrameworks: [
      { label: 'Critical Path Float Calculation (HL)', expression: 'Total Float = LFT − Duration − EST   |   Free Float = EST(next) − Duration − EST', note: 'Forward pass (add durations, pick MAX at merges) → EST; Backward pass (subtract, pick MIN at splits) → LFT.' },
    ],
    comparisonTable: {
      title: 'Quality Control (QC) vs. Quality Assurance (QA)',
      headers: ['Feature', 'Quality Control (QC)', 'Quality Assurance (QA / TQM)'],
      rows: [
        ['Timing', 'Reactive — inspects finished products at end', 'Proactive — prevents defects at every production stage'],
        ['Responsibility', 'Dedicated quality inspectors', 'Every employee across the value chain'],
        ['Waste & Cost', 'Higher rework/scrap cost', 'Higher upfront training, far lower long-term waste'],
      ],
    },
    commonMistakes: [
      { mistake: 'Picking the SHORTEST path instead of the LONGEST path as the Critical Path.', correction: 'The Critical Path is ALWAYS the LONGEST path — it sets the minimum possible total duration of the entire project!' },
      { mistake: 'Using MAX instead of MIN during the backward pass to find Latest Finish Time (LFT).', correction: 'Forward pass takes the MAXIMUM at merges; backward pass takes the MINIMUM at splits so no downstream activity is delayed.' },
    ],
    extraQuestions: [
      {
        question: 'In a Critical Path network, Activity D has EST = 4 days, LFT = 12 days, and Duration = 5 days. What is its Total Float? (HL)',
        options: ['3 days (not on the critical path)', '0 days (on the critical path)', '7 days'],
        correctIndex: 0,
        explanation: 'Total Float = LFT − Duration − EST = 12 − 5 − 4 = 3 days.',
      },
      {
        question: 'What is the defining advantage of Quality Assurance (QA) over traditional end-of-line Quality Control (QC)?',
        options: [
          'QA builds error prevention into every process step, eliminating scrap waste before defective units are completed.',
          'QA requires zero employee training.',
          'QC is illegal under ISO standards.',
        ],
        correctIndex: 0,
        explanation: 'Preventing defects upstream is far cheaper and strengthens morale compared to scrapping faulty goods at the end.',
      },
    ],
  },
};

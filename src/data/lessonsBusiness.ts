import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

/**
 * Complete IBDP Business Management (First Assessment 2024) Syllabus Lessons
 * 5 Units · 37 Official Sections (1.1–5.9) · 56 SL Subtopics · 83 HL Subtopics
 */
const BUSINESS_SPECS: CompactSectionSpec[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 1: INTRODUCTION TO BUSINESS MANAGEMENT (6 sections · 12 SL / 12 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bm-1',
    subIndex: 0,
    title: '1.1 What is a business?',
    summary:
      'Businesses combine human, physical, financial, and enterprise inputs across four core functional departments to add value for customers across primary, secondary, tertiary, and quaternary sectors.',
    concepts: [
      {
        heading: '1.1.1 Role of business & core business functions',
        detail:
          'A business identifies customer needs and transforms resources into goods or services to add value. All organizations coordinate four interdependent functions: Human Resources, Finance & Accounts, Marketing, and Operations Management.',
      },
      {
        heading: '1.1.2 Economic sectors & challenges of starting a business',
        detail:
          'Economies span Primary (extraction), Secondary (manufacturing), Tertiary (services), and Quaternary (knowledge/IT/R&D) sectors. Entrepreneurs face start-up risks including lack of finance, cash flow shortages, untested demand, and legal compliance.',
      },
    ],
    workedExample: {
      scenario: 'A specialty coffee shop begins roasting its own single-origin beans and selling subscription software to partner cafés. Identify the sectors.',
      analysis:
        'Serving drinks is tertiary, roasting beans adds secondary manufacturing, and licensing subscription analytics software enters the quaternary sector.',
    },
    markschemeChecklist: [
      'Explain how a change in one function (e.g., marketing campaign) directly affects operations, HR, and finance.',
      'Distinguish tertiary services from quaternary knowledge/data-driven services cleanly.',
      'Link start-up opportunities and challenges specifically to the named entrepreneur in the case.',
    ],
    quickCheck: {
      question: 'Which economic sector includes AI software development, consultancy, and biotech R&D?',
      options: ['Primary sector', 'Secondary sector', 'Quaternary sector'],
      correctIndex: 2,
      explanation: 'The quaternary sector focuses on intellectual, knowledge-based, and information-processing services.',
    },
  },
  {
    topicId: 'bm-1',
    subIndex: 1,
    title: '1.2 Types of business entities',
    summary:
      'Legal ownership structure determines owner liability, access to growth capital, profit distribution, and mission alignment across private, public, and social enterprises.',
    concepts: [
      {
        heading: '1.2.1 Private sector vs. public sector organizations',
        detail:
          'Private-sector firms are owned by individuals or shareholders pursuing profit or mission goals, whereas public-sector organizations are state-owned and funded by taxes to deliver essential merit or public services.',
      },
      {
        heading: '1.2.2 Sole traders, partnerships & limited companies (LTD/PLC)',
        detail:
          'Sole traders and partnerships are fast to set up but carry unlimited personal liability. Private (LTD) and Public (PLC) limited companies enjoy separate legal identity and limited liability, trading some privacy and control for larger share capital.',
      },
      {
        heading: '1.2.3 For-profit & non-profit social enterprises',
        detail:
          'For-profit social enterprises (cooperatives, B-Corps, microfinance providers) earn revenue to reinvest into social/environmental goals alongside financial returns; NGOs rely on grants and donations strictly to advance humanitarian or environmental missions.',
      },
    ],
    workedExample: {
      scenario: 'Should a fast-growing family bakery convert from a partnership into a private limited company (LTD) to fund a $400,000 commercial oven?',
      analysis:
        'Converting to an LTD shields family homes via limited liability and allows raising equity from invited investors without risking a hostile public takeover on a stock exchange.',
    },
    markschemeChecklist: [
      'Always evaluate liability, capital access, control/privacy, and continuity when comparing legal structures.',
      'Distinguish private limited companies (shares sold privately) from public limited companies (listed on stock exchanges).',
      'Explain the triple bottom line (People, Planet, Profit) for social enterprises.',
    ],
    quickCheck: {
      question: 'Which legal feature protects shareholders’ personal assets if a limited company goes bankrupt?',
      options: ['Unlimited joint liability', 'Separate legal identity and limited liability', 'Public sector state ownership'],
      correctIndex: 1,
      explanation: 'Limited liability caps shareholder losses strictly at the amount they invested in company shares.',
    },
  },
  {
    topicId: 'bm-1',
    subIndex: 2,
    title: '1.3 Business objectives',
    summary:
      'Vision and mission statements anchor long-term strategic and short-term tactical SMART objectives, balanced against ethical conduct and corporate social responsibility.',
    concepts: [
      {
        heading: '1.3.1 Vision, mission & SMART strategic vs. tactical objectives',
        detail:
          'Vision states the aspirational future; mission defines present purpose. Strategic objectives (long-term growth, market leadership) guide tactical short-term targets that are Specific, Measurable, Achievable, Relevant, and Time-bound (SMART).',
      },
      {
        heading: '1.3.2 Ethical objectives & Corporate Social Responsibility (CSR)',
        detail:
          'Ethical objectives prioritize fair labor, transparency, and sustainability over short-term cost cutting. CSR strengthens brand loyalty and talent retention, though it can raise short-run operating costs.',
      },
    ],
    workedExample: {
      scenario: 'Rewrite the vague goal "Increase our eco-friendly sales soon" into a SMART tactical objective.',
      analysis:
        '"Increase revenue from certified recycled-cotton apparel by 15% in European retail stores within the next 12 months."',
    },
    markschemeChecklist: [
      'Contrast vision (future aspiration) with mission (current core purpose and stakeholders served).',
      'Explain why objectives evolve over time (e.g., survival at launch -> growth -> market share or ethical leadership).',
      'Weigh short-term compliance costs of CSR against long-term reputation and customer loyalty gains.',
    ],
    quickCheck: {
      question: 'How does a vision statement differ from a mission statement?',
      options: [
        'A vision describes what the organization aspires to become in the future; a mission explains what it does today and why.',
        'A vision is strictly for shareholders; a mission is strictly for tax authorities.',
        'Vision statements contain quarterly revenue numbers; mission statements do not.',
      ],
      correctIndex: 0,
      explanation: 'Vision paints an inspiring long-term destination, while mission defines daily purpose and value creation.',
    },
  },
  {
    topicId: 'bm-1',
    subIndex: 3,
    title: '1.4 Stakeholders',
    summary:
      'Internal and external stakeholders hold competing priorities over profit, wages, prices, and sustainability—requiring managers to map and resolve inevitable conflicts.',
    concepts: [
      {
        heading: '1.4.1 Internal vs. external stakeholders',
        detail:
          'Internal stakeholders sit inside the business (employees, managers, directors, shareholders). External stakeholders interact from outside (customers, suppliers, lenders, local communities, governments, pressure groups).',
      },
      {
        heading: '1.4.2 Stakeholder conflict & resolution strategies',
        detail:
          'Conflicts arise naturally—for example, automating a factory raises shareholder dividends while threatening employee jobs. Managers use stakeholder mapping (power vs. interest), employee share schemes, and consultation to manage trade-offs.',
      },
    ],
    workedExample: {
      scenario: 'A supermarket introduces 24-hour self-checkout lanes. Identify one stakeholder conflict and one mitigation strategy.',
      analysis:
        'Shareholders gain lower wage costs while cashiers face redundancies; management can mitigate conflict by retraining staff for online order fulfillment and customer-service roles.',
    },
    markschemeChecklist: [
      'Name SPECIFIC stakeholders from the case rather than generic terms like "people".',
      'Contrast two opposing interests clearly before proposing a realistic conflict-resolution tool.',
      'Remember that shareholders are INTERNAL stakeholders while banks/lenders are EXTERNAL.',
    ],
    quickCheck: {
      question: 'Which pair lists ONLY external stakeholders of a private limited company?',
      options: [
        'Employees and shareholders',
        'Suppliers, customers, and local community residents',
        'Board of directors and department managers',
      ],
      correctIndex: 1,
      explanation: 'Suppliers, customers, lenders, and local communities operate outside the legal boundary of the firm.',
    },
  },
  {
    topicId: 'bm-1',
    subIndex: 4,
    title: '1.5 Growth and evolution',
    summary:
      'Firms scale internally or externally via mergers, acquisitions, franchises, and strategic alliances to capture economies of scale while guarding against bureaucratic diseconomies.',
    concepts: [
      {
        heading: '1.5.1 Economies & diseconomies of scale',
        detail:
          'Internal economies of scale lower average unit cost as output rises (purchasing bulk discounts, technical machinery, financial borrowing rates, marketing spread). Growing too fast causes diseconomies: poor communication, alienation, and coordination delays.',
      },
      {
        heading: '1.5.2 Internal vs. external growth (M&A, franchises, alliances)',
        detail:
          'Internal (organic) growth expands using retained profits with lower cultural risk. External (inorganic) growth accelerates market share via horizontal/vertical mergers, takeovers, joint ventures, strategic alliances, and franchising.',
      },
    ],
    workedExample: {
      scenario: 'Distinguish backward vertical integration from horizontal integration for an electric car manufacturer.',
      analysis:
        'Acquiring a lithium battery mining firm is backward vertical integration (earlier supply stage); acquiring a rival EV automaker is horizontal integration (same production stage).',
    },
    markschemeChecklist: [
      'Define economies of scale strictly as falling AVERAGE (unit) cost—not falling total cost.',
      'Contrast joint ventures (new separate legal entity created) with strategic alliances (firms stay independent).',
      'Evaluate franchising from BOTH franchisor and franchisee viewpoints.',
    ],
    quickCheck: {
      question: 'What happens to average cost per unit when a business experiences internal economies of scale?',
      options: [
        'Total cost falls to zero.',
        'Average cost per unit decreases as output expands.',
        'Fixed costs disappear completely.',
      ],
      correctIndex: 1,
      explanation: 'Total costs rise with higher output, but unit (average) costs fall due to bulk buying, specialization, and fixed-cost spreading.',
    },
  },
  {
    topicId: 'bm-1',
    subIndex: 5,
    title: '1.6 Multinational companies (MNCs)',
    summary:
      'Multinational enterprises operate production or service facilities across multiple countries, bringing jobs and technology alongside profit repatriation and cultural tensions.',
    concepts: [
      {
        heading: '1.6.1 MNC expansion drivers & strategic motives',
        detail:
          'Multinational companies operate production or service facilities in two or more countries to access growing markets, reduce labor or logistics costs, secure raw materials, and benefit from host-country tax incentives or trade blocs.',
      },
      {
        heading: '1.6.2 Host-country benefits vs. stakeholder risks',
        detail:
          'Host nations gain foreign direct investment (FDI), job creation, infrastructure upgrades, and technology transfer, yet face real trade-offs including profit repatriation, crowding out of domestic SMEs, and environmental or labor-standard pressures.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate a global semiconductor MNC building a $2 billion fabrication plant in a developing economy.',
      analysis:
        'It creates skilled engineering jobs, export revenues, and local supplier linkages, yet governments must enforce environmental safeguards and prevent over-reliance on a single footloose employer.',
    },
    markschemeChecklist: [
      'Define an MNC as operating facilities in two or more countries (not merely exporting goods abroad).',
      'Balance positive host-country impacts (FDI, employment, tax revenue) against risks (repatriation, local crowding out).',
      'Connect MNC ethics to IB’s four key concepts: Change, Creativity, Ethics, Sustainability.',
    ],
    quickCheck: {
      question: 'What strictly qualifies a firm as a multinational company (MNC)?',
      options: [
        'Selling products online to international buyers from one domestic warehouse',
        'Operating physical production or service facilities in two or more countries',
        'Having more than 500 domestic employees',
      ],
      correctIndex: 1,
      explanation: 'An MNC owns or controls operational facilities in at least two nations, not just international exports.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 2: HUMAN RESOURCE MANAGEMENT (7 sections · 11 SL / 16 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bm-2',
    subIndex: 0,
    title: '2.1 Introduction to human resource management',
    summary:
      'HRM forecasts workforce needs, calculates labor turnover, and manages recruitment, training, appraisal, and ethical workforce transitions.',
    concepts: [
      {
        heading: '2.1.1 Role of HRM, workforce planning & labor turnover',
        detail:
          'HRM aligns employee skills and headcount with strategic goals using internal/external demographic factors. Labor turnover = (staff leaving ÷ average staff) × 100%; excessive turnover inflates recruitment costs and disrupts team cohesion.',
      },
      {
        heading: '2.1.2 Recruitment, training, appraisal & dismissal/redundancy',
        detail:
          'Effective hiring pairs job descriptions with person specifications. On-the-job, off-the-job, and cognitive training build productivity; formative/360° appraisals guide growth; fair dismissal (misconduct) differs sharply from redundancy (role no longer needed).',
      },
    ],
    workedExample: {
      scenario: 'A hotel employing 80 staff lost 20 employees last year. Calculate labor turnover and diagnose one cause.',
      analysis:
        'Labor turnover = (20 / 80) × 100% = 25%, indicating potential issues with seasonal pay, shift schedules, or weak onboarding.',
    },
    markschemeChecklist: [
      'Distinguish dismissal (employee fault/incompetence) from redundancy (role eliminated due to restructuring/downturn).',
      'Weigh on-the-job training (cheap, role-specific) against off-the-job training (external expertise, fresh ideas).',
      'Link workforce flexibility (part-time, remote, gig staff) to both cost savings and engagement trade-offs.',
    ],
    quickCheck: {
      question: 'When a factory closes a production line due to automation and lets 30 skilled workers go, what is this called?',
      options: ['Unfair dismissal', 'Redundancy (retrenchment)', 'Internal recruitment'],
      correctIndex: 1,
      explanation: 'Redundancy occurs when the job itself disappears, not because of employee misconduct or poor performance.',
    },
  },
  {
    topicId: 'bm-2',
    subIndex: 1,
    title: '2.2 Organizational structure',
    summary:
      'Hierarchy, span of control, delegation, centralization, and modern matrix/shamrock designs determine how fast decisions travel across a firm.',
    concepts: [
      {
        heading: '2.2.1 Hierarchy, chain of command & span of control',
        detail:
          'Tall structures have many hierarchical levels and narrow spans of control (tight supervision, slow communication). Flat structures have fewer layers and wide spans of control (faster communication, greater employee autonomy).',
      },
      {
        heading: '2.2.2 Delegation, centralization & delayering',
        detail:
          'Delegation passes authority downward while managers retain ultimate accountability. Centralization keeps decisions at headquarters for consistency; decentralization empowers local branches; delayering removes middle-management tiers to cut costs.',
      },
      {
        heading: '2.2.3 Matrix & Charles Handy’s shamrock organization (HL)',
        hlOnly: true,
        detail:
          'Matrix structures form cross-functional project teams (dual reporting boosts creativity but risks conflicting authority). Handy’s Shamrock divides staff into a core managerial leaf, outsourced contractors, and flexible peripheral workers.',
      },
    ],
    workedExample: {
      scenario: 'A global software studio removes two middle-management layers. State one benefit and one risk.',
      analysis:
        'Delayering cuts salary overhead and speeds customer feedback to engineers, but widens spans of control—risking manager burnout and reduced promotion pathways.',
    },
    markschemeChecklist: [
      'Distinguish responsibility/authority (delegated) from ultimate accountability (stays with the manager).',
      'Compare centralized consistency vs decentralized local responsiveness.',
      'Name all three leaves of Handy’s Shamrock (core staff, outsourced specialists, flexible/part-time labor).',
    ],
    quickCheck: {
      question: 'Which feature characterizes a flat organizational structure?',
      options: [
        'Many hierarchical layers and narrow spans of control',
        'Few hierarchical layers, short chains of command, and wide spans of control',
        'Strict centralization with zero delegation',
      ],
      correctIndex: 1,
      explanation: 'Flat structures eliminate intermediate tiers, accelerating communication while giving managers wider spans of control.',
    },
  },
  {
    topicId: 'bm-2',
    subIndex: 2,
    title: '2.3 Leadership and management',
    summary:
      'Effective managers organize daily execution while adaptive leaders inspire vision—matching autocratic, paternalistic, democratic, laissez-faire, or situational styles to context.',
    concepts: [
      {
        heading: '2.3.1 Functions of management vs. leadership',
        detail:
          'Management plans, organizes, commands, coordinates, and controls operational resources ("doing things right"). Leadership sets vision, inspires change, and builds commitment ("doing the right things").',
      },
      {
        heading: '2.3.2 Leadership styles & situational fit',
        detail:
          'Autocratic leadership suits urgent crises or unskilled teams; paternalistic treats staff like family; democratic consults skilled staff to boost buy-in; laissez-faire empowers experts; situational leadership flexes style to task urgency and team maturity.',
      },
    ],
    workedExample: {
      scenario: 'Which leadership style suits an airline cockpit during an engine emergency versus an R&D design studio?',
      analysis:
        'An emergency demands decisive autocratic command for split-second safety, whereas an R&D studio thrives under democratic or laissez-faire leadership that encourages creative experimentation.',
    },
    markschemeChecklist: [
      'Avoid claiming one leadership style is universally "best"—always justify fit with workforce skill, urgency, and culture.',
      'Contrast democratic consultation (high morale, slower decisions) with autocratic command (fast, risks resentment).',
      'Distinguish transactional operational management from visionary leadership.',
    ],
    quickCheck: {
      question: 'When is an autocratic leadership style most appropriate in business?',
      options: [
        'During an urgent safety crisis requiring instant unified action',
        'When leading senior research scientists developing original concepts',
        'When trying to maximize creative employee participation',
      ],
      correctIndex: 0,
      explanation: 'Autocratic leadership eliminates deliberation delays during high-stakes emergencies or with newly hired unskilled staff.',
    },
  },
  {
    topicId: 'bm-2',
    subIndex: 3,
    title: '2.4 Motivation and demotivation',
    summary:
      'Understanding intrinsic and extrinsic motivation theories helps managers design reward packages that boost productivity and reduce absenteeism.',
    concepts: [
      {
        heading: '2.4.1 Content motivation theories: Taylor, Maslow & Herzberg',
        detail:
          'Taylor’s scientific management ties piece-rate pay to efficiency; Maslow’s hierarchy climbs from physiological/safety needs to self-actualization; Herzberg separates hygiene factors (pay, conditions—prevent dissatisfaction) from motivators (achievement, recognition, responsibility).',
      },
      {
        heading: '2.4.2 Financial reward systems',
        detail:
          'Financial rewards include time-based wages, salaries, piece-rate pay, sales commission, performance-related pay (PRP), profit-related pay, employee share ownership, and fringe benefits (perks)—each with distinct incentive and teamwork trade-offs.',
      },
      {
        heading: '2.4.3 Non-financial motivation methods',
        detail:
          'Non-financial tools build intrinsic engagement: job enrichment (adding challenging responsibility), job rotation (reducing boredom), job enlargement (more varied tasks), empowerment, teamwork, and clear purpose.',
      },
      {
        heading: '2.4.4 Process theories: Adams’ equity & Pink’s intrinsic drive (HL)',
        hlOnly: true,
        detail:
          'Adams’ Equity Theory argues workers demotivate if their input-to-outcome ratio feels unfair compared with peers. Daniel Pink highlights three modern knowledge-work motivators: Autonomy (self-direction), Mastery (getting better), and Purpose (meaningful impact).',
      },
    ],
    workedExample: {
      scenario: 'Using Herzberg’s Two-Factor Theory, explain why raising salaries alone failed to stop engineers leaving a tech firm.',
      analysis:
        'Pay is a hygiene factor: low pay causes dissatisfaction, but raising it does not create lasting intrinsic motivation unless paired with motivators like challenging projects (job enrichment), recognition, and autonomy.',
    },
    markschemeChecklist: [
      'Distinguish job ENLARGEMENT (horizontal—more tasks of same level) from job ENRICHMENT (vertical—more challenging authority).',
      'Never label Herzberg’s hygiene factors as "motivators".',
      'Apply Adams’ equity ratio or Pink’s Autonomy/Mastery/Purpose on HL knowledge-worker cases.',
    ],
    quickCheck: {
      question: 'According to Herzberg, which change directly acts as a true "motivator" rather than merely a hygiene factor?',
      options: [
        'Installing brighter office lighting and clean breakrooms',
        'Giving an employee ownership of a challenging project with recognition for achievement',
        'Standardizing company dress-code policies',
      ],
      correctIndex: 1,
      explanation: 'Herzberg classifies working conditions and policies as hygiene factors, while responsibility, achievement, and recognition drive genuine motivation.',
    },
  },
  {
    topicId: 'bm-2',
    subIndex: 4,
    title: '2.5 Organizational (corporate) culture (HL)',
    summary:
      'Shared norms, rituals, and values shape daily behavior—and colliding corporate cultures are a leading cause of failed mergers.',
    concepts: [
      {
        heading: '2.5.1 Handy’s four organizational culture types (HL)',
        hlOnly: true,
        detail:
          'Charles Handy classifies four organizational cultures: Power (centralized web around a founder), Role (structured bureaucratic Greek temple), Task (collaborative project-based matrix net), and Person (autonomous specialists sharing resources).',
      },
      {
        heading: '2.5.2 Cultural clashes in mergers & cultural alignment (HL)',
        hlOnly: true,
        detail:
          'When firms with incompatible cultures merge—such as a formal Role bank acquiring an agile Task start-up—misaligned decision norms trigger employee resistance, turnover, and lost productivity unless leadership actively integrates rituals and autonomy.',
      },
    ],
    workedExample: {
      scenario: 'A rigid traditional bank (Role culture) acquires an agile fintech start-up (Task culture). Predict the primary HR risk.',
      analysis:
        'Culture clash: start-up engineers accustomed to autonomy and rapid iteration may feel stifled by formal sign-offs, triggering talent exodus unless the fintech operates semi-independently.',
    },
    markschemeChecklist: [
      'Name and apply Charles Handy’s four culture models (Power, Role, Task, Person) accurately.',
      'Connect strong cohesive culture to employee retention and brand consistency.',
      'Explain cultural clash as a non-financial barrier during mergers and international expansion.',
    ],
    quickCheck: {
      question: 'Which Charles Handy culture best describes an architectural or law partnership where star professionals share office overhead independently?',
      options: ['Role culture', 'Person culture', 'Power culture'],
      correctIndex: 1,
      explanation: 'In a Person culture, the organization exists primarily to support autonomous, highly skilled individuals.',
    },
  },
  {
    topicId: 'bm-2',
    subIndex: 5,
    title: '2.6 Communication',
    summary:
      'Clear vertical, horizontal, formal, and informal communication prevents costly operational errors across modern hybrid workplaces.',
    concepts: [
      {
        heading: '2.6.1 Formal vs. informal communication channels',
        detail:
          'Formal channels follow official hierarchy (reports, emails, team meetings) ensuring audit trails; informal networks (the grapevine) build social cohesion and spread news fast, though unverified rumors can damage morale.',
      },
      {
        heading: '2.6.2 Barriers to communication & digital tools',
        detail:
          'Language jargon, cultural misunderstandings, information overload, long chains of command, and poor ICT reliability distort messages. Choosing the right medium (face-to-face for sensitive HR talks vs. dashboards for data) restores clarity.',
      },
    ],
    workedExample: {
      scenario: 'Why should an announcement of department restructuring be delivered face-to-face before sending an email summary?',
      analysis:
        'Sensitive news benefits from visual empathy and immediate two-way Q&A to prevent panic and grapevine rumors, followed by written email for permanent factual reference.',
    },
    markschemeChecklist: [
      'Match communication medium (verbal, written, visual, digital) to urgency, sensitivity, and need for a permanent record.',
      'Identify concrete case barriers (e.g., time zones, tall hierarchy, technical jargon).',
      'Link poor communication directly to measurable costs: defects, missed deadlines, and low morale.',
    ],
    quickCheck: {
      question: 'What is a primary risk of relying exclusively on a tall vertical chain of command for communication?',
      options: [
        'Messages become slow and distorted as they pass through multiple management layers.',
        'Written records become impossible to store.',
        'Employees receive too much direct feedback from the CEO.',
      ],
      correctIndex: 0,
      explanation: 'Long chains of command introduce delays and filtering ("broken telephone") between frontline teams and executives.',
    },
  },
  {
    topicId: 'bm-2',
    subIndex: 6,
    title: '2.7 Industrial / employee relations (HL)',
    summary:
      'When employer cost pressures collide with worker rights, structured negotiation, conciliation, and arbitration prevent destructive strikes and lockouts.',
    concepts: [
      {
        heading: '2.7.1 Collective bargaining, trade unions & industrial action (HL)',
        hlOnly: true,
        detail:
          'Employees negotiate collectively through trade unions for fair pay and safe conditions. Deadlocks can escalate into employee action (work-to-rule, overtime bans, strikes) or employer action (lockouts, threats of closure).',
      },
      {
        heading: '2.7.2 Conflict resolution: conciliation, arbitration & no-strike deals (HL)',
        hlOnly: true,
        detail:
          'Conciliation uses a neutral mediator to facilitate voluntary compromise; arbitration empowers an independent third party to impose a legally binding settlement; single-union and no-strike agreements trade stability for guaranteed consultation.',
      },
    ],
    workedExample: {
      scenario: 'Distinguish conciliation from binding arbitration during a railway pay dispute.',
      analysis:
        'A conciliator helps union and management reach their own mutually agreeable deal, whereas an arbitrator listens to both sides and issues a final binding decision both parties must obey.',
    },
    markschemeChecklist: [
      'Contrast employee industrial actions (go-slow, work-to-rule, strike) with employer actions (lockout, public relations, threats).',
      'Distinguish voluntary conciliation/mediation from binding arbitration cleanly.',
      'Weigh short-term wage savings against reputational and productivity damage from protracted strikes.',
    ],
    quickCheck: {
      question: 'In which conflict-resolution method does an independent third party make a final decision that both employer and union agree in advance to accept?',
      options: ['Informal grapevine negotiation', 'Binding arbitration', 'Work-to-rule'],
      correctIndex: 1,
      explanation: 'Arbitration resolves deadlocks when both sides commit beforehand to abide by the arbitrator’s ruling.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 3: FINANCE & ACCOUNTS (9 sections · 15 SL / 21 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bm-3',
    subIndex: 0,
    title: '3.1 Introduction to finance',
    summary:
      'Businesses require finance both to invest in long-term productive assets (capital expenditure) and to fund everyday operating expenses (revenue expenditure).',
    concepts: [
      {
        heading: '3.1.1 The role of finance in business survival & growth',
        detail:
          'Finance funds start-up setup, smooths seasonal working capital gaps, and powers strategic expansion. Matching the time horizon of finance to the lifespan of the expenditure prevents solvency crises.',
      },
      {
        heading: '3.1.2 Capital expenditure vs. revenue expenditure',
        detail:
          'Capital expenditure (CapEx) purchases long-term non-current assets (buildings, machinery, patents) that generate value over years. Revenue expenditure covers recurring day-to-day running costs (wages, raw materials, rent, utilities).',
      },
    ],
    workedExample: {
      scenario: 'Classify buying a $60,000 delivery van versus paying $1,200/month for fuel and insurance.',
      analysis:
        'The $60,000 van is capital expenditure (non-current asset on the balance sheet); monthly fuel and insurance are revenue expenditure (operating expenses on the income statement).',
    },
    markschemeChecklist: [
      'Always link long-term capital expenditure to long-term finance (loans, share capital) and short-term revenue needs to short-term sources (overdraft, trade credit).',
      'State where each appears: CapEx -> Balance Sheet non-current assets; RevEx -> Profit & Loss expenses.',
    ],
    quickCheck: {
      question: 'Which outlay is an example of capital expenditure?',
      options: [
        'Weekly electricity bills for a retail store',
        'Purchasing an automated CNC milling machine expected to last 10 years',
        'Paying monthly sales staff wages',
      ],
      correctIndex: 1,
      explanation: 'Capital expenditure acquires long-term fixed assets used across multiple accounting years.',
    },
  },
  {
    topicId: 'bm-3',
    subIndex: 1,
    title: '3.2 Sources of finance',
    summary:
      'Managers select among internal retained profits and external equity, debt, leasing, trade credit, or crowdfunding by weighing cost, control, gearing, and urgency.',
    concepts: [
      {
        heading: '3.2.1 Internal sources: personal funds, retained profit & asset sales',
        detail:
          'Internal finance avoids interest charges and keeps ownership intact: personal savings (sole traders), retained profit (reinvested past earnings), and selling surplus non-current assets (or sale-and-leaseback).',
      },
      {
        heading: '3.2.2 External sources: loans, equity, overdrafts, leasing & crowdfunding',
        detail:
          'External debt (bank loans, overdrafts, trade credit) preserves ownership but requires interest and collateral. Share capital and business angels avoid interest but dilute control; leasing, microfinance, and crowdfunding fit specialized needs.',
      },
    ],
    workedExample: {
      scenario: 'A profitable LTD needs $500,000 for a new warehouse but already has high debt gearing. Compare a bank loan vs. issuing new shares.',
      analysis:
        'A bank loan avoids diluting control but raises interest burden and gearing risk; issuing shares raises permanent interest-free capital and lowers gearing, though founders cede partial voting power.',
    },
    markschemeChecklist: [
      'Evaluate every finance source on four lenses: cost (interest), control/dilution, collateral/gearing, and speed/availability.',
      'Remember that ONLY limited companies (LTD/PLC) can issue share capital.',
      'Explain why an overdraft suits short-term cash dips, NOT multi-year factory purchases.',
    ],
    quickCheck: {
      question: 'Which external source of finance avoids fixed interest repayments while diluting existing owners’ percentage share?',
      options: ['Bank overdraft', 'Issuing new ordinary share capital', 'Trade credit from suppliers'],
      correctIndex: 1,
      explanation: 'Equity investors receive dividends out of profits rather than fixed interest, in exchange for partial ownership.',
    },
  },
  {
    topicId: 'bm-3',
    subIndex: 2,
    title: '3.3 Costs and revenues',
    summary:
      'Separating fixed from variable costs and diversifying revenue streams allow managers to compute contribution, profit, and pricing floors accurately.',
    concepts: [
      {
        heading: '3.3.1 Fixed, variable, direct & indirect (overhead) costs',
        detail:
          'Fixed costs (rent, insurance, salaried executives) stay constant regardless of output; variable costs (raw materials, packaging) scale directly with units produced. Direct costs trace to a specific product, whereas indirect overheads support the whole firm.',
      },
      {
        heading: '3.3.2 Total revenue & diverse revenue streams',
        detail:
          'Total revenue = Price × Quantity sold. Modern businesses reduce single-product risk by layering revenue streams: subscriptions, advertising, licensing royalties, sponsorships, and ancillary services.',
      },
    ],
    workedExample: {
      scenario: 'A café pays $4,000 monthly rent and $1.50 in beans/cups per latte sold at $5.00. Compute total cost and profit at 2,000 lattes.',
      analysis:
        'TC = $4,000 + ($1.50 × 2,000) = $7,000. TR = $5.00 × 2,000 = $10,000. Profit = $10,000 − $7,000 = $3,000.',
    },
    markschemeChecklist: [
      'Write formulas cleanly: TC = FC + (VC × Q), TR = P × Q, Profit = TR − TC.',
      'Include currency symbols and check whether costs are quoted per month or per year.',
      'Explain how recurring subscription revenue smooths cash flow compared with one-off sales.',
    ],
    quickCheck: {
      question: 'Which cost changes proportionally as a bakery increases daily output from 100 loaves to 500 loaves?',
      options: ['Annual shop lease rent', 'Flour, yeast, and packaging bags (variable costs)', 'Building fire insurance'],
      correctIndex: 1,
      explanation: 'Variable costs vary directly with the volume of goods produced or sold.',
    },
  },
  {
    topicId: 'bm-3',
    subIndex: 3,
    title: '3.4 Final accounts',
    summary:
      'Profit and loss statements measure financial performance over a year, while balance sheets capture net asset worth at a single point in time.',
    concepts: [
      {
        heading: '3.4.1 Profit & loss account (Income Statement)',
        detail:
          'Shows trading performance over a period: Sales Revenue − Cost of Sales = Gross Profit; Gross Profit − Expenses = Operating Profit (EBIT); subtract interest and tax to reach Profit for the Period, split into Dividends and Retained Profit.',
      },
      {
        heading: '3.4.2 Balance sheet (Statement of Financial Position) & intangibles',
        detail:
          'A point-in-time snapshot where Total Assets − Total Liabilities = Equity. Lists Non-Current Assets (property, equipment, intangible goodwill/patents), Current Assets (cash, debtors, stock), Current/Non-Current Liabilities, and Equity.',
      },
      {
        heading: '3.4.3 Depreciation: straight-line & units-of-production (HL)',
        hlOnly: true,
        detail:
          'Depreciation spreads the cost of wearing non-current assets across their useful life (non-cash expense). Straight-line = (Original cost − Residual value) ÷ Useful life; Units-of-production allocates cost proportional to actual machine output.',
      },
    ],
    workedExample: {
      scenario: 'A delivery truck costs $50,000, has a 5-year useful life, and a $10,000 residual value. Calculate annual straight-line depreciation and Year 2 net book value.',
      analysis:
        'Annual depreciation = ($50,000 − $10,000) / 5 = $8,000/yr. After 2 years, accumulated depreciation = $16,000, so Net Book Value = $34,000.',
    },
    markschemeChecklist: [
      'Follow the exact IB vertical layout for P&L and Balance Sheet with Net Assets = Total Equity.',
      'Remember Net Current Assets (Working Capital) = Current Assets − Current Liabilities.',
      'State that depreciation reduces Profit and Balance Sheet Net Book Value but is NOT a cash outflow (HL).',
    ],
    quickCheck: {
      question: 'In a properly constructed IB Balance Sheet, what must Net Assets ALWAYS equal?',
      options: ['Gross Profit', 'Total Equity (Share Capital + Retained Earnings)', 'Current Liabilities'],
      correctIndex: 1,
      explanation: 'By the accounting identity, Total Assets − Total Liabilities (Net Assets) always equals Total Equity.',
    },
  },
  {
    topicId: 'bm-3',
    subIndex: 4,
    title: '3.5 Profitability and liquidity ratio analysis',
    summary:
      'Financial ratios turn raw final accounts into clear diagnostics of profit margins, capital return, and short-term bill-paying safety.',
    concepts: [
      {
        heading: '3.5.1 Profitability ratios: GPM, Profit Margin & ROCE',
        detail:
          'GPM = (Gross Profit ÷ Revenue) × 100% tracks pricing vs. direct costs; Profit Margin = (Operating Profit ÷ Revenue) × 100% measures overhead control; ROCE = (Operating Profit ÷ Capital Employed) × 100% gauges return on invested capital.',
      },
      {
        heading: '3.5.2 Liquidity ratios: Current Ratio & Acid-Test (Quick) Ratio',
        detail:
          'Current Ratio = Current Assets ÷ Current Liabilities (healthy band ~1.5:1 to 2:1). Acid-Test Ratio = (Current Assets − Stock) ÷ Current Liabilities excludes slow-moving inventory to test immediate solvency (target ≥ 1:1).',
      },
    ],
    workedExample: {
      scenario: 'A retailer has Current Assets $120k (including $60k inventory) and Current Liabilities $80k. Compute Current and Acid-Test ratios.',
      analysis:
        'Current ratio = 120 / 80 = 1.50:1 (acceptable), but Acid-Test = (120 − 60) / 80 = 0.75:1—warning that liquidity depends heavily on selling stock quickly.',
    },
    markschemeChecklist: [
      'Always express GPM/PM/ROCE as percentages (%) and Current/Acid-Test as X:1 ratios to 2 decimal places.',
      'State Capital Employed = Non-Current Liabilities + Total Equity.',
      'Interpret ratios by comparing against prior years AND industry norms.',
    ],
    quickCheck: {
      question: 'Why does the Acid-Test (Quick) Ratio subtract stock (inventory) from Current Assets?',
      options: [
        'Stock is the least liquid current asset and may not convert to cash quickly without heavy discounting.',
        'Stock is classified as a non-current liability.',
        'Stock has zero resale value in all businesses.',
      ],
      correctIndex: 0,
      explanation: 'Removing inventory tests whether cash and receivables alone can cover imminent short-term liabilities.',
    },
  },
  {
    topicId: 'bm-3',
    subIndex: 5,
    title: '3.6 Efficiency ratio analysis (HL)',
    summary:
      'Efficiency and gearing ratios evaluate how rapidly a firm turns stock into cash, manages supplier credit, and balances debt against shareholder equity.',
    concepts: [
      {
        heading: '3.6.1 Stock turnover, debtor days & creditor days (HL)',
        hlOnly: true,
        detail:
          'Stock turnover = Cost of Sales ÷ Average Stock (times/yr); Debtor days = (Debtors ÷ Revenue) × 365 measures customer collection speed; Creditor days = (Creditors ÷ Cost of Sales) × 365 tracks supplier payment delay.',
      },
      {
        heading: '3.6.2 Gearing ratio & financial risk (HL)',
        hlOnly: true,
        detail:
          'Gearing = (Non-Current Liabilities ÷ Capital Employed) × 100%. Gearing above 50% signals high debt leverage—magnifying risk if interest rates climb or revenues dip—while very low gearing may indicate under-leveraged growth.',
      },
    ],
    workedExample: {
      scenario: 'A wholesaler has Debtor Days = 55 days and Creditor Days = 28 days. Diagnose the cash flow implication.',
      analysis:
        'Paying suppliers in 28 days while waiting 55 days for customer cash creates a 27-day working-capital squeeze requiring stricter credit control or negotiated supplier terms.',
    },
    markschemeChecklist: [
      'Specify exact units: times/year or days for stock turnover, days for debtor/creditor days, % for gearing.',
      'Identify gearing > 50% as high gearing vulnerable to interest-rate hikes.',
      'Suggest balanced remedies (e.g., early-payment discounts vs. risking supplier goodwill if creditor days stretch too far).',
    ],
    quickCheck: {
      question: 'What does a gearing ratio of 68% signal to potential bank lenders?',
      options: [
        'The firm is heavily financed by long-term debt, increasing default risk if profits fall.',
        'The firm holds zero long-term loans.',
        'The firm has an exceptionally high gross profit margin.',
      ],
      correctIndex: 0,
      explanation: 'Gearing above 50% means non-current debt exceeds shareholder equity, raising interest burden and lender risk.',
    },
  },
  {
    topicId: 'bm-3',
    subIndex: 6,
    title: '3.7 Cash flow',
    summary:
      'Cash flow forecasts anticipate monthly liquidity shortfalls in advance because even profitable companies become insolvent when cash runs dry.',
    concepts: [
      {
        heading: '3.7.1 Profit vs. cash flow & the working capital cycle',
        detail:
          'Profit records revenue when earned on credit, whereas cash flow records actual money entering and leaving the bank. Overtrading (rapid sales growth funded on credit) can cause a profitable business to run out of cash.',
      },
      {
        heading: '3.7.2 Constructing & interpreting cash flow forecasts',
        detail:
          'Each month tracks Opening Balance + Total Inflows − Total Outflows = Closing Balance (where Net Cash Flow = Inflows − Outflows, and one month’s Closing Balance becomes the next month’s Opening Balance).',
      },
      {
        heading: '3.7.3 Strategies to solve cash flow deficits',
        detail:
          'Firms improve cash flow by speeding debtor collection, negotiating longer trade credit, cutting excess inventory, leasing equipment instead of buying outright, arranging overdrafts, or using debt factoring.',
      },
    ],
    workedExample: {
      scenario: 'Opening balance is $4,000; monthly inflows are $12,000; outflows are $18,000. Calculate Net Cash Flow and Closing Balance.',
      analysis:
        'Net Cash Flow = $12,000 − $18,000 = ($6,000). Closing Balance = $4,000 + (−$6,000) = ($2,000) deficit—signaling need for an overdraft or deferred outlay.',
    },
    markschemeChecklist: [
      'Show negative figures neatly in brackets, e.g., ($2,000), and verify every monthly carry-forward.',
      'Explain clearly why a profitable business can still suffer a negative cash balance (credit sales, CapEx, stock build-up).',
      'Weigh short-term fixes (overdraft interest, factoring fees) against structural solutions.',
    ],
    quickCheck: {
      question: 'How can a business report a $100,000 annual net profit yet run out of cash in June?',
      options: [
        'Customers bought on 90-day credit terms while suppliers and staff demanded immediate cash payment.',
        'Profit is always smaller than cash inflows.',
        'Cash flow forecasts ignore fixed expenses.',
      ],
      correctIndex: 0,
      explanation: 'Timing mismatches between recording credit sales and collecting actual cash cause liquidity crunches despite profitability.',
    },
  },
  {
    topicId: 'bm-3',
    subIndex: 7,
    title: '3.8 Investment appraisal',
    summary:
      'Payback period, Average Rate of Return (ARR), and HL Net Present Value (NPV) evaluate whether capital projects justify their upfront cost and risk.',
    concepts: [
      {
        heading: '3.8.1 Payback period calculation & evaluation',
        detail:
          'Payback measures how fast cumulative net cash inflows recover initial investment cost. It prioritizes liquidity and lowers risk in fast-changing industries, yet ignores total profitability after the payback date.',
      },
      {
        heading: '3.8.2 Average Rate of Return (ARR)',
        detail:
          'ARR = [(Total Net Returns − Initial Cost) ÷ Years ÷ Initial Cost] × 100%. It measures average annual percentage return across a project’s entire life for comparison with bank interest rates, though it ignores the time value of money.',
      },
      {
        heading: '3.8.3 Net Present Value (NPV) & discounting (HL)',
        hlOnly: true,
        detail:
          'NPV discounts future cash flows into today’s money using a discount factor reflecting interest rates and risk, then subtracts initial cost. A positive NPV (> $0) adds shareholder wealth, though results depend heavily on the chosen discount rate.',
      },
    ],
    workedExample: {
      scenario: 'A $100,000 machine generates $40,000/yr net cash flow for 4 years. Compute Payback Period and ARR.',
      analysis:
        'Payback = $100,000 / $40,000 = 2.5 years (2 years 6 months). Total net profit = $160,000 − $100,000 = $60,000 -> Avg annual profit = $15,000 -> ARR = ($15,000 / $100,000) × 100% = 15%.',
    },
    markschemeChecklist: [
      'Always convert fractional payback years into years and months cleanly.',
      'Subtract initial capital cost when calculating total net profit for ARR.',
      'Combine quantitative Payback/ARR/NPV with qualitative factors (ethics, brand fit, staff impact, financing availability).',
    ],
    quickCheck: {
      question: 'What is the main advantage of Net Present Value (NPV) over Payback Period and ARR?',
      options: [
        'NPV accounts for the time value of money by discounting future cash flows.',
        'NPV requires no forecast of future cash inflows.',
        'NPV is always identical to the bank’s savings interest rate.',
      ],
      correctIndex: 0,
      explanation: 'NPV recognizes that $1 earned today is worth more than $1 received five years from now.',
    },
  },
  {
    topicId: 'bm-3',
    subIndex: 8,
    title: '3.9 Budgets (HL)',
    summary:
      'Cost centers, profit centers, and monthly variance analysis empower managers to delegate spending accountability and spot operational deviations early.',
    concepts: [
      {
        heading: '3.9.1 Cost centers, profit centers & role of budgeting (HL)',
        hlOnly: true,
        detail:
          'Cost centers track departmental expenses (e.g., IT, HR), whereas profit centers track both revenues and costs (e.g., individual store branches). Budgets coordinate plans, delegate authority, and motivate managers—when set realistically.',
      },
      {
        heading: '3.9.2 Variance analysis: favorable vs. adverse variances (HL)',
        hlOnly: true,
        detail:
          'Variance = Actual figure − Budgeted figure. A Favorable (F) variance improves profit (higher revenue or lower cost than budgeted); an Adverse (A) variance reduces profit (lower revenue or higher cost), signaling where corrective action is required.',
      },
    ],
    workedExample: {
      scenario: 'Budgeted raw material cost was $40,000; actual cost was $44,500 while sales revenue beat budget by $9,000. Classify both variances.',
      analysis:
        'Raw material variance = $4,500 Adverse (A); Revenue variance = $9,000 Favorable (F)—likely linked because higher output naturally consumed more materials.',
    },
    markschemeChecklist: [
      'Always label variances explicitly as (F) Favorable or (A) Adverse rather than merely + or −.',
      'Remember a HIGHER actual cost is ADVERSE, whereas a HIGHER actual revenue is FAVORABLE.',
      'Investigate root causes (volume vs. unit price) before penalizing department managers.',
    ],
    quickCheck: {
      question: 'A store budgeted $25,000 in utility expenses and actually spent $22,000. How is this variance classified?',
      options: ['$3,000 Adverse (A)', '$3,000 Favorable (F)', 'Zero variance'],
      correctIndex: 1,
      explanation: 'Spending $3,000 LESS than budgeted improves profit, making it a $3,000 Favorable (F) variance.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 4: MARKETING (6 sections · 10 SL / 15 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bm-4',
    subIndex: 0,
    title: '4.1 Introduction to marketing',
    summary:
      'Marketing anticipates and satisfies customer needs profitably, contrasting market-led research with product-led innovation while tracking market share and growth.',
    concepts: [
      {
        heading: '4.1.1 Market orientation vs. product orientation',
        detail:
          'Market-oriented firms research customer wants first and design products around demand (lower launch risk). Product-oriented firms innovate inward around engineering excellence (high risk, but can create breakthrough categories).',
      },
      {
        heading: '4.1.2 Market share, market growth & social marketing',
        detail:
          'Market Share = (Firm Sales ÷ Total Market Sales) × 100%; Market Growth = [(New − Old) ÷ Old] × 100%. Social marketing uses commercial persuasion techniques to encourage beneficial public behaviors (e.g., recycling, seatbelts).',
      },
    ],
    workedExample: {
      scenario: 'A beverage brand earns $18M in a $120M national market that grew from $100M last year. Calculate market share and market growth.',
      analysis:
        'Market share = (18 / 120) × 100% = 15.0%. Market growth = [(120 − 100) / 100] × 100% = 20.0%.',
    },
    markschemeChecklist: [
      'Distinguish market size (total industry sales) from market share (one firm’s percentage slice).',
      'Compare market orientation (customer-led, adaptable) with product orientation (R&D-led, quality-focused).',
    ],
    quickCheck: {
      question: 'A company conducts focus groups to discover parent pain points before designing a new baby stroller. Which approach is this?',
      options: ['Product orientation', 'Market orientation', 'Production-only orientation'],
      correctIndex: 1,
      explanation: 'Market orientation starts with customer research and builds products tailored to validated demand.',
    },
  },
  {
    topicId: 'bm-4',
    subIndex: 1,
    title: '4.2 Marketing planning',
    summary:
      'Effective marketing plans divide markets into demographic, geographic, and psychographic segments, choose niche or mass targeting, and build a defensible USP.',
    concepts: [
      {
        heading: '4.2.1 Marketing plan, segmentation & targeting',
        detail:
          'Segmentation groups buyers with shared traits (demographic, geographic, psychographic/lifestyle) so firms target specific groups with tailored messaging rather than wasting budget on indifferent audiences.',
      },
      {
        heading: '4.2.2 Niche vs. mass markets & product positioning maps',
        detail:
          'Niche markets serve specialized segments with high margins and lower rivalry but limited scale; mass markets chase high volume with economies of scale. Positioning maps plot brands across two dimensions (e.g., price vs. quality) to spot market gaps.',
      },
      {
        heading: '4.2.3 Unique Selling Point (USP) & differentiation',
        detail:
          'A USP is the distinct feature setting a product apart from rivals (design, sustainability, speed, warranty). Strong differentiation makes demand more price-inelastic, allowing premium pricing and customer loyalty.',
      },
    ],
    workedExample: {
      scenario: 'Why might a small artisanal vegan shoe brand target a niche market instead of the global mass footwear market?',
      analysis:
        'Niche targeting avoids head-to-head price wars with giant athletic multinationals, concentrates limited marketing funds on passionate buyers, and commands premium margins via its ethical USP.',
    },
    markschemeChecklist: [
      'Distinguish segmentation (dividing the market), targeting (choosing segments), and positioning (shaping brand perception).',
      'Identify both benefits and vulnerability risks of niche markets (dependence on a small segment).',
      'Link a strong USP directly to lower price sensitivity and brand loyalty.',
    ],
    quickCheck: {
      question: 'What is the primary purpose of a product positioning (perception) map?',
      options: [
        'To visualize how consumers perceive competing brands across two key attributes and identify market gaps',
        'To calculate exact monthly depreciation of warehouse machinery',
        'To measure employee labor turnover by department',
      ],
      correctIndex: 0,
      explanation: 'Positioning maps reveal crowded competitive zones and unserved opportunities across attributes like price and quality.',
    },
  },
  {
    topicId: 'bm-4',
    subIndex: 2,
    title: '4.3 Sales forecasting (HL)',
    summary:
      'Time-series analysis separates underlying trend from seasonal, cyclical, and random fluctuations using moving averages to inform staffing and inventory.',
    concepts: [
      {
        heading: '4.3.1 Time-series components: trend, seasonal, cyclical & random (HL)',
        hlOnly: true,
        detail:
          'Historical sales reflect four components: long-term Trend, repeating Seasonal patterns (e.g., holiday peaks), multi-year Cyclical economic waves, and unpredictable Random shocks (pandemics, supply disruptions).',
      },
      {
        heading: '4.3.2 Moving averages, extrapolation & forecasting limits (HL)',
        hlOnly: true,
        detail:
          'Three-point and centered four-point moving averages smooth out seasonal noise to reveal underlying trend lines for extrapolation. Forecasts lose accuracy during sudden rival launches, viral shifts, or macroeconomic recessions.',
      },
    ],
    workedExample: {
      scenario: 'Quarterly sales ($k) are Q1: 20, Q2: 30, Q3: 40. Calculate the first 3-point moving average.',
      analysis: '3-point moving average centered at Q2 = (20 + 30 + 40) / 3 = $30k.',
    },
    markschemeChecklist: [
      'Remember to center 4-point moving averages by averaging consecutive pairs so values align with exact quarters.',
      'Calculate average seasonal variation to adjust extrapolated trend predictions.',
      'Always evaluate extrapolation’s key flaw: assuming past patterns will persist unchanged.',
    ],
    quickCheck: {
      question: 'Why do analysts smooth raw quarterly sales data with a 4-point centered moving average?',
      options: [
        'To remove repeating seasonal peaks and troughs so the underlying long-term trend becomes clear',
        'To eliminate fixed costs from the income statement',
        'To guarantee 100% accuracy during sudden economic crises',
      ],
      correctIndex: 0,
      explanation: 'Averaging across four full quarters cancels seasonal spikes, isolating the true multi-year sales trajectory.',
    },
  },
  {
    topicId: 'bm-4',
    subIndex: 3,
    title: '4.4 Market research',
    summary:
      'Combining fresh primary research with low-cost secondary data—backed by unbiased sampling—reduces product launch risk.',
    concepts: [
      {
        heading: '4.4.1 Primary vs. secondary market research',
        detail:
          'Primary (field) research gathers new, tailored data via surveys, interviews, focus groups, and observations (accurate and exclusive, but costly/slow). Secondary (desk) research uses existing reports, government stats, and competitor filings (fast/cheap, but potentially outdated).',
      },
      {
        heading: '4.4.2 Qualitative vs. quantitative data & sampling methods',
        detail:
          'Quantitative data delivers statistical numbers ("how many"); qualitative data uncovers attitudes ("why"). Quota, random, stratified, cluster, snowball, and convenience sampling trade statistical representativeness against cost and speed.',
      },
    ],
    workedExample: {
      scenario: 'A gym surveys only 15 people standing outside its front door at 7 a.m. Critique the sampling method.',
      analysis:
        'Convenience sampling introduces heavy bias (over-representing existing early-morning fitness enthusiasts) and small sample size weakens reliability; stratified sampling across age groups would improve accuracy.',
    },
    markschemeChecklist: [
      'Always link research method choice to the firm’s budget, timeline, and decision stakes.',
      'Distinguish stratified sampling (proportional random selection within subgroups) from quota sampling (non-random interviewer fill).',
      'Identify interviewer bias, leading questions, and non-response bias in case studies.',
    ],
    quickCheck: {
      question: 'Which sampling method divides a population into age brackets and randomly selects members proportionally from each bracket?',
      options: ['Snowball sampling', 'Stratified sampling', 'Convenience sampling'],
      correctIndex: 1,
      explanation: 'Stratified sampling ensures every key demographic stratum is accurately represented without convenience bias.',
    },
  },
  {
    topicId: 'bm-4',
    subIndex: 4,
    title: '4.5 The seven Ps of the marketing mix',
    summary:
      'Aligning Product, Price, Place, Promotion, People, Process, and Physical Evidence creates a cohesive customer experience across physical and digital channels.',
    concepts: [
      {
        heading: '4.5.1 Product life cycle, extension strategies, BCG matrix & branding',
        detail:
          'Products move through Launch, Growth, Maturity, and Decline, extended via redesign or new markets. The Boston Matrix classifies Stars, Cash Cows, Question Marks, and Dogs to balance portfolio cash flow alongside brand loyalty.',
      },
      {
        heading: '4.5.2 Pricing strategies & distribution channels (Place)',
        detail:
          'Pricing methods include cost-plus, penetration (low entry price for volume), price skimming (high launch price for innovators), loss leader, predatory, and dynamic pricing. Place ranges from zero-level direct-to-consumer e-commerce to multi-tier wholesalers/retailers.',
      },
      {
        heading: '4.5.3 Promotion, People, Process & Physical Evidence',
        detail:
          'Promotion blends above-the-line mass ads, below-the-line PR/loyalty, and social media influencers. Services rely critically on trained People, frictionless booking/delivery Processes, and tangible Physical Evidence (store ambience, clean UI, packaging).',
      },
      {
        heading: '4.5.4 Integrated 7 Ps & omni-channel marketing consistency (HL)',
        hlOnly: true,
        detail:
          'Every element of the 7 Ps must reinforce the same brand positioning—for instance, luxury skimming pricing fails if paired with discount-bin packaging or slow customer service.',
      },
    ],
    workedExample: {
      scenario: 'A flagship smartphone launches at $1,299 before dropping to $999 a year later. Identify the pricing strategy and one prerequisite.',
      analysis:
        'Price skimming captures high margins from tech early adopters; it requires a strong brand USP, patent protection, and inelastic launch demand.',
    },
    markschemeChecklist: [
      'Always check alignment across ALL 7 Ps—especially People, Process, and Physical Evidence for service businesses.',
      'Connect BCG Cash Cows explicitly to funding Question Marks and Stars.',
      'Distinguish above-the-line (paid mass media) from below-the-line (targeted direct/PR/sales promotions).',
    ],
    quickCheck: {
      question: 'In the Boston Consulting Group (BCG) matrix, which product category generates steady surplus cash in a low-growth market where the firm holds high market share?',
      options: ['Question Mark (Problem Child)', 'Cash Cow', 'Dog'],
      correctIndex: 1,
      explanation: 'Cash Cows dominate mature markets with low investment needs, generating cash to fund rising Question Marks and Stars.',
    },
  },
  {
    topicId: 'bm-4',
    subIndex: 5,
    title: '4.6 International marketing (HL)',
    summary:
      'Entering overseas markets unlocks scale and spreads risk, yet demands careful localization across cultural norms, legal rules, and ethical standards.',
    concepts: [
      {
        heading: '4.6.1 International market entry methods (HL)',
        hlOnly: true,
        detail:
          'Firms expand globally via exporting, e-commerce, licensing, international franchising, joint ventures with local partners, or wholly owned foreign direct investment (FDI)—balancing speed and capital risk against control.',
      },
      {
        heading: '4.6.2 Cultural, legal & ethical barriers in global marketing (HL)',
        hlOnly: true,
        detail:
          'Successful global marketers practice "glocalization"—adapting menus, colors, slogans, and payment methods to local customs and laws while preserving global brand identity and avoiding unethical dumping or cultural insensitivity.',
      },
    ],
    workedExample: {
      scenario: 'Why do global fast-food chains localize menus heavily in India and Japan while keeping identical golden-arch branding?',
      analysis:
        'Glocalization respects religious dietary norms and local tastes to win mass adoption while still leveraging global brand recognition and supply-chain standards.',
    },
    markschemeChecklist: [
      'Compare low-risk/low-control entry (exporting/licensing) with high-risk/high-control entry (FDI/acquisition).',
      'Cite concrete cultural, linguistic, legal, and currency barriers in international marketing evaluations.',
    ],
    quickCheck: {
      question: 'Which international entry strategy best gives a foreign brand local regulatory insight while sharing start-up risk?',
      options: ['Forming a joint venture with an established local company', 'Pure domestic product orientation', 'Eliminating all market research'],
      correctIndex: 0,
      explanation: 'Joint ventures combine foreign brand/tech strengths with a domestic partner’s distribution and cultural knowledge.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 5: OPERATIONS MANAGEMENT (9 sections · 8 SL / 19 HL)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'bm-5',
    subIndex: 0,
    title: '5.1 Introduction to operations management',
    summary:
      'Operations management transforms inputs into goods and services efficiently while balancing ecological, social, and economic sustainability.',
    concepts: [
      {
        heading: '5.1.1 Role of operations & adding value',
        detail:
          'Operations coordinates procurement, production, logistics, and quality across goods and services to maximize added value (output value minus input cost) reliably on time.',
      },
      {
        heading: '5.1.2 Ecological, social & economic sustainability in operations',
        detail:
          'Triple-bottom-line operations cut carbon/waste (ecological), ensure fair wages and safe workplaces across suppliers (social), and maintain long-term cost efficiency (economic) so growth does not deplete future resources.',
      },
    ],
    workedExample: {
      scenario: 'A clothing brand switches from virgin polyester to closed-loop recycled cotton. Analyze the sustainability trade-off.',
      analysis:
        'Ecological and social sustainability improve strongly alongside brand equity, though higher initial material costs challenge short-run economic margins until scale lowers unit prices.',
    },
    markschemeChecklist: [
      'Address all three pillars of sustainability: ecological, social, and economic.',
      'Link operations decisions directly to marketing promises (quality, delivery speed) and finance budgets.',
    ],
    quickCheck: {
      question: 'Which operational practice directly advances ecological sustainability?',
      options: [
        'Designing circular packaging that can be reused or composted with minimal landfill waste',
        'Cutting workplace safety training to save money',
        'Increasing overproduction to create surplus scrap',
      ],
      correctIndex: 0,
      explanation: 'Ecological sustainability minimizes resource depletion, emissions, and physical waste throughout the product lifecycle.',
    },
  },
  {
    topicId: 'bm-5',
    subIndex: 1,
    title: '5.2 Operations methods',
    summary:
      'Choosing between job, batch, mass/flow production, and mass customization balances customization and worker engagement against unit cost and output volume.',
    concepts: [
      {
        heading: '5.2.1 Job, batch & mass/flow production',
        detail:
          'Job production crafts bespoke one-off items with high quality/margins but high unit cost; batch makes groups of identical units allowing variety between runs; mass/flow runs continuous automated lines for ultra-low unit cost but low flexibility.',
      },
      {
        heading: '5.2.2 Mass customization & choosing the optimal method',
        detail:
          'Mass customization combines modular CAD/CAM automation with customer choice (e.g., build-to-order laptops or sneakers), achieving near-mass unit costs alongside individualized value.',
      },
    ],
    workedExample: {
      scenario: 'Recommend a production method for (a) an architectural wedding cake and (b) bottled sparkling water.',
      analysis:
        '(a) Job production for bespoke design and craftsmanship; (b) Mass/flow production for high-volume standardized output and minimal unit cost.',
    },
    markschemeChecklist: [
      'Evaluate production methods on unit cost, flexibility/customization, setup time, capital cost, and worker motivation.',
      'Explain why mass customization relies on modular components and flexible digital tooling.',
    ],
    quickCheck: {
      question: 'Which production method best fits a bakery making 200 blueberry muffins, cleaning the ovens, then baking 200 sourdough loaves?',
      options: ['Job production', 'Batch production', 'Continuous flow production'],
      correctIndex: 1,
      explanation: 'Batch production manufactures discrete groups of identical items before switching equipment to another variety.',
    },
  },
  {
    topicId: 'bm-5',
    subIndex: 2,
    title: '5.3 Lean production and quality management (HL)',
    summary:
      'Lean methods eliminate waste through Kaizen, Just-in-Time inventory, and Total Quality Management so defects are prevented rather than inspected out.',
    concepts: [
      {
        heading: '5.3.1 Lean production: Kaizen, JIT, JIC & cradle-to-cradle (HL)',
        hlOnly: true,
        detail:
          'Lean strips out waste (overproduction, defects, waiting, excess stock). Kaizen empowers staff for continuous small improvements; Just-in-Time (JIT) eliminates buffer stock (low holding cost, high supply-shock risk) vs. Just-in-Case (JIC); cradle-to-cradle designs zero-waste recyclable loops.',
      },
      {
        heading: '5.3.2 Quality control, quality assurance & TQM (HL)',
        hlOnly: true,
        detail:
          'Quality Control inspects finished output at the end (catches defects late, creates scrap). Quality Assurance designs defect-proof processes upfront; Total Quality Management (TQM) embeds zero-defect responsibility into every employee’s culture.',
      },
      {
        heading: '5.3.3 Quality circles, benchmarking & ISO standards (HL)',
        hlOnly: true,
        detail:
          'Quality circles gather frontline teams to solve operational bottlenecks; benchmarking measures processes against best-in-class rivals; ISO 9001 certification signals verified international quality management to corporate buyers.',
      },
    ],
    workedExample: {
      scenario: 'During a global shipping delay, why did an automaker using strict JIT suffer immediate factory shutdowns?',
      analysis:
        'JIT intentionally eliminates buffer stock to cut warehousing costs, leaving zero safety margin when a single supplier shipment is delayed—prompting many firms to blend hybrid JIC safety buffers.',
    },
    markschemeChecklist: [
      'Contrast end-of-line Quality Control (reactive) with process-wide Quality Assurance and cultural TQM (proactive).',
      'Weigh JIT working-capital savings against supply-chain fragility.',
      'Explain cradle-to-cradle design as closing material loops rather than merely slowing down landfill disposal.',
    ],
    quickCheck: {
      question: 'How does Quality Assurance differ fundamentally from traditional Quality Control?',
      options: [
        'Quality Assurance builds prevention into every production step rather than only inspecting finished goods for defects.',
        'Quality Assurance eliminates all employee training.',
        'Quality Assurance allows higher defect rates to increase speed.',
      ],
      correctIndex: 0,
      explanation: 'Quality Assurance prevents errors during production, reducing scrap, rework, and inspection bottlenecks.',
    },
  },
  {
    topicId: 'bm-5',
    subIndex: 3,
    title: '5.4 Location',
    summary:
      'Strategic location, outsourcing, offshoring, and reshoring balance land and wage costs against logistics speed, talent pools, and ethical supply-chain control.',
    concepts: [
      {
        heading: '5.4.1 Quantitative & qualitative location factors',
        detail:
          'Quantitative factors include land rent, wages, transport distance, and tax incentives. Qualitative factors include infrastructure reliability, skilled labor availability, proximity to customers, brand image, and political stability.',
      },
      {
        heading: '5.4.2 Outsourcing, offshoring & reshoring (insourcing)',
        detail:
          'Outsourcing hires third-party specialists (e.g., IT or payroll) to focus on core strengths; offshoring moves operations abroad for cost or market access; reshoring brings production back home to boost quality control, cut shipping emissions, and avoid geopolitical disruption.',
      },
    ],
    workedExample: {
      scenario: 'Why might a European luxury watchmaker reshore case assembly back from overseas despite higher local wages?',
      analysis:
        'Reshoring protects "Made in Switzerland/Europe" brand prestige, shortens lead times, reduces carbon footprint, and prevents intellectual property leaks.',
    },
    markschemeChecklist: [
      'Distinguish outsourcing (hiring an external firm—domestic OR foreign) from offshoring (relocating across borders—own plant OR outsourced).',
      'Balance quantitative cost savings against qualitative risks (quality slippage, PR backlash, lead times).',
    ],
    quickCheck: {
      question: 'A US tech firm builds and owns its own customer-support center in Manila. Which strategy is this?',
      options: ['Domestic outsourcing', 'Offshoring (without outsourcing)', 'Reshoring'],
      correctIndex: 1,
      explanation: 'Moving an operation to another country while still owning and staffing it internally is offshoring (not outsourcing).',
    },
  },
  {
    topicId: 'bm-5',
    subIndex: 4,
    title: '5.5 Break-even analysis',
    summary:
      'Break-even charts and contribution formulas identify the exact unit sales needed to cover fixed costs, quantify the Margin of Safety, and model target profit.',
    concepts: [
      {
        heading: '5.5.1 Break-even output, unit contribution & break-even charts',
        detail:
          'Contribution per unit = Price − Variable Cost per unit. Break-Even Quantity (BEQ) = Fixed Costs ÷ Contribution per unit (always round UP to the next whole unit). On a break-even chart, Total Revenue intersects Total Cost at BEQ.',
      },
      {
        heading: '5.5.2 Margin of safety, target profit & evaluation of break-even',
        detail:
          'Margin of Safety = Current/Forecast Output − BEQ measures the cushion before losses begin. Target Profit Output = (Fixed Costs + Target Profit) ÷ Contribution per unit. Limitations include assuming constant prices, linear costs, and all output sold.',
      },
    ],
    workedExample: {
      scenario: 'Fixed costs = $30,000, Selling price = $50, Variable cost = $20, Forecast sales = 1,400 units. Compute BEQ, Margin of Safety, and output for $15,000 profit.',
      analysis:
        'Unit contribution = $50 − $20 = $30. BEQ = $30,000 / $30 = 1,000 units. Margin of Safety = 1,400 − 1,000 = 400 units. Target Profit Output = ($30,000 + $15,000) / $30 = 1,500 units.',
    },
    markschemeChecklist: [
      'Compute Contribution per unit = P − AVC first and label all axes on break-even charts (Costs/Revenue in $ vs. Output in units).',
      'Always round fractional break-even quantities UP to the next whole unit.',
      'Critique break-even’s static linear assumptions (ignores bulk discounts, multi-product mixes, unsold stock).',
    ],
    quickCheck: {
      question: 'If fixed costs are $24,000, selling price is $40, and variable cost is $16 per unit, what is the break-even output?',
      options: ['600 units', '1,000 units', '1,500 units'],
      correctIndex: 1,
      explanation: 'Contribution per unit = $40 − $16 = $24; BEQ = $24,000 ÷ $24 = 1,000 units.',
    },
  },
  {
    topicId: 'bm-5',
    subIndex: 5,
    title: '5.6 Production planning (HL)',
    summary:
      'Managing supply chains, capacity utilization, productivity, defect rates, and make-or-buy math keeps factories running profitably without bottlenecks.',
    concepts: [
      {
        heading: '5.6.1 Supply chain management, stock control & capacity utilization (HL)',
        hlOnly: true,
        detail:
          'Stock control charts track reorder levels, lead times, and buffer stock to avoid stock-outs. Capacity utilization = (Actual Output ÷ Maximum Capacity) × 100%; running near 100% lowers unit fixed costs but leaves zero room for maintenance or rush orders.',
      },
      {
        heading: '5.6.2 Defect rate, productivity & make-or-buy analysis (HL)',
        hlOnly: true,
        detail:
          'Defect rate = (Defective units ÷ Total output) × 100%; Labor productivity = Total output ÷ Workers. Make-or-buy compares Cost to Make [FC + (VC × Q)] against Cost to Buy [Price × Q] alongside quality and supplier reliability.',
      },
    ],
    workedExample: {
      scenario: 'Cost to make 2,000 brackets: FC = $10,000, VC = $4/unit. Supplier quote: $10/unit. Should the firm make or buy?',
      analysis:
        'Cost to Make = $10,000 + ($4 × 2,000) = $18,000 vs. Cost to Buy = $10 × 2,000 = $20,000. Making saves $2,000, provided internal capacity and quality meet specifications.',
    },
    markschemeChecklist: [
      'Evaluate BOTH low capacity utilization (high unit fixed cost, wasted assets) and 98–100% utilization (burnout, zero maintenance margin).',
      'Pair quantitative Make-or-Buy totals with qualitative considerations (spare capacity, IP secrecy, supplier reliability).',
    ],
    quickCheck: {
      question: 'A factory has maximum capacity of 5,000 units/month and currently produces 4,250 units. What is its capacity utilization?',
      options: ['75%', '85%', '118%'],
      correctIndex: 1,
      explanation: 'Capacity utilization = (4,250 ÷ 5,000) × 100% = 85%.',
    },
  },
  {
    topicId: 'bm-5',
    subIndex: 6,
    title: '5.7 Crisis management and contingency planning (HL)',
    summary:
      'Proactive contingency plans and transparent, rapid crisis responses protect human safety, brand trust, and business continuity during unexpected shocks.',
    concepts: [
      {
        heading: '5.7.1 Crisis management: transparency, communication, speed & control (HL)',
        hlOnly: true,
        detail:
          'Effective crisis management follows four principles: Transparency (honest accountability), Communication (unified spokesperson to all stakeholders), Speed (acting within hours before rumors explode), and Control (containment and root-cause remediation).',
      },
      {
        heading: '5.7.2 Contingency planning: resilience vs. cost trade-offs (HL)',
        hlOnly: true,
        detail:
          'Contingency planning prepares backup suppliers, data recovery drills, and crisis protocols BEFORE disasters strike. It costs time and money for events that may never happen, yet dramatically shortens recovery and lowers insurance premiums.',
      },
    ],
    workedExample: {
      scenario: 'A food manufacturer discovers bacterial contamination in one batch. Apply the four crisis-management principles.',
      analysis:
        'Immediately halt distribution (Control), issue a public recall within hours (Speed), openly disclose affected lot numbers (Transparency), and keep retailers/consumers updated via one official channel (Communication).',
    },
    markschemeChecklist: [
      'Distinguish proactive Contingency Planning (before) from reactive Crisis Management (during/after).',
      'Apply all four IB crisis lenses: Transparency, Communication, Speed, Control.',
    ],
    quickCheck: {
      question: 'How does contingency planning differ from crisis management?',
      options: [
        'Contingency planning prepares response protocols in advance; crisis management executes decisions during an actual emergency.',
        'Contingency planning is strictly for marketing; crisis management is strictly for HR.',
        'Contingency planning guarantees crises can never occur.',
      ],
      correctIndex: 0,
      explanation: 'Contingency planning builds readiness proactively, whereas crisis management leads real-time response when shocks hit.',
    },
  },
  {
    topicId: 'bm-5',
    subIndex: 7,
    title: '5.8 Research and development (R&D) (HL)',
    summary:
      'Sustained R&D fuels product and process innovation, protected by intellectual property rights that allow firms to recoup high upfront development costs.',
    concepts: [
      {
        heading: '5.8.1 Product, process, adaptive & innovative R&D (HL)',
        hlOnly: true,
        detail:
          'R&D develops new goods (product innovation) or faster/greener manufacturing (process innovation), spanning incremental/adaptive upgrades and disruptive breakthroughs—balancing high failure risk and cash burn against first-mover advantage.',
      },
      {
        heading: '5.8.2 Intellectual property: patents, copyrights & trademarks (HL)',
        hlOnly: true,
        detail:
          'Patents grant time-limited monopoly rights over technical inventions; copyrights protect creative works and software code; trademarks safeguard logos and brand names—incentivizing R&D investment while raising ethical access debates (e.g., medicines).',
      },
    ],
    workedExample: {
      scenario: 'Why do pharmaceutical firms rely heavily on 20-year patents to justify billion-dollar clinical trials?',
      analysis:
        'Without temporary exclusivity, generic rivals could copy approved drugs instantly at low cost, preventing innovators from recovering R&D expenditure on failed candidate compounds.',
    },
    markschemeChecklist: [
      'Distinguish patents (inventions), copyrights (creative/software), and trademarks (brand identity).',
      'Weigh first-mover advantages against R&D costs, long payback periods, and rapid technological obsolescence.',
    ],
    quickCheck: {
      question: 'Which intellectual property right legally protects a newly invented battery chemistry from being copied for up to 20 years?',
      options: ['Trademark', 'Patent', 'Copyright'],
      correctIndex: 1,
      explanation: 'Patents protect novel, useful technical inventions and manufacturing processes.',
    },
  },
  {
    topicId: 'bm-5',
    subIndex: 8,
    title: '5.9 Management information systems (MIS) (HL)',
    summary:
      'Modern MIS platforms harness big data, cloud infrastructure, IoT, and AI analytics to speed operational decisions while demanding strict cybersecurity and data ethics.',
    concepts: [
      {
        heading: '5.9.1 Data analytics, databases & cybersecurity infrastructure (HL)',
        hlOnly: true,
        detail:
          'MIS transforms raw operational data (POS sales, inventory sensors, CRM logs) into real-time executive dashboards. Organizations must defend cloud networks against ransomware, phishing, and data breaches that cause legal fines and trust collapse.',
      },
      {
        heading: '5.9.2 AI, IoT, customer loyalty & ethical data governance (HL)',
        hlOnly: true,
        detail:
          'IoT sensors track live cold-chain logistics while AI models predict demand and personalize loyalty offers. Ethical MIS governance requires transparent consent, algorithmic bias audits, and compliance with privacy regulations like GDPR.',
      },
    ],
    workedExample: {
      scenario: 'A supermarket uses loyalty-card data analytics to personalize coupons. State one operational benefit and one ethical risk.',
      analysis:
        'Benefit: sharper demand forecasting cuts food waste and boosts repeat sales. Risk: unauthorized data sharing or profiling sensitive health/income traits breaches customer privacy and trust.',
    },
    markschemeChecklist: [
      'Connect data analytics directly to faster, evidence-based decisions across Marketing, HR, Finance, and Operations.',
      'Evaluate cybersecurity costs, employee digital divide, and consumer privacy ethics (GDPR/consent).',
    ],
    quickCheck: {
      question: 'What is the primary operational risk of centralizing customer payment and behavioral data inside a cloud MIS?',
      options: [
        'Cyberattacks or data breaches causing financial penalties, downtime, and severe reputational harm',
        'Inability to generate real-time sales reports',
        'Elimination of digital marketing channels',
      ],
      correctIndex: 0,
      explanation: 'High-value centralized databases require rigorous cybersecurity, encryption, and ethical access controls.',
    },
  },
];

export const LESSONS_BUSINESS = buildSubtopicLessonMap(BUSINESS_SPECS);

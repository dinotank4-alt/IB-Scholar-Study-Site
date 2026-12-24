export type SubjectGroupNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface AssessmentComponent {
  name: string;
  hlWeight: number;
  slWeight: number;
  duration: string;
  focus: string;
}

export interface SyllabusTopic {
  id: string;
  code: string;
  title: string;
  hlOnly?: boolean;
  subtopics: string[];
  examFocus: string;
}

export interface KeyFramework {
  label: string;
  expression: string;
  usage: string;
}

export interface SubjectData {
  id: string;
  name: string;
  shortName: string;
  group: SubjectGroupNumber;
  groupLabel: string;
  syllabusCycle: string;
  overview: string;
  iaSummary: string;
  assessments: AssessmentComponent[];
  topics: SyllabusTopic[];
  frameworks: KeyFramework[];
  examinerPitfalls: string[];
}

export const SUBJECT_GROUPS: { id: SubjectGroupNumber; label: string; shortLabel: string }[] = [
  { id: 1, label: 'Group 1: Language & Literature', shortLabel: 'Group 1' },
  { id: 2, label: 'Group 2: Language Acquisition', shortLabel: 'Group 2' },
  { id: 3, label: 'Group 3: Individuals & Societies', shortLabel: 'Group 3' },
  { id: 4, label: 'Group 4: Sciences', shortLabel: 'Group 4' },
  { id: 5, label: 'Group 5: Mathematics', shortLabel: 'Group 5' },
  { id: 6, label: 'Group 6: The Arts', shortLabel: 'Group 6' },
];

export const IB_SUBJECTS: SubjectData[] = [
  {
    id: 'eng-a-langlit',
    name: 'English A: Language & Literature',
    shortName: 'English A L&L',
    group: 1,
    groupLabel: 'Studies in Language & Literature',
    syllabusCycle: 'First assessment 2021',
    overview:
      'Investigates how meaning is constructed across literary works and non-literary bodies of work through seven central concepts: identity, culture, creativity, communication, perspective, transformation, and representation.',
    iaSummary:
      'Individual Oral (15 min): 10-minute prepared analysis of one literary extract and one non-literary extract linked to a shared Global Issue, followed by 5 minutes of examiner questioning.',
    assessments: [
      {
        name: 'Paper 1: Guided Textual Analysis',
        hlWeight: 35,
        slWeight: 35,
        duration: 'HL 2h 15m · SL 1h 15m',
        focus: 'Unseen non-literary text(s); HL analyzes both texts, SL chooses one.',
      },
      {
        name: 'Paper 2: Comparative Essay',
        hlWeight: 25,
        slWeight: 35,
        duration: '1h 45m',
        focus: 'Compare and contrast two literary works in response to one of four unseen prompts.',
      },
      {
        name: 'HL Essay',
        hlWeight: 20,
        slWeight: 0,
        duration: '1,200–1,500 words',
        focus: 'Formal academic line of inquiry on one literary work or non-literary body of work (HL only).',
      },
      {
        name: 'Individual Oral (IA)',
        hlWeight: 20,
        slWeight: 30,
        duration: '15 minutes',
        focus: 'Balanced analysis of authorial choices across one literary and one non-literary extract on a Global Issue.',
      },
    ],
    topics: [
      {
        id: 'eng-1',
        code: 'AoE 1',
        title: 'Readers, Writers & Texts',
        subtopics: [
          '1.1 Authorial choices, register, tone & voice',
          '1.2 Non-literary text types & conventions',
          '1.3 Visual rhetoric, layout & multimodal persuasion',
          '1.4 Audience reception & interpretive ambiguity',
        ],
        examFocus: 'Anchor every Paper 1 paragraph in specific textual features and their deliberate effect on the target reader.',
      },
      {
        id: 'eng-2',
        code: 'AoE 2',
        title: 'Time & Space',
        subtopics: [
          '2.1 Historical, cultural & political contexts',
          '2.2 Shifting interpretations across eras',
          '2.3 Representation of identity, power & marginalization',
          '2.4 Translation, cultural transfer & dialect',
        ],
        examFocus: 'Integrate context organically into Paper 2 comparisons rather than dumping isolated biographical paragraphs.',
      },
      {
        id: 'eng-3',
        code: 'AoE 3',
        title: 'Intertextuality: Connecting Texts',
        subtopics: [
          '3.1 Comparative thesis formulation across works',
          '3.2 Genre conventions: drama, prose & poetry',
          '3.3 Intertextual allusions, parody & adaptation',
        ],
        examFocus: 'Maintain a 50/50 comparative balance throughout Paper 2 using integrated point-by-point paragraphs.',
      },
      {
        id: 'eng-4',
        code: 'IO / IA',
        title: 'Global Issues & the Individual Oral',
        subtopics: [
          '4.1 Selecting & narrowing a transnational Global Issue',
          '4.2 Balancing extract micro-analysis & wider work',
          '4.3 Oral delivery, transitions & examiner Q&A',
        ],
        examFocus: 'Avoid summarizing plot; evaluate how specific formal techniques construct the Global Issue.',
      },
      {
        id: 'eng-5',
        code: 'HL Essay',
        title: 'HL Essay Line of Inquiry (HL)',
        hlOnly: true,
        subtopics: [
          '5.1 Conceptual line of inquiry & the 7 key concepts',
          '5.2 Structuring a 1,200–1,500 word academic argument',
          '5.3 Integrating scholarly criticism & textual precision',
        ],
        examFocus: 'Never reuse a text already allocated to your Individual Oral or Paper 2.',
      },
    ],
    frameworks: [
      {
        label: 'Paper 1 Analysis Structure',
        expression: 'CATS: Context · Audience · Text Type · Stylistic Devices',
        usage: 'Use during the 5-minute reading period to map thesis and three analytical body paragraphs.',
      },
      {
        label: 'Individual Oral Global Issue Test',
        expression: 'Significant + Transnational + Visible in Everyday Local Contexts',
        usage: 'Verify your Global Issue passes all three IB criteria before selecting your 40-line extracts.',
      },
      {
        label: 'Paper 2 Criterion B Rule',
        expression: 'Technique (Authorial Choice) -> Effect -> Comparative Claim',
        usage: 'Examiners cap essays that compare plot events without comparing literary methods.',
      },
    ],
    examinerPitfalls: [
      'Feature-spotting without explaining how a rhetorical or literary device affects meaning.',
      'Treating Paper 2 as two separate mini-essays instead of weaving sustained comparison.',
      'Choosing a Global Issue for the Individual Oral that is too broad (e.g., "war" instead of "how state propaganda normalizes civilian complicity").',
    ],
  },
  {
    id: 'french-b',
    name: 'French B',
    shortName: 'French B',
    group: 2,
    groupLabel: 'Language Acquisition',
    syllabusCycle: 'First assessment 2020',
    overview:
      'Develops communicative fluency and Francophone intercultural understanding across France, Québec, West & North Africa, Belgium, and Switzerland through five prescribed themes, authentic text types, and (HL) two French literary works.',
    iaSummary:
      'Individual Oral (12–15 min): SL describes and discusses a visual stimulus tied to a Francophone theme; HL analyzes a 300-word extract from a studied French literary work followed by general thematic discussion.',
    assessments: [
      {
        name: 'Paper 1: Productive Skills (Writing)',
        hlWeight: 25,
        slWeight: 25,
        duration: 'HL 1h 30m · SL 1h 15m',
        focus: 'One written task selecting the optimal French text type (HL 450–600 words, SL 250–400 words).',
      },
      {
        name: 'Paper 2: Receptive Skills',
        hlWeight: 50,
        slWeight: 50,
        duration: 'HL 2h · SL 1h 45m',
        focus: 'Listening comprehension (25%) and reading comprehension (25%) across authentic Francophone audio and texts.',
      },
      {
        name: 'Individual Oral Assessment (IA)',
        hlWeight: 25,
        slWeight: 25,
        duration: '12–15 minutes',
        focus: 'Prepared presentation (3–4 min), follow-up discussion, and general conversation on a second IB theme.',
      },
    ],
    topics: [
      {
        id: 'frb-1',
        code: 'Theme 1',
        title: 'Identités (Identities)',
        subtopics: [
          '1.1 Modes de vie, santé et bien-être',
          '1.2 Croyances, valeurs et identité francophone',
          '1.3 Sous-cultures, langue et expression de soi',
        ],
        examFocus: 'Reference Francophone traditions (laïcité, gastronomie, bilingualisme au Québec) and use nuanced connectors (néanmoins, cependant).',
      },
      {
        id: 'frb-2',
        code: 'Theme 2',
        title: 'Expériences (Experiences)',
        subtopics: [
          '2.1 Loisirs, vacances et tourisme durable',
          '2.2 Récits de vie, rites de passage et coutumes',
          '2.3 Migration, diaspora francophone et rencontres',
        ],
        examFocus: 'Contrast passé composé (completed actions) and imparfait (background/habits) accurately alongside plus-que-parfait.',
      },
      {
        id: 'frb-3',
        code: 'Theme 3',
        title: 'Ingéniosité humaine (Human Ingenuity)',
        subtopics: [
          '3.1 Cinéma, arts, bande dessinée et architecture',
          '3.2 Médias, esprit critique et culture numérique',
          '3.3 Innovation scientifique et éthique technologique',
        ],
        examFocus: 'Match French text-type conventions cleanly (courriel formel, tribune, critique, discours, billet de blogue).',
      },
      {
        id: 'frb-4',
        code: 'Theme 4',
        title: 'Organisation sociale (Social Organization)',
        subtopics: [
          '4.1 Relations sociales, famille et vie associative',
          '4.2 Systèmes éducatifs et monde du travail',
          '4.3 Lois, citoyenneté et engagement social',
        ],
        examFocus: 'Maintain strict tu vs. vous consistency and formal French letter salutations (Veuillez agréer...).',
      },
      {
        id: 'frb-5',
        code: 'Theme 5',
        title: 'Partage de la planète (Sharing the Planet)',
        subtopics: [
          '5.1 Environnement, climat et villes durables',
          '5.2 Droits humains, égalité et consommation éthique',
          '5.3 Mondialisation, paix et francophonie mondiale',
        ],
        examFocus: 'Deploy subjonctif présent (il faut que, bien que, avant que) and si-clauses (imparfait + conditionnel) to reach Band 7 Language.',
      },
      {
        id: 'frb-6',
        code: 'HL Lit',
        title: 'Œuvres littéraires francophones (HL)',
        hlOnly: true,
        subtopics: [
          '6.1 Analyse d’un extrait littéraire et style d’auteur',
          '6.2 Personnages, thèmes et contexte francophone',
          '6.3 De l’exposé littéraire à la discussion générale',
        ],
        examFocus: 'Tie short French quotes directly to character dilemmas and cultural themes rather than summarizing plot.',
      },
    ],
    frameworks: [
      {
        label: 'French Paper 1 Conceptual Checklist',
        expression: 'Public (tu/vous) + Contexte + Objectif + Type de texte + Registre',
        usage: 'Verify salutations, headlines, sign-offs, and pronoun consistency to unlock full Criterion C marks.',
      },
      {
        label: 'Band 7 French Grammar Toolkit',
        expression: 'Subjonctif (bien que / il faut que) · Si + Imparfait → Conditionnel · Pronoms (y / en / dont)',
        usage: 'Weave varied complex structures naturally to push Criterion A above the mid-band.',
      },
    ],
    examinerPitfalls: [
      'Mixing tu and vous within the same French letter, speech, or editorial.',
      'Forgetting subjonctif triggers like "bien que" or "il est essentiel que" in persuasive writing.',
      'Writing outside the Paper 1 word window (SL 250–400 words; HL 450–600 words).',
    ],
  },
  {
    id: 'mandarin-b',
    name: 'Mandarin B',
    shortName: 'Mandarin B',
    group: 2,
    groupLabel: 'Language Acquisition',
    syllabusCycle: 'First assessment 2020',
    overview:
      'Builds communicative proficiency and intercultural literacy across Mainland China, Taiwan, Singapore, Hong Kong, and Chinese diaspora communities through five prescribed themes, authentic Chinese text formats, and (HL) two Chinese literary works.',
    iaSummary:
      'Individual Oral (12–15 min): SL describes and discusses a visual stimulus linked to Chinese-speaking culture; HL analyzes a ~300-character literary extract followed by general thematic conversation.',
    assessments: [
      {
        name: 'Paper 1: Productive Skills (Writing)',
        hlWeight: 25,
        slWeight: 25,
        duration: 'HL 1h 30m · SL 1h 15m',
        focus: 'One written task selecting the best Chinese text type (HL 540–720 characters, SL 300–480 characters).',
      },
      {
        name: 'Paper 2: Receptive Skills',
        hlWeight: 50,
        slWeight: 50,
        duration: 'HL 2h · SL 1h 45m',
        focus: 'Listening comprehension (25%) and reading comprehension (25%) across authentic Mandarin audio and texts.',
      },
      {
        name: 'Individual Oral Assessment (IA)',
        hlWeight: 25,
        slWeight: 25,
        duration: '12–15 minutes',
        focus: 'Prepared presentation (3–4 min), follow-up discussion, and general conversation on a second IB theme.',
      },
    ],
    topics: [
      {
        id: 'mnb-1',
        code: 'Theme 1',
        title: '身份认同 (Identities)',
        subtopics: [
          '1.1 生活方式、饮食健康与身心平衡',
          '1.2 信仰、价值观与华人文化认同',
          '1.3 青年亚文化、语言与自我表达',
        ],
        examFocus: 'Integrate authentic cultural perspectives (饮食养生, 孝道, 方言与普通话) and crisp four-character idioms (成语) naturally.',
      },
      {
        id: 'mnb-2',
        code: 'Theme 2',
        title: '体验 (Experiences)',
        subtopics: [
          '2.1 休闲娱乐、假期与生态旅游',
          '2.2 人生故事、传统节日与习俗',
          '2.3 移民、华侨社区与跨文化交流',
        ],
        examFocus: 'Use aspect particles (了、过、着) and temporal frames (……的时候、自从……以来) cleanly in narrative recounts.',
      },
      {
        id: 'mnb-3',
        code: 'Theme 3',
        title: '人类发明创造 (Human Ingenuity)',
        subtopics: [
          '3.1 电影、艺术表达与现代建筑',
          '3.2 社交媒体、信息素养与数字文化',
          '3.3 科技创新与人工智能伦理',
        ],
        examFocus: 'Apply Chinese text-type layouts accurately (正式信函敬语、演讲稿称呼、博客标题、倡议书落款).',
      },
      {
        id: 'mnb-4',
        code: 'Theme 4',
        title: '社会组织 (Social Organization)',
        subtopics: [
          '4.1 家庭结构、社区互助与公民生活',
          '4.2 教育制度、升学压力与职场变化',
          '4.3 法律秩序与青年社会参与',
        ],
        examFocus: 'Control register carefully using 您 vs. 你, formal written vocabulary (书面语), and structured paired conjunctions.',
      },
      {
        id: 'mnb-5',
        code: 'Theme 5',
        title: '共享地球 (Sharing the Planet)',
        subtopics: [
          '5.1 环境保护、低碳出行与绿色城市',
          '5.2 平等权利与理性环保消费',
          '5.3 全球化、文化传承与国际合作',
        ],
        examFocus: 'Use complex paired structures (不但……而且……, 尽管……但是……, 只有……才……, 把/被 sentences) to reach Band 7 Language.',
      },
      {
        id: 'mnb-6',
        code: 'HL Lit',
        title: '中文文学作品研读 (HL)',
        hlOnly: true,
        subtopics: [
          '6.1 文学节选细读与修辞手法分析',
          '6.2 人物刻画、主题与华人社会背景',
          '6.3 从文学赏析自然过渡到主题讨论',
        ],
        examFocus: 'Analyze diction, symbolism, and character tension in the extract rather than retelling the plot.',
      },
    ],
    frameworks: [
      {
        label: 'Mandarin Paper 1 Text Conventions',
        expression: '标题 + 称呼 (尊敬的/亲爱的) + 正文分段 + 祝福语 (此致敬礼) + 署名与日期',
        usage: 'Proper Chinese formatting and character count (SL 300–480; HL 540–720) anchor top Criterion C marks.',
      },
      {
        label: 'Band 7 Mandarin Grammar Patterns',
        expression: '把/被句 · 不但……而且…… · 尽管……但是…… · 只有……才…… · 恰当成语',
        usage: 'Combine paired logical connectors with formal written vocabulary (书面语) over repetitive spoken phrases.',
      },
    ],
    examinerPitfalls: [
      'Using casual spoken fillers (然后、就是说) repeatedly in a formal Mandarin letter, speech, or editorial.',
      'Miscounting character windows (SL 300–480 characters; HL 540–720 characters) or omitting date/signature blocks.',
      'Overusing memorized 成语 (idioms) in contexts where they do not fit naturally.',
    ],
  },
  {
    id: 'spanish-b',
    name: 'Spanish B',
    shortName: 'Spanish B',
    group: 2,
    groupLabel: 'Language Acquisition',
    syllabusCycle: 'First assessment 2020',
    overview:
      'Develops communicative fluency and Hispanic intercultural understanding across Spain, Latin America, and Spanish-speaking communities worldwide through five prescribed themes, authentic text conventions, and (HL) two Spanish literary works.',
    iaSummary:
      'Individual Oral (12–15 min): SL describes and discusses a visual stimulus rooted in Hispanic culture; HL analyzes a 300-word extract from a studied Spanish literary work followed by general thematic discussion.',
    assessments: [
      {
        name: 'Paper 1: Productive Skills (Writing)',
        hlWeight: 25,
        slWeight: 25,
        duration: 'HL 1h 30m · SL 1h 15m',
        focus: 'One written task choosing the optimal Spanish text type from three options (HL 450–600 words, SL 250–400 words).',
      },
      {
        name: 'Paper 2: Receptive Skills',
        hlWeight: 50,
        slWeight: 50,
        duration: 'HL 2h · SL 1h 45m',
        focus: 'Listening comprehension (25%) and reading comprehension (25%) across authentic Spanish audio and texts.',
      },
      {
        name: 'Individual Oral Assessment (IA)',
        hlWeight: 25,
        slWeight: 25,
        duration: '12–15 minutes',
        focus: 'Prepared presentation (3–4 min), follow-up discussion, and general conversation on a second IB theme.',
      },
    ],
    topics: [
      {
        id: 'spb-1',
        code: 'Theme 1',
        title: 'Identidades (Identities)',
        subtopics: [
          '1.1 Estilos de vida, salud y bienestar',
          '1.2 Creencias, valores e identidad hispana',
          '1.3 Subculturas, lengua y expresión personal',
        ],
        examFocus: 'Weave concrete Hispanic cultural references (la sobremesa, tradiciones familiares, diversidad lingüística) into writing and oral responses.',
      },
      {
        id: 'spb-2',
        code: 'Theme 2',
        title: 'Experiencias (Experiences)',
        subtopics: [
          '2.1 Ocio, vacaciones y turismo sostenible',
          '2.2 Historias de vida, ritos de paso y costumbres',
          '2.3 Migración, diáspora e intercambios culturales',
        ],
        examFocus: 'Contrast pretérito indefinido (completed events) and pretérito imperfecto (background/habits) accurately alongside pluscuamperfecto.',
      },
      {
        id: 'spb-3',
        code: 'Theme 3',
        title: 'Ingenio humano (Human Ingenuity)',
        subtopics: [
          '3.1 Cine, expresión artística y arquitectura',
          '3.2 Medios de comunicación y cultura digital',
          '3.3 Innovación científica y ética tecnológica',
        ],
        examFocus: 'Match Spanish text-type formats precisely (carta formal, artículo de opinión, discurso, entrada de blog, folleto).',
      },
      {
        id: 'spb-4',
        code: 'Theme 4',
        title: 'Organización social (Social Organization)',
        subtopics: [
          '4.1 Relaciones sociales, comunidad y vida cívica',
          '4.2 Sistemas educativos y el mundo laboral',
          '4.3 Ley, orden y compromiso juvenil',
        ],
        examFocus: 'Control tú vs. usted register strictly across formal letters, proposals, and public editorials.',
      },
      {
        id: 'spb-5',
        code: 'Theme 5',
        title: 'Cómo compartimos el planeta (Sharing the Planet)',
        subtopics: [
          '5.1 Medio ambiente, clima y ciudades sostenibles',
          '5.2 Derechos humanos, igualdad y consumo ético',
          '5.3 Globalización, paz y cooperación internacional',
        ],
        examFocus: 'Deploy subjuntivo (es imprescindible que, aunque, para que), por vs. para, and si + imperfecto de subjuntivo + condicional.',
      },
      {
        id: 'spb-6',
        code: 'HL Lit',
        title: 'Obras literarias hispanas (HL)',
        hlOnly: true,
        subtopics: [
          '6.1 Análisis de extracto literario y estilo',
          '6.2 Personajes, temas y contexto hispano',
          '6.3 Transición del comentario literario al debate',
        ],
        examFocus: 'Connect brief Spanish quotes directly to authorial choices and Hispanic social context instead of reciting plot.',
      },
    ],
    frameworks: [
      {
        label: 'Spanish Paper 1 Conceptual Checklist',
        expression: 'Destinatario (tú/usted) + Contexto + Propósito + Tipo de texto + Registro',
        usage: 'Selecting the optimal Spanish text type with authentic headings and sign-offs secures full Criterion C marks.',
      },
      {
        label: 'Band 7 Spanish Grammar Toolkit',
        expression: 'Subjuntivo (WEIRDO) · Si + Imp. Subj. → Condicional · Por vs. Para · Conectores (sin embargo, por consiguiente)',
        usage: 'Accurate mood and aspect contrast separates Band 7 essays from mid-band narratives.',
      },
    ],
    examinerPitfalls: [
      'Confusing ser vs. estar, por vs. para, or slipping between tú and usted in formal Spanish correspondence.',
      'Forgetting the subjunctive after expressions of recommendation, doubt, or necessity (es necesario que, dudo que).',
      'Writing outside the Paper 1 word count (SL 250–400 words; HL 450–600 words).',
    ],
  },
  {
    id: 'economics',
    name: 'Economics',
    shortName: 'Economics',
    group: 3,
    groupLabel: 'Individuals & Societies',
    syllabusCycle: 'First assessment 2022',
    overview:
      'Applies economic theory, quantitative modeling, and real-world examples to analyze scarcity, market failure, macroeconomic performance, trade, and economic development.',
    iaSummary:
      'Portfolio of 3 Commentaries (max 800 words each) analyzing recent published news articles across different syllabus units, each anchored in one of the 9 IB Economics key concepts.',
    assessments: [
      {
        name: 'Paper 1: Extended Response',
        hlWeight: 20,
        slWeight: 30,
        duration: '1h 15m',
        focus: 'Choose 1 of 3 two-part essays: part (a) 10 marks explain/diagram, part (b) 15 marks evaluate with Real-World Examples.',
      },
      {
        name: 'Paper 2: Data Response',
        hlWeight: 30,
        slWeight: 40,
        duration: '1h 45m',
        focus: 'Choose 1 of 2 structured text/data case studies ending in a 15-mark policy evaluation.',
      },
      {
        name: 'Paper 3: Policy Paper (HL)',
        hlWeight: 30,
        slWeight: 0,
        duration: '1h 45m',
        focus: 'Quantitative calculations, economic modeling, and recommending a justified macroeconomic or microeconomic policy.',
      },
      {
        name: 'Internal Assessment Portfolio',
        hlWeight: 20,
        slWeight: 30,
        duration: '3 × 800 words',
        focus: 'Three commentaries on articles published within 1 year of writing, applying diagrams and evaluation.',
      },
    ],
    topics: [
      {
        id: 'econ-1',
        code: 'Unit 1',
        title: 'Introduction to Economics',
        subtopics: [
          '1.1 What is economics?',
          '1.2 How do economists approach the world?',
        ],
        examFocus: 'Define scarcity, opportunity cost, and the 9 IB Economics key concepts accurately before building models.',
      },
      {
        id: 'econ-2',
        code: 'Unit 2',
        title: 'Microeconomics',
        subtopics: [
          '2.1 Demand',
          '2.2 Supply',
          '2.3 Competitive market equilibrium',
          '2.4 Critique of maximizing behaviour (HL)',
          '2.5 Elasticities of demand (PED & YED)',
          '2.6 Price elasticity of supply (PES)',
          '2.7 Role of government in microeconomics',
          '2.8 Market failure: externalities & common pool resources',
          '2.9 Market failure: public goods',
          '2.10 Market failure: asymmetric information (HL)',
          '2.11 Market failure: market power (HL)',
          '2.12 The market’s inability to achieve equity (HL)',
        ],
        examFocus: 'Always label axes completely (Price/Costs & Benefits, Quantity), shade welfare loss triangles accurately, and verify AR > MR geometry on HL market power diagrams.',
      },
      {
        id: 'econ-3',
        code: 'Unit 3',
        title: 'Macroeconomics',
        subtopics: [
          '3.1 Measuring economic activity & variations',
          '3.2 Aggregate demand & aggregate supply (AD/AS)',
          '3.3 Macroeconomic objectives',
          '3.4 Economics of inequality and poverty',
          '3.5 Demand management: monetary policy',
          '3.6 Demand management: fiscal policy',
          '3.7 Supply-side policies',
        ],
        examFocus: 'Evaluate macroeconomic policies using time lags, crowding out, government debt, Keynesian multiplier effects (HL), and stakeholder trade-offs.',
      },
      {
        id: 'econ-4',
        code: 'Unit 4',
        title: 'The Global Economy',
        subtopics: [
          '4.1 Benefits of international trade',
          '4.2 Types of trade protection',
          '4.3 Arguments for and against trade control',
          '4.4 Economic integration',
          '4.5 Exchange rates',
          '4.6 Balance of payments',
          '4.7 Sustainable development',
          '4.8 Measuring development',
          '4.9 Barriers to economic growth & development',
          '4.10 Economic growth & development strategies',
        ],
        examFocus: 'Include named, dated Real-World Examples (RWE) in every 15-mark Paper 1(b) essay to unlock top markbands.',
      },
    ],
    frameworks: [
      {
        label: 'Keynesian Multiplier (HL)',
        expression: 'k = 1 / (1 - MPC) = 1 / (MPS + MPT + MPM)',
        usage: 'Compute total change in real GDP from an initial autonomous injection (Delta Y = k * Delta J).',
      },
      {
        label: '15-Mark Evaluation Acronym',
        expression: 'CLASPP: Conclusions · Long vs Short Run · Assumptions · Stakeholders · Priorities · Pros & Cons',
        usage: 'Guarantees balanced, synthesis-level AO3 evaluation in Paper 1(b) and Paper 2(g).',
      },
      {
        label: 'Price Elasticity of Demand',
        expression: 'PED = (% Change in Qd) / (% Change in P)',
        usage: 'Connect PED magnitude directly to total revenue shifts and indirect tax burden distribution.',
      },
    ],
    examinerPitfalls: [
      'Omitting Real-World Examples in Paper 1 part (b) — caps evaluation regardless of theoretical quality.',
      'Drawing diagrams without referencing specific coordinates (e.g., P1 -> P2, Q1 -> Q2) in the prose explanation.',
      'Confusing a shift in demand/supply with a movement along the curve caused by a price change.',
    ],
  },
  {
    id: 'business-management',
    name: 'Business Management',
    shortName: 'Business Mgmt',
    group: 3,
    groupLabel: 'Individuals & Societies',
    syllabusCycle: 'First assessment 2024',
    overview:
      'Explores how organizations make strategic decisions across human resources, finance, marketing, and operations through the four core IB concepts: Change, Creativity, Ethics, and Sustainability.',
    iaSummary:
      'Business Research Project (1,800 words max): Investigate a real organization through a single conceptual lens (Change, Creativity, Ethics, or Sustainability) using 3–5 supporting documents.',
    assessments: [
      {
        name: 'Paper 1: Pre-Released Case Study',
        hlWeight: 25,
        slWeight: 35,
        duration: '1h 30m',
        focus: 'Short-answer and extended decision-making questions grounded in the pre-released statement and unseen case context.',
      },
      {
        name: 'Paper 2: Quantitative & Structured Questions',
        hlWeight: 30,
        slWeight: 35,
        duration: 'HL 1h 45m · SL 1h 30m',
        focus: 'Financial calculations, break-even analysis, investment appraisal, and structured business problem solving.',
      },
      {
        name: 'Paper 3: Social Enterprise Decision Paper (HL)',
        hlWeight: 25,
        slWeight: 0,
        duration: '1h 15m',
        focus: 'Unseen social enterprise stimulus requiring identification of human needs, two organizational challenges, and a 17-mark strategic action plan.',
      },
      {
        name: 'Internal Assessment (Business Research Project)',
        hlWeight: 20,
        slWeight: 30,
        duration: '1,800 words max',
        focus: 'Conceptual inquiry into a real business decision supported by 3–5 primary/secondary supporting documents.',
      },
    ],
    topics: [
      {
        id: 'bm-1',
        code: 'Unit 1',
        title: 'Introduction to Business Management',
        subtopics: [
          '1.1 What is a business?',
          '1.2 Types of business entities',
          '1.3 Business objectives',
          '1.4 Stakeholders',
          '1.5 Growth and evolution',
          '1.6 Multinational companies (MNCs)',
        ],
        examFocus: 'Always link organizational form (sole trader, PLC, cooperative, B-Corp) directly to liability, control, and capital access in the case.',
      },
      {
        id: 'bm-2',
        code: 'Unit 2',
        title: 'Human Resource Management',
        subtopics: [
          '2.1 Introduction to human resource management',
          '2.2 Organizational structure',
          '2.3 Leadership and management',
          '2.4 Motivation and demotivation',
          '2.5 Organizational (corporate) culture (HL)',
          '2.6 Communication',
          '2.7 Industrial / employee relations (HL)',
        ],
        examFocus: 'Apply motivation, leadership, and structure theories specifically to the case workforce rather than reciting textbook summaries.',
      },
      {
        id: 'bm-3',
        code: 'Unit 3',
        title: 'Finance & Accounts',
        subtopics: [
          '3.1 Introduction to finance',
          '3.2 Sources of finance',
          '3.3 Costs and revenues',
          '3.4 Final accounts',
          '3.5 Profitability and liquidity ratio analysis',
          '3.6 Efficiency ratio analysis (HL)',
          '3.7 Cash flow',
          '3.8 Investment appraisal',
          '3.9 Budgets (HL)',
        ],
        examFocus: 'Always show formulas, intermediate working, currency units, and 2-decimal rounding — and interpret every ratio in context.',
      },
      {
        id: 'bm-4',
        code: 'Unit 4',
        title: 'Marketing',
        subtopics: [
          '4.1 Introduction to marketing',
          '4.2 Marketing planning',
          '4.3 Sales forecasting (HL)',
          '4.4 Market research',
          '4.5 The seven Ps of the marketing mix',
          '4.6 International marketing (HL)',
        ],
        examFocus: 'Align all 7 Ps (Product, Price, Place, Promotion, People, Process, Physical Evidence) to the target segment and brand positioning.',
      },
      {
        id: 'bm-5',
        code: 'Unit 5',
        title: 'Operations Management',
        subtopics: [
          '5.1 Introduction to operations management',
          '5.2 Operations methods',
          '5.3 Lean production and quality management (HL)',
          '5.4 Location',
          '5.5 Break-even analysis',
          '5.6 Production planning (HL)',
          '5.7 Crisis management and contingency planning (HL)',
          '5.8 Research and development (R&D) (HL)',
          '5.9 Management information systems (MIS) (HL)',
        ],
        examFocus: 'Weigh unit-cost efficiency against quality, flexibility, break-even safety margins, and ethical/sustainability risks across the supply chain.',
      },
    ],
    frameworks: [
      {
        label: 'Break-Even Output & Margin of Safety',
        expression: 'BEQ = Fixed Costs / (Price − Variable Cost per Unit) · MoS = Output − BEQ',
        usage: 'Always calculate contribution per unit first, round BEQ up to the next whole unit, and interpret safety buffer in context.',
      },
      {
        label: 'Profitability & Liquidity Ratios',
        expression: 'GPM = (GP/Rev)×100 · NPM = (Net Profit/Rev)×100 · Current Ratio = CA / CL',
        usage: 'Compare ratios against prior years and industry benchmarks (ideal current ratio ~1.5:1 to 2:1).',
      },
      {
        label: '10-Mark & 17-Mark Evaluation Structure',
        expression: 'Case Context -> Pros & Cons (Short vs. Long Term) -> Stakeholder Impact -> Justified Decision',
        usage: 'To reach the top markband, commit to one clear strategic recommendation acknowledging its key risk and mitigation.',
      },
    ],
    examinerPitfalls: [
      'Giving generic textbook pros/cons without anchoring arguments in the exact numbers, stakeholders, and constraints of the case study.',
      'Confusing cash flow (liquidity) with profit — a profitable business can still fail from negative working capital.',
      'Forgetting to justify a final strategic decision on 10-mark Paper 1/2 questions or 17-mark HL Paper 3 plans.',
    ],
  },
  {
    id: 'history',
    name: 'History',
    shortName: 'History',
    group: 3,
    groupLabel: 'Individuals & Societies',
    syllabusCycle: 'First assessment 2020',
    overview:
      'Trains comparative historical analysis across multiple world regions through primary source evaluation, historiographical debate, and thematic world history essays.',
    iaSummary:
      'Historical Investigation (2,200 words): Section 1 Identification & Evaluation of two key sources (500w), Section 2 Investigation (1,300w), Section 3 Reflection on methods of the historian (400w).',
    assessments: [
      {
        name: 'Paper 1: Source-Based Paper',
        hlWeight: 20,
        slWeight: 30,
        duration: '1 hour',
        focus: 'Four structured questions on a prescribed subject (e.g., The Move to Global War): comprehension, OPCVL, compare/contrast, and mini-essay.',
      },
      {
        name: 'Paper 2: World History Topics',
        hlWeight: 25,
        slWeight: 45,
        duration: '1h 30m',
        focus: 'Two comparative essays from two different topics (e.g., Authoritarian States & The Cold War) covering at least two regions.',
      },
      {
        name: 'Paper 3: Regional Depth Study (HL)',
        hlWeight: 35,
        slWeight: 0,
        duration: '2h 30m',
        focus: 'Three in-depth essays from a chosen regional option (Europe, Americas, Asia & Oceania, or Africa & Middle East).',
      },
      {
        name: 'Historical Investigation (IA)',
        hlWeight: 20,
        slWeight: 25,
        duration: '2,200 words max',
        focus: 'Independent historical inquiry with source evaluation and methodological reflection.',
      },
    ],
    topics: [
      {
        id: 'hist-1',
        code: 'Paper 1',
        title: 'The Move to Global War & Source Skills (OPCVL)',
        subtopics: [
          '1.1 Paper 1 source skills: comprehension, OPCVL & synthesis',
          '1.2 Japanese expansion in East Asia (1931–1941)',
          '1.3 Italian expansion & Abyssinia (1933–1940)',
          '1.4 German expansion & international responses (1933–1940)',
        ],
        examFocus: 'Never dismiss a source merely because it is "biased" — explain how its specific purpose creates both value and limitation.',
      },
      {
        id: 'hist-2',
        code: 'Paper 2A',
        title: 'Authoritarian States (20th Century)',
        subtopics: [
          '2.1 Conditions of emergence: crisis, war & division',
          '2.2 Methods of rising to power: legality, force & propaganda',
          '2.3 Consolidation & maintenance of authoritarian power',
          '2.4 Aims & impact of domestic economic & social policies',
        ],
        examFocus: 'Structure Paper 2 essays thematically across two different world regions rather than narrating chronologically.',
      },
      {
        id: 'hist-3',
        code: 'Paper 2B',
        title: 'The Cold War: Superpower Tensions & Rivalries',
        subtopics: [
          '3.1 Origins of the Cold War & historiography',
          '3.2 European crises & containment (Berlin, NATO, Warsaw Pact)',
          '3.3 Global proxy conflicts (Korea, Cuba, Vietnam, Afghanistan)',
          '3.4 Detente, Second Cold War & collapse of the USSR',
        ],
        examFocus: 'Integrate historiographical perspectives to support your argument rather than dropping historian names decoratively.',
      },
      {
        id: 'hist-4',
        code: 'Paper 3',
        title: 'HL Regional Depth Studies (HL)',
        hlOnly: true,
        subtopics: [
          '4.1 Interwar Europe & Versailles settlement diplomacy',
          '4.2 Post-1945 regional reconstruction & decolonization',
          '4.3 Historiographical synthesis & Paper 3 essay technique',
        ],
        examFocus: 'Answer the exact command term and scope dates in the prompt — drifting outside prompt dates earns zero credit.',
      },
    ],
    frameworks: [
      {
        label: 'Paper 1 Question 2 (4 marks)',
        expression: 'Origin + Purpose + Content -> Explicit Value & Explicit Limitation',
        usage: 'Provide at least two clear values and two clear limitations tied explicitly to the source metadata and text.',
      },
      {
        label: 'Paper 2 Thematic Comparison',
        expression: 'Factor -> State A Evidence -> State B Evidence -> Analytical Link',
        usage: 'Prevents descriptive storytelling and demonstrates sustained cross-regional synthesis.',
      },
    ],
    examinerPitfalls: [
      'Using two case studies from the same IB region when Paper 2 explicitly mandates two different regions.',
      'Writing narrative chronologies ("first X happened, then Y happened") instead of analytical causal arguments.',
      'Leaving less than 25 minutes for Paper 1 Question 4, which carries 9 of the 24 total marks.',
    ],
  },
  {
    id: 'psychology',
    name: 'Psychology',
    shortName: 'Psychology',
    group: 3,
    groupLabel: 'Individuals & Societies',
    syllabusCycle: 'First assessment 2019',
    overview:
      'Examines human behavior and cognitive processes through Biological, Cognitive, and Sociocultural approaches, grounded in empirical research methodology and ethical evaluation.',
    iaSummary:
      'Experimental Report (1,800–2,200 words): Group replication of a classic cognitive/behavioral experiment with individual data analysis, descriptive & inferential statistics, and evaluation.',
    assessments: [
      {
        name: 'Paper 1: Core Approaches',
        hlWeight: 40,
        slWeight: 50,
        duration: '2 hours',
        focus: 'Three Short Answer Questions (SAQs, 9 marks each) plus one Extended Response Question (ERQ, 22 marks).',
      },
      {
        name: 'Paper 2: Option Topics',
        hlWeight: 20,
        slWeight: 25,
        duration: 'HL 2h · SL 1h',
        focus: 'HL writes two ERQs across two options (e.g., Abnormal & Human Relationships); SL writes one ERQ.',
      },
      {
        name: 'Paper 3: Research Methods (HL)',
        hlWeight: 20,
        slWeight: 0,
        duration: '1 hour',
        focus: 'Three structured questions analyzing an unseen qualitative or quantitative research stimulus.',
      },
      {
        name: 'Experimental IA',
        hlWeight: 20,
        slWeight: 25,
        duration: '1,800–2,200 words',
        focus: 'Controlled replication experiment with inferential statistical test (Mann-Whitney U or Wilcoxon).',
      },
    ],
    topics: [
      {
        id: 'psych-1',
        code: 'Unit 1',
        title: 'Biological Approach to Behaviour',
        subtopics: [
          '1.1 The brain, localization & neuroplasticity',
          '1.2 Neurotransmitters, hormones & pheromones',
          '1.3 Genetics, evolution & animal research (HL)',
        ],
        examFocus: 'Explain the biological mechanism clearly before presenting study procedure and findings.',
      },
      {
        id: 'psych-2',
        code: 'Unit 2',
        title: 'Cognitive Approach to Behaviour',
        subtopics: [
          '2.1 Models of memory & working memory',
          '2.2 Schema theory & reconstructive memory',
          '2.3 Thinking, decision-making & cognitive biases',
          '2.4 Emotion, cognition & digital technology (HL)',
        ],
        examFocus: 'Link study findings explicitly back to the cognitive model or bias named in the prompt.',
      },
      {
        id: 'psych-3',
        code: 'Unit 3',
        title: 'Sociocultural Approach to Behaviour',
        subtopics: [
          '3.1 Social Identity Theory & social cognitive learning',
          '3.2 Cultural norms, dimensions & enculturation',
          '3.3 Acculturation, globalization & stereotypes (HL)',
        ],
        examFocus: 'For ERQs, include at least two studies plus sustained critical thinking (methodological, ethical, cultural).',
      },
      {
        id: 'psych-4',
        code: 'Paper 2',
        title: 'Applied Contexts: Health, Development & Relationships',
        subtopics: [
          '4.1 Health & well-being: diagnosis, etiology & treatment',
          '4.2 Human development: attachment & cognitive growth',
          '4.3 Human relationships: attraction, prosociality & conflict',
        ],
        examFocus: 'Synthesize biological, cognitive, and sociocultural explanations to reach top ERQ markbands.',
      },
      {
        id: 'psych-5',
        code: 'Paper 3',
        title: 'HL Research Methodology & Ethics (HL)',
        hlOnly: true,
        subtopics: [
          '5.1 Quantitative & qualitative designs, sampling & bias',
          '5.2 Credibility, triangulation, ethics & generalizability',
        ],
        examFocus: 'Quote exact details from the unseen Paper 3 stimulus in every answer — generic textbook definitions score poorly.',
      },
    ],
    frameworks: [
      {
        label: 'Study Evaluation Framework',
        expression: 'GRAVE: Generalizability · Reliability · Application · Validity · Ethics',
        usage: 'Apply targeted methodological evaluation directly to the studies used in 22-mark ERQs.',
      },
      {
        label: 'SAQ 9-Mark Formula',
        expression: 'Define Theory/Concept -> Explain Mechanism -> 1 Detailed Study -> Link to Prompt',
        usage: 'SAQs require zero evaluation; focus on accuracy, clarity, and explicit linkage.',
      },
    ],
    examinerPitfalls: [
      'Wasting time evaluating studies in Paper 1 SAQs (evaluation earns zero marks on SAQs).',
      'Citing studies with vague conclusions without stating independent/dependent variables and concrete results.',
      'Running a parametric t-test in the IA when sample size is small or ordinal data requires Mann-Whitney U / Wilcoxon.',
    ],
  },
  {
    id: 'biology',
    name: 'Biology',
    shortName: 'Biology',
    group: 4,
    groupLabel: 'Sciences',
    syllabusCycle: 'New 2025 Syllabus',
    overview:
      'Organized around four overarching themes — Unity & Diversity, Form & Function, Interaction & Interdependence, and Continuity & Change — spanning molecules, cells, organisms, and ecosystems.',
    iaSummary:
      'Scientific Investigation (max 3,000 words): Independent wet-lab or database investigation evaluated on Research Design, Data Analysis, Conclusion, and Evaluation (24 marks total).',
    assessments: [
      {
        name: 'Paper 1A & 1B: MCQ & Data-Based',
        hlWeight: 36,
        slWeight: 36,
        duration: 'HL 2h · SL 1h 30m',
        focus: 'Paper 1A multiple-choice questions; Paper 1B experimental design and data-based analysis.',
      },
      {
        name: 'Paper 2: Short & Extended Response',
        hlWeight: 44,
        slWeight: 44,
        duration: 'HL 2h 30m · SL 1h 30m',
        focus: 'Section A data-based & short-answer; Section B extended-response questions integrating syllabus themes.',
      },
      {
        name: 'Scientific Investigation (IA)',
        hlWeight: 20,
        slWeight: 20,
        duration: 'Max 3,000 words',
        focus: 'Focuses heavily on quantitative uncertainty, methodological justification, and realistic error evaluation.',
      },
    ],
    topics: [
      {
        id: 'bio-1',
        code: 'Theme A',
        title: 'Unity & Diversity',
        subtopics: [
          'A1.1 Water',
          'A1.2 Nucleic acids',
          'A2.1 Origins of cells (HL)',
          'A2.2 Cell structure',
          'A2.3 Viruses (HL)',
          'A3.1 Diversity of organisms',
          'A3.2 Classification and cladistics (HL)',
          'A4.1 Evolution and speciation',
          'A4.2 Conservation of biodiversity',
        ],
        examFocus: 'Use precise terminology: hydrogen bonds vs. phosphodiester bonds, antiparallel 5\' to 3\' orientation, and cladistic synapomorphies.',
      },
      {
        id: 'bio-2',
        code: 'Theme B',
        title: 'Form & Function',
        subtopics: [
          'B1.1 Carbohydrates and lipids',
          'B1.2 Proteins',
          'B2.1 Membranes and membrane transport',
          'B2.2 Organelles and compartmentalization',
          'B2.3 Cell specialization',
          'B3.1 Gas exchange',
          'B3.2 Transport',
          'B3.3 Muscle and motility (HL)',
          'B4.1 Adaptation to environment',
          'B4.2 Ecological niches',
        ],
        examFocus: 'Always connect structural features (e.g., high surface area-to-volume ratio, folded cristae, phospholipid amphipathicity) explicitly to physiological function.',
      },
      {
        id: 'bio-3',
        code: 'Theme C',
        title: 'Interaction & Interdependence',
        subtopics: [
          'C1.1 Enzymes and metabolism',
          'C1.2 Cell respiration',
          'C1.3 Photosynthesis',
          'C2.1 Chemical signaling (HL)',
          'C2.2 Neural signaling',
          'C3.1 Integration of body systems',
          'C3.2 Defense against disease',
          'C4.1 Populations and communities',
          'C4.2 Transfers of energy and matter',
        ],
        examFocus: 'Distinguish clearly between proton gradient generation and ATP synthase phosphorylation, and trace causal pathways in signaling and immunity.',
      },
      {
        id: 'bio-4',
        code: 'Theme D',
        title: 'Continuity & Change',
        subtopics: [
          'D1.1 DNA replication',
          'D1.2 Protein synthesis',
          'D1.3 Mutation and gene editing',
          'D2.1 Cell and nuclear division',
          'D2.2 Gene expression (HL)',
          'D2.3 Water potential',
          'D3.1 Reproduction',
          'D3.2 Inheritance',
          'D3.3 Homeostasis',
          'D4.1 Natural selection',
          'D4.2 Stability and change',
          'D4.3 Climate change',
        ],
        examFocus: 'Show complete Punnett squares with allele keys, track 5\'→3\' directionality in replication/transcription, and evaluate ecological tipping points quantitatively.',
      },
    ],
    frameworks: [
      {
        label: 'Magnification Formula',
        expression: 'Magnification = Image Size / Actual Size (convert mm -> um: x 1000)',
        usage: 'Always convert both measurements to micrometers before dividing in Paper 1B or Paper 2.',
      },
      {
        label: 'Data-Based Question Method',
        expression: 'Overall Trend -> Quantitative Data Points (with Units) -> Anomalies / Error Bar Overlap',
        usage: 'Paper 2 Section A awards marks strictly for citing exact axis values with units.',
      },
    ],
    examinerPitfalls: [
      'Writing "energy is produced" instead of "ATP is synthesized" or "chemical energy is released".',
      'Ignoring overlapping error bars (SD) when evaluating whether two experimental means differ significantly.',
      'Forgetting to state both the independent and dependent variable clearly in Paper 1B experimental design questions.',
    ],
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    shortName: 'Chemistry',
    group: 4,
    groupLabel: 'Sciences',
    syllabusCycle: 'New 2025 Syllabus',
    overview:
      'Built around two interconnected pillars — Structure (how particulate bonding determines properties) and Reactivity (what drives chemical change, how fast, and how far).',
    iaSummary:
      'Scientific Investigation (max 3,000 words): Quantitative laboratory or simulation experiment scored equally across Research Design, Data Analysis, Conclusion, and Evaluation (6 marks each).',
    assessments: [
      {
        name: 'Paper 1A & 1B: MCQ & Data/Lab Skills',
        hlWeight: 36,
        slWeight: 36,
        duration: 'HL 2h · SL 1h 30m',
        focus: 'Calculator and Data Booklet permitted on both Paper 1A and Paper 1B in the 2025 syllabus.',
      },
      {
        name: 'Paper 2: Short & Extended Response',
        hlWeight: 44,
        slWeight: 44,
        duration: 'HL 2h 30m · SL 1h 30m',
        focus: 'Integrated multi-part calculations, spectroscopy, organic synthesis, and mechanistic explanations.',
      },
      {
        name: 'Scientific Investigation (IA)',
        hlWeight: 20,
        slWeight: 20,
        duration: 'Max 3,000 words',
        focus: 'Full propagation of absolute/percentage uncertainties and comparison to literature enthalpy/rate values.',
      },
    ],
    topics: [
      {
        id: 'chem-s1',
        code: 'Structure 1',
        title: 'Models of the Particulate Nature of Matter',
        subtopics: [
          'S1.1 Introduction to the particulate nature of matter',
          'S1.2 The nuclear atom',
          'S1.3 Electron configurations',
          'S1.4 Counting particles by mass: The mole',
          'S1.5 Ideal gases',
        ],
        examFocus:
          'Master isotopic abundance calculations from mass spectra, removing 4s before 3d electrons for cations, stoichiometric mole ratios, and matching SI units in PV = nRT.',
      },
      {
        id: 'chem-s2',
        code: 'Structure 2',
        title: 'Models of Bonding & Structure',
        subtopics: [
          'S2.1 The ionic model',
          'S2.2 The covalent model',
          'S2.3 The metallic model',
          'S2.4 From models to materials',
        ],
        examFocus:
          'Explain boiling point differences by naming the exact intermolecular force (London dispersion, dipole-dipole, H-bonding) and connect bonding triangles, alloys, and polymers to real material properties.',
      },
      {
        id: 'chem-s3',
        code: 'Structure 3',
        title: 'Classification of Matter',
        subtopics: [
          'S3.1 The periodic table: Classification of elements',
          'S3.2 Functional groups: Classification of organic compounds',
        ],
        examFocus:
          'Link effective nuclear charge and shielding to periodic trends, apply d-orbital splitting to colored transition metal complexes (HL), and verify IHD first in combined MS/IR/NMR problems.',
      },
      {
        id: 'chem-r1',
        code: 'Reactivity 1',
        title: 'What Drives Chemical Reactions?',
        subtopics: [
          'R1.1 Measuring enthalpy changes',
          'R1.2 Energy cycles in reactions',
          'R1.3 Energy from fuels',
          'R1.4 Entropy and spontaneity (HL)',
        ],
        examFocus:
          'Check sign conventions in calorimetry (ΔH = −q/n), apply Hess\'s Law and Born-Haber cycles cleanly, and always convert ΔS° from J to kJ in ΔG° = ΔH° − TΔS°.',
      },
      {
        id: 'chem-r2',
        code: 'Reactivity 2',
        title: 'How Much, How Fast & How Far?',
        subtopics: [
          'R2.1 How much? The amount of chemical change',
          'R2.2 How fast? The rate of chemical change',
          'R2.3 How far? The extent of chemical change',
        ],
        examFocus:
          'Combine atom economy, Maxwell-Boltzmann curves, experimental rate laws, Arrhenius plots (HL), ICE tables, and Le Chatelier\'s principle with quantitative precision.',
      },
      {
        id: 'chem-r3',
        code: 'Reactivity 3',
        title: 'What Are the Mechanisms of Chemical Change?',
        subtopics: [
          'R3.1 Proton transfer reactions',
          'R3.2 Electron transfer reactions',
          'R3.3 Electron sharing reactions',
          'R3.4 Electron-pair sharing reactions',
        ],
        examFocus:
          'Master pH/pKa buffer calculations, voltaic vs. electrolytic cells, free-radical substitution, nucleophilic substitution (SN1/SN2), and electrophilic addition/substitution with exact curly-arrow notation.',
      },
    ],
    frameworks: [
      {
        label: 'Gibbs Free Energy (HL)',
        expression: 'Delta G° = Delta H° - T * Delta S° (watch kJ vs J units!)',
        usage: 'Always divide Delta S° (J K^-1 mol^-1) by 1000 before subtracting from Delta H° (kJ mol^-1).',
      },
      {
        label: 'Uncertainty Propagation',
        expression: 'Add/Sub: sum absolute uncertainties | Mul/Div: sum % uncertainties',
        usage: 'Essential for full Data Analysis marks in both Paper 1B and your Chemistry IA.',
      },
    ],
    examinerPitfalls: [
      'Forgetting to convert Celsius to Kelvin (+273.15) in Ideal Gas Law and Gibbs Free Energy calculations.',
      'Rounding intermediate calculation steps prematurely instead of keeping full calculator precision until the final significant figures.',
      'Drawing curly arrows in organic mechanisms in the direction of atom movement rather than electron-pair movement.',
    ],
  },
  {
    id: 'physics',
    name: 'Physics',
    shortName: 'Physics',
    group: 4,
    groupLabel: 'Sciences',
    syllabusCycle: 'New 2025 Syllabus',
    overview:
      'Explores fundamental physical laws across five core themes: Space, Time & Motion; Particulate Nature of Matter; Wave Behaviour; Fields; and Nuclear & Quantum Physics.',
    iaSummary:
      'Scientific Investigation (max 3,000 words): Experimental investigation prioritizing linearized graphing, max/min gradient uncertainty lines, and physical error analysis.',
    assessments: [
      {
        name: 'Paper 1A & 1B: MCQ & Data Analysis',
        hlWeight: 36,
        slWeight: 36,
        duration: 'HL 2h · SL 1h 30m',
        focus: 'Paper 1A tests conceptual agility; Paper 1B tests linearization, error bars, and experimental uncertainties.',
      },
      {
        name: 'Paper 2: Short & Extended Response',
        hlWeight: 44,
        slWeight: 44,
        duration: 'HL 2h 30m · SL 1h 30m',
        focus: 'Multi-step derivations, free-body diagrams, field mappings, and quantitative problem solving.',
      },
      {
        name: 'Scientific Investigation (IA)',
        hlWeight: 20,
        slWeight: 20,
        duration: 'Max 3,000 words',
        focus: 'Clear control of variables, error bar plotting, and comparison of experimental gradient to theoretical model.',
      },
    ],
    topics: [
      {
        id: 'phys-1',
        code: 'Theme A',
        title: 'Space, Time & Motion',
        subtopics: [
          'A.1 Kinematics',
          'A.2 Forces and momentum',
          'A.3 Work, energy and power',
          'A.4 Rigid body mechanics (HL)',
          'A.5 Galilean and special relativity (HL)',
        ],
        examFocus: 'Sketch a clean free-body diagram before setting up F_net = ma along perpendicular axes, and verify relativistic Lorentz factors γ ≥ 1 (HL).',
      },
      {
        id: 'phys-2',
        code: 'Theme B',
        title: 'The Particulate Nature of Matter',
        subtopics: [
          'B.1 Thermal energy transfers',
          'B.2 Greenhouse effect',
          'B.3 Gas laws',
          'B.4 Thermodynamics (HL)',
          'B.5 Current and circuits',
        ],
        examFocus: 'In thermodynamic PV diagrams, work done equals the area under the curve; check compression vs. expansion sign and Kelvin temperatures.',
      },
      {
        id: 'phys-3',
        code: 'Theme C',
        title: 'Wave Behaviour',
        subtopics: [
          'C.1 Simple harmonic motion',
          'C.2 Wave model',
          'C.3 Wave phenomena',
          'C.4 Standing waves and resonance',
          'C.5 Doppler effect',
        ],
        examFocus: 'Distinguish carefully between path difference (λ) and phase difference (2π radians), and keep calculators in radians for ωt.',
      },
      {
        id: 'phys-4',
        code: 'Theme D',
        title: 'Fields',
        subtopics: [
          'D.1 Gravitational fields',
          'D.2 Electric and magnetic fields',
          'D.3 Motion in electromagnetic fields',
          'D.4 Induction (HL)',
        ],
        examFocus: 'Distinguish scalar field potentials (V) from vector field strengths (g, E), and explain induction polarity using Lenz’s Law (HL).',
      },
      {
        id: 'phys-5',
        code: 'Theme E',
        title: 'Nuclear & Quantum Physics',
        subtopics: [
          'E.1 Structure of the atom',
          'E.2 Quantum physics (HL)',
          'E.3 Radioactive decay',
          'E.4 Fission',
          'E.5 Fusion and stars',
        ],
        examFocus: 'Memorize unit conversions between electron-volts (eV), Joules (J), and MeV c⁻² for nuclear binding energy and photoelectric problems.',
      },
    ],
    frameworks: [
      {
        label: 'Gradient Uncertainty Method',
        expression: 'Delta m = (m_max - m_min) / 2',
        usage: 'Required in Paper 1B and Physics IA when determining uncertainty of a linearized experimental slope.',
      },
      {
        label: 'Faraday\'s Law of Induction (HL)',
        expression: 'emf = -N * (dPhi / dt) where Phi = B * A * cos(theta)',
        usage: 'Always explain direction using Lenz\'s Law (induced current opposes the change in flux producing it).',
      },
    ],
    examinerPitfalls: [
      'Forgetting to square velocity or radius in inverse-square field equations and centripetal force (mv^2/r).',
      'Leaving calculators in Degrees when evaluating SHM phase equations (omega * t) that require Radians.',
      'Using "show that" target values backward instead of deriving the answer cleanly to one extra significant figure.',
    ],
  },
  {
    id: 'math-aa',
    name: 'Mathematics: Analysis & Approaches',
    shortName: 'Math AA',
    group: 5,
    groupLabel: 'Mathematics',
    syllabusCycle: 'First assessment 2021',
    overview:
      'Emphasizes analytical fluency, algebraic rigor, proof, and calculus — engineered for students pursuing STEM, economics, engineering, and pure or applied mathematics.',
    iaSummary:
      'Mathematical Exploration (12–20 pages): Personal investigation of a mathematical topic graded on Presentation (4), Mathematical Communication (4), Personal Engagement (3), Reflection (3), and Use of Mathematics (6).',
    assessments: [
      {
        name: 'Paper 1: Non-Calculator',
        hlWeight: 30,
        slWeight: 40,
        duration: 'HL 2h · SL 1h 30m',
        focus: 'Exact algebraic manipulation, trigonometric identities, calculus techniques, and proof without GDC.',
      },
      {
        name: 'Paper 2: Technology Required (GDC)',
        hlWeight: 30,
        slWeight: 40,
        duration: 'HL 2h · SL 1h 30m',
        focus: 'Numerical equation solving, probability distributions, regression, and applied calculus with GDC.',
      },
      {
        name: 'Paper 3: Extended Problem Solving (HL)',
        hlWeight: 20,
        slWeight: 0,
        duration: '1 hour',
        focus: 'Two extended investigative problems requiring pattern generalization and proof with GDC.',
      },
      {
        name: 'Mathematical Exploration (IA)',
        hlWeight: 20,
        slWeight: 20,
        duration: '12–20 pages',
        focus: 'Criterion E (Use of Mathematics) requires commensurate HL/SL rigor and demonstrated understanding.',
      },
    ],
    topics: [
      {
        id: 'math-1',
        code: 'Topic 1',
        title: 'Number & Algebra',
        subtopics: [
          '1.1–1.4 Standard form, sequences, series & financial math',
          '1.5–1.9 Exponents, logarithms, deductive proof & binomial theorem',
          '1.10–1.11 Permutations, combinations & partial fractions (HL)',
          '1.12–1.14 Complex numbers, polar/Euler forms & De Moivre (HL)',
          '1.15–1.16 Proof by induction, contradiction & linear systems (HL)',
        ],
        examFocus: 'In HL induction proofs, explicitly write the Base Case, Inductive Hypothesis, Inductive Step, and Formal Conclusion.',
      },
      {
        id: 'math-2',
        code: 'Topic 2',
        title: 'Functions',
        subtopics: [
          '2.1–2.4 Straight lines, functions, domains, inverses & graphs',
          '2.5–2.8 Composites, quadratics, rational functions & inequalities',
          '2.9–2.11 Exponential/log functions & graph transformations',
          '2.12–2.14 Polynomial factor/remainder theorems & roots (HL)',
          '2.15–2.16 Odd/even functions, modulus & reciprocal graphs (HL)',
        ],
        examFocus: 'Sketch graphs on Paper 2 showing exact intercepts, asymptotes, and local extrema to secure method marks.',
      },
      {
        id: 'math-3',
        code: 'Topic 3',
        title: 'Geometry & Trigonometry',
        subtopics: [
          '3.1–3.4 3D geometry, sine/cosine rules & radians',
          '3.5–3.8 Unit circle, trig identities & trig equations',
          '3.9–3.11 Reciprocal/inverse trig & compound-angle identities (HL)',
          '3.12–3.15 3D vectors, scalar product & vector equations of lines (HL)',
          '3.16–3.18 Vector cross product, planes & intersections (HL)',
        ],
        examFocus: 'Check the given domain (e.g., 0 ≤ x ≤ 2π) on trig equations so you never drop secondary quadrant solutions.',
      },
      {
        id: 'math-4',
        code: 'Topic 4',
        title: 'Statistics & Probability',
        subtopics: [
          '4.1–4.4 Sampling, descriptive statistics & linear regression',
          '4.5–4.7 Probability, Venn/tree diagrams & discrete variables',
          '4.8–4.12 Binomial distribution, Normal distribution & z-scores',
          '4.13–4.14 Bayes’ theorem & continuous random variables (HL)',
        ],
        examFocus: 'Write the probability distribution notation clearly (e.g., X ~ B(n, p)) before entering GDC commands.',
      },
      {
        id: 'math-5',
        code: 'Topic 5',
        title: 'Calculus',
        subtopics: [
          '5.1–5.4 Limits, derivatives, tangents & curve optimization',
          '5.5–5.8 Chain/product/quotient rules, kinematics & definite integrals',
          '5.9–5.11 Substitution, area between curves & further differentiation',
          '5.12–5.15 L’Hôpital, implicit differentiation, related rates & parts (HL)',
          '5.16–5.19 Volumes of revolution, differential equations & Maclaurin series (HL)',
        ],
        examFocus: 'Never forget the constant of integration (+ C) and verify whether areas cross the x-axis before integrating.',
      },
    ],
    frameworks: [
      {
        label: '3 Significant Figures Rule',
        expression: 'Exact value OR 3 s.f. (unless prompt specifies otherwise)',
        usage: 'IB deducts an accuracy mark (A1) for premature rounding; store intermediate values in GDC memory.',
      },
      {
        label: 'Integration by Parts (HL)',
        expression: 'Integral(u dv) = u*v - Integral(v du) — choose u via LIATE',
        usage: 'Logs -> Inverse Trig -> Algebraic -> Trig -> Exponential priority order for selecting u.',
      },
    ],
    examinerPitfalls: [
      'Writing raw GDC syntax (like "normalcdf(0, 5, 3, 1)") instead of proper mathematical notation.',
      'Forgetting to switch the GDC between Radians (required for all Calculus) and Degrees (triangle geometry).',
      'Skipping justification of maximum/minimum nature using either the first-derivative sign chart or second-derivative test.',
    ],
  },
  {
    id: 'visual-arts',
    name: 'Visual Arts',
    shortName: 'Visual Arts',
    group: 6,
    groupLabel: 'The Arts',
    syllabusCycle: 'First assessment 2017 / 2026 transition',
    overview:
      'Combines critical visual analysis, documented studio experimentation across diverse art-making forms, and curated exhibition practice with clear conceptual coherence.',
    iaSummary:
      'Exhibition (40%): HL submits 8–11 resolved artworks with a 700-word Curatorial Rationale; SL submits 4–7 artworks with a 400-word Curatorial Rationale plus exhibition texts.',
    assessments: [
      {
        name: 'Comparative Study (External)',
        hlWeight: 20,
        slWeight: 20,
        duration: '10–15 screens (+3–5 HL)',
        focus: 'Analyze and compare at least 3 artworks by at least 2 artists from contrasting cultural contexts; HL adds personal art-making connections.',
      },
      {
        name: 'Process Portfolio (External)',
        hlWeight: 40,
        slWeight: 40,
        duration: 'HL 13–25 · SL 9–18 screens',
        focus: 'Evidence of experimentation, technical skill growth, failures, and conceptual development across 3+ (HL) or 2+ (SL) art forms.',
      },
      {
        name: 'Exhibition (Internal)',
        hlWeight: 40,
        slWeight: 40,
        duration: 'HL 8–11 · SL 4–7 pieces',
        focus: 'Cohesive body of resolved studio work supported by curatorial rationale and 500-character exhibition texts.',
      },
    ],
    topics: [
      {
        id: 'va-1',
        code: 'Part 1',
        title: 'Comparative Study: Formal & Cultural Analysis',
        subtopics: [
          '1.1 Visual formal analysis: composition, line, value & color',
          '1.2 Function, purpose & socio-political context',
          '1.3 Cross-cultural synthesis & HL studio connections',
        ],
        examFocus: 'Cite every artwork accurately (Artist, Title, Year, Medium, Dimensions) and include a complete bibliography.',
      },
      {
        id: 'va-2',
        code: 'Part 2',
        title: 'Process Portfolio: Iteration & Studio Risk',
        subtopics: [
          '2.1 2D, 3D & lens-based/digital art-making forms',
          '2.2 Material experiments, failures & visual journaling',
          '2.3 Critical reflection & technical skill progression',
        ],
        examFocus: 'Examiners reward authentic process over polished final images — show your sketches, lighting tests, and material trials.',
      },
      {
        id: 'va-3',
        code: 'Part 3',
        title: 'Exhibition & Curatorial Rationale',
        subtopics: [
          '3.1 Conceptual coherence & thematic curation',
          '3.2 Spatial sequencing, lighting & viewer sightlines',
          '3.3 Curatorial rationale & 500-character exhibition texts',
        ],
        examFocus: 'Ensure your Curatorial Rationale explains why works are arranged in sequence and how they invite viewer engagement.',
      },
    ],
    frameworks: [
      {
        label: 'Formal Analysis Lens',
        expression: 'Formal Qualities -> Function & Purpose -> Cultural Significance -> Comparative Synthesis',
        usage: 'Structures every Comparative Study slide to hit all rubric criteria efficiently.',
      },
      {
        label: 'Process Portfolio Balance',
        expression: '60% Visual Documentation (sketches, tests) · 40% Concise Reflective Annotation',
        usage: 'Prevents overcrowded slides while proving sustained technical and conceptual growth.',
      },
    ],
    examinerPitfalls: [
      'Selecting artists from the same movement or cultural context in the Comparative Study, limiting Criterion D marks.',
      'Submitting mostly finished artworks in the Process Portfolio instead of genuine experimentation and refinement.',
      'Writing exhibition texts that merely describe what the viewer can already see instead of explaining conceptual intent.',
    ],
  },
];

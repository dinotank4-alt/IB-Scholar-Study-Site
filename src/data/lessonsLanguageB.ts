import type { SubtopicLesson } from './lessonTypes';
import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

interface LanguageBProfile {
  prefix: 'frb' | 'mnb' | 'spb';
  languageName: string;
  regions: string;
  wordCountWindow: string;
  wordCountShort: string;
  registerPair: string;
  pastContrast: string;
  pastContrastShort: string;
  complexGrammar: string;
  connectors: string;
  sectionTitles: {
    t1s0: string;
    t1s1: string;
    t1s2: string;
    t2s0: string;
    t2s1: string;
    t2s2: string;
    t3s0: string;
    t3s1: string;
    t3s2: string;
    t4s0: string;
    t4s1: string;
    t4s2: string;
    t5s0: string;
    t5s1: string;
    t5s2: string;
    t6s0: string;
    t6s1: string;
    t6s2: string;
  };
  healthExample: string;
  healthVocab: string;
  identityCulture: string;
  regionalVariation: string;
  textTypesList: string;
  festivalExample: string;
  migrationCulture: string;
  cinemaAndArts: string;
  digitalLanguage: string;
  civicExample: string;
  formalSalutation: string;
  greenCityExample: string;
  literatureContext: string;
  extractLength: string;
}

const FRENCH_B_PROFILE: LanguageBProfile = {
  prefix: 'frb',
  languageName: 'French B',
  regions: 'France, Québec, Senegal, Morocco, Belgium, and Switzerland',
  wordCountWindow: 'SL: 250–400 words · HL: 450–600 words',
  wordCountShort: 'SL 250–400 words; HL 450–600 words',
  registerPair: 'tu vs. vous',
  pastContrast: 'passé composé (completed foreground actions) and imparfait (ongoing background, weather, and habits)',
  pastContrastShort: 'passé composé vs. imparfait',
  complexGrammar: 'subjonctif présent (il faut que, bien que, avant que), si + imparfait → conditionnel, and pronouns y / en / dont',
  connectors: 'cependant, néanmoins, par conséquent, en outre, bien que',
  sectionTitles: {
    t1s0: '1.1 Modes de vie, santé et bien-être',
    t1s1: '1.2 Croyances, valeurs et identité francophone',
    t1s2: '1.3 Sous-cultures, langue et expression de soi',
    t2s0: '2.1 Loisirs, vacances et tourisme durable',
    t2s1: '2.2 Récits de vie, rites de passage et coutumes',
    t2s2: '2.3 Migration, diaspora francophone et rencontres',
    t3s0: '3.1 Cinéma, arts, bande dessinée et architecture',
    t3s1: '3.2 Médias, esprit critique et culture numérique',
    t3s2: '3.3 Innovation scientifique et éthique technologique',
    t4s0: '4.1 Relations sociales, famille et vie associative',
    t4s1: '4.2 Systèmes éducatifs et monde du travail',
    t4s2: '4.3 Lois, citoyenneté et engagement social',
    t5s0: '5.1 Environnement, climat et villes durables',
    t5s1: '5.2 Droits humains, égalité et consommation éthique',
    t5s2: '5.3 Mondialisation, paix et francophonie mondiale',
    t6s0: '6.1 Analyse d’un extrait littéraire et style d’auteur (HL)',
    t6s1: '6.2 Personnages, thèmes et contexte francophone (HL)',
    t6s2: '6.3 De l’exposé littéraire à la discussion générale (HL)',
  },
  healthExample: 'French convivial dining culture (le repas gastronomique des Français), school canteen nutrition policies, and mental health campaigns across Francophone youth services',
  healthVocab: 'une alimentation équilibrée, le surmenage, le bien-être, la sédentarité, se détendre',
  identityCulture: 'laïcité in France, bilingual identity and Loi 101 in Québec, and multilingual heritage across Maghreb and West African Francophone communities',
  regionalVariation: 'Metropolitan French vs. Québécois (e.g., fin de semaine / week-end, courriel / e-mail) and Belgian/Swiss numerals (septante, nonante)',
  textTypesList: 'billet de blogue, courriel formel, lettre officielle, tribune, discours, critique culturelle, brochure',
  festivalExample: 'le 14 juillet, la Saint-Jean-Baptiste in Québec, le Carnaval de Nice, and Tabaski/Aïd celebrations in Senegal and Morocco',
  migrationCulture: 'Francophone diaspora communities linking Paris, Montréal, Dakar, Abidjan, and Casablanca through cuisine, cinema, and literature',
  cinemaAndArts: 'French New Wave and contemporary cinema (la Nouvelle Vague, Festival de Cannes), Franco-Belgian bande dessinée, and Paris/Lyon urban heritage',
  digitalLanguage: 'le langage SMS, verlan, anglicismes vs. l’Académie française and the Office québécois de la langue française (OQLF)',
  civicExample: 'la vie associative (Loi 1901 clubs), municipal youth councils, and civic solidarity movements across France and Belgium',
  formalSalutation: 'Madame la Directrice / Monsieur le Maire ... Veuillez agréer, Madame, l’expression de mes salutations distinguées',
  greenCityExample: 'Paris 15-minute city cycling corridors, Montréal’s BIXI bike-share and hydroelectricity, and Swiss rail networks',
  literatureContext: 'Francophone authors such as Albert Camus, Mariama Bâ, Tahar Ben Jelloun, Annie Ernaux, or Michel Tremblay',
  extractLength: '300-word',
};

const MANDARIN_B_PROFILE: LanguageBProfile = {
  prefix: 'mnb',
  languageName: 'Mandarin B',
  regions: 'Mainland China, Taiwan, Singapore, Hong Kong, and Chinese diaspora communities worldwide',
  wordCountWindow: 'SL: 300–480 characters · HL: 540–720 characters',
  wordCountShort: 'SL 300–480 characters; HL 540–720 characters',
  registerPair: '你 (informal) vs. 您 (respectful formal)',
  pastContrast: 'aspect particles 了 (completed action/change of state), 过 (past life experience), and 着 (ongoing background state)',
  pastContrastShort: '了 / 过 / 着 aspect particles',
  complexGrammar: '把/被 sentences, paired conjunctions (不但……而且……, 尽管……但是……, 只有……才……), formal written diction (书面语), and natural idioms (成语)',
  connectors: '然而、此外、因此、不仅如此、综上所述',
  sectionTitles: {
    t1s0: '1.1 生活方式、饮食健康与身心平衡',
    t1s1: '1.2 信仰、价值观与华人文化认同',
    t1s2: '1.3 青年亚文化、语言与自我表达',
    t2s0: '2.1 休闲娱乐、假期与生态旅游',
    t2s1: '2.2 人生故事、传统节日与习俗',
    t2s2: '2.3 移民、华侨社区与跨文化交流',
    t3s0: '3.1 电影、艺术表达与现代建筑',
    t3s1: '3.2 社交媒体、信息素养与数字文化',
    t3s2: '3.3 科技创新与人工智能伦理',
    t4s0: '4.1 家庭结构、社区互助与公民生活',
    t4s1: '4.2 教育制度、升学压力与职场变化',
    t4s2: '4.3 法律秩序与青年社会参与',
    t5s0: '5.1 环境保护、低碳出行与绿色城市',
    t5s1: '5.2 平等权利与理性环保消费',
    t5s2: '5.3 全球化、文化传承与国际合作',
    t6s0: '6.1 文学节选细读与修辞手法分析 (HL)',
    t6s1: '6.2 人物刻画、主题与华人社会背景 (HL)',
    t6s2: '6.3 从文学赏析自然过渡到主题讨论 (HL)',
  },
  healthExample: 'traditional Chinese dietary balance (饮食养生, 药食同源), morning tai chi in public parks, and youth sleep/exam-stress debates',
  healthVocab: '均衡饮食、身心健康、作息规律、心理压力、亚健康',
  identityCulture: 'filial piety (孝道), harmony (和而不同), Confucian family ties, and bilingual heritage identity among overseas Chinese youth',
  regionalVariation: 'Mainland Putonghua vs. Taiwanese Guoyu vs. Singaporean Mandarin vocabulary (e.g., 地铁/捷运, 出租车/计程车/德士, 软件/软体)',
  textTypesList: '正式信函、演讲稿、博客文章、新闻报道、倡议书、影评、宣传册',
  festivalExample: '春节 (Lunar New Year reunion dinner 年夜饭), 中秋节 (Mid-Autumn Festival), 端午节, and coming-of-age family milestones',
  migrationCulture: 'overseas Chinese communities (华侨华人社区) in Singapore, Vancouver, London, and San Francisco balancing heritage schools with local integration',
  cinemaAndArts: 'contemporary Chinese and Taiwanese cinema, ink painting and calligraphy, Beijing hutong preservation, and modern skylines in Shanghai and Taipei',
  digitalLanguage: 'internet slang (网络流行语), short-video communication, and balancing playful digital phrasing with formal 书面语 in IB writing',
  civicExample: 'community neighborhood committees, youth volunteer networks (青年志愿者), and intergenerational elder-care support',
  formalSalutation: '尊敬的校长 / 各位评委老师 …… 此致 敬礼 (with right-aligned signature and date)',
  greenCityExample: 'high-speed rail (高铁) and electric buses in Shenzhen, Taipei’s zero-waste recycling system, and Singapore’s Garden City architecture',
  literatureContext: 'modern Chinese-language writers such as Lu Xun (鲁迅), Ba Jin (巴金), Yu Hua (余华), Long Yingtai (龙应台), or Sanmao (三毛)',
  extractLength: '~300-character',
};

const SPANISH_B_PROFILE: LanguageBProfile = {
  prefix: 'spb',
  languageName: 'Spanish B',
  regions: 'Spain, Mexico, Colombia, Argentina, Peru, Chile, and Spanish-speaking communities worldwide',
  wordCountWindow: 'SL: 250–400 words · HL: 450–600 words',
  wordCountShort: 'SL 250–400 words; HL 450–600 words',
  registerPair: 'tú vs. usted (and vosotros/ustedes)',
  pastContrast: 'pretérito indefinido (completed foreground events) and pretérito imperfecto (ongoing background, descriptions, and habits)',
  pastContrastShort: 'pretérito indefinido vs. imperfecto',
  complexGrammar: 'subjuntivo (WEIRDO: es imprescindible que, aunque, para que), si + imperfecto de subjuntivo → condicional, and accurate por vs. para',
  connectors: 'sin embargo, no obstante, por consiguiente, además, a pesar de que',
  sectionTitles: {
    t1s0: '1.1 Estilos de vida, salud y bienestar',
    t1s1: '1.2 Creencias, valores e identidad hispana',
    t1s2: '1.3 Subculturas, lengua y expresión personal',
    t2s0: '2.1 Ocio, vacaciones y turismo sostenible',
    t2s1: '2.2 Historias de vida, ritos de paso y costumbres',
    t2s2: '2.3 Migración, diáspora e intercambios culturales',
    t3s0: '3.1 Cine, expresión artística y arquitectura',
    t3s1: '3.2 Medios de comunicación y cultura digital',
    t3s2: '3.3 Innovación científica y ética tecnológica',
    t4s0: '4.1 Relaciones sociales, comunidad y vida cívica',
    t4s1: '4.2 Sistemas educativos y el mundo laboral',
    t4s2: '4.3 Ley, orden y compromiso juvenil',
    t5s0: '5.1 Medio ambiente, clima y ciudades sostenibles',
    t5s1: '5.2 Derechos humanos, igualdad y consumo ético',
    t5s2: '5.3 Globalización, paz y cooperación internacional',
    t6s0: '6.1 Análisis de extracto literario y estilo (HL)',
    t6s1: '6.2 Personajes, temas y contexto hispano (HL)',
    t6s2: '6.3 Transición del comentario literario al debate (HL)',
  },
  healthExample: 'the Mediterranean diet, la sobremesa (lingering around the table in conversation), and public wellness initiatives across Spain and Latin America',
  healthVocab: 'una dieta equilibrada, el bienestar mental, el sedentarismo, el estrés académico, llevar una vida sana',
  identityCulture: 'extended family solidarity, indigenous and mestizo heritage across Latin America, and co-official languages in Spain (Catalan, Basque, Galician)',
  regionalVariation: 'Peninsular Spanish vs. Latin American Spanish (e.g., coche/carro/auto, ordenador/computadora, vosotros vs. ustedes, Argentine voseo)',
  textTypesList: 'entrada de blog, carta formal, correo electrónico, artículo de opinión, discurso, reseña cultural, folleto',
  festivalExample: 'Día de los Muertos in Mexico, quinceañeras, Las Fallas in Valencia, Inti Raymi in Peru, and regional patron-saint festivals',
  migrationCulture: 'Hispanic diaspora communities connecting Madrid, Mexico City, Buenos Aires, Bogotá, and Miami through music, gastronomy, and literature',
  cinemaAndArts: 'Spanish and Latin American cinema (Almodóvar, Cuarón, del Toro), Mexican muralism, Gaudí’s Barcelona architecture, and Latin musical genres',
  digitalLanguage: 'anglicismos vs. the Real Academia Española (RAE), Spanglish in bilingual communities, and adapting slang vs. formal register',
  civicExample: 'neighborhood plazas, student volunteering networks, and cooperative community organizations across Spain and Latin America',
  formalSalutation: 'Estimado/a Sr./Sra. Director/a ... Le saluda atentamente / Quedo a su entera disposición',
  greenCityExample: 'Barcelona’s superblocks (superilles), Bogotá’s Ciclovía and TransMilenio, and Costa Rica’s renewable-energy eco-conservation',
  literatureContext: 'Hispanic authors such as Gabriel García Márquez, Isabel Allende, Laura Esquivel, Federico García Lorca, or Carlos Ruiz Zafón',
  extractLength: '300-word',
};

function buildLanguageBLessonSpecs(p: LanguageBProfile): CompactSectionSpec[] {
  return [
    {
      topicId: `${p.prefix}-1`,
      subIndex: 0,
      title: p.sectionTitles.t1s0,
      summary: `Communicating in ${p.languageName} about nutrition, fitness, mental health, stress, and balanced daily habits.`,
      concepts: [
        {
          heading: '1.1.1 Nutrition, diet & lifestyle vocabulary',
          detail: `Discussing modern eating habits, sedentary routines, and preventive health in ${p.languageName} requires precise vocabulary (${p.healthVocab}) alongside habitual and reflexive expressions rather than generic adjectives.`,
        },
        {
          heading: '1.1.2 Mental health, stress & digital balance',
          detail: `Examining youth sleep deprivation, IB exam pressure, and screen fatigue invites cause-and-effect connectors (${p.connectors}) and polite advice structures ideal for Paper 1 wellness blogs or advice columns.`,
        },
        {
          heading: '1.1.3 Cultural perspectives on health & well-being',
          detail: `Comparing communal eating, public health initiatives, and holistic wellness—such as ${p.healthExample}—adds authentic intercultural depth to ${p.languageName} Individual Oral discussions.`,
        },
      ],
      workedExample: {
        scenario: `${p.languageName} Paper 1 prompt: Write a student wellness blog post advising peers on managing exam stress.`,
        analysis: `Include a catchy title, date/author byline, warm peer-appropriate tone, scannable subheadings, constructive advice structures, and an engaging closing question inviting reader comments within ${p.wordCountShort}.`,
      },
      markschemeChecklist: [
        `Match authentic ${p.languageName} blog conventions (headline, byline, subheadings, interactive closing).`,
        `Use precise wellness vocabulary (${p.healthVocab}) instead of repeating basic words.`,
        `Reference cultural health practices from ${p.regions}.`,
      ],
      quickCheck: {
        question: `Which grammatical approach works best when giving constructive lifestyle advice in ${p.languageName} Paper 1?`,
        options: [
          `Polite recommendations, conditional/modal advice structures, and cohesive connectors (${p.connectors}).`,
          'Exclusively disconnected bullet fragments without complete sentences.',
          'Repeating one basic adjective across every paragraph.',
        ],
        correctIndex: 0,
        explanation: 'Varied advice structures and cohesive connectors lift Criterion A (Language) while matching persuasive purpose.',
      },
    },
    {
      topicId: `${p.prefix}-1`,
      subIndex: 1,
      title: p.sectionTitles.t1s1,
      summary: `Exploring how family traditions, beliefs, values, and heritage shape identity across ${p.regions}.`,
      concepts: [
        {
          heading: '1.2.1 Personal values, traditions & generational shifts',
          detail: `Contrasting traditional family expectations with modern youth priorities in ${p.languageName} unlocks natural use of contrasting connectors (${p.connectors}) and nuanced opinion clauses.`,
        },
        {
          heading: '1.2.2 Bilingualism, heritage & multicultural belonging',
          detail: `Speaking multiple languages shapes humor, worldview, and belonging. Grounding discussions in real cultural debates—such as ${p.identityCulture}—elevates both Paper 1 essays and Individual Oral answers.`,
        },
        {
          heading: '1.2.3 Ethical choices & civic responsibility',
          detail: `Debating everyday ethics, honesty, and cultural preservation moves ${p.languageName} responses beyond simple personal narrative into mature social commentary.`,
        },
      ],
      workedExample: {
        scenario: `${p.languageName} SL Individual Oral photo shows three generations preparing a traditional family meal together.`,
        analysis: `Describe concrete visual details first (setting, expressions, food), then interpret cultural values (intergenerational heritage in ${p.regions}) and compare with modern fast-paced urban routines.`,
      },
      markschemeChecklist: [
        `Anchor personal viewpoints in authentic cultural context from ${p.regions}.`,
        `Deploy complex structures (${p.complexGrammar}) naturally when expressing opinion or nuance.`,
        'Avoid word-for-word literal translations from English idioms.',
      ],
      quickCheck: {
        question: `In a ${p.languageName} SL Individual Oral presentation, what separates a top-band response from a basic description?`,
        options: [
          'Moving quickly from concrete visual details into deeper cultural values, comparisons, and nuanced personal viewpoints.',
          'Spending all 4 minutes naming colors and furniture in the photograph.',
          'Reciting an unrelated memorized paragraph about school subjects.',
        ],
        correctIndex: 0,
        explanation: 'Examiners award top marks for interpreting cultural significance behind the stimulus, not listing objects.',
      },
    },
    {
      topicId: `${p.prefix}-1`,
      subIndex: 2,
      title: p.sectionTitles.t1s2,
      summary: `Analyzing youth subcultures, regional variation, and register control in ${p.languageName}.`,
      concepts: [
        {
          heading: '1.3.1 Youth subcultures, music & visual identity',
          detail: `Youth subcultures express collective belonging and creative dissent through music, streetwear, and urban art scenes. Evaluating them in ${p.languageName} balances descriptive precision with analytical tone.`,
        },
        {
          heading: '1.3.2 Regional linguistic variation across communities',
          detail: `Recognizing regional vocabulary differences—such as ${p.regionalVariation}—strengthens Paper 2 listening/reading comprehension and demonstrates genuine intercultural awareness.`,
        },
        {
          heading: '1.3.3 Register control: matching audience & text type',
          detail: `Criterion C rewards strict consistency in ${p.registerPair} and genre conventions across ${p.textTypesList}. A casual blog requires a totally different voice from a formal letter to a city official.`,
        },
      ],
      workedExample: {
        scenario: `Choose between a personal diary, a formal letter, and a youth magazine article for a ${p.languageName} prompt addressing high-school peers about streetwear culture.`,
        analysis: `Select the youth magazine article: it invites an engaging semi-formal register, lively headline, subheadings, rhetorical questions, and consistent peer pronouns.`,
      },
      markschemeChecklist: [
        'Choose the single text type out of three Paper 1 options that fits BOTH audience and purpose.',
        `Maintain 100% consistent ${p.registerPair} register from opening line to closing.`,
        'Demonstrate awareness of linguistic and cultural diversity across target-language regions.',
      ],
      quickCheck: {
        question: `Why does picking the wrong text type in ${p.languageName} Paper 1 lower Criterion C (Conceptual Understanding)?`,
        options: [
          'Because layout, tone, and register fail to match the prompt’s intended audience, context, and communicative purpose.',
          'Because all three text types receive identical Criterion C scores automatically.',
          'Because Criterion C only grades handwriting.',
        ],
        correctIndex: 0,
        explanation: 'IB Paper 1 deliberately pairs one optimal text type with one semi-appropriate and one unsuitable option.',
      },
    },
    {
      topicId: `${p.prefix}-2`,
      subIndex: 0,
      title: p.sectionTitles.t2s0,
      summary: `Discussing hobbies, travel writing, and sustainable eco-tourism in ${p.languageName}.`,
      concepts: [
        {
          heading: '2.1.1 Leisure, sports & work–life balance',
          detail: `Discussing recreational pursuits, team sports, and creative hobbies showcases varied action verbs, time frames, and comparative expressions explaining how leisure strengthens community well-being.`,
        },
        {
          heading: '2.1.2 Mass tourism vs. sustainable eco-tourism',
          detail: `Weighing tourism revenue against housing displacement, carbon emissions, and cultural preservation prepares ${p.languageName} students for high-frequency Paper 1 articles, reviews, and proposals.`,
        },
        {
          heading: `2.1.3 Narrative past-time accuracy (${p.pastContrastShort})`,
          detail: `Controlling ${p.pastContrast} brings travel journals, interviews, and personal recounts to life with Band 7 grammatical precision.`,
        },
      ],
      workedExample: {
        scenario: `Write a ${p.languageName} travel review critiquing overtourism in a historic destination while praising community-led eco-guides.`,
        analysis: `Blend sensory background framing with completed trip events, weigh local economic benefits against environmental strain, and finish with a clear star rating and practical traveler advice.`,
      },
      markschemeChecklist: [
        `Apply ${p.pastContrastShort} accurately to distinguish background setting from completed actions.`,
        'Present balanced pros and cons rather than a one-sided rant.',
        `Ground examples in authentic destinations across ${p.regions}.`,
      ],
      quickCheck: {
        question: `In ${p.languageName} travel narratives, why is accurate contrast between background and completed past forms so important?`,
        options: [
          'It clearly separates atmosphere, habits, and setting from specific completed events, signaling strong Criterion A control.',
          'It does not matter which past forms are used as long as the text is long.',
          'Past forms should never appear in travel reviews.',
        ],
        correctIndex: 0,
        explanation: `Clear control of ${p.pastContrastShort} is one of the fastest ways to signal upper-band language competence.`,
      },
    },
    {
      topicId: `${p.prefix}-2`,
      subIndex: 1,
      title: p.sectionTitles.t2s1,
      summary: `Narrating life stories, cultural festivals, and coming-of-age customs in ${p.languageName}.`,
      concepts: [
        {
          heading: '2.2.1 Turning points, biography & reflective narration',
          detail: `Telling life stories effectively in ${p.languageName} uses clear chronological markers, flashback transitions, and reflective commentary explaining how an event reshaped the narrator’s outlook.`,
        },
        {
          heading: '2.2.2 Rites of passage & cultural celebrations',
          detail: `Exploring meaningful traditions—such as ${p.festivalExample}—demonstrates how collective rituals build identity, gratitude, and intergenerational memory.`,
        },
        {
          heading: '2.2.3 Preserving customs amid modernization',
          detail: `Evaluating whether traditional celebrations should adapt to modern environmental and social values generates mature, two-sided arguments ideal for HL Paper 1 and IA follow-ups.`,
        },
      ],
      workedExample: {
        scenario: `Write a ${p.languageName} magazine interview with an elder artisan keeping a traditional festival craft alive.`,
        analysis: `Include a headline, concise introductory profile, clear interviewer/interviewee turns, open-ended questions, and reflective answers exploring heritage versus youth migration.`,
      },
      markschemeChecklist: [
        'Use reflective framing ("looking back...") rather than listing dates mechanically.',
        `Include authentic cultural references such as ${p.festivalExample}.`,
        'Format interviews with headline, context intro, speaker turns, and brief wrap-up.',
      ],
      quickCheck: {
        question: `Which features make a ${p.languageName} Paper 1 interview look unmistakably authentic?`,
        options: [
          'An engaging headline, brief intro presenting the interviewee, structured Q&A turns, and a concise closing line.',
          'One unbroken paragraph with no speaker labels.',
          'Legal clause numbering without dialogue.',
        ],
        correctIndex: 0,
        explanation: 'Unmistakable text-type formatting secures top marks in Criterion C (Conceptual Understanding).',
      },
    },
    {
      topicId: `${p.prefix}-2`,
      subIndex: 2,
      title: p.sectionTitles.t2s2,
      summary: `Examining migration, diaspora communities, and intercultural encounters across ${p.regions}.`,
      concepts: [
        {
          heading: '2.3.1 Push and pull factors of human mobility',
          detail: `Articulating education, employment, family reunification, and climate pressures prepares ${p.languageName} learners for authentic Paper 2 news articles and radio interviews on migration.`,
        },
        {
          heading: '2.3.2 Adaptation, nostalgia & diaspora communities',
          detail: `Examining ${p.migrationCulture} highlights how migrant communities navigate linguistic hurdles while enriching host cities through cuisine, literature, and enterprise.`,
        },
        {
          heading: '2.3.3 Empathy, stereotype reduction & intercultural dialogue',
          detail: `Discussing student exchanges, community welcome centers, and inclusive civic integration develops respectful, nuanced ${p.languageName} expression free of clichés.`,
        },
      ],
      workedExample: {
        scenario: `${p.languageName} Paper 2 reading asks why a young migrant felt caught between two cultural worlds.`,
        analysis: `Locate the decisive passage showing both pride in family roots and gradual adoption of local school norms, paraphrasing or quoting concisely as the question instructs.`,
      },
      markschemeChecklist: [
        'Watch for synonyms and qualifiers ("only", "rarely", "initially") in Paper 2 reading questions.',
        'Distinguish voluntary study mobility from economic or forced migration accurately.',
        'Support claims about integration with specific cultural examples.',
      ],
      quickCheck: {
        question: `In ${p.languageName} Paper 2 Reading, why do students most often lose marks on True/False with Justification items?`,
        options: [
          'They miss a subtle qualifier in the statement or quote a sentence that does not prove the exact claim.',
          'They write concise justifications.',
          'Paper 2 never uses synonyms between questions and passages.',
        ],
        correctIndex: 0,
        explanation: 'Matching the exact decisive clause and checking qualifiers avoids avoidable Paper 2 traps.',
      },
    },
    {
      topicId: `${p.prefix}-3`,
      subIndex: 0,
      title: p.sectionTitles.t3s0,
      summary: `Critiquing cinema, visual arts, music, and architecture in ${p.languageName}.`,
      concepts: [
        {
          heading: '3.1.1 Film, theater & streaming culture',
          detail: `Reviewing ${p.cinemaAndArts} requires specialized critical vocabulary (director, cinematography, screenplay, soundtrack, pacing) and balanced concessive evaluation rather than plain plot summary.`,
        },
        {
          heading: '3.1.2 Public art, museums & cultural access',
          detail: `Debating murals versus vandalism or free museum admission builds persuasive ${p.languageName} argumentation linking creativity to urban identity and civic voice.`,
        },
        {
          heading: '3.1.3 Architecture & human-centered urban spaces',
          detail: `Analyzing historic preservation alongside sustainable modern architecture links Theme 3 (Human Ingenuity) seamlessly to Theme 5 (Sharing the Planet).`,
        },
      ],
      workedExample: {
        scenario: `Write a ${p.languageName} cultural review recommending an acclaimed film from ${p.regions} to international students.`,
        analysis: `Open with a lively hook and rating, summarize the premise in 2–3 sentences without spoilers, critique acting and cultural themes in focused paragraphs, and conclude with a tailored recommendation.`,
      },
      markschemeChecklist: [
        'Spend ~70% of a review on critical evaluation and cultural insight rather than retelling the plot.',
        `Use concessive connectors (${p.connectors}) to demonstrate balanced judgment.`,
        `Reference authentic artistic traditions from ${p.regions}.`,
      ],
      quickCheck: {
        question: `What is the most common pitfall in a ${p.languageName} Paper 1 film or book review?`,
        options: [
          'Retelling the entire plot instead of evaluating artistic style, cultural themes, and audience suitability.',
          'Including a clear headline and rating.',
          'Balancing praise with one thoughtful critique.',
        ],
        correctIndex: 0,
        explanation: 'Reviews must evaluate and recommend, not merely recount events.',
      },
    },
    {
      topicId: `${p.prefix}-3`,
      subIndex: 1,
      title: p.sectionTitles.t3s1,
      summary: `Evaluating social media, journalism, disinformation, and digital language in ${p.languageName}.`,
      concepts: [
        {
          heading: '3.2.1 Social media connectivity vs. echo chambers',
          detail: `Digital platforms empower grassroots voices and international friendships while engagement algorithms risk polarization and youth comparison anxiety—a prime debate topic for Paper 1 speeches and editorials.`,
        },
        {
          heading: '3.2.2 Fact-checking, disinformation & media literacy',
          detail: `Discussing clickbait, deepfakes, and source verification builds sharp analytical ${p.languageName} vocabulary around credibility, bias, and critical reading.`,
        },
        {
          heading: '3.2.3 How digital culture reshapes language',
          detail: `Debating ${p.digitalLanguage} invites thoughtful commentary on whether online shortcuts erode heritage or show natural living linguistic evolution.`,
        },
      ],
      workedExample: {
        scenario: `Deliver a ${p.languageName} speech to parents advocating media-literacy workshops instead of total smartphone bans.`,
        analysis: `Use formal live audience address, rhetorical questions, structured three-part reasoning, respectful acknowledgement of parent worries, and a unifying closing call to action.`,
      },
      markschemeChecklist: [
        'Maintain spoken audience engagement throughout a speech, not only in the first line.',
        `Use crisp cause-effect and contrast connectors (${p.connectors}).`,
        'Acknowledge both digital advantages and concrete risks for balanced Criterion B depth.',
      ],
      quickCheck: {
        question: `Which features clearly distinguish a ${p.languageName} persuasive speech from a printed newspaper article?`,
        options: [
          'Direct spoken greeting, live audience address throughout, rhetorical questions, and an energizing verbal call to action.',
          'Footnotes and an academic bibliography.',
          'Diary dates and private confessions.',
        ],
        correctIndex: 0,
        explanation: 'Spoken rhetorical cues prove genuine conceptual mastery of the speech genre.',
      },
    },
    {
      topicId: `${p.prefix}-3`,
      subIndex: 2,
      title: p.sectionTitles.t3s2,
      summary: `Debating AI, biotechnology, data privacy, and ethical innovation in ${p.languageName}.`,
      concepts: [
        {
          heading: '3.3.1 Automation, AI & the future of daily life',
          detail: `Analyzing smart cities, machine translation, and AI tools requires accurate future and hypothetical structures (${p.complexGrammar}) to project realistic benefits and challenges.`,
        },
        {
          heading: '3.3.2 Data privacy, surveillance & digital rights',
          detail: `Weighing digital convenience against personal data harvesting builds high-register ${p.languageName} civic vocabulary around consent, transparency, and regulation.`,
        },
        {
          heading: '3.3.3 Medical breakthroughs & ethical boundaries',
          detail: `Discussing telemedicine, clean engineering, and bioethics trains ${p.languageName} learners to articulate balanced trade-offs in formal proposals and HL essays.`,
        },
      ],
      workedExample: {
        scenario: `Write a formal ${p.languageName} proposal to your school principal recommending ethical guidelines for student AI use.`,
        analysis: `Include a clear title, stated aim, organized subheadings outlining current risks and phased solutions, courteous formal register (${p.registerPair}), and an actionable conclusion.`,
      },
      markschemeChecklist: [
        `Use complex hypothetical and formal structures (${p.complexGrammar}) accurately.`,
        'Organize formal proposals with crisp titles, objectives, and structured subheadings.',
        `Keep ${p.registerPair} consistently formal throughout.`,
      ],
      quickCheck: {
        question: `Which structural markers immediately identify a formal proposal in ${p.languageName} Paper 1?`,
        options: [
          'A clear title, stated objective/context, logical subheadings with concrete recommendations, and a formal closing.',
          'Casual slang and emotional emojis.',
          'Unstructured stream-of-consciousness diary paragraphs.',
        ],
        correctIndex: 0,
        explanation: 'Executive organization and courteous formal register define the proposal text type.',
      },
    },
    {
      topicId: `${p.prefix}-4`,
      subIndex: 0,
      title: p.sectionTitles.t4s0,
      summary: `Exploring family structures, community solidarity, and civic engagement in ${p.languageName}.`,
      concepts: [
        {
          heading: '4.1.1 Changing family structures & intergenerational bonds',
          detail: `Comparing extended households, nuclear urban families, and elder care across ${p.regions} equips learners with rich comparative insights for Paper 2 and IA discussions.`,
        },
        {
          heading: '4.1.2 Volunteering, mutual aid & local solidarity',
          detail: `Discussing ${p.civicExample} showcases action-oriented civic vocabulary and persuasive invitations to participate.`,
        },
        {
          heading: '4.1.3 Public spaces & combating urban loneliness',
          detail: `Evaluating neighborhood libraries, community gardens, and shared plazas connects urban social organization directly to mental well-being and civic trust.`,
        },
      ],
      workedExample: {
        scenario: `Design a ${p.languageName} brochure recruiting student volunteers for an intergenerational digital-skills workshop.`,
        analysis: `Craft a welcoming slogan, short scannable headings ("Why Join?", "Activities", "Schedule & Contact"), upbeat persuasive phrasing, and practical sign-up details.`,
      },
      markschemeChecklist: [
        'Adapt visual layout and paragraph length to the chosen genre (brochures need crisp scannable blocks).',
        'Balance motivating persuasive benefits with clear practical logistics.',
        'Use authentic civic solidarity vocabulary rather than vague generalities.',
      ],
      quickCheck: {
        question: `How should a ${p.languageName} Paper 1 brochure/leaflet be structured compared with a formal essay?`,
        options: [
          'With a catchy title, short informative subheadings, persuasive highlights, and clear practical contact details.',
          'As two dense 20-line academic paragraphs with no headings.',
          'Exclusively in the past tense.',
        ],
        correctIndex: 0,
        explanation: 'Scannable visual layout and persuasive clarity are essential brochure conventions.',
      },
    },
    {
      topicId: `${p.prefix}-4`,
      subIndex: 1,
      title: p.sectionTitles.t4s1,
      summary: `Comparing education systems, career paths, and formal workplace communication in ${p.languageName}.`,
      concepts: [
        {
          heading: '4.2.1 Educational equity, exam pressure & holistic learning',
          detail: `Debating university entrance pressure, vocational apprenticeships, and equal school funding across ${p.regions} develops precise institutional and comparative vocabulary.`,
        },
        {
          heading: '4.2.2 Future of work: remote work, autonomy & balance',
          detail: `Analyzing flexible schedules, hybrid offices, and youth job markets trains ${p.languageName} students to weigh productivity, mentorship, and work–life balance.`,
        },
        {
          heading: '4.2.3 Formal correspondence: salutations & courteous requests',
          detail: `Writing formal letters or emails in ${p.languageName} requires authentic opening and closing conventions (${p.formalSalutation}), polite conditional requests, and concise evidence of motivation.`,
        },
      ],
      workedExample: {
        scenario: `Write a formal ${p.languageName} email applying for a summer internship at a cultural center.`,
        analysis: `Include a precise Subject line, respectful salutation (${p.formalSalutation}), immediate statement of purpose, concise skills paragraph, polite interview request, and formal sign-off.`,
      },
      markschemeChecklist: [
        `Use authentic formal opening and sign-off formulas (${p.formalSalutation}).`,
        `Keep ${p.registerPair} strictly formal from start to finish.`,
        'State the purpose of the letter or email clearly in the very first paragraph.',
      ],
      quickCheck: {
        question: `What is the strongest opening for a formal ${p.languageName} application email or letter?`,
        options: [
          'A courteous formal salutation followed immediately by a clear statement of purpose and relevant motivation.',
          'An informal greeting asking casually if any jobs are open.',
          'Two paragraphs about holiday travel before mentioning the internship.',
        ],
        correctIndex: 0,
        explanation: 'Formal correspondence requires immediate clarity and authentic courteous register.',
      },
    },
    {
      topicId: `${p.prefix}-4`,
      subIndex: 2,
      title: p.sectionTitles.t4s2,
      summary: `Analyzing civic rights, youth activism, public policy, and fairness in ${p.languageName}.`,
      concepts: [
        {
          heading: '4.3.1 Civic rights, duties & democratic participation',
          detail: `Discussing youth civic voice, municipal debates, and peaceful participation develops authoritative public-policy vocabulary tested across HL Paper 1 and Paper 2.`,
        },
        {
          heading: '4.3.2 Youth activism & grassroots campaigns',
          detail: `Analyzing student petitions, peaceful campaigns, and community initiatives shows how personal conviction translates into measurable local policy change.`,
        },
        {
          heading: '4.3.3 Fairness, rules & restorative approaches',
          detail: `Weighing strict fines against public education and restorative community programs yields nuanced, balanced paragraphs for formal editorials and open letters.`,
        },
      ],
      workedExample: {
        scenario: `Write an open letter in ${p.languageName} to a local newspaper urging safer cycling lanes near schools.`,
        analysis: `Address both municipal leaders and the wider public formally, cite concrete local safety evidence, refute budget objections respectfully, and close with a unifying civic appeal.`,
      },
      markschemeChecklist: [
        'Distinguish an open letter (public persuasive address) from a private personal letter.',
        'Anticipate and answer at least one counterargument to strengthen Criterion B.',
        `Deploy high-band discourse markers (${p.connectors}).`,
      ],
      quickCheck: {
        question: `What defines an "open letter" in ${p.languageName} Paper 1?`,
        options: [
          'A formal letter addressed to a leader or institution while intentionally written for a public readership to mobilize civic support.',
          'An unfinished note with no closing.',
          'A quick casual chat message to a classmate.',
        ],
        correctIndex: 0,
        explanation: 'Open letters blend formal address with persuasive public advocacy.',
      },
    },
    {
      topicId: `${p.prefix}-5`,
      subIndex: 0,
      title: p.sectionTitles.t5s0,
      summary: `Discussing climate action, biodiversity, and sustainable cities across ${p.regions}.`,
      concepts: [
        {
          heading: '5.1.1 Climate crisis, renewables & ecological footprint',
          detail: `Mastering precise ecological vocabulary (emissions, renewable transition, circular economy, biodiversity) unlocks accurate comprehension of authentic ${p.languageName} Paper 2 environmental reports.`,
        },
        {
          heading: '5.1.2 Sustainable cities: transit, recycling & green design',
          detail: `Citing real regional solutions—such as ${p.greenCityExample}—replaces vague slogans with concrete cultural knowledge that impresses examiners.`,
        },
        {
          heading: '5.1.3 Individual habits vs. systemic policy action',
          detail: `Framing climate progress as a partnership between daily citizen habits and binding public regulation consistently earns top Criterion B (Message) bands.`,
        },
      ],
      workedExample: {
        scenario: `${p.languageName} editorial prompt: "Are individual recycling habits enough to solve the climate crisis?"`,
        analysis: `Argue that personal habits cultivate civic culture yet must be reinforced by clean public transit, corporate carbon rules, and initiatives like ${p.greenCityExample}.`,
      },
      markschemeChecklist: [
        'Replace generic phrases ("save nature") with concrete environmental and policy terminology.',
        `Include accurate hypothetical/complex structures (${p.complexGrammar}).`,
        `Reference concrete sustainability initiatives from ${p.regions}.`,
      ],
      quickCheck: {
        question: `How can a ${p.languageName} candidate lift an environmental opinion piece from mid-band to Band 7 Message (Criterion B)?`,
        options: [
          'By weighing individual habits against institutional policy and citing concrete regional sustainability initiatives.',
          'By repeating that pollution is bad in four different sentences.',
          'By ignoring the target audience and word count.',
        ],
        correctIndex: 0,
        explanation: 'Nuanced evaluation grounded in real target-culture examples unlocks top Criterion B marks.',
      },
    },
    {
      topicId: `${p.prefix}-5`,
      subIndex: 1,
      title: p.sectionTitles.t5s1,
      summary: `Exploring equality, human rights, and ethical consumption in ${p.languageName}.`,
      concepts: [
        {
          heading: '5.2.1 Equality, inclusion & respectful public discourse',
          detail: `Discussing gender equity, accessibility, and minority rights in ${p.languageName} builds precise abstract vocabulary and objective, empathetic argumentation.`,
        },
        {
          heading: '5.2.2 Fast fashion, fair trade & conscious consumption',
          detail: `Evaluating supply-chain ethics, repair/secondhand markets, and fair-trade certification connects everyday student choices directly to global justice.`,
        },
        {
          heading: '5.2.3 Corporate accountability & avoiding greenwashing',
          detail: `Critiquing misleading eco-marketing while proposing transparent consumer labeling invites persuasive rhetoric and complex grammar within ${p.wordCountShort}.`,
        },
      ],
      workedExample: {
        scenario: `Write a ${p.languageName} youth podcast script debating whether teenagers can realistically avoid fast fashion.`,
        analysis: `Open with a warm host greeting, explore budget realities honestly, spotlight local swap/thrift options, keep natural spoken transitions, and invite listener responses.`,
      },
      markschemeChecklist: [
        'Acknowledge real-world trade-offs (such as affordability) for mature Criterion B nuance.',
        `Stay cleanly inside the official ${p.languageName} Paper 1 length (${p.wordCountWindow}).`,
        `Weave complex syntax (${p.complexGrammar}) naturally without sacrificing clarity.`,
      ],
      quickCheck: {
        question: `What is the official IB ${p.languageName} Paper 1 length window?`,
        options: [
          p.wordCountWindow,
          'SL: 50–100 · HL: 100–150',
          'SL: 1,200–1,500 · HL: 2,000–2,500',
        ],
        correctIndex: 0,
        explanation: `Writing comfortably inside ${p.wordCountWindow} allows full development without losing conciseness.`,
      },
    },
    {
      topicId: `${p.prefix}-5`,
      subIndex: 2,
      title: p.sectionTitles.t5s2,
      summary: `Evaluating globalization, cultural preservation, and international cooperation in ${p.languageName}.`,
      concepts: [
        {
          heading: '5.3.1 Cultural globalization: exchange vs. homogenization',
          detail: `Globalization connects artists, students, and scientists across borders while pressuring local languages and small shops. Weighing both forces showcases high-band critical balance.`,
        },
        {
          heading: '5.3.2 International cooperation, diplomacy & peacebuilding',
          detail: `Discussing humanitarian NGOs, cross-border youth exchanges, and multilateral dialogue builds formal ${p.languageName} vocabulary for Paper 2 and HL oral conversations.`,
        },
      ],
      workedExample: {
        scenario: `${p.languageName} Individual Oral Part 3 asks whether globalization weakens local cultural traditions.`,
        analysis: `Give a structured spontaneous turn: acknowledge global retail uniformity first, then offer a concrete counter-example showing digital platforms helping regional musicians and artisans thrive globally.`,
      },
      markschemeChecklist: [
        'Use natural conversational transitions and clarifying phrases in spontaneous oral interaction.',
        `Back up abstract claims with one concrete example from ${p.regions}.`,
        'Connect ideas fluidly across multiple IB prescribed themes.',
      ],
      quickCheck: {
        question: `In Part 3 (General Discussion) of the ${p.languageName} Individual Oral, what earns top Interactive Skills marks?`,
        options: [
          'Engaging spontaneously with follow-up questions, developing nuanced multi-sentence answers, and linking naturally to target cultures.',
          'Giving two-word replies to avoid any grammatical risk.',
          'Reciting an unrelated memorized essay.',
        ],
        correctIndex: 0,
        explanation: 'Authentic two-way interaction with cultural depth earns top Criterion B2/C marks.',
      },
    },
    {
      topicId: `${p.prefix}-6`,
      subIndex: 0,
      title: p.sectionTitles.t6s0,
      summary: `Analyzing imagery, tone, and authorial style in a ${p.extractLength} ${p.languageName} HL literary extract.`,
      concepts: [
        {
          heading: `6.1.1 Structuring the 3–4 minute HL literary presentation (HL)`,
          detail: `During the 20-minute preparation window, annotate the ${p.extractLength} extract for context, core conflict, two or three salient stylistic devices, and links to the wider work—delivering a focused 3–4 minute commentary.`,
          hlOnly: true,
        },
        {
          heading: '6.1.2 Analyzing tone, imagery & narrative voice (HL)',
          detail: `Go straight past plot summary: explain how diction, metaphor, dialogue pacing, or narrative perspective reveal psychological tension and authorial critique in works by ${p.literatureContext}.`,
          hlOnly: true,
        },
        {
          heading: `6.1.3 Embedding brief quotations cleanly in ${p.languageName} (HL)`,
          detail: `Weaving short 2–4 word/character phrases directly from the extract into spoken analysis anchors literary claims in hard textual evidence while preserving natural oral fluency.`,
          hlOnly: true,
        },
      ],
      workedExample: {
        scenario: `Prepare a ${p.extractLength} ${p.languageName} HL extract where a returning protagonist revisits their childhood home after years abroad.`,
        analysis: `Situate the extract briefly (20s), analyze silence and decay imagery with brief quotes (90s), connect nostalgia to the wider novel’s theme of exile (60s), and close with a sharp evaluative insight (30s).`,
      },
      markschemeChecklist: [
        'Devote at least 60% of the 3–4 minute presentation to close analysis of the extract itself.',
        'Quote short exact phrases from the extract to prove stylistic observations.',
        'Use concise bullet notes only—never read scripted paragraphs word for word.',
      ],
      quickCheck: {
        question: `How long is the prepared presentation in the IB ${p.languageName} HL Individual Oral?`,
        options: [
          '3 to 4 minutes, followed by 4–5 minutes of literary follow-up and 5–6 minutes of general thematic conversation.',
          '10 uninterrupted minutes with no examiner dialogue.',
          '30 seconds reading the extract aloud.',
        ],
        correctIndex: 0,
        explanation: 'The HL Individual Oral balances 3–4 min presentation, 4–5 min literary follow-up, and 5–6 min general thematic discussion.',
      },
    },
    {
      topicId: `${p.prefix}-6`,
      subIndex: 1,
      title: p.sectionTitles.t6s1,
      summary: `Linking characters, motifs, and themes to wider cultural context across ${p.regions} (HL).`,
      concepts: [
        {
          heading: '6.2.1 Character development & moral tension (HL)',
          detail: `Showing how the extract marks a turning point in a protagonist’s awakening, courage, or disillusionment proves genuine command of the full literary work.`,
          hlOnly: true,
        },
        {
          heading: '6.2.2 Connecting literary works to the five IB themes (HL)',
          detail: `Linking literary conflicts—family pressure, migration, social class, or environmental change—directly to the five IB themes creates seamless bridges into Part 3 discussion.`,
          hlOnly: true,
        },
        {
          heading: `6.2.3 Cultural & historical context across ${p.regions} (HL)`,
          detail: `Illuminating the social world behind works by ${p.literatureContext}—such as urbanization, generational reform, or colonial/post-war legacies—demonstrates deep intercultural literacy.`,
          hlOnly: true,
        },
        {
          heading: '6.2.4 Symbolism, motifs & narrative structure (HL)',
          detail: `Tracing recurring objects, settings, or structural contrasts across the wider work lifts commentary from surface character summary to genuine literary analysis.`,
          hlOnly: true,
        },
      ],
      workedExample: {
        scenario: `Connect a recurring motif of closed windows or letters in your studied ${p.languageName} work to wider social norms.`,
        analysis: `Explain how the motif embodies generational silence and social conformity in the author’s society, linking cleanly to the IB theme of Social Organization.`,
      },
      markschemeChecklist: [
        `Know both studied ${p.languageName} literary works thoroughly (turning points, characters, motifs, historical setting).`,
        'Tie cultural context directly to character decisions inside the extract.',
        `Use literary terms accurately in ${p.languageName} (narrator, metaphor, irony, symbol, turning point).`,
      ],
      quickCheck: {
        question: `How many literary works must an IB ${p.languageName} HL student study?`,
        options: [
          `Two literary works originally written in the target language.`,
          'Zero—literature is optional at HL.',
          'Six works read only in English translation.',
        ],
        correctIndex: 0,
        explanation: `IB ${p.languageName} HL mandates studying two complete works originally written in the target language.`,
      },
    },
    {
      topicId: `${p.prefix}-6`,
      subIndex: 2,
      title: p.sectionTitles.t6s2,
      summary: `Sustaining analytical dialogue across Part 2 literary follow-up and Part 3 general discussion (HL).`,
      concepts: [
        {
          heading: '6.3.1 Expanding literary insights under examiner questioning (HL)',
          detail: `In Part 2 (4–5 minutes), answer examiner probes on character motives or other episodes with fresh textual references and nuanced hypotheticals rather than repeating your opening talk.`,
          hlOnly: true,
        },
        {
          heading: '6.3.2 Pivoting smoothly to a fresh IB theme in Part 3 (HL)',
          detail: `Part 3 (5–6 minutes) moves beyond the book into one or more of the five prescribed themes. Listening attentively and offering reasoned cultural comparisons sustains top interactive bands.`,
          hlOnly: true,
        },
        {
          heading: '6.3.3 Self-correction, complex syntax & natural fluency (HL)',
          detail: `Occasional brief self-corrections never penalize Band 7 fluency—examiners reward authentic communication, clear pronunciation/intonation, and spontaneous use of ${p.complexGrammar}.`,
          hlOnly: true,
        },
      ],
      workedExample: {
        scenario: `Examiner pivots from a ${p.languageName} novel about rural migration to asking how smartphones reshape family bonds today.`,
        analysis: `Bridge cleanly from the novel’s delayed letters to instant video calls today, weighing closeness against superficial distraction with complex clauses and authentic connectors.`,
      },
      markschemeChecklist: [
        'Listen carefully to the exact tense and angle of each examiner question.',
        'Respond in thoughtful 3–5 sentence turns—neither monosyllabic replies nor rigid monologues.',
        `Deploy natural connectors (${p.connectors}) and complex grammar spontaneously.`,
      ],
      quickCheck: {
        question: `What happens during Part 3 (General Discussion) of the ${p.languageName} HL Individual Oral?`,
        options: [
          `A spontaneous 5–6 minute conversation exploring one or more of the five IB prescribed themes linked to target-language cultures.`,
          'A silent written grammar test.',
          'Reading a second literary extract aloud.',
        ],
        correctIndex: 0,
        explanation: 'Part 3 evaluates spontaneous interactive fluency and intercultural insight across the IB themes.',
      },
    },
  ];
}

export const LESSONS_FRENCH_B: Record<string, SubtopicLesson> = buildSubtopicLessonMap(
  buildLanguageBLessonSpecs(FRENCH_B_PROFILE)
);

export const LESSONS_MANDARIN_B: Record<string, SubtopicLesson> = buildSubtopicLessonMap(
  buildLanguageBLessonSpecs(MANDARIN_B_PROFILE)
);

export const LESSONS_SPANISH_B: Record<string, SubtopicLesson> = buildSubtopicLessonMap(
  buildLanguageBLessonSpecs(SPANISH_B_PROFILE)
);

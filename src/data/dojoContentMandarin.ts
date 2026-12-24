import type { DojoSubtopicPack } from './dojoContentTypes';

/**
 * Dedicated IB Mandarin B teaching packs (Themes 1–5 + HL Literature Theme 6).
 * Every subtopic teaches real Simplified Chinese (Hanzi) WITH tone-marked Pinyin,
 * plain-English explanations, grammar patterns (了/过/着, 把/被, paired conjunctions,
 * 书面语), cultural nuance, and Mandarin practice questions.
 */
export const DOJO_MANDARIN_B: Record<string, DojoSubtopicPack> = {
  // ── THEME 1: 身份认同 (IDENTITIES) ──
  'mnb-1-0': {
    learningObjectives: [
      'Master core Mandarin health & lifestyle vocabulary with Hanzi and Pinyin (均衡饮食, 身心健康, 作息规律, 心理压力).',
      'Give natural, persuasive wellness advice using 应该 (yīnggāi), 建议 (jiànyì), and paired patterns like 不但……而且…….',
      'Connect daily youth habits to Chinese wellness culture (饮食养生 yǐnshí yǎngshēng, 早睡早起 zǎo shuì zǎo qǐ).',
    ],
    keyDefinitions: [
      {
        term: '均衡饮食 (jūnhéng yǐnshí)',
        definition: 'Balanced diet. Example: 「保持均衡饮食对青少年的成长非常重要。」(Bǎochí jūnhéng yǐnshí duì qīngshàonián de chéngzhǎng fēicháng zhòngyào — Keeping a balanced diet is vital for youth growth.)',
      },
      {
        term: '身心健康 (shēnxīn jiànkāng)',
        definition: 'Physical and mental health (身 body + 心 mind). Example: 「我们不仅要关心成绩，更要重视身心健康。」',
      },
      {
        term: '作息规律 (zuòxī guīlǜ)',
        definition: 'Regular sleep and daily routine. Example: 「熬夜会破坏作息规律，影响白天的注意力。」(Staying up late disrupts routine and focus.)',
      },
      {
        term: '缓解压力 (huǎnjiě yālì)',
        definition: 'To relieve stress (verb-object collocation). Example: 「每天散步二十分钟能有效缓解学习压力。」',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Not Only... But Also... (不但……而且……)',
        expression: 'Subject + 不但 (bùdàn) + A，而且 (érqiě) + B → 「运动不但能增强体质，而且能缓解压力。」',
        note: 'Remember: if BOTH halves have the same subject, put the subject BEFORE 不但! If subjects differ, put 不但 first.',
      },
      {
        label: 'Polite Advice Ladder in Mandarin',
        expression: 'Basic: 你要早睡 → Better: 我建议你早睡 (Wǒ jiànyì nǐ...) → Band 7: 为了身心健康，我们不妨养成早睡早起的习惯。',
        note: '« 不妨 (bùfáng — might as well / why not) » sounds warm, natural, and idiomatic in student blogs.',
      },
    ],
    comparisonTable: {
      title: 'Upgrading Mandarin Health & Lifestyle Sentences',
      headers: ['English Idea', 'Basic Mandarin (Band 4)', 'Natural IB Mandarin (Band 7)'],
      rows: [
        ['Eat healthy', '我们要吃健康的菜。', '我们应当注重均衡饮食，少吃高糖外卖。 (zhùzhòng jūnhéng yǐnshí)'],
        ['Too much stress', '学生的压力很大。', '沉重的升学压力常常导致青少年睡眠不足。 (shēngxué yālì)'],
        ['Exercise helps', '运动对身体好。', '坚持锻炼不仅能增强免疫力，还能改善情绪。 (zēngqiáng miǎnyìlì)'],
        ['Sleep on time', '不要太晚睡觉。', '养成作息规律的习惯有助于提高学习效率。 (zuòxī guīlǜ)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Putting the subject AFTER 不但 when both clauses share the same subject: 「不但运动很好，而且运动有趣。」',
        correction: 'Place the shared subject BEFORE 不但: 「运动不但有益健康，而且非常有趣。」',
      },
      {
        mistake: 'Translating "reduce stress" literally as 「缩小压力」 instead of the natural collocation.',
        correction: 'Always use 「缓解压力 (huǎnjiě yālì)」 or 「减轻压力 (jiǎnqīng yālì)」.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which Mandarin sentence correctly places the subject in a 不但……而且…… structure?',
        options: [
          '规律运动不但能强身健体，而且能缓解考试压力。',
          '不但规律运动能强身健体，而且能缓解考试压力。',
          '规律运动能不但强身健体，但是能缓解压力。',
        ],
        correctIndex: 0,
        explanation: 'When both clauses share the same subject (规律运动), the subject comes BEFORE 不但.',
      },
      {
        question: 'What does 「缓解压力 (huǎnjiě yālì)」 mean?',
        options: ['To relieve / ease stress', 'To increase homework', 'To skip sleep'],
        correctIndex: 0,
        explanation: '缓解 (huǎnjiě) pairs naturally with 压力 (yālì, stress) to mean relieving stress.',
      },
    ],
  },

  'mnb-1-1': {
    learningObjectives: [
      'Discuss family traditions, filial piety (孝道 xiàodào), and multicultural identity accurately in Mandarin.',
      'Use contrast patterns (虽然……但是…… / 尽管……然而……) to compare traditional and modern values.',
      'Explain cultural concepts clearly with authentic Chinese expressions (和而不同 hé ér bù tóng, 文化认同 wénhuà rèntóng).',
    ],
    keyDefinitions: [
      {
        term: '文化认同 (wénhuà rèntóng)',
        definition: 'Cultural identity / sense of cultural belonging. Example: 「学习母语有助于增强海外青年的文化认同。」',
      },
      {
        term: '孝道 / 孝顺 (xiàodào / xiàoshùn)',
        definition: 'Filial piety / caring deeply for parents and elders — a foundational Chinese family value.',
      },
      {
        term: '代沟 (dàigōu)',
        definition: 'Generation gap. Example: 「坦诚沟通可以逐渐缩小父母与子女之间的代沟。」',
      },
      {
        term: '和而不同 (hé ér bù tóng)',
        definition: 'Harmony in diversity (classic idiom) — getting along peacefully while respecting different viewpoints.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Formal Concession Pattern (尽管……但是/然而……)',
        expression: '尽管 (jǐnguǎn — although) + A，然而 (rán’ér — yet) + B → 「尽管两代人的观念不同，然而彼此的关爱从未改变。」',
        note: 'Upgrading casual 虽然……但是…… to 尽管……然而…… immediately signals formal written Mandarin (书面语).',
      },
      {
        label: 'Two-Sided Evaluation (一方面……另一方面……)',
        expression: '一方面 (yī fāngmiàn — on one hand)..., 另一方面 (lìng yī fāngmiàn — on the other hand)...',
        note: 'Great for comparing heritage preservation with modern personal independence.',
      },
    ],
    comparisonTable: {
      title: 'Spoken vs. Formal Written Mandarin Connectors',
      headers: ['English', 'Spoken (口语 kǒuyǔ)', 'Formal Written (书面语 shūmiànyǔ)'],
      rows: [
        ['Although... but...', '虽然……但是…… (suīrán... dànshì)', '尽管……然而…… (jǐnguǎn... rán’ér)'],
        ['Because... so...', '因为……所以…… (yīnwèi... suǒyǐ)', '由于……因此…… (yóuyú... yīncǐ)'],
        ['And also', '还有 (háiyǒu)', '此外 / 不仅如此 (cǐwài / bùjǐn rúcǐ)'],
        ['In summary', '总之 (zǒngzhī)', '综上所述 (zōngshàng suǒshù)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using English-style 「虽然」 WITHOUT pairing it with 「但是 / 可是 / 然而」 in the second clause.',
        correction: 'Unlike English (where "although... but" is wrong), Mandarin REQUIRES the pair: 「虽然……，但是……。」',
      },
      {
        mistake: 'Forcing unrelated four-character idioms (成语) into sentences where they sound unnatural.',
        correction: 'Use 1–2 accurate, theme-fitting idioms like 「和而不同」 or 「入乡随俗 (rùxiāng suísú — when in Rome)」 naturally.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which pair is the formal written (书面语) upgrade of 「因为……所以……」?',
        options: ['由于……因此…… (yóuyú... yīncǐ)', '如果……就……', '一边……一边……'],
        correctIndex: 0,
        explanation: '由于……因此…… expresses formal cause-and-effect ideal for Paper 1 articles and speeches.',
      },
      {
        question: 'What does 「代沟 (dàigōu)」 mean?',
        options: ['Generation gap', 'Traditional food', 'Bilingual school'],
        correctIndex: 0,
        explanation: '代 (generation) + 沟 (gap/ditch) = generation gap between parents/elders and youth.',
      },
    ],
  },

  'mnb-1-2': {
    learningObjectives: [
      'Control informal 你 (nǐ) vs. respectful 您 (nín) consistently based on audience and text type.',
      'Recognize Mandarin regional vocabulary differences across Mainland China, Taiwan, and Singapore.',
      'Discuss youth expression, dialect heritage, and internet slang clearly in Mandarin.',
    ],
    keyDefinitions: [
      {
        term: '你 (nǐ) vs. 您 (nín)',
        definition: 'Informal "you" (friends, blog readers) vs. respectful formal "you" (principals, elders, officials). Notice 您 has 心 (heart) underneath 你!',
      },
      {
        term: '方言 (fāngyán) vs. 普通话 (Pǔtōnghuà)',
        definition: 'Regional dialect (e.g., Cantonese, Shanghainese, Hokkien) vs. Standard Mandarin.',
      },
      {
        term: '网络流行语 (wǎngluò liúxíngyǔ)',
        definition: 'Internet slang / trending online expressions used by youth.',
      },
      {
        term: '自我表达 (zìwǒ biǎodá)',
        definition: 'Self-expression through clothing, music, art, or language.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Mandarin Register Check',
        expression: 'Peers / Blog → 你 + 亲爱的同学们  |  Elders / Principal → 您 + 尊敬的校长 + 书面语',
        note: 'Memory trick: 您 = 你 (you) on top of 心 (heart) → speaking respectfully from the heart!',
      },
    ],
    comparisonTable: {
      title: 'Regional Mandarin Vocabulary (Mainland · Taiwan · Singapore)',
      headers: ['English', 'Mainland China', 'Taiwan / Singapore'],
      rows: [
        ['Subway / Metro', '地铁 (dìtiě)', '捷运 (jiéyùn, Taiwan) · 地铁 (Singapore)'],
        ['Taxi', '出租车 (chūzūchē)', '计程车 (Taiwan) · 德士 (déshì, Singapore)'],
        ['Software', '软件 (ruǎnjiàn)', '软体 (ruǎntǐ, Taiwan)'],
        ['Potato', '土豆 (tǔdòu)', '马铃薯 (mǎlíngshǔ, Taiwan & Singapore)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing 「您们」 for plural respectful "you" — standard Mandarin avoids 「您们」.',
        correction: 'Use 「各位 (gèwèi — everyone/ladies & gentlemen)」 or 「你们大家」 instead of 「您们」.',
      },
      {
        mistake: 'Overusing spoken fillers like 「然后 (ránhòu)」 and 「就是说」 inside a formal essay.',
        correction: 'Replace repetitive 「然后」 with 「接着 (jiēzhe)」「此外 (cǐwài)」「因此 (yīncǐ)」.',
      },
    ],
    extraQuestions: [
      {
        question: 'How do you politely address a room of teachers or parents at the start of a Mandarin speech?',
        options: ['尊敬的各位老师、家长：', '您们好呀：', '喂，大家听我说：'],
        correctIndex: 0,
        explanation: '「尊敬的各位…… (Zūnjìng de gèwèi...)」 is the authentic respectful Mandarin speech greeting.',
      },
      {
        question: 'In Taiwan, what is the everyday Mandarin word for "subway / metro"?',
        options: ['捷运 (jiéyùn)', '飞机 (fēijī)', '高铁 (gāotiě)'],
        correctIndex: 0,
        explanation: 'Mainland China uses 地铁 (dìtiě), while Taiwan uses 捷运 (jiéyùn).',
      },
    ],
  },

  // ── THEME 2: 体验 (EXPERIENCES) ──
  'mnb-2-0': {
    learningObjectives: [
      'Master Mandarin aspect particles 了 (completed/changed), 过 (past life experience), and 着 (ongoing background state) with total clarity.',
      'Discuss hobbies, travel, and eco-tourism using vivid Mandarin vocabulary (生态旅游, 开阔眼界, 过度旅游).',
      'Write engaging travel blogs and reviews balancing enjoyment with environmental responsibility.',
    ],
    keyDefinitions: [
      {
        term: '生态旅游 (shēngtài lǚyóu)',
        definition: 'Eco-tourism — sustainable travel that protects nature and supports local communities.',
      },
      {
        term: '开阔眼界 (kāikuò yǎnjiè)',
        definition: 'To broaden one’s horizons (classic 4-character travel phrase!). Example: 「旅行不仅能放松心情，还能开阔眼界。」',
      },
      {
        term: '了 (le) · 过 (guo) · 着 (zhe)',
        definition: 'The three core Mandarin aspect particles: 了 = completed action or new state; 过 = "have ever experienced"; 着 = ongoing background state.',
      },
      {
        term: '流连忘返 (liúlián wàngfǎn)',
        definition: 'So enchanting you hate to leave (idiom for a wonderful destination).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: '了 / 过 / 着 Made Super Simple',
        expression: 'Verb + 了 (did it!)  ·  Verb + 过 (have ever done it!)  ·  Verb + 着 (ongoing state, e.g. 笑着说 smiling while speaking)',
        note: 'Mandarin has NO verb conjugations! Instead, place 了, 过, or 着 right after the verb to show completion, experience, or ongoing state.',
      },
      {
        label: 'Negating Past Actions Correctly (没 méi vs. 不 bù)',
        expression: 'Past didn’t happen → 没 + Verb (NO 了!) : 「我没去过云南。」 / 「昨天我没买纪念品。」',
        note: 'Never write 「没去了」! When 没 negates a past event, drop 了 (keep 过 for 没去过).',
      },
    ],
    comparisonTable: {
      title: 'Comparing 了, 过, and 着 With One Easy Verb (看 kàn — look/visit)',
      headers: ['Particle', 'Meaning', 'Mandarin Example + Pinyin'],
      rows: [
        ['了 (le)', 'Completed action', '我看了这座古镇。(Wǒ kàn le zhè zuò gǔzhèn — I visited this old town.)'],
        ['过 (guo)', 'Have ever experienced', '我去过丽江两次。(Wǒ qù guo Lìjiāng liǎng cì — I have been to Lijiang twice.)'],
        ['着 (zhe)', 'Ongoing background state', '导游笑着介绍当地文化。(Dǎoyóu xiào zhe jièshào... — The guide introduced local culture while smiling.)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing 「昨天我没去了海边」 (combining 没 with 了).',
        correction: 'Drop 了 whenever using 没 for past negation: 「昨天我没去海边。」',
      },
      {
        mistake: 'Putting time words at the end of a Mandarin sentence like English (« 我去了北京去年 »).',
        correction: 'Mandarin time order is Subject + Time + Place + Verb: 「我去年去了北京。」',
      },
    ],
    extraQuestions: [
      {
        question: 'Which sentence correctly says "I have never been to Taiwan before"?',
        options: [
          '我以前没去过台湾。(Wǒ yǐqián méi qù guo Táiwān.)',
          '我以前不去了台湾。',
          '我以前没去了台湾。',
        ],
        correctIndex: 0,
        explanation: 'Past life experience uses 过 (guo), and its negation is 没 + Verb + 过.',
      },
      {
        question: 'What does 「开阔眼界 (kāikuò yǎnjiè)」 mean?',
        options: ['To broaden one’s horizons', 'To buy plane tickets', 'To pack a suitcase'],
        correctIndex: 0,
        explanation: '开阔 (broaden) + 眼界 (field of vision/horizons) is a Band 7 phrase for travel and learning.',
      },
    ],
  },

  'mnb-2-1': {
    learningObjectives: [
      'Narrate life milestones and traditional Chinese festivals (春节, 中秋节, 端午节) clearly with smooth time frames.',
      'Use 自从……以来 (ever since...) and ……的时候 (when...) to organize personal recounts effortlessly.',
      'Reflect on how modern youth balance tradition with change.',
    ],
    keyDefinitions: [
      {
        term: '团圆 / 年夜饭 (tuányuán / niányèfàn)',
        definition: 'Family reunion / Lunar New Year’s Eve reunion dinner — the emotional heart of 春节 (Chūnjié).',
      },
      {
        term: '传统习俗 (chuántǒng xísú)',
        definition: 'Traditional customs (such as giving 红包 hóngbāo red envelopes or eating 月饼 yuèbǐng mooncakes).',
      },
      {
        term: '自从……以来 (zìcóng... yǐlái)',
        definition: 'Ever since... Example: 「自从参加那次比赛以来，我变得更自信了。」',
      },
      {
        term: '令人难忘 (lìng rén nánwàng)',
        definition: 'Unforgettable. Example: 「那次中秋赏月是一段令人难忘的经历。」',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Time-Frame Narrative Anchors',
        expression: '小时候 (when little) → 有一天 (one day) → 自从那以后 (ever since then) → 回想起来 (looking back)',
        note: 'Time frames go right at the start of the clause in Mandarin, making your story crystal clear.',
      },
    ],
    comparisonTable: {
      title: 'Key Chinese Festivals & Cultural Vocabulary',
      headers: ['Festival', 'Signature Custom', 'Core Cultural Meaning'],
      rows: [
        ['春节 (Chūnjié · Lunar New Year)', '吃年夜饭、贴春联、发红包', 'Family reunion (团圆) and fresh beginnings'],
        ['中秋节 (Zhōngqiūjié · Mid-Autumn)', '赏月 (moon-gazing)、吃月饼', 'Gratitude, harvest, and longing for family'],
        ['端午节 (Duānwǔjié · Dragon Boat)', '赛龙舟、吃粽子 (zòngzi)', 'Honoring poet Qu Yuan (屈原) and teamwork'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Putting 「的时候」 before the clause like English "when": 「的时候我十岁，我搬家了。」',
        correction: 'In Mandarin, 「的时候」 ALWAYS comes at the END of the time clause: 「我十岁的时候，我们搬家了。」',
      },
      {
        mistake: 'Forgetting to explain the cultural meaning behind a festival in the Individual Oral.',
        correction: 'Pair the custom (吃年夜饭) with its deeper value (象征家庭团圆和尊老爱幼).',
      },
    ],
    extraQuestions: [
      {
        question: 'Which sentence places 「的时候 (when)」 in the correct Mandarin word order?',
        options: [
          '我小时候过春节的时候，全家一起包饺子。',
          '的时候我过春节，全家一起包饺子。',
          '全家一起包饺子的时候春节。',
        ],
        correctIndex: 0,
        explanation: '「……的时候」 always wraps at the END of the time clause in Mandarin.',
      },
      {
        question: 'What does 「团圆 (tuányuán)」 symbolize during 春节 and 中秋节?',
        options: ['Family reunion and togetherness', 'Studying for exams', 'Buying new gadgets'],
        correctIndex: 0,
        explanation: '团圆 means family togetherness/reunion, symbolized by the round moon and round dining table.',
      },
    ],
  },

  'mnb-2-2': {
    learningObjectives: [
      'Discuss overseas Chinese communities (华侨华人社区), cultural adaptation, and nostalgia in Mandarin.',
      'Use 把 (bǎ) and 被 (bèi) sentences accurately to express change, impact, and adaptation.',
      'Handle Paper 2 reading comprehension by spotting synonyms and transition markers.',
    ],
    keyDefinitions: [
      {
        term: '融入当地社会 (róngrù dāngdì shèhuì)',
        definition: 'To integrate into local society. Example: 「学会当地语言帮助新移民更快融入当地社会。」',
      },
      {
        term: '思乡之情 (sīxiāng zhī qíng)',
        definition: 'Homesickness / nostalgia for one’s homeland.',
      },
      {
        term: '入乡随俗 (rùxiāng suísú)',
        definition: 'When in Rome, do as the Romans do — adapting respectfully to local customs.',
      },
      {
        term: '文化冲击 (wénhuà chōngjī)',
        definition: 'Culture shock experienced when moving to a new country.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'The 把 (bǎ) Sentence Made Simple',
        expression: 'Subject + 把 + Object + Verb + Result → 「华人社区把传统文化带到了世界各地。」(Chinese communities brought traditional culture all over the world.)',
        note: 'Use 把 when someone actively moves, changes, or handles a specific object — ALWAYS include a result/destination after the verb!',
      },
      {
        label: 'Passive 被 (bèi) Pattern',
        expression: 'Object + 被 + (Doer) + Verb + Result → 「他的偏见被这次交流彻底改变了。」(His prejudice was completely changed by this exchange.)',
        note: 'Just like 把, a 被 verb almost always needs a result or 了 at the end.',
      },
    ],
    comparisonTable: {
      title: 'Active 把 vs. Passive 被 Side by Side',
      headers: ['Pattern', 'Focus', 'Example + Meaning'],
      rows: [
        ['把 (bǎ)', 'What the doer did to the object', '她把家乡的菜谱分享给了邻居。(She shared her hometown recipe with neighbors.)'],
        ['被 (bèi)', 'What happened to the receiver', '很多海外孩子被送去中文学校学习。(Many overseas kids are sent to Chinese school.)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using a bare verb at the end of a 把 sentence: 「我把中文学习。」',
        correction: 'Always attach a result/complement to the verb after 把: 「我把中文学好了。」(I learned Chinese well.)',
      },
      {
        mistake: 'Using 把 with feeling verbs like 喜欢 or 知道 (« 我把中国喜欢 »).',
        correction: '把 only works with action verbs that physically or figuratively change/move the object.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which Mandarin 把 (bǎ) sentence is grammatically complete?',
        options: [
          '海外华侨把舞狮文化传承了下来。(Hǎiwài huáqiáo bǎ wǔshī wénhuà chuánchéng le xiàlái.)',
          '海外华侨把舞狮文化传承。',
          '海外华侨把舞狮文化很喜欢。',
        ],
        correctIndex: 0,
        explanation: 'A 把 sentence must end with a result/directional complement (传承了下来 — passed down).',
      },
      {
        question: 'What does 「入乡随俗 (rùxiāng suísú)」 mean?',
        options: ['Adapt to local customs when visiting a new place', 'Refuse to try local food', 'Return home immediately'],
        correctIndex: 0,
        explanation: '入 (enter) + 乡 (village/place) + 随 (follow) + 俗 (customs) = When in Rome, do as the Romans do.',
      },
    ],
  },

  // ── THEME 3: 人类发明创造 (HUMAN INGENUITY) ──
  'mnb-3-0': {
    learningObjectives: [
      'Review Chinese-language cinema, art, calligraphy, and architecture using vivid critical vocabulary (导演, 摄影, 扣人心弦).',
      'Balance praise and constructive critique using 固然……但是…… (admittedly... however...).',
      'Avoid pure plot retelling in a Mandarin film review (影评 yǐngpíng).',
    ],
    keyDefinitions: [
      {
        term: '导演 / 剧本 (dǎoyǎn / jùběn)',
        definition: 'Film director / screenplay. Example: 「这位导演擅长用细腻的镜头讲述普通人的故事。」',
      },
      {
        term: '扣人心弦 / 发人深省 (kòurénxīnxián / fārénshēnxǐng)',
        definition: 'Gripping / thought-provoking — top-band review idioms.',
      },
      {
        term: '传统与现代的结合 (chuántǒng yǔ xiàndài de jiéhé)',
        definition: 'Blending tradition with modernity (ideal for architecture, art, and cinema).',
      },
      {
        term: '影评 (yǐngpíng)',
        definition: 'Film review (includes catchy title, brief premise, artistic critique, and recommendation).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Balanced Critique Formula (固然……但是……)',
        expression: '这部电影的节奏固然偏慢，但是人物情感十分真挚。(Admittedly the pacing is slow, yet the characters’ emotions are deeply sincere.)',
        note: '固然 (gùrán) concedes one minor flaw before highlighting your stronger main judgment.',
      },
    ],
    comparisonTable: {
      title: 'Upgrading Mandarin Film & Art Review Vocabulary',
      headers: ['Basic', 'Band 7 Mandarin', 'Pinyin & Meaning'],
      rows: [
        ['很好看', '引人入胜 / 扣人心弦', 'yǐnrénrùshèng (captivating)'],
        ['让人思考', '发人深省', 'fārénshēnxǐng (thought-provoking)'],
        ['演员演得好', '演员的演技自然细腻', 'yǎnjì zìrán xìnì (nuanced acting)'],
        ['我推荐看', '这部作品值得一看', 'zhídé yī kàn (well worth watching)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using 「看电影的报告」 instead of the authentic genre term 「影评」.',
        correction: 'Use 「影评 (yǐngpíng)」 for film reviews and 「书评 (shūpíng)」 for book reviews.',
      },
      {
        mistake: 'Spending 80% of the review recounting the plot instead of evaluating themes and craft.',
        correction: 'Limit plot summary to 2–3 sentences (« 影片讲述了…… ») and focus on 主题 (themes), 演技 (acting), and 镜头 (cinematography).',
      },
    ],
    extraQuestions: [
      {
        question: 'Which four-character idiom means "thought-provoking" for a film or book review?',
        options: ['发人深省 (fārénshēnxǐng)', '马马虎虎 (mǎmǎhūhū)', '人山人海 (rénshānrénhǎi)'],
        correctIndex: 0,
        explanation: '发人深省 means deeply inspiring reflection — perfect for evaluating serious films or literature.',
      },
      {
        question: 'What does 「这部纪录片值得一看」 mean?',
        options: ['This documentary is well worth watching.', 'This documentary is too long.', 'I forgot the title of this documentary.'],
        correctIndex: 0,
        explanation: '值得 (zhídé — worth) + 一看 (a watch) is the natural Mandarin recommendation phrase.',
      },
    ],
  },

  'mnb-3-1': {
    learningObjectives: [
      'Evaluate social media, short videos, and misinformation in Mandarin (社交媒体, 虚假信息, 信息素养).',
      'Deliver persuasive Mandarin speeches with live audience address (各位老师、同学们) and rhetorical questions (难道……吗？).',
      'Use 不仅如此 (moreover) and 相反 (on the contrary) to sharpen argumentation.',
    ],
    keyDefinitions: [
      {
        term: '信息素养 (xìnxī sùyǎng)',
        definition: 'Media / information literacy — checking credibility before believing or sharing online posts.',
      },
      {
        term: '虚假信息 (xūjiǎ xìnxī)',
        definition: 'False information / fake news.',
      },
      {
        term: '沉迷于手机 (chénmí yú shǒujī)',
        definition: 'To be addicted to / overly absorbed in one’s phone.',
      },
      {
        term: '双刃剑 (shuāngrènjiàn)',
        definition: 'A double-edged sword. Example: 「社交媒体是一把双刃剑，既带来便利，也暗藏风险。」',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Rhetorical Question Power Pattern (难道……吗？)',
        expression: '难道 (nándào) + statement + 吗？ → 「难道我们不应该教会青少年分辨真假信息吗？」(Shouldn’t we teach teens to tell truth from falsehood?)',
        note: 'One well-placed 「难道……吗？」 electrifies a Mandarin Paper 1 speech or editorial!',
      },
      {
        label: 'Both A and B (既……又……)',
        expression: '短视频既能传播知识，又容易让人沉迷。(Short videos both spread knowledge and easily cause addiction.)',
        note: 'Clean, compact, and ideal for balanced evaluation.',
      },
    ],
    comparisonTable: {
      title: 'Mandarin Speech Conventions & Persuasive Phrases',
      headers: ['Speech Part', 'Authentic Mandarin', 'Pinyin & Meaning'],
      rows: [
        ['Greeting', '尊敬的各位家长、老师，大家好！', 'Dear parents and teachers, hello everyone!'],
        ['Hook', '今天我想和大家探讨一个息息相关的话题……', 'Today I want to explore a closely related topic...'],
        ['Rhetorical question', '试想一下，如果我们盲目转发……', 'Just imagine, if we blindly repost...'],
        ['Closing', '谢谢大家的聆听！', 'Thank you all for listening!'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Forgetting to end a Mandarin speech with 「谢谢大家！」 or 「谢谢各位的聆听！」.',
        correction: 'Always open with live audience address and close with a spoken thank-you line.',
      },
      {
        mistake: 'Writing 「社交媒体很双刃剑」 (treating a noun as an adjective).',
        correction: 'Use the measure word 把 (bǎ): 「社交媒体是一把双刃剑。」',
      },
    ],
    extraQuestions: [
      {
        question: 'Which sentence uses the idiom 「双刃剑 (double-edged sword)」 accurately?',
        options: [
          '短视频平台是一把双刃剑，既方便学习，也容易分散注意力。',
          '短视频平台非常双刃剑。',
          '短视频平台有双刃剑。',
        ],
        correctIndex: 0,
        explanation: '双刃剑 is a noun taking the measure word 把 (bǎ): 「是一把双刃剑」.',
      },
      {
        question: 'What effect does 「难道……吗？」 create in a Mandarin speech?',
        options: [
          'It creates a persuasive rhetorical question ("Could it be that... / Shouldn’t we...?")',
          'It marks a past tense verb',
          'It indicates a formal letter date',
        ],
        correctIndex: 0,
        explanation: '难道……吗？ emphasizes an obvious moral or logical point in speeches and editorials.',
      },
    ],
  },

  'mnb-3-2': {
    learningObjectives: [
      'Debate AI, automation, and data privacy in Mandarin (人工智能, 隐私保护, 科技伦理).',
      'Use conditional necessity patterns (只有……才…… "only if... will...") and hypotheticals (如果……就……) accurately.',
      'Format a formal Mandarin proposal (倡议书 chàngyìshū) with clear recommendations.',
    ],
    keyDefinitions: [
      {
        term: '人工智能 (réngōng zhìnéng / AI)',
        definition: 'Artificial intelligence. Example: 「人工智能正在深刻改变教育和医疗行业。」',
      },
      {
        term: '个人隐私 (gèrén yǐnsī)',
        definition: 'Personal privacy. Example: 「科技公司在收集数据时必须保护用户隐私。」',
      },
      {
        term: '利大于弊 / 弊大于利 (lì dàyú bì)',
        definition: 'Benefits outweigh drawbacks / drawbacks outweigh benefits — essential debate phrase!',
      },
      {
        term: '只有……才…… (zhǐyǒu... cái...)',
        definition: 'Only if X, will Y happen — expresses a necessary condition.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Necessary Condition (只有……才……)',
        expression: '只有 (zhǐyǒu) + condition，才 (cái) + result → 「只有制定明确的伦理规范，人工智能才能真正造福人类。」',
        note: 'Compare with 只要……就…… (as long as X, then Y — sufficient condition). 只有……才…… is much stronger for policy proposals!',
      },
    ],
    comparisonTable: {
      title: 'Conditional Pairs in Mandarin (Band 7 Precision)',
      headers: ['Pattern', 'Pinyin & Meaning', 'Tech Ethics Example'],
      rows: [
        ['只有……才……', 'zhǐyǒu... cái (ONLY if... will...)', '只有加强监管，才能防止数据泄露。'],
        ['只要……就……', 'zhǐyào... jiù (as long as... then...)', '只要合理使用，AI就能成为好帮手。'],
        ['如果……那么……', 'rúguǒ... nàme (if... then...)', '如果过度依赖AI，学生的独立思考能力就会下降。'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Mixing up the pair: 「只有加强监管，就安全了」 (pairing 只有 with 就 instead of 才).',
        correction: 'Lock the pairs together: 「只有……才……」 and 「只要……就……」.',
      },
      {
        mistake: 'Writing 「AI帮助我们写作业所以很好」 without mentioning academic ethics or limits.',
        correction: 'Use balanced framing: 「AI固然能提高效率，但绝不能替代人的独立思考。」',
      },
    ],
    extraQuestions: [
      {
        question: 'Complete the paired Mandarin structure: « 只有保护好个人隐私，公众 ___ 会放心使用新技术。 »',
        options: ['才 (cái)', '就 (jiù)', '但是 (dànshì)'],
        correctIndex: 0,
        explanation: '只有 (only if) ALWAYS pairs with 才 (cái).',
      },
      {
        question: 'What does 「利大于弊 (lì dàyú bì)」 mean?',
        options: ['The benefits outweigh the drawbacks', 'The technology is completely useless', 'The price is too high'],
        correctIndex: 0,
        explanation: '利 (benefit) + 大于 (greater than) + 弊 (harm/drawback).',
      },
    ],
  },

  // ── THEME 4: 社会组织 (SOCIAL ORGANIZATION) ──
  'mnb-4-0': {
    learningObjectives: [
      'Discuss community mutual aid, volunteering, and family structures in Mandarin (青年志愿者, 社区互助, 关爱老人).',
      'Write an inviting Mandarin leaflet or initiative (宣传册 / 倡议书) with clear headings and motivational calls to action.',
      'Use 让 (ràng — allow/make) and 为……做出贡献 (contribute to...) cleanly.',
    ],
    keyDefinitions: [
      {
        term: '志愿者 / 志愿服务 (zhìyuànzhě / zhìyuàn fúwù)',
        definition: 'Volunteer / volunteer service. Example: 「参加社区志愿服务让我体会到助人为乐的意义。」',
      },
      {
        term: '助人为乐 (zhùrénwéilè)',
        definition: 'Finding joy in helping others (beloved four-character civic idiom).',
      },
      {
        term: '老龄化社会 (lǎolínghuà shèhuì)',
        definition: 'Aging society — key social-organization issue across China, Taiwan, and Singapore.',
      },
      {
        term: '凝聚力 (níngjùlì)',
        definition: 'Community cohesion / unity.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Mandarin Brochure / Flyer Structure (宣传册)',
        expression: '醒目标题 (Catchy Title) + 小标题 (活动简介 / 为什么参加？ / 时间与地点) + 呼吁句 (快来加入我们吧！)',
        note: 'Break long text into scannable mini-sections so examiners immediately recognize the leaflet format.',
      },
    ],
    comparisonTable: {
      title: 'Civic Volunteering Vocabulary in Mandarin',
      headers: ['English', 'Mandarin + Pinyin', 'Usage Example'],
      rows: [
        ['Contribute to society', '为社会做出贡献 (wèi shèhuì zuòchū gòngxiàn)', '青年应该为社区做出贡献。'],
        ['Care for the elderly', '关爱空巢老人 (guān’ài kōngcháo lǎorén)', '周末我们去社区关爱老人。'],
        ['Join us!', '欢迎踊跃报名！(huānyíng yǒngyuè bàomíng)', '欢迎同学们踊跃报名参加！'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Translating "help society" as 「帮助社会」 repeatedly without varied verbs.',
        correction: 'Upgrade to 「回馈社会 (huíkuì shèhuì — give back to society)」 or 「为社区贡献力量」.',
      },
      {
        mistake: 'Forgetting practical details (时间、地点、联系方式) in a Paper 1 leaflet or notice.',
        correction: 'Include a crisp bottom block listing Time, Venue, and Sign-up Contact.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which phrase naturally means "give back to society / contribute to the community"?',
        options: ['回馈社会 / 为社区做出贡献', '卖给社会', '给社会看'],
        correctIndex: 0,
        explanation: '回馈社会 (huíkuì shèhuì) and 为……做出贡献 are polished, idiomatic Mandarin civic phrases.',
      },
      {
        question: 'What does 「助人为乐 (zhùrénwéilè)」 mean?',
        options: ['Finding joy in helping others', 'Working alone quietly', 'Competing for prizes'],
        correctIndex: 0,
        explanation: '助人 (help others) + 为乐 (as one’s joy).',
      },
    ],
  },

  'mnb-4-1': {
    learningObjectives: [
      'Format a formal Chinese letter or email (正式信函) cleanly — greeting, body, 此致 敬礼, right-aligned signature and date.',
      'Discuss school stress, university entry (高考 / 升学), and work-life balance in Mandarin.',
      'Use respectful formal phrasing (特此致信, 恳请您考虑, 期待您的回复).',
    ],
    keyDefinitions: [
      {
        term: '全面发展 (quánmiàn fāzhǎn)',
        definition: 'Holistic / all-round development (academics, arts, sports, mental health).',
      },
      {
        term: '实习机会 (shíxí jīhuì)',
        definition: 'Internship opportunity. Example: 「我写信是想申请贵机构的暑期实习机会。」',
      },
      {
        term: '此致 敬礼 (cǐzhì jìnglǐ)',
        definition: 'Traditional formal Chinese letter sign-off ("With highest regards"). 此致 is indented; 敬礼 starts flush left on the next line.',
      },
      {
        term: '远程办公 (yuǎnchéng bàngōng)',
        definition: 'Remote work / telecommuting.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Authentic Formal Chinese Letter Layout',
        expression: '尊敬的李校长： → 您好！特此致信向您…… → 期待您的宝贵回复。 → 此致 / 敬礼 → 署名 (Student Name) + 日期 (2026年5月12日)',
        note: 'In Chinese dates, ALWAYS put Year → Month → Day (2026年5月12日) — never Day/Month/Year!',
      },
    ],
    comparisonTable: {
      title: 'Informal vs. Formal Mandarin Correspondence',
      headers: ['Part', 'Informal (to friend)', 'Formal (to principal/employer)'],
      rows: [
        ['Greeting', '亲爱的小明：', '尊敬的王校长： / 尊敬的负责人：'],
        ['Opening', '你好！最近怎么样？', '您好！特此致信，旨在向您申请……'],
        ['Closing', '祝一切顺利！', '此致 敬礼 / 顺颂商祺'],
        ['Date format', '5月12日', '2026年5月12日 (Year-Month-Day)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing the date in English order (« 12/05/2026 ») or forgetting the closing 「此致 敬礼」.',
        correction: 'Always format Chinese dates largest-to-smallest: 「2026年5月12日」.',
      },
      {
        mistake: 'Mixing 你 and 您 in the same formal letter.',
        correction: 'Audit every pronoun so 您 stays 100% consistent from opening to closing.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which date format is standard in a formal Mandarin letter?',
        options: ['2026年5月12日', '12日5月2026年', '5月2026年12日'],
        correctIndex: 0,
        explanation: 'Chinese dates always go from largest unit to smallest: Year (年) → Month (月) → Day (日).',
      },
      {
        question: 'What does 「全面发展 (quánmiàn fāzhǎn)」 mean in education discussions?',
        options: ['Holistic / all-round student development', 'Taking only math exams', 'Studying without breaks'],
        correctIndex: 0,
        explanation: '全面 (all-round) + 发展 (development) describes balanced academic, physical, and personal growth.',
      },
    ],
  },

  'mnb-4-2': {
    learningObjectives: [
      'Discuss civic responsibility, youth participation, and fair rules in Mandarin (社会责任, 公民意识, 建言献策).',
      'Structure a formal Mandarin open letter or editorial with crisp topic sentences and counterarguments.',
      'Use 不可否认 (undeniably) + 然而 (however) to refute counterarguments respectfully.',
    ],
    keyDefinitions: [
      {
        term: '公民意识 (gōngmín yìshí)',
        definition: 'Civic awareness / sense of public responsibility.',
      },
      {
        term: '呼吁 (hūyù)',
        definition: 'To appeal / call upon publicly. Example: 「我们呼吁市政府在学校附近增设安全自行车道。」',
      },
      {
        term: '不可否认……然而…… (bùkě fǒurèn... rán’ér)',
        definition: 'Undeniably X... however Y — polished counterargument frame.',
      },
      {
        term: '倡议书 (chàngyìshū)',
        definition: 'Public proposal / open initiative calling a community to take action together.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Counterargument + Rebuttal in Formal Mandarin',
        expression: '不可否认，[objection]；然而，从长远来看，[stronger long-term benefit]。',
        note: '« 从长远来看 (cóng chángyuǎn lái kàn — in the long run) » lifts every civic or policy argument!',
      },
    ],
    comparisonTable: {
      title: 'Public Policy & Civic Verbs in Mandarin',
      headers: ['Verb + Pinyin', 'Meaning', 'Model Phrase'],
      rows: [
        ['呼吁 (hūyù)', 'call upon / urge', '呼吁大家遵守交通规则'],
        ['完善 (wánshàn)', 'improve / refine (laws/systems)', '完善校园安全制度'],
        ['普及 (pǔjí)', 'popularize / spread awareness', '普及法律与环保教育'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using 「改好法律」 instead of the natural verb-object collocation for improving policies.',
        correction: 'Use 「完善制度 / 法律 (wánshàn zhìdù / fǎlǜ)」.',
      },
      {
        mistake: 'Writing a 倡议书 (public initiative) without a clear title and closing signature/date.',
        correction: 'Center the title (e.g., 「关于校园低碳出行的倡议书」), state the aim, list 2–3 numbered proposals, and sign off cleanly.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which phrase means "in the long run" for evaluating public policies in Mandarin?',
        options: ['从长远来看 (cóng chángyuǎn lái kàn)', '在昨天来看', '马上来看'],
        correctIndex: 0,
        explanation: '从长远来看 is an essential Band 7 evaluative transition in Mandarin essays and speeches.',
      },
      {
        question: 'Which verb pairs naturally with 「制度 (system / policy)」 to mean "improve and strengthen"?',
        options: ['完善 (wánshàn)', '买 (mǎi)', '吃 (chī)'],
        correctIndex: 0,
        explanation: '完善制度 (wánshàn zhìdù) is the exact formal collocation.',
      },
    ],
  },

  // ── THEME 5: 共享地球 (SHARING THE PLANET) ──
  'mnb-5-0': {
    learningObjectives: [
      'Discuss climate protection, low-carbon transit, and green cities in Mandarin (环境保护, 低碳出行, 垃圾分类, 可再生能源).',
      'Cite authentic Chinese-speaking green initiatives (高铁 high-speed rail, 垃圾分类 recycling, Singapore Garden City).',
      'Balance personal eco-habits with government policy clearly using 不仅需要……更需要…….',
    ],
    keyDefinitions: [
      {
        term: '低碳出行 (dītàn chūxíng)',
        definition: 'Low-carbon travel (walking, biking, metro, electric buses, high-speed rail 高铁).',
      },
      {
        term: '垃圾分类 (lājī fēnlèi)',
        definition: 'Waste sorting / recycling classification (widely practiced across Shanghai, Taipei, and Singapore).',
      },
      {
        term: '可持续发展 (kěchíxù fāzhǎn)',
        definition: 'Sustainable development.',
      },
      {
        term: '迫在眉睫 (pòzàiméijié)',
        definition: 'Extremely urgent / right before our eyes (high-band idiom for climate urgency).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Individual vs. Government Balance Frame',
        expression: '应对气候变化不仅需要每个人的环保行动，更需要政府出台有力政策。(Tackling climate change requires not only everyone’s eco-actions, but even more so strong government policy.)',
        note: '« 不仅需要……更需要…… (bùjǐn xūyào... gèng xūyào...) » builds instant Band 7 evaluation.',
      },
    ],
    comparisonTable: {
      title: 'Essential Mandarin Environmental Vocabulary',
      headers: ['English', 'Mandarin + Pinyin', 'Example Collocation'],
      rows: [
        ['Renewable energy', '可再生能源 (kězàishēng néngyuán)', '推广太阳能等可再生能源'],
        ['Carbon emissions', '碳排放 (tàn páifàng)', '大幅减少碳排放'],
        ['Single-use plastic', '一次性塑料 (yīcìxìng sùliào)', '拒绝使用一次性塑料袋'],
        ['Protect biodiversity', '保护生物多样性', '共同保护生物多样性'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Repeating 「保护环境很重要」 three times without concrete solutions.',
        correction: 'Specify actions: 「实行垃圾分类」「选择低碳出行」「推广新能源汽车」.',
      },
      {
        mistake: 'Confusing 「减少 (jiǎnshǎo — reduce)」 with 「增加 (zēngjiā — increase)」.',
        correction: 'Double-check direction: 减少碳排放 (reduce emissions), 增加绿化面积 (increase green spaces).',
      },
    ],
    extraQuestions: [
      {
        question: 'What does 「低碳出行 (dītàn chūxíng)」 refer to?',
        options: ['Low-carbon commuting (biking, metro, electric buses)', 'Driving a sports car', 'Flying short distances'],
        correctIndex: 0,
        explanation: '低 (low) + 碳 (carbon) + 出行 (travel/commuting).',
      },
      {
        question: 'Which idiom means "extremely urgent" for an environmental editorial?',
        options: ['迫在眉睫 (pòzàiméijié)', '一举两得 (yījǔliǎngdé)', '画蛇添足 (huàshétiānzú)'],
        correctIndex: 0,
        explanation: '迫在眉睫 literally means "pressing right before one’s eyebrows" — urgent and immediate.',
      },
    ],
  },

  'mnb-5-1': {
    learningObjectives: [
      'Discuss ethical consumption, fast fashion, and equal rights in Mandarin (理性消费, 快时尚, 公平贸易, 平等权利).',
      'Use 与其……不如…… ("rather than X, it is better to Y") to give crisp, memorable recommendations.',
      'Stay comfortably within IB Mandarin Paper 1 character counts (SL 300–480; HL 540–720 characters).',
    ],
    keyDefinitions: [
      {
        term: '理性消费 (lǐxìng xiāofèi)',
        definition: 'Rational / mindful consumption (avoiding impulse buying and waste).',
      },
      {
        term: '快时尚 (kuài shíshàng)',
        definition: 'Fast fashion — cheap trend clothing with heavy environmental and labor costs.',
      },
      {
        term: '二手市场 / 循环利用 (èrshǒu shìchǎng / xúnhuán lìyòng)',
        definition: 'Secondhand market / circular reuse and recycling.',
      },
      {
        term: '与其……不如…… (yǔqí... bùrú...)',
        definition: 'Rather than X, it’s better to Y. Example: 「与其盲目追逐快时尚，不如选择耐穿环保的衣物。」',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Persuasive Preference Pattern (与其……不如……)',
        expression: '与其 (yǔqí — rather than) + A，不如 (bùrú — better to) + B',
        note: 'One clean 与其……不如…… sentence instantly stands out for Criterion A sophistication!',
      },
    ],
    comparisonTable: {
      title: 'Ethical Consumption Phrases in Mandarin',
      headers: ['English', 'Mandarin + Pinyin'],
      rows: [
        ['Impulse buying', '冲动消费 (chōngdòng xiāofèi)'],
        ['Equal rights', '平等权利 (píngděng quánlì)'],
        ['Corporate responsibility', '企业社会责任 (qǐyè shèhuì zérèn)'],
        ['Avoid waste', '杜绝浪费 (dùjué làngfèi)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Forgetting to count punctuation & characters carefully on Mandarin Paper 1.',
        correction: 'Aim cleanly for ~380–440 characters at SL (window 300–480) and ~600–680 characters at HL (window 540–720).',
      },
      {
        mistake: 'Reversing 与其 and 不如 (putting the BETTER option after 与其).',
        correction: 'Put the LESS desirable choice after 与其, and your RECOMMENDED choice after 不如.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which sentence uses 「与其……不如……」 correctly?',
        options: [
          '与其频繁购买廉价快时尚，不如支持环保耐穿的品牌。',
          '与其支持环保品牌，不如浪费钱。',
          '与其环保很好，所以买衣服。',
        ],
        correctIndex: 0,
        explanation: '与其 introduces the option to avoid; 不如 introduces the better recommended choice.',
      },
      {
        question: 'What is the official IB Mandarin B Paper 1 character-count window?',
        options: ['SL: 300–480 characters · HL: 540–720 characters', 'SL: 100–150 characters · HL: 200–250 characters', 'SL: 1,000–1,200 characters'],
        correctIndex: 0,
        explanation: 'Staying inside 300–480 (SL) or 540–720 (HL) lets you develop ideas fully without losing focus.',
      },
    ],
  },

  'mnb-5-2': {
    learningObjectives: [
      'Evaluate globalization, cultural preservation, and international cooperation in Mandarin (全球化, 文化传承, 国际合作).',
      'Use 综上所述 (zōngshàng suǒshù — in summary of the above) to close formal essays decisively.',
      'Weigh global cultural exchange against cultural homogenization with balanced nuance.',
    ],
    keyDefinitions: [
      {
        term: '全球化 (quánqiúhuà)',
        definition: 'Globalization. Example: 「全球化拉近了各国人民的距离，也带来文化同质化的挑战。」',
      },
      {
        term: '文化传承 (wénhuà chuánchéng)',
        definition: 'Passing down and preserving cultural heritage across generations.',
      },
      {
        term: '求同存异 (qiútóng cúnyì)',
        definition: 'Seeking common ground while respecting differences (classic diplomatic/global idiom).',
      },
      {
        term: '综上所述 (zōngshàng suǒshù)',
        definition: 'In conclusion / summarizing all of the above (polished formal essay closer).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Band 7 Essay Conclusion Formula',
        expression: '综上所述，全球化既是机遇也是挑战；我们应当在开放交流的同时，坚定守护本土文化。',
        note: '« 既是……也是…… (both... and...) » + « 在……的同时 (while doing...) » delivers crisp synthesis.',
      },
    ],
    comparisonTable: {
      title: 'Globalization & Cooperation Vocabulary',
      headers: ['Angle', 'Mandarin + Pinyin', 'Meaning'],
      rows: [
        ['Cultural exchange', '跨文化交流 (kuà wénhuà jiāoliú)', 'Cross-cultural exchange'],
        ['Homogenization', '文化同质化 (wénhuà tóngzhìhuà)', 'Cultural homogenization'],
        ['Mutual benefit', '合作共赢 (hézuò gòngyíng)', 'Win-win cooperation'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Ending an essay abruptly with 「这就是我的看法，谢谢。」 (mixing speech closing into an essay).',
        correction: 'Close essays with 「综上所述…… / 展望未来…… (looking ahead to the future...)」.',
      },
      {
        mistake: 'Writing one-sided arguments that ignore either cultural loss or global collaboration.',
        correction: 'Balance both angles explicitly with 「既是机遇，也是挑战」.',
      },
    ],
    extraQuestions: [
      {
        question: 'What does the idiom 「求同存异 (qiútóng cúnyì)」 mean?',
        options: ['Seek common ground while respecting differences', 'Force everyone to speak one language', 'Avoid talking to other cultures'],
        correctIndex: 0,
        explanation: '求同 (seek common ground) + 存异 (preserve/respect differences).',
      },
      {
        question: 'Which phrase cleanly opens a formal Mandarin conclusion paragraph?',
        options: ['综上所述 (zōngshàng suǒshù)', '好啦，我说完了', '对了，还有一件事'],
        correctIndex: 0,
        explanation: '综上所述 is the classic formal written Mandarin transition into a final synthesis.',
      },
    ],
  },

  // ── THEME 6: HL LITERATURE ──
  'mnb-6-0': {
    learningObjectives: [
      'Analyze a ~300-character Chinese literary extract using precise analytical terms (修辞手法, 象征, 对比, 心理描写).',
      'Embed short Chinese phrases from the extract instead of retelling the story.',
      'Explain how diction and tone reveal character emotion and authorial purpose.',
    ],
    keyDefinitions: [
      {
        term: '修辞手法 (xiūcí shǒufǎ)',
        definition: 'Rhetorical / literary devices — such as 比喻 (metaphor/simile), 对比 (contrast), 象征 (symbolism), 拟人 (personification).',
      },
      {
        term: '心理描写 (xīnlǐ miáoxiě)',
        definition: 'Psychological description revealing a character’s inner thoughts and conflict.',
      },
      {
        term: '凸显 / 揭示 (tūxiǎn / jiēshì)',
        definition: 'To highlight / reveal — high-band analytical verbs replacing weak 「告诉我们」.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'HL Literary Micro-Analysis Chain (Mandarin)',
        expression: '作者运用了[修辞手法]，例如文中的「[短引文]」，生动地凸显了[人物心理/主题]。',
        note: 'Quote 3–8 characters directly from the extract, name the technique, and explain its emotional or thematic effect.',
      },
    ],
    comparisonTable: {
      title: 'Essential Mandarin Literary Devices (HL)',
      headers: ['Device + Pinyin', 'English', 'Analytical Effect'],
      rows: [
        ['比喻 (bǐyù)', 'Metaphor / Simile', 'Makes abstract emotions vivid and sensory'],
        ['对比 (duìbǐ)', 'Contrast / Juxtaposition', 'Sharpens tension between eras, classes, or characters'],
        ['象征 (xiàngzhēng)', 'Symbolism', 'Embeds deeper cultural or social meaning in an object'],
        ['环境描写 (huánjìng miáoxiě)', 'Setting description', 'Mirrors or intensifies the protagonist’s inner mood (借景抒情)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Retelling the chapter plot (« 然后他回家了，然后他哭了 ») instead of analyzing the author’s language.',
        correction: 'Focus on HOW the writer crafts emotion: 「作者通过细腻的环境描写，烘托出主人公内心的孤独。」',
      },
      {
        mistake: 'Naming a device (« 这里有比喻 ») without explaining WHY the author used it.',
        correction: 'Always follow every device with 「这不仅……而且深刻揭示了……」.',
      },
    ],
    extraQuestions: [
      {
        question: 'In Chinese literary analysis, what does 「象征 (xiàngzhēng)」 mean?',
        options: ['Symbolism', 'Dialogue', 'Chapter title'],
        correctIndex: 0,
        explanation: '象征 means symbolism — using a concrete image (e.g., an old courtyard or lantern) to represent a larger idea.',
      },
      {
        question: 'Which analytical verb upgrades 「这段话告诉我们……」 to Band 7 HL Mandarin?',
        options: ['这段话深刻揭示了…… (jiēshì — profoundly reveals)', '这段话说了……', '这段话写着……'],
        correctIndex: 0,
        explanation: '揭示 (reveal) and 凸显 (highlight) elevate spoken literary commentary immediately.',
      },
    ],
  },

  'mnb-6-1': {
    learningObjectives: [
      'Connect character conflicts in Chinese-language literature to historical and cultural context (社会背景, 人物成长).',
      'Zoom out smoothly from the extract to the entire work (纵观整部作品 zòngguān zhěng bù zuòpǐn).',
      'Describe complex characters with nuanced Mandarin adjectives (矛盾, 坚韧, 迷茫, 觉醒).',
    ],
    keyDefinitions: [
      {
        term: '纵观整部作品 (zòngguān zhěng bù zuòpǐn)',
        definition: 'Looking across the whole work — polished zoom-out bridge for the HL Oral.',
      },
      {
        term: '内心挣扎 / 矛盾 (nèixīn zhēngzhá / máodùn)',
        definition: 'Inner struggle / internal conflict.',
      },
      {
        term: '时代背景 (shídài bèijǐng)',
        definition: 'Historical and social era context shaping the characters’ fate.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Extract-to-Whole-Work Bridge',
        expression: '「这个节选在全文中起着承上启下的作用，纵观整部作品，它反映了……」',
        note: '« 承上启下 (chéngshàng qǐxià) » means bridging earlier events with what follows — examiners love it!',
      },
    ],
    comparisonTable: {
      title: 'Nuanced Mandarin Character Adjectives (HL)',
      headers: ['Basic', 'HL Literary Mandarin', 'Pinyin & Meaning'],
      rows: [
        ['难过 / 不知道怎么办', '迷茫 / 内心挣扎', 'mímáng (lost) / inner struggle'],
        ['勇敢 / 不放弃', '坚韧不拔', 'jiānrènbùbá (resilient)'],
        ['变懂事了', '思想觉醒 / 逐渐成熟', 'sīxiǎng juéxǐng (awakening)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Giving a 2-minute biography of the author instead of analyzing the extract on the table.',
        correction: 'Mention historical context in 1–2 sentences strictly to illuminate the character’s choice in the extract.',
      },
      {
        mistake: 'Using flat words like 「好人 / 坏人」 to evaluate complex literary characters.',
        correction: 'Use layered phrasing: 「这个人物形象十分立体，既有温情的一面，也有无奈与妥协。」',
      },
    ],
    extraQuestions: [
      {
        question: 'What does 「纵观整部作品 (zòngguān zhěng bù zuòpǐn)」 help you do in the HL Oral?',
        options: [
          'Zoom out cleanly from the 300-character extract to the wider novel or play',
          'Read the extract aloud word for word',
          'Ask the examiner for a dictionary',
        ],
        correctIndex: 0,
        explanation: 'It signals your transition from close extract analysis to whole-work evaluation.',
      },
      {
        question: 'What does 「人物形象十分立体」 mean?',
        options: ['The character is multi-dimensional and lifelike', 'The character only appears once', 'The book has pictures'],
        correctIndex: 0,
        explanation: '立体 (three-dimensional) praises complex, realistic characterization.',
      },
    ],
  },

  'mnb-6-2': {
    learningObjectives: [
      'Transition effortlessly from literary discussion into spontaneous Mandarin conversation on a second IB theme.',
      'Use natural Mandarin conversation bridges (这是一个非常有意思的问题, 换个角度来看) to maintain calm fluency.',
      'Develop balanced, interactive replies backed by real-world Chinese cultural examples.',
    ],
    keyDefinitions: [
      {
        term: '换个角度来看 (huàn gè jiǎodù lái kàn)',
        definition: 'Looking at it from another angle — great for adding nuance during Q&A.',
      },
      {
        term: '结合现实生活 (jiéhé xiànshí shēnghuó)',
        definition: 'Connecting to real modern life — ideal bridge from a classic novel to contemporary IB themes.',
      },
      {
        term: '言之有理 (yánzhīyǒulǐ)',
        definition: 'Makes a reasonable point (polite way to acknowledge the examiner’s perspective before adding nuance).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: '3-Step Interactive Oral Reply (Mandarin)',
        expression: '1. Respond warmly (« 我非常认同…… / 这个问题很值得思考…… ») → 2. Explain why (« 因为…… ») → 3. Give a concrete modern example (« 比如在今天的中国社会…… »)',
        note: 'Keep natural eye contact and aim for 3–5 connected sentences per turn.',
      },
    ],
    comparisonTable: {
      title: 'Natural Mandarin Q&A Conversation Starters',
      headers: ['Situation', 'Natural Mandarin', 'Pinyin & Meaning'],
      rows: [
        ['Need a second to think', '这是一个很有启发性的问题，我认为……', 'That’s a thought-provoking question, I think...'],
        ['Bridge to IB theme', '其实这个主题和当今青年的身份认同息息相关。', 'Actually this theme links closely to modern youth identity.'],
        ['Politely add nuance', '您说得很有道理，不过我觉得也可以从另一面来看……', 'You make a great point, though we can also view the other side...'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Answering follow-up questions with just 「是的」 or 「对」.',
        correction: 'Always expand with a reason + real-world or cultural example.',
      },
      {
        mistake: 'Using English filler words ("like", "so") when thinking.',
        correction: 'Use natural Mandarin fillers like 「其实 (qíshí)」「怎么说呢 (zěnme shuō ne)」「坦白来说 (tǎnbái láishuō)」.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which Mandarin phrase politely acknowledges a point before offering a contrasting angle?',
        options: [
          '您说得很有道理，不过换个角度来看……',
          '不对，你错了。',
          '我不想谈这个。',
        ],
        correctIndex: 0,
        explanation: 'Respectful nuance demonstrates strong Criterion B2 interactive communication.',
      },
      {
        question: 'How do you say "connecting this to real modern life" in Mandarin?',
        options: ['结合现实生活 (jiéhé xiànshí shēnghuó)', '回到古代', '忘记这本书'],
        correctIndex: 0,
        explanation: '结合现实生活 smoothly pivots from literature into modern IB themes.',
      },
    ],
  },
};

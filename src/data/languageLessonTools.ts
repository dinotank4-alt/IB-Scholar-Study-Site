export type SupportedLanguageCode = 'fr' | 'zh' | 'es';

export interface LanguagePhraseCard {
  target: string;
  pronunciation: string; // Pinyin with tones for Mandarin; friendly phonetic guide for French/Spanish
  english: string;
  literal: string;
  exampleTarget: string;
  examplePronunciation?: string;
  exampleEnglish: string;
  register: 'Informal' | 'Neutral' | 'Formal';
}

export interface LanguageGrammarDrill {
  promptBefore: string;
  promptAfter: string;
  englishCue: string;
  options: string[];
  correctIndex: number;
  ruleTip: string;
}

export interface BilingualModelLine {
  target: string;
  pronunciation?: string;
  english: string;
  band7Note: string;
}

export interface LanguageThemeCoachPack {
  lang: SupportedLanguageCode;
  speechLang: 'fr-FR' | 'zh-CN' | 'es-ES';
  languageLabel: string;
  themeLabel: string;
  grammarFocusTitle: string;
  grammarFocusSummary: string;
  phrases: LanguagePhraseCard[];
  grammarDrills: LanguageGrammarDrill[];
  modelTitle: string;
  modelTextType: string;
  modelLines: BilingualModelLine[];
}

const FRENCH_THEME_PACKS: Record<string, LanguageThemeCoachPack> = {
  'frb-1': {
    lang: 'fr',
    speechLang: 'fr-FR',
    languageLabel: 'French B',
    themeLabel: 'Theme 1 · Identités (Health, Values & Register)',
    grammarFocusTitle: 'Giving Advice & Expressing Opinions (Subjonctif vs. Indicatif)',
    grammarFocusSummary:
      'Use « il faut que / il est essentiel que / bien que » + subjonctif to sound immediately natural and Band 7.',
    phrases: [
      {
        target: 'une alimentation équilibrée',
        pronunciation: 'oon ah-lee-mahn-tah-syohn ay-kee-lee-bray',
        english: 'a balanced diet',
        literal: 'a feeding balanced',
        exampleTarget: 'Une alimentation équilibrée améliore la concentration en classe.',
        exampleEnglish: 'A balanced diet improves concentration in class.',
        register: 'Neutral',
      },
      {
        target: 'se détendre',
        pronunciation: 'suh day-tahn-druh',
        english: 'to relax / unwind',
        literal: 'oneself to un-tense',
        exampleTarget: 'Après les révisions, je me détends en écoutant de la musique.',
        exampleEnglish: 'After studying, I unwind by listening to music.',
        register: 'Neutral',
      },
      {
        target: 'le sentiment d’appartenance',
        pronunciation: 'luh sahn-tee-mahn dah-par-tuh-nahns',
        english: 'a sense of belonging',
        literal: 'the feeling of belonging',
        exampleTarget: 'Parler deux langues renforce mon sentiment d’appartenance.',
        exampleEnglish: 'Speaking two languages strengthens my sense of belonging.',
        register: 'Formal',
      },
      {
        target: 'Bien que ce soit difficile...',
        pronunciation: 'byan kuh suh swah dee-fee-seel',
        english: 'Although it may be difficult...',
        literal: 'well that it be (subj.) difficult',
        exampleTarget: 'Bien que ce soit difficile, il vaut mieux limiter les écrans le soir.',
        exampleEnglish: 'Although it is difficult, it is better to limit screens at night.',
        register: 'Formal',
      },
      {
        target: 'lutter contre le surmenage',
        pronunciation: 'loo-tay kohn-truh luh soor-muh-nahzh',
        english: 'to combat overwork / burnout',
        literal: 'to fight against overworking',
        exampleTarget: 'Il faut dormir huit heures pour lutter contre le surmenage.',
        exampleEnglish: 'We need eight hours of sleep to fight burnout.',
        register: 'Neutral',
      },
      {
        target: 'un courriel',
        pronunciation: 'uhn koor-yel',
        english: 'an email (Québec & official French)',
        literal: 'electronic mail',
        exampleTarget: 'Je vous envoie ce courriel afin de partager mon point de vue.',
        exampleEnglish: 'I am sending you this email to share my point of view.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Il est essentiel que tu ',
        promptAfter: ' au moins huit heures avant un examen.',
        englishCue: 'It is essential that you sleep (dormir — subjunctive) at least eight hours before an exam.',
        options: ['dormes', 'dors', 'dormiras'],
        correctIndex: 0,
        ruleTip: '« Il est essentiel que » expresses necessity and ALWAYS triggers the subjonctif présent (tu dormes).',
      },
      {
        promptBefore: 'Bien que les traditions ',
        promptAfter: ' anciennes, elles unissent les familles.',
        englishCue: 'Although traditions are (être — subjunctive) old, they unite families.',
        options: ['soient', 'sont', 'étaient'],
        correctIndex: 0,
        ruleTip: '« Bien que » always takes the subjonctif: être → ils/elles soient.',
      },
      {
        promptBefore: 'Je ne pense pas que les réseaux sociaux ',
        promptAfter: ' remplacer les vraies amitiés.',
        englishCue: 'I don’t think social media can (pouvoir — subjunctive) replace real friendships.',
        options: ['puissent', 'peuvent', 'pouvaient'],
        correctIndex: 0,
        ruleTip: 'Negated opinion (« je ne pense pas que ») expresses doubt → subjonctif (puissent).',
      },
    ],
    modelTitle: 'Bien-être au lycée : 3 habitudes simples',
    modelTextType: 'Billet de blogue (Student Blog · Warm Peer Tone)',
    modelLines: [
      {
        target: 'Salut tout le monde ! Vous arrive-t-il de vous sentir dépassés avant les examens ?',
        english: 'Hi everyone! Do you ever feel overwhelmed before exams?',
        band7Note: 'Direct blog greeting + engaging rhetorical question establishes authentic blog register.',
      },
      {
        target: 'Bien que la pression scolaire soit réelle, il existe des gestes simples pour préserver son bien-être.',
        english: 'Although school pressure is real, there are simple habits to protect your well-being.',
        band7Note: '« Bien que + subjonctif (soit) » immediately demonstrates Band 7 complex syntax.',
      },
      {
        target: 'D’abord, il est essentiel que vous dormiez suffisamment et que vous fassiez une courte pause sans écran.',
        english: 'First, it is essential that you sleep enough and take a short screen-free break.',
        band7Note: 'Consistent « vous » plural address + two clean subjunctives (dormiez, fassiez).',
      },
      {
        target: 'Et vous, quelle astuce vous aide à vous détendre ? Partagez vos idées en commentaire !',
        english: 'And you, what tip helps you unwind? Share your ideas in the comments!',
        band7Note: 'Interactive blog closing invites reader comments — classic Criterion C perfection.',
      },
    ],
  },

  'frb-2': {
    lang: 'fr',
    speechLang: 'fr-FR',
    languageLabel: 'French B',
    themeLabel: 'Theme 2 · Expériences (Travel, Traditions & Past Tenses)',
    grammarFocusTitle: 'Passé Composé vs. Imparfait & Relative Pronoun « dont »',
    grammarFocusSummary:
      'Paint the background scene/habit with imparfait, drop in completed events with passé composé, and link clauses cleanly with qui / que / dont.',
    phrases: [
      {
        target: 'le dépaysement',
        pronunciation: 'luh day-pay-eez-mahn',
        english: 'refreshing change of scenery',
        literal: 'the un-countrying / leaving familiar surroundings',
        exampleTarget: 'Ce voyage au Maroc m’a offert un véritable dépaysement.',
        exampleEnglish: 'This trip to Morocco gave me a true change of scenery.',
        register: 'Neutral',
      },
      {
        target: 'avec le recul',
        pronunciation: 'ah-vek luh ruh-kool',
        english: 'looking back / in hindsight',
        literal: 'with the stepping-back',
        exampleTarget: 'Avec le recul, cette année à l’étranger a changé ma vision du monde.',
        exampleEnglish: 'Looking back, that year abroad changed my worldview.',
        register: 'Formal',
      },
      {
        target: 'rendre visite à quelqu’un',
        pronunciation: 'rahn-druh vee-zeet ah kel-kuhn',
        english: 'to visit a person',
        literal: 'to render a visit to someone',
        exampleTarget: 'Chaque été, nous rendions visite à nos cousins à Montréal.',
        exampleEnglish: 'Every summer, we used to visit our cousins in Montreal.',
        register: 'Neutral',
      },
      {
        target: 'le tourisme durable',
        pronunciation: 'luh too-reez-muh doo-rah-bluh',
        english: 'sustainable tourism',
        literal: 'tourism lasting/sustainable',
        exampleTarget: 'Le tourisme durable protège la nature et soutient les artisans locaux.',
        exampleEnglish: 'Sustainable tourism protects nature and supports local artisans.',
        register: 'Formal',
      },
      {
        target: 'la tradition dont je suis fier',
        pronunciation: 'lah trah-dee-syohn dohn zhuh swee fyer',
        english: 'the tradition of which I am proud',
        literal: 'the tradition whose/of-which I am proud',
        exampleTarget: 'C’est une coutume familiale dont toute ma famille est fière.',
        exampleEnglish: 'It is a family custom that my whole family is proud of.',
        register: 'Neutral',
      },
      {
        target: 'le déracinement',
        pronunciation: 'luh day-rah-seen-mahn',
        english: 'uprooting / feeling displaced',
        literal: 'un-rooting',
        exampleTarget: 'L’accueil du quartier a atténué le sentiment de déracinement.',
        exampleEnglish: 'The neighborhood’s welcome eased the feeling of uprooting.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Il faisait beau et les oiseaux chantaient quand le train ',
        promptAfter: ' en gare.',
        englishCue: 'The weather was nice and birds were singing when the train arrived (arriver — completed event).',
        options: ['est arrivé', 'arrivait', 'arrive'],
        correctIndex: 0,
        ruleTip: 'Background = imparfait (faisait, chantaient); sudden completed action = passé composé with être (est arrivé).',
      },
      {
        promptBefore: 'C’est un voyage inoubliable ',
        promptAfter: ' je me souviendrai toujours.',
        englishCue: 'It’s an unforgettable trip that I will always remember (se souvenir DE → dont).',
        options: ['dont', 'que', 'qui'],
        correctIndex: 0,
        ruleTip: 'Because « se souvenir DE » takes the preposition de, replace it with « dont ».',
      },
      {
        promptBefore: 'Avant de venir à Québec, je n’',
        promptAfter: ' jamais vu autant de neige.',
        englishCue: 'Before coming to Québec, I had never seen (voir — plus-que-parfait) so much snow.',
        options: ['avais', 'ai', 'aurai'],
        correctIndex: 0,
        ruleTip: '« Past before the past » uses plus-que-parfait: imparfait of avoir (avais) + past participle (vu).',
      },
    ],
    modelTitle: 'Un séjour écologique en Provence',
    modelTextType: 'Critique de voyage (Travel Review)',
    modelLines: [
      {
        target: 'L’été dernier, je cherchais un vrai dépaysement loin du tourisme de masse.',
        english: 'Last summer, I was looking for a real change of scenery far from mass tourism.',
        band7Note: 'Imparfait (cherchais) sets the background mood smoothly.',
      },
      {
        target: 'C’est alors que j’ai découvert un écovillage où tout fonctionnait à l’énergie solaire.',
        english: 'That’s when I discovered an eco-village where everything ran on solar energy.',
        band7Note: 'Passé composé (ai découvert) marks the turning point + relative pronoun « où ».',
      },
      {
        target: 'Avec le recul, c’est une expérience dont je garde un souvenir merveilleux : 5/5 !',
        english: 'Looking back, it’s an experience of which I keep a wonderful memory: 5/5!',
        band7Note: 'Reflective phrase « avec le recul » + pronoun « dont » + authentic review rating.',
      },
    ],
  },

  'frb-3': {
    lang: 'fr',
    speechLang: 'fr-FR',
    languageLabel: 'French B',
    themeLabel: 'Theme 3 · Ingéniosité humaine (Arts, Media & AI)',
    grammarFocusTitle: 'Hypothetical Si-Clauses & Pronouns Y / EN',
    grammarFocusSummary:
      'Pair Si + imparfait → conditionnel to debate technology, and use y / en to avoid repeating nouns.',
    phrases: [
      {
        target: 'le réalisateur / la réalisatrice',
        pronunciation: 'luh ray-ah-lee-zah-tuhr',
        english: 'film director',
        literal: 'the realizer (maker of film)',
        exampleTarget: 'La réalisatrice capte avec finesse la vie des adolescents.',
        exampleEnglish: 'The director captures teenage life with sensitivity.',
        register: 'Neutral',
      },
      {
        target: 'l’esprit critique',
        pronunciation: 'les-pree kree-teek',
        english: 'critical thinking',
        literal: 'the critical spirit/mind',
        exampleTarget: 'L’esprit critique aide à repérer les infox en ligne.',
        exampleEnglish: 'Critical thinking helps spot fake news online.',
        register: 'Formal',
      },
      {
        target: 'une arme à double tranchant',
        pronunciation: 'oon arm ah doo-bluh trahn-shahn',
        english: 'a double-edged sword',
        literal: 'a weapon with double cutting-edge',
        exampleTarget: 'L’intelligence artificielle reste une arme à double tranchant.',
        exampleEnglish: 'Artificial intelligence remains a double-edged sword.',
        register: 'Formal',
      },
      {
        target: 'Certes..., mais...',
        pronunciation: 'sert... may',
        english: 'Admittedly..., however...',
        literal: 'certainly..., but...',
        exampleTarget: 'Certes, cet outil gagne du temps, mais il ne remplace pas la créativité.',
        exampleEnglish: 'Admittedly this tool saves time, but it does not replace creativity.',
        register: 'Formal',
      },
      {
        target: 'en fait / en réalité',
        pronunciation: 'ahn fet / ahn ray-ah-lee-tay',
        english: 'actually / in reality (NOT actuellement!)',
        literal: 'in fact',
        exampleTarget: 'En fait, beaucoup de jeunes vérifient déjà leurs sources.',
        exampleEnglish: 'Actually, many young people already verify their sources.',
        register: 'Neutral',
      },
      {
        target: 'la protection de la vie privée',
        pronunciation: 'lah proh-tek-syohn duh lah vee pree-vay',
        english: 'privacy protection',
        literal: 'protection of the private life',
        exampleTarget: 'Il faudrait renforcer la protection de la vie privée.',
        exampleEnglish: 'We should strengthen privacy protection.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Si notre lycée ',
        promptAfter: ' un atelier d’éducation aux médias, nous éviterions les infox.',
        englishCue: 'If our school offered (proposer — imparfait) a media-literacy workshop, we would avoid fake news.',
        options: ['proposait', 'proposerait', 'propose'],
        correctIndex: 0,
        ruleTip: 'Never put conditional after « si »! Hypothetical rule: Si + imparfait (proposait) → conditionnel (éviterions).',
      },
      {
        promptBefore: 'Les élèves utilisent souvent les réseaux sociaux ; certains ',
        promptAfter: ' passent trois heures par jour.',
        englishCue: 'Students often use social media; some spend three hours a day ON THEM (y).',
        options: ['y', 'en', 'les'],
        correctIndex: 0,
        ruleTip: '« Y » replaces a location or « sur/à + thing » (sur les réseaux sociaux) and goes right before the verb.',
      },
      {
        promptBefore: '',
        promptAfter: ' un budget limité, ce film québécois est bouleversant.',
        englishCue: 'Despite a limited budget (malgré + noun), this Québécois film is deeply moving.',
        options: ['Malgré', 'Bien que', 'Malgré que'],
        correctIndex: 0,
        ruleTip: 'Before a noun phrase (« un budget limité »), always use « malgré » — never « malgré que »!',
      },
    ],
    modelTitle: 'Encadrer l’IA au lycée : une charte équilibrée',
    modelTextType: 'Extrait de discours (Persuasive Speech)',
    modelLines: [
      {
        target: 'Mesdames, Messieurs, chers professeurs : l’intelligence artificielle est-elle une menace ou un allié ?',
        english: 'Ladies and gentlemen, dear teachers: is artificial intelligence a threat or an ally?',
        band7Note: 'Spoken live address + framing question signals a genuine speech.',
      },
      {
        target: 'Certes, elle facilite la recherche ; néanmoins, si nous l’utilisions sans esprit critique, nous perdrions notre autonomie.',
        english: 'Admittedly it eases research; nevertheless, if we used it without critical thinking, we would lose our autonomy.',
        band7Note: '« Certes... néanmoins » + accurate Si + imparfait → conditionnel.',
      },
      {
        target: 'Adoptons ensemble une charte claire pour en tirer le meilleur parti. Merci de votre écoute !',
        english: 'Let us adopt a clear charter together to make the most of it. Thank you for listening!',
        band7Note: 'Inclusive imperative (Adoptons) + pronoun « en » + spoken closing.',
      },
    ],
  },

  'frb-4': {
    lang: 'fr',
    speechLang: 'fr-FR',
    languageLabel: 'French B',
    themeLabel: 'Theme 4 · Organisation sociale (Civic Life & Formal Letters)',
    grammarFocusTitle: 'Polite Conditionnel, Impératif & Purpose (afin de vs. afin que)',
    grammarFocusSummary:
      'Use polite conditional (« Je souhaiterais ») in formal emails, crisp imperatives in brochures, and « afin que + subjonctif » when subjects change.',
    phrases: [
      {
        target: 'faire du bénévolat',
        pronunciation: 'fer doo bay-nay-voh-lah',
        english: 'to do volunteer work',
        literal: 'to do volunteering',
        exampleTarget: 'Faire du bénévolat crée un vrai lien intergénérationnel.',
        exampleEnglish: 'Volunteering creates a real intergenerational bond.',
        register: 'Neutral',
      },
      {
        target: 'Je souhaiterais postuler à...',
        pronunciation: 'zhuh soo-eh-tuh-ray pohs-too-lay ah',
        english: 'I would like to apply for...',
        literal: 'I would wish to apply to...',
        exampleTarget: 'Je souhaiterais postuler à un stage au centre culturel.',
        exampleEnglish: 'I would like to apply for an internship at the cultural center.',
        register: 'Formal',
      },
      {
        target: 'sensibiliser le public à...',
        pronunciation: 'sahn-see-bee-lee-zay luh poo-bleek ah',
        english: 'to raise public awareness about...',
        literal: 'to sensitize the public to...',
        exampleTarget: 'Notre association sensibilise les jeunes à la citoyenneté.',
        exampleEnglish: 'Our club raises youth awareness about citizenship.',
        register: 'Formal',
      },
      {
        target: 'Veuillez agréer mes salutations distinguées',
        pronunciation: 'vuh-yay ah-gray-ay may sah-loo-tah-syohn dees-tan-gay',
        english: 'Yours sincerely (formal French closing)',
        literal: 'please accept my distinguished regards',
        exampleTarget: 'Veuillez agréer, Madame la Directrice, mes salutations distinguées.',
        exampleEnglish: 'Yours sincerely, Madam Director.',
        register: 'Formal',
      },
      {
        target: 'Rejoignez-nous !',
        pronunciation: 'ruh-zhwah-nyay noo',
        english: 'Join us! (brochure/flyer call)',
        literal: 'rejoin us',
        exampleTarget: 'Envie d’agir dans votre quartier ? Rejoignez-nous dès samedi !',
        exampleEnglish: 'Want to take action in your neighborhood? Join us this Saturday!',
        register: 'Neutral',
      },
      {
        target: 'par conséquent',
        pronunciation: 'par kohn-say-kahn',
        english: 'consequently / therefore',
        literal: 'by consequence',
        exampleTarget: 'La rue manque d’éclairage ; par conséquent, les cyclistes sont en danger.',
        exampleEnglish: 'The street lacks lighting; consequently, cyclists are in danger.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Madame la Directrice, je ',
        promptAfter: ' vous proposer un projet de tutorat solidaire.',
        englishCue: 'Madam Director, I would like (souhaiter — polite conditional) to propose a tutoring project.',
        options: ['souhaiterais', 'veux', 'souhaitais'],
        correctIndex: 0,
        ruleTip: 'Polite conditional « Je souhaiterais » sounds courteous and formal instead of blunt « Je veux ».',
      },
      {
        promptBefore: 'Nous écrivons cette lettre ouverte afin que la mairie ',
        promptAfter: ' des pistes cyclables sûres.',
        englishCue: 'We are writing this open letter so that the city council creates (créer — subjunctive) safe bike lanes.',
        options: ['crée', 'créera', 'créait'],
        correctIndex: 0,
        ruleTip: 'Different subjects (nous vs. la mairie) → « afin que + subjonctif (crée) ».',
      },
      {
        promptBefore: 'Je viens au centre ',
        promptAfter: ' aider les seniors à utiliser une tablette.',
        englishCue: 'I come to the center IN ORDER TO help seniors (same subject → afin de).',
        options: ['afin de', 'afin que', 'donc'],
        correctIndex: 0,
        ruleTip: 'Same subject (je ... je) uses « afin de + infinitif » (afin d’aider / afin de pouvoir aider).',
      },
    ],
    modelTitle: 'Candidature pour un stage d’été',
    modelTextType: 'Courriel formel (Formal Application Email)',
    modelLines: [
      {
        target: 'Objet : Candidature à un stage d’animation culturelle · Madame la Directrice,',
        english: 'Subject: Application for a cultural internship · Madam Director,',
        band7Note: 'Clean subject line + formal French salutation (no « Cher »!).',
      },
      {
        target: 'Élève de terminale passionné par le bénévolat, je souhaiterais postuler à un stage au sein de votre centre.',
        english: 'As a senior student passionate about volunteering, I would like to apply for an internship at your center.',
        band7Note: 'States purpose immediately using polite conditional + « postuler à un stage ».',
      },
      {
        target: 'Je reste à votre entière disposition pour un entretien. Veuillez agréer, Madame la Directrice, mes salutations distinguées.',
        english: 'I remain at your full disposal for an interview. Yours sincerely, Madam Director.',
        band7Note: 'Matches opening title in the official closing — full Criterion C precision.',
      },
    ],
  },

  'frb-5': {
    lang: 'fr',
    speechLang: 'fr-FR',
    languageLabel: 'French B',
    themeLabel: 'Theme 5 · Partage de la planète (Environment & Ethics)',
    grammarFocusTitle: 'Urgency Triggers (Il est urgent que) & Balanced Conclusions',
    grammarFocusSummary:
      'Combine concrete sustainability terms with « il est urgent que + subjonctif » and « avant que + subjonctif ».',
    phrases: [
      {
        target: 'le gaspillage alimentaire',
        pronunciation: 'luh gahs-pee-yahzh ah-lee-mahn-ter',
        english: 'food waste',
        literal: 'food squandering',
        exampleTarget: 'Réduire le gaspillage alimentaire est un geste accessible à tous.',
        exampleEnglish: 'Reducing food waste is an accessible step for everyone.',
        register: 'Neutral',
      },
      {
        target: 'le commerce équitable',
        pronunciation: 'luh koh-mers ay-kee-tah-bluh',
        english: 'fair trade',
        literal: 'equitable commerce',
        exampleTarget: 'Le commerce équitable garantit un salaire juste aux producteurs.',
        exampleEnglish: 'Fair trade guarantees a fair wage to producers.',
        register: 'Formal',
      },
      {
        target: 'les énergies renouvelables',
        pronunciation: 'lay zay-ner-zhee ruh-noo-vuh-lah-bluh',
        english: 'renewable energies',
        literal: 'renewable energies',
        exampleTarget: 'Le Québec mise massivement sur les énergies renouvelables.',
        exampleEnglish: 'Québec invests heavily in renewable energy.',
        register: 'Formal',
      },
      {
        target: 'acheter de seconde main',
        pronunciation: 'ahsh-tay duh suh-gohnd man',
        english: 'to buy secondhand',
        literal: 'to buy of second hand',
        exampleTarget: 'Acheter de seconde main permet d’éviter la mode éphémère.',
        exampleEnglish: 'Buying secondhand lets us avoid fast fashion.',
        register: 'Neutral',
      },
      {
        target: 'la mondialisation',
        pronunciation: 'lah mohn-dyah-lee-zah-syohn',
        english: 'globalization',
        literal: 'world-ization',
        exampleTarget: 'La mondialisation encourage les échanges mais menace les langues locales.',
        exampleEnglish: 'Globalization encourages exchange yet threatens local languages.',
        register: 'Formal',
      },
      {
        target: 'En définitive...',
        pronunciation: 'ahn day-fee-nee-teev',
        english: 'Ultimately / In sum...',
        literal: 'in definitive',
        exampleTarget: 'En définitive, gestes quotidiens et lois ambitieuses vont de pair.',
        exampleEnglish: 'Ultimately, daily habits and ambitious laws go hand in hand.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Il est urgent que nous ',
        promptAfter: ' notre empreinte carbone.',
        englishCue: 'It is urgent that we reduce (réduire — subjunctive) our carbon footprint.',
        options: ['réduisions', 'réduisons', 'réduirons'],
        correctIndex: 0,
        ruleTip: '« Il est urgent que » expresses urgency/necessity → subjonctif présent (nous réduisions).',
      },
      {
        promptBefore: 'Réfléchissons ',
        promptAfter: ' acheter un vêtement inutile.',
        englishCue: 'Let’s think BEFORE buying (same subject → avant de + infinitive) an unnecessary garment.',
        options: ['avant d’', 'avant que', 'sans que'],
        correctIndex: 0,
        ruleTip: 'Same subject uses « avant de / avant d’ + infinitive ».',
      },
      {
        promptBefore: 'Agissons maintenant avant qu’il ne ',
        promptAfter: ' trop tard.',
        englishCue: 'Let’s act now before it is (être — subjunctive) too late.',
        options: ['soit', 'est', 'sera'],
        correctIndex: 0,
        ruleTip: '« Avant que » always triggers the subjonctif (être → soit).',
      },
    ],
    modelTitle: 'Villes durables : nos choix comptent',
    modelTextType: 'Tribune d’opinion (Opinion Editorial)',
    modelLines: [
      {
        target: 'Les écogestes individuels suffisent-ils face au dérèglement climatique ?',
        english: 'Are individual eco-habits enough in the face of climate change?',
        band7Note: 'Sharp editorial opening question frames a two-sided debate immediately.',
      },
      {
        target: 'Certes, le tri sélectif et la seconde main sont utiles ; toutefois, il est urgent que les villes développent les pistes cyclables comme à Paris ou Montréal.',
        english: 'Admittedly sorting waste and secondhand shopping help; however, it is urgent that cities expand bike lanes like in Paris or Montreal.',
        band7Note: 'Real Francophone sustainability examples + « il est urgent que + subjonctif ».',
      },
      {
        target: 'En définitive, concilier responsabilité citoyenne et politiques vertes reste notre meilleure chance.',
        english: 'Ultimately, combining citizen responsibility with green policy remains our best chance.',
        band7Note: 'Strong synthesis closer using « En définitive » and « concilier ».',
      },
    ],
  },

  'frb-6': {
    lang: 'fr',
    speechLang: 'fr-FR',
    languageLabel: 'French B (HL)',
    themeLabel: 'HL Lit · Analyse littéraire & Oral individuel',
    grammarFocusTitle: 'Literary Present Tense & Analytical Verbs (HL)',
    grammarFocusSummary:
      'Analyze extracts in the present tense, embed 2–5 word French quotes, and zoom out smoothly to the whole novel.',
    phrases: [
      {
        target: 'Cet extrait met en lumière...',
        pronunciation: 'set eks-tray met ahn loo-myer',
        english: 'This extract highlights / illuminates...',
        literal: 'this extract puts in light',
        exampleTarget: 'Cet extrait met en lumière le dilemme moral du protagoniste.',
        exampleEnglish: 'This extract highlights the protagonist’s moral dilemma.',
        register: 'Formal',
      },
      {
        target: 'le champ lexical de...',
        pronunciation: 'luh shahn lek-see-kahl duh',
        english: 'the semantic / lexical field of...',
        literal: 'the lexical field of',
        exampleTarget: 'Le champ lexical de la solitude domine tout le premier paragraphe.',
        exampleEnglish: 'The lexical field of solitude dominates the entire first paragraph.',
        register: 'Formal',
      },
      {
        target: 'déchiré(e) entre ... et ...',
        pronunciation: 'day-shee-ray ahn-truh',
        english: 'torn between ... and ...',
        literal: 'torn apart between',
        exampleTarget: 'Elle est déchirée entre la tradition et son désir d’indépendance.',
        exampleEnglish: 'She is torn between tradition and her desire for independence.',
        register: 'Formal',
      },
      {
        target: 'à l’échelle de l’œuvre',
        pronunciation: 'ah lay-shel duh luh-vruh',
        english: 'across the whole work',
        literal: 'at the scale of the work',
        exampleTarget: 'À l’échelle de l’œuvre, ce silence annonce sa révolte finale.',
        exampleEnglish: 'Across the whole work, this silence foreshadows her final rebellion.',
        register: 'Formal',
      },
      {
        target: 'C’est une question très pertinente...',
        pronunciation: 'set oon kes-tyohn tray per-tee-nahnt',
        english: 'That’s a very insightful question...',
        literal: 'it is a very pertinent question',
        exampleTarget: 'C’est une question très pertinente ; à vrai dire, je pense que...',
        exampleEnglish: 'That’s a very insightful question; to tell the truth, I think that...',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Dans ce passage, l’auteur ',
        promptAfter: ' le silence pour traduire l’isolement du narrateur.',
        englishCue: 'In this passage, the author uses (literary present tense) silence to convey isolation.',
        options: ['emploie', 'emploiera', 'avait employé'],
        correctIndex: 0,
        ruleTip: 'Always use the PRESENT tense (« emploie », « révèle », « souligne ») when analyzing literature in French.',
      },
      {
        promptBefore: 'Ce roman ',
        promptAfter: ' les tensions entre tradition et modernité.',
        englishCue: 'This novel explores (never « est à propos de »!) tensions between tradition and modernity.',
        options: ['explore', 'est à propos de', 'fait'],
        correctIndex: 0,
        ruleTip: 'Use « explorer », « aborder », or « porter sur » instead of literal « être à propos de ».',
      },
    ],
    modelTitle: 'Extrait d’exposé oral littéraire (HL)',
    modelTextType: 'Présentation orale HL (3–4 min)',
    modelLines: [
      {
        target: 'Dans cet extrait, l’auteur utilise le champ lexical de l’ombre pour mettre en lumière le conflit intérieur du narrateur.',
        english: 'In this extract, the author uses the lexical field of shadow to highlight the narrator’s inner conflict.',
        band7Note: 'Present tense + precise literary terminology (« champ lexical », « mettre en lumière »).',
      },
      {
        target: 'À l’échelle de l’œuvre, ce moment clé montre un personnage déchiré entre sa famille et sa liberté.',
        english: 'Across the whole work, this key moment shows a character torn between family and freedom.',
        band7Note: 'Clean zoom-out from extract to whole novel without summarizing the entire plot.',
      },
      {
        target: 'D’ailleurs, ce dilemme fait directement écho aux questions d’identité que vivent de nombreux jeunes aujourd’hui.',
        english: 'Moreover, this dilemma directly echoes identity questions experienced by many young people today.',
        band7Note: 'Natural bridge into the wider thematic Q&A discussion.',
      },
    ],
  },
};

const MANDARIN_THEME_PACKS: Record<string, LanguageThemeCoachPack> = {
  'mnb-1': {
    lang: 'zh',
    speechLang: 'zh-CN',
    languageLabel: 'Mandarin B',
    themeLabel: 'Theme 1 · 身份认同 (Health, Culture & Register)',
    grammarFocusTitle: 'Paired Structures (不但……而且……) & Formal Register (您 vs. 你)',
    grammarFocusSummary:
      'Mandarin never conjugates verbs! Instead, lock together clean paired connectors (不但……而且……, 尽管……然而……) and match 你 vs. 您 to your audience.',
    phrases: [
      {
        target: '均衡饮食',
        pronunciation: 'jūnhéng yǐnshí',
        english: 'balanced diet',
        literal: 'balanced + drink-eat',
        exampleTarget: '保持均衡饮食能帮助学生提高注意力。',
        examplePronunciation: 'Bǎochí jūnhéng yǐnshí néng bāngzhù xuéshēng tígāo zhùyìlì.',
        exampleEnglish: 'Maintaining a balanced diet helps students boost focus.',
        register: 'Neutral',
      },
      {
        target: '缓解压力',
        pronunciation: 'huǎnjiě yālì',
        english: 'to relieve stress',
        literal: 'ease/loosen + pressure',
        exampleTarget: '听音乐和散步都能有效缓解考试压力。',
        examplePronunciation: 'Tīng yīnyuè hé sànbù dōu néng yǒuxiào huǎnjiě kǎoshì yālì.',
        exampleEnglish: 'Listening to music and walking both effectively relieve exam stress.',
        register: 'Neutral',
      },
      {
        target: '身心健康',
        pronunciation: 'shēnxīn jiànkāng',
        english: 'physical and mental health',
        literal: 'body-mind + healthy',
        exampleTarget: '我们不但要关心成绩，而且要重视身心健康。',
        examplePronunciation: 'Wǒmen bùdàn yào guānxīn chéngjì, érqiě yào zhòngshì shēnxīn jiànkāng.',
        exampleEnglish: 'We should not only care about grades, but also value physical and mental health.',
        register: 'Neutral',
      },
      {
        target: '文化认同',
        pronunciation: 'wénhuà rèntóng',
        english: 'cultural identity',
        literal: 'culture + recognition/identification',
        exampleTarget: '学习母语能增强海外青年的文化认同。',
        examplePronunciation: 'Xuéxí mǔyǔ néng zēngqiáng hǎiwài qīngnián de wénhuà rèntóng.',
        exampleEnglish: 'Learning a heritage language strengthens overseas youth cultural identity.',
        register: 'Formal',
      },
      {
        target: '和而不同',
        pronunciation: 'hé ér bù tóng',
        english: 'harmony in diversity (idiom)',
        literal: 'harmonious yet not identical',
        exampleTarget: '多元社会讲究和而不同，彼此尊重。',
        examplePronunciation: 'Duōyuán shèhuì jiǎngjiu hé ér bù tóng, bǐcǐ zūnzhòng.',
        exampleEnglish: 'A diverse society values harmony in diversity and mutual respect.',
        register: 'Formal',
      },
      {
        target: '作息规律',
        pronunciation: 'zuòxī guīlǜ',
        english: 'regular daily/sleep routine',
        literal: 'work-rest + regular pattern',
        exampleTarget: '养成作息规律的习惯，白天会更有精神。',
        examplePronunciation: 'Yǎngchéng zuòxī guīlǜ de xíguàn, báitiān huì gèng yǒu jīngshén.',
        exampleEnglish: 'Building a regular sleep routine gives you more energy during the day.',
        register: 'Neutral',
      },
    ],
    grammarDrills: [
      {
        promptBefore: '每天运动 ',
        promptAfter: ' 能强身健体，而且能改善心情。',
        englishCue: 'Daily exercise NOT ONLY strengthens the body, BUT ALSO improves mood (same subject!).',
        options: ['不但 (bùdàn)', '虽然 (suīrán)', '只有 (zhǐyǒu)'],
        correctIndex: 0,
        ruleTip: '不但……而且…… ("not only... but also..."). Since both halves share the subject 每天运动, the subject goes BEFORE 不但!',
      },
      {
        promptBefore: '尽管两代人的生活习惯不同，',
        promptAfter: ' 彼此的关爱从未改变。',
        englishCue: 'Although the two generations have different habits, YET their love for each other never changes.',
        options: ['然而 (rán’ér)', '所以 (suǒyǐ)', '而且 (érqiě)'],
        correctIndex: 0,
        ruleTip: 'Mandarin ALWAYS pairs 尽管 (although) with 但是 or formal 然而 (yet/however).',
      },
      {
        promptBefore: '给校长写正式信函时，应该使用礼貌称呼「',
        promptAfter: '」。',
        englishCue: 'When writing a formal letter to a principal, use the respectful "you":',
        options: ['您 (nín)', '你 (nǐ)', '您们'],
        correctIndex: 0,
        ruleTip: '您 (nǐ + heart 心) shows respect to a single elder or authority figure; never write 「您们」.',
      },
    ],
    modelTitle: '考前减压小贴士 (Exam Wellness Tips)',
    modelTextType: '博客文章 (Student Blog Post)',
    modelLines: [
      {
        target: '大家好！考试临近，你是不是也经常熬夜复习、感到压力很大？',
        pronunciation: 'Dàjiā hǎo! Kǎoshì línjìn, nǐ shì bu shì yě jīngcháng áoyè fùxí, gǎndào yālì hěn dà?',
        english: 'Hi everyone! With exams approaching, are you also staying up late studying and feeling stressed?',
        band7Note: 'Friendly blog greeting + relatable peer question fits Criterion C blog register.',
      },
      {
        target: '其实，保持作息规律不但能保护身心健康，而且能提高白天的学习效率。',
        pronunciation: 'Qíshí, bǎochí zuòxī guīlǜ bùdàn néng bǎohù shēnxīn jiànkāng, érqiě néng tígāo báitiān de xuéxí xiàolǜ.',
        english: 'Actually, keeping a regular routine not only protects physical & mental health, but also boosts daytime study efficiency.',
        band7Note: 'Exact 不但……而且…… subject placement + rich thematic vocabulary.',
      },
      {
        target: '我建议大家每天散步二十分钟来缓解压力。你有什么减压妙招？欢迎在评论区留言！',
        pronunciation: 'Wǒ jiànyì dàjiā měitiān sànbù èrshí fēnzhōng lái huǎnjiě yālì. Nǐ yǒu shénme jiǎnyā miàozhāo? Huānyíng zài pínglùnqū liúyán!',
        english: 'I suggest everyone walk 20 minutes daily to relieve stress. What are your stress-relief tips? Leave a comment below!',
        band7Note: 'Natural advice verb 建议 + interactive blog comment invitation.',
      },
    ],
  },

  'mnb-2': {
    lang: 'zh',
    speechLang: 'zh-CN',
    languageLabel: 'Mandarin B',
    themeLabel: 'Theme 2 · 体验 (Travel, Festivals & Aspect Particles)',
    grammarFocusTitle: 'Aspect Particles (了 / 过 / 着) & 把 Sentences',
    grammarFocusSummary:
      'Use 了 for completed actions, 过 for past life experience ("have ever"), 着 for ongoing background states, and 把 when moving/changing a specific object.',
    phrases: [
      {
        target: '开阔眼界',
        pronunciation: 'kāikuò yǎnjiè',
        english: 'to broaden one’s horizons',
        literal: 'open-wide + field of vision',
        exampleTarget: '生态旅游不仅放松身心，还能开阔眼界。',
        examplePronunciation: 'Shēngtài lǚyóu bùjǐn fàngsōng shēnxīn, hái néng kāikuò yǎnjiè.',
        exampleEnglish: 'Eco-tourism not only relaxes mind & body, but also broadens horizons.',
        register: 'Neutral',
      },
      {
        target: '团圆 / 年夜饭',
        pronunciation: 'tuányuán / niányèfàn',
        english: 'family reunion / New Year’s Eve dinner',
        literal: 'round-together / year-eve-meal',
        exampleTarget: '春节吃年夜饭象征全家团圆。',
        examplePronunciation: 'Chūnjié chī niányèfàn xiàngzhēng quánjiā tuányuán.',
        exampleEnglish: 'Eating New Year’s Eve dinner symbolizes family reunion.',
        register: 'Neutral',
      },
      {
        target: '入乡随俗',
        pronunciation: 'rùxiāng suísú',
        english: 'when in Rome, do as the Romans do',
        literal: 'enter-village + follow-custom',
        exampleTarget: '搬到新国家后，学会入乡随俗非常重要。',
        examplePronunciation: 'Bān dào xīn guójiā hòu, xuéhuì rùxiāng suísú fēicháng zhòngyào.',
        exampleEnglish: 'After moving to a new country, learning to adapt to local customs is very important.',
        register: 'Formal',
      },
      {
        target: '融入当地社会',
        pronunciation: 'róngrù dāngdì shèhuì',
        english: 'to integrate into local society',
        literal: 'blend-into + local + society',
        exampleTarget: '参加社区活动帮助新移民融入当地社会。',
        examplePronunciation: 'Cānjiā shèqū huódòng bāngzhù xīn yímín róngrù dāngdì shèhuì.',
        exampleEnglish: 'Joining community events helps newcomers integrate into local society.',
        register: 'Formal',
      },
      {
        target: '流连忘返',
        pronunciation: 'liúlián wàngfǎn',
        english: 'so lovely you hate to leave',
        literal: 'linger + forget-return',
        exampleTarget: '桂林的山水风景让人流连忘返。',
        examplePronunciation: 'Guìlín de shānshuǐ fēngjǐng ràng rén liúlián wàngfǎn.',
        exampleEnglish: 'Guilin’s mountain-and-river scenery makes visitors hate to leave.',
        register: 'Formal',
      },
      {
        target: '自从……以来',
        pronunciation: 'zìcóng... yǐlái',
        english: 'ever since...',
        literal: 'from... onward',
        exampleTarget: '自从去过云南以来，我一直关注生态旅游。',
        examplePronunciation: 'Zìcóng qù guo Yúnnán yǐlái, wǒ yīzhí guānzhù shēngtài lǚyóu.',
        exampleEnglish: 'Ever since visiting Yunnan, I have followed eco-tourism closely.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: '我以前去 ',
        promptAfter: ' 台湾两次，那里的夜市非常热闹。',
        englishCue: 'I have been to Taiwan twice before (past life experience!).',
        options: ['过 (guo)', '着 (zhe)', '的 (de)'],
        correctIndex: 0,
        ruleTip: 'Use 过 (guo) right after the verb to express "have ever experienced" something in your life.',
      },
      {
        promptBefore: '昨天我太累了，所以没 ',
        promptAfter: ' 公园。',
        englishCue: 'Yesterday I was too tired, so I didn’t go to the park (past negation!).',
        options: ['去 (qù — drop 了!)', '去了', '不去'],
        correctIndex: 0,
        ruleTip: 'When negating a completed past action with 没 (méi), ALWAYS drop 了!',
      },
      {
        promptBefore: '华侨社区把舞狮传统 ',
        promptAfter: '。',
        englishCue: 'Overseas Chinese communities passed down the lion-dance tradition (把 needs a result!).',
        options: ['传承了下来 (chuánchéng le xiàlái)', '传承 (bare verb)', '很喜欢'],
        correctIndex: 0,
        ruleTip: 'A 把 sentence must end with a result or directional complement after the verb.',
      },
    ],
    modelTitle: '难忘的云南生态之旅',
    modelTextType: '旅游日记 / 游记 (Travel Journal)',
    modelLines: [
      {
        target: '去年暑假，我去过云南的一座古镇，那里的宁静让我流连忘返。',
        pronunciation: 'Qùnián shǔjià, wǒ qù guo Yúnnán de yī zuò gǔzhèn, nàlǐ de níngjìng ràng wǒ liúlián wàngfǎn.',
        english: 'Last summer vacation, I visited an ancient town in Yunnan, and its serenity made me hate to leave.',
        band7Note: 'Time word first (去年暑假) + experience 过 + idiom 流连忘返.',
      },
      {
        target: '当地导游笑着带我们参观了生态茶园，并把环保理念介绍给了每一位游客。',
        pronunciation: 'Dāngdì dǎoyóu xiào zhe dài wǒmen cānguān le shēngtài cháyuán, bìng bǎ huánbǎo lǐniàn jièshào gěi le měi yī wèi yóukè.',
        english: 'A local guide smilingly led us around an eco tea farm and shared conservation ideas with every visitor.',
        band7Note: 'Combines 着 (smilingly), 了 (completed), AND a complete 把 sentence in one fluid line!',
      },
      {
        target: '这次旅行不仅让我开阔了眼界，也让我明白保护自然与文化同样重要。',
        pronunciation: 'Zhè cì lǚxíng bùjǐn ràng wǒ kāikuò le yǎnjiè, yě ràng wǒ míngbai bǎohù zìrán yǔ wénhuà tóngyàng zhòngyào.',
        english: 'This trip not only broadened my horizons, but also showed me that protecting nature and culture are equally vital.',
        band7Note: 'Reflective conclusion linking travel back to cultural & ecological insight.',
      },
    ],
  },

  'mnb-3': {
    lang: 'zh',
    speechLang: 'zh-CN',
    languageLabel: 'Mandarin B',
    themeLabel: 'Theme 3 · 人类发明创造 (Cinema, Media & AI Ethics)',
    grammarFocusTitle: 'Necessary Condition (只有……才……) & Rhetorical Questions (难道……吗？)',
    grammarFocusSummary:
      'Lock « 只有……才…… » ("only if... will...") for tech policy and « 难道……吗？ » for persuasive speeches.',
    phrases: [
      {
        target: '双刃剑',
        pronunciation: 'shuāngrènjiàn',
        english: 'double-edged sword (takes measure word 把)',
        literal: 'double-blade sword',
        exampleTarget: '人工智能是一把双刃剑，既带来机遇，也伴随风险。',
        examplePronunciation: 'Réngōng zhìnéng shì yī bǎ shuāngrènjiàn, jì dàilái jīyù, yě bànsuí fēngxiǎn.',
        exampleEnglish: 'AI is a double-edged sword, bringing both opportunities and risks.',
        register: 'Formal',
      },
      {
        target: '信息素养',
        pronunciation: 'xìnxī sùyǎng',
        english: 'media / information literacy',
        literal: 'information + literacy/cultivation',
        exampleTarget: '学校应当培养学生的信息素养，分辨虚假信息。',
        examplePronunciation: 'Xuéxiào yīngdāng péiyǎng xuéshēng de xìnxī sùyǎng, fēnbiàn xūjiǎ xìnxī.',
        exampleEnglish: 'Schools should cultivate students’ media literacy to spot fake news.',
        register: 'Formal',
      },
      {
        target: '发人深省',
        pronunciation: 'fārénshēnxǐng',
        english: 'thought-provoking',
        literal: 'prompt-people-deeply-reflect',
        exampleTarget: '这部纪录片的结局非常发人深省，值得一看。',
        examplePronunciation: 'Zhè bù jìlùpiàn de jiéjú fēicháng fārénshēnxǐng, zhídé yī kàn.',
        exampleEnglish: 'This documentary’s ending is deeply thought-provoking and well worth watching.',
        register: 'Formal',
      },
      {
        target: '利大于弊',
        pronunciation: 'lì dàyú bì',
        english: 'benefits outweigh drawbacks',
        literal: 'benefit + greater-than + harm',
        exampleTarget: '只要合理使用，科技进步总体上是利大于弊的。',
        examplePronunciation: 'Zhǐyào hélǐ shǐyòng, kējì jìnbù zǒngtǐ shàng shì lì dàyú bì de.',
        exampleEnglish: 'As long as used wisely, tech progress is overall more beneficial than harmful.',
        register: 'Formal',
      },
      {
        target: '只有……才……',
        pronunciation: 'zhǐyǒu... cái...',
        english: 'only if..., will...',
        literal: 'only-have..., only-then...',
        exampleTarget: '只有保护个人隐私，公众才会信任AI技术。',
        examplePronunciation: 'Zhǐyǒu bǎohù gèrén yǐnsī, gōngzhòng cái huì xìnrèn AI jìshù.',
        exampleEnglish: 'Only if personal privacy is protected will the public trust AI tech.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: '只有制定明确的校规，学生 ',
        promptAfter: ' 会负责任地使用人工智能。',
        englishCue: 'ONLY IF we set clear school rules, WILL students use AI responsibly.',
        options: ['才 (cái)', '就 (jiù)', '但是 (dànshì)'],
        correctIndex: 0,
        ruleTip: 'Lock the pair: 只有 (only if) ALWAYS pairs with 才 (cái). (只要 pairs with 就).',
      },
      {
        promptBefore: '短视频平台是一 ',
        promptAfter: ' 双刃剑，既方便娱乐，又容易让人沉迷。',
        englishCue: 'Short-video platforms are a double-edged sword (measure word for sword/knife!).',
        options: ['把 (bǎ)', '本 (běn)', '张 (zhāng)'],
        correctIndex: 0,
        ruleTip: 'Tools with handles and swords use the measure word 把 (bǎ): 一把双刃剑.',
      },
      {
        promptBefore: '难道我们不应该教青少年分辨虚假信息 ',
        promptAfter: '？',
        englishCue: 'Shouldn’t we teach teens to spot fake news? (rhetorical question ending particle)',
        options: ['吗 (ma)', '了 (le)', '着 (zhe)'],
        correctIndex: 0,
        ruleTip: '« 难道……吗？ » is the classic persuasive rhetorical question frame in Mandarin speeches.',
      },
    ],
    modelTitle: '理性拥抱人工智能',
    modelTextType: '演讲稿节选 (Persuasive Speech Excerpt)',
    modelLines: [
      {
        target: '尊敬的各位老师、亲爱的同学们，大家好！',
        pronunciation: 'Zūnjìng de gèwèi lǎoshī, qīn’ài de tóngxuémen, dàjiā hǎo!',
        english: 'Respected teachers and dear classmates, hello everyone!',
        band7Note: 'Authentic live speech greeting honoring both teachers and peers.',
      },
      {
        target: '人工智能是一把双刃剑：它固然能提高效率，然而难道我们能用它替代独立思考吗？',
        pronunciation: 'Réngōng zhìnéng shì yī bǎ shuāngrènjiàn: tā gùrán néng tígāo xiàolǜ, rán’ér nándào wǒmen néng yòng tā tìdài dúlì sīkǎo ma?',
        english: 'AI is a double-edged sword: admittedly it boosts efficiency, yet can we really let it replace independent thinking?',
        band7Note: 'Combines idiom + 固然……然而…… + rhetorical 难道……吗？ seamlessly.',
      },
      {
        target: '只有提升信息素养、遵守伦理规范，科技才能真正造福未来。谢谢大家的聆听！',
        pronunciation: 'Zhǐyǒu tíshēng xìnxī sùyǎng, zūnshǒu lúnlǐ guīfàn, kējì cái néng zhēnzhèng zàofú wèilái. Xièxie dàjiā de língtīng!',
        english: 'Only by raising media literacy and following ethics can tech truly benefit the future. Thank you for listening!',
        band7Note: 'Exact 只有……才…… + formal spoken speech closing.',
      },
    ],
  },

  'mnb-4': {
    lang: 'zh',
    speechLang: 'zh-CN',
    languageLabel: 'Mandarin B',
    themeLabel: 'Theme 4 · 社会组织 (Community, Work & Formal Letters)',
    grammarFocusTitle: 'Formal Letter Conventions (此致 敬礼) & Civic Collocations',
    grammarFocusSummary:
      'Use Year-Month-Day dates, 您 consistently, formal closings (此致 敬礼), and counterargument frame 不可否认……然而…….',
    phrases: [
      {
        target: '助人为乐',
        pronunciation: 'zhùrénwéilè',
        english: 'finding joy in helping others',
        literal: 'help-others-as-joy',
        exampleTarget: '参加社区志愿服务让我体会到助人为乐的快乐。',
        examplePronunciation: 'Cānjiā shèqū zhìyuàn fúwù ràng wǒ tǐhuì dào zhùrénwéilè de kuàilè.',
        exampleEnglish: 'Joining community volunteering let me experience the joy of helping others.',
        register: 'Neutral',
      },
      {
        target: '全面发展',
        pronunciation: 'quánmiàn fāzhǎn',
        english: 'holistic / all-round development',
        literal: 'all-sides + development',
        exampleTarget: '好的教育应当促进学生德智体全面发展。',
        examplePronunciation: 'Hǎo de jiàoyù yīngdāng cùjìn xuéshēng dé-zhì-tǐ quánmiàn fāzhǎn.',
        exampleEnglish: 'Good education should foster students’ holistic moral, intellectual, and physical growth.',
        register: 'Formal',
      },
      {
        target: '从长远来看',
        pronunciation: 'cóng chángyuǎn lái kàn',
        english: 'in the long run',
        literal: 'from long-far come look',
        exampleTarget: '从长远来看，增设自行车道能大幅改善城市交通。',
        examplePronunciation: 'Cóng chángyuǎn lái kàn, zēngshè zìxíngchēdào néng dàfú gǎishàn chéngshì jiāotōng.',
        exampleEnglish: 'In the long run, adding bike lanes greatly improves city traffic.',
        register: 'Formal',
      },
      {
        target: '呼吁 / 完善制度',
        pronunciation: 'hūyù / wánshàn zhìdù',
        english: 'to urge / to improve a policy system',
        literal: 'call-out / make-complete system',
        exampleTarget: '我们呼吁相关部门完善校园周边安全制度。',
        examplePronunciation: 'Wǒmen hūyù xiāngguān bùmén wánshàn xiàoyuán zhōubiān ānquán zhìdù.',
        exampleEnglish: 'We urge relevant departments to strengthen safety systems around schools.',
        register: 'Formal',
      },
      {
        target: '此致 敬礼',
        pronunciation: 'cǐzhì jìnglǐ',
        english: 'With highest regards (formal letter sign-off)',
        literal: 'hereby convey + respectful salute',
        exampleTarget: '期待您的回复。此致 敬礼！',
        examplePronunciation: 'Qīdài nín de huífù. Cǐzhì jìnglǐ!',
        exampleEnglish: 'I look forward to your reply. Yours sincerely.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: '正式中文信件结尾的正确日期格式是：',
        promptAfter: '',
        englishCue: 'Select the authentic Chinese date order (Largest → Smallest):',
        options: ['2026年5月12日', '12日5月2026年', '5月12日2026年'],
        correctIndex: 0,
        ruleTip: 'Chinese dates ALWAYS go Year (年) → Month (月) → Day (日).',
      },
      {
        promptBefore: '不可否认，新方案初期费用较高；',
        promptAfter: '，从长远来看，它能惠及所有市民。',
        englishCue: 'Undeniably initial costs are high; HOWEVER, in the long run it benefits all citizens.',
        options: ['然而 (rán’ér)', '因此 (yīncǐ)', '而且 (érqiě)'],
        correctIndex: 0,
        ruleTip: '« 不可否认……；然而…… » politely concedes an objection before refuting it.',
      },
    ],
    modelTitle: '申请社区文化中心暑期实习',
    modelTextType: '正式信函 (Formal Application Letter)',
    modelLines: [
      {
        target: '尊敬的陈主任：您好！特此致信，旨在申请贵中心的暑期志愿者实习机会。',
        pronunciation: 'Zūnjìng de Chén zhǔrèn: Nín hǎo! Tècǐ zhìxìn, zhǐzài shēnqǐng guì zhōngxīn de shǔqī zhìyuànzhě shíxí jīhuì.',
        english: 'Respected Director Chen: Hello! I am writing to apply for the summer volunteer internship at your center.',
        band7Note: 'Polished formal opening (尊敬的 + 您 + 特此致信 + 贵中心).',
      },
      {
        target: '我热心公益，擅长沟通，希望能教社区老人使用智能手机，为社区凝聚力贡献力量。',
        pronunciation: 'Wǒ rèxīn gōngyì, shàncháng gōutōng, xīwàng néng jiāo shèqū lǎorén shǐyòng zhìnéng shǒujī, wèi shèqū níngjùlì gòngxiàn lìliàng.',
        english: 'I am passionate about public service and skilled in communication, hoping to teach seniors smartphone skills and strengthen community cohesion.',
        band7Note: 'Concrete skills + authentic civic collocation (贡献力量).',
      },
      {
        target: '恳请您给予面试机会，期待您的回复。此致 敬礼 · 李明 · 2026年5月12日',
        pronunciation: 'Kěnqǐng nín jǐyǔ miànshì jīhuì, qīdài nín de huífù. Cǐzhì jìnglǐ · Lǐ Míng · èr líng èr liù nián wǔ yuè shí’èr rì.',
        english: 'I respectfully request an interview opportunity and await your reply. Yours sincerely, Li Ming, May 12, 2026.',
        band7Note: 'Complete formal letter close with 此致 敬礼 + Name + Year-Month-Day date.',
      },
    ],
  },

  'mnb-5': {
    lang: 'zh',
    speechLang: 'zh-CN',
    languageLabel: 'Mandarin B',
    themeLabel: 'Theme 5 · 共享地球 (Environment, Consumption & Globalization)',
    grammarFocusTitle: '与其……不如…… ("Rather Than...") & 综上所述 Synthesis',
    grammarFocusSummary:
      'Use « 与其……不如…… » to recommend sustainable choices and « 综上所述 » to close formal essays smoothly.',
    phrases: [
      {
        target: '低碳出行',
        pronunciation: 'dītàn chūxíng',
        english: 'low-carbon travel / commuting',
        literal: 'low-carbon + go-out-travel',
        exampleTarget: '多乘地铁和骑行是最简单的低碳出行方式。',
        examplePronunciation: 'Duō chéng dìtiě hé qíxíng shì zuì jiǎndān de dītàn chūxíng fāngshì.',
        exampleEnglish: 'Taking the metro and cycling are the simplest ways to travel low-carbon.',
        register: 'Neutral',
      },
      {
        target: '垃圾分类',
        pronunciation: 'lājī fēnlèi',
        english: 'waste sorting / recycling',
        literal: 'trash + divide-categories',
        exampleTarget: '实行垃圾分类能大大提高资源循环利用率。',
        examplePronunciation: 'Shíxíng lājī fēnlèi néng dàdà tígāo zīyuán xúnhuán lìyònglǜ.',
        exampleEnglish: 'Practicing waste sorting greatly improves resource recycling rates.',
        register: 'Neutral',
      },
      {
        target: '迫在眉睫',
        pronunciation: 'pòzàiméijié',
        english: 'extremely urgent',
        literal: 'pressing right at eyebrows & eyelashes',
        exampleTarget: '应对气候危机已经迫在眉睫。',
        examplePronunciation: 'Yìngduì qìhòu wēijī yǐjīng pòzàiméijié.',
        exampleEnglish: 'Addressing the climate crisis is already extremely urgent.',
        register: 'Formal',
      },
      {
        target: '理性消费',
        pronunciation: 'lǐxìng xiāofèi',
        english: 'mindful / rational consumption',
        literal: 'rational + consume',
        exampleTarget: '与其冲动购买快时尚，不如坚持理性消费。',
        examplePronunciation: 'Yǔqí chōngdòng gòumǎi kuài shíshàng, bùrú jiānchí lǐxìng xiāofèi.',
        exampleEnglish: 'Rather than impulse-buying fast fashion, it’s better to practice mindful consumption.',
        register: 'Formal',
      },
      {
        target: '求同存异',
        pronunciation: 'qiútóng cúnyì',
        english: 'seek common ground while respecting differences',
        literal: 'seek-same + preserve-difference',
        exampleTarget: '全球化时代，各国应当求同存异、合作共赢。',
        examplePronunciation: 'Quánqiúhuà shídài, gèguó yīngdāng qiútóng cúnyì, hézuò gòngyíng.',
        exampleEnglish: 'In the era of globalization, nations should seek common ground while respecting differences.',
        register: 'Formal',
      },
      {
        target: '综上所述',
        pronunciation: 'zōngshàng suǒshù',
        english: 'in conclusion / summarizing the above',
        literal: 'combine-above what-stated',
        exampleTarget: '综上所述，个人环保行动与政府政策缺一不可。',
        examplePronunciation: 'Zōngshàng suǒshù, gèrén huánbǎo xíngdòng yǔ zhèngfǔ zhèngcè quē yī bù kě.',
        exampleEnglish: 'In summary, personal eco-actions and government policies are both indispensable.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: '与其频繁购买廉价快时尚，',
        promptAfter: ' 选择耐穿环保的二手衣物。',
        englishCue: 'RATHER THAN frequently buying cheap fast fashion, IT IS BETTER TO choose durable eco/secondhand clothes.',
        options: ['不如 (bùrú)', '而且 (érqiě)', '所以 (suǒyǐ)'],
        correctIndex: 0,
        ruleTip: 'Lock the pair: 与其 (rather than bad option) + 不如 (better to choose good option).',
      },
      {
        promptBefore: '保护地球不仅需要每个人的环保习惯，',
        promptAfter: ' 需要政府出台有力的减排政策。',
        englishCue: 'Protecting Earth requires NOT ONLY individual habits, BUT EVEN MORE SO strong government policies.',
        options: ['更 (gèng)', '还是 (háishì)', '或者 (huòzhě)'],
        correctIndex: 0,
        ruleTip: '« 不仅需要……，更需要…… » builds crisp, authoritative two-level evaluation.',
      },
    ],
    modelTitle: '绿色城市与青年行动',
    modelTextType: '评论文章 (Opinion Editorial)',
    modelLines: [
      {
        target: '面对迫在眉睫的气候变化，单靠个人垃圾分类是否足够？',
        pronunciation: 'Miànduì pòzàiméijié de qìhòu biànhuà, dānkào gèrén lājī fēnlèi shìfǒu zúgòu?',
        english: 'Facing urgent climate change, is individual waste sorting alone enough?',
        band7Note: 'Strong opening question + Band 7 idiom 迫在眉睫.',
      },
      {
        target: '与其被动等待，不如从低碳出行和理性消费做起；与此同时，政府也应像深圳和台北那样推广电动公交与循环回收。',
        pronunciation: 'Yǔqí bèidòng děngdài, bùrú cóng dītàn chūxíng hé lǐxìng xiāofèi zuòqǐ; yǔcǐtóngshí, zhèngfǔ yě yīng xiàng Shēnzhèn hé Táiběi nàyàng tuīguǎng diàndòng gōngjiāo yǔ xúnhuán huíshōu.',
        english: 'Rather than waiting passively, we should start with low-carbon travel and mindful shopping; meanwhile, governments should expand electric buses and recycling like Shenzhen and Taipei.',
        band7Note: 'Exact 与其……不如…… + concrete Chinese-speaking city examples.',
      },
      {
        target: '综上所述，只有个人行动与公共政策形成合力，可持续发展才能真正实现。',
        pronunciation: 'Zōngshàng suǒshù, zhǐyǒu gèrén xíngdòng yǔ gōnggòng zhèngcè xíngchéng hélì, kěchíxù fāzhǎn cái néng zhēnzhèng shíxiàn.',
        english: 'In summary, only when personal action and public policy join forces can sustainable development truly succeed.',
        band7Note: 'Polished conclusion combining 综上所述 + 只有……才…….',
      },
    ],
  },

  'mnb-6': {
    lang: 'zh',
    speechLang: 'zh-CN',
    languageLabel: 'Mandarin B (HL)',
    themeLabel: 'HL Lit · 中文文学赏析与口试讨论',
    grammarFocusTitle: 'Literary Device Analysis (修辞手法) & Whole-Work Zoom',
    grammarFocusSummary:
      'Quote 3–8 Hanzi directly from the extract, name the technique (象征, 对比, 环境描写), and bridge cleanly with 纵观整部作品.',
    phrases: [
      {
        target: '修辞手法 (比喻 / 对比 / 象征)',
        pronunciation: 'xiūcí shǒufǎ (bǐyù / duìbǐ / xiàngzhēng)',
        english: 'literary devices (metaphor / contrast / symbolism)',
        literal: 'rhetoric techniques',
        exampleTarget: '作者通过鲜明的对比，揭示了人物内心的挣扎。',
        examplePronunciation: 'Zuòzhě tōngguò xiānmíng de duìbǐ, jiēshì le rénwù nèixīn de zhēngzhá.',
        exampleEnglish: 'Through sharp contrast, the author reveals the character’s inner struggle.',
        register: 'Formal',
      },
      {
        target: '纵观整部作品',
        pronunciation: 'zòngguān zhěng bù zuòpǐn',
        english: 'looking across the entire work',
        literal: 'broadly-view whole work',
        exampleTarget: '纵观整部作品，这个场景是主人公成长的关键转折点。',
        examplePronunciation: 'Zòngguān zhěng bù zuòpǐn, zhège chǎngjǐng shì zhǔréngōng chéngzhǎng de guānjiàn zhuǎnzhédiǎn.',
        exampleEnglish: 'Looking across the whole work, this scene is the key turning point in the protagonist’s growth.',
        register: 'Formal',
      },
      {
        target: '凸显 / 揭示',
        pronunciation: 'tūxiǎn / jiēshì',
        english: 'to highlight / to reveal',
        literal: 'stand-out-clear / uncover-show',
        exampleTarget: '细腻的环境描写烘托并凸显了主人公的孤独。',
        examplePronunciation: 'Xìnì de huánjìng miáoxiě hōngtuō bìng tūxiǎn le zhǔréngōng de gūdú.',
        exampleEnglish: 'Delicate setting description amplifies and highlights the protagonist’s loneliness.',
        register: 'Formal',
      },
      {
        target: '结合现实生活',
        pronunciation: 'jiéhé xiànshí shēnghuó',
        english: 'connecting to real modern life',
        literal: 'combine real-world life',
        exampleTarget: '结合现实生活，我们今天依然面对代沟与文化传承的难题。',
        examplePronunciation: 'Jiéhé xiànshí shēnghuó, wǒmen jīntiān yīrán miànduì dàigōu yǔ wénhuà chuánchéng de nántí.',
        exampleEnglish: 'Connecting to modern life, we still face generation gaps and heritage challenges today.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: '作者运用了「灰暗的雨夜」这一环境描写，深刻 ',
        promptAfter: ' 了主人公迷茫的心情。',
        englishCue: 'The author uses the setting "gray rainy night" to profoundly REVEAL/HIGHLIGHT the protagonist’s lost mood.',
        options: ['揭示 (jiēshì)', '告诉 (gàosu)', '说话 (shuōhuà)'],
        correctIndex: 0,
        ruleTip: 'Upgrade basic 「告诉」 to analytical HL verbs like 「揭示 (reveal)」 or 「凸显 (highlight)」.',
      },
    ],
    modelTitle: 'HL 文学口试分析范例',
    modelTextType: '口试赏析 (HL Individual Oral)',
    modelLines: [
      {
        target: '在这段节选中，作者反复运用冷色调的环境描写，生动地凸显了主人公内心的矛盾与孤独。',
        pronunciation: 'Zài zhè duàn jiéxuǎn zhōng, zuòzhě fǎnfù yùnyòng lěngsèdiào de huánjìng miáoxiě, shēngdòng de tūxiǎn le zhǔréngōng nèixīn de máodùn yǔ gūdú.',
        english: 'In this extract, the author repeatedly uses cool-toned setting imagery to vividly highlight the protagonist’s inner conflict and loneliness.',
        band7Note: 'Direct craft focus (环境描写) + analytical verb 凸显.',
      },
      {
        target: '纵观整部作品，这一幕反映了传统家庭期待与青年个人理想之间的冲突。',
        pronunciation: 'Zòngguān zhěng bù zuòpǐn, zhè yī mù fǎnyìng le chuántǒng jiātíng qīdài yǔ qīngnián gèrén lǐxiǎng zhījiān de chōngtū.',
        english: 'Across the entire work, this scene reflects the clash between traditional family expectations and youthful personal ideals.',
        band7Note: 'Clean whole-work zoom linked directly to Chinese cultural context.',
      },
    ],
  },
};

const SPANISH_THEME_PACKS: Record<string, LanguageThemeCoachPack> = {
  'spb-1': {
    lang: 'es',
    speechLang: 'es-ES',
    languageLabel: 'Spanish B',
    themeLabel: 'Theme 1 · Identidades (Health, Heritage & Register)',
    grammarFocusTitle: 'Present Subjunctive Advice (WEIRDO) & Tú vs. Usted',
    grammarFocusSummary:
      'Flip the verb vowel (-AR → -e; -ER/-IR → -a) after « es imprescindible que » and « no creo que », and keep tú vs. usted 100% consistent.',
    phrases: [
      {
        target: 'llevar una vida sana',
        pronunciation: 'yeh-var oo-nah vee-dah sah-nah',
        english: 'to lead a healthy life',
        literal: 'to carry a healthy life',
        exampleTarget: 'Llevar una vida sana mejora el sueño y el rendimiento escolar.',
        exampleEnglish: 'Leading a healthy life improves sleep and school performance.',
        register: 'Neutral',
      },
      {
        target: 'la sobremesa',
        pronunciation: 'lah soh-breh-meh-sah',
        english: 'lingering conversation after a shared meal',
        literal: 'over-the-table',
        exampleTarget: 'La sobremesa fortalece los lazos familiares en el mundo hispano.',
        exampleEnglish: 'Lingering conversation after meals strengthens family bonds in the Hispanic world.',
        register: 'Neutral',
      },
      {
        target: 'el sentido de pertenencia',
        pronunciation: 'ehl sehn-tee-doh deh pehr-teh-nehn-syah',
        english: 'sense of belonging',
        literal: 'the sense of belonging',
        exampleTarget: 'Hablar español con mis abuelos refuerza mi sentido de pertenencia.',
        exampleEnglish: 'Speaking Spanish with my grandparents reinforces my sense of belonging.',
        register: 'Formal',
      },
      {
        target: 'Es imprescindible que...',
        pronunciation: 'ehs eem-prehs-seen-dee-bleh keh',
        english: 'It is essential that... (+ subjunctive)',
        literal: 'it is indispensable that',
        exampleTarget: 'Es imprescindible que descanses bien antes de los exámenes.',
        exampleEnglish: 'It is essential that you rest well before exams.',
        register: 'Formal',
      },
      {
        target: 'sin embargo / no obstante',
        pronunciation: 'seen ehm-bar-goh / noh ohb-stahn-teh',
        english: 'however / nevertheless',
        literal: 'without impediment / notwithstanding',
        exampleTarget: 'La tecnología ayuda; sin embargo, conviene desconectarse por la noche.',
        exampleEnglish: 'Technology helps; however, it is wise to unplug at night.',
        register: 'Formal',
      },
      {
        target: 'el idioma / el tema',
        pronunciation: 'ehl ee-dyoh-mah / ehl teh-mah',
        english: 'the language / the theme (MASCULINE!)',
        literal: 'Greek-origin masculine -ma nouns',
        exampleTarget: 'El idioma español refleja una enorme diversidad cultural.',
        exampleEnglish: 'The Spanish language reflects enormous cultural diversity.',
        register: 'Neutral',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Es imprescindible que los jóvenes ',
        promptAfter: ' al menos ocho horas cada noche.',
        englishCue: 'It is essential that young people sleep (dormir — subjunctive) at least eight hours each night.',
        options: ['duerman', 'duermen', 'dormirán'],
        correctIndex: 0,
        ruleTip: '« Es imprescindible que » triggers the present subjunctive: dormir → duerman.',
      },
      {
        promptBefore: 'No creo que las tradiciones familiares ',
        promptAfter: ' a desaparecer pronto.',
        englishCue: 'I don’t think family traditions are going (ir — subjunctive) to disappear soon.',
        options: ['vayan', 'van', 'iban'],
        correctIndex: 0,
        ruleTip: 'Negated belief (« no creo que ») triggers the subjunctive: ir → vayan.',
      },
      {
        promptBefore: 'Antes de los exámenes muchos alumnos ',
        promptAfter: ' muy agotados.',
        englishCue: 'Before exams many students are (temporary state → estar!) very exhausted.',
        options: ['están', 'son', 'eran'],
        correctIndex: 0,
        ruleTip: 'Physical & emotional states (« agotados », « estresados ») ALWAYS take « estar ».',
      },
    ],
    modelTitle: 'Equilibrio mental en época de exámenes',
    modelTextType: 'Entrada de blog (Student Blog Post)',
    modelLines: [
      {
        target: '¡Hola a todos! ¿Alguna vez os habéis sentido agotados antes de una semana de exámenes?',
        english: 'Hi everyone! Have you ever felt exhausted before an exam week?',
        band7Note: 'Warm blog greeting + opening ¿/¡ punctuation immediately signals authentic blog voice.',
      },
      {
        target: 'Es imprescindible que cuidemos tanto el bienestar mental como las notas académicas.',
        english: 'It is essential that we look after mental well-being as much as academic grades.',
        band7Note: 'Clean present subjunctive (cuidemos) + precise thematic lexicon.',
      },
      {
        target: 'Por ejemplo, compartir una tranquila sobremesa sin móviles ayuda a desconectar. ¿Qué haces tú para relajarte? ¡Cuéntamelo en los comentarios!',
        english: 'For example, sharing a calm post-meal chat without phones helps unplug. What do you do to relax? Tell me in the comments!',
        band7Note: 'Authentic Hispanic cultural touch (la sobremesa) + interactive blog close.',
      },
    ],
  },

  'spb-2': {
    lang: 'es',
    speechLang: 'es-ES',
    languageLabel: 'Spanish B',
    themeLabel: 'Theme 2 · Experiencias (Travel, Customs & Por vs. Para)',
    grammarFocusTitle: 'Pretérito vs. Imperfecto & Por vs. Para',
    grammarFocusSummary:
      'Set the scene with imperfecto, advance events with pretérito indefinido, and remember: POR = cause/duration, PARA = goal/purpose.',
    phrases: [
      {
        target: 'el turismo sostenible',
        pronunciation: 'ehl too-rees-moh sohs-teh-nee-bleh',
        english: 'sustainable tourism',
        literal: 'sustainable tourism',
        exampleTarget: 'El turismo sostenible protege el patrimonio y apoya a las familias locales.',
        exampleEnglish: 'Sustainable tourism protects heritage and supports local families.',
        register: 'Formal',
      },
      {
        target: 'darse cuenta de',
        pronunciation: 'dar-seh kwehn-tah deh',
        english: 'to realize (NOT realizar!)',
        literal: 'to give oneself account of',
        exampleTarget: 'Durante el viaje me di cuenta de lo valiosa que es la hospitalidad.',
        exampleEnglish: 'During the trip I realized how valuable hospitality is.',
        register: 'Neutral',
      },
      {
        target: 'al echar la vista atrás',
        pronunciation: 'ahl eh-char lah vees-tah ah-trahs',
        english: 'looking back / in hindsight',
        literal: 'upon casting the sight backward',
        exampleTarget: 'Al echar la vista atrás, aquel intercambio cambió mi vida.',
        exampleEnglish: 'Looking back, that exchange changed my life.',
        register: 'Formal',
      },
      {
        target: 'la huella de carbono',
        pronunciation: 'lah weh-yah deh kar-boh-noh',
        english: 'carbon footprint',
        literal: 'the footprint of carbon',
        exampleTarget: 'Viajamos en tren para reducir nuestra huella de carbono.',
        exampleEnglish: 'We traveled by train in order to reduce our carbon footprint.',
        register: 'Neutral',
      },
      {
        target: 'apoyar a los recién llegados',
        pronunciation: 'ah-poh-yar ah lohs reh-syehn yeh-gah-dohs',
        english: 'to support newcomers (NOT soportar!)',
        literal: 'to support the recently arrived',
        exampleTarget: 'El barrio organizó clases gratis para apoyar a los recién llegados.',
        exampleEnglish: 'The neighborhood organized free classes to support newcomers.',
        register: 'Neutral',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Mientras ',
        promptAfter: ' por Oaxaca, conocimos a una familia de artesanos.',
        englishCue: 'While we were walking (caminar — ongoing background → imperfecto) through Oaxaca, we met a family of artisans.',
        options: ['caminábamos', 'caminamos', 'caminaremos'],
        correctIndex: 0,
        ruleTip: '« Mientras » + ongoing background action takes the imperfecto (caminábamos); the sudden meeting is indefinido (conocimos).',
      },
      {
        promptBefore: 'Muchas familias emigran por motivos económicos y ',
        promptAfter: ' ofrecer un mejor futuro a sus hijos.',
        englishCue: 'Many families migrate because of economic reasons and IN ORDER TO offer a better future (goal → para!).',
        options: ['para', 'por', 'desde'],
        correctIndex: 0,
        ruleTip: 'Cause = POR (por motivos económicos); Forward-looking purpose = PARA (para ofrecer).',
      },
      {
        promptBefore: 'Antes de ese verano, nunca ',
        promptAfter: ' visto el Día de los Muertos en persona.',
        englishCue: 'Before that summer, I had never seen (pluscuamperfecto) Día de los Muertos in person.',
        options: ['había', 'he', 'tuve'],
        correctIndex: 0,
        ruleTip: '« Had done » before another past event = pluscuamperfecto: había + visto.',
      },
    ],
    modelTitle: 'Ecoturismo en Costa Rica: una joya inolvidable',
    modelTextType: 'Reseña de viaje (Travel Review)',
    modelLines: [
      {
        target: 'El verano pasado buscaba desconectar de la rutina y elegí un albergue ecológico en Costa Rica.',
        english: 'Last summer I was looking to unplug from routine and chose an eco-lodge in Costa Rica.',
        band7Note: 'Imperfecto (buscaba) + indefinido (elegí) contrast cleanly in sentence one.',
      },
      {
        target: 'Mientras recorríamos el bosque nuboso, me di cuenta de cuánto protege el turismo sostenible la biodiversidad.',
        english: 'While we were exploring the cloud forest, I realized how much sustainable tourism protects biodiversity.',
        band7Note: 'Avoids false friend « realizar » by using « me di cuenta de ».',
      },
      {
        target: 'Al echar la vista atrás, lo recomiendo sin dudar para quienes viajan con respeto: 5 estrellas.',
        english: 'Looking back, I recommend it without hesitation for those who travel respectfully: 5 stars.',
        band7Note: 'Reflective transition + authentic review rating.',
      },
    ],
  },

  'spb-3': {
    lang: 'es',
    speechLang: 'es-ES',
    languageLabel: 'Spanish B',
    themeLabel: 'Theme 3 · Ingenio humano (Arts, Media & AI Ethics)',
    grammarFocusTitle: 'Hypothetical Si-Clauses (-ra → -ía) & No solo... sino que también',
    grammarFocusSummary:
      'Pair Si + imperfecto de subjuntivo (-ra) → condicional (-ía) to discuss technology, and avoid false friends like « actualmente » and « carácter ».',
    phrases: [
      {
        target: 'un arma de doble filo',
        pronunciation: 'oon ar-mah deh doh-bleh fee-loh',
        english: 'a double-edged sword',
        literal: 'a weapon of double edge',
        exampleTarget: 'La inteligencia artificial es un arma de doble filo para los estudiantes.',
        exampleEnglish: 'Artificial intelligence is a double-edged sword for students.',
        register: 'Formal',
      },
      {
        target: 'contrastar las fuentes',
        pronunciation: 'kohn-trahs-tar lahs fwehn-tehs',
        english: 'to fact-check / cross-check sources',
        literal: 'to contrast the sources',
        exampleTarget: 'Antes de compartir una noticia, conviene contrastar las fuentes.',
        exampleEnglish: 'Before sharing a news item, it is wise to cross-check sources.',
        register: 'Formal',
      },
      {
        target: 'el personaje / la trama',
        pronunciation: 'ehl pehr-soh-nah-heh / lah trah-mah',
        english: 'the character / the plot',
        literal: 'character / plot weave',
        exampleTarget: 'Aunque la trama es sencilla, los personajes resultan conmovedores.',
        exampleEnglish: 'Although the plot is simple, the characters are deeply moving.',
        register: 'Neutral',
      },
      {
        target: 'en realidad / de hecho',
        pronunciation: 'ehn reh-ah-lee-dahd / deh eh-choh',
        english: 'actually / in fact (NOT actualmente!)',
        literal: 'in reality / of fact',
        exampleTarget: 'En realidad, prohibir los teléfonos no enseña pensamiento crítico.',
        exampleEnglish: 'Actually, banning phones does not teach critical thinking.',
        register: 'Neutral',
      },
      {
        target: 'los sesgos algorítmicos',
        pronunciation: 'lohs sehs-gohs ahl-goh-reet-mee-kohs',
        english: 'algorithmic biases',
        literal: 'algorithmic slants/biases',
        exampleTarget: 'Debemos regular la IA para evitar sesgos algorítmicos injustos.',
        exampleEnglish: 'We must regulate AI to avoid unfair algorithmic biases.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Si las escuelas ',
        promptAfter: ' talleres de alfabetización mediática, habría menos desinformación.',
        englishCue: 'If schools offered (ofrecer — imperfect subjunctive) media-literacy workshops, there would be less misinformation.',
        options: ['ofrecieran', 'ofrecerían', 'ofrecen'],
        correctIndex: 0,
        ruleTip: 'Hypothetical rule: Si + imperfecto de subjuntivo (ofrecieran) → condicional (habría).',
      },
      {
        promptBefore: 'El cine hispano no solo entretiene al público, ',
        promptAfter: ' invita a reflexionar sobre la sociedad.',
        englishCue: 'Hispanic cinema NOT ONLY entertains the public, BUT ALSO invites reflection (conjugated verb!).',
        options: ['sino que también', 'pero también', 'sino también'],
        correctIndex: 0,
        ruleTip: 'Before a conjugated verb (« invita »), « no solo » takes « sino que también ».',
      },
    ],
    modelTitle: 'Educación digital frente a la prohibición total',
    modelTextType: 'Fragmento de discurso (Persuasive Speech)',
    modelLines: [
      {
        target: 'Estimados padres y profesores: ¿acaso prohibir el móvil enseñará a los jóvenes a usar la red con criterio?',
        english: 'Dear parents and teachers: will banning phones really teach youth to use the internet wisely?',
        band7Note: 'Formal live speech address + engaging rhetorical question.',
      },
      {
        target: 'Si ofreciéramos talleres para contrastar fuentes, nuestros alumnos no solo detectarían los bulos, sino que también protegerían su privacidad.',
        english: 'If we offered workshops to verify sources, our students would not only spot fake news, but also protect their privacy.',
        band7Note: 'Hypothetical Si + imperfecto de subjuntivo → condicional + « no solo... sino que también ».',
      },
      {
        target: 'Construyamos juntos una cultura digital crítica y responsable. Muchas gracias por su atención.',
        english: 'Let us build a critical, responsible digital culture together. Thank you for your attention.',
        band7Note: 'Inclusive nosotros command + authentic speech sign-off.',
      },
    ],
  },

  'spb-4': {
    lang: 'es',
    speechLang: 'es-ES',
    languageLabel: 'Spanish B',
    themeLabel: 'Theme 4 · Organización social (Civic Life & Formal Letters)',
    grammarFocusTitle: 'Formal Letter Format (Colon « : ») & Para que + Subjuntivo',
    grammarFocusSummary:
      'Use « Estimado/a... : » with a colon, keep « usted » consistent, and use « para que + subjuntivo » whenever the subject changes.',
    phrases: [
      {
        target: 'solicitar unas prácticas',
        pronunciation: 'soh-lee-see-tar oo-nahs prahk-tee-kahs',
        english: 'to apply for an internship',
        literal: 'to request practices/placement',
        exampleTarget: 'Me dirijo a usted para solicitar unas prácticas de verano.',
        exampleEnglish: 'I am writing to you to apply for a summer internship.',
        register: 'Formal',
      },
      {
        target: 'la convivencia',
        pronunciation: 'lah kohn-vee-vehn-syah',
        english: 'harmonious community coexistence',
        literal: 'living-together',
        exampleTarget: 'Las plazas vecinales fomentan la convivencia entre generaciones.',
        exampleEnglish: 'Neighborhood plazas foster coexistence across generations.',
        register: 'Neutral',
      },
      {
        target: 'concienciar a los ciudadanos',
        pronunciation: 'kohn-syehn-syar ah lohs syoo-dah-dah-nohs',
        english: 'to raise citizens’ awareness',
        literal: 'to make-conscious the citizens',
        exampleTarget: 'El proyecto busca concienciar a los vecinos sobre el reciclaje.',
        exampleEnglish: 'The project aims to raise neighbors’ awareness about recycling.',
        register: 'Formal',
      },
      {
        target: 'Quedo a su entera disposición',
        pronunciation: 'keh-doh ah soo ehn-teh-rah dees-poh-see-syohn',
        english: 'I remain at your full disposal (formal letter)',
        literal: 'I remain at your entire disposition',
        exampleTarget: 'Quedo a su entera disposición para concertar una entrevista.',
        exampleEnglish: 'I remain at your full disposal to arrange an interview.',
        register: 'Formal',
      },
      {
        target: '¡Únete a nuestro proyecto!',
        pronunciation: 'oo-neh-teh ah nwehs-troh proh-yehk-toh',
        english: 'Join our project! (brochure/flyer)',
        literal: 'unite-yourself to our project',
        exampleTarget: '¿Tienes dos horas libres el sábado? ¡Únete a nuestro voluntariado!',
        exampleEnglish: 'Have two free hours on Saturday? Join our volunteer program!',
        register: 'Informal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Pedimos más carriles bici para que los alumnos ',
        promptAfter: ' llegar al colegio con seguridad.',
        englishCue: 'We ask for more bike lanes SO THAT students CAN (poder — subjunctive) reach school safely.',
        options: ['puedan', 'pueden', 'podrán'],
        correctIndex: 0,
        ruleTip: '« Para que » ALWAYS triggers the subjunctive when the subject changes (nosotros vs. los alumnos).',
      },
      {
        promptBefore: 'Estimada Sra. Directora',
        promptAfter: ' Me dirijo a usted para presentar mi candidatura.',
        englishCue: 'Which punctuation mark follows a Spanish letter greeting?',
        options: [': (colon)', ', (comma)', '; (semicolon)'],
        correctIndex: 0,
        ruleTip: 'Unlike English commas, Spanish letter greetings ALWAYS end with a colon « : ».',
      },
    ],
    modelTitle: 'Solicitud de prácticas de verano',
    modelTextType: 'Correo formal (Formal Email)',
    modelLines: [
      {
        target: 'Asunto: Solicitud de prácticas de verano · Estimada Sra. Directora:',
        english: 'Subject: Summer internship application · Dear Madam Director:',
        band7Note: 'Clean Subject line + formal greeting ending with a colon « : ».',
      },
      {
        target: 'Me dirijo a usted para solicitar una plaza de prácticas con el fin de apoyar los talleres intergeneracionales del centro.',
        english: 'I am writing to you to apply for an internship placement in order to support the center’s intergenerational workshops.',
        band7Note: 'Consistent « usted » register + precise vocabulary (solicitar, apoyar).',
      },
      {
        target: 'Quedo a su entera disposición para una entrevista. Le saluda atentamente, Sofía Vargas.',
        english: 'I remain at your full disposal for an interview. Yours sincerely, Sofía Vargas.',
        band7Note: 'Authentic formal Spanish sign-off matching Criterion C.',
      },
    ],
  },

  'spb-5': {
    lang: 'es',
    speechLang: 'es-ES',
    languageLabel: 'Spanish B',
    themeLabel: 'Theme 5 · Cómo compartimos el planeta (Climate & Ethics)',
    grammarFocusTitle: 'ESCAPA Subjunctive Triggers (Antes de que / Siempre y cuando)',
    grammarFocusSummary:
      'Use « antes de que + subjuntivo » and « siempre y cuando + subjuntivo » alongside concrete environmental collocations.',
    phrases: [
      {
        target: 'el desperdicio alimentario',
        pronunciation: 'ehl dehs-pehr-dee-syoh ah-lee-mehn-tah-ryoh',
        english: 'food waste',
        literal: 'food squandering',
        exampleTarget: 'Evitar el desperdicio alimentario ahorra dinero y protege el planeta.',
        exampleEnglish: 'Avoiding food waste saves money and protects the planet.',
        register: 'Neutral',
      },
      {
        target: 'el comercio justo',
        pronunciation: 'ehl koh-mehr-syoh hoos-toh',
        english: 'fair trade',
        literal: 'just commerce',
        exampleTarget: 'El comercio justo garantiza salarios dignos a los agricultores.',
        exampleEnglish: 'Fair trade guarantees dignified wages to farmers.',
        register: 'Formal',
      },
      {
        target: 'ropa de segunda mano',
        pronunciation: 'roh-pah deh seh-goon-dah mah-noh',
        english: 'secondhand clothing',
        literal: 'clothing of second hand',
        exampleTarget: 'Comprar ropa de segunda mano reduce el impacto de la moda rápida.',
        exampleEnglish: 'Buying secondhand clothing reduces the impact of fast fashion.',
        register: 'Neutral',
      },
      {
        target: 'siempre y cuando (+ subjuntivo)',
        pronunciation: 'syehm-preh ee kwahn-doh',
        english: 'provided that / as long as',
        literal: 'always and when',
        exampleTarget: 'La globalización nos enriquece siempre y cuando cuidemos las culturas locales.',
        exampleEnglish: 'Globalization enriches us provided that we care for local cultures.',
        register: 'Formal',
      },
      {
        target: 'En definitiva...',
        pronunciation: 'ehn deh-fee-nee-tee-vah',
        english: 'Ultimately / In conclusion...',
        literal: 'in definitive',
        exampleTarget: 'En definitiva, el cambio exige tanto hábitos diarios como leyes valientes.',
        exampleEnglish: 'Ultimately, change requires both daily habits and bold laws.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'Debemos actuar antes de que ',
        promptAfter: ' demasiado tarde para el clima.',
        englishCue: 'We must act BEFORE IT IS (ser — subjunctive) too late for the climate.',
        options: ['sea', 'es', 'será'],
        correctIndex: 0,
        ruleTip: '« Antes de que » is an ESCAPA trigger — it ALWAYS takes the subjunctive (ser → sea).',
      },
      {
        promptBefore: 'El crecimiento económico es positivo siempre y cuando ',
        promptAfter: ' el medioambiente.',
        englishCue: 'Economic growth is positive PROVIDED THAT it respects (respetar — subjunctive) the environment.',
        options: ['respete', 'respeta', 'respetará'],
        correctIndex: 0,
        ruleTip: '« Siempre y cuando » always triggers the subjunctive (respetar → respete).',
      },
    ],
    modelTitle: 'Ciudades verdes: más allá del reciclaje',
    modelTextType: 'Artículo de opinión (Opinion Article)',
    modelLines: [
      {
        target: '¿Basta con separar la basura en casa para frenar el cambio climático?',
        english: 'Is sorting trash at home enough to slow down climate change?',
        band7Note: 'Direct debate question engages readers immediately.',
      },
      {
        target: 'Aunque los gestos cotidianos crean conciencia, es urgente que las ciudades impulsen proyectos como las superilles de Barcelona o la Ciclovía de Bogotá.',
        english: 'Although daily habits build awareness, it is urgent that cities promote projects like Barcelona’s superblocks or Bogotá’s Ciclovía.',
        band7Note: 'Concrete Hispanic sustainability initiatives + « es urgente que + subjuntivo ».',
      },
      {
        target: 'En definitiva, lograremos un futuro sostenible siempre y cuando unamos acción ciudadana y voluntad política.',
        english: 'Ultimately, we will achieve a sustainable future provided that we unite citizen action and political will.',
        band7Note: 'Band 7 synthesis closer using « siempre y cuando + subjuntivo ».',
      },
    ],
  },

  'spb-6': {
    lang: 'es',
    speechLang: 'es-ES',
    languageLabel: 'Spanish B (HL)',
    themeLabel: 'HL Lit · Comentario literario y Oral Individual',
    grammarFocusTitle: 'Literary Present Tense & Analytical Verbs (HL)',
    grammarFocusSummary:
      'Analyze extracts in the present tense, embed brief Spanish quotes, and zoom out smoothly with « a lo largo de la obra ».',
    phrases: [
      {
        target: 'poner de relieve / destacar',
        pronunciation: 'poh-nehr deh reh-lyeh-veh',
        english: 'to highlight / bring into sharp relief',
        literal: 'to put in relief',
        exampleTarget: 'Este fragmento pone de relieve la soledad del protagonista.',
        exampleEnglish: 'This extract highlights the protagonist’s loneliness.',
        register: 'Formal',
      },
      {
        target: 'el campo semántico de...',
        pronunciation: 'ehl kahm-poh seh-mahn-tee-koh deh',
        english: 'the semantic field of...',
        literal: 'semantic field of',
        exampleTarget: 'Predomina el campo semántico del encierro y el silencio.',
        exampleEnglish: 'The semantic field of confinement and silence dominates.',
        register: 'Formal',
      },
      {
        target: 'a lo largo de la obra',
        pronunciation: 'ah loh lar-goh deh lah oh-brah',
        english: 'throughout the entire work',
        literal: 'along the length of the work',
        exampleTarget: 'A lo largo de la obra, el personaje evoluciona hacia la rebeldía.',
        exampleEnglish: 'Throughout the work, the character evolves toward defiance.',
        register: 'Formal',
      },
      {
        target: 'gira en torno a...',
        pronunciation: 'hee-rah ehn tohr-noh ah',
        english: 'revolves around... (NOT « es sobre »)',
        literal: 'turns around',
        exampleTarget: 'La novela gira en torno a la tensión entre deber y libertad.',
        exampleEnglish: 'The novel revolves around the tension between duty and freedom.',
        register: 'Formal',
      },
    ],
    grammarDrills: [
      {
        promptBefore: 'En este fragmento, la autora ',
        promptAfter: ' la metáfora de la casa cerrada para criticar las normas sociales.',
        englishCue: 'In this extract, the author employs (literary present!) the closed-house metaphor to critique social norms.',
        options: ['emplea', 'empleará', 'había empleado'],
        correctIndex: 0,
        ruleTip: 'Always analyze literary texts in the PRESENT tense (« emplea », « refleja », « denuncia »).',
      },
    ],
    modelTitle: 'Comentario literario oral (HL)',
    modelTextType: 'Exposición oral HL (3–4 min)',
    modelLines: [
      {
        target: 'En este fragmento, el autor emplea el campo semántico del silencio para poner de relieve el conflicto interior del personaje.',
        english: 'In this extract, the author uses the semantic field of silence to highlight the character’s inner conflict.',
        band7Note: 'Literary present tense + precise terminology (« campo semántico », « poner de relieve »).',
      },
      {
        target: 'A lo largo de la obra, este dilema conecta directamente con el tema de la identidad y la libertad personal.',
        english: 'Throughout the work, this dilemma connects directly with the theme of identity and personal freedom.',
        band7Note: 'Smooth extract-to-whole-work zoom and natural transition to IB thematic discussion.',
      },
    ],
  },
};

export function getLanguageCoachPack(topicId?: string): LanguageThemeCoachPack | null {
  if (!topicId) return null;
  if (FRENCH_THEME_PACKS[topicId]) return FRENCH_THEME_PACKS[topicId];
  if (MANDARIN_THEME_PACKS[topicId]) return MANDARIN_THEME_PACKS[topicId];
  if (SPANISH_THEME_PACKS[topicId]) return SPANISH_THEME_PACKS[topicId];

  // Fallback by prefix if ever given a subtopic id like 'frb-1-0'
  const prefixMatch = topicId.match(/^(frb|mnb|spb)-(\d+)/);
  if (prefixMatch) {
    const key = `${prefixMatch[1]}-${prefixMatch[2]}`;
    return FRENCH_THEME_PACKS[key] ?? MANDARIN_THEME_PACKS[key] ?? SPANISH_THEME_PACKS[key] ?? null;
  }
  return null;
}

export function getSpeechLangForTopic(topicId?: string): 'fr-FR' | 'zh-CN' | 'es-ES' | null {
  if (!topicId) return null;
  if (topicId.startsWith('frb-')) return 'fr-FR';
  if (topicId.startsWith('mnb-')) return 'zh-CN';
  if (topicId.startsWith('spb-')) return 'es-ES';
  return null;
}

/**
 * Speaks a French, Mandarin, or Spanish phrase cleanly via browser SpeechSynthesis.
 * Strips parenthetical English/Pinyin notes so the voice speaks pure target language.
 */
export function speakTargetLanguage(
  rawText: string,
  speechLang: 'fr-FR' | 'zh-CN' | 'es-ES',
  slow = false
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    const cleaned =
      speechLang === 'zh-CN'
        ? rawText
            .replace(/\([^)]*\)/g, '')
            .replace(/[a-zA-Z0-9·/:→—–-]+/g, ' ')
            .trim() || rawText.replace(/\([^)]*\)/g, '').trim()
        : rawText.replace(/\([^)]*\)/g, '').trim();

    if (!cleaned) return false;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = speechLang;
    utterance.rate = slow ? 0.72 : 0.96;

    const voices = window.speechSynthesis.getVoices();
    const baseCode = speechLang.slice(0, 2).toLowerCase();
    const match =
      voices.find((v) => v.lang.toLowerCase() === speechLang.toLowerCase()) ??
      voices.find((v) => v.lang.toLowerCase().startsWith(baseCode));
    if (match) utterance.voice = match;

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

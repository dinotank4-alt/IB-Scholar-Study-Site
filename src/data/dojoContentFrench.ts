import type { DojoSubtopicPack } from './dojoContentTypes';

/**
 * Dedicated IB French B teaching packs (Themes 1–5 + HL Literature Theme 6).
 * Every subtopic teaches real French vocabulary (with gender/pronunciation),
 * step-by-step French grammar patterns, bilingual comparisons, real error fixes,
 * and French language practice questions.
 */
export const DOJO_FRENCH_B: Record<string, DojoSubtopicPack> = {
  // ── THEME 1: IDENTITÉS ──
  'frb-1-0': {
    learningObjectives: [
      'Use essential French health & wellness nouns with accurate gender (une alimentation équilibrée, le bien-être, le surmenage).',
      'Give natural, polite lifestyle advice using the conditional (tu devrais / on devrait) and il faut que + subjonctif.',
      'Explain daily habits clearly with reflexive verbs (se détendre, se coucher tôt, s’entraîner) and cause-effect connectors.',
    ],
    keyDefinitions: [
      {
        term: 'une alimentation équilibrée',
        definition: 'A balanced diet (feminine). Example: « Une alimentation équilibrée aide les élèves à rester concentrés. » (A balanced diet helps students stay focused.)',
      },
      {
        term: 'le surmenage / le stress scolaire',
        definition: 'Overwork / academic stress (masculine). Example: « Le surmenage nuit au sommeil et à la santé mentale. » (Overwork harms sleep and mental health.)',
      },
      {
        term: 'se détendre',
        definition: 'To relax / unwind (reflexive verb: je me détends, tu te détends, on se détend). Example: « Le soir, je me détends en marchant sans téléphone. »',
      },
      {
        term: 'la sédentarité',
        definition: 'A sedentary lifestyle (sitting too much). Example: « Pour lutter contre la sédentarité, il faudrait faire trente minutes de sport par jour. »',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Giving Advice Smoothly (3 Levels)',
        expression: 'Basic: Tu dois dormir. → Better: Tu devrais dormir. → Band 7: Il est essentiel que tu dormes (subjonctif).',
        note: 'Use « il faut que / il est essentiel que + subjonctif » once or twice in a wellness blog or advice column to show immediate Band 7 grammar.',
      },
      {
        label: 'Reflexive Daily Habit Pattern',
        expression: 'Subject + me/te/se/nous/vous/se + Verb → « Nous nous couchons plus tôt pour éviter la fatigue. »',
        note: 'In the passé composé, ALL reflexive verbs use être: « Je me suis détendu(e) hier soir. »',
      },
    ],
    comparisonTable: {
      title: 'Upgrading French Health & Lifestyle Sentences',
      headers: ['English Idea', 'Basic French (Band 4)', 'Natural IB French (Band 7)'],
      rows: [
        ['Eat well', 'Il faut bien manger.', 'Il convient d’adopter une alimentation équilibrée et variée.'],
        ['School is stressful', 'L’école est très stressante.', 'La pression scolaire provoque souvent du surmenage chez les jeunes.'],
        ['Take breaks', 'Prends des pauses.', 'Il est indispensable que tu fasses des pauses régulières pour te ressourcer.'],
        ['Too much screen time', 'On regarde trop le téléphone.', 'La surexposition aux écrans perturbe profondément la qualité du sommeil.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « Je suis stressé pour mes examens » or « Il faut que tu dors » (wrong preposition & indicative instead of subjunctive).',
        correction: 'Write « Je suis stressé(e) à cause de mes examens » and « Il faut que tu dormes » (subjonctif présent).',
      },
      {
        mistake: 'Translating "to spend time" literally as « dépenser du temps ».',
        correction: 'Use « passer du temps » for time (dépenser is only for money/energy): « Je passe moins de temps sur les réseaux. »',
      },
    ],
    extraQuestions: [
      {
        question: 'Which French sentence correctly uses the subjunctive to give health advice?',
        options: [
          'Il est essentiel que les élèves fassent des pauses régulières.',
          'Il est essentiel que les élèves font des pauses régulières.',
          'Il est essentiel que les élèves faire des pauses régulières.',
        ],
        correctIndex: 0,
        explanation: '« Il est essentiel que » expresses necessity and triggers the subjonctif présent: faire → ils/elles fassent.',
      },
      {
        question: 'What does « lutter contre la sédentarité » mean in plain English?',
        options: [
          'To fight against a sedentary (inactive) lifestyle',
          'To skip breakfast before exams',
          'To study late into the night',
        ],
        correctIndex: 0,
        explanation: '« Lutter contre » means "to fight against", and « la sédentarité » means an inactive, sitting-heavy lifestyle.',
      },
    ],
  },

  'frb-1-1': {
    learningObjectives: [
      'Express personal values, heritage, and nuanced viewpoints in French using opinion triggers and contrasting connectors.',
      'Discuss real Francophone identity concepts (la laïcité, le bilinguisme au Québec, l’héritage culturel) accurately.',
      'Distinguish when French opinion verbs take the indicative (je pense que) vs. the subjunctive (je ne pense pas que).',
    ],
    keyDefinitions: [
      {
        term: 'le sentiment d’appartenance',
        definition: 'A sense of belonging. Example: « Parler la langue de ses grands-parents renforce le sentiment d’appartenance. »',
      },
      {
        term: 'la laïcité',
        definition: 'French secularism separating religion from public state institutions while protecting freedom of belief.',
      },
      {
        term: 'les valeurs familiales (f. pl.)',
        definition: 'Family values. Example: « Les valeurs familiales évoluent d’une génération à l’autre. »',
      },
      {
        term: 'le patrimoine culturel',
        definition: 'Cultural heritage. Example: « Protéger le français au Québec, c’est préserver un patrimoine culturel vivant. »',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Opinion Trigger Rule (Indicative vs. Subjunctive)',
        expression: 'Je pense que + INDICATIVE (« c’est utile »)  |  Je ne pense pas que + SUBJUNCTIVE (« ce soit utile »)',
        note: 'Affirmative certainty uses the normal indicative; negative doubt (« je ne crois pas que », « je doute que ») switches to the subjonctif.',
      },
      {
        label: 'Nuanced Concession Pattern',
        expression: 'Bien que + subjonctif, ... → « Bien que nos traditions soient anciennes, elles restent pertinentes aujourd’hui. »',
        note: '« Bien que » (although) ALWAYS takes the subjunctive and instantly lifts Criterion A & B.',
      },
    ],
    comparisonTable: {
      title: 'High-Value French Connectors for Identity & Values',
      headers: ['French Connector', 'English Meaning', 'Model Sentence'],
      rows: [
        ['cependant / néanmoins', 'however / nevertheless', 'La mondialisation unit les jeunes ; néanmoins, chacun veut garder ses racines.'],
        ['bien que (+ subj.)', 'although / even though', 'Bien que je vive à l’étranger, je reste fidèle à ma culture.'],
        ['en revanche', 'on the other hand', 'Les aînés valorisent la tradition ; en revanche, les jeunes cherchent l’autonomie.'],
        ['d’une part ... d’autre part', 'on one hand ... on the other hand', 'D’une part, le bilinguisme ouvre des portes ; d’autre part, il enrichit l’identité.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using indicative after « bien que »: « Bien que les traditions sont importantes... »',
        correction: 'Always trigger the subjunctive after « bien que »: « Bien que les traditions soient importantes... »',
      },
      {
        mistake: 'Saying « C’est une personne qui a beaucoup de culture » when meaning multicultural identity.',
        correction: 'Use precise identity terms: « une identité pluriculturelle » or « un héritage bilingue ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Complete the sentence accurately: « Je ne pense pas que la mondialisation ___ toutes nos traditions. »',
        options: ['efface (subjonctif)', 'effacera', 'effaçait'],
        correctIndex: 0,
        explanation: 'Negated « je ne pense pas que » expresses doubt and requires the subjonctif présent (efface).',
      },
      {
        question: 'Which French phrase translates "a sense of belonging" naturally?',
        options: ['le sentiment d’appartenance', 'le sentiment de maison', 'la pensée d’être ensemble'],
        correctIndex: 0,
        explanation: '« Le sentiment d’appartenance » is the exact idiomatic French expression for "sense of belonging".',
      },
    ],
  },

  'frb-1-2': {
    learningObjectives: [
      'Control tu vs. vous consistently across casual blogs, semi-formal magazine articles, and formal French letters.',
      'Recognize Francophone regional vocabulary (Québec, Belgium, Switzerland, West Africa) alongside Metropolitan French.',
      'Discuss youth language (le verlan, les anglicismes, le langage familier) clearly and analytically.',
    ],
    keyDefinitions: [
      {
        term: 'le registre de langue (familier / courant / soutenu)',
        definition: 'Language register: casual (familier, e.g., un truc / bosser), standard (courant, une chose / travailler), formal (soutenu, un élément / œuvrer).',
      },
      {
        term: 'le verlan',
        definition: 'French youth slang formed by inverting syllables (e.g., bizarre → zarbi, fou → ouf, merci → cimer).',
      },
      {
        term: 'un anglicisme',
        definition: 'An English loanword borrowed into French (e.g., le week-end / le streaming; Québec prefers la fin de semaine / la diffusion en continu).',
      },
      {
        term: 'la liberté d’expression',
        definition: 'Freedom of expression. Example: « La mode urbaine offre aux adolescents une véritable liberté d’expression. »',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Tu vs. Vous Register Lock',
        expression: 'Peer / Blog / Diary → tu / ton / ta / tes  |  Official / Principal / Public → vous / votre / vos',
        note: 'Never mix « tu » and « vous » in the same Paper 1 text — check every pronoun and verb ending before submitting.',
      },
      {
        label: '3-Register Vocabulary Ladder',
        expression: 'Familier: « C’est ouf ! » → Courant: « C’est incroyable ! » → Soutenu: « Cela s’avère remarquable. »',
        note: 'Match your vocabulary level to the text type: blogs use courant/warm tone; formal letters use soutenu.',
      },
    ],
    comparisonTable: {
      title: 'Francophone Regional Vocabulary Across the World',
      headers: ['English', 'France (Hexagone)', 'Québec / Belgium / Switzerland'],
      rows: [
        ['Weekend', 'le week-end', 'la fin de semaine (Québec)'],
        ['Email', 'un e-mail / un mail', 'un courriel (Québec / official French)'],
        ['Seventy / Ninety', 'soixante-dix / quatre-vingt-dix', 'septante / nonante (Belgium & Switzerland)'],
        ['Breakfast', 'le petit déjeuner', 'le déjeuner (Québec & Belgium)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Starting a formal email to a mayor with « Salut Monsieur le Maire, tu dois... »',
        correction: 'Use « Monsieur le Maire, » + « vous » throughout + « Je vous prie d’agréer, Monsieur le Maire, mes salutations distinguées. »',
      },
      {
        mistake: 'Using heavy slang (« truc », « mec », « grave ») inside a formal newspaper editorial (une tribune).',
        correction: 'Upgrade to standard/formal equivalents: « un aspect », « un individu », « considérablement ».',
      },
    ],
    extraQuestions: [
      {
        question: 'In Québec French, which word is standard for "email"?',
        options: ['un courriel', 'un texto', 'un billet'],
        correctIndex: 0,
        explanation: '« Un courriel » (courrier électronique) was popularized in Québec and is widely accepted in formal IB French.',
      },
      {
        question: 'Which opening fits a semi-formal French youth magazine article best?',
        options: [
          'Vous vous êtes déjà demandé pourquoi le streetwear fascine notre génération ?',
          'Madame la Directrice, veuillez agréer mes salutations distinguées.',
          'Cher journal, aujourd’hui j’ai acheté un pull.',
        ],
        correctIndex: 0,
        explanation: 'An engaging rhetorical question addressing readers directly fits a lively magazine article.',
      },
    ],
  },

  // ── THEME 2: EXPÉRIENCES ──
  'frb-2-0': {
    learningObjectives: [
      'Contrast passé composé (completed actions) and imparfait (setting, weather, feelings, habits) cleanly in travel narratives.',
      'Use precise sustainable-tourism vocabulary (le tourisme de masse, l’écotourisme, l’empreinte carbone, le dépaysement).',
      'Write balanced travel reviews and proposals weighing economic benefits against environmental strain.',
    ],
    keyDefinitions: [
      {
        term: 'le dépaysement',
        definition: 'A refreshing change of scenery / feeling immersed in a new culture. Example: « Voyager en train offre un vrai dépaysement. »',
      },
      {
        term: 'le tourisme de masse (surtourisme)',
        definition: 'Mass tourism / overtourism that strains local housing, heritage sites, and ecosystems.',
      },
      {
        term: 'l’empreinte carbone (f.)',
        definition: 'Carbon footprint. Example: « Le voyage en train réduit nettement notre empreinte carbone. »',
      },
      {
        term: 's’évader / se ressourcer',
        definition: 'To get away from routine / recharge one’s batteries (reflexive verbs).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Passé Composé vs. Imparfait Golden Rule',
        expression: 'Imparfait = Background movie set (Il faisait beau, nous logions...)  |  Passé Composé = Sudden action (Soudain, nous avons découvert...)',
        note: 'Ask yourself: "Was this setting the scene / a habit (imparfait), or a single completed event (passé composé)?"',
      },
      {
        label: 'DR & MRS VANDERTRAMP (Être Verbs in Passé Composé)',
        expression: 'aller, venir, arriver, partir, entrer, sortir, naître, mourir, rester, tomber, retourner, monter, descendre + ALL reflexives',
        note: 'With être, the past participle agrees with the subject: « Elle est partie », « Nous sommes allés ».',
      },
    ],
    comparisonTable: {
      title: 'Passé Composé vs. Imparfait in Action',
      headers: ['Function', 'French Tense', 'Clear Example'],
      rows: [
        ['Weather, scenery, feelings', 'Imparfait', 'Il pleuvait doucement et les rues étaient calmes.'],
        ['Repeated past habit', 'Imparfait', 'Chaque été, nous passions deux semaines en Bretagne.'],
        ['Specific completed action', 'Passé composé', 'Hier, nous avons visité un écovillage remarquable.'],
        ['Interrupted action', 'Imparfait + Passé composé', 'Je prenais une photo quand le guide nous a appelés.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « J’ai allé en France » (wrong auxiliary) or « Hier, il a fait beau et nous visitons le musée » (mixed tenses).',
        correction: 'Use être with aller (« Je suis allé(e) en France ») and pair imparfait + passé composé (« Hier, il faisait beau et nous avons visité le musée »).',
      },
      {
        mistake: 'Writing « visiter quelqu’un » to mean visiting a person.',
        correction: 'Use « visiter » for PLACES (« visiter Montréal ») and « rendre visite à » for PEOPLE (« rendre visite à ma tante »).',
      },
    ],
    extraQuestions: [
      {
        question: 'Choose the correct tense pair: « Pendant que nous ___ sur la plage, un orage ___ tout à coup. »',
        options: [
          'marchions (imparfait) / a éclaté (passé composé)',
          'avons marché / éclatait',
          'marchons / éclatera',
        ],
        correctIndex: 0,
        explanation: 'Walking was the ongoing background action (imparfait: marchions); the sudden storm broke in (passé composé: a éclaté).',
      },
      {
        question: 'How do you say "I visited my grandmother in Senegal" accurately in French?',
        options: [
          'J’ai rendu visite à ma grand-mère au Sénégal.',
          'J’ai visité ma grand-mère au Sénégal.',
          'Je suis visité ma grand-mère au Sénégal.',
        ],
        correctIndex: 0,
        explanation: 'Always use « rendre visite à » for visiting people; « visiter » is reserved for places and museums.',
      },
    ],
  },

  'frb-2-1': {
    learningObjectives: [
      'Narrate turning points and family traditions using plus-que-parfait (had done) alongside passé composé and imparfait.',
      'Describe Francophone celebrations (le 14 juillet, la Saint-Jean-Baptiste, la Tabaski, le Carnaval) with vivid vocabulary.',
      'Use reflective time markers (avec le recul, dès lors, auparavant) to give personal recounts mature depth.',
    ],
    keyDefinitions: [
      {
        term: 'un rite de passage',
        definition: 'A rite of passage / milestone marking transition into a new stage of life.',
      },
      {
        term: 'avec le recul',
        definition: 'In hindsight / looking back. Example: « Avec le recul, ce voyage m’a appris l’indépendance. »',
      },
      {
        term: 'transmettre une coutume',
        definition: 'To pass down a custom. Example: « Nos grands-parents nous transmettent des recettes précieuses. »',
      },
      {
        term: 'un tournant décisif',
        definition: 'A decisive turning point in someone’s life story.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Plus-que-parfait (The "Past Before the Past")',
        expression: 'imparfait of avoir/être + past participle → « Avant d’arriver à Dakar, je n’avais jamais célébré la Tabaski. »',
        note: 'Using even ONE accurate plus-que-parfait sentence in a story or interview shows clear Band 7 tense mastery.',
      },
      {
        label: 'Reflective Story Timeline',
        expression: 'Autrefois (back then) → Ce jour-là (that day) → Dès lors (from then on) → Avec le recul (looking back)',
        note: 'Time markers turn a flat list of events into a flowing, cohesive narrative.',
      },
    ],
    comparisonTable: {
      title: 'Three Past Tenses Working Together in French',
      headers: ['Timeline Moment', 'French Tense', 'Example'],
      rows: [
        ['Earlier than the story', 'Plus-que-parfait', 'Nous avions préparé le repas toute la matinée.'],
        ['Atmosphere during the event', 'Imparfait', 'Tout le monde riait et la musique résonnait.'],
        ['Main completed milestone', 'Passé composé', 'À minuit, nous avons regardé le feu d’artifice.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using « depuis » with passé composé for an ongoing state: « J’ai habité ici depuis cinq ans. »',
        correction: 'In French, an action still true now uses « depuis » + PRESENT tense: « J’habite ici depuis cinq ans. »',
      },
      {
        mistake: 'Stringing sentences together with « et puis... et puis... et puis... ».',
        correction: 'Replace repetitive « et puis » with « ensuite », « peu après », « soudain », and « finalement ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which sentence correctly translates "Before that evening, I had never tasted Québécois poutine"?',
        options: [
          'Avant ce soir-là, je n’avais jamais goûté la poutine québécoise.',
          'Avant ce soir-là, je n’ai jamais goûté la poutine québécoise.',
          'Avant ce soir-là, je ne goûtais jamais la poutine québécoise.',
        ],
        correctIndex: 0,
        explanation: 'An action occurring prior to another past moment requires the plus-que-parfait (avais goûté).',
      },
      {
        question: 'What does the reflective phrase « avec le recul » mean?',
        options: ['In hindsight / looking back', 'In the future', 'By pure coincidence'],
        correctIndex: 0,
        explanation: '« Avec le recul » introduces mature reflection on how an earlier experience changed you.',
      },
    ],
  },

  'frb-2-2': {
    learningObjectives: [
      'Discuss migration, adaptation, and diaspora life in French using accurate nouns (l’intégration, le déracinement, l’accueil).',
      'Use French relative pronouns (qui, que, dont, où) cleanly to combine choppy sentences into fluid prose.',
      'Read Paper 2 texts carefully for subtle qualifiers (à peine, uniquement, autrefois) and synonyms.',
    ],
    keyDefinitions: [
      {
        term: 'le déracinement',
        definition: 'Uprooting / feeling cut off from one’s homeland. Example: « Le déracinement rend les premiers mois difficiles. »',
      },
      {
        term: 'l’intégration (f.) vs. l’assimilation (f.)',
        definition: 'Integration (joining society while keeping heritage) vs. assimilation (erasing original cultural identity).',
      },
      {
        term: 'la barrière linguistique',
        definition: 'The language barrier faced by newcomers.',
      },
      {
        term: 'l’enrichissement mutuel (m.)',
        definition: 'Mutual enrichment between host communities and newcomers.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Relative Pronoun Cheat Sheet (qui / que / dont / où)',
        expression: 'qui = subject (« la ville qui m’accueille ») · que = object (« la langue que j’apprends ») · dont = of which (« le pays dont je parle ») · où = where/when',
        note: 'Using « dont » accurately (after parler de, rêver de, avoir besoin de) is an instant Band 7 signal.',
      },
    ],
    comparisonTable: {
      title: 'Linking Two Short French Sentences With Relative Pronouns',
      headers: ['Pronoun', 'Replaces', 'Band 7 French Example'],
      rows: [
        ['qui', 'Subject (followed by verb)', 'Les migrants qui arrivent à Montréal suivent des cours de français.'],
        ['que / qu’', 'Direct object (followed by subject)', 'La cuisine qu’ils partagent enrichit tout le quartier.'],
        ['dont', 'de + noun (parler de, être fier de)', 'C’est un héritage dont notre famille est très fière.'],
        ['où', 'Place or time', 'Le quartier où j’ai grandi rassemble dix cultures différentes.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « Le pays que je viens » or « La culture que je suis fier ».',
        correction: 'Because venir de and être fier de use « de », use « dont »: « La culture dont je suis fier(ère) ».',
      },
      {
        mistake: 'Confusing « quitter » (needs a direct object: quitter son pays) with « partir » (partir de son pays).',
        correction: 'Say « Il a quitté son pays natal » OR « Il est parti de son pays natal ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Fill in the right French relative pronoun: « C’est une tradition familiale ___ je suis particulièrement fier. »',
        options: ['dont', 'que', 'qui'],
        correctIndex: 0,
        explanation: 'Because the phrase is « être fier DE quelque chose », the required pronoun is « dont ».',
      },
      {
        question: 'Which sentence is grammatically accurate in French?',
        options: [
          'Elle a quitté sa ville natale pour étudier à Lyon.',
          'Elle a parti sa ville natale pour étudier à Lyon.',
          'Elle a quitté de sa ville natale pour étudier à Lyon.',
        ],
        correctIndex: 0,
        explanation: '« Quitter » takes a direct object with NO preposition (« quitter sa ville »).',
      },
    ],
  },

  // ── THEME 3: INGÉNIOSITÉ HUMAINE ──
  'frb-3-0': {
    learningObjectives: [
      'Review Francophone cinema, bande dessinée, music, and architecture using specialized critical terms (le réalisateur, la mise en scène, la bande-son).',
      'Balance praise and critique smoothly using concessive structures (certes... mais..., malgré + noun).',
      'Avoid retelling the plot by analyzing artistic impact and cultural themes directly in French.',
    ],
    keyDefinitions: [
      {
        term: 'le réalisateur / la réalisatrice',
        definition: 'Film director (never « le directeur »!). Example: « La réalisatrice filme la banlieue avec tendresse. »',
      },
      {
        term: 'la mise en scène',
        definition: 'Staging, framing, and visual direction of a film or play.',
      },
      {
        term: 'la bande dessinée (la BD)',
        definition: 'Franco-Belgian graphic novel / comic art ("le neuvième art" — the ninth art).',
      },
      {
        term: 'bouleversant(e) / captivant(e)',
        definition: 'Deeply moving / captivating — high-band review adjectives replacing « bon » or « intéressant ».',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Balanced French Review Formula',
        expression: 'Certes, [minor weakness], mais [major strength] → « Certes, le rythme est parfois lent, mais le jeu des acteurs est bouleversant. »',
        note: '« Certes ... mais ... » creates instant sophisticated critical balance in a critique de film.',
      },
      {
        label: 'Malgré vs. Bien que',
        expression: 'Malgré + NOUN (« Malgré quelques longueurs... »)  |  Bien que + SUBJUNCTIVE (« Bien que le film soit long... »)',
        note: 'Never write « malgré que » in formal IB French — use « malgré + noun » or « bien que + subjonctif ».',
      },
    ],
    comparisonTable: {
      title: 'Upgrading French Film & Art Review Vocabulary',
      headers: ['Avoid (Basic)', 'Use Instead (Band 7)', 'English Meaning'],
      rows: [
        ['un bon film', 'un chef-d’œuvre captivant', 'a captivating masterpiece'],
        ['la musique est bien', 'la bande-son renforce l’émotion', 'the soundtrack heightens the emotion'],
        ['l’histoire parle de...', 'le scénario aborde avec finesse...', 'the screenplay explores sensitively...'],
        ['je recommande ce film', 'ce film mérite vivement d’être vu', 'this film thoroughly deserves to be seen'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using false friends: « le directeur » (school principal/manager) instead of « le réalisateur » (film director), or « la librairie » (bookshop) instead of « la bibliothèque » (library).',
        correction: 'Use « le réalisateur / la réalisatrice » for filmmakers and « le scénario » for the script.',
      },
      {
        mistake: 'Writing « Malgré que le film est triste... ».',
        correction: 'Write « Malgré sa tristesse » (malgré + noun) OR « Bien que le film soit triste » (bien que + subjonctif).',
      },
    ],
    extraQuestions: [
      {
        question: 'Which French word correctly means "film director"?',
        options: ['le réalisateur / la réalisatrice', 'le directeur', 'le libraire'],
        correctIndex: 0,
        explanation: '« Le directeur » is a school principal or company director; a movie director is « le réalisateur / la réalisatrice ».',
      },
      {
        question: 'Which sentence uses « malgré » correctly?',
        options: [
          'Malgré un budget modeste, ce documentaire émeut le public.',
          'Malgré que le budget est modeste, ce documentaire émeut.',
          'Malgré de son budget modeste, ce documentaire émeut.',
        ],
        correctIndex: 0,
        explanation: '« Malgré » is followed directly by a noun phrase with no « de » and no « que ».',
      },
    ],
  },

  'frb-3-1': {
    learningObjectives: [
      'Debate social media, algorithms, and fake news in French using precise media vocabulary (la désinformation, l’esprit critique, les algorithmes).',
      'Craft persuasive French speeches using direct spoken address (Chers parents, Chers camarades) and rhetorical questions.',
      'Use French object pronouns (y, en) cleanly to avoid clumsy noun repetition.',
    ],
    keyDefinitions: [
      {
        term: 'l’esprit critique (m.)',
        definition: 'Critical thinking. Example: « Développer l’esprit critique permet de vérifier ses sources en ligne. »',
      },
      {
        term: 'la désinformation / les infox (f. pl.)',
        definition: 'Disinformation / fake news (official French equivalent of fake news).',
      },
      {
        term: 'vérifier ses sources',
        definition: 'To fact-check / verify one’s sources.',
      },
      {
        term: 'la dépendance aux écrans',
        definition: 'Screen addiction / over-reliance on digital devices.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Pronouns Y & EN (Zero-Repetition Hack)',
        expression: 'y replaces à + thing (« J’y passe deux heures » = on social media)  |  en replaces de + thing (« On en parle souvent » = about fake news)',
        note: 'Slipping one accurate « y » or « en » before the verb makes your French sound genuinely idiomatic.',
      },
      {
        label: 'Persuasive Speech Hook',
        expression: '« Mesdames, Messieurs, chers parents, imaginez un instant un monde où... »',
        note: 'Keep speaking directly to the live audience (« vous », « nous tous ») in every paragraph of a speech.',
      },
    ],
    comparisonTable: {
      title: 'Pronouns Y and EN Made Easy',
      headers: ['Original Phrase', 'With Pronoun', 'English Meaning'],
      rows: [
        ['Je réfléchis à ce problème.', 'J’y réfléchis.', 'I am thinking about it.'],
        ['Nous passons trop de temps sur TikTok.', 'Nous y passons trop de temps.', 'We spend too much time there/on it.'],
        ['On parle souvent de la désinformation.', 'On en parle souvent.', 'People often talk about it.'],
        ['Il faut éviter les abus.', 'Il faut en éviter les abus.', 'We must avoid its abuses.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Translating "actually" as « actuellement » (which actually means "currently / nowadays"!).',
        correction: 'Use « en fait » or « en réalité » for "actually"; save « actuellement » for "currently".',
      },
      {
        mistake: 'Placing « y » or « en » AFTER the verb instead of BEFORE the verb (« Je passe y du temps »).',
        correction: 'Place « y / en » directly BEFORE the conjugated verb (or infinitive): « J’y passe du temps » / « Je vais en parler ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Replace the underlined phrase cleanly: « Les jeunes s’intéressent beaucoup aux réseaux sociaux → Les jeunes s’___ intéressent beaucoup. »',
        options: ['y', 'en', 'les'],
        correctIndex: 0,
        explanation: 'Because « s’intéresser À quelque chose » uses the preposition à, « y » replaces « aux réseaux sociaux ».',
      },
      {
        question: 'What does the French false friend « actuellement » really mean?',
        options: ['Currently / at present', 'Actually / in fact', 'Rarely'],
        correctIndex: 0,
        explanation: '« Actuellement » means "currently"; to say "actually", use « en fait ».',
      },
    ],
  },

  'frb-3-2': {
    learningObjectives: [
      'Debate AI, automation, and data privacy in French using future tense and hypothetical si-clauses.',
      'Structure a formal French proposal (une proposition / un rapport) with objective headings and courteous formal register.',
      'Use precise ethics vocabulary (la vie privée, la transparence, encadrer l’IA, le progrès technique).',
    ],
    keyDefinitions: [
      {
        term: 'la protection de la vie privée',
        definition: 'Protection of personal privacy. Example: « La collecte de données menace la protection de la vie privée. »',
      },
      {
        term: 'encadrer une technologie',
        definition: 'To regulate / set ethical guardrails for a technology.',
      },
      {
        term: 'les données personnelles (f. pl.)',
        definition: 'Personal data. Example: « Les plateformes doivent respecter nos données personnelles. »',
      },
      {
        term: 'à double tranchant',
        definition: 'Double-edged (idiom). Example: « L’intelligence artificielle est une arme à double tranchant. »',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Hypothetical Si-Clause (Band 7 Power Structure)',
        expression: 'Si + IMPARFAIT → CONDITIONNEL PRÉSENT → « Si les écoles encadraient l’IA, les élèves apprendraient à l’utiliser de façon éthique. »',
        note: 'NEVER put the conditional right after « si »! Keep the pattern strict: Si + imparfait, conditionnel.',
      },
      {
        label: 'Polite Proposal Openings',
        expression: '« Objet : Proposition de charte numérique » · « Nous recommandons vivement de... »',
        note: 'Use « nous recommandons de + infinitif » or « il serait judicieux de + infinitif » for courteous formal recommendations.',
      },
    ],
    comparisonTable: {
      title: 'French Si-Clause Patterns at a Glance',
      headers: ['Likelihood', 'Exact Pattern', 'French Example'],
      rows: [
        ['Likely future', 'Si + présent → futur simple', 'Si nous vérifions les algorithmes, nous éviterons les biais.'],
        ['Hypothetical ("If... would...")', 'Si + imparfait → conditionnel', 'Si l’IA remplaçait ces tâches, nous gagnerions du temps.'],
        ['Past regret ("If had... would have")', 'Si + plus-que-parfait → cond. passé', 'Si l’entreprise avait protégé les données, la fuite n’aurait pas eu lieu.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « Si nous aurions plus de règles, ce serait mieux » (putting conditional directly after « si »).',
        correction: 'Use imparfait after « si »: « Si nous avions plus de règles, ce serait mieux. »',
      },
      {
        mistake: 'Writing « la technologie est bon » (gender disagreement: technologie is feminine).',
        correction: 'Match feminine gender: « la technologie est utile / prometteuse / dangereuse ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which French hypothetical si-clause is 100% grammatically accurate?',
        options: [
          'Si le lycée créait un atelier sur l’IA, les élèves comprendraient mieux ses limites.',
          'Si le lycée créerait un atelier sur l’IA, les élèves comprendraient mieux ses limites.',
          'Si le lycée crée un atelier sur l’IA, les élèves comprendraient mieux ses limites.',
        ],
        correctIndex: 0,
        explanation: 'Hypothetical "If X happened, Y would happen" strictly pairs « Si + imparfait (créait) → conditionnel (comprendraient) ».',
      },
      {
        question: 'What does the idiom « une arme à double tranchant » mean?',
        options: ['A double-edged sword (having both benefits and risks)', 'A broken computer', 'A harmless invention'],
        correctIndex: 0,
        explanation: 'It is a classic natural French idiom for weighing pros and cons of technology.',
      },
    ],
  },

  // ── THEME 4: ORGANISATION SOCIALE ──
  'frb-4-0': {
    learningObjectives: [
      'Discuss family ties, volunteering, and community life in French using accurate civic vocabulary (le bénévolat, la solidarité, le lien intergénérationnel).',
      'Use persuasive imperatives (Rejoignez-nous ! Participez !) and inviting questions for brochures and flyers.',
      'Compare nuclear and extended families naturally across Francophone communities.',
    ],
    keyDefinitions: [
      {
        term: 'le bénévolat / un(e) bénévole',
        definition: 'Volunteering / a volunteer. Example: « Le bénévolat renforce la cohésion du quartier. »',
      },
      {
        term: 'le lien intergénérationnel',
        definition: 'Intergenerational bond linking youth and older generations.',
      },
      {
        term: 'l’isolement social (m.)',
        definition: 'Social isolation / loneliness in modern cities.',
      },
      {
        term: 's’engager pour une cause',
        definition: 'To get actively involved / commit to a social cause.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'French Brochure Persuasion Toolkit',
        expression: 'Catchy Slogan + Impératif (« Rejoignez notre association ! ») + « Envie d’agir ? » + Practical Info (Quand ? Où ? Contact)',
        note: 'Short, punchy headings and direct « vous » imperatives make a French brochure look unmistakably authentic.',
      },
    ],
    comparisonTable: {
      title: 'French Impératif for Invitations & Brochures',
      headers: ['Verb', 'Friendly Peer (tu)', 'Public / Brochure (vous)', 'Inclusive (nous)'],
      rows: [
        ['participer', 'Participe ! (no -s!)', 'Participez !', 'Participons !'],
        ['rejoindre', 'Rejoins-nous !', 'Rejoignez-nous !', 'Rejoignons le projet !'],
        ['s’engager', 'Engage-toi !', 'Engagez-vous !', 'Engageons-nous !'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Keeping the final « -s » on -er verbs in the tu imperative (« Participes ! »).',
        correction: 'Drop the final -s for -er verbs with tu: « Participe ! », « Viens aider ! » (for brochures addressing many people, use « Participez ! »).',
      },
      {
        mistake: 'Confusing « le bénévolat » (volunteering) with « la volonté » (willpower).',
        correction: 'Say « faire du bénévolat » (to volunteer) and « être bénévole » (to be a volunteer).',
      },
    ],
    extraQuestions: [
      {
        question: 'Which imperative fits a community brochure inviting students to join a volunteer club?',
        options: [
          'Rejoignez-nous dès samedi pour aider les personnes âgées !',
          'Rejoindre nous samedi !',
          'Vous rejoindriez samedi !',
        ],
        correctIndex: 0,
        explanation: 'The vous imperative « Rejoignez-nous ! » is crisp, welcoming, and idiomatic for a brochure.',
      },
      {
        question: 'What does « lutter contre l’isolement social » mean?',
        options: ['To combat social isolation/loneliness', 'To close neighborhood libraries', 'To work from home'],
        correctIndex: 0,
        explanation: '« L’isolement social » refers to loneliness and social disconnection.',
      },
    ],
  },

  'frb-4-1': {
    learningObjectives: [
      'Write polished formal French letters and emails (courriel formel / lettre de motivation) with exact salutations and closings.',
      'Discuss education, internships, and modern work life using precise vocabulary (un stage, l’épanouissement, le télétravail).',
      'Make courteous formal requests using conditionnel de politesse (Je souhaiterais / Pourriez-vous).',
    ],
    keyDefinitions: [
      {
        term: 'un stage / un(e) stagiaire',
        definition: 'An internship / intern (never « une internshipe »!). Example: « Je postule pour un stage d’été. »',
      },
      {
        term: 'le télétravail',
        definition: 'Remote work / working from home.',
      },
      {
        term: 'l’égalité des chances (f.)',
        definition: 'Equal opportunity in education and employment.',
      },
      {
        term: 'Veuillez agréer...',
        definition: 'Formal French closing formula: « Veuillez agréer, Madame la Directrice, l’expression de mes salutations distinguées. »',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Polite Formal Request (Conditionnel de Politesse)',
        expression: 'Je souhaiterais + infinitif  ·  Je vous serais reconnaissant(e) de bien vouloir + infinitif',
        note: 'Replacing blunt « Je veux » with « Je souhaiterais » immediately lifts formal register to Band 7.',
      },
      {
        label: 'Formal French Email Blueprint',
        expression: 'Objet : Candidature... → Madame, Monsieur, → Par la présente, je souhaite... → Je reste à votre disposition... → Cordialement / Salutations distinguées',
        note: 'Mirror the exact opening title inside the closing line (« Madame la Directrice »).',
      },
    ],
    comparisonTable: {
      title: 'Upgrading Informal French Into Formal Workplace French',
      headers: ['Too Casual', 'Formal IB French (Band 7)', 'English Meaning'],
      rows: [
        ['Je veux ce job.', 'Je souhaiterais présenter ma candidature à ce poste.', 'I would like to apply for this position.'],
        ['Écrivez-moi vite.', 'Dans l’attente de votre réponse, je reste à votre entière disposition.', 'I look forward to your reply and remain at your disposal.'],
        ['Salut Madame,', 'Madame la Directrice,', 'Dear Director,'],
        ['Merci beaucoup, à bientôt', 'Je vous prie d’agréer, Madame, mes salutations distinguées.', 'Yours sincerely,'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using « Cher/Chère » with a stranger in a formal French job letter (« Chère Madame la Directrice »).',
        correction: 'In formal French, omit « Cher/Chère » for officials/strangers — write simply « Madame la Directrice, » or « Monsieur le Maire, ».',
      },
      {
        mistake: 'Translating "to apply for a job" as « appliquer pour un travail ».',
        correction: 'Use « postuler à un poste / un stage » or « poser sa candidature ».',
      },
    ],
    extraQuestions: [
      {
        question: 'How do you say "I would like to apply for an internship" in formal French?',
        options: [
          'Je souhaiterais postuler à un stage.',
          'Je veux appliquer pour un stage.',
          'J’applique à une interne.',
        ],
        correctIndex: 0,
        explanation: '« Je souhaiterais » (polite conditional) + « postuler à un stage » is natural, formal French.',
      },
      {
        question: 'Which salutation is most authentic for a formal French letter to a city mayor you do not know personally?',
        options: ['Monsieur le Maire,', 'Cher Monsieur le Maire,', 'Salut le Maire,'],
        correctIndex: 0,
        explanation: 'Formal French business/official letters drop « Cher » and address the title directly.',
      },
    ],
  },

  'frb-4-2': {
    learningObjectives: [
      'Argue civic rights, public policy, and youth engagement in French using authoritative public-discourse vocabulary.',
      'Write a persuasive open letter (une lettre ouverte) that anticipates and respectfully refutes a counterargument.',
      'Connect ideas with advanced logical connectors (par conséquent, en outre, quant à, afin que + subj.).',
    ],
    keyDefinitions: [
      {
        term: 'la citoyenneté active',
        definition: 'Active citizenship — participating constructively in civic life and local decisions.',
      },
      {
        term: 'sensibiliser le public',
        definition: 'To raise public awareness. Example: « Cette campagne vise à sensibiliser les citoyens à la sécurité routière. »',
      },
      {
        term: 'une lettre ouverte',
        definition: 'An open letter addressed to a leader yet published for the public to rally civic support.',
      },
      {
        term: 'afin que (+ subjonctif) / afin de (+ infinitif)',
        definition: 'In order that / in order to — high-register purpose connectors.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Counterargument + Rebuttal Frame',
        expression: 'Certains affirment que [objection] ; toutefois, force est de constater que [your evidence].',
        note: 'Anticipating an objection respectfully in French proves Band 7 argumentative maturity.',
      },
      {
        label: 'Afin de vs. Afin que (Purpose Rule)',
        expression: 'Same subject → afin de + infinitive (« Nous agissons afin de protéger... »)  |  Different subjects → afin que + subjonctif (« Agissons afin que les jeunes puissent... »)',
        note: 'Using « afin que + subjonctif » cleanly when subjects change is classic Band 7 syntax.',
      },
    ],
    comparisonTable: {
      title: 'Logical Connectors for Civic Essays & Open Letters',
      headers: ['Function', 'French Connector', 'Meaning'],
      rows: [
        ['Adding an argument', 'en outre / de plus', 'furthermore / moreover'],
        ['Showing consequence', 'par conséquent / dès lors', 'consequently / therefore'],
        ['Introducing contrast', 'toutefois / or', 'however / yet'],
        ['Concluding cleanly', 'en somme / en définitive', 'ultimately / in sum'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using « afin que » when both clauses have the same subject (« Je viens afin que je puisse aider »).',
        correction: 'When both subjects are identical, use « afin de + infinitif »: « Je viens afin de pouvoir aider ».',
      },
      {
        mistake: 'Translating "to raise awareness" literally as « lever la conscience ».',
        correction: 'Always use « sensibiliser [quelqu’un] à [un problème] ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Choose the right purpose structure: « La mairie aménage des pistes cyclables ___ les élèves puissent rouler en sécurité. »',
        options: ['afin que', 'afin de', 'parce que'],
        correctIndex: 0,
        explanation: 'The two clauses have DIFFERENT subjects (la mairie vs. les élèves), so « afin que + subjonctif (puissent) » is required.',
      },
      {
        question: 'Which French verb phrase means "to raise public awareness about a problem"?',
        options: ['sensibiliser le public à un problème', 'monter l’attention du public', 'éveiller les gens sur'],
        correctIndex: 0,
        explanation: '« Sensibiliser quelqu’un à quelque chose » is the exact idiomatic French expression.',
      },
    ],
  },

  // ── THEME 5: PARTAGE DE LA PLANÈTE ──
  'frb-5-0': {
    learningObjectives: [
      'Discuss climate action, biodiversity, and green cities in French with concrete environmental vocabulary.',
      'Combine necessity triggers (il est urgent que + subjonctif) with concrete Francophone urban examples (Paris, Montréal, Suisse).',
      'Weigh individual daily gestures (les écogestes) against binding public policy clearly.',
    ],
    keyDefinitions: [
      {
        term: 'le réchauffement climatique',
        definition: 'Global warming / climate change (also « le dérèglement climatique »).',
      },
      {
        term: 'les énergies renouvelables (f. pl.)',
        definition: 'Renewable energies (solar, wind, hydroelectric).',
      },
      {
        term: 'les écogestes (m. pl.)',
        definition: 'Everyday eco-friendly habits (sorting waste, biking, cutting food waste).',
      },
      {
        term: 'le développement durable',
        definition: 'Sustainable development balancing economy, society, and ecology.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Urgency & Environmental Action Formula',
        expression: 'Il est urgent que + subjonctif → « Il est urgent que les gouvernements investissent dans les transports en commun. »',
        note: 'Pair « les écogestes quotidiens » with « des politiques publiques ambitieuses » for instant Criterion B balance.',
      },
    ],
    comparisonTable: {
      title: 'Concrete Environmental Vocabulary in French',
      headers: ['English', 'French Term', 'Example Phrase'],
      rows: [
        ['Waste sorting', 'le tri sélectif', 'Pratiquer le tri sélectif au lycée'],
        ['Public transit', 'les transports en commun', 'Privilégier les transports en commun'],
        ['Food waste', 'le gaspillage alimentaire', 'Réduire le gaspillage alimentaire à la cantine'],
        ['Greenhouse gases', 'les gaz à effet de serre', 'Limiter les émissions de gaz à effet de serre'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « sauver la nature » repeatedly in every paragraph.',
        correction: 'Use concrete verbs: « préserver la biodiversité », « réduire notre empreinte carbone », « favoriser la transition écologique ».',
      },
      {
        mistake: 'Forgetting plural agreement with « les énergies renouvelables » (« les énergies renouvelable »).',
        correction: 'Always add -s to plural adjectives: « les énergies renouvelables sont indispensables ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which French phrase accurately means "food waste"?',
        options: ['le gaspillage alimentaire', 'la nourriture cassée', 'les déchets de cuisine'],
        correctIndex: 0,
        explanation: '« Le gaspillage alimentaire » is the standard French term for food waste.',
      },
      {
        question: 'Complete accurately: « Il est urgent que nous ___ nos émissions de carbone. »',
        options: ['réduisions (subjonctif)', 'réduisons', 'réduirons'],
        correctIndex: 0,
        explanation: '« Il est urgent que » triggers the subjonctif présent: nous réduisions.',
      },
    ],
  },

  'frb-5-1': {
    learningObjectives: [
      'Debate fast fashion, fair trade, and equality in French using authentic ethical-consumption vocabulary.',
      'Use « avant que + subjonctif » and « sans que + subjonctif » to express urgency and accountability.',
      'Craft lively spoken French for a youth podcast or editorial while respecting IB word-count windows.',
    ],
    keyDefinitions: [
      {
        term: 'le commerce équitable',
        definition: 'Fair trade ensuring fair pay and safe conditions for producers.',
      },
      {
        term: 'la mode éphémère (la fast fashion)',
        definition: 'Fast fashion — rapid low-cost clothing production with high social and ecological costs.',
      },
      {
        term: 'l’écoblanchiment (m.) / le greenwashing',
        definition: 'Greenwashing — misleading eco-claims used by brands to look sustainable.',
      },
      {
        term: 'consommer de manière responsable',
        definition: 'To consume responsibly (buying secondhand « de seconde main », repairing, choosing ethical brands).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Accountability & Urgency Triggers',
        expression: 'Avant que + subjonctif (« Avant qu’il ne soit trop tard... »)  |  Sans + infinitive (« Acheter sans réfléchir »)',
        note: 'Remember: « avant de + infinitif » for same subject, « avant que + subjonctif » for different subjects!',
      },
    ],
    comparisonTable: {
      title: 'Talking About Ethical Consumption in Natural French',
      headers: ['Topic', 'High-Band French Phrase', 'English Meaning'],
      rows: [
        ['Thrift / Secondhand', 'acheter des vêtements de seconde main', 'to buy secondhand clothes'],
        ['Budget reality', 'les produits éthiques restent souvent coûteux', 'ethical products often remain pricey'],
        ['Transparency', 'exiger plus de transparence des marques', 'to demand more brand transparency'],
        ['Fairness', 'garantir des conditions de travail dignes', 'to guarantee dignified working conditions'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « avant que acheter » (mixing avant que with an infinitive).',
        correction: 'Use « avant d’acheter » (before buying) when there is no new subject.',
      },
      {
        mistake: 'Confusing « consommer » (to consume/buy) with « résumer » (to summarize).',
        correction: 'Use « un consommateur / une consommatrice » (consumer) and « la surconsommation » (overconsumption).',
      },
    ],
    extraQuestions: [
      {
        question: 'Which phrase means "before buying a new garment" correctly in French?',
        options: [
          'avant d’acheter un nouveau vêtement',
          'avant que acheter un nouveau vêtement',
          'avant à acheter un nouveau vêtement',
        ],
        correctIndex: 0,
        explanation: '« Avant de + infinitif » is used before a verb with no change of subject.',
      },
      {
        question: 'What is « le commerce équitable »?',
        options: ['Fair trade', 'Online shopping', 'Discount retail'],
        correctIndex: 0,
        explanation: '« Le commerce équitable » guarantees fair compensation and ethical production.',
      },
    ],
  },

  'frb-5-2': {
    learningObjectives: [
      'Analyze globalization, cultural diversity, and international solidarity across the Francophonie in French.',
      'Use nuanced synthesis phrases (en fin de compte, tout bien considéré) to conclude formal IB essays powerfully.',
      'Compare cultural exchange versus cultural homogenization with concrete examples.',
    ],
    keyDefinitions: [
      {
        term: 'la mondialisation',
        definition: 'Globalization — global economic, digital, and cultural interconnectedness.',
      },
      {
        term: 'la diversité culturelle',
        definition: 'Cultural diversity — preserving varied languages, arts, and local customs worldwide.',
      },
      {
        term: 'l’uniformisation culturelle (f.)',
        definition: 'Cultural homogenization — local traditions blending into one uniform global consumer model.',
      },
      {
        term: 'la solidarité internationale',
        definition: 'International solidarity and cross-border cooperation.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Strong French Essay Conclusion Frame',
        expression: 'En définitive, [balanced synthesis] ; il nous appartient donc de [forward-looking action].',
        note: 'Avoid abrupt endings — a two-sentence balanced synthesis secures top Criterion B & C marks.',
      },
    ],
    comparisonTable: {
      title: 'Weighing Globalization in French',
      headers: ['Angle', 'Natural French Expression', 'English Meaning'],
      rows: [
        ['Opportunity', 'favoriser les échanges interculturels', 'to foster intercultural exchange'],
        ['Risk', 'menacer les langues régionales et locales', 'to threaten regional and local languages'],
        ['Balance', 'concilier ouverture sur le monde et ancrage local', 'to balance global openness with local roots'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Starting a conclusion with « En conclusion, je pense que c’est bon et mauvais. »',
        correction: 'Use « En définitive, la mondialisation constitue une chance à condition de protéger la diversité culturelle. »',
      },
      {
        mistake: 'Writing « la globalisation » instead of standard French « la mondialisation ».',
        correction: 'Always prefer « la mondialisation » in IB French.',
      },
    ],
    extraQuestions: [
      {
        question: 'What is the preferred standard French word for "globalization"?',
        options: ['la mondialisation', 'la planétisation', 'la globalité'],
        correctIndex: 0,
        explanation: '« La mondialisation » is the standard Francophone term used across IB exams and Francophone media.',
      },
      {
        question: 'Which phrase best expresses "balancing global openness with local roots"?',
        options: [
          'concilier ouverture sur le monde et ancrage local',
          'fermer les frontières pour toujours',
          'oublier sa culture locale',
        ],
        correctIndex: 0,
        explanation: '« Concilier X et Y » (to reconcile/balance X and Y) is a high-band French analytical verb.',
      },
    ],
  },

  // ── THEME 6: HL LITERATURE ──
  'frb-6-0': {
    learningObjectives: [
      'Analyze a 300-word French literary extract using precise analytical verbs (souligner, évoquer, mettre en lumière, révéler).',
      'Embed short French quotations seamlessly instead of summarizing the chapter’s plot.',
      'Identify narrative voice, tone, and imagery cleanly in spoken French for the HL Individual Oral.',
    ],
    keyDefinitions: [
      {
        term: 'le champ lexical',
        definition: 'Lexical / semantic field — a cluster of related words building mood (e.g., « le champ lexical de la solitude »).',
      },
      {
        term: 'le narrateur / le point de vue',
        definition: 'The narrator and perspective (interne = character’s inner thoughts; externe; omniscient).',
      },
      {
        term: 'mettre en lumière / souligner',
        definition: 'To highlight / underscore — analytical verbs that replace weak « montrer » (to show).',
      },
      {
        term: 'l’extrait (m.)',
        definition: 'The literary extract. Example: « Cet extrait révèle le dilemme moral du protagoniste. »',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'HL Literary Micro-Analysis Chain (French)',
        expression: 'L’auteur utilise [procédé], comme le montre « [courte citation] », ce qui souligne [effet/thème].',
        note: 'Quote 2–5 French words directly from the extract, name the technique, and tie it straight to the character’s emotion or theme.',
      },
    ],
    comparisonTable: {
      title: 'Upgrading Literary Analysis Verbs in French (HL)',
      headers: ['Weak Verb', 'Band 7 Analytical Verb', 'Example in Oral'],
      rows: [
        ['L’auteur dit que...', 'L’auteur suggère / dénonce...', 'Camus dénonce l’absurdité des conventions sociales.'],
        ['Ça montre que...', 'Cela met en lumière / révèle...', 'Ce contraste révèle l’isolement intérieur du narrateur.'],
        ['Il y a des mots tristes', 'Le champ lexical de la mélancolie domine', 'Le champ lexical de l’exil traduit sa nostalgie.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Confusing « l’auteur » (the writer) with « le narrateur » (the fictional voice telling the story).',
        correction: 'Say « le narrateur exprime... » for the story voice, and « l’auteur choisit ce procédé pour... » for artistic craft.',
      },
      {
        mistake: 'Retelling the whole novel in passé composé instead of analyzing the extract in present tense.',
        correction: 'Always analyze literary texts in the PRESENT tense (« le présent de narration »): « Dans ce passage, le personnage hésite... ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which verb tense should you use when analyzing a French literary extract in the HL Individual Oral?',
        options: ['The present tense (le présent)', 'The future tense', 'The pluperfect exclusively'],
        correctIndex: 0,
        explanation: 'Literary analysis in French uses the present tense (« Dans cet extrait, le personnage ressent... »).',
      },
      {
        question: 'What does « le champ lexical de l’exil » refer to?',
        options: [
          'A group of words in the extract associated with exile and separation',
          'The bibliography at the back of the novel',
          'The author’s hometown',
        ],
        correctIndex: 0,
        explanation: '« Le champ lexical » is a semantic field of thematically linked words.',
      },
    ],
  },

  'frb-6-1': {
    learningObjectives: [
      'Connect character dilemmas in a Francophone work to wider social and cultural themes cleanly in French.',
      'Zoom out smoothly from the 300-word extract to the whole novel (dans l’ensemble du roman).',
      'Use nuanced psychological adjectives (déchiré, résigné, lucide, révolté) to describe character evolution.',
    ],
    keyDefinitions: [
      {
        term: 'un dilemme moral / intérieur',
        definition: 'An inner or moral dilemma torn between two conflicting loyalties.',
      },
      {
        term: 'à l’échelle de l’œuvre',
        definition: 'Across the whole work — ideal zoom-out transition phrase during the HL Oral.',
      },
      {
        term: 'déchiré(e) entre ... et ...',
        definition: 'Torn between X and Y (e.g., « déchirée entre la tradition familiale et son désir d’émancipation »).',
      },
      {
        term: 'le contexte socioculturel',
        definition: 'The social and cultural backdrop shaping the characters’ choices.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Extract-to-Whole-Work Zoom Phrase',
        expression: '« Ce passage constitue un moment clé, car à l’échelle de l’œuvre, il annonce... »',
        note: 'Spend ~2.5 minutes analyzing the extract closely and ~1 minute zooming out to the whole novel and Francophone context.',
      },
    ],
    comparisonTable: {
      title: 'Rich French Character Adjectives (HL)',
      headers: ['Basic', 'Precise HL French', 'English Meaning'],
      rows: [
        ['triste / confus', 'déchiré(e) / désabusé(e)', 'torn / disillusioned'],
        ['courageux', 'résolu(e) / insoumis(e)', 'determined / defiant'],
        ['intelligent', 'lucide / perspicace', 'clear-sighted / perceptive'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Speaking only about the plot of the entire book and barely mentioning the extract on the table.',
        correction: 'Anchor every claim in exact lines from the extract first before zooming out with « Plus largement dans le roman... ».',
      },
      {
        mistake: 'Using English-style "The book is about..." (« Le livre est à propos de... »).',
        correction: 'Use « L’œuvre porte sur... » or « Ce roman explore la question de... ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which French phrase translates "This novel explores the theme of..." most naturally?',
        options: [
          'Ce roman explore le thème de...',
          'Ce roman est à propos du thème de...',
          'Ce roman fait le thème de...',
        ],
        correctIndex: 0,
        explanation: 'Avoid literal « être à propos de »; use « explorer », « aborder », or « porter sur ».',
      },
      {
        question: 'What does « déchiré entre deux mondes » mean?',
        options: ['Torn between two worlds', 'Traveling on vacation', 'Living comfortably'],
        correctIndex: 0,
        explanation: '« Déchiré(e) entre... » vividly expresses internal cultural or moral conflict.',
      },
    ],
  },

  'frb-6-2': {
    learningObjectives: [
      'Bridge smoothly from the HL literary commentary into a spontaneous French discussion on IB themes.',
      'Use natural French conversation-buying and turn-taking phrases (C’est une question passionnante..., Si je puis ajouter...).',
      'Respond interactively to examiner follow-up prompts with concrete examples and calm fluency.',
    ],
    keyDefinitions: [
      {
        term: 'C’est une question très pertinente...',
        definition: 'That’s a very insightful question... (natural French bridge giving you 2 seconds to organize your thought).',
      },
      {
        term: 'Pour faire le lien avec le thème de...',
        definition: 'To connect this with the theme of... (smooth transition from literature to general discussion).',
      },
      {
        term: 'Nuancer son propos',
        definition: 'To add nuance to one’s viewpoint (e.g., « Il convient toutefois de nuancer cette idée... »).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: '3-Step Interactive Oral Answer Formula',
        expression: '1. Direct answer (« Tout à fait / Pas tout à fait... ») → 2. Reason + Connector (« En effet / Car... ») → 3. Concrete Francophone or personal example (« Par exemple... »)',
        note: 'Avoid 3-word yes/no answers — aim for 30–45 seconds of engaged, structured French per reply.',
      },
    ],
    comparisonTable: {
      title: 'Natural French Discussion Phrases for the HL IO',
      headers: ['Need', 'Natural French Expression', 'English'],
      rows: [
        ['Agree with nuance', 'Je partage cet avis, mais j’ajouterais que...', 'I share this view, though I would add that...'],
        ['Politely disagree', 'Je comprends ce point de vue ; pourtant, il me semble que...', 'I see that point; however, it seems to me that...'],
        ['Clarify / rephrase', 'Autrement dit, ce que je veux souligner, c’est que...', 'In other words, what I want to highlight is that...'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Freezing in silence or saying English fillers ("um, like...") when asked an unexpected question.',
        correction: 'Use authentic French thinking bridges: « Eh bien, à vrai dire... », « Voyons... », « C’est une excellente question... ».',
      },
      {
        mistake: 'Reciting a memorized monologue that ignores the teacher’s actual follow-up question.',
        correction: 'Echo one keyword from the teacher’s question in your very first sentence to prove authentic interaction.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which French phrase buys you natural thinking time during the HL Oral Q&A?',
        options: [
          'C’est une question très pertinente ; à vrai dire, je pense que...',
          'Je ne sais pas, prochaine question.',
          'Um, basically, le livre est bon.',
        ],
        correctIndex: 0,
        explanation: 'Authentic French discourse markers maintain fluency and lift Criterion B2 (Interactive Skills).',
      },
      {
        question: 'How should you smoothly pivot from a literary work to a wider IB theme?',
        options: [
          'Use a bridge like « Ce dilemme fait directement écho au thème de l’identité aujourd’hui... »',
          'Stop talking until the timer ends.',
          'Repeat your opening sentence verbatim.',
        ],
        correctIndex: 0,
        explanation: 'Linking the literary theme to contemporary Francophone life creates a seamless transition.',
      },
    ],
  },
};

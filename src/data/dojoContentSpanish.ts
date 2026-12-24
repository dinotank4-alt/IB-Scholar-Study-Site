import type { DojoSubtopicPack } from './dojoContentTypes';

/**
 * Dedicated IB Spanish B teaching packs (Themes 1–5 + HL Literature Theme 6).
 * Every subtopic teaches real Spanish vocabulary (with gender & idioms),
 * step-by-step Spanish grammar patterns (pretérito vs. imperfecto, subjuntivo,
 * por vs. para, ser vs. estar, tú vs. usted), bilingual upgrades, and practice questions.
 */
export const DOJO_SPANISH_B: Record<string, DojoSubtopicPack> = {
  // ── THEME 1: IDENTIDADES ──
  'spb-1-0': {
    learningObjectives: [
      'Use essential Spanish health & wellness vocabulary accurately (una dieta equilibrada, el bienestar mental, el sedentarismo, llevar una vida sana).',
      'Give natural, constructive advice using deberías + infinitive and es imprescindible que + subjuntivo.',
      'Connect daily habits to Hispanic wellness traditions (la dieta mediterránea, la sobremesa).',
    ],
    keyDefinitions: [
      {
        term: 'llevar una vida sana / equilibrada',
        definition: 'To lead a healthy / balanced life. Example: « Llevar una vida sana mejora tanto el rendimiento académico como el ánimo. »',
      },
      {
        term: 'el bienestar mental / el agotamiento',
        definition: 'Mental well-being / burnout (masculine). Example: « El agotamiento escolar afecta a muchos adolescentes antes de los exámenes. »',
      },
      {
        term: 'desconectarse / relajarse',
        definition: 'To unplug / relax (reflexive verbs: me relajo, te relajas, nos relajamos).',
      },
      {
        term: 'la sobremesa',
        definition: 'The cherished Hispanic custom of lingering at the table after a meal to talk and connect with family or friends.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Giving Advice in Spanish (3 Levels)',
        expression: 'Basic: Tienes que dormir. → Better: Deberías descansar más. → Band 7: Es imprescindible que duermas ocho horas (subjuntivo).',
        note: 'Impersonal advice expressions (« es necesario que », « conviene que », « te recomiendo que ») ALWAYS trigger the present subjunctive.',
      },
      {
        label: 'How to Form Present Subjunctive Fast (Opposite Ending!)',
        expression: '-AR verbs take -e endings (descansar → descanses)  |  -ER/-IR verbs take -a endings (dormir → duermas, comer → comas)',
        note: 'Start from the « yo » present stem (tengo → tengas, hago → hagas) and flip the vowel!',
      },
    ],
    comparisonTable: {
      title: 'Upgrading Spanish Health & Lifestyle Sentences',
      headers: ['English Idea', 'Basic Spanish (Band 4)', 'Natural IB Spanish (Band 7)'],
      rows: [
        ['Eat well', 'Hay que comer bien.', 'Conviene seguir una dieta equilibrada rica en alimentos frescos.'],
        ['Exams are stressful', 'Los exámenes son estresantes.', 'La presión académica suele provocar ansiedad y falta de sueño.'],
        ['Avoid sitting all day', 'No te sientes todo el día.', 'Es fundamental que combatamos el sedentarismo con ejercicio diario.'],
        ['Unplug from phones', 'Deja el teléfono.', 'Te aconsejo que te desconectes de las pantallas una hora antes de acostarte.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using indicative after « es importante que »: « Es importante que haces ejercicio. »',
        correction: 'Trigger the subjunctive (opposite vowel from yo form hago → hagas): « Es importante que hagas ejercicio. »',
      },
      {
        mistake: 'Confusing « ser » and « estar » for health/feelings (« Soy cansado / Soy estresado »).',
        correction: 'Temporary physical or emotional states ALWAYS use « estar »: « Estoy cansado/a y estresado/a. »',
      },
    ],
    extraQuestions: [
      {
        question: 'Choose the grammatically accurate Spanish advice sentence:',
        options: [
          'Es imprescindible que los estudiantes duerman lo suficiente.',
          'Es imprescindible que los estudiantes duermen lo suficiente.',
          'Es imprescindible que los estudiantes dormir lo suficiente.',
        ],
        correctIndex: 0,
        explanation: '« Es imprescindible que » triggers the present subjunctive: dormir → duerman.',
      },
      {
        question: 'What cultural custom is « la sobremesa »?',
        options: [
          'Staying at the table after eating to converse and bond with family or friends',
          'Eating lunch alone while walking',
          'Skipping dinner before exams',
        ],
        correctIndex: 0,
        explanation: 'La sobremesa highlights the social, unhurried value of shared meals in Hispanic culture.',
      },
    ],
  },

  'spb-1-1': {
    learningObjectives: [
      'Discuss beliefs, heritage, and bilingual identity across Spain and Latin America using rich Spanish vocabulary.',
      'Use WEIRDO subjunctive triggers (dudo que, no creo que, ojalá) cleanly when expressing nuanced opinions.',
      'Connect ideas with upper-band connectors (sin embargo, no obstante, a pesar de que, por lo tanto).',
    ],
    keyDefinitions: [
      {
        term: 'el sentido de pertenencia',
        definition: 'A sense of belonging. Example: « Hablar español en casa fortalece mi sentido de pertenencia. »',
      },
      {
        term: 'las raíces culturales (f. pl.)',
        definition: 'Cultural roots / ancestral heritage.',
      },
      {
        term: 'el patrimonio / el legado',
        definition: 'Heritage / legacy passed down across generations.',
      },
      {
        term: 'la brecha generacional',
        definition: 'The generation gap between parents/grandparents and youth.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Creo que (Indicative) vs. No creo que (Subjunctive)',
        expression: 'Creo que es valioso (certainty → indicative)  |  No creo que sea fácil (doubt → subjunctive)',
        note: 'Remember: affirmative belief = indicative; negated belief/doubt (« no creo que », « dudo que ») = subjunctive!',
      },
      {
        label: 'Aunque With Indicative vs. Subjunctive',
        expression: 'Known fact → « Aunque vivimos lejos, nos llamamos. »  |  Hypothetical/even if → « Aunque sea difícil, mantendré mis raíces. »',
        note: 'Using « aunque + subjuntivo » for "even if it may be..." shows Band 7 nuance.',
      },
    ],
    comparisonTable: {
      title: 'High-Band Spanish Connectors for Identity Essays',
      headers: ['Spanish Connector', 'English Meaning', 'Model Sentence'],
      rows: [
        ['sin embargo / no obstante', 'however / nevertheless', 'Los jóvenes buscan independencia; sin embargo, valoran el apoyo familiar.'],
        ['a pesar de (+ noun)', 'despite', 'A pesar de la distancia, conservamos nuestras costumbres.'],
        ['por un lado ... por otro lado', 'on one hand ... on the other hand', 'Por un lado el bilingüismo exige esfuerzo; por otro lado abre horizontes.'],
        ['por consiguiente', 'consequently / therefore', 'La lengua refleja la historia; por consiguiente, perderla empobrece la cultura.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using indicative after « no creo que »: « No creo que las tradiciones son inútiles. »',
        correction: 'Negated opinion triggers the subjunctive: « No creo que las tradiciones sean inútiles. »',
      },
      {
        mistake: 'Saying « la idioma » (gender trap — words ending in -ma from Greek are masculine!).',
        correction: 'Always use masculine articles: « el idioma », « el problema », « el tema », « el sistema ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Complete correctly: « No creo que hablar dos idiomas ___ a los niños. »',
        options: ['confunda (subjuntivo)', 'confunde', 'confundió'],
        correctIndex: 0,
        explanation: '« No creo que » expresses doubt/negation and requires the present subjunctive (confunda).',
      },
      {
        question: 'Which article-noun pairing is 100% accurate in Spanish?',
        options: ['el idioma / el tema', 'la idioma / la tema', 'las idioma / el lengua'],
        correctIndex: 0,
        explanation: '« Idioma » and « tema » are masculine nouns despite ending in -a (« el idioma », « el tema »).',
      },
    ],
  },

  'spb-1-2': {
    learningObjectives: [
      'Control tú vs. usted (and vosotros vs. ustedes) consistently across informal blogs and formal Spanish letters.',
      'Recognize regional Spanish vocabulary differences between Spain and Latin America.',
      'Discuss youth subcultures, Spanglish, and anglicismos clearly in Spanish.',
    ],
    keyDefinitions: [
      {
        term: 'tú vs. usted (el registro)',
        definition: 'Informal singular "you" (peers, blogs, diaries) vs. formal respectful "you" (principals, officials, elders). Note: usted uses 3rd-person verbs (habla, tiene).',
      },
      {
        term: 'los anglicismos (m. pl.)',
        definition: 'English loanwords entering Spanish (e.g., « el marketing », « hacer bullying » vs. « el acoso escolar »).',
      },
      {
        term: 'la diversidad lingüística',
        definition: 'Linguistic diversity across Hispanic nations and Spain’s co-official languages (catalán, euskera, gallego).',
      },
      {
        term: 'la identidad propia',
        definition: 'One’s own personal identity expressed through music, fashion, and speech.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Tú vs. Usted Verb Consistency Check',
        expression: 'Informal (tú): « ¿Sabes...? Te invito a... Tu opinión... »  |  Formal (usted): « ¿Sabe usted...? Le invito a... Su opinión... »',
        note: 'Mixing « te » and « su » in the same formal letter is one of the top Criterion C penalties — always audit pronouns!',
      },
    ],
    comparisonTable: {
      title: 'Peninsular (Spain) vs. Latin American Spanish Vocabulary',
      headers: ['English', 'Spain', 'Latin America'],
      rows: [
        ['Computer', 'el ordenador', 'la computadora'],
        ['Car', 'el coche', 'el carro / el auto'],
        ['Cell phone', 'el móvil', 'el celular'],
        ['You (plural)', 'vosotros (informal) / ustedes (formal)', 'ustedes (both informal & formal)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « Usted tienes razón » (combining usted with a tú verb).',
        correction: '« Usted » ALWAYS takes the él/ella verb form: « Usted tiene razón. »',
      },
      {
        mistake: 'Mixing Spanish slang (« mola », « qué padre ») into a formal letter to a school director.',
        correction: 'Match register to audience: keep slang for diaries/youth blogs, and use formal diction for letters and editorials.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which sentence maintains 100% consistent formal « usted » register?',
        options: [
          'Le escribo para compartir con usted mi preocupación sobre su propuesta.',
          'Te escribo para compartir con usted mi preocupación.',
          'Le escribo para decirte tu propuesta.',
        ],
        correctIndex: 0,
        explanation: 'All pronouns (le, usted, su) align cleanly in the formal third-person singular.',
      },
      {
        question: 'In Latin America, how do speakers normally say "computer" and "cell phone"?',
        options: ['la computadora / el celular', 'el ordenador / el móvil', 'la máquina / el timbre'],
        correctIndex: 0,
        explanation: 'Both regional standards are 100% accepted in IB Spanish B — just stay consistent!',
      },
    ],
  },

  // ── THEME 2: EXPERIENCIAS ──
  'spb-2-0': {
    learningObjectives: [
      'Master pretérito indefinido (completed actions) vs. pretérito imperfecto (background, weather, habits, feelings) cleanly.',
      'Discuss travel, leisure, and eco-tourism using precise Spanish terms (el turismo sostenible, el turismo masivo, la huella de carbono).',
      'Write balanced Spanish travel reviews combining narrative past tenses with clear recommendations.',
    ],
    keyDefinitions: [
      {
        term: 'el turismo sostenible / el ecoturismo',
        definition: 'Sustainable eco-tourism respecting nature and local communities.',
      },
      {
        term: 'el turismo masivo (la masificación turística)',
        definition: 'Overtourism / mass tourism crowding historic cities and raising local rents.',
      },
      {
        term: 'la huella de carbono',
        definition: 'Carbon footprint. Example: « Viajar en tren reduce considerablemente nuestra huella de carbono. »',
      },
      {
        term: 'ampliar horizontes / desconectar de la rutina',
        definition: 'To broaden horizons / disconnect from daily routine.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Pretérito Indefinido vs. Imperfecto Golden Rule',
        expression: 'Imperfecto = Scene, weather, age, habit (« Hacía sol, íbamos cada verano... »)  |  Indefinido = Completed plot event (« De repente, descubrimos... »)',
        note: 'Think of imperfecto as the painted backdrop on stage, and indefinido as the main actors taking specific actions!',
      },
      {
        label: 'Interrupted Action Pattern',
        expression: 'Mientras + IMPERFECTO, + INDEFINIDO → « Mientras paseábamos por el casco antiguo, conocimos a un guía local. »',
        note: 'Using « mientras + imperfecto, indefinido » is one of the clearest ways to prove past-tense control.',
      },
    ],
    comparisonTable: {
      title: 'Pretérito Indefinido vs. Imperfecto in Travel Writing',
      headers: ['What You Want to Say', 'Spanish Tense', 'Clear Example'],
      rows: [
        ['Weather, scenery, feelings', 'Imperfecto', 'Las calles estaban tranquilas y hacía buen tiempo.'],
        ['Repeated childhood habit', 'Imperfecto', 'Cada verano viajábamos a la costa en tren.'],
        ['Single completed event', 'Pretérito indefinido', 'El año pasado visité una reserva natural en Costa Rica.'],
        ['Earlier past ("had done")', 'Pluscuamperfecto', 'Nunca antes había visto tanta biodiversidad.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using indefinido for age, time, or weather (« Fui diez años y hizo sol »).',
        correction: 'Age, time, and background weather take imperfecto: « Tenía diez años y hacía sol. »',
      },
      {
        mistake: 'Confusing « por » and « para » in travel expressions (« Viajé por descansar »).',
        correction: 'Use « para + infinitivo » for purpose/goal ("in order to"): « Viajé para descansar »; use « por » for duration/route (« por dos semanas », « por la costa »).',
      },
    ],
    extraQuestions: [
      {
        question: 'Choose the right tense pair: « Mientras nosotros ___ por el parque nacional, ___ un quetzal en un árbol. »',
        options: [
          'caminábamos (imperfecto) / vimos (indefinido)',
          'caminamos / veíamos',
          'caminamos / vemos',
        ],
        correctIndex: 0,
        explanation: 'Walking was the ongoing backdrop (imperfecto: caminábamos); spotting the bird was the sudden completed action (indefinido: vimos).',
      },
      {
        question: 'Choose « por » or « para »: « Elegimos un albergue ecológico ___ reducir nuestra huella de carbono. »',
        options: ['para', 'por', 'de'],
        correctIndex: 0,
        explanation: '« Para + infinitivo » always expresses purpose ("in order to reduce...").',
      },
    ],
  },

  'spb-2-1': {
    learningObjectives: [
      'Narrate life turning points and Hispanic traditions (Día de los Muertos, quinceañeras, Las Fallas, Inti Raymi) vividly in Spanish.',
      'Use pluscuamperfecto (había + participio) and reflective transitions (al echar la vista atrás) for Band 7 depth.',
      'Structure an engaging Spanish magazine interview (una entrevista) with clear speaker turns.',
    ],
    keyDefinitions: [
      {
        term: 'un punto de inflexión',
        definition: 'A turning point in someone’s life.',
      },
      {
        term: 'al echar la vista atrás',
        definition: 'Looking back / in hindsight. Example: « Al echar la vista atrás, comprendo cuánto me enseñó aquel verano. »',
      },
      {
        term: 'mantener vivas las tradiciones',
        definition: 'To keep traditions alive across generations.',
      },
      {
        term: 'el Día de los Muertos',
        definition: 'Vibrant Mexican celebration honoring departed loved ones with altars (ofrendas), marigolds (cempasúchil), and family memories.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Pluscuamperfecto ("Had Already Done")',
        expression: 'había / habías / habíamos + -ado/-ido → « Antes de viajar a Oaxaca, nunca había visto un altar del Día de los Muertos. »',
        note: 'Irregular participles to remember: visto (ver), hecho (hacer), escrito (escribir), dicho (decir), vuelto (volver).',
      },
    ],
    comparisonTable: {
      title: 'Smooth Spanish Narrative Time Markers',
      headers: ['Moment', 'Spanish Marker', 'English'],
      rows: [
        ['Childhood / background', 'En aquel entonces / De pequeño(a)', 'Back then / As a child'],
        ['Sudden event', 'De repente / Aquel día', 'Suddenly / That day'],
        ['Later result', 'A partir de entonces / Desde aquel momento', 'From that moment on'],
        ['Reflection', 'Al echar la vista atrás / Con el paso del tiempo', 'Looking back / Over time'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Translating "to realize" as « realizar » (false friend! realizar means "to carry out/accomplish").',
        correction: 'Always use « darse cuenta de » for "to realize": « Me di cuenta de lo valiosa que era nuestra cultura. »',
      },
      {
        mistake: 'Using « había escribido » instead of the irregular participle.',
        correction: 'Use « había escrito » (escribir → escrito; hacer → hecho; ver → visto).',
      },
    ],
    extraQuestions: [
      {
        question: 'How do you say "I realized how important family traditions are" accurately in Spanish?',
        options: [
          'Me di cuenta de lo importantes que son las tradiciones familiares.',
          'Realicé que las tradiciones son importantes.',
          'Hice cuenta de las tradiciones.',
        ],
        correctIndex: 0,
        explanation: '« Darse cuenta de » means "to realize"; « realizar » is a false friend meaning "to accomplish/perform".',
      },
      {
        question: 'Which sentence uses the pluscuamperfecto correctly?',
        options: [
          'Antes de esa entrevista, el artesano ya había hecho cien máscaras.',
          'Antes de esa entrevista, el artesano ya había hacido cien máscaras.',
          'Antes de esa entrevista, el artesano ya ha hecho cien máscaras.',
        ],
        correctIndex: 0,
        explanation: 'Hacer has the irregular past participle « hecho »: había hecho.',
      },
    ],
  },

  'spb-2-2': {
    learningObjectives: [
      'Discuss migration, adaptation, and Hispanic diaspora communities using nuanced Spanish vocabulary.',
      'Master « por vs. para » across causes, duration, destinations, and goals so grammar errors vanish.',
      'Decode Paper 2 reading passages accurately by watching qualifiers (apenas, únicamente, al principio).',
    ],
    keyDefinitions: [
      {
        term: 'el desarraigo',
        definition: 'Uprooting / feeling disconnected from one’s homeland after migrating.',
      },
      {
        term: 'la integración vs. la asimilación',
        definition: 'Integrating while honoring heritage vs. losing one’s original culture.',
      },
      {
        term: 'el intercambio cultural',
        definition: 'Cultural exchange enriching both newcomers and host cities.',
      },
      {
        term: 'superar los prejuicios / estereotipos',
        definition: 'To overcome prejudices and stereotypes.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Por vs. Para Easy Memory Rule',
        expression: 'POR = Cause/Reason, Duration, Exchange, Through (« emigraron por motivos económicos »)  |  PARA = Goal/Purpose, Recipient, Deadline, Opinion (« para buscar futuro », « para mí »)',
        note: 'Ask: "Is this looking BACKWARD at a cause (POR), or looking FORWARD at a goal/recipient (PARA)?"',
      },
    ],
    comparisonTable: {
      title: 'Por vs. Para Side by Side',
      headers: ['Rule', 'Preposition', 'Spanish Example'],
      rows: [
        ['Cause / motive ("because of")', 'por', 'Se mudaron por motivos laborales y educativos.'],
        ['Goal / purpose ("in order to")', 'para', 'Estudian el idioma para integrarse en la comunidad.'],
        ['Duration ("for 3 years")', 'por / durante', 'Vivió en Madrid por tres años.'],
        ['Personal viewpoint ("in my view")', 'para', 'Para muchos migrantes, la música mantiene vivo el hogar.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « Emigraron para la crisis económica » (using para for a backward-looking cause).',
        correction: 'Use « por » for causes: « Emigraron por la crisis económica para buscar estabilidad. »',
      },
      {
        mistake: 'Confusing « soportar » (to put up with/endure) with "to support" (« apoyar »).',
        correction: 'Use « apoyar » for "to support": « Las asociaciones apoyan a los recién llegados. »',
      },
    ],
    extraQuestions: [
      {
        question: 'Complete accurately: « Muchos jóvenes viajan al extranjero ___ estudiar y ___ curiosidad cultural. »',
        options: ['para / por', 'por / para', 'para / para'],
        correctIndex: 0,
        explanation: '« Para estudiar » expresses forward-looking purpose; « por curiosidad » expresses the motivating cause.',
      },
      {
        question: 'Which Spanish verb accurately translates "to support newcomers"?',
        options: ['apoyar a los recién llegados', 'soportar a los recién llegados', 'asistir a los recién llegados'],
        correctIndex: 0,
        explanation: '« Apoyar » means to support; « soportar » means to tolerate/put up with, and « asistir a » means to attend!',
      },
    ],
  },

  // ── THEME 3: INGENIO HUMANO ──
  'spb-3-0': {
    learningObjectives: [
      'Critique Spanish and Latin American cinema, murals, music, and architecture using specialized critical terms (el guion, la fotografía, la banda sonora).',
      'Balance praise and critique smoothly using « si bien... » ("while/although") and « no cabe duda de que... ».',
      'Write a lively Spanish cultural review (una reseña) focusing on evaluation over plot summary.',
    ],
    keyDefinitions: [
      {
        term: 'el guion / la banda sonora',
        definition: 'Screenplay / soundtrack. Example: « El guion combina humor y crítica social con maestría. »',
      },
      {
        term: 'conmovedor(a) / imprescindible',
        definition: 'Deeply moving / unmissable (Band 7 review adjectives replacing « bueno »).',
      },
      {
        term: 'el muralismo / el arte urbano',
        definition: 'Muralism / urban street art expressing social voice and community memory.',
      },
      {
        term: 'una reseña cultural',
        definition: 'A cultural review (catchy headline, short spoiler-free premise, critique of craft & themes, final rating/recommendation).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Balanced Spanish Review Formula',
        expression: 'Si bien [minor critique], no cabe duda de que [major strength] → « Si bien el inicio resulta lento, no cabe duda de que la interpretación es conmovedora. »',
        note: '« Si bien » (while/even though) takes the indicative and creates effortless critical polish!',
      },
    ],
    comparisonTable: {
      title: 'Upgrading Spanish Review Vocabulary',
      headers: ['Basic', 'Band 7 Spanish', 'English Meaning'],
      rows: [
        ['una película buena', 'una obra cinematográfica imprescindible', 'an unmissable film'],
        ['los actores actúan bien', 'el reparto ofrece una actuación conmovedora', 'the cast delivers a moving performance'],
        ['la película habla de...', 'la cinta aborda con sensibilidad...', 'the film sensitively explores...'],
        ['la recomiendo', 'merece sin duda la pena verla', 'it is undoubtedly worth seeing'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Translating "plot" as « el plato » or "character" as « el carácter » (which means personality/temper!).',
        correction: 'Use « la trama / el argumento » for plot, and « el personaje » for a fictional character.',
      },
      {
        mistake: 'Writing « la película es muy excitante » (awkward false friend!).',
        correction: 'Use « emocionante », « apasionante », or « fascinante » for "exciting"!',
      },
    ],
    extraQuestions: [
      {
        question: 'Which Spanish words accurately mean "character" and "plot" in a film review?',
        options: ['el personaje / la trama', 'el carácter / el plato', 'la persona / el mapa'],
        correctIndex: 0,
        explanation: '« El personaje » is a character in a story, and « la trama » is the plot.',
      },
      {
        question: 'How do you say "this film is exciting and moving" naturally in Spanish?',
        options: [
          'Esta película es apasionante y conmovedora.',
          'Esta película es excitante y moviendo.',
          'Esta película es muy buen.',
        ],
        correctIndex: 0,
        explanation: '« Apasionante » (thrilling/exciting) and « conmovedora » (moving) avoid false friends and elevate Criterion A.',
      },
    ],
  },

  'spb-3-1': {
    learningObjectives: [
      'Debate social media, algorithms, and fake news in Spanish (las noticias falsas, el pensamiento crítico, la alfabetización mediática).',
      'Deliver persuasive Spanish speeches using live audience greetings, rhetorical questions, and inclusive « nosotros ».',
      'Use « tanto... como... » and « no solo... sino también... » to construct fluid sentences.',
    ],
    keyDefinitions: [
      {
        term: 'el pensamiento crítico',
        definition: 'Critical thinking. Example: « Fomentar el pensamiento crítico nos protege frente a la manipulación digital. »',
      },
      {
        term: 'la desinformación / los bulos (m. pl.)',
        definition: 'Disinformation / hoaxes and fake news.',
      },
      {
        term: 'contrastar las fuentes',
        definition: 'To cross-check / verify news sources before sharing.',
      },
      {
        term: 'un arma de doble filo',
        definition: 'A double-edged sword (note: feminine noun taking « un » before stressed a-!). Example: « Las redes son un arma de doble filo. »',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Not Only... But Also... (No solo... sino también...)',
        expression: 'Las redes no solo conectan a personas lejanas, sino que también difunden campañas solidarias.',
        note: 'Watch the rule: before a noun/infinitive use « sino también »; before a CONJUGATED VERB add « que » → « sino que también »!',
      },
    ],
    comparisonTable: {
      title: 'Persuasive Spanish Speech Expressions',
      headers: ['Speech Move', 'Authentic Spanish', 'English'],
      rows: [
        ['Live opening', 'Estimados padres, profesores y compañeros:', 'Dear parents, teachers, and classmates:'],
        ['Rhetorical question', '¿Acaso prohibir el móvil resolverá el problema de raíz?', 'Will banning phones really solve the root problem?'],
        ['Inclusive call', 'Juntos podemos construir una cultura digital responsable.', 'Together we can build a responsible digital culture.'],
        ['Closing', 'Muchas gracias por su atención.', 'Thank you very much for your attention.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Translating "actually" as « actualmente » (means "currently / nowadays"!).',
        correction: 'Use « en realidad » or « de hecho » for "actually"; use « actualmente » for "currently".',
      },
      {
        mistake: 'Writing « No solo informa, pero también entretiene » (using pero instead of sino).',
        correction: 'Always pair « no solo » with « sino (que) también ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Complete accurately: « La prensa independiente no solo informa a la ciudadanía, ___ fomenta el debate democrático. »',
        options: ['sino que también', 'pero también', 'porque también'],
        correctIndex: 0,
        explanation: 'Because « fomenta » is a conjugated verb, « no solo » pairs with « sino que también ».',
      },
      {
        question: 'What does « contrastar las fuentes » mean in media literacy?',
        options: ['To cross-check and verify sources', 'To delete social media', 'To write a headline'],
        correctIndex: 0,
        explanation: 'Contrastar las fuentes means verifying claims across multiple credible sources.',
      },
    ],
  },

  'spb-3-2': {
    learningObjectives: [
      'Debate AI, automation, and data privacy in Spanish using hypothetical « si + imperfecto de subjuntivo → condicional ».',
      'Write a formal Spanish proposal (una propuesta) with clear objectives, organized headings, and courteous register.',
      'Use precise ethics vocabulary (la privacidad de datos, la regulación ética, los sesgos algorítmicos).',
    ],
    keyDefinitions: [
      {
        term: 'la privacidad de los datos',
        definition: 'Data privacy. Example: « Es urgente garantizar la privacidad de los datos personales. »',
      },
      {
        term: 'los sesgos algorítmicos (m. pl.)',
        definition: 'Algorithmic biases hidden inside automated decision systems.',
      },
      {
        term: 'regular el uso de la inteligencia artificial',
        definition: 'To regulate the use of AI responsibly.',
      },
      {
        term: 'una herramienta útil',
        definition: 'A useful tool (vs. un sustituto — a replacement for human judgment).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Hypothetical Si-Clause (Band 7 Signature Structure)',
        expression: 'Si + IMPERFECTO DE SUBJUNTIVO (-ra) → CONDICIONAL (-ía) → « Si el colegio ofreciera talleres sobre IA, los alumnos la usarían con ética. »',
        note: 'How to build -ra subjunctive in 2 seconds: take the ellos preterite (tuvieron → tuviera; hicieron → hiciera; ofrecieron → ofreciera)!',
      },
    ],
    comparisonTable: {
      title: 'Spanish Si-Clauses Made Crystal Clear',
      headers: ['Type', 'Pattern', 'Spanish Example'],
      rows: [
        ['Likely future', 'Si + presente → futuro', 'Si protegemos los datos, ganaremos confianza.'],
        ['Hypothetical ("If... would...")', 'Si + imp. subj. (-ra) → condicional', 'Si tuviéramos normas claras, evitaríamos abusos.'],
        ['Past contrary-to-fact', 'Si + hubiera + participio → habría + participio', 'Si hubieran revisado el algoritmo, habrían evitado el error.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Putting the conditional directly after « si »: « Si tendríamos leyes claras, sería mejor. »',
        correction: 'Use imperfect subjunctive after « si »: « Si tuviéramos leyes claras, sería mejor. »',
      },
      {
        mistake: 'Confusing « éxito » (success) with English "exit" (« la salida »).',
        correction: 'Use « tener éxito » (to succeed) and « el avance científico » (scientific breakthrough).',
      },
    ],
    extraQuestions: [
      {
        question: 'Which Spanish hypothetical si-clause is 100% grammatically accurate?',
        options: [
          'Si las empresas respetaran la privacidad, los usuarios confiarían más en ellas.',
          'Si las empresas respetarían la privacidad, los usuarios confiarían más en ellas.',
          'Si las empresas respetan la privacidad, los usuarios confiarían más en ellas.',
        ],
        correctIndex: 0,
        explanation: 'Hypothetical si-clauses strictly pair « Si + imperfecto de subjuntivo (respetaran) → condicional (confiarían) ».',
      },
      {
        question: 'What does « los sesgos algorítmicos » mean?',
        options: ['Algorithmic biases', 'Fast Wi-Fi speeds', 'Battery chargers'],
        correctIndex: 0,
        explanation: '« Un sesgo » means bias — essential vocabulary for AI ethics debates.',
      },
    ],
  },

  // ── THEME 4: ORGANIZACIÓN SOCIAL ──
  'spb-4-0': {
    learningObjectives: [
      'Discuss community solidarity, volunteering, and family structures in Spanish (el voluntariado, la convivencia, la soledad urbana).',
      'Use inviting Spanish imperatives (¡Únete! / ¡Participa! / ¡Súmese!) cleanly in brochures and flyers.',
      'Compare extended family traditions and neighborhood spaces across Spain and Latin America.',
    ],
    keyDefinitions: [
      {
        term: 'el voluntariado / ser voluntario(a)',
        definition: 'Volunteering / being a volunteer in the community.',
      },
      {
        term: 'la convivencia',
        definition: 'Peaceful coexistence and warm community life among neighbors.',
      },
      {
        term: 'el apoyo intergeneracional',
        definition: 'Intergenerational support connecting youth with senior citizens.',
      },
      {
        term: 'marcar la diferencia',
        definition: 'To make a real difference. Example: « Con solo dos horas a la semana puedes marcar la diferencia. »',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Spanish Brochure Persuasion Blueprint (Folleto)',
        expression: 'Eslogan llamativo + Subtítulos breves (« ¿Por qué participar? », « Actividades », « Horario y contacto ») + Imperativo directo (« ¡Únete hoy! »)',
        note: 'Keep brochure paragraphs crisp (2–3 lines each) with clear visual hierarchy.',
      },
    ],
    comparisonTable: {
      title: 'Spanish Commands (Imperativo) for Invitations & Brochures',
      headers: ['Verb', 'Friendly Youth (tú)', 'Formal Public (usted)', 'Plural Public (ustedes)'],
      rows: [
        ['participar', '¡Participa!', '¡Participe!', '¡Participen!'],
        ['unirse (join)', '¡Únete!', '¡Únase!', '¡Únanse!'],
        ['colaborar', '¡Colabora!', '¡Colabore!', '¡Colaboren!'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using infinitives instead of commands in an engaging brochure (« Participar con nosotros »).',
        correction: 'Use lively direct imperatives: « ¡Participa con nosotros! » or « ¡Únete a nuestro proyecto! ».',
      },
      {
        mistake: 'Forgetting opening upside-down punctuation marks « ¿ » and « ¡ » in Spanish.',
        correction: 'Always include both opening and closing marks: « ¿Te gustaría ayudar? ¡Inscríbete hoy! ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which brochure call-to-action uses Spanish punctuation and the friendly « tú » imperative accurately?',
        options: [
          '¿Quieres ayudar a tu barrio? ¡Únete a nuestro taller solidario!',
          'Quieres ayudar a tu barrio? Unirse a nuestro taller!',
          '¿Quieres ayudar a tu barrio? ¡Únase hoy!',
        ],
        correctIndex: 0,
        explanation: 'Both opening ¿/¡ marks are present, and « quieres / tu / únete » stay 100% consistent in tú.',
      },
      {
        question: 'What does « la convivencia » mean in social organization topics?',
        options: ['Harmonious coexistence and community living together', 'A convenience store', 'An online meeting'],
        correctIndex: 0,
        explanation: 'Convivencia (con + vivir) describes respectful, supportive life together in a community.',
      },
    ],
  },

  'spb-4-1': {
    learningObjectives: [
      'Write formal Spanish letters and emails (carta formal / correo electrónico) with authentic salutations and sign-offs.',
      'Discuss education, internships (prácticas), and work-life balance (la conciliación laboral) clearly.',
      'Use polite conditional phrases (Me gustaría, Le agradecería) to elevate formal tone.',
    ],
    keyDefinitions: [
      {
        term: 'las prácticas (f. pl.)',
        definition: 'An internship / work placement. Example: « Solicito una plaza de prácticas de verano en su centro cultural. »',
      },
      {
        term: 'el teletrabajo / la conciliación laboral',
        definition: 'Remote work / work-life balance.',
      },
      {
        term: 'la igualdad de oportunidades',
        definition: 'Equal opportunity in schools and careers.',
      },
      {
        term: 'Estimado/a Sr./Sra. ... / Le saluda atentamente',
        definition: 'Authentic formal Spanish opening and closing formulas (always followed by a COLON « : », not a comma!).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Formal Spanish Letter Layout (Carta Formal)',
        expression: 'Estimado Sr. Director: (colon!) → Me dirijo a usted con el fin de... → Quedo a su entera disposición... → Le saluda atentamente,',
        note: 'Spanish greetings end with a COLON (:), NOT a comma! (« Estimada Sra. Directora: »)',
      },
    ],
    comparisonTable: {
      title: 'Upgrading Informal Spanish Into Formal Correspondence',
      headers: ['Too Informal', 'Formal IB Spanish (Band 7)', 'English Meaning'],
      rows: [
        ['Hola Director,', 'Estimado Sr. Director:', 'Dear Director:'],
        ['Quiero este trabajo.', 'Me dirijo a usted para solicitar el puesto de prácticas.', 'I am writing to apply for the internship position.'],
        ['Contéstame pronto.', 'Quedo a su entera disposición para una entrevista.', 'I remain at your full disposal for an interview.'],
        ['Un abrazo,', 'Le saluda atentamente,', 'Yours sincerely,'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using a comma instead of a colon after a Spanish greeting (« Estimada Directora, ») or translating "apply" as « aplicar ».',
        correction: 'Use a colon (« Estimada Directora: ») and use « solicitar » or « postularse a » for applying to a job/internship.',
      },
      {
        mistake: 'Using « querido/a » in a formal job letter to someone you don’t know.',
        correction: 'Save « Querido/a » for friends/family; use « Estimado/a » or « Distinguido/a » for formal letters.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which opening follows authentic Spanish formal letter conventions?',
        options: [
          'Estimada Sra. Directora: Me dirijo a usted para solicitar unas prácticas de verano.',
          'Querida Directora, quiero aplicar para un internado.',
          'Hola Sra. Directora, te escribo por un trabajo.',
        ],
        correctIndex: 0,
        explanation: 'Formal Spanish uses « Estimada... : » (with a colon), « usted », and « solicitar unas prácticas ».',
      },
      {
        question: 'What does « la conciliación laboral y familiar » mean?',
        options: ['Work-life / work-family balance', 'Getting fired from a job', 'Working overtime every weekend'],
        correctIndex: 0,
        explanation: 'La conciliación refers to balancing career responsibilities with family and personal well-being.',
      },
    ],
  },

  'spb-4-2': {
    learningObjectives: [
      'Argue civic rights, youth engagement, and fair policies in Spanish (el compromiso ciudadano, concienciar, la justicia).',
      'Use « para que + subjuntivo » cleanly to express purpose across different subjects.',
      'Anticipate and refute counterarguments smoothly in a formal open letter (una carta abierta).',
    ],
    keyDefinitions: [
      {
        term: 'concienciar / sensibilizar a la población',
        definition: 'To raise public awareness. Example: « Esta campaña busca concienciar a los vecinos sobre la seguridad vial. »',
      },
      {
        term: 'el compromiso juvenil / ciudadano',
        definition: 'Youth / civic engagement.',
      },
      {
        term: 'para que (+ subjuntivo)',
        definition: 'So that / in order that (ALWAYS takes the subjunctive!). Example: « Pedimos carriles bici para que los alumnos circulen con seguridad. »',
      },
      {
        term: 'una carta abierta',
        definition: 'An open letter addressed to a leader yet published for the public to mobilize support.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Para + Infinitivo vs. Para que + Subjuntivo',
        expression: 'Same subject → « Participamos para mejorar el barrio. »  |  Different subjects → « Participamos para que las autoridades escuchen a los jóvenes. »',
        note: 'Whenever the subject changes after « para », add « que » + SUBJUNCTIVE!',
      },
    ],
    comparisonTable: {
      title: 'Authoritative Spanish Connectors for Open Letters & Editorials',
      headers: ['Function', 'Spanish Connector', 'Meaning'],
      rows: [
        ['Conceding objection', 'Es cierto que...; no obstante...', 'It is true that...; nevertheless...'],
        ['Adding evidence', 'Además / Asimismo', 'Furthermore / Likewise'],
        ['Showing result', 'Por consiguiente / Por lo tanto', 'Consequently / Therefore'],
        ['Final call', 'En definitiva / Por todo ello', 'Ultimately / For all these reasons'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using indicative after « para que »: « Escribimos esta carta para que el alcalde escucha. »',
        correction: '« Para que » ALWAYS triggers the subjunctive: « ...para que el alcalde escuche nuestra propuesta. »',
      },
      {
        mistake: 'Confusing « el derecho » (a right) with « derecho » (straight ahead) or « la derecha » (right-hand side).',
        correction: 'Say « los derechos ciudadanos / humanos » for rights.',
      },
    ],
    extraQuestions: [
      {
        question: 'Complete accurately: « Proponemos más zonas peatonales para que los niños ___ caminar sin peligro. »',
        options: ['puedan (subjuntivo)', 'pueden', 'podrán'],
        correctIndex: 0,
        explanation: '« Para que » always requires the subjunctive (poder → puedan).',
      },
      {
        question: 'Which verb means "to raise awareness" in Spanish?',
        options: ['concienciar / sensibilizar', 'levantar mente', 'despertar cabeza'],
        correctIndex: 0,
        explanation: 'Concienciar (or concientizar in Latin America) and sensibilizar are the exact idiomatic verbs.',
      },
    ],
  },

  // ── THEME 5: CÓMO COMPARTIMOS EL PLANETA ──
  'spb-5-0': {
    learningObjectives: [
      'Discuss climate action, renewable energy, and green cities in Spanish (el cambio climático, las energías renovables, el reciclaje).',
      'Cite authentic Hispanic sustainability models (superilles de Barcelona, Ciclovía de Bogotá, conservación en Costa Rica).',
      'Combine urgency triggers (es urgente que + subjuntivo) with balanced individual-vs-policy evaluation.',
    ],
    keyDefinitions: [
      {
        term: 'el cambio climático / el calentamiento global',
        definition: 'Climate change / global warming.',
      },
      {
        term: 'las energías renovables (f. pl.)',
        definition: 'Renewable energies (energía solar, eólica, hidroeléctrica).',
      },
      {
        term: 'el desperdicio alimentario',
        definition: 'Food waste. Example: « Reducir el desperdicio alimentario disminuye las emisiones de metano. »',
      },
      {
        term: 'el transporte público sostenible',
        definition: 'Sustainable public transit (bike lanes, metro, electric buses).',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Climate Action Urgency Structure',
        expression: 'Es urgente que + subjuntivo → « Es urgente que los gobiernos inviertan en transporte público limpio y energías renovables. »',
        note: 'Pair « gestos individuales cotidianos » with « políticas públicas firmes » for top Criterion B nuance.',
      },
    ],
    comparisonTable: {
      title: 'Concrete Spanish Environmental Collocations',
      headers: ['English', 'Spanish Expression'],
      rows: [
        ['Reduce emissions', 'reducir las emisiones de gases de efecto invernadero'],
        ['Protect biodiversity', 'proteger la biodiversidad y los ecosistemas'],
        ['Sort & recycle waste', 'separar y reciclar los residuos'],
        ['Combat pollution', 'combatir la contaminación atmosférica'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « el medioambiente es muy importante » repeatedly without specific environmental verbs.',
        correction: 'Use concrete verbs: « preservar », « fomentar », « reducir », « impulsar la transición ecológica ».',
      },
      {
        mistake: 'Writing « la planeta » (another masculine -a word!).',
        correction: 'Planeta is masculine: « el planeta », « nuestro planeta ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which gender and sentence are 100% accurate in Spanish?',
        options: [
          'Es imprescindible que protejamos nuestro planeta antes de que sea demasiado tarde.',
          'Es imprescindible que protegemos nuestra planeta.',
          'Es imprescindible que proteger el planeta.',
        ],
        correctIndex: 0,
        explanation: 'Planeta is masculine (nuestro planeta), and both « es imprescindible que » and « antes de que » trigger the subjunctive (protejamos, sea).',
      },
      {
        question: 'What is « el desperdicio alimentario »?',
        options: ['Food waste', 'Organic farming', 'School lunches'],
        correctIndex: 0,
        explanation: 'El desperdicio alimentario specifically refers to wasted food.',
      },
    ],
  },

  'spb-5-1': {
    learningObjectives: [
      'Debate fast fashion, fair trade, and equality in Spanish (la moda rápida, el comercio justo, el consumo responsable).',
      'Use « antes de que + subjuntivo » and « sin que + subjuntivo » cleanly.',
      'Balance ideals with real-world affordability in a youth podcast or opinion article within IB word counts.',
    ],
    keyDefinitions: [
      {
        term: 'el comercio justo',
        definition: 'Fair trade ensuring ethical wages and safe working conditions.',
      },
      {
        term: 'la moda rápida (fast fashion)',
        definition: 'Fast fashion — rapid low-cost clothing production causing heavy waste and labor exploitation.',
      },
      {
        term: 'el consumo responsable / la ropa de segunda mano',
        definition: 'Responsible consumption / secondhand clothing.',
      },
      {
        term: 'el lavado verde (greenwashing)',
        definition: 'Misleading eco-marketing that exaggerates a brand’s sustainability.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'ESCAPA Subjunctive Triggers (Always Subjunctive!)',
        expression: 'En caso de que · Sin que · Con tal de que · Antes de que · Para que · A menos que → « Antes de que compres ropa nueva, piensa si realmente la necesitas. »',
        note: 'Remember: if there is NO change of subject, drop « que » and use the infinitive: « Antes de comprar ropa nueva... ».',
      },
    ],
    comparisonTable: {
      title: 'Ethical Consumption Vocabulary in Spanish',
      headers: ['Angle', 'Natural Spanish Phrase'],
      rows: [
        ['Budget reality', 'A veces la ropa sostenible resulta cara para los estudiantes.'],
        ['Practical alternative', 'Intercambiar ropa o comprar de segunda mano es asequible y ecológico.'],
        ['Corporate accountability', 'Debemos exigir transparencia real a las grandes marcas.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Writing « Antes de que comprar ropa » (keeping « que » before an infinitive).',
        correction: 'Use « antes de + infinitivo » (same subject) OR « antes de que + subjuntivo » (new subject).',
      },
      {
        mistake: 'Writing « ropa barato » (forgetting feminine agreement with ropa).',
        correction: 'Match feminine gender: « ropa barata / sostenible / de segunda mano ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which sentence correctly says "before buying new clothes, think about their impact"?',
        options: [
          'Antes de comprar ropa nueva, reflexiona sobre su impacto ambiental.',
          'Antes de que comprar ropa nueva, reflexiona sobre su impacto.',
          'Antes comprar ropa nuevo, reflexiona.',
        ],
        correctIndex: 0,
        explanation: 'Same subject uses « antes de + infinitivo », and « ropa » is feminine (ropa nueva).',
      },
      {
        question: 'What does « el comercio justo » mean?',
        options: ['Fair trade', 'Online discount sales', 'Shopping mall'],
        correctIndex: 0,
        explanation: 'El comercio justo guarantees fair pay and ethical production standards.',
      },
    ],
  },

  'spb-5-2': {
    learningObjectives: [
      'Analyze globalization, cultural diversity, and international cooperation in Spanish (la globalización, la diversidad cultural, la cooperación internacional).',
      'Craft strong, balanced Spanish conclusions using « En definitiva » and « siempre y cuando + subjuntivo ».',
      'Weigh cross-border opportunity against local cultural homogenization.',
    ],
    keyDefinitions: [
      {
        term: 'la globalización',
        definition: 'Globalization — economic, technological, and cultural interconnectedness worldwide.',
      },
      {
        term: 'la homogeneización cultural',
        definition: 'Cultural homogenization — local customs fading into one uniform global consumer style.',
      },
      {
        term: 'siempre y cuando (+ subjuntivo)',
        definition: 'Provided that / as long as. Example: « La globalización nos enriquece siempre y cuando protejamos las lenguas locales. »',
      },
      {
        term: 'la solidaridad internacional',
        definition: 'International solidarity and global cooperation.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Band 7 Spanish Conclusion Formula',
        expression: 'En definitiva, la globalización ofrece grandes oportunidades siempre y cuando sepamos preservar nuestra diversidad cultural.',
        note: '« Siempre y cuando + subjuntivo (sepamos) » is a crisp, high-band conditional closer!',
      },
    ],
    comparisonTable: {
      title: 'Weighing Globalization in Natural Spanish',
      headers: ['Dimension', 'Spanish Expression', 'English'],
      rows: [
        ['Benefit', 'fomentar el entendimiento intercultural', 'to foster intercultural understanding'],
        ['Risk', 'amenazar las lenguas minoritarias y el comercio local', 'to threaten minority languages and local shops'],
        ['Synthesis', 'equilibrar la apertura global con las raíces locales', 'to balance global openness with local roots'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using indicative after « siempre y cuando »: « ...siempre y cuando respetamos el planeta. »',
        correction: '« Siempre y cuando » ALWAYS triggers the subjunctive: « ...siempre y cuando respetemos el planeta. »',
      },
      {
        mistake: 'Translating "finally" as « finalmente » when summarizing an essay argument.',
        correction: 'For concluding arguments, prefer « En definitiva », « En síntesis », or « En conclusión ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Complete accurately: « El intercambio global beneficia a todos siempre y cuando ___ las culturas locales. »',
        options: ['respetemos (subjuntivo)', 'respetamos', 'respetaremos'],
        correctIndex: 0,
        explanation: '« Siempre y cuando » (provided that) always takes the subjunctive (respetemos).',
      },
      {
        question: 'What does « la homogeneización cultural » warn about?',
        options: [
          'Local languages and traditions fading into one uniform global culture',
          'Learning too many foreign languages',
          'Building new museums',
        ],
        correctIndex: 0,
        explanation: 'Homogeneización describes the loss of distinctive local cultural diversity.',
      },
    ],
  },

  // ── THEME 6: HL LITERATURE ──
  'spb-6-0': {
    learningObjectives: [
      'Analyze a 300-word Spanish literary extract using precise analytical verbs (destacar, reflejar, poner de relieve, simbolizar).',
      'Embed brief Spanish quotes directly into analysis rather than summarizing plot.',
      'Identify narrative voice, tone, and imagery cleanly in spoken Spanish for the HL Individual Oral.',
    ],
    keyDefinitions: [
      {
        term: 'el campo semántico',
        definition: 'Semantic field — a group of thematically connected words creating mood (e.g., « el campo semántico del encierro »).',
      },
      {
        term: 'poner de relieve / destacar',
        definition: 'To highlight / bring into sharp relief — Band 7 analytical verbs replacing « mostrar ».',
      },
      {
        term: 'el narrador (en primera / tercera persona)',
        definition: 'The narrator telling the story (distinct from el autor / la autora).',
      },
      {
        term: 'el fragmento / extracto',
        definition: 'The literary extract on the table during the HL Individual Oral.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'HL Literary Micro-Analysis Chain (Spanish)',
        expression: 'El autor emplea [recurso literario], visible en « [cita breve] », lo cual pone de relieve [efecto/tema].',
        note: 'Always analyze literary texts in the PRESENT tense (« En este fragmento, el protagonista siente... »)!',
      },
    ],
    comparisonTable: {
      title: 'Upgrading Spanish Literary Verbs (HL)',
      headers: ['Basic', 'Band 7 Analytical Spanish', 'Example'],
      rows: [
        ['El autor dice...', 'El autor sugiere / denuncia / critica...', 'Lorca denuncia la opresión de las normas sociales.'],
        ['Esto muestra...', 'Esto pone de relieve / refleja...', 'Esta metáfora refleja la soledad del personaje.'],
        ['Hay palabras oscuras', 'Predomina el campo semántico de la sombra', 'Predomina el campo semántico del silencio y el encierro.'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Narrating the entire story in the past tense instead of analyzing the extract in the present tense.',
        correction: 'Use the literary present tense: « En este pasaje, la autora crea una atmósfera tensa mediante... ».',
      },
      {
        mistake: 'Calling the narrator "the author" when the narrator is a fictional character.',
        correction: 'Distinguish « la voz narrativa / el narrador » from « el autor / la autora ».',
      },
    ],
    extraQuestions: [
      {
        question: 'Which verb tense is standard when analyzing a Spanish literary extract in the HL Oral?',
        options: ['The present tense (el presente)', 'The future tense', 'The pluperfect exclusively'],
        correctIndex: 0,
        explanation: 'Literary commentary uses the present tense (« En este fragmento, el autor contrasta... »).',
      },
      {
        question: 'What does « poner de relieve » mean in literary analysis?',
        options: ['To highlight / emphasize clearly', 'To finish reading', 'To summarize the ending'],
        correctIndex: 0,
        explanation: 'Poner de relieve is a refined Spanish analytical verb ideal for HL commentary.',
      },
    ],
  },

  'spb-6-1': {
    learningObjectives: [
      'Link character dilemmas in Hispanic literature directly to social and historical context (el contexto sociocultural).',
      'Zoom out smoothly from the extract to the whole work (a lo largo de la obra).',
      'Describe layered characters with nuanced Spanish adjectives (desgarrado, resiliente, atrapado, rebelde).',
    ],
    keyDefinitions: [
      {
        term: 'a lo largo de la obra',
        definition: 'Throughout the entire work — smooth zoom-out phrase for the HL Oral.',
      },
      {
        term: 'un conflicto interior / moral',
        definition: 'An inner or moral conflict between duty and personal freedom.',
      },
      {
        term: 'la evolución del personaje',
        definition: 'Character development across the story.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: 'Extract-to-Whole-Work Zoom Bridge',
        expression: '« Este fragmento resulta decisivo porque, a lo largo de la obra, anticipa el conflicto entre... »',
        note: 'Anchor your points in exact lines from the extract first, then zoom out smoothly to the wider novel and Hispanic context.',
      },
    ],
    comparisonTable: {
      title: 'Nuanced Spanish Character Adjectives (HL)',
      headers: ['Basic', 'Precise HL Spanish', 'English'],
      rows: [
        ['triste / confuso', 'desgarrado(a) / desilusionado(a)', 'torn / disillusioned'],
        ['fuerte', 'resiliente / decidido(a)', 'resilient / determined'],
        ['atrapado', 'oprimido(a) / marginado(a)', 'oppressed / marginalized'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Translating "the book is about" literally as « el libro es sobre » instead of « la obra trata de / gira en torno a ».',
        correction: 'Use « La novela gira en torno a... » (revolves around) or « La obra aborda el tema de... ».',
      },
      {
        mistake: 'Forgetting to tie the literary work to Hispanic cultural context.',
        correction: 'Connect character pressures directly to real social norms, history, or family expectations of the setting.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which Spanish phrase translates "This novel revolves around the theme of..." most naturally?',
        options: [
          'Esta novela gira en torno al tema de...',
          'Esta novela es sobre el tema de...',
          'Esta novela hace el tema de...',
        ],
        correctIndex: 0,
        explanation: '« Girar en torno a » is an idiomatic, high-band Spanish literary expression.',
      },
      {
        question: 'What does « a lo largo de la obra » signal during the HL Oral?',
        options: [
          'Zooming out from the extract to patterns across the entire literary work',
          'Counting the number of pages',
          'Ending the oral early',
        ],
        correctIndex: 0,
        explanation: 'It clearly signposts your shift from micro-analysis to whole-work synthesis.',
      },
    ],
  },

  'spb-6-2': {
    learningObjectives: [
      'Transition smoothly from literary commentary into spontaneous Spanish discussion on a second IB theme.',
      'Use natural Spanish conversation starters (Es una pregunta muy interesante..., Si miramos la sociedad actual...) for confident fluency.',
      'Develop interactive, nuanced replies backed by concrete Hispanic or personal examples.',
    ],
    keyDefinitions: [
      {
        term: 'Es una pregunta muy interesante...',
        definition: 'That’s a very interesting question... (natural Spanish bridge giving you a moment to organize your answer).',
      },
      {
        term: 'Desde otra perspectiva / Matizando esta idea',
        definition: 'From another perspective / Adding nuance to this idea.',
      },
      {
        term: 'Conectar con la actualidad',
        definition: 'To connect a literary theme to modern real-world issues.',
      },
    ],
    formulasOrFrameworks: [
      {
        label: '3-Step Interactive Oral Reply (Spanish)',
        expression: '1. Direct answer (« Sin duda / Hasta cierto punto... ») → 2. Reasoning (« De hecho / Ya que... ») → 3. Concrete example (« Por ejemplo, hoy en día... »)',
        note: 'Aim for natural, engaged 30–45 second turns that invite real conversation rather than one-word answers.',
      },
    ],
    comparisonTable: {
      title: 'Natural Spanish Q&A Conversation Bridges',
      headers: ['Situation', 'Natural Spanish', 'English'],
      rows: [
        ['Agree with nuance', 'Estoy de acuerdo en parte, aunque también creo que...', 'I partly agree, though I also think that...'],
        ['Bridge to IB theme', 'Ese dilema conecta directamente con el tema de la identidad hoy.', 'That dilemma links directly to identity today.'],
        ['Rephrase clearly', 'Es decir, lo que quiero subrayar es que...', 'That is to say, what I want to emphasize is that...'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Using English fillers ("like", "um", "actually") when pausing to think.',
        correction: 'Use authentic Spanish thinking bridges: « Bueno, pues... », « A decir verdad... », « Lo cierto es que... ».',
      },
      {
        mistake: 'Giving short yes/no answers that force the examiner to keep pulling words out of you.',
        correction: 'Always add a « porque / ya que » reason plus a concrete example.',
      },
    ],
    extraQuestions: [
      {
        question: 'Which Spanish phrase buys natural thinking time while sounding fluent in the HL Oral?',
        options: [
          'Es una pregunta muy interesante; a decir verdad, creo que...',
          'Um, like, no sé.',
          'Sí, correcto.',
        ],
        correctIndex: 0,
        explanation: 'Authentic Spanish discourse bridges maintain smooth fluency and lift Criterion B2.',
      },
      {
        question: 'What does « Hasta cierto punto » mean when answering a debate question?',
        options: ['Up to a certain point / to some extent', 'Never at all', 'At the end of the book'],
        correctIndex: 0,
        explanation: '« Hasta cierto punto » lets you express mature, balanced nuance immediately.',
      },
    ],
  },
};

import type { DojoSubtopicPack } from './dojoContentTypes';

export const DOJO_HUMANITIES: Record<string, DojoSubtopicPack> = {
  // ─── ENGLISH A: LANGUAGE & LITERATURE (15) ────────────────────────────────
  'eng-1-0': {
    learningObjectives: [
      'Distinguish grammatical and lexical register from attitudinal tone in unseen Paper 1 texts.',
      'Analyze how syntactic pacing (parataxis vs. hypotaxis) and semantic fields guide reader judgment.',
      'Embed concise textual quotations directly into analytical claims linking micro-choices to purpose.',
    ],
    keyDefinitions: [
      { term: 'Register', definition: 'The level of formality and social distance encoded in diction and syntax (frozen, formal, consultative, casual, intimate).' },
      { term: 'Tone', definition: 'The speaker\'s implied attitude toward the subject or audience (e.g., sardonic, elegiac, urgent, clinical).' },
      { term: 'Semantic Field', definition: 'A recurring cluster of words linked by a shared conceptual domain (e.g., warfare, pathology, finance) that frames an issue ideologically.' },
    ],
    formulasOrFrameworks: [
      { label: 'Criterion B Analytical Chain', expression: 'Authorial Choice + Embedded Micro-Quote -> Immediate Mechanism -> Audience Effect -> Overall Purpose', note: 'Never stop at naming a literary device; trace how it shifts the implied reader\'s evaluation.' },
      { label: 'Syntactic Pacing Contrast', expression: 'Parataxis (short, coordinated clauses) vs. Hypotaxis (nested subordinate clauses)', note: 'Parataxis accelerates urgency or bluntness; hypotaxis builds qualification, irony, or reflective complexity.' },
    ],
    comparisonTable: {
      title: 'Stylistic Features & Typical Reader Effects',
      headers: ['Feature', 'Textual Signal', 'Analytical Effect on Reader'],
      rows: [
        ['High formal register', 'Latinate diction, passive voice, nominalization', 'Projects institutional authority and emotional detachment'],
        ['Colloquial / direct address', 'Contractions, second-person "you", idioms', 'Creates intimacy, immediacy, or populist solidarity'],
        ['Extended semantic field', 'Repeated lexical echoes (e.g., medical/military)', 'Subtly normalizes a specific ideological framing of the topic'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing "the author uses tone" or "this creates a positive tone" without a precise adjective.', correction: 'Always qualify tone with exact attitudinal adjectives (e.g., "wryly skeptical", "cautiously conciliatory") backed by diction.' },
      { mistake: 'Saying "this makes the reader want to read on" as an analytical effect.', correction: 'Specify the cognitive or emotional shift produced (e.g., "provokes moral urgency by equating policy neglect with bodily harm").' },
    ],
    extraQuestions: [
      {
        question: 'An investigative article opens with three short declarative sentences ("No alarm sounded. No inspector arrived. Twelve valves failed.") before switching to complex multi-clause analysis. What is the primary effect of this syntactic shift?',
        options: [
          'It proves the journalist lacks formal training in academic prose.',
          'The blunt parataxis dramatizes sudden systemic failure before hypotaxis restores analytical authority.',
          'It changes the genre of the article from non-literary journalism into lyric poetry.',
        ],
        correctIndex: 1,
        explanation: 'Contrasting clipped paratactic clauses with complex explanation creates immediate dramatic impact followed by investigative credibility.',
      },
      {
        question: 'Which statement accurately distinguishes register from tone in a Paper 1 commentary?',
        options: [
          'Register refers to the social formality of language, whereas tone captures the speaker\'s attitude toward the topic or audience.',
          'Register only applies to spoken speeches, whereas tone only applies to printed essays.',
          'Register and tone are identical synonyms and should be used interchangeably.',
        ],
        correctIndex: 0,
        explanation: 'A text can maintain a high formal register while simultaneously conveying a bitingly sarcastic or indignant tone.',
      },
    ],
  },
  'eng-1-1': {
    learningObjectives: [
      'Identify structural, typographic, and visual conventions across non-literary text types (op-eds, infographics, speeches, cartoons, essays).',
      'Analyze interplay between visual layout (salience, vectors, color contrast) and verbal copy.',
      'Connect paratextual markers (headlines, bylines, venue) to implied readership and ethos.',
    ],
    keyDefinitions: [
      { term: 'Visual Salience', definition: 'The degree to which an element attracts the eye first via size, contrast, foreground placement, or color isolation.' },
      { term: 'Anchorage (Barthes)', definition: 'Verbal text (caption, headline, label) that pins down one preferred interpretation of an otherwise ambiguous image.' },
      { term: 'Paratext', definition: 'Framing elements around the main body — headlines, subheads, dates, logos, captions — that signal authority and audience.' },
    ],
    formulasOrFrameworks: [
      { label: 'Multimodal Reading Framework', expression: 'Layout & Gaze Vector -> Typography & Color -> Image-Caption Tension -> Persuasive Purpose', note: 'For visual texts on Paper 1, dedicate roughly half your analysis to graphic conventions.' },
      { label: 'Rhetorical Triad (Aristotle)', expression: 'Ethos (credibility) · Pathos (emotion) · Logos (evidence/reasoning)', note: 'Always explain *how* a concrete feature builds ethos/pathos/logos rather than merely labeling it.' },
    ],
    comparisonTable: {
      title: 'Non-Literary Text Types & Signature Conventions',
      headers: ['Text Type', 'Core Conventions to Analyze', 'Primary Communicative Goal'],
      rows: [
        ['Op-Ed / Column', 'Headline hook, thesis, concession/rebuttal, voice', 'Persuade informed public readers on a topical debate'],
        ['Infographic', 'Data hierarchy, iconography, color coding, white space', 'Compress complex statistics into rapid visual comprehension'],
        ['Editorial Cartoon', 'Caricature, scale distortion, symbolism, ironic caption', 'Satirize political hypocrisy or institutional failure'],
        ['Public Speech', 'Anaphora, tricolon, inclusive "we", cadence, call to action', 'Unite a live audience around shared values or action'],
      ],
    },
    commonMistakes: [
      { mistake: 'Analyzing only the printed words of an infographic or cartoon while ignoring layout, font weight, and spatial proportion.', correction: 'Treat visual choices as deliberate authorial craft on equal footing with verbal diction.' },
      { mistake: 'Describing an image literally ("there is a big red arrow") without evaluating its symbolic or persuasive effect.', correction: 'Link graphic features directly to meaning ("the oversized crimson arrow directs the gaze downward, visually enacting economic decline").' },
    ],
    extraQuestions: [
      {
        question: 'In an advocacy poster, a smiling corporate executive looms twice as large as a row of miniature factory workers below him. Which visual convention is being used?',
        options: [
          'Enjambment and caesura.',
          'Proportional scale distortion and vertical hierarchy to symbolize power asymmetry.',
          'Neutral documentary photojournalism.',
        ],
        correctIndex: 1,
        explanation: 'Exaggerated vertical scale visually encodes unequal economic and political power without needing explicit commentary.',
      },
      {
        question: 'Why does a public health infographic pair one bold sans-serif headline statistic with minimalist monochrome icons?',
        options: [
          'To hide the source of its statistical claims from readers.',
          'To establish immediate visual salience and cognitive clarity for time-pressed public audiences.',
          'Because infographics are prohibited from using any verbal captions.',
        ],
        correctIndex: 1,
        explanation: 'Infographics reduce cognitive friction by combining high-salience typographic hierarchy with instantly decodable icons.',
      },
    ],
  },
  'eng-1-2': {
    learningObjectives: [
      'Evaluate how delivery medium and platform affordances reshape tone, nuance, and audience engagement.',
      'Distinguish between implied target readership and resistant or secondary audiences.',
      'Analyze genre subversion where an author repurposes familiar formal conventions for irony or critique.',
    ],
    keyDefinitions: [
      { term: 'Medium Affordances', definition: 'The communicative possibilities and limits built into a platform (e.g., scroll pacing, hyperlinks, broadcast audio, print permanence).' },
      { term: 'Implied Readership', definition: 'The ideal audience assumed by a text\'s vocabulary, cultural references, and publication venue.' },
      { term: 'Genre Subversion', definition: 'Deliberately borrowing a recognizable form (e.g., a recipe or safety manual) to deliver unexpected satirical or political critique.' },
    ],
    formulasOrFrameworks: [
      { label: 'Medium-Reception Lens', expression: 'Platform Context -> Consumption Habit (skimming / live listening / close reading) -> Structural Adaptation', note: 'Explain *why* the text looks and sounds the way it does in its native medium.' },
    ],
    comparisonTable: {
      title: 'How Medium Alters Persuasive Strategy',
      headers: ['Medium', 'Audience Consumption Mode', 'Typical Structural Consequence'],
      rows: [
        ['Long-form print essay', 'Sustained, reflective reading', 'Extended analogies, nuanced concessions, layered syntax'],
        ['Digital thread / social post', 'Rapid scrolling, mobile screen', 'Punchy hooks, short paragraphs, shareable aphorisms'],
        ['Live keynote / podcast', 'Auditory, real-time pacing', 'Rhetorical repetition, vocal signposting, direct audience rapport'],
      ],
    },
    commonMistakes: [
      { mistake: 'Treating a transcribed speech or website landing page as if it were a static printed essay.', correction: 'Acknowledge oral cadence, interactive navigation, or scroll hierarchy as part of meaning-making.' },
      { mistake: 'Assuming every reader reacts identically ("all readers will feel outraged").', correction: 'Distinguish the intended audience\'s likely response from how skeptical or secondary readers might resist the framing.' },
    ],
    extraQuestions: [
      {
        question: 'A digital magazine breaks a 2,000-word climate feature into short sections separated by bold pull-quotes and embedded interactive charts. How does medium shape this design?',
        options: [
          'It accommodates online scanning habits while re-anchoring attention at key evidentiary peaks.',
          'It removes all persuasive intent from the article.',
          'It proves the author could not construct standard paragraphs.',
        ],
        correctIndex: 0,
        explanation: 'Online long-reads use visual chunking and pull-quotes to sustain engagement across screen-based reading environments.',
      },
      {
        question: 'What creates the persuasive power of an anti-war pamphlet formatted as a polite "Etiquette Guide for Polite Citizens"?',
        options: [
          'Its strict adherence to traditional military reporting rules.',
          'Genre subversion: the incongruity between genteel manners and wartime violence exposes moral complacency.',
          'Its refusal to imply any specific audience.',
        ],
        correctIndex: 1,
        explanation: 'Subverting an etiquette manual uses ironic clash between form and content to sharpen political satire.',
      },
    ],
  },
  'eng-2-0': {
    learningObjectives: [
      'Distinguish historical context of production from shifting contexts of reception.',
      'Integrate cultural, political, and social context organically into close textual analysis.',
      'Avoid reductive biographical determinism when interpreting characters and narrators.',
    ],
    keyDefinitions: [
      { term: 'Context of Production', definition: 'The historical, political, economic, and literary conditions surrounding a text\'s original creation.' },
      { term: 'Context of Reception', definition: 'The cultural norms, beliefs, and lived realities shaping how later or global audiences interpret the text.' },
      { term: 'Biographical Fallacy', definition: 'The flawed assumption that a fictional speaker or character directly expresses the author\'s personal feelings.' },
    ],
    formulasOrFrameworks: [
      { label: 'Organic Context Integration', expression: 'Textual Detail -> Historical/Cultural Pressure Embedded in It -> Authorial Critique or Reflection', note: 'Never write a standalone "history dump" paragraph detached from textual craft.' },
    ],
    comparisonTable: {
      title: 'Production Context vs. Reception Context',
      headers: ['Dimension', 'Context of Production', 'Context of Reception'],
      rows: [
        ['Core question', 'What pressures shaped how the author wrote this?', 'How do different audiences decode this today?'],
        ['Evidence base', 'Period censorship, class/gender laws, literary conventions', 'Modern critical shifts, cross-cultural stagings, reader expectations'],
        ['Essay placement', 'Woven directly into close analysis of motifs/dialogue', 'Used to evaluate enduring relevance or contested readings'],
      ],
    },
    commonMistakes: [
      { mistake: 'Opening a Paper 2 essay with a 200-word historical biography before mentioning either literary work.', correction: 'Begin immediately with a conceptual thesis and bring historical facts in only where they unlock a specific textual choice.' },
      { mistake: 'Equating the narrator\'s views directly with the author\'s personal beliefs.', correction: 'Separate narrator/persona from author; examine where the author signals ironic distance.' },
    ],
    extraQuestions: [
      {
        question: 'Why does an IB examiner penalize a paragraph that summarizes 1920s American economics without quoting or referencing The Great Gatsby?',
        options: [
          'Because Paper 2 forbids mentioning historical periods.',
          'Because unanchored historical summary demonstrates background recall rather than literary analysis of how context operates inside the text.',
          'Because economics is only permitted in Group 3 essays.',
        ],
        correctIndex: 1,
        explanation: 'Context earns Criterion A/B marks only when linked explicitly to language, symbolism, character, or structure.',
      },
      {
        question: 'When analyzing an ironic dramatic monologue, which phrasing avoids the biographical fallacy?',
        options: [
          '"The poet clearly believes his wife deserves punishment."',
          '"Through the Duke\'s possessive diction, Browning exposes aristocratic entitlement rather than endorsing it."',
          '"Because the poet lived in Italy, the Duke is actually the poet himself."',
        ],
        correctIndex: 1,
        explanation: 'Distinguishing the speaker (the Duke) from the author (Browning) captures dramatic irony accurately.',
      },
    ],
  },
  'eng-2-1': {
    learningObjectives: [
      'Apply critical lenses (feminist, postcolonial, Marxist, ecocritical) to uncover fresh textual meanings.',
      'Explain how textual ambiguity sustains contrasting interpretations and adaptations across eras.',
      'Balance acknowledgment of multiple readings with a decisive, evidence-backed thesis.',
    ],
    keyDefinitions: [
      { term: 'Critical Lens', definition: 'An interpretive framework (e.g., postcolonial, feminist, Marxist) that foregrounds specific power relations and silences in a text.' },
      { term: 'Polysemy / Ambiguity', definition: 'A text\'s capacity to sustain multiple valid interpretations simultaneously through open endings, irony, or layered symbols.' },
      { term: 'Canon Re-evaluation', definition: 'Re-examining historically celebrated texts to question assumptions about empire, gender, or class that original readers took for granted.' },
    ],
    formulasOrFrameworks: [
      { label: 'Dual-Reception Pivot', expression: 'Original Audience Reading (normative assumptions) -> Contemporary/Critical Reading (exposed tension)', note: 'Ground both readings in exact textual evidence rather than abstract theory.' },
    ],
    comparisonTable: {
      title: 'Four High-Utility IB Critical Lenses',
      headers: ['Lens', 'Primary Analytical Focus', 'Key Textual Questions'],
      rows: [
        ['Feminist', 'Gender roles, domestic agency, patriarchal language', 'Who holds speech authority and who is objectified?'],
        ['Postcolonial', 'Empire, linguistic erasure, hybridity, "Othering"', 'How are colonized voices represented or silenced?'],
        ['Marxist', 'Class hierarchy, commodification, labor alienation', 'How do material wealth and ideology shape moral choices?'],
        ['Ecocritical', 'Human-nature hierarchy, ecological extraction', 'Is nature portrayed as passive backdrop or active agency?'],
      ],
    },
    commonMistakes: [
      { mistake: 'Name-dropping theorists ("Marx said...") without demonstrating how the lens illuminates specific lines in the text.', correction: 'Let the lens generate sharper close-reading questions anchored in concrete imagery, dialogue, and structure.' },
      { mistake: 'Judging historical texts simplistically as "bad" instead of analyzing their ideological tensions.', correction: 'Show how texts can both reproduce and destabilize the dominant norms of their era.' },
    ],
    extraQuestions: [
      {
        question: 'How does a postcolonial reading of a 19th-century travel narrative differ from its original Victorian reception?',
        options: [
          'It ignores the text\'s language and only counts page numbers.',
          'It interrogates how seemingly "objective" descriptions exoticize local populations and legitimize imperial control.',
          'It assumes the Victorian audience had identical values to 21st-century readers.',
        ],
        correctIndex: 1,
        explanation: 'Postcolonial criticism exposes hidden ideological framing in diction, gaze, and narrative authority.',
      },
      {
        question: 'Which textual feature most strongly enables a classic play to support sharply different stage productions across centuries?',
        options: [
          'Deliberate moral ambiguity, subtext, and unresolved character motives.',
          'Explicit stage directions explaining the single correct political opinion.',
          'Total absence of conflict between characters.',
        ],
        correctIndex: 0,
        explanation: 'Unresolved subtext and moral complexity allow directors to emphasize different power dynamics in new eras.',
      },
    ],
  },
  'eng-2-2': {
    learningObjectives: [
      'Analyze how focalization and narrative voice allocate empathy, authority, and credibility.',
      'Identify structural silence, mediation, and framing devices that marginalize or elevate voices.',
      'Connect textual representation to the IB course concepts of Perspective, Identity, and Power.',
    ],
    keyDefinitions: [
      { term: 'Focalization', definition: 'The perceptual perspective through whose consciousness events, characters, and judgments are filtered.' },
      { term: 'Mediated Voice', definition: 'A marginalized perspective reported secondhand through a dominant narrator rather than speaking directly.' },
      { term: 'Counter-Narrative', definition: 'A story or framing that challenges dominant stereotypes by centering lived agency and nuance.' },
    ],
    formulasOrFrameworks: [
      { label: 'Representation Audit', expression: 'Who Speaks? -> Who Is Spoken About? -> Whose Gaze Frames the Scene? -> Ideological Consequence', note: 'Applies equally to novels, plays, journalism, and visual photography.' },
    ],
    comparisonTable: {
      title: 'Narrative & Visual Framing Choices',
      headers: ['Technique', 'Dominant / Distancing Effect', 'Humanizing / Counter-Narrative Effect'],
      rows: [
        ['Dialogue allocation', 'Interrupted speech, summarized indirectly', 'Uninterrupted direct speech with rhetorical command'],
        ['Camera / visual angle', 'High-angle crowd shots anonymizing subjects', 'Eye-level close-ups restoring individual dignity'],
        ['Naming & epithets', 'Reduced to role or demographic label', 'Named individuals with distinct interiority'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing first-person narration with automatic reliability.', correction: 'Evaluate whether a first-person narrator displays blind spots, self-justification, or ideological bias.' },
      { mistake: 'Noticing only what is explicitly stated while overlooking who is left completely silent.', correction: 'Analyze textual omissions — who never gets a line of dialogue or a point-of-view chapter — as deliberate representation choices.' },
    ],
    extraQuestions: [
      {
        question: 'In a newspaper report on housing displacement, developers are quoted by full name and title while evicted residents are paraphrased collectively as "local complaints." What does this framing achieve?',
        options: [
          'It distributes institutional credibility equally across both stakeholders.',
          'It privileges corporate authority through direct individualized speech while depersonalizing residents.',
          'It proves the newspaper is a fictional short story.',
        ],
        correctIndex: 1,
        explanation: 'Direct quotation with credentials grants ethos, whereas collective paraphrase flattens marginalized individuals into an abstract nuisance.',
      },
      {
        question: 'Why might an author choose an unreliable dominant-class narrator to expose social injustice?',
        options: [
          'So the narrator\'s casual self-contradictions allow readers to diagnose systemic prejudice independently through dramatic irony.',
          'Because authors cannot write from marginalized perspectives.',
          'To eliminate all ambiguity from the story.',
        ],
        correctIndex: 0,
        explanation: 'Unreliable narration creates ironic distance, inviting the reader to critique the ideology the narrator takes for granted.',
      },
    ],
  },
  'eng-3-0': {
    learningObjectives: [
      'Deconstruct Paper 2 prompts into command terms, conceptual anchors, and evaluative qualifiers.',
      'Construct an evaluative comparative thesis arguing *how* and *why* two works converge and diverge.',
      'Organize Paper 2 essays using integrated point-by-point comparative paragraphs with balanced depth.',
    ],
    keyDefinitions: [
      { term: 'Comparative Thesis', definition: 'A unified evaluative claim stating both a shared thematic nexus and the contrasting authorial methods/conclusions of two works.' },
      { term: 'Axis of Comparison', definition: 'A conceptual lens (e.g., spatial confinement, disrupted chronology, symbolic objects) used to structure a comparative body paragraph.' },
      { term: 'Block vs. Integrated Structure', definition: 'Block separates Text A and Text B into isolated halves; Integrated weaves both texts together within every analytical section.' },
    ],
    formulasOrFrameworks: [
      { label: 'Band 7 Paper 2 Thesis Template', expression: 'While both [Author A] and [Author B] explore [Prompt Concept] to critique [Shared Tension], [Author A] deploys [Method A] to show [Outcome A], whereas [Author B] uses [Method B] to suggest [Outcome B].', note: 'Guarantees immediate synthesis of similarity AND meaningful divergence.' },
    ],
    comparisonTable: {
      title: 'Paper 2 Essay Structures Compared',
      headers: ['Structure', 'Criterion B/C Impact', 'Examiner Verdict'],
      rows: [
        ['Block (Text A then Text B)', 'Comparison delayed until the end; risks two mini-essays', 'Often capped in middle bands for Criterion C'],
        ['Alternating ABAB with weak links', 'Superficial transitions ("Similarly in Text B...")', 'Moderate — lacks conceptual synthesis'],
        ['Integrated point-by-point axes', 'Sustained comparison of craft and effect in every paragraph', 'Highest-scoring architecture for Bands 6–7'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing a 75%/25% essay that analyzes one favorite book deeply and tacks on the second work briefly.', correction: 'Aim for ~50/50 textual depth across both works in every comparative section.' },
      { mistake: 'Answering a pre-memorized theme instead of the exact wording and qualifier of the chosen exam prompt.', correction: 'Mirror and interrogate the prompt\'s exact keywords in your thesis and every topic sentence.' },
    ],
    extraQuestions: [
      {
        question: 'Which Paper 2 thesis statement best satisfies Criterion A, B, and C?',
        options: [
          '"Both Macbeth and A Doll\'s House show deception, which is an important theme in literature."',
          '"While both Shakespeare and Ibsen use domestic concealment to expose ambition and powerlessness, Shakespeare dramatizes deception as moral self-destruction through blood imagery, whereas Ibsen portrays Nora\'s secrecy as a survival strategy within patriarchal law."',
          '"I will first summarize Macbeth and then discuss A Doll\'s House."',
        ],
        correctIndex: 1,
        explanation: 'It establishes a shared thematic axis while explicitly contrasting authorial methods and ideological implications.',
      },
      {
        question: 'Before outlining a Paper 2 essay, why should you underline qualifiers such as "to what extent" or "in what ways"?',
        options: [
          'They dictate the evaluative scope of your argument rather than merely asking for description.',
          'They tell you how many quotes to memorize.',
          'They are optional filler words added by exam writers.',
        ],
        correctIndex: 0,
        explanation: 'Evaluative qualifiers require weighing nuances, counter-examples, and degrees of effectiveness rather than listing plot examples.',
      },
    ],
  },
  'eng-3-1': {
    learningObjectives: [
      'Contrast how divergent stylistic or genre choices shape distinct reader responses to the same thematic tension.',
      'Use precise comparative connectives to spotlight deliberate artistic divergence.',
      'Integrate accurate memorized micro-quotes and exact structural moments from both works.',
    ],
    keyDefinitions: [
      { term: 'Craft Divergence', definition: 'The deliberate contrast between how two authors use form, structure, or voice to produce different effects on a shared theme.' },
      { term: 'Brechtian Alienation (Verfremdungseffekt)', definition: 'Theatrical techniques that disrupt emotional immersion so the audience critiques social structures rationally.' },
      { term: 'Micro-Quotation', definition: 'A brief 2–6 word phrase recalled accurately and embedded inside analytical syntax during closed-book exams.' },
    ],
    formulasOrFrameworks: [
      { label: 'Analytical Contrast Pivot', expression: 'Whereas [Author A] externalizes [Theme] via [Genre Device A] to provoke [Effect A], [Author B] internalizes it through [Genre Device B] to elicit [Effect B].', note: 'Moves directly from feature comparison to evaluation of reader/audience effect.' },
    ],
    comparisonTable: {
      title: 'Cross-Genre Craft Equivalents for Paper 2',
      headers: ['Thematic Purpose', 'Drama Technique', 'Prose Fiction Technique'],
      rows: [
        ['Revealing hidden guilt', 'Soliloquy, lighting shift, auditory motif', 'Free indirect discourse, recurring symbolic motif'],
        ['Showing social entrapment', 'Claustrophobic single set, doorway blocking', 'Cyclical chapters, restricted first-person focalization'],
        ['Creating ironic tension', 'Dramatic irony, contrasting stage action vs. dialogue', 'Unreliable narrator contradicting observable facts'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using vague additive transitions ("Also", "Another example is") instead of analytical contrasts.', correction: 'Use evaluative pivots ("Conversely", "By contrast", "While X intensifies empathy..., Y intentionally fractures it...").' },
      { mistake: 'Referring to a play\'s audience as "readers" or calling a drama a "novel."', correction: 'Use genre-exact terminology ("audience", "spectators", "playwright", "staging") throughout.' },
    ],
    extraQuestions: [
      {
        question: 'When comparing a lyric novel and an expressionist play on the theme of grief, what elevates Criterion B analysis?',
        options: [
          'Arguing that prose is inherently better than theater.',
          'Comparing how interior sensory metaphors cultivate private empathy in the novel, whereas distorted staging externalizes grief into public spectacle in the play.',
          'Listing character names from both works without discussing style.',
        ],
        correctIndex: 1,
        explanation: 'Linking genre-specific methods to contrasting audience experiences proves deep appreciation of authorial craft.',
      },
      {
        question: 'In a closed-book Paper 2 exam, what counts as strong textual evidence if you cannot recall a long sentence verbatim?',
        options: [
          'Inventing a fake quotation inside quotation marks.',
          'Combining accurate 2–5 word micro-quotes with precise references to structural turning points, staging cues, or recurring motifs.',
          'Writing only abstract generalizations about human nature.',
        ],
        correctIndex: 1,
        explanation: 'Never fabricate quotations; exact micro-quotes paired with sharp structural and stylistic references earn top-band marks.',
      },
    ],
  },
  'eng-3-2': {
    learningObjectives: [
      'Apply genre-accurate terminology to drama, prose fiction, and poetry.',
      'Analyze stagecraft (proxemics, lighting, subtext), narrative craft (focalization, chronology), and poetic craft (volta, enjambment, caesura).',
      'Explain how breaking a formal convention generates thematic meaning.',
    ],
    keyDefinitions: [
      { term: 'Proxemics & Blocking', definition: 'The physical spacing, movement, and positioning of actors on stage to encode intimacy, dominance, or alienation.' },
      { term: 'Free Indirect Discourse', definition: 'Third-person narration that absorbs a character\'s vocabulary, rhythm, and emotional bias without quotation marks.' },
      { term: 'Volta', definition: 'The rhetorical or emotional turning point in a poem (classically at line 9 or 13 of a sonnet) signaling a shift in perspective.' },
    ],
    formulasOrFrameworks: [
      { label: 'Form-Breaks-Meaning Principle', expression: 'Established Genre Convention -> Deliberate Disruption (broken meter / fourth-wall break / fractured timeline) -> Thematic Meaning', note: 'Whenever form cracks, ask what psychological or ideological stability is cracking with it.' },
    ],
    comparisonTable: {
      title: 'Genre-Specific Analytical Toolkit',
      headers: ['Genre', 'Structural Features', 'Micro-Level Craft Features'],
      rows: [
        ['Drama', 'Act division, single/shifting sets, climax timing', 'Stage directions, stichomythia, subtext, lighting/sound'],
        ['Prose Fiction', 'Frame narrative, analepsis/prolepsis, pacing', 'Focalization, free indirect discourse, lexical motifs'],
        ['Poetry', 'Stanza architecture, rhyme scheme, volta placement', 'Enjambment, caesura, meter shifts, sibilance/plosives'],
      ],
    },
    commonMistakes: [
      { mistake: 'Treating a drama strictly as printed dialogue while ignoring stage directions, silence, and visual props.', correction: 'Analyze live theatrical elements — props, lighting, pauses, exits — as integral authorial choices.' },
      { mistake: 'Spotting enjambment or alliteration in a poem without linking sound/lineation to emotional or conceptual meaning.', correction: 'Show how the line break creates hesitation, momentum, or double meaning at that exact word.' },
    ],
    extraQuestions: [
      {
        question: 'In a play, two characters exchange crisp, one-line alternating insults that mirror each other\'s wording. What dramatic technique is this, and what effect does it create?',
        options: [
          'Soliloquy — slowing the pace to invite quiet reflection.',
          'Stichomythia — accelerating verbal combat and exposing symmetrical hostility or tension.',
          'Frame narration — summarizing events ten years later.',
        ],
        correctIndex: 1,
        explanation: 'Stichomythia uses rapid alternating single lines to heighten dramatic tension and duel-like rhetorical conflict.',
      },
      {
        question: 'How does mid-line caesura followed by enjambment shape meaning in a poem about loss?',
        options: [
          'The caesura enacts emotional arrest or hesitation, while enjambment spills unresolved feeling across the stanza boundary.',
          'It proves the poet forgot where the rhyme belonged.',
          'It converts the poem into a non-literary newspaper article.',
        ],
        correctIndex: 0,
        explanation: 'Punctuated pauses (caesura) and run-on lines (enjambment) physically enact emotional fracture and spillover.',
      },
    ],
  },
  'eng-4-0': {
    learningObjectives: [
      'Formulate a focused Global Issue meeting all three IB criteria: wide significance, transnational reach, and everyday local impact.',
      'Refine broad themes into arguable conceptual tensions linked to the 5 IB Fields of Inquiry.',
      'Verify that one literary work and one non-literary body of work genuinely illuminate the exact same issue.',
    ],
    keyDefinitions: [
      { term: 'Global Issue (IB IO)', definition: 'A focused, transnational concern of wide significance whose effects are observable in everyday local contexts.' },
      { term: 'Fields of Inquiry', definition: 'The five IB thematic umbrellas: Culture/Identity/Community; Beliefs/Values/Education; Politics/Power/Justice; Art/Creativity/Imagination; Science/Technology/Environment.' },
      { term: 'Narrowing Axis', definition: 'Specifying the exact mechanism, stakeholder, or cultural tension so a 10-minute oral stays laser-focused.' },
    ],
    formulasOrFrameworks: [
      { label: 'Three-Gate Global Issue Filter', expression: '1. Wide Significance + 2. Transnational Scope + 3. Everyday Local Manifestation', note: 'If your issue is limited to one historical date or one fictional plot point, it fails Gate 2 and Gate 3.' },
    ],
    comparisonTable: {
      title: 'Refining Weak Topics into Band 7 Global Issues',
      headers: ['Weak Broad Topic', 'Why It Underperforms', 'Focused Band 7 Global Issue'],
      rows: [
        ['"Climate change"', 'Too vast; invites vague generalities', 'How corporate greenwashing shifts ecological guilt onto individual consumers'],
        ['"Women in the 1800s"', 'Historically locked; not contemporary/local', 'How domestic expectations constrain women\'s economic and artistic autonomy'],
        ['"War"', 'Descriptive label, no analytical tension', 'How state propaganda sanitizes violence to sustain civilian compliance'],
      ],
    },
    commonMistakes: [
      { mistake: 'Choosing a Global Issue that fits Text A naturally but has to be awkwardly forced onto Text B.', correction: 'Test both extracts side-by-side first; adjust the Global Issue wording so both creators engage it organically.' },
      { mistake: 'Using a single-word abstract noun ("racism", "power", "media") as your Global Issue.', correction: 'Phrase the Global Issue as a sharp 10–18 word conceptual clause capturing cause, mechanism, and human impact.' },
    ],
    extraQuestions: [
      {
        question: 'Why would "The 1917 Russian Revolution" fail as an IB Individual Oral Global Issue?',
        options: [
          'Because it is locked to one past national event rather than operating transnationally in everyday local contexts today.',
          'Because history cannot be discussed in English A.',
          'Because it is too focused on literary techniques.',
        ],
        correctIndex: 0,
        explanation: 'A Global Issue must transcend a single historical event; reframe it conceptually (e.g., "how revolutionary propaganda suppresses dissent").',
      },
      {
        question: 'Which pairing satisfies the official IB Lang & Lit Individual Oral text requirements?',
        options: [
          'Two non-literary advertising campaigns.',
          'One literary work (40-line max extract) and one non-literary body of work (extract/visual) addressing the same Global Issue.',
          'Two chapters from the same novel.',
        ],
        correctIndex: 1,
        explanation: 'Language & Literature requires pairing one literary work with one non-literary body of work.',
      },
    ],
  },
  'eng-4-1': {
    learningObjectives: [
      'Balance analysis across all four required IO quadrants: Literary Extract, Whole Literary Work, Non-Literary Extract, and Wider Body of Work.',
      'Select stylistically rich extracts (up to 40 lines) that allow crisp micro-level craft analysis.',
      'Trace recurring authorial patterns from the extract outward to the complete work and wider BoW.',
    ],
    keyDefinitions: [
      { term: 'Body of Work (BoW)', definition: 'A curated group of non-literary texts sharing the same creator (e.g., one cartoonist, photojournalist, columnist, or campaign).' },
      { term: 'Four-Quadrant Balance', definition: 'Giving sustained analytical weight to Extract 1, Whole Work 1, Extract 2, and Wider BoW 2.' },
      { term: 'Clean Extract', definition: 'An unannotated copy (max 40 lines for prose/poetry/drama) with line numbers used during the oral.' },
    ],
    formulasOrFrameworks: [
      { label: 'Zoom-In / Zoom-Out Ratio', expression: '~2.5 min Extract Micro-Analysis + ~1.5 min Whole Work / BoW Synthesis (per text)', note: 'Cite exact line numbers when zoomed in, then name 2–3 other scenes/pieces when zoomed out.' },
    ],
    comparisonTable: {
      title: 'The Four IO Quadrants & Required Evidence',
      headers: ['Quadrant', 'What Examiners Listen For', 'Common Omission Trap'],
      rows: [
        ['Literary Extract', 'Close reading of diction, syntax, imagery, structure with line refs', 'Paraphrasing plot instead of analyzing craft'],
        ['Whole Literary Work', 'How the extract connects to broader motifs, arc, or climax', 'Mentioning the rest of the novel only in one closing sentence'],
        ['Non-Literary Extract', 'Text-type conventions (visuals, typography, rhetoric, layout)', 'Ignoring visual/multimodal design'],
        ['Wider Body of Work', 'Patterns across 2–3 other texts by the same creator/outlet', 'Analyzing only one isolated article or ad'],
      ],
    },
    commonMistakes: [
      { mistake: 'Picking a 40-line extract that is purely plot action with minimal imagery or stylistic density.', correction: 'Select a pivotal passage packed with contrast, symbolism, voice shifts, or visual-verbal tension.' },
      { mistake: 'Treating a single isolated advertisement as a "Body of Work" without referencing other pieces from the same campaign or creator.', correction: 'Always anchor the extract inside a defined BoW of multiple pieces by the same creator.' },
    ],
    extraQuestions: [
      {
        question: 'In a Language & Literature Individual Oral, what defines a valid non-literary Body of Work (BoW)?',
        options: [
          'Any random collection of five articles found on Google about the same topic.',
          'Multiple non-literary texts produced by the same creator (e.g., same cartoonist, filmmaker, photographer, or columnist).',
          'A single poem paired with a movie review.',
        ],
        correctIndex: 1,
        explanation: 'A BoW requires shared authorship/creatorship so you can analyze recurring stylistic choices across multiple texts.',
      },
      {
        question: 'Why should you cite exact line numbers ("In lines 14–16...") during your Individual Oral?',
        options: [
          'It wastes time so you reach 10 minutes faster.',
          'It allows the teacher and IB moderator to track your micro-level textual evidence effortlessly (Criterion A & C).',
          'It replaces the need to discuss the wider work.',
        ],
        correctIndex: 1,
        explanation: 'Clear line references keep close analysis grounded, verifiable, and well-organized.',
      },
    ],
  },
  'eng-4-2': {
    learningObjectives: [
      'Execute the 1–4–4–1 minute Individual Oral pacing structure reliably without rushing Text B.',
      'Design a compliant 10-bullet outline sheet that cues timing, line numbers, and key craft terms.',
      'Leverage the 5-minute teacher follow-up discussion to deepen analysis and recover any under-developed quadrant.',
    ],
    keyDefinitions: [
      { term: '1–4–4–1 Pacing Model', definition: '1 min intro (Global Issue + thesis), 4 min Text 1, 4 min Text 2, 1 min synthesis.' },
      { term: '10-Bullet Outline', definition: 'The sole permitted note sheet (max 10 brief bullet points, not full scripted prose) brought into the IO room.' },
      { term: 'Criterion D (Language)', definition: 'Assesses clear, accurate, varied academic register delivered naturally with precise analytical terminology.' },
    ],
    formulasOrFrameworks: [
      { label: 'IO Timing Checkpoints', expression: '0:00–1:00 Intro · 1:00–5:00 Literary · 5:00–9:00 Non-Literary · 9:00–10:00 Synthesis · 10:00–15:00 Q&A', note: 'Never cross 5:15 on Text 1; your second text carries equal rubric weight.' },
    ],
    comparisonTable: {
      title: 'Individual Oral Assessment Criteria (40 Marks Total)',
      headers: ['Criterion', 'Marks', 'What Secures 9–10/10'],
      rows: [
        ['A: Knowledge, Understanding & Interpretation', '10', 'Perceptive insight into GI across both extracts AND whole work/BoW'],
        ['B: Analysis & Evaluation', '10', 'Consistent evaluation of authorial/visual choices shaping GI'],
        ['C: Focus & Organization', '10', 'Balanced timing, clear signposting, sustained focus on GI'],
        ['D: Language', '10', 'Precise, formal, fluent academic delivery with subject terminology'],
      ],
    },
    commonMistakes: [
      { mistake: 'Spending 6.5 minutes on the literary work and scrambling through the non-literary BoW in 2.5 minutes.', correction: 'Practice strictly with a visible timer and set a hard transition signal at 5:00.' },
      { mistake: 'Memorizing a rigid word-for-word script that sounds robotic and collapses during the 5-minute Q&A.', correction: 'Rehearse idea sequences from your 10 bullets so your phrasing stays agile, natural, and responsive.' },
    ],
    extraQuestions: [
      {
        question: 'During the 5-minute follow-up Q&A, your teacher asks how a secondary piece in your Body of Work extends your Global Issue. Why are they asking this?',
        options: [
          'To trick you into contradicting your thesis.',
          'To give you an opportunity to strengthen Criterion A/B marks in the wider Body of Work quadrant.',
          'Because Q&A answers are not graded.',
        ],
        correctIndex: 1,
        explanation: 'The 5-minute discussion is fully assessed and designed to let students deepen areas that were brief during the 10-minute monologue.',
      },
      {
        question: 'Which approach to the 10-bullet outline best supports Criterion C and D?',
        options: [
          'Writing 10 dense paragraphs in tiny font to read aloud verbatim.',
          'Listing 10 concise signposts: thesis, time stamps, key line numbers, craft terms, and wider work links.',
          'Bringing zero outline and improvising line numbers from memory.',
        ],
        correctIndex: 1,
        explanation: 'Concise structural bullets prevent reading monotonously while protecting balance and line-number accuracy.',
      },
    ],
  },
  'eng-5-0': {
    learningObjectives: [
      'Formulate a focused HL Essay line of inquiry anchored in one of the 7 IB course concepts.',
      'Select a single literary work or non-literary body of work that obeys the IB non-overlap rule.',
      'Convert broad thematic questions into arguable formal-conceptual research questions.',
    ],
    keyDefinitions: [
      { term: 'Line of Inquiry', definition: 'A focused, arguable research question linking a specific authorial/formal mechanism to a broader conceptual claim.' },
      { term: '7 Course Concepts', definition: 'Identity, Culture, Creativity, Communication, Perspective, Transformation, Representation.' },
      { term: 'Non-Overlap Rule', definition: 'The strict IB regulation forbidding reuse of any HL Essay text in your Individual Oral or Paper 2.' },
    ],
    formulasOrFrameworks: [
      { label: 'HL Essay RQ Formula', expression: 'How does [Creator] use [Specific Formal/Stylistic Mechanism] in [Single Work / BoW] to [Conceptual Verb] [IB Course Concept]?', note: 'Specificity ensures 1,200–1,500 words produce deep scholarly insight rather than surface survey.' },
    ],
    comparisonTable: {
      title: 'HL Essay Scope Check (20 Marks · 20% of HL Grade)',
      headers: ['Requirement', 'Compliant Choice', 'Non-Compliant Choice'],
      rows: [
        ['Number of works', '1 literary work OR 1 non-literary BoW', 'Comparing 2 novels (that is Paper 2)'],
        ['Word count', '1,200–1,500 words (ideal ~1,450)', '1,650 words (cut off at 1,500)'],
        ['Text overlap', 'Distinct from IO and Paper 2 texts', 'Reusing your IO novel'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing a comparative HL Essay on two different authors.', correction: 'The HL Essay investigates ONE literary work (or collection by one author) or ONE non-literary body of work.' },
      { mistake: 'Asking a yes/no or factual summary question ("What symbols appear in The Handmaid\'s Tale?").', correction: 'Ask "How" or "To what extent" around a concrete stylistic mechanism and conceptual claim.' },
    ],
    extraQuestions: [
      {
        question: 'Which of the following is the strongest HL Essay line of inquiry?',
        options: [
          '"What happens to the main character in Persepolis?"',
          '"How does Marjane Satrapi manipulate monochrome panel contrast and negative space in Persepolis to represent adolescent identity fragmentation under state surveillance?"',
          '"Compare identity in Persepolis and Macbeth."',
        ],
        correctIndex: 1,
        explanation: 'It targets one work, names concrete formal mechanisms (monochrome contrast, negative space), and anchors in the IB concept of Identity/Representation.',
      },
      {
        question: 'Can a student write their HL Essay on a non-literary Body of Work such as a photojournalist\'s series?',
        options: [
          'Yes — Lang & Lit HL students may choose either one literary work or one non-literary body of work.',
          'No — HL Essays must only analyze Shakespearean plays.',
          'Only if they also compare it with a novel.',
        ],
        correctIndex: 0,
        explanation: 'In Language & Literature HL, either a literary work or a cohesive non-literary body of work by one creator is fully eligible.',
      },
    ],
  },
  'eng-5-1': {
    learningObjectives: [
      'Architect a 1,200–1,500 word academic argument whose body sections build progressively rather than repeating one point.',
      'Weave brief embedded quotations seamlessly into analytical syntax with formal citations.',
      'Manage strict word-count discipline so your conclusion falls safely inside the 1,500-word ceiling.',
    ],
    keyDefinitions: [
      { term: 'Progressive Argumentation', definition: 'Structuring body sections so each advances the thesis to a deeper complication or dimension rather than listing repetitive examples.' },
      { term: 'Embedded Quotation', definition: 'Integrating a concise phrase syntactically inside your own analytical sentence rather than dropping long block quotes.' },
      { term: 'Academic Register', definition: 'Formal, precise, third-person scholarly prose free of conversational fillers or unsupported hyperbole.' },
    ],
    formulasOrFrameworks: [
      { label: '1,450-Word Budget Blueprint', expression: 'Intro (150w) + 3–4 Escalating Analytical Sections (3×380w or 4×290w) + Conclusion (140w)', note: 'Examiners stop reading strictly at word 1,500; budget ~50 words of safety margin.' },
    ],
    comparisonTable: {
      title: 'HL Essay Criteria Breakdown (20 Marks)',
      headers: ['Criterion', 'Marks', 'Core Band 5 Requirement'],
      rows: [
        ['A: Knowledge & Interpretation', '5', 'Perceptive interpretation grounded in well-chosen textual references'],
        ['B: Analysis & Evaluation', '5', 'Sustained evaluation of how authorial choices construct meaning'],
        ['C: Focus, Organization & Development', '5', 'Cohesive, progressive line of inquiry with logical transitions'],
        ['D: Language', '5', 'Clear, varied, formal academic register with accurate citations'],
      ],
    },
    commonMistakes: [
      { mistake: 'Pasting 6-line block quotes that eat up 200 words without dissecting individual words or structure.', correction: 'Trim quotes to high-value 3–8 word fragments and spend 80% of your word count on close analysis.' },
      { mistake: 'Writing a conclusion that merely repeats the introduction verbatim.', correction: 'Synthesize how the formal progression you traced transforms our broader understanding of the course concept.' },
    ],
    extraQuestions: [
      {
        question: 'Which items are EXCLUDED from the 1,200–1,500 word count of an IB HL Essay?',
        options: [
          'The introduction and conclusion.',
          'The title, in-text citations/footnotes (references only), and the Works Cited / Bibliography page.',
          'All quotations from the primary text.',
        ],
        correctIndex: 1,
        explanation: 'Primary quotations inside body paragraphs DO count toward the word limit; title, references, and bibliography are excluded.',
      },
      {
        question: 'What distinguishes a Band 5 Criterion C essay structure from a Band 3 structure?',
        options: [
          'Using bold colored headings every two sentences.',
          'Each section logically escalates the line of inquiry (e.g., setup -> complication -> subversion) instead of repeating the same claim with new examples.',
          'Saving the thesis statement until the final sentence of the essay.',
        ],
        correctIndex: 1,
        explanation: 'Progressive development makes the essay read like a cohesive scholarly argument rather than a list of isolated observations.',
      },
    ],
  },
  'eng-5-2': {
    learningObjectives: [
      'Apply the 85/15 primary-to-secondary balance so independent textual analysis dominates the HL Essay.',
      'Deploy concise theoretical or contextual sources to sharpen — never replace — close reading.',
      'Cite every external concept consistently to uphold IB academic integrity.',
    ],
    keyDefinitions: [
      { term: 'Primary Textual Evidence', definition: 'Direct language, structural choices, and visual/formal elements from the studied literary work or non-literary BoW.' },
      { term: 'Secondary Criticism', definition: 'Published scholarly analysis, historical context, or theoretical frameworks written about a text or concept.' },
      { term: 'Voice Dilution', definition: 'Over-quoting critics until the student\'s own independent interpretive argument disappears.' },
    ],
    formulasOrFrameworks: [
      { label: 'Secondary Source Integration Rule', expression: 'Brief 1-Sentence Critical/Theoretical Concept (Cited) -> Immediate Testing Against Primary Textual Craft', note: 'Secondary sources are optional in the HL Essay; use them only when they visibly sharpen your own analysis.' },
    ],
    comparisonTable: {
      title: 'Productive vs. Counterproductive Use of Secondary Sources',
      headers: ['Approach', 'Example', 'Rubric Impact'],
      rows: [
        ['Precision theoretical lens', 'Citing Laura Mulvey\'s "male gaze" in 1 sentence before dissecting 3 film frames', 'Elevates Criterion B vocabulary and precision'],
        ['Debating a critic', 'Briefly challenging a reviewer\'s claim using contradictory diction in Act 3', 'Shows independent evaluative sophistication'],
        ['Quote-stacking critics', 'Filling half a paragraph with academic summaries of what the text means', 'Lowers Criterion A & B for lacking independent insight'],
      ],
    },
    commonMistakes: [
      { mistake: 'Assuming an HL Essay requires a long literature review of 10 academic articles.', correction: 'Unlike an Extended Essay, the HL Essay rewards deep independent primary analysis; 0–3 well-chosen secondary references is ideal.' },
      { mistake: 'Borrowing a critical term or historical statistic without an in-text citation and Works Cited entry.', correction: 'Cite every external idea immediately using consistent MLA, APA, or Chicago formatting.' },
    ],
    extraQuestions: [
      {
        question: 'If a student cites a brief definition of "cultural hegemony" from a scholarly source in their HL Essay, what must immediately follow?',
        options: [
          'Three more paragraphs summarizing the theorist\'s biography.',
          'Direct close reading of the primary text showing *how* authorial choices enact or resist that concept.',
          'Deleting all references to the primary work.',
        ],
        correctIndex: 1,
        explanation: 'Theory earns credit only when actively applied to concrete features of the primary text.',
      },
      {
        question: 'Are secondary academic sources mandatory to achieve 20/20 on the IB HL Essay?',
        options: [
          'Yes — essays with fewer than five scholarly articles cannot pass.',
          'No — secondary sources are optional and should only be included when they genuinely sharpen primary textual analysis.',
          'Yes — secondary quotes must make up at least 50% of the essay.',
        ],
        correctIndex: 1,
        explanation: 'The IB guide emphasizes independent primary analysis; well-selected secondary sources are helpful but never compulsory.',
      },
    ],
  },

  // ─── LANGUAGE B (12) ──────────────────────────────────────────────────────
  'langb-1-0': {
    learningObjectives: [
      'Deploy precise target-language vocabulary for lifestyles, mental well-being, bilingualism, and cultural identity.',
      'Compare daily habits and values between your community and specific target-language cultures.',
      'Formulate nuanced opinions using modal verbs, concession clauses, and subjunctive recommendations.',
    ],
    keyDefinitions: [
      { term: 'Identities Theme (IB)', definition: 'One of the 5 core Language B themes exploring lifestyles, health, beliefs, subcultures, and language & identity.' },
      { term: 'Conceptual Understanding (Criterion C)', definition: 'Alignment between context, audience, purpose, register, tone, and authentic text-type conventions.' },
      { term: 'Idiomatic Precision', definition: 'Natural target-language phrasing and collocations that avoid literal word-for-word translation from English.' },
    ],
    formulasOrFrameworks: [
      { label: 'Criterion A Complexity Formula', expression: 'Concession Connector + Present/Past Analysis + Subjunctive/Conditional Recommendation', note: 'Example structure: "Although social media connects youth, it is essential that schools promote digital balance."' },
    ],
    comparisonTable: {
      title: 'Upgrading Language B Expression (Band 4 vs. Band 7)',
      headers: ['Dimension', 'Band 4 (Basic)', 'Band 7 (Complex & Idiomatic)'],
      rows: [
        ['Lexicon', 'Generic ("good", "bad", "important")', 'Thematic ("burnout", "cultural assimilation", "well-being")'],
        ['Syntax', 'Repetitive SVO clauses ("and", "but")', 'Subordinate clauses, subjunctive mood, hypothetical conditionals'],
        ['Cultural grounding', 'Generic global statements', 'Concrete reference to target-language customs or social debates'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing a Paper 1 blog post or article without matching its layout conventions (title, date, audience hook, interactive sign-off).', correction: 'Check Criterion C first: match text-type format, register, and pronouns to the exact prompt audience.' },
      { mistake: 'Translating English idioms literally word-for-word into the target language.', correction: 'Memorize 10–12 authentic target-language idiomatic expressions and transition connectors.' },
    ],
    extraQuestions: [
      {
        question: 'In Language B Paper 1, what does Criterion C (Conceptual Understanding) specifically assess?',
        options: [
          'Only spelling and accent marks.',
          'How effectively your chosen text type, register, tone, and conventions fit the prompt\'s audience, context, and purpose.',
          'How many pages long your essay is.',
        ],
        correctIndex: 1,
        explanation: 'Criterion C rewards choosing the most appropriate text type out of the three options and sustaining its exact conventions and register.',
      },
      {
        question: 'Which grammatical strategy most reliably elevates Criterion A (Language) when giving mental health advice in a student blog?',
        options: [
          'Using only infinitives without conjugating verbs.',
          'Combining personal past anecdotes, nuanced conditional suggestions, and natural target-language connectors.',
          'Copying sentences directly from the exam prompt.',
        ],
        correctIndex: 1,
        explanation: 'Varied, accurate verb tenses and cohesive complex clauses signal top-band linguistic command.',
      },
    ],
  },
  'langb-1-1': {
    learningObjectives: [
      'Control narrative past-tense contrasts (imperfect background vs. preterite/passé composé completed events + pluperfect).',
      'Discuss migration, rites of passage, leisure, and cultural festivals with precise cause-consequence connectors.',
      'Pivot cleanly from concise visual description (~45–60 s) to cultural and thematic analysis in the SL Individual Oral.',
    ],
    keyDefinitions: [
      { term: 'Experiences Theme (IB)', definition: 'Explores life stories, leisure, holidays, migration, customs, traditions, and rites of passage.' },
      { term: 'Aspectual Contrast', definition: 'Distinguishing ongoing/habitual past states (imperfect) from punctual completed actions (preterite / passé composé).' },
      { term: 'Visual Stimulus (SL IO)', definition: 'An unseen target-culture photograph tied to one IB theme, prepared in 15 minutes for a 3–4 minute presentation.' },
    ],
    formulasOrFrameworks: [
      { label: 'SL Individual Oral 4-Minute Arc', expression: '0:00–0:50 Concrete Photo Description -> 0:50–2:30 Target-Culture Meaning & Theme -> 2:30–4:00 Personal/Intercultural Evaluation', note: 'Never spend more than 1 minute merely listing objects in the picture.' },
    ],
    comparisonTable: {
      title: 'Narrative Tenses for Experiences Writing & Speaking',
      headers: ['Tense', 'Communicative Function', 'Typical Signal'],
      rows: [
        ['Imperfect', 'Habitual customs, physical/emotional backdrop', '"Every summer...", "When I was young..."'],
        ['Preterite / Passé Composé', 'Single completed turning point or rite of passage', '"Suddenly...", "That evening..."'],
        ['Pluperfect', 'Earlier event occurring prior to the past narrative', '"Before arriving, they had already..."'],
      ],
    },
    commonMistakes: [
      { mistake: 'Spending all 3–4 minutes of the SL Individual Oral describing colors and clothing in the photo.', correction: 'Use visual details as a springboard into the underlying cultural tradition, migration pressure, or social issue.' },
      { mistake: 'Mixing up ongoing background past tense with completed action past tense in diary/narrative tasks.', correction: 'Audit every past verb during proofreading: state/habit -> imperfect; completed action -> preterite/passé composé.' },
    ],
    extraQuestions: [
      {
        question: 'In a Language B Paper 1 diary entry recounting a family migration experience, which tense pairing demonstrates strong narrative control?',
        options: [
          'Present tense exclusively for past childhood memories.',
          'Imperfect for emotional backdrop and habits paired accurately with preterite/passé composé for pivotal completed events.',
          'Future tense for events that already happened.',
        ],
        correctIndex: 1,
        explanation: 'Accurate aspectual contrast between background states and completed actions is a primary discriminator in Criterion A.',
      },
      {
        question: 'During your 15-minute SL Individual Oral preparation, what should your 10 brief bullet notes prioritize?',
        options: [
          'Full scripted paragraphs to read aloud.',
          'Key visual anchors, target-culture thematic links, advanced vocabulary/idioms, and an open evaluative conclusion.',
          'Only a list of clothing colors in the photo.',
        ],
        correctIndex: 1,
        explanation: 'Bullet notes should cue high-level thematic vocabulary and cultural connections rather than encouraging monotone reading.',
      },
    ],
  },
  'langb-1-2': {
    learningObjectives: [
      'Build a versatile 5×2 target-culture case study bank covering all five IB Language B themes.',
      'Acknowledge regional and national diversity across target-language communities without stereotypes.',
      'Integrate real target-culture examples spontaneously during the interactive Individual Oral Q&A.',
    ],
    keyDefinitions: [
      { term: 'Intercultural Understanding', definition: 'Demonstrating nuanced awareness of values, practices, and perspectives across target-language societies.' },
      { term: 'Pluricultural Diversity', definition: 'Recognizing that Spanish, French, Mandarin, German, etc. span diverse regions with distinct histories and customs.' },
      { term: 'Interactive Pivot', definition: 'A natural spoken bridge connecting an examiner\'s question to a specific real-world target-culture example.' },
    ],
    formulasOrFrameworks: [
      { label: 'Q&A Answer Architecture (PRE)', expression: 'Point (Clear Stance) -> Reason (Nuanced Justification) -> Example (Specific Target-Culture Case Study)', note: 'Prevents short 1-sentence replies during Part 2 & Part 3 of the Individual Oral.' },
    ],
    comparisonTable: {
      title: 'Sample 5-Theme Target-Culture Case Study Matrix',
      headers: ['IB Theme', 'Concrete Target-Culture Focus', 'Analytical Angle'],
      rows: [
        ['Identities', 'Bilingual signage / regional languages (e.g., Basque, Québécois)', 'Language as heritage preservation'],
        ['Experiences', 'Intergenerational festivals & gastronomy (e.g., Sobremesa)', 'Community cohesion vs. modern pace'],
        ['Social Organization', 'Urban transit equity (e.g., Medellín Metrocable)', 'Infrastructure reducing inequality'],
        ['Sharing the Planet', 'Ecotourism & reforestation (e.g., Costa Rica)', 'Balancing economic growth with conservation'],
      ],
    },
    commonMistakes: [
      { mistake: 'Treating an entire language world as one country or relying on tourist clichés.', correction: 'Reference specific cities, regional policies, or cultural movements accurately.' },
      { mistake: 'Giving brief yes/no answers in the Oral Q&A and waiting passively for the next prompt.', correction: 'Develop every answer with a clear viewpoint, a concrete target-culture example, and a reflective nuance.' },
    ],
    extraQuestions: [
      {
        question: 'In Part 3 (General Discussion) of the Language B Individual Oral, what earns top marks in Criterion B2 (Interactive Skills)?',
        options: [
          'Reciting a memorized speech regardless of what the teacher asked.',
          'Listening actively, responding directly to questions, sustaining natural conversation, and developing ideas with cultural nuance.',
          'Answering every question with two words to avoid grammar mistakes.',
        ],
        correctIndex: 1,
        explanation: 'Criterion B2 specifically measures authentic spontaneous interaction and depth of contribution.',
      },
      {
        question: 'Why is preparing 2 concrete target-culture examples per IB theme an efficient exam strategy?',
        options: [
          'They can be adapted flexibly across Paper 1 persuasive writing and Parts 1–3 of the Individual Oral.',
          'IB exams always print the exact same case study every year.',
          'Case studies remove the need to check grammar.',
        ],
        correctIndex: 0,
        explanation: 'A compact 10-example bank equips you with authentic cultural evidence for any prompt under any of the five themes.',
      },
    ],
  },
  'langb-2-0': {
    learningObjectives: [
      'Use precise target-language media literacy, technology, and artistic expression vocabulary.',
      'Construct balanced persuasive arguments using concession and rebuttal clauses.',
      'Match journalistic or opinion text-type conventions (editorial, review, article) accurately.',
    ],
    keyDefinitions: [
      { term: 'Human Ingenuity Theme', definition: 'Examines how creativity, technology, media, entertainment, and scientific innovation reshape human life.' },
      { term: 'Concession-Rebuttal Structure', definition: 'Acknowledging an opposing argument ("Although...") before refuting it with stronger evidence ("nevertheless...").' },
      { term: 'Editorial vs. News Report', definition: 'An editorial argues an explicit persuasive stance; a news report prioritizes objective inverted-pyramid reporting.' },
    ],
    formulasOrFrameworks: [
      { label: 'Persuasive Paragraph Structure', expression: 'Topic Claim -> Concession ("While critics argue...") -> Rebuttal + Concrete Evidence -> Call to Reflection', note: 'Naturally triggers complex connectors and subjunctive/conditional verbs.' },
    ],
    comparisonTable: {
      title: 'Choosing the Right Paper 1 Text Type for Media/Tech Prompts',
      headers: ['Prompt Goal', 'Best Text Type', 'Essential Conventions'],
      rows: [
        ['Argue a newspaper stance on AI/phones', 'Editorial / Opinion Column', 'Headline, byline, persuasive voice, counter-argument, decisive conclusion'],
        ['Evaluate a film, exhibit, or app', 'Review', 'Title, star/verdict framing, balanced strengths/weaknesses, recommendation'],
        ['Share advice with young peers', 'Blog Post / Podcast Script', 'Engaging hook, subheadings/signposts, direct "you", interactive ending'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing a purely one-sided rant without acknowledging counter-arguments.', correction: 'Include at least one nuanced concession clause to showcase analytical maturity and complex syntax.' },
      { mistake: 'Confusing a Review with an objective News Report by forgetting to include an explicit evaluative recommendation.', correction: 'Always end a review with a clear target-audience recommendation.' },
    ],
    extraQuestions: [
      {
        question: 'A Paper 1 prompt asks you to persuade local newspaper readers that schools should teach algorithmic media literacy. Which text type is the most appropriate choice?',
        options: [
          'A private personal diary entry.',
          'An opinion article / editorial with a headline, byline, balanced counter-argument, and formal-persuasive register.',
          'A set of cooking instructions.',
        ],
        correctIndex: 1,
        explanation: 'Public newspaper persuasion requires an editorial or opinion article aligned to an informed general readership.',
      },
      {
        question: 'Which connective best introduces a concession clause in a persuasive essay?',
        options: [
          '"Although / Even though..."',
          '"Therefore / Thus..."',
          '"First / Finally..."',
        ],
        correctIndex: 0,
        explanation: 'Concession connectors ("although", "bien que", "aunque", "obwohl") signal nuanced evaluation and often trigger high-value subjunctive structures.',
      },
    ],
  },
  'langb-2-1': {
    learningObjectives: [
      'Master civic, educational, and workplace equity lexicon under the Social Organization theme.',
      'Structure institutional proposals and formal letters with problem-cause-solution clarity.',
      'Apply formal pronouns, official headers, and polite closing formulas consistently.',
    ],
    keyDefinitions: [
      { term: 'Social Organization Theme', definition: 'Explores communities, education systems, the working world, law and order, and civic engagement.' },
      { term: 'Formal Proposal', definition: 'A structured institutional document featuring title, executive purpose, headed feasibility points, and clear conclusion.' },
      { term: 'Register Consistency', definition: 'Maintaining formal pronouns (vous/usted/Sie) and objective phrasing from salutation to sign-off without slipping into casual slang.' },
    ],
    formulasOrFrameworks: [
      { label: 'Official Proposal / Formal Letter Blueprint', expression: 'Header (Sender/Recipient/Date/Subject) -> Clear Purpose -> Diagnosis + 2–3 Structured Solutions -> Formal Closing', note: 'Headings or clean bullet sections are authentic conventions for a formal proposal.' },
    ],
    comparisonTable: {
      title: 'Formal Letter vs. Institutional Proposal',
      headers: ['Feature', 'Formal Letter', 'Proposal'],
      rows: [
        ['Opening', 'Addresses, date, formal salutation ("Dear Mayor...")', 'Formal title, "To / From / Date / Subject", Executive Purpose'],
        ['Body structure', 'Cohesive formal paragraphs with clear transitions', 'Logical subheadings (Context, Proposed Measures, Benefits/Cost)'],
        ['Closing', 'Polite formal formula ("Yours sincerely") + signature', 'Actionable recommendation / next steps'],
      ],
    },
    commonMistakes: [
      { mistake: 'Switching accidentally from formal pronouns (vous/usted) to informal pronouns (tu/tú) halfway through a letter to a principal.', correction: 'Audit every verb ending and possessive adjective during proofreading for strict pronoun consistency.' },
      { mistake: 'Exceeding or falling short of the IB word count window (SL 250–400 words; HL 450–600 words).', correction: 'Aim right for the sweet spot: ~340–380 words at SL and ~520–570 words at HL.' },
    ],
    extraQuestions: [
      {
        question: 'What is the official IB Language B Paper 1 word-count range for Higher Level (HL) compared to Standard Level (SL)?',
        options: [
          'SL: 250–400 words; HL: 450–600 words.',
          'SL: 100–150 words; HL: 1,200–1,500 words.',
          'Both SL and HL have no word limits.',
        ],
        correctIndex: 0,
        explanation: 'Writing significantly under or over the target window hurts Message development (Criterion B) and Conceptual Understanding (Criterion C).',
      },
      {
        question: 'When pitching a zero-waste cafeteria program to your school director, which combination earns top Criterion C marks?',
        options: [
          'A formal proposal with clear subheadings, feasibility considerations, and respectful institutional register.',
          'A casual text message full of emojis.',
          'A fictional short story about lunch.',
        ],
        correctIndex: 0,
        explanation: 'Institutional decision-makers expect structured feasibility, objective evidence, and formal register.',
      },
    ],
  },
  'langb-2-2': {
    learningObjectives: [
      'Differentiate formal, semi-formal, and informal registers across audience-purpose pairings.',
      'Adjust lexical choices, pronoun forms, and sentence structures cleanly to match the chosen text type.',
      'Avoid register clashes that lower Criterion A and Criterion C scores.',
    ],
    keyDefinitions: [
      { term: 'Formal Register', definition: 'Impersonal or respectful language (vous/usted/Sie, passive/impersonal constructions, elevated diction) for authorities or academic audiences.' },
      { term: 'Semi-Formal Register', definition: 'Accessible, engaging yet articulate tone suitable for blogs, school magazines, speeches to peers, and podcasts.' },
      { term: 'Register Clash', definition: 'Inconsistently mixing slang/casual idioms into an official document or overly stiff bureaucracy into a friend\'s email.' },
    ],
    formulasOrFrameworks: [
      { label: 'Audience-Register Matrix', expression: 'Who is reading? (Authority / General Public / Peers / Self) -> Pronoun Choice + Lexical Level + Structural Conventions', note: 'Decide register *before* writing your first sentence and keep it locked throughout.' },
    ],
    comparisonTable: {
      title: 'Register Calibration Across Language B Text Types',
      headers: ['Register', 'Target Audience', 'Matching Text Types'],
      rows: [
        ['Formal', 'Officials, editors, employers, institutions', 'Formal letter, official report, proposal, editorial'],
        ['Semi-formal', 'General readers, school community, youth audience', 'Article, blog, speech, brochure, interview'],
        ['Informal / Personal', 'Close friend, family member, private self', 'Personal email/letter, diary entry'],
      ],
    },
    commonMistakes: [
      { mistake: 'Assuming "formal" is always better even when the prompt asks for a blog post to teenagers or a diary entry.', correction: 'Appropriateness beats stiffness: Criterion C rewards matching the exact register demanded by the prompt.' },
      { mistake: 'Using casual filler words ("stuff", "super cool", "a lot of") inside a formal letter to a government ministry.', correction: 'Upgrade to precise nominalizations and formal verbs ("initiatives", "substantial", "implement").' },
    ],
    extraQuestions: [
      {
        question: 'A prompt asks you to write a speech to your school assembly encouraging volunteerism. Which register fits best?',
        options: [
          'Semi-formal, engaging, and motivational — using inclusive "we", rhetorical questions, and direct address without crude slang.',
          'Frozen legalistic jargon full of passive clauses.',
          'Private diary confessions with zero audience acknowledgment.',
        ],
        correctIndex: 0,
        explanation: 'A live school assembly speech balances articulate credibility with warm, direct rhetorical engagement.',
      },
      {
        question: 'Why does slipping into slang inside a formal report penalize both Criterion A and Criterion C?',
        options: [
          'It breaks lexical appropriateness (Criterion A) and violates audience/register expectations of the text type (Criterion C).',
          'Because reports are graded only on handwriting.',
          'Slang is only allowed in HL exams.',
        ],
        correctIndex: 0,
        explanation: 'Consistent register is explicitly evaluated under both Language accuracy/appropriateness and Conceptual Understanding.',
      },
    ],
  },
  'langb-3-0': {
    learningObjectives: [
      'Discuss environmental sustainability, urban inequality, and global citizenship using precise target-language terminology.',
      'Analyze systemic causes and collective vs. individual policy solutions.',
      'Interpret Paper 2 Reading & Listening texts on global issues by tracking synonyms, attitude, and inference.',
    ],
    keyDefinitions: [
      { term: 'Sharing the Planet Theme', definition: 'Covers the environment, human rights, peace and conflict, equality, globalization, and urban/rural challenges.' },
      { term: 'Circular Economy', definition: 'A production model minimizing waste through reuse, repair, and recycling rather than linear extraction and disposal.' },
      { term: 'Paper 2 Lexical Paraphrase', definition: 'IB Reading/Listening questions rarely copy exact text words; they test recognition of synonyms and implied meaning.' },
    ],
    formulasOrFrameworks: [
      { label: 'Paper 2 True/False + Justification Rule', expression: 'Select True/False -> Copy ONLY the Exact Short Text Segment That Proves It (No Extra Contradictory Lines)', note: 'In IB Paper 2 Reading, copying an entire long paragraph when only one clause justifies the answer can forfeit the mark.' },
    ],
    comparisonTable: {
      title: 'Sharing the Planet High-Value Analytical Axes',
      headers: ['Global Issue', 'Root Cause Vocabulary', 'Policy / Action Vocabulary'],
      rows: [
        ['Climate crisis', 'Carbon footprint, deforestation, fossil fuel dependency', 'Renewable transition, carbon tax, conservation'],
        ['Urban inequality', 'Gentrification, affordable housing shortage, congestion', 'Social housing, public transit subsidies, green spaces'],
        ['Global citizenship', 'Resource disparity, supply chain exploitation', 'Fair trade, multilateral cooperation, civic advocacy'],
      ],
    },
    commonMistakes: [
      { mistake: 'In Paper 2 Reading, matching a keyword visually without checking negation or speaker irony.', correction: 'Read the full sentence surrounding any matched keyword to detect "not", "rarely", or reported opposing views.' },
      { mistake: 'Writing vague environmental slogans ("save the planet") without naming concrete mechanisms.', correction: 'Name specific drivers and policies (e.g., public transport investment, single-use plastic regulation, urban heat islands).' },
    ],
    extraQuestions: [
      {
        question: 'In IB Language B Paper 2 Reading, when a True/False question requires a "Justification" quote from the text, what is the safest strategy?',
        options: [
          'Copy the entire 10-line paragraph just to be sure.',
          'Transcribe the exact, concise phrase or clause that directly proves your True/False decision.',
          'Paraphrase the answer in English.',
        ],
        correctIndex: 1,
        explanation: 'IB markschemes require precise justification quotes in the target language; copying irrelevant extra sentences can invalidate the answer.',
      },
      {
        question: 'Which approach strengthens an HL Paper 1 essay on urban inequality?',
        options: [
          'Weighing systemic municipal solutions (affordable housing, transit access) alongside community-level initiatives.',
          'Repeating "cities are crowded" five times in different paragraphs.',
          'Ignoring the target audience specified in the prompt.',
        ],
        correctIndex: 0,
        explanation: 'Multi-layered cause-and-solution reasoning demonstrates developed, nuanced ideas under Criterion B.',
      },
    ],
  },
  'langb-3-1': {
    learningObjectives: [
      'Apply accurate human rights, ethical consumption, and social justice vocabulary in speaking and writing.',
      'Distinguish ethical consumer actions from structural corporate and governmental accountability.',
      'Detect speaker tone, bias, and implied stance in Paper 2 Listening audio passages.',
    ],
    keyDefinitions: [
      { term: 'Ethical Consumption', definition: 'Purchasing decisions guided by fair labor wages, environmental impact, and transparent supply chains.' },
      { term: 'Greenwashing', definition: 'Deceptive corporate marketing that exaggerates ecological responsibility without changing core practices.' },
      { term: 'Inferred Attitude (Paper 2)', definition: 'Deduction of a speaker\'s skepticism, enthusiasm, or irony from intonation, qualifiers, and word choice.' },
    ],
    formulasOrFrameworks: [
      { label: 'Stakeholder Evaluation Lens', expression: 'Consumers (Demand/Awareness) + Corporations (Supply Chain Accountability) + Governments (Regulation)', note: 'Analyzing all three actors instantly produces balanced, Band 7 Criterion B arguments.' },
    ],
    comparisonTable: {
      title: 'Ethical Consumption & Rights Vocabulary Upgrade',
      headers: ['Basic Idea', 'High-Band Concept', 'Analytical Deployment'],
      rows: [
        ['Cheap clothes are bad', 'Fast fashion & labor exploitation', 'Critique hidden social costs in global garment chains'],
        ['Buying fair items', 'Traceability & fair-trade certification', 'Evaluate whether consumer boycotts shift corporate norms'],
        ['Companies lie about eco-goods', 'Greenwashing & regulatory loopholes', 'Argue for enforceable labeling standards'],
      ],
    },
    commonMistakes: [
      { mistake: 'Panicking during Paper 2 Listening if you miss one unfamiliar word.', correction: 'Stay synced with the next question stem; Paper 2 plays every audio recording twice so you can verify details on listen #2.' },
      { mistake: 'Discussing human rights abstractly without tying rights to tangible daily realities (education, wages, free press).', correction: 'Anchor rights claims in concrete everyday impacts and stakeholder trade-offs.' },
    ],
    extraQuestions: [
      {
        question: 'During Paper 2 Listening, how should you use the reading time before the audio begins?',
        options: [
          'Leave the booklet closed until the voice starts.',
          'Read all questions, underline key question words (who/why/attitude), and predict synonyms you expect to hear.',
          'Write random answers before listening.',
        ],
        correctIndex: 1,
        explanation: 'Previewing question stems primes your ear for paraphrases, negations, and tonal shifts on the first play.',
      },
      {
        question: 'When debating fast fashion in a persuasive article, what makes an argument Band 7?',
        options: [
          'Blaming teenagers exclusively while ignoring corporate supply chains and affordability barriers.',
          'Evaluating both individual consumer habits and structural realities (cost barriers for low-income families, corporate regulation).',
          'Listing five colors of clothing.',
        ],
        correctIndex: 1,
        explanation: 'Nuanced stakeholder evaluation shows deep conceptual thinking rather than simplistic moralizing.',
      },
    ],
  },
  'langb-3-2': {
    learningObjectives: [
      'Deploy advanced persuasive connectors for contrast, cause, consequence, and structured sequencing.',
      'Trigger and conjugate subjunctive and hypothetical conditional clauses accurately.',
      'Elevate paragraph cohesion to secure top Criterion A and Criterion B marks.',
    ],
    keyDefinitions: [
      { term: 'Subjunctive Mood', definition: 'A grammatical mood used in many target languages (e.g., Spanish, French, German) to express necessity, doubt, emotion, or unfulfilled conditions.' },
      { term: 'Hypothetical Conditional ("Si / If" Clauses)', definition: 'Structures pairing imperfect/pluperfect subjunctive or imperfect indicative with conditional verbs to evaluate hypothetical outcomes.' },
      { term: 'Cohesive Devices', definition: 'Discourse markers ("furthermore", "nevertheless", "consequently", "in contrast") that make logical relationships explicit.' },
    ],
    formulasOrFrameworks: [
      { label: 'High-Band Grammar Toolkit', expression: 'Necessity + Subjunctive ("It is vital that...") · Concession ("Although...") · Hypothetical ("If governments invested..., cities would...")', note: 'Including 3–4 accurate complex structures beats repeating simple sentences throughout.' },
    ],
    comparisonTable: {
      title: 'Logical Connectors by Discourse Function',
      headers: ['Function', 'Low-Band Crutch', 'High-Band Connectors'],
      rows: [
        ['Addition', 'and, also', 'furthermore, moreover, not only... but also'],
        ['Contrast / Concession', 'but', 'nevertheless, whereas, although, despite the fact that'],
        ['Cause & Consequence', 'because, so', 'given that, owing to, consequently, therefore'],
        ['Synthesis', 'in the end', 'ultimately, taking all factors into account'],
      ],
    },
    commonMistakes: [
      { mistake: 'Forcing overly convoluted sentences that break verb agreement and obscure meaning.', correction: 'Clarity comes first: deploy complex structures you control accurately rather than error-ridden translations.' },
      { mistake: 'Repeating the exact same transition ("Also... Also... Also...") at the start of every paragraph.', correction: 'Vary discourse markers to signal exact logical progression (cause -> contrast -> consequence).' },
    ],
    extraQuestions: [
      {
        question: 'Which sentence structure demonstrates high-band hypothetical reasoning in Language B?',
        options: [
          '"Cities build parks. Parks are nice."',
          '"If municipalities invested more heavily in urban tree canopies, summer heat stress would decline significantly."',
          '"Parks good for city tomorrow."',
        ],
        correctIndex: 1,
        explanation: 'Accurate hypothetical conditional clauses prove complex grammatical command while advancing persuasive policy reasoning.',
      },
      {
        question: 'Why do IB Language B rubrics reward cohesive connectors under BOTH Criterion A and Criterion B?',
        options: [
          'They showcase linguistic range (A) and organize logical progression of ideas clearly for the reader (B).',
          'They increase the font size of the paper.',
          'They allow you to skip paragraph breaks.',
        ],
        correctIndex: 0,
        explanation: 'Logical discourse markers bridge syntactic sophistication and clear message organization.',
      },
    ],
  },
  'langb-4-0': {
    learningObjectives: [
      'Analyze character motivation, narrative voice, and cultural context in the two HL literary works.',
      'Connect literary elements directly to one or more of the five IB Language B themes.',
      'Use precise target-language literary vocabulary (narrator, metaphor, conflict, turning point, symbolism).',
    ],
    keyDefinitions: [
      { term: 'HL Literary Works', definition: 'Two literary works originally written in the target language studied exclusively by Language B HL candidates.' },
      { term: 'Narrative Voice & Perspective', definition: 'Who tells the story (first-person protagonist vs. third-person observer) and how that shapes reader sympathy and cultural critique.' },
      { term: 'Cultural Context in Fiction', definition: 'The historical, social, or generational tensions of the target culture embedded in the novel or play\'s setting and conflicts.' },
    ],
    formulasOrFrameworks: [
      { label: 'HL Literary Analysis Lens', expression: 'Character Dilemma / Stylistic Cue -> Cultural Value or Tension -> Connection to IB Language B Theme', note: 'Avoid pure plot retelling; explain *why* characters act as they do inside their cultural environment.' },
    ],
    comparisonTable: {
      title: 'Plot Summary vs. Band 7 HL Literary Commentary',
      headers: ['Aspect', 'Band 4 (Plot Summary)', 'Band 7 (Analytical Commentary)'],
      rows: [
        ['Character', 'Lists what the protagonist did chronologically', 'Evaluates internal conflict between personal desire and family/cultural duty'],
        ['Style / Voice', 'Ignores language choices', 'Comments on tone, symbolism, dialogue tension, or narrator bias'],
        ['Theme link', 'Mentions a theme only in the last second', 'Weaves IB theme (e.g., Identities/Social Organization) organically throughout'],
      ],
    },
    commonMistakes: [
      { mistake: 'Retelling the entire plot of the novel from Chapter 1 instead of analyzing the provided 300-word extract.', correction: 'Keep your focus tightly anchored in the extract\'s emotions, language, and turning point.' },
      { mistake: 'Analyzing the literary extract in English terms instead of accurate target-language literary terminology.', correction: 'Master 15–20 core target-language literary terms (narrator, irony, conflict, symbolism, contrast) before the oral.' },
    ],
    extraQuestions: [
      {
        question: 'In Language B HL, how does the Individual Oral differ from Standard Level (SL)?',
        options: [
          'HL uses a ~300-word literary extract from one of two studied target-language works instead of a visual photograph.',
          'HL candidates speak in English instead of the target language.',
          'HL has no follow-up discussion with the teacher.',
        ],
        correctIndex: 0,
        explanation: 'At HL, the stimulus is a literary extract (~300 words) from one of the two works read in class; SL uses a visual image.',
      },
      {
        question: 'When analyzing character motivation in an HL literary extract, what earns top Criterion B1 marks?',
        options: [
          'Reciting the author\'s birthday and list of published books.',
          'Explaining how the character\'s speech and dilemma reflect broader cultural norms and conflicts within the work.',
          'Reading the 300-word extract aloud for three minutes.',
        ],
        correctIndex: 1,
        explanation: 'Connecting character psychology and textual craft to cultural context demonstrates genuine literary comprehension.',
      },
    ],
  },
  'langb-4-1': {
    learningObjectives: [
      'Situate a 300-word HL extract cleanly within the wider arc of the novel or play (~30 seconds).',
      'Close-read 2–3 concrete textual details (dialogue, imagery, contrast) inside the extract.',
      'Connect the extract\'s micro-tensions outward to overarching themes and character development in the whole work.',
    ],
    keyDefinitions: [
      { term: 'Situating the Extract', definition: 'Briefly identifying where the passage falls in the narrative (exposition, crisis, climax, resolution) without lengthy plot summary.' },
      { term: 'Textual Micro-Evidence', definition: 'Brief quoted words or phrases from the 300-word extract used to substantiate tone, conflict, or symbolism.' },
      { term: 'Thematic Bridge', definition: 'Linking a conflict inside the extract to the broader message of the work and target-culture realities.' },
    ],
    formulasOrFrameworks: [
      { label: 'HL Individual Oral 3–4 Minute Presentation Blueprint', expression: '0:00–0:40 Situate Extract + Main Tension -> 0:40–2:30 Close Analysis of 2–3 Extract Moments -> 2:30–3:45 Link to Whole Work & Cultural Theme', note: 'During the 20-minute HL prep, highlight 3 key phrases in the extract and write max 10 bullets.' },
    ],
    comparisonTable: {
      title: '20-Minute HL Oral Preparation Checklist',
      headers: ['Minutes', 'Prep Task', 'Output on Notes Sheet'],
      rows: [
        ['0–5 min', 'Read extract twice; identify turning point & tone', 'Central tension + place in story'],
        ['5–12 min', 'Select 3 rich phrases (diction, dialogue, symbol)', '3 analytical points with embedded micro-quotes'],
        ['12–17 min', 'Connect to wider work & IB theme + target culture', '2 broader thematic links + evaluative closing'],
        ['17–20 min', 'Rehearse opening 2 sentences mentally for fluency', 'Confident, smooth launch'],
      ],
    },
    commonMistakes: [
      { mistake: 'Spending 2 full minutes explaining everything that happened before the extract.', correction: 'Cap plot context strictly at 30–40 seconds; dedicate the bulk of your presentation to analyzing the passage itself.' },
      { mistake: 'Never quoting or referring directly to specific lines in the extract.', correction: 'Refer to 2–3 exact phrases so the examiner hears genuine engagement with the text in front of you.' },
    ],
    extraQuestions: [
      {
        question: 'How much supervised preparation time do Language B HL candidates receive before their Individual Oral?',
        options: ['5 minutes.', '20 minutes (with max 10 bullet points of notes).', '60 minutes with full internet access.'],
        correctIndex: 1,
        explanation: 'HL candidates receive 20 minutes to prepare their ~300-word literary extract (SL receives 15 minutes for the visual stimulus).',
      },
      {
        question: 'Why should you avoid memorizing one generic summary of the novel to recite regardless of which extract appears?',
        options: [
          'Criterion B1 explicitly assesses engagement with the specific extract provided, not a pre-rehearsed book report.',
          'Because extracts are never drawn from the studied novel.',
          'Because literary extracts are not graded.',
        ],
        correctIndex: 0,
        explanation: 'Examiners immediately spot generic summaries that fail to engage with the exact dialogue, tone, and moment in the extract.',
      },
    ],
  },
  'langb-4-2': {
    learningObjectives: [
      'Manage the three-part HL Individual Oral flow: Presentation (3–4 min), Follow-up on Extract (4–5 min), and General Thematic Discussion (5–6 min).',
      'Transition smoothly from literary character conflicts to wider real-world target-culture issues.',
      'Maintain spontaneous fluency, self-correction grace, and interactive initiative throughout Parts 2 and 3.',
    ],
    keyDefinitions: [
      { term: 'Part 2 (Follow-Up Discussion)', definition: '4–5 minutes of teacher-led Q&A exploring the extract, wider literary work, and its cultural themes in greater depth.' },
      { term: 'Part 3 (General Discussion)', definition: '5–6 minutes of spontaneous conversation exploring at least one additional IB Language B theme beyond the extract.' },
      { term: 'Interactive Initiative', definition: 'Elaborating naturally, offering nuanced comparisons, and responding flexibly to unexpected follow-up prompts.' },
    ],
    formulasOrFrameworks: [
      { label: 'Literary-to-Real-World Bridge', expression: '"Just as [Character] struggles with [Conflict] in the novel, we see a similar tension today in [Target-Culture Context]..."', note: 'Creates an effortless transition from Part 2 literary focus into Part 3 thematic discussion.' },
    ],
    comparisonTable: {
      title: 'HL Individual Oral 12–15 Minute Structure',
      headers: ['Part', 'Duration', 'Core Focus'],
      rows: [
        ['Part 1: Presentation', '3–4 min', 'Uninterrupted analysis of the 300-word literary extract & wider work'],
        ['Part 2: Follow-Up', '4–5 min', 'Interactive questions probing the extract, characters, style, and theme'],
        ['Part 3: General Discussion', '5–6 min', 'Spontaneous discussion on at least one other IB theme & target cultures'],
      ],
    },
    commonMistakes: [
      { mistake: 'Freezing or stopping abruptly when the teacher shifts from the novel (Part 2) to a new theme like technology or environment (Part 3).', correction: 'Expect the thematic pivot at ~8–9 minutes; use natural thinking bridges in the target language to buy 2 seconds while organizing your PRE response.' },
      { mistake: 'Letting a small grammatical slip derail your fluency and confidence.', correction: 'Self-correct concisely once if needed and keep communicating; sustained fluency and clarity outweigh perfection.' },
    ],
    extraQuestions: [
      {
        question: 'In Part 3 of the HL Individual Oral, what must the conversation expand to cover?',
        options: [
          'Only spelling rules from the extract.',
          'At least one additional IB Language B theme beyond the one centered in the literary extract, linked to target-language cultures.',
          'A silent reading comprehension quiz.',
        ],
        correctIndex: 1,
        explanation: 'Part 3 evaluates spontaneous interactive ability across broader course themes and intercultural perspectives.',
      },
      {
        question: 'What is the best tactic if you temporarily forget one exact noun during Part 3 spontaneous discussion?',
        options: [
          'Switch into English for the rest of the sentence.',
          'Stop speaking completely until the examiner gives you the word.',
          'Use target-language circumlocution (describe the concept clearly in other target-language words) to maintain fluent communication.',
        ],
        correctIndex: 2,
        explanation: 'Circumlocution demonstrates genuine communicative competence and protects both Criterion A and Criterion B2 marks.',
      },
    ],
  },

  // ─── HISTORY (12) ─────────────────────────────────────────────────────────
  'hist-1-0': {
    learningObjectives: [
      'Distinguish cleanly between Origin, Purpose, and Content on IB History Paper 1 Question 2 (OPCVL).',
      'Identify explicit provenance metadata (author, date, genre, venue) versus inferred communicative intent.',
      'Avoid summarizing content when the examiner expects evaluation of origin and purpose.',
    ],
    keyDefinitions: [
      { term: 'Origin', definition: 'Who created the source, when and where it was produced, and what type of source it is (e.g., private diary, state treaty, historian\'s monograph).' },
      { term: 'Purpose', definition: 'Why the author produced the source and what specific audience or outcome they aimed to influence.' },
      { term: 'Content', definition: 'The concrete claims, tone, selection of facts, and omissions inside the text or cartoon itself.' },
    ],
    formulasOrFrameworks: [
      { label: 'Paper 1 Question 2 (4 Marks) Blueprint', expression: 'Paragraph 1: 2 Distinct Values (linked to O, P, or C) + Paragraph 2: 2 Distinct Limitations (linked to O, P, or C)', note: 'Always explicitly anchor every Value and Limitation to Origin, Purpose, or Content.' },
    ],
    comparisonTable: {
      title: 'Distinguishing Origin, Purpose, and Content',
      headers: ['Element', 'Where to Look', 'Example Anchor'],
      rows: [
        ['Origin', 'Attribution header (who, when, where, genre)', 'Speech by Foreign Minister to Parliament, March 1938'],
        ['Purpose', 'Inferred goal + target audience', 'To justify rearmament spending to skeptical lawmakers'],
        ['Content', 'Specific wording, statistics, emotive framing inside excerpt', 'Emphasizes border threats while omitting domestic debt'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing "It is a primary source so it is reliable" or "It is a secondary source so it is biased."', correction: 'Never use generic reliability clichés; explain specifically *what* that author\'s exact position reveals or conceals.' },
      { mistake: 'Writing a 10-line summary of the source in Question 2 without evaluating its value or limitations to a historian.', correction: 'Keep every sentence evaluative: "Because the origin is..., this is valuable/limited to a historian studying X because..."' },
    ],
    extraQuestions: [
      {
        question: 'In IB History Paper 1 Question 2 ("With reference to its origin, purpose and content, assess the value and limitations of Source X"), how many marks is the question worth?',
        options: ['4 marks.', '15 marks.', '2 marks.'],
        correctIndex: 0,
        explanation: 'Paper 1 Q2 is a 4-mark OPCVL evaluation requiring balanced, explicit reference to Value and Limitations anchored in O, P, and C.',
      },
      {
        question: 'Which statement correctly evaluates Purpose rather than merely restating Origin?',
        options: [
          '"The source was written in 1962 in Moscow."',
          '"Because the pamphlet aimed to rally domestic factory workers during a crisis, it likely exaggerates unity while omitting internal dissent."',
          '"The source has two paragraphs."',
        ],
        correctIndex: 1,
        explanation: 'Connecting the author\'s persuasive goal and target audience directly to selective exaggeration evaluates Purpose accurately.',
      },
    ],
  },
  'hist-1-1': {
    learningObjectives: [
      'Link specific source attributes (insider access, hindsight, archival range, ideological pressure) directly to historical Value and Limitations.',
      'Frame every OPCVL judgment around the exact historical inquiry specified in the prompt.',
      'Write balanced, non-contradictory evaluations of both primary and secondary sources.',
    ],
    keyDefinitions: [
      { term: 'Hindsight (Secondary Value)', definition: 'Temporal distance enabling a historian to trace long-term consequences and access declassified archives from multiple sides.' },
      { term: 'Contemporaneous Insight (Primary Value)', definition: 'Direct access to the immediate mindset, fears, language, or decision-making calculus of historical actors.' },
      { term: 'Censorship / Self-Justification (Limitation)', definition: 'Distortion caused by state control, wartime propaganda, or memoirs written decades later to protect reputation.' },
    ],
    formulasOrFrameworks: [
      { label: 'OPCVL Causal Link', expression: 'Specific Attribute of O/P/C -> Exact Epistemic Consequence -> Value or Limitation for Studying [Prompt Topic]', note: 'Avoid banned vague phrases like "it might be biased" without explaining the exact direction and cause of bias.' },
    ],
    comparisonTable: {
      title: 'Concrete Value & Limitation Anchors by Source Type',
      headers: ['Source Type', 'Specific Historical Value', 'Specific Historical Limitation'],
      rows: [
        ['Private diplomatic cable', 'Candid, unfiltered assessment meant for internal policy use', 'Narrow single-state perspective; lacks enemy archives'],
        ['Leader\'s postwar memoir', 'Insider recollection of high-level meetings and motives', 'Retrospective self-justification; memory selectivity'],
        ['Academic historian (2015)', 'Cross-references multi-national archives with hindsight', 'Condensed scope in a short excerpt; reflects one historiographical school'],
      ],
    },
    commonMistakes: [
      { mistake: 'Claiming a source is limited "because it is only an excerpt" or "because the author was not alive then."', correction: 'Examiners dismiss generic "excerpt" or "wasn\'t there" complaints; focus on perspective, archival scope, purpose, and selective content.' },
      { mistake: 'Evaluating only Value and forgetting Limitations (which caps Q2 at 2/4 marks).', correction: 'Explicitly structure two clear paragraphs: Value (2 points) and Limitations (2 points).' },
    ],
    extraQuestions: [
      {
        question: 'Why is a secret cabinet minute generally more valuable for studying decision-making motives than a public newspaper speech from the same day?',
        options: [
          'Cabinet minutes were never intended for public propaganda, making candid admission of strategic doubts more likely.',
          'Public speeches are always completely fictional.',
          'Cabinet minutes contain more rhetorical metaphors.',
        ],
        correctIndex: 0,
        explanation: 'Private internal documents face less pressure to perform for voters or foreign adversaries, revealing authentic policy calculations.',
      },
      {
        question: 'Which critique of a historian\'s 2008 monograph is an authentic IB-grade Limitation?',
        options: [
          '"It is a secondary source so it cannot be trusted at all."',
          '"Because the chapter focuses solely on diplomatic cables from Washington, its content under-represents grassroots domestic pressures in the host country."',
          '"The book was printed too recently."',
        ],
        correctIndex: 1,
        explanation: 'Identifying specific evidentiary or thematic narrowness in content/scope earns full OPCVL credit.',
      },
    ],
  },
  'hist-1-2': {
    learningObjectives: [
      'Execute Paper 1 Question 3 (Compare and Contrast, 6 marks) with running point-by-point thematic comparisons.',
      'Synthesize ALL FOUR sources (A, B, C, D) seamlessly with precise own historical knowledge in Question 4 (9 marks).',
      'Budget the 60-minute Paper 1 exam cleanly across Questions 1a, 1b, 2, 3, and 4.',
    ],
    keyDefinitions: [
      { term: 'Running Comparison (Q3)', definition: 'Pairing Source X and Source Y side-by-side inside each sentence on specific agreements and disagreements (no separate summaries).' },
      { term: 'Mini-Essay Synthesis (Q4)', definition: 'A 9-mark thesis-driven argument integrating explicit evidence from Sources A–D AND detailed own knowledge.' },
      { term: 'Explicit Source Citation', definition: 'Naming sources directly ("As Source B illustrates...", "However, Source D challenges this by...") so examiners can track all four.' },
    ],
    formulasOrFrameworks: [
      { label: 'Paper 1 60-Minute Pacing Plan', expression: 'Q1a (5m · 3pts) -> Q1b (5m · 2pts) -> Q2 OPCVL (10m · 4pts) -> Q3 Compare/Contrast (15m · 6pts) -> Q4 Mini-Essay (25m · 9pts)', note: 'Never let Q1–Q3 steal time from Q4, which accounts for 37.5% of the entire paper.' },
    ],
    comparisonTable: {
      title: 'Paper 1 Question Architecture (24 Marks Total)',
      headers: ['Question', 'Marks', 'Top-Band Strategy'],
      rows: [
        ['1a & 1b', '3 + 2', 'Concise direct points from text/image; zero fluff'],
        ['2 (OPCVL)', '4', 'Balanced Value & Limitations tied explicitly to O, P, and C'],
        ['3 (Compare/Contrast)', '6', '2–3 clear Comparisons + 2–3 clear Contrasts in running synthesis'],
        ['4 (Mini-Essay)', '9', 'Clear thesis + ALL 4 sources cited + specific dates/facts from own knowledge'],
      ],
    },
    commonMistakes: [
      { mistake: 'Using only 2 or 3 sources in Question 4, or relying solely on sources with zero own historical knowledge.', correction: 'Check off A, B, C, and D on your planning margin and insert specific dates, treaties, and statistics from own knowledge.' },
      { mistake: 'Summarizing Source C in paragraph 1 and Source D in paragraph 2 on Question 3 without explicit comparative links.', correction: 'Every sentence in Q3 must directly link both sources ("Both Source C and Source D agree that...; however, whereas C stresses..., D argues...").' },
    ],
    extraQuestions: [
      {
        question: 'On Paper 1 Question 4 (9 marks), what caps a well-written essay in the lower mark bands (4–5/9)?',
        options: [
          'Using concise embedded quotes from the sources.',
          'Using ONLY the four sources with no own knowledge, OR using only own knowledge while ignoring the sources.',
          'Stating a clear thesis in the introduction.',
        ],
        correctIndex: 1,
        explanation: 'Top band (7–9/9) strictly requires integrated synthesis of BOTH the sources AND detailed own historical knowledge.',
      },
      {
        question: 'In Question 3 (Compare and Contrast), what counts as a valid Contrast?',
        options: [
          'Noting that Source A mentions a topic while Source B simply does not mention it.',
          'Identifying a direct divergence in emphasis, causation, tone, or interpretation between what Source A and Source B explicitly state.',
          'Counting how many words each source contains.',
        ],
        correctIndex: 1,
        explanation: 'True contrasts compare opposing claims, causal priorities, or perspectives explicitly present in both sources.',
      },
    ],
  },
  'hist-2-0': {
    learningObjectives: [
      'Analyze the structural preconditions enabling authoritarian states to emerge: economic crisis, weak governance, and social division.',
      'Compare how specific leaders exploited existing crises across two different IB world regions (e.g., Europe & Asia/Americas).',
      'Distinguish long-term structural vulnerabilities from short-term catalytic triggers.',
    ],
    keyDefinitions: [
      { term: 'Structural Preconditions', definition: 'Deep economic collapse, institutional illegitimacy, war defeat, or class polarization that erode faith in existing regimes.' },
      { term: 'Catalytic Trigger', definition: 'An acute crisis (e.g., 1929 Great Depression, Japanese invasion of China, 1952 Batista coup) that converts latent instability into regime collapse.' },
      { term: 'Cross-Regional Requirement (Paper 2)', definition: 'When a Paper 2 prompt asks for "two authoritarian states, each from a different region," selecting two European states caps marks severely.' },
    ],
    formulasOrFrameworks: [
      { label: 'Emergence Causal Triad', expression: 'Economic Distress + Institutional/Political Weakness + Ideological Polarization / War Impact -> Opportunity for Authoritarian Takeover', note: 'Weigh which factor was *most* decisive rather than treating all factors as equal.' },
    ],
    comparisonTable: {
      title: 'Emergence Conditions Across Two IB Regions',
      headers: ['Factor', 'Germany (Hitler · Europe)', 'China (Mao · Asia)', 'Cuba (Castro · Americas)'],
      rows: [
        ['Economic crisis', '1923 hyperinflation; 1929 Depression (6M unemployed)', 'Rural landlord debt, hyperinflation under GMD (1940s)', 'Sugar monoculture dependence, seasonal unemployment'],
        ['Political weakness', 'Weimar Article 48 & coalition deadlock', 'Warlord fragmentation, GMD corruption & defeatism', 'Batista\'s illegitimate 1952 coup & police brutality'],
        ['War / Foreign impact', 'Treaty of Versailles humiliation', '1937–45 Second Sino-Japanese War drained GMD', 'Resentment of US economic dominance (Platt legacy)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Comparing Hitler and Mussolini or Hitler and Stalin on a "two different regions" Paper 2 prompt.', correction: 'Germany, Italy, and the USSR are ALL in the IB Europe region; always pair across distinct regions (e.g., Hitler + Mao or Castro).' },
      { mistake: 'Attributing rise solely to one leader\'s charisma while ignoring the structural crisis that gave their message traction.', correction: 'Show how agency (propaganda, tactics) interacted with structural crisis (e.g., Nazi vote jumped from 2.6% in 1928 to 37.3% in July 1932 only after the Depression).' },
    ],
    extraQuestions: [
      {
        question: 'Which historical data point best demonstrates that economic crisis — rather than Nazi ideology alone — was decisive in Hitler\'s electoral breakthrough?',
        options: [
          'The NSDAP won only 2.6% of votes in 1928 during Weimar stability, surging to 37.3% in July 1932 after Great Depression unemployment hit 6 million.',
          'Hitler became Chancellor in 1919 immediately after World War I.',
          'Weimar Germany had zero political parties besides the NSDAP.',
        ],
        correctIndex: 0,
        explanation: 'Contrasting 1928 vs. 1932 Reichstag election returns proves the catalytic role of economic collapse.',
      },
      {
        question: 'In Paper 2 Topic 10 (Authoritarian States), why must students check whether the prompt specifies "each chosen from a different region"?',
        options: [
          'Using two states from Europe (e.g., Stalin and Hitler) violates the prompt rubric and severely caps the maximum mark band.',
          'Because Europe is not an IB History region.',
          'Only Paper 1 requires geographic awareness.',
        ],
        correctIndex: 0,
        explanation: 'Cross-regional prompts enforce comparative breadth; ignoring the regional constraint caps essays regardless of writing quality.',
      },
    ],
  },
  'hist-2-1': {
    learningObjectives: [
      'Evaluate the four pillars of authoritarian consolidation: legal mechanisms, propaganda/charisma, targeted coercion, and foreign policy.',
      'Weigh the relative effectiveness of consent/persuasion versus force/terror in maintaining power.',
      'Cite exact consolidation milestones (Enabling Act, Night of the Long Knives, Three-Anti/Five-Anti, CDRs) accurately.',
    ],
    keyDefinitions: [
      { term: 'Gleichschaltung ("Coordination")', definition: 'The systematic Nazification of German law, trade unions, civil service, media, and youth organizations (1933–34).' },
      { term: 'Legalized Dictatorship', definition: 'Using constitutional decrees or emergency laws (e.g., Feb 1933 Reichstag Fire Decree, March 1933 Enabling Act) to dismantle democracy from within.' },
      { term: 'Mass Mobilization & Rectification', definition: 'Campaigns combining ideological indoctrination, self-criticism, and purges (e.g., Yan\'an Rectification, Mao\'s 1951–52 campaigns) to enforce unity.' },
    ],
    formulasOrFrameworks: [
      { label: 'Consolidation Evaluation Spectrum', expression: 'Coercion (Secret Police, Purges, Camps) <-> Legal Control (One-Party Decrees) <-> Consent (Propaganda, Welfare, Economic Recovery)', note: 'Top Paper 2 essays argue that regimes survived through a calculated *synergy* of coercion and consent rather than terror alone.' },
    ],
    comparisonTable: {
      title: 'Methods of Consolidation Across Regimes',
      headers: ['Method', 'Hitler (1933–34)', 'Mao (1949–53)', 'Castro (1959–62)'],
      rows: [
        ['Legal / Political', 'Enabling Act (Mar 1933); Law Against New Parties (Jul 1933)', 'CPPCC & Common Program; CCP monopoly', 'Delay of elections; ORI -> PCC one-party structure'],
        ['Coercion', 'Gestapo, Dachau (1933), Night of the Long Knives (1934)', 'Agrarian Reform trials, Three-/Five-Anti campaigns', 'Revolutionary tribunals, UMAP, CDR neighborhood watch'],
        ['Consent / Propaganda', 'Goebbels\' Ministry, KdF leisure, job creation', 'Land redistribution to peasants, Korean War nationalism', '1961 Literacy Campaign, rent cuts, Bay of Pigs rally'],
      ],
    },
    commonMistakes: [
      { mistake: 'Treating propaganda and terror as completely separate silos instead of mutually reinforcing tools.', correction: 'Show how propaganda normalized terror (e.g., framing rivals as "counter-revolutionaries" or "enemies of the state") while coercion silenced alternatives.' },
      { mistake: 'Confusing emergence (how they gained power) with consolidation (how they secured and maintained power afterward).', correction: 'Separate pre-takeover chronology strictly from post-takeover consolidation actions.' },
    ],
    extraQuestions: [
      {
        question: 'How did the March 1933 Enabling Act fundamentally transform Hitler\'s authority?',
        options: [
          'It granted the cabinet power to enact laws for four years without Reichstag or presidential approval, legally bypassing the Weimar Constitution.',
          'It immediately dissolved the German army.',
          'It established free multi-party elections every two years.',
        ],
        correctIndex: 0,
        explanation: 'The Enabling Act provided the legal façade through which the Nazi regime dismantled opposition parties and federalism.',
      },
      {
        question: 'Why did the 1961 Bay of Pigs invasion strengthen rather than weaken Fidel Castro\'s consolidation of power in Cuba?',
        options: [
          'Defeating the US-backed exile force boosted nationalist legitimacy, justified tighter internal security, and accelerated Cuba\'s alignment with the USSR.',
          'It forced Castro to resign in 1961.',
          'It ended the US trade embargo permanently.',
        ],
        correctIndex: 0,
        explanation: 'Repelling foreign-backed intervention rallied nationalist support and enabled swift suppression of domestic opposition.',
      },
    ],
  },
  'hist-2-2': {
    learningObjectives: [
      'Evaluate domestic economic, social, cultural, and gender policies across two authoritarian states from different regions.',
      'Assess the gap between stated ideological aims and lived outcomes for women, minorities, workers, and youth.',
      'Deploy concrete statistical and policy evidence (Four-Year Plan, Great Leap Forward, 1950 Marriage Law, 1961 Literacy Campaign).',
    ],
    keyDefinitions: [
      { term: 'Autarky (Nazi Germany)', definition: 'Economic self-sufficiency pursued under Göring\'s 1936 Four-Year Plan to prepare Germany for war without vulnerable imports.' },
      { term: '1950 Marriage Law (PRC)', definition: 'Landmark CCP social reform outlawing arranged marriages, concubinage, and child betrothal while granting women equal divorce rights.' },
      { term: 'Totalitarian Aim vs. Lived Reality', definition: 'The critical Paper 2 distinction between what an authoritarian regime *intended* to control and what it *actually* achieved.' },
    ],
    formulasOrFrameworks: [
      { label: 'Policy Evaluation Framework', expression: 'Ideological Aim -> Concrete Policy Enacted -> Measurable Outcome (Successes + Unintended Failures / Limits)', note: 'Never just describe a policy; evaluate its *extent of success* using dates and metrics.' },
    ],
    comparisonTable: {
      title: 'Domestic Policy Outcomes Across Two Regions',
      headers: ['Policy Area', 'Nazi Germany (1933–39)', 'Mao\'s China (1949–76)'],
      rows: [
        ['Economy', 'Unemployment fell 6M -> <300k via rearmament & Mefo bills, yet autarky failed (still imported 1/3 raw materials)', '1st Five-Year Plan boosted heavy industry; Great Leap Forward (1958–62) caused catastrophic famine (~30–45M deaths)'],
        ['Women', 'Kinder, Küche, Kirche initially cut female employment, reversed by 1937–39 labor shortages', '1950 Marriage Law expanded legal rights; "Iron Girls" boosted labor, though top CCP leadership remained male-dominated'],
        ['Youth & Culture', 'Hitler Youth (mandatory 1939), book burnings, Degenerate Art ban', 'Little Red Book, Red Guards in Cultural Revolution (1966–76) disrupted a decade of higher education'],
      ],
    },
    commonMistakes: [
      { mistake: 'Claiming Nazi policies for women were 100% consistent throughout 1933–45.', correction: 'Show pragmatic reversal: ideological domesticity gave way to recruiting millions of women into war factories once labor shortages hit.' },
      { mistake: 'Describing the Great Leap Forward without citing both its ideological intent (rapid communes/backyard steel) and its devastating demographic outcome.', correction: 'Always pair policy intent with quantitative results and historiographical assessment.' },
    ],
    extraQuestions: [
      {
        question: 'Which statement accurately evaluates Nazi economic policy between 1933 and 1939?',
        options: [
          'It achieved full autarky with zero foreign imports by 1938.',
          'It dramatically cut registered unemployment through public works and rearmament, yet failed to achieve true autarky and relied on deficit financing (Mefo bills).',
          'It eliminated heavy industry in favor of subsistence farming.',
        ],
        correctIndex: 1,
        explanation: 'Despite headline employment gains, Germany still depended on imports for roughly one-third of critical raw materials by 1939.',
      },
      {
        question: 'How did the 1950 Marriage Law illustrate both the achievements and limits of Mao\'s social policies for women?',
        options: [
          'It legally abolished arranged marriage and expanded divorce rights, yet deep rural patriarchal customs persisted and top political power stayed overwhelmingly male.',
          'It banned women from entering the industrial workforce.',
          'It was repealed within two weeks of passage.',
        ],
        correctIndex: 0,
        explanation: 'Distinguishing legal breakthroughs from slower cultural and political realities produces balanced Band 7 evaluation.',
      },
    ],
  },
  'hist-3-0': {
    learningObjectives: [
      'Trace Cold War breakdown from 1945–49 (Yalta, Potsdam, Long Telegram, Truman Doctrine, Marshall Plan, Berlin Blockade).',
      'Distinguish Orthodox, Revisionist, and Post-Revisionist historiographical interpretations accurately.',
      'Use historiography as an evaluative analytical tool rather than memorized name-dropping.',
    ],
    keyDefinitions: [
      { term: 'Orthodox School (1940s–50s)', definition: 'Attributes Cold War origins primarily to Soviet expansionism in Eastern Europe and Marxist-Leninist ideology (e.g., Herbert Feis, Arthur Schlesinger Jr.).' },
      { term: 'Revisionist School (1960s–70s)', definition: 'Emphasizes US economic imperialism ("Open Door" capitalism) and atomic diplomacy as primary drivers (e.g., William Appleman Williams, Gar Alperovitz).' },
      { term: 'Post-Revisionist School (1980s–90s+)', definition: 'Synthesizes mutual misperception, security dilemmas, and — after 1991 Soviet archives — Stalin\'s ideological paranoia alongside US power (e.g., John Lewis Gaddis, Melvyn Leffler).' },
    ],
    formulasOrFrameworks: [
      { label: 'Action-Reaction Escalation Chain (1945–49)', expression: 'Yalta/Potsdam (1945) -> Kennan Long Telegram & Iron Curtain (1946) -> Truman Doctrine & Marshall Plan (1947) -> Berlin Blockade (1948–49) -> NATO (1949)', note: 'Link each event causally to the security perception of the opposing superpower.' },
    ],
    comparisonTable: {
      title: 'Cold War Historiography Matrix',
      headers: ['School', 'Primary Causal Culprit', 'Key Evidence Cited', 'Representative Historians'],
      rows: [
        ['Orthodox', 'USSR / Stalin\'s expansionism', 'Broken Yalta Polish elections, salami tactics, Berlin Blockade', 'Schlesinger, Feis'],
        ['Revisionist', 'US economic & atomic hegemony', 'Marshall Plan "dollar imperialism", Hiroshima timing, IMF/Bretton Woods', 'Williams, Alperovitz'],
        ['Post-Revisionist', 'Mutual misperception + Stalinist insecurity', 'Security dilemma + post-1991 Soviet archival revelations', 'Gaddis, Leffler'],
      ],
    },
    commonMistakes: [
      { mistake: 'Treating historiography as mandatory name-dropping ("Gaddis says X") without evaluating the underlying evidence.', correction: 'Use historians to frame genuine causal debates and test their claims against concrete events (e.g., Marshall Plan vs. Cominform).' },
      { mistake: 'Confusing the Truman Doctrine (political/military containment, March 1947) with the Marshall Plan (economic ERP aid, June 1947).', correction: 'Explain them as "two halves of the same walnut": political commitment paired with $13 billion in Western European reconstruction.' },
    ],
    extraQuestions: [
      {
        question: 'How does the Revisionist historiographical school interpret the 1947 Marshall Plan?',
        options: [
          'Purely as selfless humanitarian relief with zero strategic or economic motive.',
          'As "dollar imperialism" designed to secure European export markets for US capitalism and lock out Soviet influence.',
          'As a joint Soviet-American peacekeeping fund.',
        ],
        correctIndex: 1,
        explanation: 'Revisionists such as W.A. Williams highlight US economic self-interest and conditions attached to ERP aid that Moscow viewed as hostile.',
      },
      {
        question: 'What shifted between the Yalta (Feb 1945) and Potsdam (Jul 1945) conferences to accelerate superpower distrust?',
        options: [
          'Roosevelt died (replaced by tougher Truman), the US successfully tested the atomic bomb (Trinity), and Red Army troops already occupied Eastern Europe.',
          'Germany surrendered before Yalta took place.',
          'The USSR joined NATO at Potsdam.',
        ],
        correctIndex: 0,
        explanation: 'Leadership turnover, atomic asymmetry, and facts on the ground in Poland sharply hardened negotiating stances between February and July 1945.',
      },
    ],
  },
  'hist-3-1': {
    learningObjectives: [
      'Compare causes, superpower involvement, and turning-point impacts of major Cold War crises (Berlin, Korea, Cuba, Vietnam, Afghanistan).',
      'Distinguish crises that stabilized superpower deterrence (Cuba 1962) from those that expanded or eroded détente (Vietnam, Afghanistan 1979).',
      'Evaluate the agency of regional actors (Kim Il-sung, Castro, Ho Chi Minh, Ulbricht) rather than treating crises as purely US–USSR chess moves.',
    ],
    keyDefinitions: [
      { term: 'Brinkmanship & MAD', definition: 'Pushing confrontation to the threshold of nuclear war (Cuban Missile Crisis), paradoxically accelerating Hot Line and Test Ban Treaty safeguards.' },
      { term: 'Domino Theory & NSC-68', definition: 'The US strategic doctrine (1950) that communist takeover in one state would trigger regional collapse, driving militarized global containment.' },
      { term: 'Proxy Agency', definition: 'The independent political aims of local leaders (e.g., Kim Il-sung lobbying Stalin; Castro demanding Soviet missiles) who shaped superpower crises.' },
    ],
    formulasOrFrameworks: [
      { label: 'Crisis Comparison Matrix', expression: 'Local Trigger + Superpower Calculus -> Escalation Peak -> Structural Impact on Cold War Trajectory', note: 'Always evaluate how the crisis *changed* subsequent superpower relations.' },
    ],
    comparisonTable: {
      title: 'Five Core Cold War Crises & Turning-Point Impacts',
      headers: ['Crisis', 'Date', 'Superpower Turning Point'],
      rows: [
        ['Berlin Blockade', '1948–49', 'Formalized German division (FRG/GDR) and accelerated NATO creation'],
        ['Korean War', '1950–53', 'Globalized Cold War to Asia; triggered NSC-68 US defense tripling'],
        ['Cuban Missile Crisis', 'Oct 1962', 'Peak nuclear peril -> Moscow-Washington Hotline & 1963 Partial Test Ban Treaty'],
        ['Vietnam War', '1964–75', 'Shattered US containment consensus; pushed Nixon toward Sino-US rapprochement'],
        ['Soviet-Afghan War', '1979–89', 'Ended 1970s détente (SALT II shelved), drained Soviet finances & morale'],
      ],
    },
    commonMistakes: [
      { mistake: 'Narrating the 13 days of the Cuban Missile Crisis minute-by-minute instead of evaluating its causes and strategic consequences.', correction: 'Keep narrative crisp and dedicate analysis to *why* Khrushchev deployed missiles (Berlin leverage, Cuba defense, Jupiter parity) and *how* it reshaped deterrence.' },
      { mistake: 'Omitting the secret US pledge to remove Jupiter missiles from Turkey when explaining how the Cuban Missile Crisis ended.', correction: 'Citing the secret Turkey quid pro quo proves nuanced mastery of why Khrushchev could settle while saving face.' },
    ],
    extraQuestions: [
      {
        question: 'How did the Korean War (1950–53) fundamentally alter US Cold War strategy?',
        options: [
          'It convinced Washington to dissolve NATO and retreat into isolationism.',
          'It globalized containment beyond Europe and provided political backing to implement NSC-68\'s massive military buildup.',
          'It created a permanent formal alliance between the US and Mao\'s China.',
        ],
        correctIndex: 1,
        explanation: 'Prior to June 1950, NSC-68 was stalled over cost; North Korea\'s invasion triggered rapid US rearmament and globalized containment.',
      },
      {
        question: 'Why did the December 1979 Soviet invasion of Afghanistan mark the definitive collapse of 1970s détente?',
        options: [
          'President Carter withdrew SALT II from Senate ratification, imposed a grain embargo and 1980 Olympic boycott, and issued the Carter Doctrine.',
          'It led immediately to the signing of the Helsinki Accords.',
          'The US supported the Soviet intervention militarily.',
        ],
        correctIndex: 0,
        explanation: 'Afghanistan triggered the "Second Cold War," ending Senate approval of SALT II and initiating US covert aid to the Mujahideen.',
      },
    ],
  },
  'hist-3-2': {
    learningObjectives: [
      'Evaluate the achievements and limits of 1970s détente (Ostpolitik, SALT I, Helsinki Accords, Sino-US rapprochement).',
      'Weigh structural Soviet economic stagnation against Gorbachev\'s reforms (Glasnost, Perestroika, Sinatra Doctrine) and US pressure in ending the Cold War.',
      'Construct a balanced multi-causal judgment on why the USSR collapsed in 1991.',
    ],
    keyDefinitions: [
      { term: 'Ostpolitik (Willy Brandt)', definition: 'West Germany\'s diplomatic normalization with the USSR, Poland, and East Germany (1970–72 Basic Treaty), stabilizing Central Europe.' },
      { term: 'Perestroika & Glasnost', definition: 'Gorbachev\'s economic restructuring (introducing limited market elements) and political openness (loosening censorship), which unintentionally exposed regime legitimacy crises.' },
      { term: 'Sinatra Doctrine (1989)', definition: 'Gorbachev\'s renunciation of the 1968 Brezhnev Doctrine, permitting Eastern European satellite states to determine their own political paths without Soviet tanks.' },
    ],
    formulasOrFrameworks: [
      { label: 'End of the Cold War Causal Weighing', expression: 'Long-Term Soviet Economic Stagnation + Imperial Overstretch (Afghanistan/Satellites) + Gorbachev\'s Agency vs. Reagan\'s Pressure (SDI/Arms Buildup)', note: 'Top Paper 2 essays weigh internal structural collapse against external Western diplomacy rather than crediting one leader alone.' },
    ],
    comparisonTable: {
      title: 'Evaluating Causes of the End of the Cold War (1985–91)',
      headers: ['Causal Factor', 'Supporting Evidence', 'Counter-Argument / Nuance'],
      rows: [
        ['Soviet economic crisis', 'Stagnant 1980s growth, 15–20% GDP defense burden, 1986 oil price crash', 'Economic trouble existed for decades without causing sudden collapse'],
        ['Gorbachev\'s agency', 'INF Treaty (1987), Afghan withdrawal, Sinatra Doctrine allowed peaceful 1989 revolutions', 'Intended to *save* socialism, not dismantle the USSR'],
        ['Reagan / Western pressure', 'SDI ("Star Wars") raised tech arms costs; Reykjavik/Geneva summits', 'Reagan\'s 1981–83 rhetoric initially heightened war fears (Able Archer 83)'],
        ['Nationalism & People Power', 'Solidarity in Poland, Baltic chains, Nov 1989 Berlin Wall fall', 'Only succeeded without bloodshed because Moscow refused to send tanks'],
      ],
    },
    commonMistakes: [
      { mistake: 'Crediting Ronald Reagan\'s military spending alone ("Reagan bankrupted the USSR") without evaluating internal Soviet stagnation and Gorbachev\'s refusal to use force.', correction: 'Show how Reagan\'s diplomatic pivot (Geneva/INF) interacted with structural Soviet decline and Gorbachev\'s ideological shift.' },
      { mistake: 'Confusing the fall of the Berlin Wall (Nov 1989) with the formal dissolution of the USSR (Dec 1991).', correction: 'Keep the two-year sequence exact: Eastern bloc collapses in 1989 -> German reunification Oct 1990 -> August 1991 coup fails -> USSR dissolves Dec 1991.' },
    ],
    extraQuestions: [
      {
        question: 'How did the 1975 Helsinki Accords unexpectedly undermine Soviet control in Eastern Europe over the long term?',
        options: [
          'Basket III\'s human rights commitments empowered dissident groups (e.g., Charter 77, Moscow Helsinki Group) to hold communist regimes accountable internationally.',
          'They required the USSR to dissolve the Warsaw Pact by 1976.',
          'They banned all trade between Western and Eastern Europe.',
        ],
        correctIndex: 0,
        explanation: 'While Moscow valued Basket I\'s recognition of postwar borders, Basket III provided legal leverage to human rights dissidents across the Eastern Bloc.',
      },
      {
        question: 'Why did Gorbachev\'s Sinatra Doctrine (1989) prove pivotal to the peaceful collapse of Eastern European communist regimes?',
        options: [
          'It explicitly abandoned the Brezhnev Doctrine, signaling that Soviet troops would not intervene to crush reform movements in Poland, Hungary, or East Germany.',
          'It deployed 500,000 additional Soviet troops to Berlin.',
          'It forced Western Europe to join Comecon.',
        ],
        correctIndex: 0,
        explanation: 'Without the threat of Soviet military intervention (unlike Hungary 1956 or Prague 1968), satellite regimes rapidly lost coercive leverage.',
      },
    ],
  },
  'hist-4-0': {
    learningObjectives: [
      'Build HL Paper 3 essays around deep causal evaluation rather than chronological narrative.',
      'Anchor every claim in exact dates, named treaties, legislation, and statistical metrics.',
      'Sustain a clear analytical thesis answering the command term ("Evaluate", "To what extent", "Discuss") throughout.',
    ],
    keyDefinitions: [
      { term: 'Causal Hierarchy', definition: 'Explicitly ranking which cause was most decisive, which acted as an enabler, and which was merely a secondary trigger.' },
      { term: 'Paper 3 Depth Standard', definition: 'HL Paper 3 (3 essays in 2h 30m, 45 marks) demands significantly deeper regional specificity, exact chronology, and historiographical sophistication than Paper 2.' },
      { term: 'Analytical Topic Sentence', definition: 'An opening paragraph claim making an arguable causal judgment rather than stating a chronological date.' },
    ],
    formulasOrFrameworks: [
      { label: 'Paper 3 Band 13–15 Paragraph Formula', expression: 'Causal Claim -> Precise Historical Evidence (Dates/Treaties/Stats) -> Explanation of Mechanism -> Link Back to Relative Significance', note: 'Never end a paragraph on a historical fact; end by evaluating *why* that fact proves your thesis.' },
    ],
    comparisonTable: {
      title: 'Narrative Description vs. Paper 3 Band 13–15 Analysis',
      headers: ['Feature', 'Descriptive (Band 7–9)', 'Evaluative HL Standard (Band 13–15)'],
      rows: [
        ['Paragraph opener', '"Next, in 1923, hyperinflation happened."', '"While Versailles created grievance, it was the 1923 Ruhr crisis that shattered middle-class loyalty to Weimar."'],
        ['Evidence', 'Vague ("many people lost jobs")', 'Exact ("unemployment surged from 1.3M in 1929 to 6.1M in 1932")'],
        ['Structure', 'Chronological timeline', 'Thematic causal axes ranked by significance'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing a "story of the era" in chronological order that only answers the prompt in the last three lines.', correction: 'Organize body paragraphs thematically (e.g., Economic, Political, Ideological, External) and keep the prompt\'s question active in every paragraph.' },
      { mistake: 'Using round vague dates ("in the 1900s", "later on") instead of exact years and named acts.', correction: 'Memorize 6–8 anchor dates/treaties/statistics per regional syllabus bullet to substantiate claims with authority.' },
    ],
    extraQuestions: [
      {
        question: 'Which topic sentence best fits a top-band (13–15/15) IB History Paper 3 essay?',
        options: [
          '"First I will talk about the 1919 peace treaty and then the 1920s economy."',
          '"Although diplomatic treaties redrew borders, unresolved economic structural debt proved far more decisive in destabilizing interwar parliamentary regimes."',
          '"Many important events happened in Europe between 1919 and 1939."',
        ],
        correctIndex: 1,
        explanation: 'It immediately establishes an explicit causal ranking and evaluative stance rather than announcing a timeline.',
      },
      {
        question: 'Why does the IB Paper 3 markband reward linking evidence explicitly to causal mechanisms?',
        options: [
          'Facts alone only show memory; explaining *how* a treaty or statistic altered political power demonstrates historical analysis.',
          'Because dates are optional if you write long paragraphs.',
          'Because Paper 3 is graded exclusively on handwriting neatness.',
        ],
        correctIndex: 0,
        explanation: 'Top markbands require both precise historical knowledge AND sustained analytical evaluation of causation and consequence.',
      },
    ],
  },
  'hist-4-1': {
    learningObjectives: [
      'Engage counter-arguments and alternative historical perspectives substantively before weighing relative significance.',
      'Integrate contrasting historiographical debates seamlessly inside body paragraphs.',
      'Craft an evaluative conclusion that synthesizes causal hierarchy without introducing brand-new facts.',
    ],
    keyDefinitions: [
      { term: 'Counter-Argument Evaluation', definition: 'Presenting the strongest case for a competing historical cause or interpretation, then demonstrating its limits with evidence.' },
      { term: 'Relative Significance', definition: 'Explaining not just *that* multiple factors mattered, but *how* they interacted and which held primary explanatory weight.' },
      { term: 'Substantiated Synthesis', definition: 'A nuanced judgment showing conditions under which one factor enabled or amplified another.' },
    ],
    formulasOrFrameworks: [
      { label: 'Counter-Argument Pivot', expression: 'Strongest Case for Factor B (with evidence & historian) -> Limit of Factor B ("Yet alone, this fails to explain...") -> Why Factor A Was Decisive', note: 'Destroys "straw-man" writing and unlocks the 13–15 markband.' },
    ],
    comparisonTable: {
      title: 'Handling "To What Extent" Prompts in History',
      headers: ['Approach', 'Typical Verdict', 'Markband Ceiling'],
      rows: [
        ['One-sided ("100% Factor X")', 'Ignores clear counter-evidence', 'Capped around 9–10/15'],
        ['Fence-sitting ("All factors equally important")', 'Avoids making an evaluative judgment', 'Capped around 10–11/15'],
        ['Weighted hierarchy ("Primary X, enabled by Y")', 'Tests counter-arguments and justifies ranking with proof', 'Full access to 13–15/15'],
      ],
    },
    commonMistakes: [
      { mistake: 'Concluding "Therefore, all four factors were equally important."', correction: 'Take a clear, defensible analytical stand ranking primary structural drivers versus secondary catalysts.' },
      { mistake: 'Tacking one historian\'s name onto the end of a paragraph without showing how their interpretation differs from another view.', correction: 'Contrast two substantive perspectives (e.g., Intentionalist vs. Structuralist) directly against the primary evidence.' },
    ],
    extraQuestions: [
      {
        question: 'When answering a "To what extent..." Paper 3 question, why does saying "all causes were equally important" weaken your score?',
        options: [
          'It ducks the command term\'s demand to weigh relative significance and defend a reasoned historical judgment.',
          'Because historical events only ever have one single cause.',
          'Because IB essays are not allowed to discuss multiple causes.',
        ],
        correctIndex: 0,
        explanation: 'High-band historical judgment evaluates *how* causes interacted and explains which proved most decisive.',
      },
      {
        question: 'What is the most effective way to handle a strong counter-argument inside a Paper 3 essay?',
        options: [
          'Omit it completely so your thesis looks simpler.',
          'Engage its best supporting evidence fairly, then show precisely where its explanatory reach stops compared to your primary thesis.',
          'Dismiss it in half a sentence as "completely wrong."',
        ],
        correctIndex: 1,
        explanation: 'Fair engagement followed by evidence-backed qualification demonstrates true scholarly balance.',
      },
    ],
  },
  'hist-4-2': {
    learningObjectives: [
      'Pace three 15-mark HL Paper 3 essays cleanly across 150 minutes (50 minutes each).',
      'Allocate 5 minutes of structured outlining per essay to guarantee cohesive thematic flow.',
      'Prevent Essay 3 collapse by enforcing hard 50-minute transition discipline.',
    ],
    keyDefinitions: [
      { term: '50-Minute Essay Budget', definition: '5 min prompt selection & thematic plan + 42 min focused writing + 3 min thesis/date check (repeated ×3).' },
      { term: 'Diminishing Returns Curve', definition: 'Spending 65 minutes polishing Essay 1 from 13->14 costs Essay 3 a drop from 12->6 — a net loss of 5 marks.' },
      { term: 'Section Selection Strategy', definition: 'Choosing three questions across the 18 regional sections where your dates, treaties, and historiography are strongest.' },
    ],
    formulasOrFrameworks: [
      { label: 'Paper 3 Exam Clock', expression: 'Essay 1: 0:00–0:50 · Essay 2: 0:50–1:40 · Essay 3: 1:40–2:30 (Strict Hard Stop per Essay)', note: 'Three balanced 12/15 essays (36/45) beat 14 + 13 + 5 (32/45) every single time.' },
    ],
    comparisonTable: {
      title: '50-Minute Single Essay Time Split',
      headers: ['Minutes', 'Phase', 'Target Output'],
      rows: [
        ['0–5 min', 'Deconstruct & Outline', 'Thesis + 3–4 thematic axes + key dates/historians'],
        ['5–10 min', 'Introduction', 'Context hook + prompt terms defined + clear ranked thesis'],
        ['10–43 min', '3–4 Body Paragraphs', 'Deep causal analysis + counter-argument weighing'],
        ['43–50 min', 'Conclusion & Scan', 'Decisive ranked synthesis + verify dates/command term'],
      ],
    },
    commonMistakes: [
      { mistake: 'Skipping the 5-minute outline and drifting into disorganized chronological narration.', correction: 'A 5-minute thematic skeleton saves 10 minutes of mid-essay hesitation and boosts Criterion coherence immediately.' },
      { mistake: 'Spending 65 minutes on your favorite Essay 1 and leaving only 25 minutes for Essay 3.', correction: 'Treat the 50-minute mark as non-negotiable; wrap Essay 1\'s conclusion at minute 47 so Essay 3 gets full analytical depth.' },
    ],
    extraQuestions: [
      {
        question: 'In the 150-minute HL Paper 3 exam, why is spending 65 minutes on Essay 1 strategically costly?',
        options: [
          'The marginal gain of +1 mark on Essay 1 rarely compensates for losing 5–7 marks on a rushed, incomplete Essay 3.',
          'Because Essay 1 is worth fewer marks than Essay 3.',
          'Because examiners stop reading Essay 1 after 50 minutes.',
        ],
        correctIndex: 0,
        explanation: 'All three Paper 3 essays carry equal 15-mark weight; balanced pacing maximizes total out of 45.',
      },
      {
        question: 'How many essays must an HL History student write on Paper 3, and from how many syllabus sections?',
        options: [
          'Three 15-mark essays chosen from any of the 18 sections (you may even answer two from the same section if desired).',
          'One 45-mark essay.',
          'Five 10-mark essays.',
        ],
        correctIndex: 0,
        explanation: 'Paper 3 requires exactly three 15-mark essays chosen freely from the 36 prompts across your regional option.',
      },
    ],
  },

  // ─── PSYCHOLOGY (12) ──────────────────────────────────────────────────────
  'psych-1-0': {
    learningObjectives: [
      'Explain localization of brain function and neuroplasticity using classic empirical studies (Maguire et al. 2000; Draganski et al. 2004).',
      'Distinguish strict localization from distributed neural networks and experience-dependent structural plasticity.',
      'Evaluate neuroimaging methodology (MRI/fMRI: correlation vs. causation, spatial vs. temporal resolution).',
    ],
    keyDefinitions: [
      { term: 'Localization of Function', definition: 'The principle that specific brain regions (e.g., Broca\'s area, hippocampus, amygdala) specialize in particular cognitive or behavioral functions.' },
      { term: 'Neuroplasticity', definition: 'The brain\'s lifelong capacity to reorganize neural pathways and alter grey-matter density through dendritic branching or synaptic pruning in response to experience.' },
      { term: 'Longitudinal vs. Correlational Design', definition: 'Correlational snapshots (Maguire) cannot definitively prove causation; longitudinal pre/post experiments (Draganski) isolate training effects.' },
    ],
    formulasOrFrameworks: [
      { label: 'IB Psychology Study Template (APFC)', expression: 'Aim -> Procedure (Sample/Design/Tech) -> Findings (Exact Results) -> Critical Evaluation (Validity, Ethics, Causality)', note: 'Always tie findings explicitly back to the psychological theory asked in the prompt.' },
    ],
    comparisonTable: {
      title: 'Core Biological Approach Studies: Localization & Plasticity',
      headers: ['Study', 'Method & Sample', 'Key Finding', 'Methodological Evaluation'],
      rows: [
        ['Maguire et al. (2000)', 'Structural MRI; 16 male London taxi drivers vs. 50 controls', 'Larger posterior hippocampus; positive correlation with years driving', 'Quasi-experiment/correlational — did driving grow the hippocampus or did big hippocampi pass "The Knowledge"?'],
        ['Draganski et al. (2004)', 'Longitudinal MRI (3 scans); 24 adults randomized to learn 3-ball juggling vs. control', 'Grey-matter increase in mid-temporal visual motion area after 3 months; shrank after stopping', 'True experiment with baseline scan proves causal training-induced plasticity, though small sample (n=24)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Claiming Maguire et al. (2000) proved taxi driving *caused* hippocampal growth.', correction: 'Maguire et al. was correlational; pair it with Draganski et al. (2004) or Maguire\'s later longitudinal bus-driver follow-up to evaluate causality.' },
      { mistake: 'Writing "the hippocampus controls all memory" instead of specifying spatial navigation and consolidation of declarative memory.', correction: 'Be anatomically precise: posterior hippocampus -> spatial memory/navigation (Maguire et al.).' },
    ],
    extraQuestions: [
      {
        question: 'Why does Draganski et al. (2004) strengthen the causal case for neuroplasticity beyond Maguire et al. (2000)?',
        options: [
          'Draganski used a longitudinal experimental design with baseline MRI scans and random assignment, isolating juggling practice as the cause of grey-matter change.',
          'Draganski used 10,000 London taxi drivers.',
          'Maguire et al. did not use brain imaging.',
        ],
        correctIndex: 0,
        explanation: 'Pre-training baseline scans + control group + post-cessation decline directly establish experience-dependent plasticity.',
      },
      {
        question: 'In Maguire et al. (2000), which specific region of the hippocampus showed increased grey-matter volume in experienced London taxi drivers?',
        options: [
          'The posterior hippocampus (while the anterior hippocampus was slightly smaller than controls).',
          'Broca\'s area in the frontal lobe.',
          'The cerebellum exclusively.',
        ],
        correctIndex: 0,
        explanation: 'Posterior hippocampal volume correlated positively with years of taxi driving, indicating spatial map storage.',
      },
    ],
  },
  'psych-1-1': {
    learningObjectives: [
      'Explain synaptic transmission and how agonists (enhance) and antagonists (block) alter neurotransmitter activity.',
      'Analyze effects of neurotransmitters (ACh, serotonin, dopamine) and hormones (oxytocin, cortisol, adrenaline) using named empirical studies.',
      'Evaluate biological reductionism and mixed empirical replication for human pheromones.',
    ],
    keyDefinitions: [
      { term: 'Agonist vs. Antagonist', definition: 'An agonist mimics or enhances a neurotransmitter\'s action at receptor sites; an antagonist binds to receptors and blocks transmission (e.g., scopolamine blocks ACh).' },
      { term: 'Hormone', definition: 'A chemical messenger secreted by endocrine glands into the bloodstream, producing slower, longer-lasting systemic behavioral effects than neurotransmitters.' },
      { term: 'Pheromone', definition: 'An external airborne chemical signal released to influence conspecific behavior; well established in animals, still debated in humans.' },
    ],
    formulasOrFrameworks: [
      { label: 'Synaptic Transmission Sequence', expression: 'Action Potential -> Vesicle Release into Synaptic Cleft -> Receptor Binding (Excitatory/Inhibitory) -> Reuptake or Enzymatic Breakdown', note: 'Show exactly where an agonist/antagonist intervenes (e.g., scopolamine blocks postsynaptic ACh muscarinic receptors).' },
    ],
    comparisonTable: {
      title: 'Key Chemical Messengers & Empirical Evidence',
      headers: ['Chemical', 'Class & Role', 'Landmark Study', 'Core Finding'],
      rows: [
        ['Acetylcholine (ACh)', 'Neurotransmitter · memory encoding', 'Antonova et al. (2011)', 'Scopolamine (ACh antagonist) reduced hippocampal activation & impaired virtual Arena spatial memory'],
        ['Oxytocin', 'Hormone · trust & in-group bonding', 'Baumgartner et al. (2008)', 'Intranasal oxytocin sustained trust game investment after betrayal & lowered amygdala fear activity'],
        ['Androstadienone / EST', 'Putative human pheromones', 'Wedekind et al. (1995) / Zhou et al. (2014)', 'MHC-dissimilar scent preference / gender perception shifts, though replication & ecological validity remain debated'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing neurotransmitters (fast synaptic cleft signaling) with hormones (slower bloodstream endocrine signaling).', correction: 'State the pathway and timescale cleanly: neuron-to-neuron synapse vs. gland-to-bloodstream target organs.' },
      { mistake: 'Claiming human pheromones are conclusively proven without noting replication controversies and absence of a functional vomeronasal organ (VNO).', correction: 'Critical evaluation on pheromones should highlight mixed replication, lab-concentrated doses, and VNO anatomical debate.' },
    ],
    extraQuestions: [
      {
        question: 'In Antonova et al. (2011), how did scopolamine affect participants during the virtual reality spatial memory task?',
        options: [
          'As an ACh agonist, it doubled recall speed.',
          'As an ACh antagonist, it blocked muscarinic receptors, reducing hippocampal fMRI activity and impairing spatial memory encoding.',
          'It had zero measurable effect on brain activity.',
        ],
        correctIndex: 1,
        explanation: 'Antonova et al. used double-blind placebo crossover design to show blocking ACh directly impairs hippocampal spatial memory.',
      },
      {
        question: 'In Baumgartner et al. (2008), what neural mechanism accompanied oxytocin\'s effect on trust after betrayal?',
        options: [
          'Decreased activation in the amygdala and caudate nucleus (fear and feedback-learning circuits), allowing continued trust investment.',
          'Permanent destruction of prefrontal cortex neurons.',
          'Increased cortisol spikes causing immediate withdrawal.',
        ],
        correctIndex: 0,
        explanation: 'fMRI revealed dampened amygdala threat response under intranasal oxytocin compared to placebo.',
      },
    ],
  },
  'psych-1-2': {
    learningObjectives: [
      'Analyze how twin and adoption studies estimate heritability by comparing monozygotic (MZ, 100% DNA) and dizygotic (DZ, ~50% DNA) concordance rates.',
      'Explain epigenetics (DNA methylation) as the mechanism by which environment switches gene expression on or off without altering DNA sequence.',
      'Evaluate evolutionary explanations of behavior (natural selection, adaptive traits) including the challenge of falsifiability.',
    ],
    keyDefinitions: [
      { term: 'Concordance Rate', definition: 'The percentage probability that if one twin displays a trait/disorder, the co-twin also displays it.' },
      { term: 'Epigenetics', definition: 'Heritable changes in gene expression (via DNA methylation or histone modification) triggered by environmental stress, diet, or trauma without changing DNA bases.' },
      { term: 'Equal Environments Assumption', definition: 'The contested premise in twin research that MZ and DZ twins experience equally similar environments — if MZ twins are treated more alike, heritability estimates are inflated.' },
    ],
    formulasOrFrameworks: [
      { label: 'Twin Logic Check', expression: 'MZ Concordance > DZ Concordance -> Genetic Influence; MZ Concordance < 100% -> Non-Shared Environment / Epigenetic Role', note: 'Never say "genes cause 100% of behavior"; MZ concordance below 100% proves environmental interaction.' },
    ],
    comparisonTable: {
      title: 'Genetics, Epigenetics & Evolution Studies',
      headers: ['Topic', 'Key Study', 'Core Finding', 'Critical Limitation'],
      rows: [
        ['Twin heritability', 'Kendler et al. (2006) / Bouchard et al. (1990)', 'Higher MZ than DZ concordance for major depression (~38–42% heritability) & IQ/personality', 'Equal environments assumption; retrospective self-report'],
        ['Epigenetics', 'Yehuda et al. (2016) / Meaney (2004)', 'Trauma/maternal licking altered FKBP5/glucocorticoid receptor methylation & stress reactivity', 'Small human samples; animal-to-human generalization limits'],
        ['Evolutionary psych', 'Fessler et al. (2005) / Curtis et al. (2004)', 'First-trimester pregnancy disgust sensitivity & pathogen disgust protect vulnerable fetus/immune health', 'Post-hoc reasoning difficult to falsify experimentally'],
      ],
    },
    commonMistakes: [
      { mistake: 'Claiming epigenetics mutates the actual DNA nucleotide sequence.', correction: 'Epigenetic tags (methyl groups) regulate gene *expression* (turning genes up or down) without changing the underlying DNA code.' },
      { mistake: 'Writing that evolutionary psychology proves behavior is fixed and unchangeable.', correction: 'Critique evolutionary hypotheses for low falsifiability (cannot observe ancestral EEA directly) and cultural variation.' },
    ],
    extraQuestions: [
      {
        question: 'If monozygotic (MZ) twins show a 48% concordance rate for a psychological disorder while dizygotic (DZ) twins show 17%, what can researchers validly conclude?',
        options: [
          'The disorder is 100% determined by genetics.',
          'Genetics contribute substantially to vulnerability (48% > 17%), yet environment/epigenetics also play a major role (since MZ concordance is well below 100%).',
          'Genetics play zero role in the disorder.',
        ],
        correctIndex: 1,
        explanation: 'The MZ > DZ gap signals genetic predisposition, while the 52% MZ discordance demonstrates non-genetic environmental influence.',
      },
      {
        question: 'What is a primary methodological critique of evolutionary explanations of human behavior?',
        options: [
          'They rely on post-hoc inferences about ancestral environments that are difficult to test or falsify directly.',
          'They refuse to consider survival or reproduction.',
          'They only use longitudinal MRI scans.',
        ],
        correctIndex: 0,
        explanation: 'Because we cannot run experiments on Pleistocene ancestors, evolutionary accounts risk becoming unfalsifiable "just-so" stories unless backed by cross-cultural predictive tests.',
      },
    ],
  },
  'psych-2-0': {
    learningObjectives: [
      'Compare the Multi-Store Model (Atkinson & Shiffrin, 1968) with the Working Memory Model (Baddeley & Hitch, 1974).',
      'Explain each WMM component (Central Executive, Phonological Loop, Visuospatial Sketchpad, Episodic Buffer) using dual-task and brain-damaged case studies.',
      'Evaluate cognitive models on explanatory power, simplicity vs. ecological validity, and supporting neuroimaging/case evidence.',
    ],
    keyDefinitions: [
      { term: 'Multi-Store Model (MSM)', definition: 'Linear 3-store model (Sensory Register -> Short-Term Memory -> Long-Term Memory) driven by attention and maintenance rehearsal.' },
      { term: 'Working Memory Model (WMM)', definition: 'Active multi-component short-term system comprising the Central Executive, Phonological Loop, Visuospatial Sketchpad, and Episodic Buffer (2000).' },
      { term: 'Dual-Task Interference', definition: 'When two simultaneous tasks tap the *same* WMM slave system performance drops sharply, whereas tasks tapping *different* slave systems can run concurrently.' },
    ],
    formulasOrFrameworks: [
      { label: 'MSM vs. WMM Explanatory Upgrade', expression: 'MSM: Single Unitary STM Box -> WMM: Specialized Modality Subsystems Controlled by Central Executive', note: 'Use Case KF (Shallice & Warrington, 1970) to show why MSM\'s unitary STM fails while WMM succeeds.' },
    ],
    comparisonTable: {
      title: 'Multi-Store Model vs. Working Memory Model',
      headers: ['Dimension', 'Multi-Store Model (1968)', 'Working Memory Model (1974/2000)'],
      rows: [
        ['View of STM', 'Single passive unitary store (7±2 items, ~18–30s)', 'Active multi-component processor with modality-specific stores'],
        ['Supporting study', 'Glanzer & Cunitz (1966) serial position (primacy/recency)', 'Baddeley & Hitch (1974) dual-task; Landry & Bartling (2011) articulatory suppression'],
        ['Key limitation', 'Overemphasizes rote rehearsal; cannot explain KF\'s intact visual but impaired verbal STM', 'Central Executive remains vague and difficult to falsify empirically'],
      ],
    },
    commonMistakes: [
      { mistake: 'Confusing the primacy effect (rehearsed into LTM) with the recency effect (still held in STM) in Glanzer & Cunitz (1966).', correction: 'Remember: a 30-second counting delay wipes out *recency* (STM) while leaving *primacy* (LTM) intact — proving two separate stores.' },
      { mistake: 'Forgetting to include the Episodic Buffer added by Baddeley in 2000.', correction: 'Mention the Episodic Buffer as the multimodal integrator linking Phonological Loop, Visuospatial Sketchpad, and LTM chronologically.' },
    ],
    extraQuestions: [
      {
        question: 'In Glanzer & Cunitz (1966), introducing a 30-second distractor counting task after word-list presentation eliminated which part of the serial position curve?',
        options: [
          'The recency effect (end of list), confirming those words were held temporarily in STM rather than LTM.',
          'The primacy effect (start of list) exclusively.',
          'All words across the entire list equally.',
        ],
        correctIndex: 0,
        explanation: 'Preventing rehearsal during the 30-second delay displaced STM items (recency) while earlier rehearsed LTM items (primacy) remained retrievable.',
      },
      {
        question: 'How does the case study of patient KF (Shallice & Warrington, 1970) support the Working Memory Model over the Multi-Store Model?',
        options: [
          'KF suffered impaired verbal STM yet retained intact visual STM, proving short-term memory has separate modality stores rather than one unitary STM box.',
          'KF could remember 500 digits in a row.',
          'KF had completely intact LTM and STM with no deficits.',
        ],
        correctIndex: 0,
        explanation: 'Dissociation between verbal and visual short-term deficits contradicts MSM\'s unitary STM and aligns with WMM\'s separate Phonological Loop and Visuospatial Sketchpad.',
      },
    ],
  },
  'psych-2-1': {
    learningObjectives: [
      'Explain how cognitive schemas guide encoding, comprehension, and distortion (Brewer & Treyens, 1981; Bartlett, 1932).',
      'Analyze reconstructive memory and the misinformation effect using Loftus & Palmer (1974).',
      'Evaluate ecological validity, demand characteristics, and real-world forensic applications of eyewitness memory research.',
    ],
    keyDefinitions: [
      { term: 'Schema', definition: 'An organized mental framework of prior knowledge and expectations that speeds information processing but can distort recall.' },
      { term: 'Reconstructive Memory', definition: 'The principle that memory is not a video replay; recall actively rebuilds past events by blending traces with schemas and post-event information.' },
      { term: 'Leading Question / Misinformation Effect', definition: 'Post-event phrasing (e.g., "smashed" vs. "contacted") that alters both quantitative estimates and false visual details.' },
    ],
    formulasOrFrameworks: [
      { label: 'Schema Processing Cycle', expression: 'Incoming Stimulus -> Assimilation to Existing Schema -> Gaps Filled by Schema-Consistent Assumptions -> Rationalized Recall', note: 'Schemas are *adaptive* (cognitive efficiency) yet prone to predictable distortion.' },
    ],
    comparisonTable: {
      title: 'Landmark Schema & Reconstructive Memory Studies',
      headers: ['Study', 'Procedure', 'Key Finding', 'Evaluation'],
      rows: [
        ['Brewer & Treyens (1981)', 'Participants waited 35s in an academic office, then recalled objects', 'High recall of schema-consistent items (desk) + false recall of absent books (~30%)', 'High ecological room setup, though artificial waiting instruction & student sample'],
        ['Loftus & Palmer (1974)', 'Watched car crash videos; asked speed using 5 verbs ("smashed" -> "contacted")', '"Smashed" -> 40.5 mph vs. "contacted" -> 31.8 mph; 32% falsely recalled broken glass 1 week later', 'High internal control, though lab video lacks real-life eyewitness stress (Yuille & Cutshall critique)'],
      ],
    },
    commonMistakes: [
      { mistake: 'Describing only Experiment 1 (speed estimates) of Loftus & Palmer (1974) and omitting Experiment 2 (false broken glass a week later).', correction: 'Include Experiment 2! Speed estimates alone could reflect response bias, whereas falsely recalling nonexistent glass proves genuine memory reconstruction.' },
      { mistake: 'Portraying schemas as purely "bad" sources of error.', correction: 'Note that schemas are cognitively essential for rapid comprehension and everyday navigation — distortion is the trade-off of efficiency.' },
    ],
    extraQuestions: [
      {
        question: 'Why was Experiment 2 of Loftus & Palmer (1974) crucial beyond Experiment 1\'s speed estimates?',
        options: [
          'It showed that participants who heard "smashed" were significantly more likely a week later to falsely recall nonexistent broken glass, proving schema-driven memory alteration rather than mere response bias.',
          'It proved eyewitnesses never make mistakes.',
          'It replaced car videos with real highway accidents.',
        ],
        correctIndex: 0,
        explanation: 'False recall of broken glass demonstrates that post-event wording merged with the stored memory trace itself.',
      },
      {
        question: 'In Brewer & Treyens (1981), why did nearly one-third of participants falsely remember seeing books in the graduate student\'s office?',
        options: [
          'They had been hypnotized before entering.',
          'Their "academic office" schema automatically filled memory gaps with schema-consistent expected items.',
          'There were actually 200 books stacked on the desk.',
        ],
        correctIndex: 1,
        explanation: 'Schema-driven reconstructive recall inserts expected items (books) while sometimes overlooking schema-inconsistent ones (unless unusually salient like the skull).',
      },
    ],
  },
  'psych-2-2': {
    learningObjectives: [
      'Explain Dual-Process Theory (Kahneman & Tversky): fast, automatic System 1 vs. slow, analytical System 2.',
      'Analyze cognitive heuristics and framing biases (anchoring, availability, framing effect) with empirical evidence (Tversky & Kahneman, 1981).',
      'Evaluate how emotion interacts with cognition through flashbulb memory research (Brown & Kulik, 1977; Neisser & Harsch, 1992).',
    ],
    keyDefinitions: [
      { term: 'System 1 vs. System 2', definition: 'System 1 is fast, intuitive, automatic, and heuristic-driven; System 2 is slow, effortful, deliberate, and rule-based.' },
      { term: 'Framing Effect', definition: 'System 1 bias where mathematically identical outcomes trigger opposite choices depending on whether framed as gains (risk-averse) or losses (risk-seeking).' },
      { term: 'Flashbulb Memory', definition: 'Vivid, subjectively confident memory of the circumstances surrounding learning of shocking, emotionally charged public news.' },
    ],
    formulasOrFrameworks: [
      { label: 'Flashbulb Confidence vs. Accuracy Dissociation', expression: 'High Emotional Arousal (Amygdala) -> High Subjective Confidence + Vivid Detail ≠ Objective Historical Accuracy Over Time', note: 'Neisser & Harsch (1992) showed Challenger recall accuracy fell to 2.95/7 after 2.5 years while confidence stayed 4.17/5!' },
    ],
    comparisonTable: {
      title: 'Thinking Biases & Emotion-Cognition Evidence',
      headers: ['Phenomenon', 'Key Study', 'Core Finding', 'Takeaway'],
      rows: [
        ['Framing bias', 'Tversky & Kahneman (1981) Asian Disease', '72% chose sure option in "lives saved" frame; 78% gambled in identical "people die" frame', 'Loss aversion & System 1 wording override rational utility'],
        ['Flashbulb memory', 'Neisser & Harsch (1992) Challenger study', '2.5 years later, students\' recall contradicted their own day-after logs despite 4.17/5 confidence', 'Flashbulb memories decay and reconstruct like ordinary memories, despite feeling photographic'],
      ],
    },
    commonMistakes: [
      { mistake: 'Claiming System 1 and System 2 are two separate physical organs in the brain.', correction: 'Clarify that System 1 and System 2 are cognitive *metaphors* (models of processing modes), not two discrete anatomical structures.' },
      { mistake: 'Stating that flashbulb memories are 100% accurate photographic recordings.', correction: 'Contrast Brown & Kulik\'s original "Now Print!" hypothesis with Neisser & Harsch\'s longitudinal proof that accuracy drops while confidence stays high.' },
    ],
    extraQuestions: [
      {
        question: 'In Tversky & Kahneman\'s (1981) Asian Disease problem, what did shifting from "200 people will be saved" to "400 people will die" reveal?',
        options: [
          'Participants made identical rational choices regardless of wording.',
          'Gain framing triggered risk aversion (72% chose certainty), whereas mathematically identical loss framing triggered risk seeking (78% chose the gamble).',
          'Participants refused to answer mathematical questions.',
        ],
        correctIndex: 1,
        explanation: 'Prospect Theory explains this framing reversal through System 1 loss aversion: losses loom psychologically larger than equivalent gains.',
      },
      {
        question: 'What did Neisser & Harsch (1992) discover when comparing students\' day-after Challenger disaster questionnaires with their recall 2.5 years later?',
        options: [
          'Accuracy remained 100% perfect because of emotional shock.',
          'Objective accuracy dropped sharply (average 2.95/7), yet participants remained highly confident (4.17/5) even when shown their own original handwriting.',
          'Students forgot the Challenger explosion ever occurred.',
        ],
        correctIndex: 1,
        explanation: 'Emotion boosts subjective *confidence* and rehearsal of flashbulb memories far more reliably than objective factual accuracy.',
      },
    ],
  },
  'psych-3-0': {
    learningObjectives: [
      'Explain Social Identity Theory (Tajfel & Turner, 1979): categorization, identification, comparison, and positive distinctiveness.',
      'Analyze Social Cognitive Theory (Bandura, 1961/1977): attention, retention, motor reproduction, motivation, and self-efficacy.',
      'Evaluate conformity and social norms (Asch, 1951; Berry, 1967) across individualist and collectivist contexts.',
    ],
    keyDefinitions: [
      { term: 'Social Identity Theory (SIT)', definition: 'Argues that self-esteem is tied to group membership via social categorization, identification, and favorable in-group vs. out-group comparison.' },
      { term: 'Social Cognitive Theory (SCT)', definition: 'Bandura\'s framework stating behavior is learned observationally through modeling, vicarious reinforcement, and internal self-efficacy.' },
      { term: 'Normative vs. Informational Influence', definition: 'Normative conformity stems from desire for social approval/avoiding rejection; informational stems from assuming the group holds accurate knowledge.' },
    ],
    formulasOrFrameworks: [
      { label: 'SIT 3-Step Mechanism', expression: 'Social Categorization (Us/Them) -> Social Identification (Adopt Group Norms) -> Social Comparison (In-Group Favoritism / Positive Distinctiveness)', note: 'Tajfel et al. (1971) minimal group paradigm showed categorization *alone* triggers in-group favoritism.' },
    ],
    comparisonTable: {
      title: 'Core Sociocultural Theories & Empirical Anchors',
      headers: ['Theory', 'Landmark Study', 'Core Finding', 'Key Evaluation'],
      rows: [
        ['Social Identity Theory', 'Tajfel et al. (1971) Kandinsky/Klee', 'Boys allocated points to maximize in-group *difference* over absolute gain', 'Lab artificiality (minimal groups); real-world conflict involves material resources too'],
        ['Social Cognitive Theory', 'Bandura et al. (1961) Bobo Doll', 'Children imitated aggressive adult models, especially same-sex models', 'Low ecological validity (novel inflatable doll); measures immediate not long-term aggression'],
        ['Conformity', 'Asch (1951) / Berry (1967)', '32% mean conformity on unambiguous line task; Temne (agricultural) conformed more than Inuit (hunters)', 'Asch: historical/cultural specificity (1950s US males); Berry shows ecological/cultural moderation'],
      ],
    },
    commonMistakes: [
      { mistake: 'Claiming Bandura (1961) proved violent media automatically makes every child permanently violent.', correction: 'Note SCT\'s four mediating cognitive factors (ARRM: attention, retention, reproduction, motivation) plus short-term lab limits.' },
      { mistake: 'Describing Tajfel (1971) as showing boys maximized total cash profit.', correction: 'Crucially, boys sacrificed *maximum joint profit* to achieve *maximum difference* favoring their in-group — proving positive distinctiveness!' },
    ],
    extraQuestions: [
      {
        question: 'In Tajfel et al.\'s (1971) minimal group paradigm, which allocation strategy did British schoolboys consistently prefer?',
        options: [
          'Maximum joint profit for both groups equally.',
          'Maximum difference favoring the in-group over the out-group, even when it gave their own group slightly fewer absolute points.',
          'Random allocation with zero group preference.',
        ],
        correctIndex: 1,
        explanation: 'Prioritizing relative advantage over absolute gain demonstrates SIT\'s drive for positive distinctiveness.',
      },
      {
        question: 'How did Berry (1967) extend Asch\'s conformity paradigm cross-culturally?',
        options: [
          'He found higher conformity among agricultural Temne participants (requiring high social cooperation) than among hunting/fishing Inuit participants (valuing individual autonomy).',
          'He proved conformity rates are identical in every culture worldwide.',
          'He replaced line judgments with MRI brain scans.',
        ],
        correctIndex: 0,
        explanation: 'Berry demonstrated that conformity is shaped by cultural ecology and economic subsistence norms rather than being a fixed universal rate.',
      },
    ],
  },
  'psych-3-1': {
    learningObjectives: [
      'Apply Hofstede\'s Cultural Dimensions (Individualism–Collectivism, Power Distance, Uncertainty Avoidance) to explain behavioral variation.',
      'Distinguish enculturation (learning one\'s native culture) from acculturation (adapting to a second culture).',
      'Analyze Berry\'s four acculturation strategies (Integration, Assimilation, Separation, Marginalization) and acculturative stress.',
    ],
    keyDefinitions: [
      { term: 'Cultural Dimension (Hofstede)', definition: 'A continuum comparing group-level cultural values (e.g., Individualism vs. Collectivism) — never an absolute label for every individual in a nation.' },
      { term: 'Enculturation', definition: 'The lifelong socialization process by which children acquire the norms, language, and values of their native heritage culture.' },
      { term: 'Acculturation (Berry)', definition: 'Psychological and behavioral adaptation following sustained contact with a new host culture across two axes: heritage maintenance and host participation.' },
    ],
    formulasOrFrameworks: [
      { label: 'Berry\'s 2×2 Acculturation Matrix', expression: 'Keep Heritage + Join Host = Integration · Drop Heritage + Join Host = Assimilation · Keep Heritage + Avoid Host = Separation · Neither = Marginalization', note: 'Empirical studies consistently associate Integration with the lowest acculturative stress and Marginalization with the highest.' },
    ],
    comparisonTable: {
      title: 'Cultural Dimensions, Enculturation & Acculturation Studies',
      headers: ['Concept', 'Empirical Study', 'Core Finding', 'Evaluation'],
      rows: [
        ['Individualism/Collectivism', 'Bond & Smith (1996) meta-analysis (133 Asch studies)', 'Collectivist cultures showed significantly higher conformity rates than individualist cultures', 'Avoids ecological fallacy only when recognizing within-culture individual diversity'],
        ['Enculturation', 'Odden & Rochat (2004) Samoan children', 'Children learned fishing and rank norms via quiet observational learning without direct formal instruction', 'Rich longitudinal ethnography; culturally specific to rural Samoa'],
        ['Acculturation', 'Miranda & Matheny (2000) / Lueck & Wilson (2010)', 'Bilingual/bicultural integration & family cohesion buffered acculturative stress; discrimination amplified it', 'Correlational self-report; host-society prejudice constrains free choice of strategy'],
      ],
    },
    commonMistakes: [
      { mistake: 'Committing the ecological fallacy by claiming "Every Japanese person is collectivist and every American is individualist."', correction: 'Hofstede\'s scores are national *means*; always note massive within-culture variation and generational shifts.' },
      { mistake: 'Confusing enculturation (acquiring your first/heritage culture) with acculturation (adapting to a second/host culture).', correction: 'Remember: **En**culturation = entering your native culture; **Ac**culturation = adapting across cultures.' },
    ],
    extraQuestions: [
      {
        question: 'In Berry\'s model of acculturation, which strategy combines maintaining one\'s heritage cultural identity WITH active participation in the host society?',
        options: ['Assimilation.', 'Integration (associated with the lowest acculturative stress).', 'Marginalization.'],
        correctIndex: 1,
        explanation: 'Integration balances heritage retention and host engagement, whereas Assimilation sheds heritage identity.',
      },
      {
        question: 'What is the "ecological fallacy" when applying Hofstede\'s cultural dimensions?',
        options: [
          'Assuming that a group-level national average score automatically describes every individual from that country.',
          'Studying environmental psychology outdoors.',
          'Measuring conformity using three lines.',
        ],
        correctIndex: 0,
        explanation: 'National cultural scores describe population-level tendencies, not deterministic individual personalities.',
      },
    ],
  },
  'psych-3-2': {
    learningObjectives: [
      'Evaluate ecological validity (mundane realism + natural setting) in classic cognitive and sociocultural experiments.',
      'Distinguish etic (universal/outsider) from emic (culture-specific/insider) research approaches.',
      'Identify ethnocentrism and WEIRD sampling bias when generalizing psychological findings globally.',
    ],
    keyDefinitions: [
      { term: 'Ecological Validity', definition: 'The extent to which study tasks, materials, and environments reflect real-world everyday behavior.' },
      { term: 'Etic vs. Emic Approach', definition: 'Etic applies universal constructs across cultures (risking imposed etic bias); emic studies psychological meaning from inside a specific culture.' },
      { term: 'WEIRD Sample Bias', definition: 'Over-reliance on Western, Educated, Industrialized, Rich, Democratic university undergraduates, limiting global generalizability.' },
    ],
    formulasOrFrameworks: [
      { label: 'Internal vs. Ecological Validity Trade-Off', expression: 'Tight Lab Control -> High Internal Validity (Causal Precision) <-> Often Lower Ecological Validity (Artificial Task)', note: 'Never just write "low ecological validity" as a throwaway critique; explain *how* the artificial task alters participant behavior.' },
    ],
    comparisonTable: {
      title: 'Addressing Cultural Bias in Research Design',
      headers: ['Bias Type', 'Concrete Example', 'Methodological Remedy'],
      rows: [
        ['Imposed etic', 'Using a Western IQ or depression inventory directly in a non-Western rural community', 'Develop emic/locally validated measures with cultural insiders'],
        ['WEIRD sampling', 'Generalizing Loftus or Asch US undergraduate results to all humanity', 'Cross-cultural replication across diverse age, SES, and cultural groups'],
        ['Translation distortion', 'Literal questionnaire translation altering emotional nuance', 'Back-translation by independent bilingual linguists'],
      ],
    },
    commonMistakes: [
      { mistake: 'Equating "lab experiment" automatically with "zero ecological validity" without analyzing the actual cognitive process.', correction: 'Distinguish mundane realism (does it look like daily life?) from psychological realism (does it engage genuine real-world cognitive processes?).' },
      { mistake: 'Confusing emic (insider/culture-specific) with etic (outsider/cross-cultural universal).', correction: 'Memory hook: **Emic** = **m**e (insider view); **Etic** = **e**xternal (cross-cultural comparison).' },
    ],
    extraQuestions: [
      {
        question: 'What is an "imposed etic" error in cross-cultural psychology?',
        options: [
          'Assuming a psychological test or construct developed in one culture (usually Western) applies identically to another culture without local validation.',
          'Conducting interviews exclusively in the participants\' native language.',
          'Using random allocation in a lab experiment.',
        ],
        correctIndex: 0,
        explanation: 'An imposed etic treats culturally specific norms as universal standards, distorting cross-cultural interpretation.',
      },
      {
        question: 'Why does Henrich et al.\'s "WEIRD" critique matter when evaluating classic psychology studies like Loftus & Palmer (1974) or Asch (1951)?',
        options: [
          'Over-sampling Western university students restricts population validity when extrapolating cognitive or social norms globally.',
          'WEIRD samples cannot complete lab questionnaires.',
          'It proves all laboratory experiments are unethical.',
        ],
        correctIndex: 0,
        explanation: 'Western educated undergraduates represent a narrow global slice; cross-cultural replications often reveal substantial variation.',
      },
    ],
  },
  'psych-4-0': {
    learningObjectives: [
      'Compare quantitative and qualitative sampling methods (random, stratified, convenience, purposive, snowball) and their trade-offs.',
      'Explain how triangulation (method, data, researcher, theoretical) strengthens credibility in qualitative research.',
      'Analyze researcher bias, reflexivity, and participant expectations (Hawthorne/social desirability) on HL Paper 3.',
    ],
    keyDefinitions: [
      { term: 'Purposive & Snowball Sampling', definition: 'Qualitative techniques selecting information-rich participants who share a target experience (purposive) or recruiting hard-to-reach populations via referrals (snowball).' },
      { term: 'Credibility & Triangulation', definition: 'Credibility is the qualitative parallel to internal validity; triangulation cross-checks findings across multiple methods, sources, or researchers.' },
      { term: 'Reflexivity', definition: 'The researcher\'s ongoing transparent reflection on how their personal background, assumptions, and interactions shape data collection and coding.' },
    ],
    formulasOrFrameworks: [
      { label: 'HL Paper 3 Question 1–3 Anchoring Rule', expression: 'Name Concept -> Quote/Cite Specific Stimulus Detail -> Evaluate Impact on Internal Validity / Credibility / Generalizability', note: 'Never give generic textbook definitions on Paper 3 without linking explicitly to the unseen study stimulus.' },
    ],
    comparisonTable: {
      title: 'Sampling Methods & Methodological Trade-Offs',
      headers: ['Method', 'Typical Design', 'Strength', 'Primary Limitation'],
      rows: [
        ['Random / Stratified', 'Quantitative experiments / surveys', 'Minimizes selection bias; strong population representativeness', 'Requires full sampling frame; costly/impractical'],
        ['Convenience / Opportunity', 'University lab studies', 'Fast, low-cost recruitment', 'WEIRD bias; weak external generalizability'],
        ['Purposive', 'Qualitative interviews / case studies', 'Targets deep lived expertise directly relevant to RQ', 'Not statistically representative of wider public'],
        ['Snowball', 'Sensitive / hidden populations', 'Accesses hard-to-reach groups via trusted peer referrals', 'Homogeneous social network bias; confidentiality risks'],
      ],
    },
    commonMistakes: [
      { mistake: 'Saying a qualitative study using purposive sampling is "bad because it is not a random sample."', correction: 'Qualitative research aims for rich depth and *transferability*, not statistical generalization; purposive sampling is deliberately appropriate.' },
      { mistake: 'Confusing participant reactivity (social desirability / demand characteristics) with researcher bias (leading questions / confirmation bias in coding).', correction: 'Separate bias originating from the *researcher* from behavioral shifts originating from the *participant*.' },
    ],
    extraQuestions: [
      {
        question: 'In an HL Paper 3 qualitative study of nurse burnout, researchers combine semi-structured interviews, shift-observation logs, and member-checking by two independent coders. Which credibility safeguards are demonstrated?',
        options: [
          'Method triangulation, researcher triangulation, and participant validation (member checking).',
          'Double-blind placebo randomization.',
          'Stratified national census sampling.',
        ],
        correctIndex: 0,
        explanation: 'Combining multiple data methods, multiple coders, and participant verification directly strengthens qualitative credibility.',
      },
      {
        question: 'Why is snowball sampling frequently chosen when studying undocumented migrants or illicit behavior?',
        options: [
          'Because no official sampling frame exists and peer referrals build initial trust in hard-to-reach populations.',
          'Because it guarantees 100% statistical representativeness.',
          'Because it eliminates the need for informed consent.',
        ],
        correctIndex: 0,
        explanation: 'Snowball sampling unlocks hidden populations, though researchers must guard anonymity and acknowledge network homogeneity.',
      },
    ],
  },
  'psych-4-1': {
    learningObjectives: [
      'Apply all six core IB Psychology ethical guidelines: informed consent, right to withdraw, anonymity/confidentiality, protection from harm, deception, and debriefing.',
      'Evaluate ethical tensions in real-world and covert studies (e.g., minors, clinical vulnerability, naturalistic observation).',
      'Propose concrete, stimulus-specific ethical safeguards for HL Paper 3 Question 2.',
    ],
    keyDefinitions: [
      { term: 'Informed Consent', definition: 'Voluntary participation after transparent disclosure of aims, procedures, risks, and withdrawal rights (requiring parental consent + child assent for minors).' },
      { term: 'Anonymity vs. Confidentiality', definition: 'Anonymity means even the researcher cannot link data to identity; confidentiality means the researcher knows identities (e.g., in interviews) but protects them via pseudonyms and locked storage.' },
      { term: 'Debriefing', definition: 'Post-study disclosure explaining true aims, resolving any justified deception, offering psychological support, and confirming post-hoc right to withdraw data.' },
    ],
    formulasOrFrameworks: [
      { label: 'Paper 3 Question 2 Ethical Evaluation Formula', expression: 'Identify Specific Ethical Risk in Stimulus -> Explain Potential Harm to These Participants -> Specify Practical Safeguard', note: 'Always explain *how* the guideline applies to the exact stimulus (not a generic list of all 6 rules).' },
    ],
    comparisonTable: {
      title: 'Core Ethical Guidelines & Practical Remedies',
      headers: ['Guideline', 'When Violated / At Risk', 'Concrete Safeguard'],
      rows: [
        ['Informed consent', 'Covert observation, minors, language barriers', 'Plain-language consent forms; parental consent + youth assent'],
        ['Confidentiality', 'Small-community interviews or snowball referrals', 'Pseudonyms, encrypted files, removing identifying job/town details'],
        ['Protection from harm', 'Trauma recall, stressful deception, stigma', 'Trigger warnings, opt-out pause rights, access to counseling referrals'],
        ['Justified deception', 'Demand characteristics would ruin valid behavior', 'Keep minimal, verify IRB approval, conduct thorough debriefing'],
      ],
    },
    commonMistakes: [
      { mistake: 'Claiming face-to-face interviews provide "anonymity."', correction: 'In face-to-face interviews the researcher sees the participant, so data is *confidential* (protected via pseudonyms), not strictly anonymous.' },
      { mistake: 'Stating "deception is always 100% forbidden in psychology."', correction: 'Mild deception is ethically permissible when scientifically justified, non-harmful, IRB-approved, and followed by thorough debriefing and data-withdrawal rights.' },
    ],
    extraQuestions: [
      {
        question: 'A researcher interviews 12 teenage refugees about school adaptation using audio recordings. Which ethical combination is essential?',
        options: [
          'Parental/guardian informed consent plus teen assent, strict confidentiality (pseudonyms/secure audio), sensitivity to distress, and ongoing right to withdraw.',
          'Publishing real full names to verify authenticity.',
          'Skipping consent because teenagers cannot answer questions.',
        ],
        correctIndex: 0,
        explanation: 'Minors and potentially trauma-exposed participants require dual consent/assent, rigorous confidentiality, and emotional protection.',
      },
      {
        question: 'What is the precise difference between anonymity and confidentiality in psychological research?',
        options: [
          'Anonymity means no one — not even the researcher — can link responses to a person; confidentiality means the researcher knows identities but shields them from disclosure.',
          'Confidentiality applies only to animal research.',
          'They are completely interchangeable terms.',
        ],
        correctIndex: 0,
        explanation: 'Distinguishing anonymity (e.g., unsigned online survey) from confidentiality (e.g., coded interview transcript) shows Band 7 precision.',
      },
    ],
  },
  'psych-4-2': {
    learningObjectives: [
      'Distinguish statistical generalization (quantitative) from transferability and theoretical generalization (qualitative).',
      'Assess sample size, sampling technique, and thick description when judging how far findings can be generalized.',
      'Deliver sharp, stimulus-anchored Paper 3 Question 3 evaluations of generalizability and bias.',
    ],
    keyDefinitions: [
      { term: 'Statistical Generalization', definition: 'Inferring from a large, representative probability sample to a wider target population using inferential statistics.' },
      { term: 'Transferability', definition: 'In qualitative research, providing rich "thick description" of context and participants so readers can judge whether insights transfer to similar settings.' },
      { term: 'Theoretical Generalization', definition: 'Using findings from a rich case study or small sample to refine, challenge, or generate broader psychological theory (e.g., Case HM -> MSM).' },
    ],
    formulasOrFrameworks: [
      { label: 'Paper 3 Generalizability Audit', expression: 'Quantitative Study -> Check Sample Size, Randomness, WEIRD/Cultural Scope | Qualitative Study -> Check Thick Description, Transferability & Theoretical Value', note: 'Never dismiss a qualitative case study merely for "small n" without evaluating its *theoretical* or *transferable* value.' },
    ],
    comparisonTable: {
      title: 'Three Types of Generalizability in IB Psychology',
      headers: ['Type', 'Primary Paradigm', 'Core Criterion', 'Classic Example'],
      rows: [
        ['Statistical (Sample-to-Population)', 'Quantitative experiments/surveys', 'Large, representative probability sample', 'National epidemiological survey on adolescent sleep'],
        ['Transferability (Case-to-Case)', 'Qualitative interviews/ethnography', 'Thick contextual description enabling reader judgment', 'Transferring teacher-burnout themes to similar urban schools'],
        ['Theoretical generalization', 'Case studies / qualitative & lab', 'Refining or falsifying a universal psychological model', 'Patient HM (Scoville & Milner) reshaping memory architecture'],
      ],
    },
    commonMistakes: [
      { mistake: 'Writing "n=8 so the qualitative study has zero generalizability and is useless."', correction: 'Explain that while *statistical* generalization is impossible, the study can achieve *transferability* (via thick description) and *theoretical generalization*.' },
      { mistake: 'Confusing internal validity (did IV cause DV cleanly?) with external validity / generalizability (do results hold across other people and settings?).', correction: 'Keep internal validity (confounds/controls) strictly separate from external validity (population & ecological generalizability).' },
    ],
    extraQuestions: [
      {
        question: 'How did the single-patient case study of HM (n = 1) profoundly advance cognitive psychology despite having zero statistical generalizability?',
        options: [
          'Through theoretical generalization: HM\'s intact procedural memory alongside severe anterograde declarative amnesia falsified single-store memory theories.',
          'Because HM was randomly selected from 10,000 volunteers.',
          'Because case studies do not require ethical approval.',
        ],
        correctIndex: 0,
        explanation: 'A single striking neurological dissociation can overturn or refine broad psychological theory (theoretical generalization).',
      },
      {
        question: 'What enables "transferability" in a qualitative study of 14 first-generation college students?',
        options: [
          'Providing thick, transparent description of the university setting, demographics, and social dynamics so readers can judge fit to other campuses.',
          'Running an ANOVA p-value test on 14 interviews.',
          'Hiding all contextual details about the campus.',
        ],
        correctIndex: 0,
        explanation: 'Thick description is the methodological foundation of qualitative transferability.',
      },
    ],
  },
};

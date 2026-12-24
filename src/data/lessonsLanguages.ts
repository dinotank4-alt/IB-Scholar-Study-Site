import type { SubtopicLesson } from './lessonTypes';
import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';
import { LESSONS_FRENCH_B, LESSONS_MANDARIN_B, LESSONS_SPANISH_B } from './lessonsLanguageB';

// IBDP Group 1 (English A: Language & Literature — 38 SL / 48 HL)
// & Group 2 (French B, Mandarin B, Spanish B — each 44 SL / 54 HL)
const LANGUAGES_SPECS: CompactSectionSpec[] = [
  // ═══════════════════════════════════════════════════════════════
  // ENGLISH A: LANGUAGE & LITERATURE (17 sections · 38 SL / 48 HL)
  // ═══════════════════════════════════════════════════════════════
  {
    topicId: 'eng-1',
    subIndex: 0,
    title: '1.1 Authorial choices, register, tone & voice',
    summary: 'How writers shape meaning through diction, syntax, register, tone, and narrative voice.',
    concepts: [
      {
        heading: '1.1.1 Diction, connotation & semantic fields',
        detail:
          'Diction refers to a writer’s deliberate word choice, where connotations carry emotional or ideological weight beyond dictionary denotation. Grouping related words into a semantic field (such as military or clinical imagery) builds sustained mood and frames how readers judge a subject.',
      },
      {
        heading: '1.1.2 Register, formality & audience alignment',
        detail:
          'Register spans frozen, formal, consultative, casual, and intimate levels of language determined by context and relationship with the audience. Sudden shifts in register can create irony, establish solidarity, or expose hypocrisy in speeches, columns, and literary dialogue.',
      },
      {
        heading: '1.1.3 Tone, persona & narrative voice',
        detail:
          'Tone conveys the speaker’s attitude toward the subject or reader, whereas mood describes the emotional atmosphere experienced by the audience. Distinguishing the author from a crafted persona or unreliable narrator prevents simplistic biographical readings in Paper 1 and Paper 2.',
      },
    ],
    workedExample: {
      scenario: 'An editorial describes a proposed urban highway as an "asphalt tourniquet choking historic neighborhoods."',
      analysis:
        'The medical semantic field ("tourniquet", "choking") casts infrastructure not as progress but as bodily harm. The urgent, indignant tone positions civic readers to oppose the project as an existential threat to community life.',
    },
    markschemeChecklist: [
      'Quote brief, high-value phrases (2–5 words) embedded smoothly inside analytical sentences.',
      'Name the exact linguistic feature (semantic field, register shift, ironic tone) and explain its effect on meaning.',
      'Avoid vague praise such as "makes the text flow" or "grabs the reader’s attention."',
    ],
    quickCheck: {
      question: 'What is the analytical difference between tone and mood in textual analysis?',
      options: [
        'Tone is the writer/speaker’s attitude toward the subject; mood is the emotional atmosphere evoked in the reader.',
        'Tone applies only to poetry; mood applies only to non-literary advertisements.',
        'Tone and mood are interchangeable synonyms for plot summary.',
      ],
      correctIndex: 0,
      explanation: 'Separating authorial attitude (tone) from reader experience (mood) sharpens Criterion B analysis.',
    },
  },
  {
    topicId: 'eng-1',
    subIndex: 1,
    title: '1.2 Non-literary text types & conventions',
    summary: 'Recognizing how genre conventions of speeches, editorials, blogs, comics, and campaigns govern meaning.',
    concepts: [
      {
        heading: '1.2.1 Journalistic genres: opinion columns, feature articles & news reports',
        detail:
          'Hard news reports use the inverted pyramid and objective attribution, while opinion columns and editorials employ persuasive rhetoric, first-person authority, and punchy headlines. Analyzing structural choices such as subheadings, pull quotes, and lead paragraphs demonstrates genre awareness.',
      },
      {
        heading: '1.2.2 Persuasive genres: speeches, open letters & advocacy campaigns',
        detail:
          'Public persuasive texts rely on ethos (credibility), pathos (emotional appeal), and logos (reasoned evidence) structured through anaphora, tricolon, and calls to action. Identifying the specific occasion and target audience reveals why particular rhetorical appeals are prioritized.',
      },
      {
        heading: '1.2.3 Digital & hybrid text types: blogs, infographics & satire',
        detail:
          'Digital texts blend hyperlinked brevity, direct second-person address, comment culture, and visual anchors to retain distracted online audiences. Satirical texts imitate serious genres (news parodies, mock brochures) to critique social or political absurdity through exaggeration and irony.',
      },
    ],
    workedExample: {
      scenario: 'Compare how a charity appeal letter and a satirical news article use statistics.',
      analysis:
        'The charity letter pairs a single human anecdote with one stark statistic to balance pathos and logos toward donation, whereas the satire invents absurdly precise numbers ("98.4% of commuters enjoy standing") to parody corporate spin.',
    },
    markschemeChecklist: [
      'Identify the exact text type, context of publication, and primary audience in your Paper 1 introduction.',
      'Evaluate how the text obeys or subverts genre conventions to achieve its communicative purpose.',
      'Track structural progression from opening hook to closing call to action.',
    ],
    quickCheck: {
      question: 'Why do Paper 1 examiners reward discussion of text-type conventions?',
      options: [
        'Because conventions show how structural and stylistic norms shape audience expectations and meaning.',
        'Because memorizing a list of text types replaces close reading of the extract.',
        'Because Paper 1 only tests literary novels.',
      ],
      correctIndex: 0,
      explanation: 'Criterion B rewards evaluating how genre-specific features construct purpose and persuade readers.',
    },
  },
  {
    topicId: 'eng-1',
    subIndex: 2,
    title: '1.3 Visual rhetoric, layout & multimodal persuasion',
    summary: 'Analyzing how images, typography, color, framing, and layout interact with written copy.',
    concepts: [
      {
        heading: '1.3.1 Composition, gaze, vectors & visual hierarchy',
        detail:
          'Reading paths, focal points, rule-of-thirds placement, and directional vectors guide the viewer’s eye in a deliberate sequence. Direct gaze ("demand" image) confronts the viewer personally, whereas averted gaze ("offer" image) invites detached observation.',
      },
      {
        heading: '1.3.2 Color symbolism, lighting & typographic contrast',
        detail:
          'High-contrast lighting, desaturated palettes, or saturated accent hues establish emotional framing before a single sentence is read. Font weight, serif vs. sans-serif styling, capitalization, and white space signal authority, urgency, or minimalism.',
      },
      {
        heading: '1.3.3 Image–text interplay: anchorage, relay & juxtaposition',
        detail:
          'Captions and headlines perform anchorage when they pin down one intended meaning of an ambiguous photograph, or relay when image and words contribute distinct narrative pieces (as in comics and graphic novels). Ironic juxtaposition between cheerful copy and bleak imagery generates sharp critique.',
      },
    ],
    workedExample: {
      scenario: 'An environmental poster places a tiny child’s silhouette beneath a towering wall of plastic bottles with bold white sans-serif text: "Their Inheritance."',
      analysis:
        'Low-angle framing and stark scale contrast dwarf the child, visually evoking helplessness. The ironic caption "Their Inheritance" subverts positive connotations of wealth, binding visual dread to moral responsibility.',
    },
    markschemeChecklist: [
      'Analyze visual and verbal features together rather than isolating visuals into a separate afterthought paragraph.',
      'Use precise visual vocabulary: salient focal point, foreground/background, gaze, typography, negative space, anchorage.',
      'Explain how visual choices reinforce or ironize the written claim.',
    ],
    quickCheck: {
      question: 'In multimodal analysis, what is "anchorage"?',
      options: [
        'When written text narrows and directs the viewer’s interpretation of an otherwise open image.',
        'Placing the company logo at the bottom of a webpage.',
        'Removing all written words from a comic panel.',
      ],
      correctIndex: 0,
      explanation: 'Roland Barthes’ concept of anchorage explains how headlines or captions lock in a preferred visual reading.',
    },
  },
  {
    topicId: 'eng-1',
    subIndex: 3,
    title: '1.4 Audience reception & interpretive ambiguity',
    summary: 'Understanding how different readers decode texts, negotiate gaps, and construct multiple meanings.',
    concepts: [
      {
        heading: '1.4.1 Implied reader, dominant, negotiated & oppositional readings',
        detail:
          'Texts encode an implied reader who shares assumed cultural norms and values, encouraging a dominant (preferred) reading. Real audiences may adopt a negotiated reading (accepting parts while questioning others) or an oppositional reading that resists the text’s ideology.',
      },
      {
        heading: '1.4.2 Silences, omissions & deliberate ambiguity',
        detail:
          'What a text leaves unsaid—excluded voices, unanswered questions, or ambiguous endings—often carries as much ideological meaning as explicit statements. Strong IB analysis probes these gaps to reveal hidden assumptions or thematic complexity.',
      },
    ],
    workedExample: {
      scenario: 'A luxury travel brochure celebrates "untouched paradise resorts" without depicting local workers.',
      analysis:
        'A dominant consumer reading experiences escapist leisure, whereas an oppositional reading exposes colonial erasure: omitting local labor constructs the destination as an empty playground for wealthy visitors.',
    },
    markschemeChecklist: [
      'Identify both the target audience and alternative reader perspectives where relevant.',
      'Analyze omissions and silences using concrete textual evidence rather than speculation.',
      'Connect ambiguity to broader conceptual questions of perspective and representation.',
    ],
    quickCheck: {
      question: 'What defines an "oppositional reading" of a persuasive text?',
      options: [
        'A reader recognizes the text’s intended message but rejects its underlying assumptions or ideology.',
        'A reader misunderstands the grammar of the text.',
        'A reader agrees enthusiastically with the writer’s thesis.',
      ],
      correctIndex: 0,
      explanation: 'Stuart Hall’s reception model distinguishes dominant, negotiated, and oppositional audience decoding.',
    },
  },
  {
    topicId: 'eng-2',
    subIndex: 0,
    title: '2.1 Historical, cultural & political contexts',
    summary: 'Connecting textual production and reception to historical events, institutions, and cultural norms.',
    concepts: [
      {
        heading: '2.1.1 Context of production vs. context of reception',
        detail:
          'Context of production encompasses the historical moment, political climate, literary movement, and social constraints shaping a writer’s work. Context of reception examines how audiences in different places or eras reinterpret that same text through new cultural lenses.',
      },
      {
        heading: '2.1.2 Ideology, institutions & censorship',
        detail:
          'Texts operate within institutional ecosystems—publishing houses, state censors, patronage, or corporate media—that shape what can be said openly and what must be encoded through allegory or symbolism. Recognizing these constraints illuminates subtle formal strategies.',
      },
      {
        heading: '2.1.3 Integrating context organically into literary argument',
        detail:
          'High-scoring essays never dump disconnected historical background paragraphs; instead, they link specific contextual pressures directly to an authorial choice (such as fragmented structure reflecting post-war disillusionment).',
      },
    ],
    workedExample: {
      scenario: 'Connect Arthur Miller’s 1953 staging of The Crucible to McCarthyism without writing a pure history essay.',
      analysis:
        'Miller uses 1692 Salem courtroom dialogue—where spectral evidence cannot be disproven—as a structural allegory for HUAC hearings, showing how fear weaponizes institutional language to destroy dissent.',
    },
    markschemeChecklist: [
      'Tie every contextual point directly to a specific stylistic or structural choice in the work.',
      'Avoid biographical fallacy (assuming a character’s views automatically equal the author’s personal beliefs).',
      'Distinguish clearly between the era depicted in the text and the era in which it was written.',
    ],
    quickCheck: {
      question: 'How should historical context appear in a Band 7 Paper 2 essay?',
      options: [
        'Woven directly into textual analysis to explain why specific authorial choices carry cultural force.',
        'Isolated in a long opening biography paragraph before mentioning the prompt.',
        'Omitted completely because context is irrelevant to literature.',
      ],
      correctIndex: 0,
      explanation: 'Integrated contextual insight elevates interpretation without turning the essay into a history summary.',
    },
  },
  {
    topicId: 'eng-2',
    subIndex: 1,
    title: '2.2 Shifting interpretations across eras',
    summary: 'Tracing how critical lenses and changing social norms transform how classic and media texts are read.',
    concepts: [
      {
        heading: '2.2.1 Evolving critical lenses: feminist, postcolonial & ecocritical readings',
        detail:
          'Applying critical perspectives reveals dimensions earlier audiences may have overlooked—such as silenced female agency, imperial power hierarchies, or anthropocentric views of nature. Using a lens thoughtfully deepens conceptual inquiry without forcing rigid jargon.',
      },
      {
        heading: '2.2.2 Re-evaluating canonical texts in contemporary debates',
        detail:
          'Works celebrated in one century can provoke controversy in another when racial, gender, or class assumptions shift. Examining how modern directors, editors, or readers reframe older texts demonstrates how meaning stays dynamic across time.',
      },
    ],
    workedExample: {
      scenario: 'How can a modern staging of Shakespeare’s The Tempest shift audience sympathy toward Caliban?',
      analysis:
        'A postcolonial production foregrounds Caliban’s lyrical verse ("The isle is full of noises") alongside Prospero’s coercive control, reframing the play from magical romance into an interrogation of colonial dispossession.',
    },
    markschemeChecklist: [
      'Demonstrate awareness that meaning is negotiated between text and historical moment.',
      'Ground alternative interpretations in concrete textual evidence rather than external opinion.',
      'Compare how original and modern audiences might react differently to key moments.',
    ],
    quickCheck: {
      question: 'Why does the IB Area of Exploration "Time and Space" study shifting interpretations?',
      options: [
        'To show that literary and non-literary meaning evolves as cultural values and reader perspectives change.',
        'To prove that only the first published review of a book is correct.',
        'To test memorization of publication dates.',
      ],
      correctIndex: 0,
      explanation: 'Texts acquire new resonance as audiences bring changing historical and cultural frameworks to them.',
    },
  },
  {
    topicId: 'eng-2',
    subIndex: 2,
    title: '2.3 Representation of identity, power & marginalization',
    summary: 'Analyzing how texts construct, reinforce, or challenge social identities and power structures.',
    concepts: [
      {
        heading: '2.3.1 Stereotyping, othering & hegemonic narratives',
        detail:
          'Representation is never a neutral mirror; framing choices select which attributes stand for an entire group. Repeating reductive tropes ("othering") normalizes dominance, whereas nuanced characterization disrupts stereotypes.',
      },
      {
        heading: '2.3.2 Voice, agency & narrative perspective',
        detail:
          'Who gets to speak—and who is spoken about—signals power inside a text. Focalization, dialogue allocation, and camera angles determine whether marginalized figures possess active subjectivity or remain passive objects.',
      },
      {
        heading: '2.3.3 Counter-narratives & reclaiming representation',
        detail:
          'Writers and visual creators construct counter-narratives by centering previously sidelined perspectives, subverting mainstream genres, or blending vernacular languages to assert cultural dignity.',
      },
    ],
    workedExample: {
      scenario: 'Analyze how switching from third-person colonial narration to first-person local testimony reshapes representation.',
      analysis:
        'Granting first-person focalization restores interiority and moral agency, forcing readers to experience institutional injustice from inside rather than as distant observers.',
    },
    markschemeChecklist: [
      'Use the concept of Representation precisely: ask HOW identity is constructed through form, not merely WHAT happens.',
      'Examine focalization, naming, speech patterns, and visual framing.',
      'Connect textual representation to broader social power dynamics cleanly.',
    ],
    quickCheck: {
      question: 'In textual analysis, what does "focalization" refer to?',
      options: [
        'The perspective or consciousness through which events and characters are filtered for the reader.',
        'The font size used on a book cover.',
        'The total number of chapters in a novel.',
      ],
      correctIndex: 0,
      explanation: 'Focalization controls whose perceptions and biases shape the audience’s sympathy.',
    },
  },
  {
    topicId: 'eng-2',
    subIndex: 3,
    title: '2.4 Translation, cultural transfer & dialect',
    summary: 'Exploring how linguistic variation, code-switching, and works in translation carry cultural identity.',
    concepts: [
      {
        heading: '2.4.1 Dialect, sociolect, idiolect & code-switching',
        detail:
          'Dialect marks regional identity, sociolect signals class or group membership, and idiolect captures an individual’s unique speech fingerprint. Code-switching between registers or languages reflects bicultural negotiation, solidarity, or survival under social pressure.',
      },
      {
        heading: '2.4.2 Works in translation: loss, adaptation & cultural idioms',
        detail:
          'Translators balance literal fidelity ("foreignization") against smooth readability ("domestication") when rendering idioms, wordplay, and honorifics across languages. Noticing translated idioms or footnotes reveals cultural values embedded in the source text.',
      },
    ],
    workedExample: {
      scenario: 'Explain why a bilingual narrator shifts into their heritage language during moments of grief.',
      analysis:
        'Code-switching signals that emotional intimacy and ancestral memory resist translation into the dominant public language, underscoring the tension between assimilation and heritage identity.',
    },
    markschemeChecklist: [
      'Distinguish dialect (regional), sociolect (social group), and idiolect (individual).',
      'Acknowledge translation choices sensitively when analyzing translated IB works.',
      'Link language variation directly to identity, belonging, or power.',
    ],
    quickCheck: {
      question: 'What is "code-switching" in language and literature?',
      options: [
        'Alternating between two or more languages, dialects, or registers depending on social context and audience.',
        'Replacing all nouns with metaphors in a poem.',
        'Translating a book word-for-word using an algorithm.',
      ],
      correctIndex: 0,
      explanation: 'Code-switching is a purposeful linguistic choice reflecting social identity and power dynamics.',
    },
  },
  {
    topicId: 'eng-3',
    subIndex: 0,
    title: '3.1 Comparative thesis formulation across works',
    summary: 'Building nuanced, concept-driven comparative arguments for Paper 2 essays.',
    concepts: [
      {
        heading: '3.1.1 Deconstructing Paper 2 prompts & command words',
        detail:
          'Unpacking every key term and qualifying phrase in a Paper 2 prompt ensures full relevance to Criterion A. Rephrasing the prompt into a sharp guiding question reveals where two works converge in theme yet diverge in method.',
      },
      {
        heading: '3.1.2 Crafting a nuanced comparative thesis',
        detail:
          'A Band 7 comparative thesis avoids shallow "both are similar and different" formulas; instead, it argues HOW two authors deploy distinct formal strategies to arrive at related or contrasting insights about the prompt.',
      },
      {
        heading: '3.1.3 Integrated point-by-point paragraph architecture',
        detail:
          'Organizing body paragraphs around shared conceptual claims—rather than writing half an essay on Work A followed by Work B—sustains continuous comparison using explicit linking language ("similarly", "conversely", "whereas").',
      },
    ],
    workedExample: {
      scenario: 'Prompt: "How do two works explore the tension between individual freedom and social duty?"',
      analysis:
        'Thesis: "While both Ibsen and Sophocles expose the cost of defying civic authority, Ibsen employs claustrophobic realist staging to reveal domestic coercion, whereas Sophocles uses tragic chorus and divine law to elevate Antigone’s defiance into public moral reckoning."',
    },
    markschemeChecklist: [
      'Address every term of the prompt explicitly in the introduction and topic sentences.',
      'Maintain a balanced 50/50 comparison between both literary works throughout.',
      'Compare authorial methods (structure, staging, imagery, narration), not just plot parallels.',
    ],
    quickCheck: {
      question: 'Which Paper 2 essay structure best sustains high Criterion C (Organization) and Criterion B marks?',
      options: [
        'Integrated thematic/methodological paragraphs comparing both works side by side within each claim.',
        'Summarizing Work A for three pages and mentioning Work B only in the conclusion.',
        'Listing literary devices alphabetically without a central thesis.',
      ],
      correctIndex: 0,
      explanation: 'Point-by-point integration keeps comparative evaluation active in every body paragraph.',
    },
  },
  {
    topicId: 'eng-3',
    subIndex: 1,
    title: '3.2 Genre conventions: drama, prose & poetry',
    summary: 'Analyzing medium-specific formal features across plays, novels, short stories, and verse.',
    concepts: [
      {
        heading: '3.2.1 Drama: stagecraft, dialogue, subtext & dramatic irony',
        detail:
          'Plays are written for performance, so lighting, props, blocking, pauses, and entrances/exits carry crucial meaning alongside spoken lines. Dramatic irony arises when the audience knows a truth hidden from characters onstage, heightening tension.',
      },
      {
        heading: '3.2.2 Prose fiction: narrative structure, pacing & characterization',
        detail:
          'Novelists shape reader sympathy through point of view (first-person, free indirect discourse, omniscient), temporal manipulation (flashbacks, in medias res), motifs, and dialogue-versus-interiority contrast.',
      },
      {
        heading: '3.2.3 Poetry: meter, enjambment, volta & sonic patterning',
        detail:
          'Poetic meaning emerges from the interplay of line breaks (caesura, enjambment), stanza architecture, rhythmic meter, imagery, and structural turns (voltas) that pivot emotional or philosophical stance.',
      },
    ],
    workedExample: {
      scenario: 'Compare how a playwright and a novelist convey a character’s unspoken guilt.',
      analysis:
        'The playwright externalizes guilt through stage directions (repeated hand-washing, clipped ellipses in dialogue), while the novelist accesses guilt directly via free indirect discourse and recurring claustrophobic metaphors.',
    },
    markschemeChecklist: [
      'Always use genre-appropriate terminology (e.g., "audience/playwright/stagecraft" for drama, "speaker/stanza/caesura" for poetry).',
      'Never call a poem’s speaker "the author" unless explicitly autobiographical.',
      'Explain how form enacts meaning (e.g., fractured enjambment mirroring emotional breakdown).',
    ],
    quickCheck: {
      question: 'What is "free indirect discourse" in prose fiction?',
      options: [
        'Third-person narration that seamlessly adopts a character’s internal thoughts, biases, and voice without quotation marks.',
        'A play performed without stage directions.',
        'A poem with no rhyme scheme.',
      ],
      correctIndex: 0,
      explanation: 'Free indirect discourse blends narrative distance with intimate psychological access.',
    },
  },
  {
    topicId: 'eng-3',
    subIndex: 2,
    title: '3.3 Intertextuality: allusions, parody & adaptation',
    summary: 'Examining how texts converse with, echo, parody, or transform earlier cultural works.',
    concepts: [
      {
        heading: '3.3.1 Direct allusion, archetype & mythic echo',
        detail:
          'Allusions summon biblical, mythological, historical, or literary precursors to compress rich associations into a single phrase or image. Archetypal journeys or tragic flaws invite readers to measure a character against cultural prototypes.',
      },
      {
        heading: '3.3.2 Parody, pastiche & subversive rewriting',
        detail:
          'Pastiche imitates an earlier style respectfully or playfully, whereas parody exaggerates conventions to critique or ridicule the original. Postcolonial and feminist rewritings re-center minor characters to expose blind spots in canonical stories.',
      },
      {
        heading: '3.3.3 Cross-media adaptation & transformation',
        detail:
          'Adapting a novel into film, graphic novel, or stage drama requires transforming verbal interiority into visual framing, soundtrack, or spatial pacing—illustrating the IB key concept of Transformation.',
      },
    ],
    workedExample: {
      scenario: 'Jean Rhys’s Wide Sargasso Sea reimagines Bertha Mason from Jane Eyre as Antoinette Cosway.',
      analysis:
        'By giving Brontë’s silenced "madwoman in the attic" a Caribbean voice and fractured dual narration, Rhys exposes the colonial and patriarchal violence hidden beneath the Victorian canonical text.',
    },
    markschemeChecklist: [
      'Identify the source text being echoed and explain how the new work transforms its meaning.',
      'Distinguish respectful pastiche from critical parody.',
      'Connect intertextual echoes directly to the prompt’s conceptual focus.',
    ],
    quickCheck: {
      question: 'How does parody differ from pastiche?',
      options: [
        'Parody imitates a style with ironic exaggeration to critique it; pastiche imitates a style neutrally or appreciatively.',
        'Parody is always prose; pastiche is always poetry.',
        'Pastiche means copying a text verbatim without changes.',
      ],
      correctIndex: 0,
      explanation: 'Recognizing critical intent distinguishes parody from neutral stylistic imitation.',
    },
  },
  {
    topicId: 'eng-4',
    subIndex: 0,
    title: '4.1 Selecting & narrowing a transnational Global Issue',
    summary: 'Formulating a sharp, IB-compliant Global Issue linking one literary and one non-literary work.',
    concepts: [
      {
        heading: '4.1.1 The three IB Global Issue criteria',
        detail:
          'Every valid Individual Oral Global Issue must satisfy three tests simultaneously: it has significance on a wide scale, is transnational (felt across borders), and has observable impact in everyday local contexts.',
      },
      {
        heading: '4.1.2 Narrowing broad themes into precise analytical claims',
        detail:
          'Broad labels like "gender inequality" or "climate change" produce unfocused orals; narrowing to "how commercial media commodifies environmental guilt to obscure corporate responsibility" gives sharp analytical direction.',
      },
      {
        heading: '4.1.3 Choosing complementary 40-line extracts',
        detail:
          'Effective extracts are rich in craft (imagery, layout, dialogue, irony) rather than mere plot exposition, and they reveal contrasting or nuanced angles on the exact same Global Issue.',
      },
    ],
    workedExample: {
      scenario: 'Upgrade the weak Global Issue "Racism in society" into an IB-ready formulation.',
      analysis:
        'Refined Global Issue: "How institutionalized linguistic prejudice erodes personal identity and restricts socioeconomic mobility in multicultural societies." It is significant, transnational, local, and tightly focused.',
    },
    markschemeChecklist: [
      'State your exact Global Issue clearly in the opening 30 seconds of the Individual Oral.',
      'Verify your literary work and non-literary body of work are NOT reused for your HL Essay or Paper 2.',
      'Select extracts under 40 lines (or equivalent visual frames) dense with analyzable authorial choices.',
    ],
    quickCheck: {
      question: 'Which three criteria must every IB Individual Oral Global Issue satisfy?',
      options: [
        'Significant on a wide scale, transnational, and impactful in everyday local contexts.',
        'Focused on one country, purely historical, and unrelated to authorial craft.',
        'Mentioned in the title of both texts, under three words, and humorous.',
      ],
      correctIndex: 0,
      explanation: 'The IB rubric explicitly mandates significance, transnational reach, and everyday local impact.',
    },
  },
  {
    topicId: 'eng-4',
    subIndex: 1,
    title: '4.2 Balancing extract micro-analysis & wider work',
    summary: 'Allocating the 10-minute Individual Oral across extracts, whole works, and authorial choices.',
    concepts: [
      {
        heading: '4.2.1 The 50/50 text balance & extract-to-whole zoom',
        detail:
          'Devote roughly equal time (~4 minutes each) to the literary work and non-literary body of work, splitting each segment evenly between close micro-analysis of the extract and zooming out to the wider work or body of work.',
      },
      {
        heading: '4.2.2 Anchoring every claim in authorial choices',
        detail:
          'Criterion B evaluates how effectively you analyze formal techniques—such as panel framing, metaphor, syntax, or camera angle—constructing the Global Issue rather than summarizing narrative events.',
      },
      {
        heading: '4.2.3 Synthesizing connections without turning the IO into a rigid compare-contrast essay',
        detail:
          'While you do not need constant side-by-side comparison, weaving purposeful conceptual links between the literary and non-literary treatments of the Global Issue elevates Criterion C coherence.',
      },
    ],
    workedExample: {
      scenario: 'Plan a 10-minute IO timing breakdown for a novel extract and a photojournalism series.',
      analysis:
        '0:00–1:00 Intro & Global Issue → 1:00–3:00 Novel extract micro-analysis → 3:00–5:00 Wider novel zoom-out → 5:00–7:00 Photojournalism extract analysis → 7:00–9:00 Wider body of work → 9:00–10:00 Synthesis conclusion.',
    },
    markschemeChecklist: [
      'Cite line numbers or specific visual panels when discussing your extracts.',
      'Zoom out explicitly to at least two other moments/artifacts from the wider work and body of work.',
      'Keep your 10 bullet-point outline strictly concise (max ~300 words total, no full scripts).',
    ],
    quickCheck: {
      question: 'What happens if a candidate analyzes only the two 40-line extracts and ignores the wider works in the IO?',
      options: [
        'Criterion A and B marks are capped because the rubric requires evaluating how the Global Issue appears across the whole work and body of work.',
        'Nothing—zooming out is optional at SL.',
        'The examiner automatically awards full marks for close reading.',
      ],
      correctIndex: 0,
      explanation: 'Balanced extract + whole-work / body-of-work coverage is explicitly required by the IO rubric.',
    },
  },
  {
    topicId: 'eng-4',
    subIndex: 2,
    title: '4.3 Oral delivery, transitions & examiner Q&A',
    summary: 'Mastering academic register, pacing, signposting, and responsive 5-minute discussion.',
    concepts: [
      {
        heading: '4.3.1 Signposting, pacing & academic register',
        detail:
          'Clear vocal signposting ("Turning now from the extract to the wider body of work...") helps examiners follow your argument effortlessly. Speak at a measured pace using precise literary and visual terminology rather than memorized robotic recitation.',
      },
      {
        heading: '4.3.2 Handling the 5-minute follow-up Q&A productively',
        detail:
          'The 5-minute discussion is an opportunity to earn higher marks by deepening overlooked techniques, clarifying ambiguities, or extending connections to the Global Issue—treat examiner prompts as helpful invitations rather than traps.',
      },
    ],
    workedExample: {
      scenario: 'Examiner asks: "You focused on color in the cartoon—how does the text’s typography reinforce your Global Issue?"',
      analysis:
        'Respond directly: acknowledge the feature, point to a specific line/caption ("the jagged, hand-scrawled font in Panel 3"), and link it back to the Global Issue ("mirroring emotional distress beneath polite bureaucratic speech").',
    },
    markschemeChecklist: [
      'Practice speaking strictly from your 10 bullet points with a 10-minute timer.',
      'Keep answers in Q&A analytical and evidence-backed rather than brief "yes/no" replies.',
      'Use clear transitions linking every technique back to the Global Issue.',
    ],
    quickCheck: {
      question: 'What is the primary purpose of the 5-minute teacher/examiner questioning after the 10-minute IO presentation?',
      options: [
        'To give the student a chance to deepen analysis, clarify points, and strengthen rubric performance.',
        'To test obscure trivia about the author’s childhood.',
        'To deduct marks if the student pauses to think for two seconds.',
      ],
      correctIndex: 0,
      explanation: 'Follow-up questions allow candidates to elaborate on craft and wider-work connections.',
    },
  },
  {
    topicId: 'eng-5',
    subIndex: 0,
    title: '5.1 Conceptual line of inquiry & the 7 key concepts (HL)',
    summary: 'Designing an original, text-focused HL Essay research question anchored in IB concepts.',
    concepts: [
      {
        heading: '5.1.1 Anchoring inquiry in the 7 IB key concepts (HL)',
        detail:
          'The seven IB concepts—Identity, Culture, Creativity, Communication, Perspective, Transformation, and Representation—provide conceptual scaffolding for the HL Essay. Selecting one primary concept sharpens your thesis beyond mere thematic summary.',
        hlOnly: true,
      },
      {
        heading: '5.1.2 Formulating a focused, arguable Line of Inquiry (HL)',
        detail:
          'A strong Line of Inquiry asks a focused "how" or "to what extent" question about one literary work or non-literary body of work (for example, how a photographer’s framing choices transform grief into political protest across five works).',
        hlOnly: true,
      },
      {
        heading: '5.1.3 Selecting a text with sufficient analytical depth (HL)',
        detail:
          'If choosing a non-literary body of work, you must analyze multiple artifacts by the same creator (such as 3–5 articles, ads, or cartoons) rather than a single standalone text, and never overlap with your IO or Paper 2 works.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Refine "How is identity shown in Marjane Satrapi’s Persepolis?" into a strong HL Essay Line of Inquiry.',
      analysis:
        'Refined: "How does Marjane Satrapi deploy stark black-and-white visual contrast and child-versus-adult narrative duality in Persepolis to portray the fragmentation of diasporic identity?"',
    },
    markschemeChecklist: [
      'Ensure the HL Essay stays strictly between 1,200 and 1,500 words (excluding bibliography/citations).',
      'Verify zero overlap with your Individual Oral and planned Paper 2 texts.',
      'Center the inquiry on craft and conceptual insight rather than biographical narrative.',
    ],
    quickCheck: {
      question: 'When writing an HL Essay on a non-literary subject, what must the student analyze?',
      options: [
        'A cohesive body of work (multiple texts/artifacts by the same creator or organization).',
        'A single 100-word advertisement.',
        'The same literary novel used in the Individual Oral.',
      ],
      correctIndex: 0,
      explanation: 'IB mandates a full body of work for non-literary HL Essays to sustain 1,200–1,500 words of deep analysis.',
    },
  },
  {
    topicId: 'eng-5',
    subIndex: 1,
    title: '5.2 Structuring a 1,200–1,500 word academic argument (HL)',
    summary: 'Developing cohesive paragraph progression, thesis evolution, and formal academic style.',
    concepts: [
      {
        heading: '5.2.1 Thesis architecture & conceptual signposting (HL)',
        detail:
          'Open with a concise framing paragraph defining the conceptual stake and stating an assertive, non-obvious thesis. Each body paragraph should advance a distinct sub-claim that builds cumulatively rather than repeating the same point across three examples.',
        hlOnly: true,
      },
      {
        heading: '5.2.2 Deep micro-analysis within a sustained macro-argument (HL)',
        detail:
          'Balance close reading of specific quotes or visual frames with overarching structural evaluation—showing how patterns evolve from the beginning to the end of the work.',
        hlOnly: true,
      },
      {
        heading: '5.2.3 Counter-interpretation & analytical nuance (HL)',
        detail:
          'Acknowledging moments of textual ambiguity or tension ("Although X initially suggests..., closer examination of Y reveals...") elevates Criterion A and B into the top band by proving independent critical thought.',
        hlOnly: true,
      },
      {
        heading: '5.2.4 Word-count discipline & formal cohesion (HL)',
        detail:
          'Every sentence in a 1,200–1,500 word essay must perform analytical work; cut plot summaries, repetitive transitions, and bloated introductions while maintaining formal academic register and consistent citation formatting.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'A draft HL Essay reaches 1,680 words because paragraph 1 summarizes the entire play.',
      analysis:
        'Cut the 250-word plot synopsis to two contextual sentences and reinvest space into analyzing two pivotal stage directions that directly prove the thesis.',
    },
    markschemeChecklist: [
      'Check word count strictly: examiners stop reading or penalize essays exceeding 1,500 words.',
      'Ensure each topic sentence expresses an analytical claim, not a plot event.',
      'Conclude by synthesizing broader conceptual significance without introducing new textual evidence.',
    ],
    quickCheck: {
      question: 'What is the strict official word-count range for the IB English A HL Essay?',
      options: [
        '1,200–1,500 words',
        '500–800 words',
        '3,500–4,000 words',
      ],
      correctIndex: 0,
      explanation: 'The IB HL Essay must fall cleanly between 1,200 and 1,500 words.',
    },
  },
  {
    topicId: 'eng-5',
    subIndex: 2,
    title: '5.3 Integrating scholarly criticism & textual precision (HL)',
    summary: 'Using secondary sources judiciously, documenting citations cleanly, and polishing prose.',
    concepts: [
      {
        heading: '5.3.1 Primary-text dominance over secondary criticism (HL)',
        detail:
          'Secondary criticism is optional in the HL Essay and must never overshadow your own close reading. When cited, use a scholar’s claim briefly as a springboard to extend, nuance, or challenge with primary textual evidence.',
        hlOnly: true,
      },
      {
        heading: '5.3.2 Accurate academic citation & academic honesty (HL)',
        detail:
          'Use a consistent referencing convention (MLA, APA, or Chicago) for every direct quotation, visual plate, and paraphrased idea, accompanied by a clean Works Cited / Bibliography page.',
        hlOnly: true,
      },
      {
        heading: '5.3.3 Precision editing for Criterion D (Language) (HL)',
        detail:
          'Replace generic verbs ("shows", "uses") with exact analytical verbs ("subverts", "foregrounds", "juxtaposes", "ironizes"), vary sentence cadence, and proofread syntax meticulously before final submission.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Upgrade: "The writer uses dark imagery to show the character is sad."',
      analysis:
        'Band 7 revision: "By saturating the domestic interior in chiaroscuro shadow, the narrator externalizes the protagonist’s psychological paralysis and estrangement from family warmth."',
    },
    markschemeChecklist: [
      'Keep primary textual analysis at 85%+ of the essay even if citing a critic.',
      'Include exact page, line, or timestamp references for all primary quotations.',
      'Audit verbs and adjectives for precision, clarity, and natural academic register.',
    ],
    quickCheck: {
      question: 'How should secondary literary criticism be used in the HL Essay?',
      options: [
        'Sparingly and purposefully—only to frame or challenge your own primary close reading, never to replace it.',
        'In every sentence so that the essay reads like a literature review.',
        'Without citations so the prose looks cleaner.',
      ],
      correctIndex: 0,
      explanation: 'Examiners evaluate your own independent interpretation of the primary text.',
    },
  },
];

export const LESSONS_LANGUAGES: Record<string, SubtopicLesson> = {
  ...buildSubtopicLessonMap(LANGUAGES_SPECS),
  ...LESSONS_FRENCH_B,
  ...LESSONS_MANDARIN_B,
  ...LESSONS_SPANISH_B,
};

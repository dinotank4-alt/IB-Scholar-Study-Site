import type { SubtopicLesson } from './lessonTypes';
import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

// IBDP Group 6: Visual Arts (9 sections · 30 SL / 36 HL)
const VISUAL_ARTS_SPECS: CompactSectionSpec[] = [
  {
    topicId: 'va-1',
    subIndex: 0,
    title: '1.1 Visual formal analysis: composition, line, value & color',
    summary: 'Decoding elements of art and principles of design with precise visual annotation.',
    concepts: [
      {
        heading: '1.1.1 Elements of art: line, shape, form, texture & space',
        detail:
          'Formal analysis begins with direct visual observation: directional lines guide gaze and rhythm, organic versus geometric shapes establish tension or order, and tactile or implied textures convey materiality and emotional weight.',
      },
      {
        heading: '1.1.2 Color theory, value contrast & atmospheric light',
        detail:
          'Hue, saturation, and value (lightness/darkness) construct mood and focal hierarchy. Complementary color palettes amplify energy, chiaroscuro lighting sculpts dramatic three-dimensionality, and desaturated tones evoke restraint or solemnity.',
      },
      {
        heading: '1.1.3 Principles of design: balance, focal point, scale & rhythm',
        detail:
          'Artists organize compositions via symmetrical stability, asymmetrical dynamism, rule-of-thirds focal anchors, foreground-to-background scale shifts, and repeated motifs that pull the viewer across the picture plane.',
      },
      {
        heading: '1.1.4 Visual diagramming & annotated slide overlays',
        detail:
          'High-scoring Comparative Study screens pair concise analytical text with crisp visual diagrams—tracing compositional triangles, sightlines, value maps, or cropped detail zooms directly onto cited reproductions.',
      },
    ],
    workedExample: {
      scenario: 'Analyze how Caravaggio directs viewer focus in a dramatic Baroque painting.',
      analysis:
        'A sharp diagonal beam of tenebrist light slices from upper-right to illuminate key gestures against pitch-black shadow, while converging sightlines of surrounding figures lock attention onto the central moment of revelation.',
    },
    markschemeChecklist: [
      'Always link every formal observation (e.g., diagonal line, warm palette) directly to visual effect and meaning.',
      'Use clean annotated overlays and detail crops rather than walls of dense unformatted text.',
      'Cite every artwork fully: Artist, Title, Year, Medium, Dimensions, and Location/Source.',
    ],
    quickCheck: {
      question: 'What turns basic visual description into Band 7 formal analysis in the Comparative Study?',
      options: [
        'Explaining HOW specific elements and principles of design work together to construct mood, focus, and conceptual meaning.',
        'Listing every color visible in the painting without interpretation.',
        'Copying the artist’s biography from an encyclopedia.',
      ],
      correctIndex: 0,
      explanation: 'Criterion A rewards analytical synthesis of formal qualities and their visual/expressive function.',
    },
  },
  {
    topicId: 'va-1',
    subIndex: 1,
    title: '1.2 Function, purpose & socio-political context',
    summary: 'Interpreting why artworks were created and how historical, cultural, and patronage contexts shape meaning.',
    concepts: [
      {
        heading: '1.2.1 Function & purpose: ritual, propaganda, protest & commerce',
        detail:
          'Artworks serve diverse real-world functions—sacred devotion, imperial legitimacy, social critique, domestic decoration, or conceptual inquiry. Identifying original display context (altarpiece, public square, gallery, digital screen) unlocks deeper interpretation.',
      },
      {
        heading: '1.2.2 Cultural significance & socio-political climate',
        detail:
          'Examining patronage, gender norms, colonial histories, technological breakthroughs, or religious symbolism explains WHY an artist chose particular materials, iconography, and compositional strategies in their era.',
      },
      {
        heading: '1.2.3 Iconography, symbolism & audience reception',
        detail:
          'Decoding culturally specific symbols (such as vanitas skulls, Edo woodblock motifs, or indigenous textiles) alongside comparing contemporary versus modern viewer reception shows nuanced intercultural literacy.',
      },
    ],
    workedExample: {
      scenario: 'Compare the original cultural function of a Benin bronze plaque and a contemporary protest mural.',
      analysis:
        'The cast brass Benin plaque served royal court memory and spiritual authority inside the Oba’s palace, whereas the street mural leverages accessible public urban walls and bold graphic slogans to mobilize immediate civic resistance.',
    },
    markschemeChecklist: [
      'Distinguish original historical reception from how a contemporary global audience reads the work.',
      'Verify research from credible museum, gallery, and scholarly sources documented in a bibliography.',
      'Avoid vague cultural generalizations—anchor claims in concrete visual symbols and documented history.',
    ],
    quickCheck: {
      question: 'Why must a Comparative Study examine the original display context of each artwork?',
      options: [
        'Because knowing whether a piece was made for sacred ritual, public protest, or private patronage directly shapes its visual form and cultural significance.',
        'Because IB requires visiting every museum in person.',
        'Because display context replaces formal analysis.',
      ],
      correctIndex: 0,
      explanation: 'Function, purpose, and cultural context (Criteria B & C) depend directly on how and where a work operated.',
    },
  },
  {
    topicId: 'va-1',
    subIndex: 2,
    title: '1.3 Cross-cultural synthesis & HL studio connections',
    summary: 'Building comparative synthesis across contrasting cultures and (HL) linking study findings to own studio art.',
    concepts: [
      {
        heading: '1.3.1 Selecting contrasting cultural contexts & cohesive inquiry',
        detail:
          'The Comparative Study requires analyzing at least three artworks by at least two artists from genuinely different cultural contexts—anchored by a unifying conceptual thread (e.g., mortality, diaspora, labor, or distorted portraiture) so comparisons feel meaningful.',
      },
      {
        heading: '1.3.2 Visual comparison matrices & synthesized side-by-side analysis',
        detail:
          'Strong Criterion D screens juxtapose cropped details, Venn comparisons, and concise comparative grids to evaluate nuanced similarities AND contrasts in medium, technique, purpose, and cultural viewpoint.',
      },
      {
        heading: '1.3.3 Presentation design, visual hierarchy & citation rigor',
        detail:
          'Clean slide typography, consistent grid margins, legible font sizes, generous breathing room, and accurate in-slide citations with a separate Sources list secure top Criterion E (Presentation) marks.',
      },
      {
        heading: '1.3.4 Translating artistic research into personal studio experimentation (HL)',
        detail:
          'HL students add 3–5 dedicated screens demonstrating concretely how the studied artists’ techniques, conceptual tensions, or material sensibilities inspired experiments, sketches, and resolved studio choices—avoiding superficial copying.',
        hlOnly: true,
      },
      {
        heading: '1.3.5 Critical evaluation of influence & personal artistic divergence (HL)',
        detail:
          'Top Criterion F (HL) screens articulate both what you adopted (e.g., layered glazing or stark negative space) and how you intentionally diverged to express your own contemporary cultural voice.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'HL Criterion F: Connect research on Kara Walker’s paper silhouettes and traditional Chinese shadow puppetry to your own exhibition piece.',
      analysis:
        'Show process photos testing backlit laser-cut Tyvek silhouettes that borrow narrative shadow-play framing while pivoting from historical allegory to contemporary urban migration using personal family archival silhouettes.',
    },
    markschemeChecklist: [
      'Ensure at least 3 artworks by at least 2 artists from genuinely contrasting cultural contexts.',
      'Keep SL to 10–15 screens; HL adds 3–5 screens specifically proving authentic personal art-making connections.',
      'Avoid pasting huge blocks of prose—let visual comparisons carry analytical weight.',
    ],
    quickCheck: {
      question: 'What additional component distinguishes the HL Comparative Study from SL?',
      options: [
        '3–5 extra screens evaluating how the studied artworks directly influenced the student’s own art-making practice (Criterion F).',
        'Writing a 3,000-word essay with no images.',
        'Analyzing artworks from only one single artist.',
      ],
      correctIndex: 0,
      explanation: 'Criterion F assesses meaningful, non-imitative transfer from critical investigation into personal studio practice.',
    },
  },
  {
    topicId: 'va-2',
    subIndex: 0,
    title: '2.1 2D, 3D & lens-based/digital art-making forms',
    summary: 'Demonstrating technical breadth across IB art-making forms required in the Process Portfolio.',
    concepts: [
      {
        heading: '2.1.1 Two-dimensional art-making forms: drawing, painting, printmaking & collage',
        detail:
          'Exploring 2D mediums—such as charcoal value studies, oil/acrylic layering, linocut/etching printmaking, or mixed-media collage—builds foundational command of surface, mark-making, edge control, and tonal range.',
      },
      {
        heading: '2.1.2 Three-dimensional forms: sculpture, ceramics, textiles & installation',
        detail:
          'Working in 3D shifts inquiry into physical mass, gravity, armature stability, spatial volume, and viewer walk-around interaction across clay, wire, plaster, assemblage, or site-specific installation.',
      },
      {
        heading: '2.1.3 Lens-based, electronic & screen-based media',
        detail:
          'Photography, stop-motion animation, digital illustration, projection mapping, and time-based video expand conceptual reach through aperture, shutter speed, lighting choreography, editing pace, and sound.',
      },
      {
        heading: '2.1.4 Meeting SL (2+ forms) vs. HL (3+ forms) breadth requirements',
        detail:
          'SL Process Portfolios must span at least two art-making forms across two columns of the IB art-making forms table (9–18 screens), whereas HL requires at least three forms across at least two columns (13–25 screens).',
      },
    ],
    workedExample: {
      scenario: 'Verify an HL student’s Process Portfolio covering oil painting, linocut printmaking, and ceramic sculpture.',
      analysis:
        'Oil painting and printmaking sit in Column 1 (2D), while ceramics sits in Column 2 (3D): three distinct art-making forms spanning two columns—fully compliant with HL breadth rules.',
    },
    markschemeChecklist: [
      'Audit your chosen art-making forms against the official IB 3-column table early in Year 1.',
      'Document studio setups, tool choices, and material properties for each distinct form.',
      'Show genuine technical progression rather than one-off isolated exercises.',
    ],
    quickCheck: {
      question: 'How many distinct art-making forms must an HL Process Portfolio demonstrate?',
      options: [
        'At least three art-making forms selected from at least two different columns of the IB art-making forms table.',
        'Only one preferred medium across all screens.',
        'Six mediums, all strictly digital.',
      ],
      correctIndex: 0,
      explanation: 'HL mandates 3+ forms from 2+ columns (SL mandates 2+ forms from 2+ columns).',
    },
  },
  {
    topicId: 'va-2',
    subIndex: 1,
    title: '2.2 Material experiments, failures & visual journaling',
    summary: 'Documenting authentic studio risk-taking, material swatches, failed trials, and iterative pivots.',
    concepts: [
      {
        heading: '2.2.1 Thumbnail ideation, mind-mapping & compositional testing',
        detail:
          'Generating multiple rapid thumbnails, lighting mockups, and material swatches proves conceptual agility—allowing examiners to watch an idea evolve from initial spark to deliberate structural decision.',
      },
      {
        heading: '2.2.2 Embracing creative failure & troubleshooting studio problems',
        detail:
          'Documenting warped plaster, muddied glaze colors, overexposed prints, or rejected compositions—and analyzing WHY they failed and HOW you pivoted—is prized in Criterion A (Skills, Techniques & Processes).',
      },
      {
        heading: '2.2.3 Visual arts journal curation & photo documentation habits',
        detail:
          'Photographing work in clean even lighting at every intermediate stage (underpainting, armature, test print) builds a rich visual archive so Process Portfolio screens never look retroactively staged.',
      },
      {
        heading: '2.2.4 Hybrid cross-media experimentation & material synthesis (HL)',
        detail:
          'Pushing beyond conventional medium boundaries—such as transferring photographic cyanotypes onto hand-stitched textiles or embedding ceramic shards into resin—demonstrates adventurous HL studio inquiry.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'A student’s first reduction linocut registration misaligns and smudges ink.',
      analysis:
        'Instead of hiding the print, photograph the misregistered proof beside a handmade registration jig, annotate the cause (uneven roller pressure and shifting paper), and show the crisp corrected edition next to it.',
    },
    markschemeChecklist: [
      'Photograph intermediate stages consistently before painting over or altering a piece.',
      'Include honest failure-to-solution sequences to demonstrate genuine risk-taking.',
      'Balance ~60% high-resolution process visuals with ~40% crisp reflective annotations.',
    ],
    quickCheck: {
      question: 'Why do Visual Arts examiners often award lower marks to a Process Portfolio packed mostly with finished artworks?',
      options: [
        'Because the Process Portfolio assesses experimentation, iteration, risk-taking, and skill development rather than finished exhibition pieces.',
        'Because finished artworks are banned from Visual Arts.',
        'Because examiners dislike photography.',
      ],
      correctIndex: 0,
      explanation: 'Finished resolved works belong in the Exhibition; the Process Portfolio celebrates the messy studio journey.',
    },
  },
  {
    topicId: 'va-2',
    subIndex: 2,
    title: '2.3 Critical reflection & technical skill progression',
    summary: 'Annotating technical refinement, artist inspirations, and conceptual maturation across screens.',
    concepts: [
      {
        heading: '2.3.1 Analytical studio reflection vs. diary storytelling',
        detail:
          'Replace casual journal diary prose ("I tried acrylics and liked how it looked") with targeted studio reflection evaluating brushwork control, tonal contrast, viewer tension, and next technical steps.',
      },
      {
        heading: '2.3.2 Documenting influence from artists & cultural research',
        detail:
          'Briefly citing inspiring artists, exhibitions, or material traditions directly alongside your studio tests demonstrates Criterion B (Critical Investigation) informing real creative choices.',
      },
      {
        heading: '2.3.3 Sequencing screens to showcase clear growth over time',
        detail:
          'Organizing screens either chronologically by project or thematically by medium lets examiners trace clear technical mastery, conceptual deepening, and transition from early explorations toward resolved exhibition direction.',
      },
      {
        heading: '2.3.4 Sustained conceptual refinement across multi-stage series (HL)',
        detail:
          'At HL (13–25 screens), tracing iterative refinement across interconnected studio series proves mature independent artistic direction and refined command of visual language.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Upgrade a weak Process Portfolio caption: "This painting didn’t work so I changed the background to blue."',
      analysis:
        'Band 7 caption: "Warm ochre background competed with the focal figure’s skin tones, flattening depth. Switching to a desaturated Prussian blue glaze increased warm–cool contrast and pushed the background spatially behind the portrait."',
    },
    markschemeChecklist: [
      'Use precise visual arts vocabulary (impasto, glazing, registration, negative space, armature, depth of field).',
      'Label every slide clearly with Medium, Dimensions, Date, and Stage (e.g., "Test #2", "Resolved Study").',
      'Acknowledge external reference photos and artist influences consistently to maintain academic integrity.',
    ],
    quickCheck: {
      question: 'What is the ideal visual-to-text balance on a strong Process Portfolio screen?',
      options: [
        'Roughly 60% clear process imagery (sketches, tests, detail crops) and 40% concise, reflective analytical annotation.',
        '95% tiny dense paragraphs with one thumbnail.',
        '100% photos with zero titles or reflective notes.',
      ],
      correctIndex: 0,
      explanation: 'Clear visual documentation paired with sharp reflective insight maximizes readability and rubric marks.',
    },
  },
  {
    topicId: 'va-3',
    subIndex: 0,
    title: '3.1 Conceptual coherence & thematic curation',
    summary: 'Selecting a cohesive body of resolved artworks united by conceptual thread and visual dialogue.',
    concepts: [
      {
        heading: '3.1.1 Defining a cohesive curatorial theme without repetitive uniformity',
        detail:
          'A compelling exhibition unites diverse resolved works under an authentic central inquiry (such as memory erosion, urban solitude, or ecological fragility) where each piece adds a fresh perspective rather than repeating the same image eight times.',
      },
      {
        heading: '3.1.2 Editing & selecting resolved pieces (SL 4–7 vs. HL 8–11)',
        detail:
          'Strong curation requires ruthless editing: selecting your most technically accomplished and conceptually resonant pieces within the strict IB window (SL 4–7 works; HL 8–11 works) elevates overall Criterion A and B impact.',
      },
      {
        heading: '3.1.3 Visual & material dialogue across the collection',
        detail:
          'Echoing subtle unifying threads—recurring palettes, tactile surface tension, recurring motifs, or deliberate scale shifts—creates unmistakable visual coherence across varied 2D, 3D, and lens-based pieces.',
      },
      {
        heading: '3.1.4 Demonstrating technical resolution & craftsmanship',
        detail:
          'Criterion A rewards careful finish: clean canvas edges, thoughtful framing or unframed intention, stable sculptural plinths, color-calibrated prints, and material choices that directly amplify conceptual meaning.',
      },
    ],
    workedExample: {
      scenario: 'An HL student has 13 completed works: 10 explore domestic memory through muted textiles and etchings, while 3 are bright unrelated still-life class exercises.',
      analysis:
        'Select the 9–10 strongest domestic-memory pieces and exclude the 3 unrelated exercises—coherence and conceptual depth consistently score higher than padding to the 11-piece maximum.',
    },
    markschemeChecklist: [
      'Confirm exact artwork count: SL 4–7 pieces; HL 8–11 pieces.',
      'Ensure every chosen work contributes a distinct conceptual nuance to the unifying thread.',
      'Inspect physical craftsmanship (mounting, hanging hardware, lighting, edges) before exhibition photography.',
    ],
    quickCheck: {
      question: 'How many resolved artworks are submitted for the IB Visual Arts Exhibition?',
      options: [
        'SL: 4–7 artworks · HL: 8–11 artworks',
        'SL: 1–2 artworks · HL: 3–4 artworks',
        'SL: 15–20 artworks · HL: 25–30 artworks',
      ],
      correctIndex: 0,
      explanation: 'Respecting exact submission limits while curating for strong coherence is essential.',
    },
  },
  {
    topicId: 'va-3',
    subIndex: 1,
    title: '3.2 Spatial sequencing, lighting & viewer sightlines',
    summary: 'Designing physical gallery layout, eye-level hanging, pacing, and viewer experience.',
    concepts: [
      {
        heading: '3.2.1 Entry focal point, pacing & narrative flow',
        detail:
          'Opening with a strong anchor piece draws viewers into the exhibition’s central question, while intentional sequencing guides emotional rhythm—building from quiet intimacy to monumental climax or contemplative resolution.',
      },
      {
        heading: '3.2.2 Sightlines, spacing, plinth height & lighting choreography',
        detail:
          'Standard gallery centerline hanging (~145–152 cm), generous wall breathing room, thoughtfully scaled plinths for 3D works, and directional spotlights eliminating glare shape how viewers physically encounter each piece.',
      },
      {
        heading: '3.2.3 Documenting the exhibition via clear installation photographs',
        detail:
          'IB requires two wide-angle exhibition photographs showing spatial relationships alongside crisp, color-accurate individual photographs (and multiple angles for 3D sculptures) so examiners experience the curated space.',
      },
      {
        heading: '3.2.4 Interactive, immersive & multi-sensory curatorial staging (HL)',
        detail:
          'HL exhibitions can deepen audience engagement through purposeful spatial thresholds, ambient audio, tactile seating, or contrasting light zones that turn the room itself into an extension of the concept.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Curate a corner space holding three large paintings, two ceramic vessels, and a looping 90-second video.',
      analysis:
        'Anchor the central wall with the largest painting at gallery eye-level, flank it with complementary pieces leaving even margins, angle two ceramic plinths to create an interactive foreground triangle without blocking sightlines, and recess the video screen in a dimmer nook to prevent light wash.',
    },
    markschemeChecklist: [
      'Sketch a scaled floor-plan elevation before hanging a single nail.',
      'Check lighting for specular glare on glass frames or glossy varnish.',
      'Capture two clean, clutter-free wide exhibition photos showing spatial curation clearly.',
    ],
    quickCheck: {
      question: 'Why does the IB Exhibition submission require two overall exhibition photographs in addition to individual artwork photos?',
      options: [
        'To evaluate how the student curated spatial relationships, sequencing, presentation, and viewer experience (Criterion C).',
        'To check how many visitors attended opening night.',
        'To replace the Curatorial Rationale.',
      ],
      correctIndex: 0,
      explanation: 'Criterion C explicitly assesses curatorial intention and physical presentation in space.',
    },
  },
  {
    topicId: 'va-3',
    subIndex: 2,
    title: '3.3 Curatorial rationale & 500-character exhibition texts',
    summary: 'Writing crisp, insightful curatorial rationales and gallery wall texts that deepen viewer engagement.',
    concepts: [
      {
        heading: '3.3.1 Structuring the Curatorial Rationale (SL 400w / HL 700w)',
        detail:
          'A Band 7 Curatorial Rationale articulates four clear pillars: (1) conceptual vision and unifying inquiry, (2) why specific pieces and mediums were selected, (3) spatial arrangement and lighting decisions, and (4) intended viewer experience.',
      },
      {
        heading: '3.3.2 Writing 500-character exhibition texts (wall labels)',
        detail:
          'Each piece receives a concise exhibition text (max 500 characters including spaces) stating Title, Medium, Dimensions, and a crisp conceptual insight—explaining intent, material symbolism, or process rather than describing what eyes already see.',
      },
      {
        heading: '3.3.3 Avoiding redundancy between rationale & wall texts',
        detail:
          'Keep the Curatorial Rationale focused on macro-coherence and spatial interplay across the whole show, while letting each 500-character exhibition text illuminate the unique conceptual role of its specific artwork.',
      },
      {
        heading: '3.3.4 Articulating curatorial intent & critical viewer positioning (HL)',
        detail:
          'Within the 700-word HL rationale, clearly evaluate how juxtaposing specific pairs of works creates conceptual friction, emotional progression, or active questioning for the audience.',
        hlOnly: true,
      },
    ],
    workedExample: {
      scenario: 'Upgrade a weak wall text: "This is an oil painting of my grandmother’s kitchen table with teacups."',
      analysis:
        'Band 7 wall text (290 chars): "Built through scraped translucent oil glazes over raw linen, this quiet interior explores how ordinary domestic objects outlast memory. Leaving foreground contours unfinished invites viewers to complete the vanished gathering from their own recollections."',
    },
    markschemeChecklist: [
      'Respect word/character limits strictly: SL Rationale max 400 words; HL max 700 words; every Exhibition Text max 500 characters.',
      'Ensure exhibition texts reveal conceptual intent and material meaning—never just literal visual description.',
      'Explain explicitly in the rationale HOW spatial arrangement guides viewer response.',
    ],
    quickCheck: {
      question: 'What is the maximum character limit for each individual IB Exhibition Text accompanying an artwork?',
      options: [
        '500 characters (excluding title, medium, and dimensions metadata).',
        '500 words per artwork.',
        '50 characters total.',
      ],
      correctIndex: 0,
      explanation: 'Every exhibition wall label must stay concise within 500 characters while conveying real conceptual insight.',
    },
  },
];

export const LESSONS_VISUAL_ARTS: Record<string, SubtopicLesson> =
  buildSubtopicLessonMap(VISUAL_ARTS_SPECS);

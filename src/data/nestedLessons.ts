import type { InteractiveLabId } from '../components/InteractiveConceptLab';
import type { LessonQuickCheck, SubtopicLesson } from './lessonTypes';
import type {
  DojoComparisonTable,
  DojoExamMistake,
  DojoFormulaOrFramework,
  DojoSubtopicPack,
} from './dojoContentTypes';
import { DOJO_CHEMISTRY } from './dojoContentChemistry';
import { DOJO_STEM_ARTS } from './dojoContentStemArts';
import { DOJO_ECON_BUSINESS } from './dojoContentEconBusiness';
import { DOJO_HUMANITIES } from './dojoContentHumanities';
import { DOJO_FRENCH_B } from './dojoContentFrench';
import { DOJO_MANDARIN_B } from './dojoContentMandarin';
import { DOJO_SPANISH_B } from './dojoContentSpanish';

export const DOJO_CONTENT_PACKS: Record<string, DojoSubtopicPack> = {
  ...DOJO_CHEMISTRY,
  ...DOJO_STEM_ARTS,
  ...DOJO_ECON_BUSINESS,
  ...DOJO_HUMANITIES,
  ...DOJO_FRENCH_B,
  ...DOJO_MANDARIN_B,
  ...DOJO_SPANISH_B,
};

export interface RevealCard {
  prompt: string;
  answer: string;
}

export interface GuidedStep {
  label: string;
  content: string;
  markTag?: string;
}

export interface EverydayAnalogy {
  title: string;
  scenario: string;
  connection: string;
}

export interface ExamBlueprint {
  papers: string;
  commonCommandTerms: string[];
  whatExaminersReward: string;
}

export interface MechanismStage {
  phase: '1. Starting Cause' | '2. Core Mechanism' | '3. Key Outcome';
  title: string;
  detail: string;
}

export interface MiniWorkedApplication {
  prompt: string;
  steps: string[];
  conclusion: string;
}

export type TeachingSlideKind =
  | 'objectives'
  | 'definitions'
  | 'concept'
  | 'models'
  | 'comparison'
  | 'precision';

export interface TeachingPoint {
  heading: string;
  detail: string;
}

export interface BeginnerCribSheet {
  inOneSentence: string;
  keyTermToRemember: string;
  mainRuleOrIdea: string;
}

export interface TeachingSlide {
  stepTag: string;
  heading: string;
  subtitle?: string;
  openingBridge?: string;
  closingTransition?: string;
  body: string[];
  teachingPoints?: TeachingPoint[];
  connectionNote?: string;
  comprehensionCheck?: RevealCard;
  keyTakeaway: string;
  kind: TeachingSlideKind;
}

export interface LessonFlashcard {
  id: string;
  category?: 'Definition' | 'Formula & Rule' | 'Key Distinction' | 'Exam Standard' | 'Core Concept';
  front: string;
  back: string;
  tip: string;
}

export interface NestedMicroLesson {
  id: string; // e.g. 'chem-s1-1-0'
  topicId: string;
  subIndex: number;
  microIndex: number;
  title: string;
  hlOnly?: boolean;
  readTime: string;
  beginnerWelcome: string;
  hook: string;
  everydayAnalogy: EverydayAnalogy;
  examBlueprint: ExamBlueprint;
  mechanismChain: MechanismStage[];
  diagramGuidePoints: string[];
  miniWorkedApplication: MiniWorkedApplication;
  plainRecap: BeginnerCribSheet;
  coreExplanation: string;
  learningObjectives: string[];
  keyDefinitions: { term: string; definition: string }[];
  formulasOrFrameworks: DojoFormulaOrFramework[];
  comparisonTable: DojoComparisonTable;
  commonMistakes: DojoExamMistake[];
  siblingConceptLinks: TeachingPoint[];
  teachingSlides: TeachingSlide[];
  lessonFlashcards: LessonFlashcard[];
  revealCards: RevealCard[];
  interactiveLabId?: InteractiveLabId;
  guidedSteps: GuidedStep[];
  band7Contrast: {
    weak: string;
    band7: string;
  };
  markschemeChecklist: string[];
  quickCheck: LessonQuickCheck;
  practiceQuestions: LessonQuickCheck[];
}

// Subject-aware beginner framing so every topic welcomes a complete first-time learner
function buildBeginnerWelcome(topicId: string, cleanTitle: string, parentTitle: string): string {
  if (topicId.startsWith('chem-')) {
    return `Seeing "${cleanTitle}" for the first time? You do not need any prior chemistry background. Everything around you — air, water, metal, and your own body — is made of tiny particles. In this lesson, we will build "${cleanTitle}" (part of ${parentTitle}) slowly from scratch, starting with the everyday picture before naming any symbols or equations.`;
  }
  if (topicId.startsWith('bio-')) {
    return `New to "${cleanTitle}"? Let's start from zero. Biology is really the story of how living cells stay alive, grow, and adapt. We will first picture what is happening inside a living organism in plain English, learn the key names one by one, and only then connect it to IB exam questions on ${parentTitle}.`;
  }
  if (topicId.startsWith('phys-')) {
    return `Coming into "${cleanTitle}" with no physics experience? That is completely fine. Physics simply describes how objects move, push, pull, and transfer energy in the real world. We will build the intuition behind "${cleanTitle}" step by step first, decode every symbol in plain words, and then practice applying it.`;
  }
  if (topicId.startsWith('math-')) {
    return `Learning "${cleanTitle}" for the very first time? Don't worry if the notation looks unfamiliar right now. Every math idea in ${parentTitle} starts from a simple pattern you can visualize. We will introduce the meaning behind the words first, walk through the rule slowly, and solve a guided example together.`;
  }
  if (topicId.startsWith('econ-')) {
    return `Never studied economics before? Welcome! Economics is simply the study of how people, businesses, and governments make choices when resources are limited. In this lesson on "${cleanTitle}", we will use everyday buying-and-selling intuition first before introducing diagrams or IB terms.`;
  }
  if (topicId.startsWith('bm-')) {
    return `Starting "${cleanTitle}" from scratch? You already interact with businesses every day as a customer. Here we step behind the counter to see how real managers make decisions inside ${parentTitle} — learning each term in plain English before applying it to case studies.`;
  }
  if (topicId.startsWith('hist-')) {
    return `Approaching "${cleanTitle}" for the first time? You don't need to memorize dates right away. Good history starts by understanding what people wanted, what tensions existed, and why events unfolded the way they did inside ${parentTitle}. Let's build the story piece by piece.`;
  }
  if (topicId.startsWith('eng-')) {
    return `New to analyzing "${cleanTitle}"? Writers and speakers make deliberate choices to shape how an audience feels and thinks. We will start with simple, everyday observations about how language works in ${parentTitle}, then turn those observations into confident IB analysis.`;
  }
  if (topicId.startsWith('frb-')) {
    return `Learning "${cleanTitle}" in French step by step? You don't need to memorize long textbook lists all at once. We will break down the most useful French phrases (with gender and audio pronunciation), show you the exact grammar pattern in plain English, and practice real Francophone sentences inside ${parentTitle}.`;
  }
  if (topicId.startsWith('mnb-')) {
    return `Building "${cleanTitle}" in Mandarin from scratch? Every Hanzi phrase here comes with tone-marked Pinyin, click-to-listen audio, and a literal word-by-word breakdown so Mandarin feels logical instead of overwhelming. We will master the key phrases, paired grammar patterns, and real Chinese sentences step by step for ${parentTitle}.`;
  }
  if (topicId.startsWith('spb-')) {
    return `Learning "${cleanTitle}" in Spanish step by step? We will keep grammar crystal clear — starting with high-impact Spanish vocabulary (with audio pronunciation), unpacking the exact verb or preposition pattern in plain English, and practicing natural Hispanic sentences inside ${parentTitle}.`;
  }
  if (topicId.startsWith('psych-')) {
    return `Studying "${cleanTitle}" in IB Psychology for the first time? You don't need to memorize study names right away. Start with the core human behavior or cognitive process inside ${parentTitle}, see how empirical research tests it, and then evaluate the methodology and cultural context step by step.`;
  }
  if (topicId.startsWith('va-')) {
    return `Exploring "${cleanTitle}" for the first time? You don't need prior art theory to begin. We will start by noticing what your eyes see first — composition, medium, and context — and build step by step into clear IB Visual Arts vocabulary for ${parentTitle}.`;
  }
  return `Starting "${cleanTitle}" with zero prior experience? We will build this topic from the ground up — starting with the plain-English big picture, decoding every key word before using it, and walking through a full example together.`;
}

function buildEverydayAnalogy(
  topicId: string,
  cleanTitle: string,
  parentTitle: string,
  primaryTerm: string,
  primaryDef: string
): EverydayAnalogy {
  if (topicId.startsWith('chem-')) {
    return {
      title: 'Think of Particles Like Building Blocks With Rules',
      scenario: `Picture LEGO bricks snapping together or pulling apart depending on how strongly their magnets attract. Inside ${parentTitle}, "${cleanTitle}" works the same way: invisible atomic structure determines every visible chemical behavior.`,
      connection: `Keep "${primaryTerm}" in mind as your anchor rule — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('bio-')) {
    return {
      title: 'Picture a Living Cell Like a Busy City',
      scenario: `Every city needs power stations, delivery highways, and security gates that respond to changing traffic. In ${parentTitle}, "${cleanTitle}" is one of the cell's core systems keeping living processes balanced and efficient.`,
      connection: `Use "${primaryTerm}" as your biological anchor — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('phys-')) {
    return {
      title: 'Connect Equations Back to Everyday Motion & Energy',
      scenario: `Think about riding a bicycle uphill, bouncing a basketball, or feeling a car brake suddenly. Every physics law in ${parentTitle} simply puts exact numbers onto pushes, pulls, and energy transfers you can feel in real life.`,
      connection: `Here, "${primaryTerm}" translates that physical intuition into precision — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('math-')) {
    return {
      title: 'See the Visual Pattern Before the Algebra',
      scenario: `Instead of memorizing symbols blindly, picture a map, a climbing trail, or a growing savings pattern. In ${parentTitle}, "${cleanTitle}" is a compact language for describing how one quantity responds when another changes.`,
      connection: `Anchor every manipulation on "${primaryTerm}" — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('econ-')) {
    return {
      title: 'Picture a Real-World Market Stall or Coffee Shop',
      scenario: `Whenever prices rise, incomes shift, or governments pass a tax, buyers and sellers adjust their decisions to get the most out of scarce resources. "${cleanTitle}" maps out those exact incentives inside ${parentTitle}.`,
      connection: `Ground your diagram and evaluation in "${primaryTerm}" — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('bm-')) {
    return {
      title: 'Step Into the Manager’s Chair',
      scenario: `Imagine running a growing café or tech startup with limited cash, competing rivals, and real employees. In ${parentTitle}, "${cleanTitle}" gives managers a structured lens to weigh risks, costs, and stakeholder impacts.`,
      connection: `Use "${primaryTerm}" to structure case-study evidence — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('hist-')) {
    return {
      title: 'Read History Like Competing Human Motives',
      scenario: `Historical turning points rarely happen by accident — they grow out of economic pressure, ideology, leadership choices, and fear of rivals. In ${parentTitle}, "${cleanTitle}" shows how those forces collided.`,
      connection: `Anchor your historical argument on "${primaryTerm}" — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('eng-')) {
    return {
      title: 'Notice the Author’s Craft Like a Film Director’s Camera',
      scenario: `Just as a movie director chooses close-ups, lighting, and music to make viewers feel suspense or empathy, writers use structure, diction, and tone in ${parentTitle} to steer how readers interpret "${cleanTitle}".`,
      connection: `Tie every quote directly to "${primaryTerm}" — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('frb-') || topicId.startsWith('mnb-') || topicId.startsWith('spb-')) {
    const langLabel = topicId.startsWith('frb-')
      ? 'French'
      : topicId.startsWith('mnb-')
      ? 'Mandarin'
      : 'Spanish';
    return {
      title: `Build ${langLabel} Sentences Like Reusable LEGO Bricks`,
      scenario: `Fluency does not mean memorizing a dictionary — it means snapping 4–5 high-value ${langLabel} vocabulary phrases into 1–2 reliable grammar frames inside ${parentTitle}, then adjusting tone (informal vs. formal) for whoever you are speaking or writing to.`,
      connection: `Start with this anchor expression: "${primaryTerm}" — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('psych-')) {
    return {
      title: 'Think of Human Behavior Like a Scientific Investigation',
      scenario: `Every everyday habit, memory, or social reaction has biological, cognitive, and sociocultural influences working behind the scenes. In ${parentTitle}, "${cleanTitle}" examines how psychologists design studies to test those influences objectively.`,
      connection: `Anchor your claim and study evaluation on "${primaryTerm}" — ${primaryDef}`,
    };
  }
  if (topicId.startsWith('va-')) {
    return {
      title: 'Look First as a Viewer, Then as a Maker',
      scenario: `Before naming artistic movements, notice where your eye travels first, how materials feel, and what mood the space creates. "${cleanTitle}" connects those visual choices to cultural meaning inside ${parentTitle}.`,
      connection: `Support your formal analysis with "${primaryTerm}" — ${primaryDef}`,
    };
  }
  return {
    title: 'Build the Everyday Mental Picture First',
    scenario: `Before worrying about formal IB wording, connect "${cleanTitle}" to a concrete real-world situation inside ${parentTitle} so the logic feels intuitive rather than memorized.`,
    connection: `Keep "${primaryTerm}" at the center — ${primaryDef}`,
  };
}

function buildExamBlueprint(topicId: string, cleanTitle: string, checklistPoint: string): ExamBlueprint {
  if (topicId.startsWith('chem-')) {
    return {
      papers: 'Paper 1A (MCQ) · Paper 1B (Data) · Paper 2 (Structured & Extended)',
      commonCommandTerms: ['State', 'Deduce', 'Explain', 'Calculate'],
      whatExaminersReward: `Explicitly link sub-microscopic particles or bonding to observable properties in "${cleanTitle}", show clear units/significant figures, and satisfy: ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('bio-')) {
    return {
      papers: 'Paper 1A (MCQ) · Paper 1B (Data Analysis) · Paper 2 (Short & Extended Response)',
      commonCommandTerms: ['Outline', 'Explain', 'Distinguish', 'Evaluate'],
      whatExaminersReward: `Trace biological cause-and-effect in logical sequence (structure → mechanism → function) for "${cleanTitle}" and address: ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('phys-')) {
    return {
      papers: 'Paper 1A (MCQ) · Paper 1B (Data/Uncertainty) · Paper 2 (Structured Problems)',
      commonCommandTerms: ['Show that', 'Determine', 'Calculate', 'Explain'],
      whatExaminersReward: `State the governing law symbolically before substituting numbers, check SI units and vector signs in "${cleanTitle}", and verify: ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('math-')) {
    return {
      papers: 'Paper 1 (No Calculator) · Paper 2 (GDC) · Paper 3 (HL Investigation)',
      commonCommandTerms: ['Find', 'Hence', 'Show that', 'Sketch'],
      whatExaminersReward: `Display every intermediate algebraic step for method marks [M1] before accuracy marks [A1] in "${cleanTitle}", and always check: ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('econ-')) {
    return {
      papers: 'Paper 1 (Essay) · Paper 2 (Data Response) · Paper 3 (HL Policy)',
      commonCommandTerms: ['Explain', 'Calculate', 'Discuss', 'Evaluate'],
      whatExaminersReward: `Pair a fully labeled shifting diagram with clear chain-of-reasoning and balanced stakeholder evaluation (short vs. long run) on "${cleanTitle}": ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('bm-')) {
    return {
      papers: 'Paper 1 (Pre-seen Case) · Paper 2 (Structured Case) · Paper 3 (HL)',
      commonCommandTerms: ['Define', 'Explain', 'Recommend', 'Evaluate'],
      whatExaminersReward: `Apply "${cleanTitle}" directly to evidence from the case study — weigh pros, cons, and a justified final decision while meeting: ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('hist-')) {
    return {
      papers: 'Paper 1 (Source Analysis) · Paper 2 (World History Essay) · Paper 3 (HL)',
      commonCommandTerms: ['Compare and contrast', 'Discuss', 'Evaluate', 'To what extent'],
      whatExaminersReward: `Build a clear thesis supported by specific dates/evidence and contrasting historian perspectives on "${cleanTitle}", ensuring: ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('eng-')) {
    return {
      papers: 'Paper 1 (Guided Textual Analysis) · Paper 2 (Comparative) · Individual Oral',
      commonCommandTerms: ['Analyse', 'Explore', 'Compare', 'Evaluate'],
      whatExaminersReward: `Move beyond summarizing plot — name the authorial choice, quote briefly, and explain its precise effect on the audience in "${cleanTitle}": ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('frb-') || topicId.startsWith('mnb-') || topicId.startsWith('spb-')) {
    const langName = topicId.startsWith('frb-')
      ? 'French B'
      : topicId.startsWith('mnb-')
      ? 'Mandarin B'
      : 'Spanish B';
    return {
      papers: `${langName} Paper 1 (Writing 25%) · Paper 2 (Listening & Reading 50%) · Individual Oral (25%)`,
      commonCommandTerms: ['Match Text Type', 'Control Register', 'Use Complex Grammar', 'Connect to Culture'],
      whatExaminersReward: `Use authentic ${langName} vocabulary and natural grammar structures in "${cleanTitle}", match tone/layout to the audience, and verify: ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('psych-')) {
    return {
      papers: 'Paper 1 (Core Approaches SAQ & ERQ) · Paper 2 (Options ERQ) · Paper 3 (HL Research Methods)',
      commonCommandTerms: ['Describe', 'Explain', 'Evaluate', 'Discuss'],
      whatExaminersReward: `State the psychological concept clearly for "${cleanTitle}", support it with a well-explained empirical study (aim, procedure, findings), and evaluate methodological or cultural limitations while meeting: ${checklistPoint}`,
    };
  }
  if (topicId.startsWith('va-')) {
    return {
      papers: 'Comparative Study (20%) · Process Portfolio (40%) · Exhibition & Curatorial Rationale (40%)',
      commonCommandTerms: ['Analyse', 'Compare', 'Evaluate', 'Justify'],
      whatExaminersReward: `Connect formal visual qualities, material choices, and cultural significance in "${cleanTitle}" with precise art vocabulary while verifying: ${checklistPoint}`,
    };
  }
  return {
    papers: 'IB External Examination Papers & Internal Assessment',
    commonCommandTerms: ['Explain', 'Analyse', 'Compare', 'Evaluate'],
    whatExaminersReward: `Use exact IB syllabus vocabulary, justify each claim with evidence or reasoning for "${cleanTitle}", and verify: ${checklistPoint}`,
  };
}

function buildSubjectMechanismChain(params: {
  topicId: string;
  cleanTitle: string;
  primaryTerm: string;
  primaryDef: string;
  firstSentence: string;
  remainingDetail: string;
  primaryFormula: { label: string; expression: string; note: string } | null;
  parentSummary: string;
}): MechanismStage[] {
  const {
    topicId,
    cleanTitle,
    primaryTerm,
    primaryDef,
    firstSentence,
    remainingDetail,
    primaryFormula,
    parentSummary,
  } = params;

  const outcomeDetail =
    remainingDetail ||
    (primaryFormula
      ? `Using ${primaryFormula.label} (${primaryFormula.expression}) lets you apply and justify this clearly: ${primaryFormula.note}`
      : parentSummary);

  if (topicId.startsWith('frb-') || topicId.startsWith('mnb-') || topicId.startsWith('spb-')) {
    return [
      {
        phase: '1. Starting Cause',
        title: `Core Vocabulary & Context for ${cleanTitle}`,
        detail: `Start by anchoring the key expression ${primaryTerm}: ${primaryDef}`,
      },
      {
        phase: '2. Core Mechanism',
        title: 'Grammar Pattern & Sentence Structure',
        detail: firstSentence,
      },
      {
        phase: '3. Key Outcome',
        title: 'Authentic Register & IB Exam Expression',
        detail: outcomeDetail,
      },
    ];
  }

  if (
    topicId.startsWith('eng-') ||
    topicId.startsWith('hist-') ||
    topicId.startsWith('psych-') ||
    topicId.startsWith('va-')
  ) {
    return [
      {
        phase: '1. Starting Cause',
        title: `Foundational Context of ${cleanTitle}`,
        detail: `${primaryTerm} establishes the analytical lens: ${primaryDef}`,
      },
      {
        phase: '2. Core Mechanism',
        title: 'Analytical Reasoning & Supporting Evidence',
        detail: firstSentence,
      },
      {
        phase: '3. Key Outcome',
        title: 'Critical Evaluation & IB Argument',
        detail: outcomeDetail,
      },
    ];
  }

  if (topicId.startsWith('econ-') || topicId.startsWith('bm-')) {
    return [
      {
        phase: '1. Starting Cause',
        title: `Key Driver Behind ${cleanTitle}`,
        detail: `${primaryTerm} frames the starting condition: ${primaryDef}`,
      },
      {
        phase: '2. Core Mechanism',
        title: 'Transmission Chain & Decision Logic',
        detail: firstSentence,
      },
      {
        phase: '3. Key Outcome',
        title: 'Stakeholder Impact & Balanced Evaluation',
        detail: outcomeDetail,
      },
    ];
  }

  return [
    {
      phase: '1. Starting Cause',
      title: `Starting Principle of ${cleanTitle}`,
      detail: `${primaryTerm} sets the foundation: ${primaryDef}`,
    },
    {
      phase: '2. Core Mechanism',
      title: 'How the Principle Operates Step by Step',
      detail: firstSentence,
    },
    {
      phase: '3. Key Outcome',
      title: 'Predictable Result & Exam Justification',
      detail: outcomeDetail,
    },
  ];
}

// Bespoke deep overrides for flagship nested sub-topics (written for first-time learners + live interactive labs)
const BESPOKE_MICRO_OVERRIDES: Record<string, Partial<NestedMicroLesson>> = {
  // ── Chemistry S1.2 The nuclear atom (3 dedicated beginner-to-Band-7 micro-lessons) ──
  'chem-s1-1-0': {
    beginnerWelcome:
      'Have you ever wondered what an atom actually looks like inside? Even if you have never studied chemistry before, imagine a tiny, ultra-heavy center (called the nucleus) surrounded by almost completely empty space where super-light particles zip around. Let us build the three building blocks of every atom from scratch.',
    hook: 'If an atom were scaled up to the size of a football stadium, its center (the nucleus) would be smaller than a marble at midfield — yet that tiny marble holds over 99.9% of the atom\'s weight.',
    everydayAnalogy: {
      title: 'The Marble Inside a Football Stadium',
      scenario:
        'Imagine placing a single heavy iron marble at the center of a giant football stadium while a few weightless gnats buzz around the outer stands. The marble is the nucleus (protons + neutrons) and the buzzing gnats are the electrons.',
      connection:
        'That is why losing or gaining electrons changes electrical charge, yet barely changes the atom’s mass at all — over 99.9% of the mass sits in the central nucleus.',
    },
    miniWorkedApplication: {
      prompt: 'Quick Check-Along: Find the protons, neutrons, and electrons in a sulfide ion ³⁴₁₆S²⁻.',
      steps: [
        'Read the bottom number (Z = 16) → 16 protons (sulfur always has 16 protons).',
        'Subtract top minus bottom (A − Z = 34 − 16) → 18 neutrons inside the nucleus.',
        'Apply the 2− charge: negative charge means 2 extra electrons gained → 16 + 2 = 18 electrons.',
      ],
      conclusion: 'Final counts: 16 protons, 18 neutrons, 18 electrons. Notice only electrons changed!',
    },
    interactiveLabId: 'nuclear-atom',
    revealCards: [
      {
        prompt: 'Atomic Number (Z)',
        answer: 'The number of protons in the nucleus of an atom. Z uniquely defines the chemical element — changing the proton count changes the element itself.',
      },
      {
        prompt: 'Neutron Count Formula (A − Z)',
        answer: 'Number of neutrons = Mass number (A) − Atomic number (Z), because A equals total nucleons (protons + neutrons).',
      },
      {
        prompt: 'Ion Formation (Cations vs. Anions)',
        answer: 'Ions form strictly by losing or gaining electrons. Positive cations (e.g., 2+) lose electrons; negative anions (e.g., 2−) gain electrons. Protons and neutrons stay unchanged.',
      },
    ],
    guidedSteps: [
      {
        label: 'Step 1 · Decode the Nuclear Symbol First',
        markTag: 'Setup',
        content: 'We are looking at the iron ion ⁵⁶₂₆Fe³⁺. The bottom number (Z = 26) tells us there are 26 protons. The top number (A = 56) is protons + neutrons combined. The "3+" at the top right means the atom has a positive charge of +3.',
      },
      {
        label: 'Step 2 · Count the Neutrons and Electrons',
        markTag: 'Method [M1]',
        content: 'Since top number = protons + neutrons, Neutrons = 56 − 26 = 30. Normally a neutral atom has equal protons and electrons (26). Because it has a 3+ charge, it has LOST 3 negative electrons: 26 − 3 = 23 electrons.',
      },
      {
        label: 'Step 3 · Verify Why the Mass Number Stayed 56',
        markTag: 'Reasoning [A1]',
        content: 'Electrons are almost 2,000 times lighter than protons or neutrons (~1/1836 u). So losing 3 electrons barely changes the atom\'s weight at all — the mass number A stays 56.',
      },
    ],
    band7Contrast: {
      weak: 'Mass number is the total number of particles in an atom.',
      band7: 'Mass number (A) is the total number of nucleons (protons plus neutrons) in the nucleus; electrons are excluded because their relative mass is negligible.',
    },
    quickCheck: {
      question: 'Which particle counts are correct for the oxide ion ¹⁸₈O²⁻?',
      options: [
        '8 protons, 10 neutrons, 10 electrons',
        '8 protons, 18 neutrons, 6 electrons',
        '10 protons, 8 neutrons, 10 electrons',
      ],
      correctIndex: 0,
      explanation: 'Bottom number Z = 8 protons. Neutrons = 18 − 8 = 10. A 2− charge means 2 extra negative electrons were gained: 8 + 2 = 10 electrons.',
    },
  },
  'chem-s1-1-1': {
    beginnerWelcome:
      'You might assume every atom of the same element is 100% identical — like factory-made coins. Surprisingly, nature makes slightly heavier and slightly lighter versions of the same element! These sibling atoms are called isotopes, and we will learn why they behave the same in reactions yet weigh different amounts.',
    hook: 'Why do two chlorine atoms of different weights (³⁵Cl and ³⁷Cl) react identically with sodium to make table salt, yet split cleanly into two separate peaks inside a scientific scale called a mass spectrometer?',
    everydayAnalogy: {
      title: 'Two Identical Delivery Vans Carrying Different Cargo',
      scenario:
        'Picture two identical electric vans with the same engine, steering, and exterior paint — except one carries extra sandbags in the trunk. They drive the exact same route (chemical reactions), but the heavier van accelerates slightly slower and weighs more on a highway scale (physical properties & mass spec).',
      connection:
        'Extra neutrons act just like those sandbags: they add mass without changing the valence electrons that govern chemical reactions.',
    },
    interactiveLabId: 'mass-spec',
    revealCards: [
      {
        prompt: 'Chemical Properties of Isotopes',
        answer: 'Isotopes of the same element have identical chemical properties because they have the same atomic number (Z) and therefore the exact same valence electron configuration.',
      },
      {
        prompt: 'Physical Properties of Isotopes',
        answer: 'Isotopes differ slightly in mass-dependent physical properties: density, rate of diffusion/effusion, and melting/boiling points.',
      },
      {
        prompt: 'Mass-to-Charge Ratio (m/z)',
        answer: 'Horizontal axis of a mass spectrum representing an ion\'s mass divided by its charge. For singly charged +1 ions, m/z equals the isotopic mass; for +2 ions, the peak appears at half the mass.',
      },
    ],
    guidedSteps: [
      {
        label: 'Step 1 · Read the Individual Isotope Peaks First',
        markTag: 'Data Reading [M1]',
        content: 'A sample of bromine atoms shows two peaks on a mass spectrum: one at mass 79 (50.7% of atoms) and one at mass 81 (49.3% of atoms). Roughly half are Br-79 and half are Br-81.',
      },
      {
        label: 'Step 2 · Pair Up the Atoms Into Br₂ Molecules',
        markTag: 'Analysis [A1]',
        content: 'Two atoms can pair up in 3 total-weight combinations: 79+79 = 158, 79+81 or 81+79 = 160 (two ways to make this, so twice as common!), and 81+81 = 162. That gives a neat 1 : 2 : 1 peak height pattern.',
      },
      {
        label: 'Step 3 · Watch Out for +2 Charged Ions',
        markTag: 'Examiner Trap Check',
        content: 'Remember the axis is mass DIVIDED by charge (m/z). If a ⁷⁹Br atom loses 2 electrons to become 2+, its peak shows up at 79 ÷ 2 = 39.5!',
      },
    ],
    band7Contrast: {
      weak: 'Isotopes are elements with different weights.',
      band7: 'Isotopes are atoms of the same element (same atomic number Z) containing different numbers of neutrons and therefore different mass numbers A.',
    },
    quickCheck: {
      question: 'Why does a mass spectrum of Cl₂ gas show molecular ion peaks at m/z 70, 72, and 74 in roughly a 9 : 6 : 1 ratio?',
      options: [
        'Because chlorine has three naturally occurring isotopes of masses 70, 72, and 74.',
        'Because ³⁵Cl (~75%) and ³⁷Cl (~25%) pair randomly as 35-35 (9/16), 35-37 & 37-35 (6/16), and 37-37 (1/16).',
        'Because chlorine atoms split into half-protons.',
      ],
      correctIndex: 1,
      explanation: 'Since ~3 out of 4 chlorine atoms weigh 35 and ~1 out of 4 weigh 37, pairing two at random gives (0.75 + 0.25)² = 9/16 at 70, 6/16 at 72, and 1/16 at 74.',
    },
  },
  'chem-s1-1-2': {
    beginnerWelcome:
      'If protons and neutrons are counted in whole numbers, why does the Periodic Table show decimals like 35.45 for Chlorine? Think of how your school grade is calculated when a final exam counts more than a quiz — it is a weighted average! Let us see how chemists calculate Relative Atomic Mass (Ar) from scratch.',
    hook: 'Look at Chlorine on the Periodic Table: its mass is listed as 35.45, not a whole number — even though no single chlorine atom in the universe actually weighs 35.45.',
    everydayAnalogy: {
      title: 'A Weighted School Grade Average',
      scenario:
        'Suppose 75% of your grade comes from exams (score 35) and 25% comes from labs (score 37). Your final score won’t be the middle (36) — it gets pulled closer to 35 because exams carry three times more weight.',
      connection:
        'Chlorine works the exact same way: ~75% ³⁵Cl and ~25% ³⁷Cl gives a weighted mean of 35.45, pulled close to 35.',
    },
    interactiveLabId: 'mass-spec',
    revealCards: [
      {
        prompt: 'Relative Atomic Mass (Ar)',
        answer: 'The weighted average mass of an atom of an element relative to 1/12 of the mass of an atom of carbon-12 (¹²C).',
      },
      {
        prompt: 'Unitless Nature of Relative Atomic Mass (Ar)',
        answer: 'Ar has no units because it is a ratio comparing the weighted average mass of an element\'s atoms to the ¹²C mass standard, so mass units cancel.',
      },
      {
        prompt: 'Abundance-Weighted Mean Formula',
        answer: 'Ar = Σ(isotopic mass × % abundance) ÷ 100. For two unknown isotope percentages, set them as x and (100 − x) and solve algebraically.',
      },
    ],
    guidedSteps: [
      {
        label: 'Step 1 · Turn the Word Problem Into a Weighted Average Equation',
        markTag: 'Setup [M1]',
        content: 'Copper has two natural isotopes: ⁶³Cu and ⁶⁵Cu, and its Periodic Table average is Ar = 63.55. Since both percentages must add up to 100%, let % of ⁶³Cu = x, and % of ⁶⁵Cu = (100 − x).',
      },
      {
        label: 'Step 2 · Solve Algebraically Step by Step',
        markTag: 'Working [A1]',
        content: 'Weighted average: [63x + 65(100 − x)] / 100 = 63.55. Multiply both sides by 100: 63x + 6500 − 65x = 6355. Combine x terms: 6500 − 2x = 6355 → 2x = 145 → x = 72.5%.',
      },
      {
        label: 'Step 3 · Sanity-Check Your Answer Against the Midpoint',
        markTag: 'Band 7 Check',
        content: 'Is 63.55 closer to 63 or to 65? Much closer to 63! That confirms ⁶³Cu MUST be the majority isotope (72.5% vs. 27.5%).',
      },
    ],
    band7Contrast: {
      weak: 'Ar is the average of the two isotope masses added and divided by two.',
      band7: 'Ar is the abundance-weighted mean Σ(mass × fractional abundance), which skews toward the more abundant isotope rather than the simple midpoint.',
    },
    quickCheck: {
      question: 'Rubidium has Ar = 85.47 from two isotopes: ⁸⁵Rb and ⁸⁷Rb. Without full calculation, which isotope is more abundant?',
      options: [
        '⁸⁵Rb (roughly ~75%), because 85.47 is much closer to 85 than to 87.',
        '⁸⁷Rb (roughly ~75%), because it is heavier.',
        'Exactly 50% of each.',
      ],
      correctIndex: 0,
      explanation: 'A 50/50 split would land right in the middle at 86.00. Because 85.47 is much closer to 85, the lighter ⁸⁵Rb isotope must make up roughly three-quarters (~76.5%) of the sample.',
    },
  },

  // ── Chemistry S1.5 Ideal Gases Labs ──
  'chem-s1-4-1': {
    beginnerWelcome:
      'Before learning gas equations, picture millions of invisible bouncy balls zipping around inside a balloon. Scientists invent a simplified "ideal gas" version of those balls to make math easy — and here we learn when real gases act like that ideal model and when they break the rules.',
    hook: 'At normal room temperature and pressure, real gases behave almost like simple ideal bouncy balls — yet inside high-pressure scuba tanks or freezing cooling towers, real molecules start sticking together and breaking the simple gas law.',
    interactiveLabId: 'ideal-gas',
  },
  'chem-s1-4-3': {
    beginnerWelcome:
      'Ever noticed how a sealed bag of chips puffs up on an airplane? That happens because gas pressure, volume, and temperature are connected like a seesaw. Let us explore that connection from scratch.',
    hook: 'Why do high-altitude weather balloons expand dramatically as they climb into thin air, while deep-sea diving tanks behave differently from simple textbook gas equations?',
    interactiveLabId: 'ideal-gas',
  },

  // ── Economics PED & Tax Incidence Lab ──
  'econ-2-4-1': {
    beginnerWelcome:
      'Imagine your favorite coffee shop raises its price by $1 — would you switch to another shop, or pay it anyway? That everyday reaction is what economists call Price Elasticity of Demand (PED), and it determines who really pays when a government adds a tax.',
    hook: 'Governments often tax cigarettes and sugary drinks expecting companies to pay — yet everyday shoppers end up absorbing most of the bill. Elasticity explains why.',
    interactiveLabId: 'ped-tax',
  },

  // ── Biology Gas Exchange / Bohr Shift Lab ──
  'bio-2-5-6': {
    beginnerWelcome:
      'Think of hemoglobin as a microscopic delivery truck traveling through your bloodstream carrying oxygen. Somehow it knows to load up tightly in your lungs and dump extra oxygen right inside hard-working leg muscles. Let us discover how that automatic switch works from scratch.',
    hook: 'How does hemoglobin "know" to hold onto oxygen tightly inside your lungs yet release extra oxygen precisely inside sprinting leg muscles?',
    interactiveLabId: 'bohr-shift',
  },

  // ── Physics SHM Energy Exchange Lab ──
  'phys-3-0-2': {
    beginnerWelcome:
      'Picture pushing a child on a playground swing: at the highest point they stop for a split second, and at the bottom they move fastest. That smooth back-and-forth energy trade is Simple Harmonic Motion (SHM). Let us learn it from zero.',
    hook: 'At the exact midpoint of a pendulum\'s swing, acceleration drops to zero while speed hits its peak — yet total mechanical energy never changes.',
    interactiveLabId: 'shm-wave',
  },

  // ── Math AA Derivative Rules & Curve Analysis Lab ──
  'math-5-0-2': {
    beginnerWelcome:
      'Think of walking along a hilly hiking trail: going uphill has a positive slope, going downhill has a negative slope, and right at the top of a hill or bottom of a valley your path is momentarily flat (slope = 0). That simple picture is the heart of derivatives and stationary points.',
    hook: 'Knowing where a slope equals zero finds flat spots on a curve — but only checking how the slope changes before and after tells you whether you found a hill peak, a valley bottom, or a flat shelf.',
    interactiveLabId: 'derivative-tangent',
  },

  // ── Business Management Unit 5 Break-Even Live Simulator ──
  'bm-5-4-0': {
    beginnerWelcome:
      'Imagine opening a small lemonade stand where you paid $50 for a table and pitcher before selling a single cup. How many cups must you sell just to earn back that $50 and stop losing money? That exact point is called Break-Even — let us build it from scratch.',
    hook: 'Before launching a new product line, every business owner asks one question first: how many units must we sell just to cover rent, salaries, and equipment before earning our very first dollar of profit?',
    interactiveLabId: 'break-even',
  },
  'bm-5-4-1': {
    beginnerWelcome:
      'Once a business sells enough units to cover its costs, every extra sale above that point acts like a safety cushion in case sales suddenly drop. Managers call this cushion the Margin of Safety — let us learn how to calculate and use it.',
    hook: 'If a sudden competitor discount cuts your monthly unit sales by 15%, will your business stay safely profitable or dip into a cash-draining loss? That exact buffer is your Margin of Safety.',
    interactiveLabId: 'break-even',
  },
};

function cleanConceptTitle(heading: string): string {
  return heading.replace(/^Step\s*\d+:\s*/i, '').trim();
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function buildNestedLessonsForSubtopic(parent: SubtopicLesson): NestedMicroLesson[] {
  const pack =
    DOJO_CONTENT_PACKS[parent.id] ??
    (/^(frb|mnb|spb)-/.test(parent.id)
      ? DOJO_CONTENT_PACKS[parent.id.replace(/^(frb|mnb|spb)-/, 'langb-')]
      : undefined);

  return parent.coreConcepts.map((concept, microIndex) => {
    const id = `${parent.topicId}-${parent.subIndex}-${microIndex}`;
    const override = BESPOKE_MICRO_OVERRIDES[id];
    const cleanTitle = cleanConceptTitle(concept.heading);
    const sentences = splitSentences(concept.detail);
    const firstSentence = sentences[0] || concept.detail;
    const remainingSentences = sentences.slice(1);

    const learningObjectives = pack?.learningObjectives ?? [
      `Define and explain ${cleanTitle} accurately using IB syllabus terminology.`,
      `Apply ${cleanTitle} to unfamiliar scenarios with structured step-by-step reasoning.`,
      ...(parent.markschemeChecklist[0]
        ? [`Verify your written answer against exam criteria: ${parent.markschemeChecklist[0]}`]
        : []),
    ];

    const keyDefinitions =
      pack?.keyDefinitions && pack.keyDefinitions.length > 0
        ? pack.keyDefinitions
        : parent.coreConcepts.slice(0, 4).map((c) => {
            const cTitle = cleanConceptTitle(c.heading);
            const cFirst = splitSentences(c.detail)[0] || c.detail;
            return { term: cTitle, definition: cFirst };
          });

    const formulasOrFrameworks =
      pack?.formulasOrFrameworks && pack.formulasOrFrameworks.length > 0
        ? pack.formulasOrFrameworks
        : parent.markschemeChecklist.slice(0, 2).map((rule, rIdx) => ({
            label: rIdx === 0 ? `${cleanTitle} Core Rule` : 'IB Markscheme Check',
            expression: cleanTitle,
            note: rule,
          }));

    const comparisonTable: DojoComparisonTable = pack?.comparisonTable ?? {
      title: `${parent.title} — Side-by-Side Guide`,
      headers: ['Focus', 'What It Means'],
      rows: parent.coreConcepts.map((c) => [cleanConceptTitle(c.heading), c.detail]),
    };

    const commonMistakes: DojoExamMistake[] =
      pack?.commonMistakes && pack.commonMistakes.length > 0
        ? pack.commonMistakes
        : parent.markschemeChecklist.slice(0, 2).map((rule, idx) => ({
            mistake:
              idx === 0
                ? `Describing ${cleanTitle} vaguely without linking the underlying principle to specific evidence or reasoning.`
                : `Forgetting a key markscheme requirement when writing under exam time pressure.`,
            correction: idx === 0 ? firstSentence : rule,
          }));

    const primaryMistake = commonMistakes[microIndex % commonMistakes.length] ?? commonMistakes[0];
    const primaryFormula =
      formulasOrFrameworks.length > 0
        ? formulasOrFrameworks[microIndex % formulasOrFrameworks.length]
        : null;
    const primaryDefinition =
      keyDefinitions[microIndex % keyDefinitions.length] ?? keyDefinitions[0];

    const targetChecklist =
      parent.markschemeChecklist[microIndex % parent.markschemeChecklist.length] ||
      parent.markschemeChecklist[0] ||
      'Support every claim with exact IB syllabus terminology and clear cause-and-effect.';

    const beginnerWelcome =
      override?.beginnerWelcome ??
      buildBeginnerWelcome(parent.topicId, cleanTitle, parent.title);
    const hookText = override?.hook ?? parent.summary;

    const plainRecap: BeginnerCribSheet = {
      inOneSentence: firstSentence,
      keyTermToRemember: `${primaryDefinition.term}: ${primaryDefinition.definition}`,
      mainRuleOrIdea: primaryFormula
        ? `${primaryFormula.label}: ${primaryFormula.expression} (${primaryFormula.note})`
        : parent.summary,
    };

    const finalContrast = override?.band7Contrast ?? {
      weak: primaryMistake.mistake,
      band7: primaryMistake.correction,
    };

    const finalChecklist = override?.markschemeChecklist ?? parent.markschemeChecklist;

    // Collect sibling concepts in the same parent subtopic so Stage 3 shows how ideas connect
    const siblingConceptLinks: TeachingPoint[] = parent.coreConcepts
      .filter((_, idx) => idx !== microIndex)
      .slice(0, 3)
      .map((sib) => ({
        heading: cleanConceptTitle(sib.heading),
        detail: splitSentences(sib.detail)[0] || sib.detail,
      }));

    // Build first-principles step-by-step teaching points (Starting Idea -> What Happens Next -> Big Picture)
    const conceptTeachingPoints: TeachingPoint[] = [
      {
        heading: `Part 1 · The Starting Idea (${cleanTitle})`,
        detail: firstSentence,
      },
      {
        heading: 'Part 2 · How & Why It Happens',
        detail:
          remainingSentences.length > 0
            ? remainingSentences.join(' ')
            : `Building on that starting idea: ${parent.summary}`,
      },
      {
        heading: 'Part 3 · Seeing How It Fits the Bigger Picture',
        detail:
          siblingConceptLinks.length > 0
            ? `Now that "${cleanTitle}" makes sense on its own, notice how it links directly with ${siblingConceptLinks
                .map((s) => s.heading)
                .join(' and ')} inside ${parent.title}.`
            : parent.summary,
      },
    ];

    // Gentle mid-stage warm-up check right inside Stage 3 (before equations or exam traps)
    const conceptWarmupCheck: RevealCard = {
      prompt: `Quick check-in (no grades, just to be sure): in your own words, what does "${primaryDefinition.term}" mean and why does it matter in ${cleanTitle}?`,
      answer: `${primaryDefinition.term}: ${primaryDefinition.definition} In this lesson, that directly supports the core idea: ${firstSentence}`,
    };

    // Comparison row for Stage 5 interactive synthesis check
    const tableRow =
      comparisonTable.rows.length > 0
        ? comparisonTable.rows[microIndex % comparisonTable.rows.length]
        : null;
    const secondTableRow =
      comparisonTable.rows.length > 1
        ? comparisonTable.rows[(microIndex + 1) % comparisonTable.rows.length]
        : tableRow;

    const midLessonCheck: RevealCard =
      tableRow && secondTableRow && tableRow !== secondTableRow && comparisonTable.headers.length >= 2
        ? {
            prompt: `Quick pattern check: how can you tell "${tableRow[0]}" apart from "${secondTableRow[0]}" by looking at ${comparisonTable.headers[1]}?`,
            answer: `${tableRow[0]}: ${tableRow[1]} — whereas ${secondTableRow[0]}: ${secondTableRow[1]}.`,
          }
        : {
            prompt: `Put it in one simple sentence: why does ${primaryDefinition.term} matter when solving problems on ${cleanTitle}?`,
            answer: `${primaryDefinition.term} — ${primaryDefinition.definition}`,
          };

    // ── 6 Beginner-First RevisionDojo Teaching Stages (Zero Prior Experience -> Exam Ready) ──
    // Notice the deliberate pedagogical order:
    // 1. Start From Scratch (Intuition & Everyday Picture)
    // 2. First, Decode the Words (Vocabulary BEFORE dense mechanisms!)
    // 3. How It Works Step by Step (First-Principles Story + Warm-Up Check)
    // 4. Equations & Rules Decoded (Plain meaning -> Formula -> 3-step beginner recipe)
    // 5. Spot the Differences (Comparison Table + Pattern Check)
    // 6. Exam-Ready Precision (Common Beginner Slips -> Band 7 Upgrade -> Checklist)
    const teachingSlides: TeachingSlide[] = [
      {
        stepTag: 'Start From Scratch',
        heading: cleanTitle,
        subtitle: `Zero prior knowledge needed — let's build "${cleanTitle}" from the everyday big picture.`,
        openingBridge: `Let's start with intuition first — no jargon, no memorizing. Picture how "${cleanTitle}" shows up in the real world before we attach formal IB vocabulary.`,
        closingTransition: `Now that you can picture "${cleanTitle}" intuitively, let's unlock the ${keyDefinitions.length} core words that every IB question uses to describe it.`,
        kind: 'objectives',
        body:
          hookText.trim() === parent.summary.trim()
            ? [beginnerWelcome, hookText]
            : [beginnerWelcome, hookText, parent.summary],
        keyTakeaway: learningObjectives[0] || firstSentence,
      },
      {
        stepTag: 'Learn the Words First',
        heading: `Key Words You'll Need for ${cleanTitle}`,
        subtitle:
          'Before diving into how it works, let’s decode the essential terms clearly so nothing feels like jargon.',
        openingBridge: `You've got the everyday mental picture. Next, let's name the exact pieces you just pictured — once these ${keyDefinitions.length} terms click, the full explanation reads like plain English.`,
        closingTransition: `With "${primaryDefinition.term}" and its partner terms under your belt, let's watch them move together step by step to see how "${cleanTitle}" actually works.`,
        kind: 'definitions',
        body: [
          `New subjects often feel harder than they really are simply because of unfamiliar words. Read each word below at your own pace — once these ${keyDefinitions.length} terms click, the rest of "${cleanTitle}" becomes much easier.`,
        ],
        keyTakeaway: `${primaryDefinition.term}: ${primaryDefinition.definition}`,
      },
      {
        stepTag: 'How It Works',
        heading: `Building ${cleanTitle} Step by Step`,
        subtitle:
          'Now that you know the key words, let’s connect them in a clear logical sequence.',
        openingBridge: `Now let's put those definitions into motion. Follow the progression below from the starting foundation through the core principle to the exam-ready outcome.`,
        closingTransition: primaryFormula
          ? `Notice how clean that progression is? Next, we'll translate that exact logic into ${primaryFormula.label} so you can solve exam questions cleanly without guessing.`
          : `Notice how clean that progression is? Next, we'll turn that logic into a reusable visual model and step-by-step recipe you can apply to any prompt.`,
        kind: 'concept',
        body:
          remainingSentences.length > 0
            ? [firstSentence, remainingSentences.join(' ')]
            : [concept.detail],
        teachingPoints: conceptTeachingPoints,
        comprehensionCheck: conceptWarmupCheck,
        connectionNote:
          primaryFormula
            ? `You now have the full intuition! Next, we will turn this exact idea into a simple rule (${primaryFormula.label}).`
            : `You now have the full intuition! Next, we will see how to organize this into a clean model you can reuse.`,
        keyTakeaway: firstSentence,
      },
      {
        stepTag: 'Rules & Models Decoded',
        heading: primaryFormula
          ? `Using ${primaryFormula.label} Without Memorizing Blindly`
          : `How to Model ${parent.title} Step by Step`,
        subtitle:
          'First understand what the rule is trying to tell you, then see it applied in a quick mini-example.',
        openingBridge: primaryFormula
          ? `Every symbol in ${primaryFormula.label} is just shorthand for the mechanism you just traced. Let's read the diagram, decode the rule, and test it on a quick example.`
          : `Let's take the mechanism you just understood and organize it into a visual model and quick mini-application you can reuse on any exam question.`,
        closingTransition: `You now know how the model works on its own — next, let's place closely related cases side by side so you never confuse them under exam pressure.`,
        kind: 'models',
        body: [
          `In plain English, a formula or framework is just a shortcut for the idea you already learned: ${parent.summary}`,
          primaryFormula
            ? `${primaryFormula.label}: ${primaryFormula.expression} — ${primaryFormula.note}`
            : concept.detail,
        ],
        teachingPoints: formulasOrFrameworks.map((f, fIdx) => ({
          heading: `Rule ${fIdx + 1} · How to Read ${f.label}`,
          detail: f.note,
        })),
        keyTakeaway: primaryFormula
          ? `${primaryFormula.label}: ${primaryFormula.expression}`
          : targetChecklist,
      },
      {
        stepTag: 'Spot the Differences',
        heading: comparisonTable.title,
        subtitle:
          'Seeing similar ideas side by side makes it easy to recognize which case you are looking at.',
        openingBridge: `You've built the model and tried a quick example. One of the fastest ways to gain IB marks is spotting which case a question is testing — scan the side-by-side table below.`,
        closingTransition: `Great — you understand the intuition, terms, mechanism, model, and distinctions. Let's finish the teaching arc by upgrading your phrasing to Band 7 markscheme precision.`,
        kind: 'comparison',
        body: [
          `When learning ${parent.title} for the first time, students often mix up closely related cases. Scan this table to see how each one stands apart, then try the quick pattern check below.`,
        ],
        comprehensionCheck: midLessonCheck,
        keyTakeaway:
          tableRow && tableRow.length >= 2
            ? `${tableRow[0]} → ${tableRow.slice(1).join(' · ')}`
            : targetChecklist,
      },
      {
        stepTag: 'From Beginner to Band 7',
        heading: 'Common Beginner Slips & How to Score Full Marks',
        subtitle:
          'Now that you understand the concept, learn the exact phrasing upgrades IB examiners look for.',
        openingBridge: `You've done the real learning — now let's protect your marks. See the subtle slips that cost students easy points, and compare a vague answer with a Band 7 response.`,
        closingTransition: `You've completed the full teaching flow for "${cleanTitle}"! Next, let's put everything together in a guided hands-on walkthrough before testing your recall.`,
        kind: 'precision',
        body: [finalContrast.weak, finalContrast.band7],
        keyTakeaway: targetChecklist,
      },
    ];

    // ── Deep Cause → Mechanism → Outcome Chain + Diagram Reading Pointers + Mini Application ──
    const everydayAnalogy: EverydayAnalogy =
      override?.everydayAnalogy ??
      buildEverydayAnalogy(
        parent.topicId,
        cleanTitle,
        parent.title,
        primaryDefinition.term,
        primaryDefinition.definition
      );

    const examBlueprint: ExamBlueprint =
      override?.examBlueprint ?? buildExamBlueprint(parent.topicId, cleanTitle, targetChecklist);

    const mechanismChain: MechanismStage[] =
      override?.mechanismChain ??
      buildSubjectMechanismChain({
        topicId: parent.topicId,
        cleanTitle,
        primaryTerm: primaryDefinition.term,
        primaryDef: primaryDefinition.definition,
        firstSentence,
        remainingDetail: remainingSentences.join(' '),
        primaryFormula,
        parentSummary: parent.summary,
      });

    const diagramGuidePoints: string[] = override?.diagramGuidePoints ?? [
      `Locate "${primaryDefinition.term}" first — it anchors the starting state or key variable in the model.`,
      primaryFormula
        ? `Trace how ${primaryFormula.label} (${primaryFormula.expression}) connects the inputs to the final result shown.`
        : `Follow the directional flow arrows left-to-right or top-to-bottom to see cause leading directly to effect.`,
      `Before moving on, cover the caption and explain in one sentence how the diagram illustrates ${cleanTitle}.`,
    ];

    const analysisSentences = splitSentences(parent.workedExample.analysis);
    const miniWorkedApplication: MiniWorkedApplication = override?.miniWorkedApplication ?? {
      prompt: parent.workedExample.scenario,
      steps: [
        primaryFormula
          ? `Anchor the prompt using ${primaryDefinition.term} and apply ${primaryFormula.label}: ${primaryFormula.note}`
          : `Anchor the prompt directly to ${primaryDefinition.term}: ${firstSentence}`,
        analysisSentences[0] || parent.workedExample.analysis,
        analysisSentences.length > 1
          ? analysisSentences.slice(1).join(' ')
          : `Check against the IB markscheme standard: ${targetChecklist}`,
      ],
      conclusion:
        analysisSentences.length > 1
          ? analysisSentences[analysisSentences.length - 1]
          : `Markscheme check: ${targetChecklist}`,
    };

    // ── 4-Step Beginner-Friendly Guided IB Worked Walkthrough ──
    const defaultGuidedSteps: GuidedStep[] = [
      {
        label: 'Step 1 · Decode What the Exam Prompt Is Asking',
        markTag: 'Setup & Command Term',
        content: parent.workedExample.scenario,
      },
      {
        label: 'Step 2 · Pick the Exact Rule or Concept From This Lesson',
        markTag: 'Method [M1]',
        content: primaryFormula
          ? `Connect the question back to "${cleanTitle}": ${firstSentence} That tells us to reach for ${primaryFormula.label} (${primaryFormula.expression}) — ${primaryFormula.note}`
          : `Connect the question back to "${cleanTitle}": ${concept.detail}`,
      },
      {
        label: 'Step 3 · Execute the Full Reasoning Step by Step',
        markTag: 'Working & Answer [A1]',
        content: parent.workedExample.analysis,
      },
      {
        label: 'Step 4 · Audit Against the IB Markscheme',
        markTag: 'Band 7 Check',
        content: `Before moving on, verify: "${targetChecklist}" Watch out for this common slip: ${primaryMistake.mistake} Instead, make sure you write: ${primaryMistake.correction}`,
      },
    ];

    // ── Authentic Term & Definition Flashcards (No Question Prompts!) ──
    const builtFlashcards: LessonFlashcard[] = [];
    const seenFronts = new Set<string>();

    const pushCard = (card: LessonFlashcard) => {
      const key = card.front.trim().toLowerCase();
      if (!key || seenFronts.has(key)) return;
      seenFronts.add(key);
      builtFlashcards.push(card);
    };

    // 1. Bespoke override term/definition cards if present
    if (override?.revealCards) {
      override.revealCards.forEach((rc, idx) => {
        pushCard({
          id: `${id}-fc-ov-${idx}`,
          category: 'Definition',
          front: rc.prompt,
          back: rc.answer,
          tip: finalChecklist[idx % finalChecklist.length] || targetChecklist,
        });
      });
    }

    // 2. All core keyDefinitions (Term -> Official IB Definition)
    keyDefinitions.forEach((def, idx) => {
      pushCard({
        id: `${id}-fc-def-${idx}`,
        category: 'Definition',
        front: def.term,
        back: def.definition,
        tip: finalChecklist[idx % finalChecklist.length] || targetChecklist,
      });
    });

    // 3. Key formulas & frameworks (Rule Name -> Expression & Application)
    formulasOrFrameworks.slice(0, 2).forEach((f, idx) => {
      pushCard({
        id: `${id}-fc-form-${idx}`,
        category: 'Formula & Rule',
        front: f.label,
        back: `${f.expression} — ${f.note}`,
        tip: finalChecklist[(idx + 1) % finalChecklist.length] || targetChecklist,
      });
    });

    // 4. Key comparison row distinction (Item -> Key Feature Summary)
    if (tableRow && tableRow.length >= 2) {
      pushCard({
        id: `${id}-fc-comp-0`,
        category: 'Key Distinction',
        front: `${tableRow[0]} (${comparisonTable.title})`,
        back: tableRow
          .slice(1)
          .map((cell, cIdx) => `${comparisonTable.headers[cIdx + 1] ?? 'Detail'}: ${cell}`)
          .join(' · '),
        tip: finalChecklist[2 % finalChecklist.length] || targetChecklist,
      });
    }

    // 5. Core Concept Summary + Band 7 Precision Standard (ensures at least 5 rich cards)
    if (builtFlashcards.length < 5) {
      pushCard({
        id: `${id}-fc-core`,
        category: 'Core Concept',
        front: cleanTitle,
        back: concept.detail,
        tip: targetChecklist,
      });
    }

    if (builtFlashcards.length < 5) {
      pushCard({
        id: `${id}-fc-band7`,
        category: 'Exam Standard',
        front: `Band 7 Standard · ${primaryDefinition.term}`,
        back: finalContrast.band7,
        tip: `Avoid this common pitfall: ${finalContrast.weak}`,
      });
    }

    const lessonFlashcards: LessonFlashcard[] = builtFlashcards.slice(0, 6);

    // ── 3 Authentic IB Content Practice Questions ──
    const pool: LessonQuickCheck[] = pack
      ? [parent.quickCheck, pack.extraQuestions[0], pack.extraQuestions[1]]
      : [parent.quickCheck];

    let practiceQuestions: LessonQuickCheck[];
    if (override?.quickCheck) {
      const others = pool.filter((q) => q.question !== override.quickCheck!.question);
      practiceQuestions = [override.quickCheck, ...others].slice(0, 3);
    } else if (pool.length === 3) {
      const start = microIndex % 3;
      practiceQuestions = [pool[start], pool[(start + 1) % 3], pool[(start + 2) % 3]];
    } else {
      practiceQuestions = pool;
    }

    const revealCards: RevealCard[] =
      override?.revealCards ??
      lessonFlashcards.slice(0, 3).map((fc) => ({
        prompt: fc.front,
        answer: fc.back,
      }));

    return {
      id,
      topicId: parent.topicId,
      subIndex: parent.subIndex,
      microIndex,
      title: cleanTitle,
      hlOnly: concept.hlOnly,
      readTime: override?.readTime ?? '9 min',
      beginnerWelcome,
      hook: hookText,
      everydayAnalogy,
      examBlueprint,
      mechanismChain,
      diagramGuidePoints,
      miniWorkedApplication,
      plainRecap,
      coreExplanation: override?.coreExplanation ?? concept.detail,
      learningObjectives,
      keyDefinitions,
      formulasOrFrameworks,
      comparisonTable,
      commonMistakes,
      siblingConceptLinks,
      teachingSlides,
      lessonFlashcards,
      revealCards,
      interactiveLabId:
        override?.interactiveLabId ??
        (parent.topicId.startsWith('frb-')
          ? 'french-coach'
          : parent.topicId.startsWith('mnb-')
          ? 'mandarin-coach'
          : parent.topicId.startsWith('spb-')
          ? 'spanish-coach'
          : undefined),
      guidedSteps: override?.guidedSteps ?? defaultGuidedSteps,
      band7Contrast: finalContrast,
      markschemeChecklist: finalChecklist,
      quickCheck: practiceQuestions[0],
      practiceQuestions,
    };
  });
}

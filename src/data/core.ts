export type CoreGrade = 'A' | 'B' | 'C' | 'D' | 'E';

export interface TokComponent {
  title: string;
  weight: string;
  length: string;
  structure: string[];
  scoringTip: string;
}

export interface EeCriterion {
  id: string;
  code: string;
  title: string;
  maxMarks: number;
  guidance: string;
}

export interface CasOutcome {
  id: string;
  code: string;
  title: string;
  description: string;
}

export const TOK_AOKS = [
  {
    name: 'History',
    centralTension: 'How do historians reconstruct an unobservable past using incomplete, biased primary evidence?',
  },
  {
    name: 'The Human Sciences',
    centralTension: 'Can models in economics, psychology, and sociology predict human behavior reliably despite observer effects?',
  },
  {
    name: 'The Natural Sciences',
    centralTension: 'How do falsification, peer review, and paradigm shifts distinguish scientific knowledge from belief?',
  },
  {
    name: 'The Arts',
    centralTension: 'Does artistic knowledge communicate emotional and ethical truth that propositional language cannot capture?',
  },
  {
    name: 'Mathematics',
    centralTension: 'Is mathematical truth discovered in nature or invented inside formal axiomatic systems?',
  },
];

export const TOK_KEY_CONCEPTS = [
  'Evidence',
  'Certainty',
  'Truth',
  'Interpretation',
  'Power',
  'Justification',
  'Explanation',
  'Objectivity',
  'Perspective',
  'Culture',
  'Values',
  'Responsibility',
];

export const TOK_OPTIONAL_THEMES = [
  'Knowledge and Technology',
  'Knowledge and Language',
  'Knowledge and Politics',
  'Knowledge and Religion',
  'Knowledge and Indigenous Societies',
];

export const TOK_COMPONENTS: TokComponent[] = [
  {
    title: 'TOK Exhibition (Internal Assessment)',
    weight: '33% of TOK grade',
    length: '950 words max · 3 real-world objects',
    structure: [
      'Select 1 of the 35 official IA prompts (never modify the wording).',
      'Choose 3 specific, dated, real-world objects — avoid generic stock images.',
      'Dedicate ~300 words per object: identify its specific real-world context and explain explicitly how it manifests the prompt.',
    ],
    scoringTip: 'Strong exhibitions select three objects that reveal distinct, nuanced dimensions of the prompt rather than repeating the same point three times.',
  },
  {
    title: 'TOK Essay (External Assessment)',
    weight: '67% of TOK grade',
    length: '1,600 words max · 1 of 6 prescribed titles',
    structure: [
      'Unpack the key terms and underlying knowledge assumptions of the Prescribed Title.',
      'Explore two Areas of Knowledge (AOKs) in depth using claims, counterclaims, and real-world examples.',
      'Conclude by weighing implications for the knower without collapsing into vague relativism.',
    ],
    scoringTip: 'Keep every paragraph tethered directly to the Prescribed Title; avoid turning the essay into a descriptive subject report.',
  },
];

export const EE_CRITERIA: EeCriterion[] = [
  {
    id: 'ee-a',
    code: 'Criterion A',
    title: 'Focus and Method',
    maxMarks: 6,
    guidance: 'Sharp, feasible Research Question, clear scope, and justified subject-specific methodology.',
  },
  {
    id: 'ee-b',
    code: 'Criterion B',
    title: 'Knowledge and Understanding',
    maxMarks: 6,
    guidance: 'Accurate domain terminology, academic context, and well-selected scholarly sources.',
  },
  {
    id: 'ee-c',
    code: 'Criterion C',
    title: 'Critical Thinking',
    maxMarks: 12,
    guidance: 'Sustained research-driven analysis, evaluation of evidence, counter-arguments, and reasoned conclusion.',
  },
  {
    id: 'ee-d',
    code: 'Criterion D',
    title: 'Presentation',
    maxMarks: 4,
    guidance: 'Clean academic layout, consistent citations, labeled figures/tables, and adherence to the 4,000-word limit.',
  },
  {
    id: 'ee-e',
    code: 'Criterion E',
    title: 'Engagement (RPPF)',
    maxMarks: 6,
    guidance: 'Three mandatory reflections (max 500 words total) showing intellectual initiative and decision-making.',
  },
];

export const EE_MILESTONES = [
  { id: 'ee-m1', label: 'Select subject & narrow Research Question to a testable, focused scope' },
  { id: 'ee-m2', label: 'Complete Initial Reflection (RPPF #1) with supervisor (~150 words)' },
  { id: 'ee-m3', label: 'Compile annotated academic bibliography & collect primary/secondary data' },
  { id: 'ee-m4', label: 'Complete Interim Reflection (RPPF #2) documenting methodological pivots (~175 words)' },
  { id: 'ee-m5', label: 'Submit complete 4,000-word draft for single formal supervisor review' },
  { id: 'ee-m6', label: 'Audit citations, word count (<= 4,000), and complete Viva Voce / Final Reflection (RPPF #3)' },
];

export const CAS_OUTCOMES: CasOutcome[] = [
  {
    id: 'cas-1',
    code: 'LO1',
    title: 'Identify own strengths and develop areas for growth',
    description: 'Reflect honestly on personal capabilities and pursue experiences that stretch weaker skills.',
  },
  {
    id: 'cas-2',
    code: 'LO2',
    title: 'Demonstrate that challenges have been undertaken',
    description: 'Step outside familiar routines to acquire new creative, physical, or organizational skills.',
  },
  {
    id: 'cas-3',
    code: 'LO3',
    title: 'Initiate and plan a CAS experience',
    description: 'Design timelines, objectives, and logistics independently or with peers.',
  },
  {
    id: 'cas-4',
    code: 'LO4',
    title: 'Show commitment to and perseverance in CAS experiences',
    description: 'Sustain regular engagement over months rather than one-off isolated events.',
  },
  {
    id: 'cas-5',
    code: 'LO5',
    title: 'Demonstrate skills and recognize benefits of working collaboratively',
    description: 'Share responsibility, negotiate roles, and contribute reliably to a team (mandatory in CAS Project).',
  },
  {
    id: 'cas-6',
    code: 'LO6',
    title: 'Demonstrate engagement with issues of global significance',
    description: 'Connect local action to broader environmental, civic, health, or educational challenges.',
  },
  {
    id: 'cas-7',
    code: 'LO7',
    title: 'Recognize and consider the ethics of choices and actions',
    description: 'Evaluate real community impact, consent, and reciprocity in service work.',
  },
];

// Official IB Diploma Points Matrix (TOK x Extended Essay)
// Returns 0, 1, 2, 3, or null for Failing Condition (E in either TOK or EE)
export const CORE_GRADES: CoreGrade[] = ['A', 'B', 'C', 'D', 'E'];

export function getCoreBonusPoints(tok: CoreGrade, ee: CoreGrade): number | null {
  if (tok === 'E' || ee === 'E') {
    return null; // Failing condition
  }
  const matrix: Record<Exclude<CoreGrade, 'E'>, Record<Exclude<CoreGrade, 'E'>, number>> = {
    A: { A: 3, B: 3, C: 2, D: 2 },
    B: { A: 3, B: 2, C: 2, D: 1 },
    C: { A: 2, B: 2, C: 1, D: 0 },
    D: { A: 2, B: 1, C: 0, D: 0 },
  };
  return matrix[tok][ee];
}

export function getEeGradeFromMarks(total: number): CoreGrade {
  if (total >= 27) return 'A';
  if (total >= 21) return 'B';
  if (total >= 14) return 'C';
  if (total >= 7) return 'D';
  return 'E';
}

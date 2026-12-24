import type { LessonQuickCheck } from './lessonTypes';

export interface DojoFormulaOrFramework {
  label: string;
  expression: string;
  note: string;
}

export interface DojoComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface DojoExamMistake {
  mistake: string;
  correction: string;
}

export interface DojoSubtopicPack {
  learningObjectives: string[];
  keyDefinitions: { term: string; definition: string }[];
  formulasOrFrameworks: DojoFormulaOrFramework[];
  comparisonTable: DojoComparisonTable;
  commonMistakes: DojoExamMistake[];
  extraQuestions: [LessonQuickCheck, LessonQuickCheck];
}

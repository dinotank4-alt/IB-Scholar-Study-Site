import { LESSONS_GROUP_1_TO_3 } from './lessonsGroup1to3';
import { LESSONS_ECONOMICS } from './lessonsEconomics';
import { LESSONS_BUSINESS } from './lessonsBusiness';
import { LESSONS_BIOLOGY } from './lessonsBiology';
import { LESSONS_CHEMISTRY } from './lessonsChemistry';
import { LESSONS_PHYSICS } from './lessonsPhysics';
import { LESSONS_MATH_AA } from './lessonsMathAA';
import { LESSONS_VISUAL_ARTS } from './lessonsVisualArts';
import type { SubtopicLesson } from './lessonTypes';
import { buildNestedLessonsForSubtopic, type NestedMicroLesson } from './nestedLessons';

export type { SubtopicLesson, LessonConcept, LessonQuickCheck } from './lessonTypes';
export type {
  NestedMicroLesson,
  RevealCard,
  GuidedStep,
  TeachingSlide,
  LessonFlashcard,
} from './nestedLessons';

export const SUBTOPIC_LESSONS: Record<string, SubtopicLesson> = {
  ...LESSONS_GROUP_1_TO_3,
  ...LESSONS_ECONOMICS,
  ...LESSONS_BUSINESS,
  ...LESSONS_BIOLOGY,
  ...LESSONS_CHEMISTRY,
  ...LESSONS_PHYSICS,
  ...LESSONS_MATH_AA,
  ...LESSONS_VISUAL_ARTS,
};

export function getSubtopicLessonId(topicId: string, subIndex: number): string {
  return `${topicId}-${subIndex}`;
}

export function getSubtopicLesson(topicId: string, subIndex: number): SubtopicLesson | undefined {
  return SUBTOPIC_LESSONS[getSubtopicLessonId(topicId, subIndex)];
}

const NESTED_CACHE: Record<string, NestedMicroLesson[]> = {};
const NESTED_BY_ID: Record<string, NestedMicroLesson> = {};

for (const [subKey, parentLesson] of Object.entries(SUBTOPIC_LESSONS)) {
  const nested = buildNestedLessonsForSubtopic(parentLesson);
  NESTED_CACHE[subKey] = nested;
  for (const item of nested) {
    NESTED_BY_ID[item.id] = item;
  }
}

export function getNestedLessonsForSubtopic(
  topicId: string,
  subIndex: number
): NestedMicroLesson[] {
  return NESTED_CACHE[getSubtopicLessonId(topicId, subIndex)] ?? [];
}

export function getNestedLesson(
  topicId: string,
  subIndex: number,
  microIndex: number
): NestedMicroLesson | undefined {
  return NESTED_BY_ID[`${topicId}-${subIndex}-${microIndex}`];
}

export const TOTAL_NESTED_LESSONS_COUNT = Object.keys(NESTED_BY_ID).length;
export const TOTAL_LESSONS_COUNT = TOTAL_NESTED_LESSONS_COUNT;

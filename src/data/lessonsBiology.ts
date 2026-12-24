import type { SubtopicLesson } from './lessonTypes';
import { LESSONS_BIOLOGY_A_TO_B } from './lessonsBiologyAtoB';
import { LESSONS_BIOLOGY_C_TO_D } from './lessonsBiologyCtoD';

/**
 * Complete IBDP Biology (First Assessment 2025) Syllabus Lessons
 * 4 Themes (A–D) · 40 Official Sections (A1.1–D4.3) · 238 HL Subtopics
 */
export const LESSONS_BIOLOGY: Record<string, SubtopicLesson> = {
  ...LESSONS_BIOLOGY_A_TO_B,
  ...LESSONS_BIOLOGY_C_TO_D,
};

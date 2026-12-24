import type { SubtopicLesson } from './lessonTypes';
import { LESSONS_LANGUAGES } from './lessonsLanguages';
import { LESSONS_HUMANITIES } from './lessonsHumanities';

export const LESSONS_GROUP_1_TO_3: Record<string, SubtopicLesson> = {
  ...LESSONS_LANGUAGES,
  ...LESSONS_HUMANITIES,
};

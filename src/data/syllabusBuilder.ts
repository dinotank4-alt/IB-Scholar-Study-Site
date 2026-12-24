import type { LessonConcept, LessonQuickCheck, SubtopicLesson } from './lessonTypes';

export interface CompactMicroSpec {
  /** Official IB syllabus subtopic code + concise title (e.g. "A1.1.1 Water as the medium for life") */
  heading: string;
  /** Substantive first-principles teaching explanation (2-3 clear sentences) */
  detail: string;
  /** Marks HL-only syllabus statements so SL students only see SL subtopics */
  hlOnly?: boolean;
}

export interface CompactSectionSpec {
  topicId: string;
  subIndex: number;
  title: string;
  readTime?: string;
  summary: string;
  concepts: CompactMicroSpec[];
  workedExample: {
    scenario: string;
    analysis: string;
  };
  markschemeChecklist: string[];
  quickCheck: LessonQuickCheck;
}

/**
 * Converts concise, syllabus-accurate IBDP section definitions into full SubtopicLesson objects
 * consumed by buildNestedLessonsForSubtopic() across the Lesson Studio and Syllabus Explorer.
 */
export function buildSubtopicLessonMap(specs: CompactSectionSpec[]): Record<string, SubtopicLesson> {
  const map: Record<string, SubtopicLesson> = {};

  for (const spec of specs) {
    const id = `${spec.topicId}-${spec.subIndex}`;
    const coreConcepts: LessonConcept[] = spec.concepts.map((c) => ({
      heading: c.heading,
      detail: c.detail,
      ...(c.hlOnly ? { hlOnly: true } : {}),
    }));

    map[id] = {
      id,
      topicId: spec.topicId,
      subIndex: spec.subIndex,
      title: spec.title,
      readTime: spec.readTime ?? `${Math.max(5, Math.min(12, spec.concepts.length + 3))} min`,
      summary: spec.summary,
      coreConcepts,
      workedExample: spec.workedExample,
      markschemeChecklist: spec.markschemeChecklist,
      quickCheck: spec.quickCheck,
    };
  }

  return map;
}

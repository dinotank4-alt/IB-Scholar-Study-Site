export interface LessonConcept {
  heading: string;
  detail: string;
  hlOnly?: boolean;
}

export interface LessonQuickCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SubtopicLesson {
  id: string;
  topicId: string;
  subIndex: number;
  title: string;
  readTime: string;
  summary: string;
  coreConcepts: LessonConcept[];
  workedExample: {
    scenario: string;
    analysis: string;
  };
  markschemeChecklist: string[];
  quickCheck: LessonQuickCheck;
}

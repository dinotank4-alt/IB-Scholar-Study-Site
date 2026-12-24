import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Flame,
  GitBranch,
  Headphones,
  HelpCircle,
  Home,
  Layers,
  Lightbulb,
  List,
  MessageCircle,
  MessageSquareQuote,
  PenLine,
  Play,
  PlayCircle,
  Puzzle,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Target,
  Timer,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { getNestedLessonsForSubtopic, type NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import {
  XP_REWARDS,
  getRankForXp,
  type BadgeDefinition,
  type GamificationState,
} from '../lib/gamification';
import {
  DEFAULT_STUDY_PREFERENCES,
  type StudyPreferences,
} from '../lib/preferences';
import { InteractiveConceptLab } from './InteractiveConceptLab';
import {
  FillInBlankDrill,
  MatchPairsGame,
  TrueFalseSprint,
  buildSubtopicFillBlanks,
  buildSubtopicMatchPairs,
  buildSubtopicTrueFalse,
} from './InteractiveStudyModes';
import { LessonDiagram } from './LessonDiagram';
import { LanguageLearningCoach } from './LanguageLearningCoach';
import { SubtopicCheatsheet } from './SubtopicCheatsheet';
import { SubtopicBlurting } from './SubtopicBlurting';
import { SubtopicTextbook } from './SubtopicTextbook';
import { SubtopicVideos } from './SubtopicVideos';
import { SubtopicMindMap } from './SubtopicMindMap';
import { SubtopicAudioPodcast } from './SubtopicAudioPodcast';
import { SubtopicFeynmanStudio } from './SubtopicFeynmanStudio';
import { SubtopicWrittenExam } from './SubtopicWrittenExam';
import { SubtopicExamBlitz } from './SubtopicExamBlitz';
import { getSpeechLangForTopic, speakTargetLanguage } from '../data/languageLessonTools';

export interface LessonNavTarget {
  topicId: string;
  subIndex: number;
  microIndex: number;
  title: string;
  parentSubtopicTitle: string;
}

export interface SiblingLessonItem {
  microIndex: number;
  id: string;
  title: string;
  isCompleted: boolean;
  hasLab: boolean;
  hlOnly?: boolean;
}

export interface LessonXpAwardPayload {
  xpDelta: number;
  lessonCompleted?: boolean;
  questionCorrect?: boolean;
  perfectQuiz?: boolean;
  comboAchieved?: number;
}

export type SubtopicStudyMode =
  | 'hub'
  | 'lesson'
  | 'textbook'
  | 'videos'
  | 'mindmap'
  | 'podcast'
  | 'walkthrough'
  | 'cheatsheet'
  | 'blurting'
  | 'feynman'
  | 'written-exam'
  | 'blitz'
  | 'notes'
  | 'flashcards'
  | 'quiz'
  | 'match'
  | 'fill-blank'
  | 'true-false'
  | 'lab';

interface SubtopicLessonReaderProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  unitTitle: string;
  parentSubtopicTitle: string;
  isHlOnly?: boolean;
  lesson: NestedMicroLesson;
  initialMode?: SubtopicStudyMode;
  siblingLessons: SiblingLessonItem[];
  lessonPosition: number;
  totalCourseLessons: number;
  completedCourseLessonsCount: number;
  isCompleted: boolean;
  gamification: GamificationState;
  preferences?: StudyPreferences;
  onAwardXp: (payload: LessonXpAwardPayload) => BadgeDefinition[];
  onMarkComplete: () => void;
  onToggleComplete: () => void;
  onBackToSyllabus: () => void;
  prevLesson: LessonNavTarget | null;
  nextLesson: LessonNavTarget | null;
  onSelectLesson: (
    topicId: string,
    subIndex: number,
    microIndex: number,
    mode?: SubtopicStudyMode
  ) => void;
  onAskTutor?: (prefillPrompt: string, stageTitle?: string) => void;
}

type LessonPhase = 'Learn' | 'Flashcards' | 'Questions' | 'Complete';

interface LessonStepDef {
  id: string;
  phase: LessonPhase;
  shortLabel: string;
  title: string;
  kind: 'teach' | 'lab' | 'walkthrough' | 'flashcards' | 'question' | 'complete';
  index?: number;
}

interface TeachingBite {
  id: string;
  label: string;
  content: ReactNode;
}

export function SubtopicLessonReader({
  subjectId,
  subjectName,
  level,
  unitCode,
  unitTitle,
  parentSubtopicTitle,
  isHlOnly,
  lesson,
  initialMode = 'hub',
  siblingLessons,
  lessonPosition,
  totalCourseLessons,
  completedCourseLessonsCount,
  isCompleted,
  gamification,
  preferences = DEFAULT_STUDY_PREFERENCES,
  onAwardXp,
  onMarkComplete,
  onToggleComplete,
  onBackToSyllabus,
  prevLesson,
  nextLesson,
  onSelectLesson,
  onAskTutor,
}: SubtopicLessonReaderProps) {
  const steps: LessonStepDef[] = useMemo(() => {
    const list: LessonStepDef[] = [];

    // Phase 1: Teach ALL Content Step by Step (6 granular teaching steps, fed bite by bite)
    lesson.teachingSlides.forEach((slide, idx) => {
      list.push({
        id: `teach-${idx}`,
        phase: 'Learn',
        shortLabel: slide.stepTag,
        title: slide.heading,
        kind: 'teach',
        index: idx,
      });
    });

    if (lesson.interactiveLabId) {
      list.push({
        id: 'lab',
        phase: 'Learn',
        shortLabel: 'Live Lab',
        title: 'Interactive Concept Lab',
        kind: 'lab',
      });
    }

    list.push({
      id: 'walkthrough',
      phase: 'Learn',
      shortLabel: 'Worked Example',
      title: 'Guided IB Worked Walkthrough',
      kind: 'walkthrough',
    });

    // Phase 2: In-Lesson Interactive Flashcards (AFTER content is taught)
    list.push({
      id: 'flashcards',
      phase: 'Flashcards',
      shortLabel: 'Flashcards',
      title: `Flashcard Recall Deck (${lesson.lessonFlashcards.length} Cards)`,
      kind: 'flashcards',
    });

    // Phase 3: Multi-Question Practice Check (AFTER teaching & flashcards)
    lesson.practiceQuestions.forEach((_, idx) => {
      list.push({
        id: `question-${idx}`,
        phase: 'Questions',
        shortLabel: `Question ${idx + 1}`,
        title: `Practice Question ${idx + 1} of ${lesson.practiceQuestions.length}`,
        kind: 'question',
        index: idx,
      });
    });

    // Phase 4: Completion Summary
    list.push({
      id: 'complete',
      phase: 'Complete',
      shortLabel: 'Complete',
      title: 'Lesson Complete',
      kind: 'complete',
    });

    return list;
  }, [
    lesson.teachingSlides,
    lesson.interactiveLabId,
    lesson.lessonFlashcards.length,
    lesson.practiceQuestions,
  ]);

  const resolveStepIndexForMode = useCallback(
    (mode: SubtopicStudyMode): number => {
      if (mode === 'walkthrough') {
        const idx = steps.findIndex((s) => s.kind === 'walkthrough');
        return idx >= 0 ? idx : 0;
      }
      if (mode === 'flashcards') {
        const idx = steps.findIndex((s) => s.kind === 'flashcards');
        return idx >= 0 ? idx : 0;
      }
      if (mode === 'quiz') {
        const idx = steps.findIndex((s) => s.kind === 'question');
        return idx >= 0 ? idx : 0;
      }
      if (mode === 'lab') {
        const idx = steps.findIndex((s) => s.kind === 'lab');
        return idx >= 0 ? idx : 0;
      }
      return 0;
    },
    [steps]
  );

  type ExtraDrillMode = 'match' | 'fill-blank' | 'true-false';
  const isExtraDrill = (mode: SubtopicStudyMode): mode is ExtraDrillMode =>
    mode === 'match' || mode === 'fill-blank' || mode === 'true-false';

  type StandaloneStudyMode =
    | 'cheatsheet'
    | 'notes'
    | 'textbook'
    | 'videos'
    | 'mindmap'
    | 'podcast'
    | 'blurting'
    | 'feynman'
    | 'written-exam'
    | 'blitz';
  const isStandaloneStudyMode = (mode: SubtopicStudyMode): mode is StandaloneStudyMode =>
    mode === 'cheatsheet' ||
    mode === 'notes' ||
    mode === 'textbook' ||
    mode === 'videos' ||
    mode === 'mindmap' ||
    mode === 'podcast' ||
    mode === 'blurting' ||
    mode === 'feynman' ||
    mode === 'written-exam' ||
    mode === 'blitz';

  const [hubMode, setHubMode] = useState<boolean>(initialMode === 'hub');
  const [standaloneMode, setStandaloneMode] = useState<StandaloneStudyMode | null>(
    isStandaloneStudyMode(initialMode) ? initialMode : null
  );
  const [extraDrillMode, setExtraDrillMode] = useState<ExtraDrillMode | null>(
    isExtraDrill(initialMode) ? initialMode : null
  );
  const [stepIndex, setStepIndex] = useState<number>(() => resolveStepIndexForMode(initialMode));
  const [outlineOpen, setOutlineOpen] = useState(false);

  const fullSiblingMicroLessons = useMemo(
    () =>
      getNestedLessonsForSubtopic(lesson.topicId, lesson.subIndex).filter((m) =>
        level === 'HL' ? true : !m.hlOnly
      ),
    [lesson.topicId, lesson.subIndex, level]
  );

  // Smooth continuous Flow Mode by default; optional Focus Mode reveals one point at a time
  const [focusPacingMode, setFocusPacingMode] = useState<boolean>(false);
  // Bite-by-bite progressive reveal map per teaching slide index (1-based count, used in Focus Mode)
  const [revealedBitesBySlide, setRevealedBitesBySlide] = useState<Record<number, number>>({});

  // Walkthrough progressive state
  const [revealedStepsCount, setRevealedStepsCount] = useState<number>(
    preferences.autoRevealWorkedSteps ? lesson.guidedSteps.length : 1
  );

  // Interactive teaching aids inside Phase 1 steps
  const [vocabSelfTest, setVocabSelfTest] = useState(false);
  const [revealedVocabTerms, setRevealedVocabTerms] = useState<Record<string, boolean>>({});
  const [conceptCheckRevealed, setConceptCheckRevealed] = useState(false);
  const [midCheckRevealed, setMidCheckRevealed] = useState(false);
  const [showSimpleSummary, setShowSimpleSummary] = useState(false);
  const [checkedMarkscheme, setCheckedMarkscheme] = useState<Record<number, boolean>>({});
  const [shownQuestionHints, setShownQuestionHints] = useState<Record<number, boolean>>({});

  // In-lesson flashcard state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [flashcardDefFirst, setFlashcardDefFirst] = useState(false);
  const [flashcardRatings, setFlashcardRatings] = useState<Record<string, 'again' | 'got-it'>>({});

  // Multi-question quiz state (questionIndex -> selectedOptionIndex)
  const [quizSelections, setQuizSelections] = useState<Record<number, number>>({});
  const [questionXpAwarded, setQuestionXpAwarded] = useState<Record<number, number>>({});

  // Lesson-level gamification session tracking (prevents double-claiming on back/forward)
  const [sessionXp, setSessionXp] = useState(0);
  const [xpBreakdown, setXpBreakdown] = useState({
    teaching: 0,
    flashcards: 0,
    questions: 0,
    completionBonus: 0,
    perfectBonus: 0,
  });
  const [combo, setCombo] = useState(0);
  const [bestLessonCombo, setBestLessonCombo] = useState(0);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<BadgeDefinition[]>([]);

  const awardedStepsRef = useRef<Set<string>>(new Set());
  const awardedCardsRef = useRef<Set<string>>(new Set());
  const awardedQuestionsRef = useRef<Set<number>>(new Set());
  const awardedDrillsRef = useRef<Set<string>>(new Set());
  const completionAwardedRef = useRef<boolean>(false);
  const latestBiteRef = useRef<HTMLDivElement | null>(null);

  const matchPairs = useMemo(() => buildSubtopicMatchPairs(lesson), [lesson]);
  const fillBlanks = useMemo(() => buildSubtopicFillBlanks(lesson), [lesson]);
  const trueFalseItems = useMemo(() => buildSubtopicTrueFalse(lesson), [lesson]);

  // Reset internal lesson state whenever switching lessons or requested study mode
  useEffect(() => {
    setHubMode(initialMode === 'hub');
    setStandaloneMode(isStandaloneStudyMode(initialMode) ? initialMode : null);
    setExtraDrillMode(isExtraDrill(initialMode) ? initialMode : null);
    setStepIndex(resolveStepIndexForMode(initialMode));
    setOutlineOpen(false);
    setRevealedBitesBySlide({});
    setRevealedStepsCount(preferences.autoRevealWorkedSteps ? lesson.guidedSteps.length : 1);
    setVocabSelfTest(false);
    setRevealedVocabTerms({});
    setConceptCheckRevealed(false);
    setMidCheckRevealed(false);
    setShowSimpleSummary(false);
    setCheckedMarkscheme({});
    setShownQuestionHints({});
    setFlashcardIndex(0);
    setFlashcardFlipped(false);
    setFlashcardDefFirst(false);
    setFlashcardRatings({});
    setQuizSelections({});
    setQuestionXpAwarded({});
    setSessionXp(0);
    setXpBreakdown({
      teaching: 0,
      flashcards: 0,
      questions: 0,
      completionBonus: 0,
      perfectBonus: 0,
    });
    setCombo(0);
    setBestLessonCombo(0);
    setNewlyUnlockedBadges([]);
    awardedStepsRef.current = new Set();
    awardedCardsRef.current = new Set();
    awardedQuestionsRef.current = new Set();
    awardedDrillsRef.current = new Set();
    completionAwardedRef.current = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [
    lesson.id,
    lesson.guidedSteps.length,
    preferences.autoRevealWorkedSteps,
    initialMode,
    resolveStepIndexForMode,
  ]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stepIndex, standaloneMode, hubMode, extraDrillMode]);

  const currentStep = steps[stepIndex] ?? steps[0];
  const learningStepsCount = steps.length - 1;
  const isCompleteScreen =
    !hubMode && !standaloneMode && !extraDrillMode && currentStep.kind === 'complete';
  const isLastInteractiveStep = stepIndex === learningStepsCount - 1;

  const activeStudyMode: SubtopicStudyMode = hubMode
    ? 'hub'
    : standaloneMode
    ? standaloneMode
    : extraDrillMode
    ? extraDrillMode
    : currentStep.kind === 'walkthrough'
    ? 'walkthrough'
    : currentStep.kind === 'flashcards'
    ? 'flashcards'
    : currentStep.kind === 'question'
    ? 'quiz'
    : currentStep.kind === 'lab'
    ? 'lab'
    : 'lesson';

  const handleSelectStudyMode = useCallback(
    (mode: SubtopicStudyMode) => {
      if (mode === 'hub') {
        setHubMode(true);
        setStandaloneMode(null);
        setExtraDrillMode(null);
        return;
      }
      setHubMode(false);
      if (isStandaloneStudyMode(mode)) {
        setStandaloneMode(mode);
        setExtraDrillMode(null);
        return;
      }
      if (isExtraDrill(mode)) {
        setStandaloneMode(null);
        setExtraDrillMode(mode);
        return;
      }
      setStandaloneMode(null);
      setExtraDrillMode(null);
      setStepIndex(resolveStepIndexForMode(mode));
    },
    [resolveStepIndexForMode]
  );

  const isSpacious = preferences.readingDensity === 'spacious';
  const bodyTextClass = isSpacious
    ? 'text-base sm:text-lg leading-loose'
    : 'text-sm sm:text-base leading-relaxed';

  // Computed metrics for flashcards & quiz
  const totalFlashcards = lesson.lessonFlashcards.length;
  const currentFlashcard = lesson.lessonFlashcards[flashcardIndex] ?? lesson.lessonFlashcards[0];
  const masteredFlashcardsCount = lesson.lessonFlashcards.filter(
    (fc) => flashcardRatings[fc.id] === 'got-it'
  ).length;
  const reviewedFlashcardsCount = Object.keys(flashcardRatings).length;

  const totalQuestions = lesson.practiceQuestions.length;
  const answeredQuestionsCount = Object.keys(quizSelections).length;
  const correctQuestionsCount = lesson.practiceQuestions.filter(
    (q, idx) => quizSelections[idx] === q.correctIndex
  ).length;

  const theme = getSubjectTheme(subjectId);

  // Build ordered bite-sized chunks for the currently active teaching slide
  const currentTeachingBites: TeachingBite[] = useMemo(() => {
    if (currentStep.kind !== 'teach' || currentStep.index === undefined) return [];
    const slideIdx = currentStep.index;
    const slide = lesson.teachingSlides[slideIdx];
    if (!slide) return [];

    const bites: TeachingBite[] = [];

    if (slide.kind === 'objectives') {
      bites.push({
        id: 'obj-welcome',
        label: 'Start From Zero (Plain English)',
        content: (
          <div className="space-y-3">
            <p className={`text-xs font-bold ${theme.textAccent}`}>
              No Prior Background Needed · First-Time Introduction
            </p>
            <div className="p-4 rounded-2xl bg-indigo-50/75 border border-indigo-200/80">
              <p className="text-xs font-bold text-indigo-950">Starting From Zero</p>
              <p className="mt-1 text-sm text-slate-800 leading-relaxed">{lesson.beginnerWelcome}</p>
            </div>
          </div>
        ),
      });

      bites.push({
        id: 'obj-analogy',
        label: 'Everyday Mental Model & Real-World Picture',
        content: (
          <div className="space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/75 border border-amber-200/90 space-y-2">
              <p className="text-xs font-bold text-amber-800 inline-flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                Everyday Analogy · {lesson.everydayAnalogy.title}
              </p>
              <p className={`text-slate-800 ${bodyTextClass}`}>{lesson.everydayAnalogy.scenario}</p>
              <p className="text-xs sm:text-sm font-semibold text-amber-950 pt-2 border-t border-amber-200/70 leading-relaxed">
                How it connects: {lesson.everydayAnalogy.connection}
              </p>
            </div>

            <div className="px-1">
              <p className="text-xs font-bold text-slate-500">Why It Shows Up in Real Life</p>
              <p className={`mt-1.5 text-slate-800 ${bodyTextClass}`}>{lesson.hook}</p>
            </div>
          </div>
        ),
      });

      bites.push({
        id: 'obj-exam-blueprint',
        label: 'How IB Examiners Test This',
        content: (
          <div className="space-y-3.5">
            <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200/80 space-y-2.5">
              <p className="text-xs font-bold text-indigo-700">Where You’ll See It on IB Exams</p>
              <p className="text-sm font-bold text-slate-900">{lesson.examBlueprint.papers}</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">Typical Command Terms: </span>
                {lesson.examBlueprint.commonCommandTerms.join(' · ')}
              </p>
              <p className="text-xs sm:text-sm text-slate-800 pt-2 border-t border-indigo-200/70 leading-relaxed">
                <span className="font-bold text-indigo-900">What Earns Full Marks: </span>
                {lesson.examBlueprint.whatExaminersReward}
              </p>
            </div>
          </div>
        ),
      });

      bites.push({
        id: 'obj-targets',
        label: 'What You Will Master By the End',
        content: (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold text-slate-800 inline-flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-indigo-600" />
                Learning Objectives for {lesson.title}
              </p>
              <ol className="mt-3 space-y-2.5">
                {lesson.learningObjectives.map((obj, oIdx) => (
                  <li
                    key={obj}
                    className="text-sm sm:text-base text-slate-800 leading-relaxed flex items-baseline gap-3"
                  >
                    <span className="dojo-keycap w-6 h-6 text-[11px] shrink-0 tabular-nums">
                      {oIdx + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-500 mb-2.5">
                Your Complete Learning Path (+{XP_REWARDS.lessonComplete} XP on Completion)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="block font-bold text-slate-900">1. Key Words &amp; Deep Mechanism</span>
                  <span className="text-slate-600 mt-0.5 block">
                    Decode terms first, then trace cause → mechanism → outcome with diagrams
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="block font-bold text-slate-900">
                    2. Guided IB Walkthrough ({lesson.guidedSteps.length} Steps
                    {lesson.interactiveLabId ? ' + Lab' : ''})
                  </span>
                  <span className="text-slate-600 mt-0.5 block">
                    See exact markscheme steps [M1]/[A1] solved slowly before trying solo
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="block font-bold text-slate-900">
                    3. {totalFlashcards} Term &amp; Definition Cards
                  </span>
                  <span className="text-slate-600 mt-0.5 block">
                    Lock in exact IB wording with active recall (+{XP_REWARDS.lessonFlashcard} XP each)
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="block font-bold text-slate-900">
                    4. {totalQuestions} IB Practice Questions
                  </span>
                  <span className="text-slate-600 mt-0.5 block">
                    Test understanding with optional hints and detailed step-by-step explanations
                  </span>
                </div>
              </div>
            </div>
          </div>
        ),
      });
    } else if (slide.kind === 'concept') {
      // 1. Structured Cause -> Core Mechanism -> Key Outcome Flow
      bites.push({
        id: 'concept-mechanism-chain',
        label: 'How It Works: Cause → Mechanism → Outcome',
        content: (
          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-500">
              Follow the logical chain — IB examiners award marks when you link all three links cleanly:
            </p>
            <div className="grid grid-cols-1 gap-3">
              {lesson.mechanismChain.map((stage, sIdx) => (
                <div
                  key={stage.phase}
                  className={`p-4 rounded-xl border ${
                    sIdx === 0
                      ? 'bg-sky-50/70 border-sky-200/80'
                      : sIdx === 1
                      ? 'bg-indigo-50/65 border-indigo-200/80'
                      : 'bg-emerald-50/65 border-emerald-200/80'
                  }`}
                >
                  <p
                    className={`text-xs font-bold ${
                      sIdx === 0
                        ? 'text-sky-700'
                        : sIdx === 1
                        ? 'text-indigo-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {stage.phase} · {stage.title}
                  </p>
                  <p className={`mt-1.5 text-slate-800 ${bodyTextClass}`}>{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        ),
      });

      // 2. Visual Diagram + Guided "What to Look For" Reading Pointers
      bites.push({
        id: 'concept-diagram',
        label: 'Visual Concept Diagram & Guided Reading',
        content: (
          <div className="space-y-4">
            <LessonDiagram
              subjectId={subjectId}
              topicId={lesson.topicId}
              lessonTitle={lesson.title}
            />

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <p className="text-xs font-bold text-slate-900">
                3 Things to Notice in This Diagram
              </p>
              <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {lesson.diagramGuidePoints.map((pt, idx) => (
                  <li key={pt} className="flex items-baseline gap-2.5">
                    <span className="dojo-keycap w-5 h-5 text-[10px] shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50/75 border border-indigo-200/80">
              <p className="text-xs font-bold text-indigo-950">Picture It Before Memorizing</p>
              <p className="mt-1 text-sm text-slate-800 leading-relaxed">
                Trace each arrow in the diagram above and explain {lesson.title} aloud in one
                sentence — visual memory sticks far longer than raw text!
              </p>
            </div>
          </div>
        ),
      });

      // 3. Detailed Deep-Dive Teaching Points (if extra nuance beyond mechanism)
      if (slide.teachingPoints && slide.teachingPoints.length > 1) {
        bites.push({
          id: 'concept-deep-dive',
          label: `Deeper Nuances & Connecting Inside ${parentSubtopicTitle}`,
          content: (
            <div className="space-y-4">
              {slide.teachingPoints.slice(1).map((pt) => (
                <div key={pt.heading}>
                  <p className={`text-xs font-bold ${theme.textAccent}`}>{pt.heading}</p>
                  <p className={`mt-1.5 text-slate-800 ${bodyTextClass}`}>{pt.detail}</p>
                </div>
              ))}

              {lesson.siblingConceptLinks.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <p className="text-xs font-bold text-slate-700">
                    How {lesson.title} Connects to Related Lessons in {parentSubtopicTitle}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {lesson.siblingConceptLinks.map((sib) => (
                      <div
                        key={sib.heading}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                      >
                        <p className="text-xs font-bold text-slate-900">{sib.heading}</p>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {sib.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ),
        });
      }

      // 4. Concrete Mini Worked Application right inside Stage 3
      bites.push({
        id: 'concept-mini-app',
        label: 'See It in Action (Quick Mini Example)',
        content: (
          <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/55 border border-indigo-200/80 space-y-3.5">
            <div>
              <p className="text-xs font-bold text-indigo-700">Quick Concrete Application</p>
              <p className="mt-1 text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {lesson.miniWorkedApplication.prompt}
              </p>
            </div>
            <ol className="space-y-2 text-xs sm:text-sm text-slate-800 leading-relaxed">
              {lesson.miniWorkedApplication.steps.map((stepText, idx) => (
                <li key={idx} className="flex items-baseline gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{stepText}</span>
                </li>
              ))}
            </ol>
            <div className="p-3.5 rounded-xl bg-white border border-indigo-200/80 text-xs sm:text-sm text-slate-900 leading-relaxed">
              <span className="font-bold text-emerald-700">Takeaway: </span>
              {lesson.miniWorkedApplication.conclusion}
            </div>
          </div>
        ),
      });

      // 5. Interactive Pause & Check
      if (slide.comprehensionCheck) {
        const warmup = slide.comprehensionCheck;
        bites.push({
          id: 'concept-warmup-check',
          label: 'Pause & Self-Check',
          content: (
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <p className="text-xs font-bold text-indigo-700">
                Active Recall Check-In (Ungraded — Test Yourself Before Moving On)
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {warmup.prompt}
              </p>
              {!conceptCheckRevealed ? (
                <button
                  type="button"
                  onClick={() => setConceptCheckRevealed(true)}
                  className="dojo-btn-primary px-4 py-2 text-xs"
                >
                  Reveal Plain-English Answer
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-white border border-emerald-200 space-y-1.5 animate-bite-reveal">
                  <p className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    How It Fits Together
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">{warmup.answer}</p>
                </div>
              )}
            </div>
          ),
        });
      }

      bites.push({
        id: 'concept-takeaway',
        label: 'Key Takeaway to Carry Forward',
        content: (
          <div className="p-4 rounded-xl bg-emerald-50/75 border border-emerald-200 text-sm sm:text-base text-slate-900 leading-relaxed">
            <span className="font-bold text-emerald-900">Carry This Into Stage 4: </span>
            {slide.connectionNote || slide.keyTakeaway}
          </div>
        ),
      });
    } else if (slide.kind === 'definitions') {
      bites.push({
        id: 'def-intro',
        label: 'Precision Terminology Guide',
        content: (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed flex-1 min-w-[220px]">
              {slide.body[0]}
            </p>
            <button
              type="button"
              onClick={() => {
                setVocabSelfTest((prev) => !prev);
                setRevealedVocabTerms({});
              }}
              className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap shrink-0"
            >
              {vocabSelfTest ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  Show All Definitions
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  Self-Test Mode
                </>
              )}
            </button>
          </div>
        ),
      });

      const speechLang = getSpeechLangForTopic(lesson.topicId);
      lesson.keyDefinitions.forEach((def, dIdx) => {
        const isHidden = vocabSelfTest && !revealedVocabTerms[def.term];
        bites.push({
          id: `def-${dIdx}`,
          label: `Key Term ${dIdx + 1}: ${def.term}`,
          content: (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2.5">
                  <span className="dojo-keycap w-6 h-6 text-[11px] shrink-0 tabular-nums">
                    {dIdx + 1}
                  </span>
                  <span>{def.term}</span>
                </p>
                <div className="flex items-center gap-2">
                  {speechLang && (
                    <button
                      type="button"
                      onClick={() => speakTargetLanguage(def.term, speechLang, false)}
                      title="Listen to pronunciation"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Listen
                    </button>
                  )}
                  {vocabSelfTest && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedVocabTerms((prev) => ({
                          ...prev,
                          [def.term]: !prev[def.term],
                        }))
                      }
                      className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
                    >
                      {isHidden ? 'Reveal Definition' : 'Hide Again'}
                    </button>
                  )}
                </div>
              </div>

              {isHidden ? (
                <button
                  type="button"
                  onClick={() =>
                    setRevealedVocabTerms((prev) => ({
                      ...prev,
                      [def.term]: true,
                    }))
                  }
                  className="w-full text-left p-4 rounded-xl bg-slate-50 border-2 border-dashed border-slate-300 text-xs sm:text-sm text-slate-600 hover:border-indigo-400 hover:bg-indigo-50/40 transition-colors cursor-pointer"
                >
                  Recall the exact IB definition of &ldquo;{def.term}&rdquo; aloud, then tap here to
                  verify.
                </button>
              ) : (
                <div className="space-y-2">
                  <p className={`text-slate-800 ${bodyTextClass}`}>{def.definition}</p>
                  <p className="text-xs text-slate-500 pt-1.5 border-t border-slate-100">
                    <span className="font-bold text-indigo-700">Exam cue: </span>
                    Use &ldquo;{def.term}&rdquo; directly when explaining cause-and-effect in{' '}
                    {lesson.title}.
                  </p>
                </div>
              )}
            </div>
          ),
        });
      });

      bites.push({
        id: 'def-habit',
        label: 'IB Examiner Writing Habit',
        content: (
          <div className="p-4 rounded-xl bg-indigo-50/65 border border-indigo-200/80 text-xs sm:text-sm text-slate-800 leading-relaxed">
            <span className="font-bold text-indigo-900">Examiner Habit: </span>
            {lesson.markschemeChecklist[0] || slide.keyTakeaway}
          </div>
        ),
      });
    } else if (slide.kind === 'models') {
      bites.push({
        id: 'models-why',
        label: 'Plain-English Meaning Behind the Rule',
        content: (
          <div>
            <p className={`text-xs font-bold ${theme.textAccent}`}>Why This Framework Works</p>
            <p className={`mt-2 text-slate-800 ${bodyTextClass}`}>{slide.body[0]}</p>
          </div>
        ),
      });

      bites.push({
        id: 'models-diagram',
        label: 'Visual Model & Exam Blueprint',
        content: (
          <div className="space-y-3">
            <LessonDiagram
              subjectId={subjectId}
              topicId={lesson.topicId}
              lessonTitle={lesson.title}
              formulasOrFrameworks={lesson.formulasOrFrameworks}
              showModelFlow
            />
            <div className="p-4 rounded-2xl bg-indigo-50/75 border border-indigo-200/80">
              <p className="text-xs font-bold text-indigo-950">Model Tip</p>
              <p className="mt-1 text-sm text-slate-800 leading-relaxed">
                Follow the 3-step blueprint above: name the given variables or context, state the
                governing model clearly, then tie your conclusion back to the command term.
              </p>
            </div>
          </div>
        ),
      });

      lesson.formulasOrFrameworks.forEach((item, fIdx) => {
        bites.push({
          id: `model-${fIdx}`,
          label: item.label,
          content: (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">{item.label}</span>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  Model {fIdx + 1}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-800">
                <p className="font-mono text-sm sm:text-base font-semibold leading-relaxed tracking-tight">
                  {item.expression}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <p className="text-xs font-bold text-indigo-700">
                  When to Use It &amp; Examiner Caution
                </p>
                <p className={`mt-1 text-slate-800 ${bodyTextClass}`}>{item.note}</p>
              </div>
            </div>
          ),
        });
      });

      bites.push({
        id: 'models-exam-rule',
        label: '3-Step Exam Application Recipe',
        content: (
          <div>
            <p className="text-xs font-bold text-slate-900">
              How to Apply This Step by Step Under Exam Conditions
            </p>
            <ol className="mt-3 space-y-2.5 text-sm text-slate-800 leading-relaxed">
              <li className="flex items-baseline gap-2.5">
                <span className="dojo-keycap w-6 h-6 text-[11px] shrink-0 tabular-nums">1</span>
                <span>
                  Write down the governing rule or framework explicitly before substituting data or
                  textual evidence (locks in Method Mark [M1]).
                </span>
              </li>
              <li className="flex items-baseline gap-2.5">
                <span className="dojo-keycap w-6 h-6 text-[11px] shrink-0 tabular-nums">2</span>
                <span>
                  Check units, signs, direction of change, or command-term scope (
                  {lesson.markschemeChecklist[0]}).
                </span>
              </li>
              <li className="flex items-baseline gap-2.5">
                <span className="dojo-keycap w-6 h-6 text-[11px] shrink-0 tabular-nums">3</span>
                <span>
                  Conclude by tying your result directly back to {lesson.title} using exact IB
                  syllabus vocabulary.
                </span>
              </li>
            </ol>
          </div>
        ),
      });
    } else if (slide.kind === 'comparison') {
      bites.push({
        id: 'comp-table',
        label: 'Structured Comparison Matrix',
        content: (
          <div className="space-y-4">
            <p className={`text-slate-700 ${bodyTextClass}`}>{slide.body[0]}</p>
            {lesson.comparisonTable && lesson.comparisonTable.rows.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      {lesson.comparisonTable.headers.map((header) => (
                        <th key={header} className="px-4 py-3 text-xs font-bold text-slate-700">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {lesson.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/60 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-relaxed ${
                              cIdx === 0
                                ? 'font-bold text-slate-900 bg-slate-50/50'
                                : 'text-slate-700'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ),
      });

      if (lesson.comparisonTable.rows.length >= 2) {
        bites.push({
          id: 'comp-distinctions',
          label: 'How to Tell Them Apart in 5 Seconds',
          content: (
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-indigo-700">Fast Decision Cues to Lock In</p>
              <ul className="space-y-2.5 text-sm text-slate-800 leading-relaxed">
                {lesson.comparisonTable.rows.slice(0, 3).map((row, idx) => (
                  <li key={idx} className="flex items-baseline gap-2.5">
                    <span className="dojo-keycap w-5 h-5 text-[10px] shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span>
                      <span className="font-bold text-slate-900">{row[0]}:</span>{' '}
                      {row.slice(1).join(' — ')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ),
        });
      }

      if (slide.comprehensionCheck) {
        const check = slide.comprehensionCheck;
        bites.push({
          id: 'comp-check',
          label: 'Quick Pause & Synthesis Check',
          content: (
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <p className="text-xs font-bold text-indigo-700">Quick Pause &amp; Synthesis Check</p>
              <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {check.prompt}
              </p>
              {!midCheckRevealed ? (
                <button
                  type="button"
                  onClick={() => setMidCheckRevealed(true)}
                  className="dojo-btn-primary px-4 py-2 text-xs"
                >
                  Check My Reasoning
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-white border border-emerald-200 space-y-1.5 animate-bite-reveal">
                  <p className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Model Synthesis
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">{check.answer}</p>
                </div>
              )}
            </div>
          ),
        });
      }
    } else if (slide.kind === 'precision') {
      lesson.commonMistakes.forEach((pair, mIdx) => {
        bites.push({
          id: `prec-mistake-${mIdx}`,
          label: `Exam Trap #${mIdx + 1}`,
          content: (
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <div className="p-4 bg-rose-50/75 border-b border-rose-200/70">
                <p className="text-xs font-bold text-rose-700 inline-flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 shrink-0" />
                  Common Mistake #{mIdx + 1} (Drops Marks)
                </p>
                <p className={`text-slate-800 mt-1.5 ${bodyTextClass}`}>{pair.mistake}</p>
              </div>
              <div className="p-4 bg-emerald-50/50">
                <p className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Band 7 Upgrade (Earns Full Credit)
                </p>
                <p className={`text-slate-900 mt-1.5 ${bodyTextClass}`}>{pair.correction}</p>
              </div>
            </div>
          ),
        });
      });

      bites.push({
        id: 'prec-contrast',
        label: 'Band 4–5 vs. Band 7 Phrasing Studio',
        content: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="border border-rose-200 rounded-xl p-4 sm:p-5 bg-rose-50/60">
              <p className="text-xs font-bold text-rose-700 inline-flex items-center gap-1.5">
                <XCircle className="w-4 h-4 shrink-0" />
                Band 4–5 Phrasing (Too Vague)
              </p>
              <p className="text-sm sm:text-base text-slate-800 mt-2.5 leading-relaxed italic">
                &ldquo;{lesson.band7Contrast.weak}&rdquo;
              </p>
            </div>
            <div className="border-2 border-emerald-300 rounded-xl p-4 sm:p-5 bg-emerald-50/55 shadow-xs">
              <p className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Band 7 IB Markscheme Phrasing
              </p>
              <p className="text-sm sm:text-base text-slate-900 mt-2.5 leading-relaxed font-medium">
                &ldquo;{lesson.band7Contrast.band7}&rdquo;
              </p>
            </div>
          </div>
        ),
      });

      bites.push({
        id: 'prec-checklist',
        label: 'Official Markscheme Self-Audit',
        content: (
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <h3 className="text-xs font-bold text-slate-900">
                Official Markscheme Self-Audit (Tap to Confirm Each Point)
              </h3>
              <span className="text-xs font-bold text-emerald-700 tabular-nums">
                {Object.values(checkedMarkscheme).filter(Boolean).length}/
                {lesson.markschemeChecklist.length} checked
              </span>
            </div>
            <div className="space-y-2">
              {lesson.markschemeChecklist.map((point, cIdx) => {
                const checked = Boolean(checkedMarkscheme[cIdx]);
                return (
                  <button
                    key={point}
                    type="button"
                    onClick={() =>
                      setCheckedMarkscheme((prev) => ({
                        ...prev,
                        [cIdx]: !prev[cIdx],
                      }))
                    }
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                      checked
                        ? 'bg-emerald-50/80 border-emerald-300 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white border-slate-300'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">{point}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ),
      });
    }

    return bites;
  }, [
    currentStep.kind,
    currentStep.index,
    subjectId,
    theme.textAccent,
    lesson,
    bodyTextClass,
    totalFlashcards,
    totalQuestions,
    parentSubtopicTitle,
    vocabSelfTest,
    revealedVocabTerms,
    conceptCheckRevealed,
    midCheckRevealed,
    checkedMarkscheme,
  ]);

  const currentSlideIdx = currentStep.kind === 'teach' ? currentStep.index ?? 0 : -1;
  const totalBitesInSlide = currentTeachingBites.length;
  const revealedBitesCount =
    currentSlideIdx >= 0
      ? focusPacingMode
        ? Math.min(totalBitesInSlide, Math.max(1, revealedBitesBySlide[currentSlideIdx] ?? 1))
        : totalBitesInSlide
      : 0;
  const hasMoreBitesInSlide =
    currentStep.kind === 'teach' && focusPacingMode && revealedBitesCount < totalBitesInSlide;
  const hasMoreWorkedSteps =
    currentStep.kind === 'walkthrough' && revealedStepsCount < lesson.guidedSteps.length;

  const scrollToLatestBite = useCallback(() => {
    window.requestAnimationFrame(() => {
      latestBiteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }, []);

  const revealNextBite = useCallback(() => {
    if (currentSlideIdx < 0) return;
    setRevealedBitesBySlide((prev) => ({
      ...prev,
      [currentSlideIdx]: Math.min(totalBitesInSlide, (prev[currentSlideIdx] ?? 1) + 1),
    }));
    scrollToLatestBite();
  }, [currentSlideIdx, totalBitesInSlide, scrollToLatestBite]);

  const toggleFocusPacingMode = useCallback(() => {
    setFocusPacingMode((prev) => {
      const next = !prev;
      if (next && currentSlideIdx >= 0) {
        setRevealedBitesBySlide((map) => ({
          ...map,
          [currentSlideIdx]: 1,
        }));
      }
      return next;
    });
  }, [currentSlideIdx]);

  const appendBadges = useCallback((unlocked: BadgeDefinition[]) => {
    if (unlocked.length === 0) return;
    setNewlyUnlockedBadges((prev) => {
      const existing = new Set(prev.map((b) => b.id));
      const merged = [...prev];
      for (const b of unlocked) {
        if (!existing.has(b.id)) {
          existing.add(b.id);
          merged.push(b);
        }
      }
      return merged;
    });
  }, []);

  const goNextStep = useCallback(() => {
    const leavingStep = steps[stepIndex];

    // Award teaching XP when finishing a teaching slide / lab / walkthrough once
    if (
      leavingStep &&
      (leavingStep.kind === 'teach' ||
        leavingStep.kind === 'lab' ||
        leavingStep.kind === 'walkthrough') &&
      !awardedStepsRef.current.has(leavingStep.id)
    ) {
      awardedStepsRef.current.add(leavingStep.id);
      const delta = XP_REWARDS.teachingStep;
      setSessionXp((x) => x + delta);
      setXpBreakdown((b) => ({ ...b, teaching: b.teaching + delta }));
      appendBadges(onAwardXp({ xpDelta: delta }));
    }

    const nextIdx = Math.min(steps.length - 1, stepIndex + 1);
    const enteringStep = steps[nextIdx];

    if (enteringStep?.kind === 'complete') {
      if (!isCompleted) {
        onMarkComplete();
      }
      if (!completionAwardedRef.current) {
        completionAwardedRef.current = true;
        const isPerfect = totalQuestions > 0 && correctQuestionsCount === totalQuestions;
        const compXp = XP_REWARDS.lessonComplete;
        const perfXp = isPerfect ? XP_REWARDS.perfectQuizBonus : 0;
        setSessionXp((x) => x + compXp + perfXp);
        setXpBreakdown((b) => ({
          ...b,
          completionBonus: b.completionBonus + compXp,
          perfectBonus: b.perfectBonus + perfXp,
        }));
        appendBadges(
          onAwardXp({
            xpDelta: compXp + perfXp,
            lessonCompleted: true,
            perfectQuiz: isPerfect,
            comboAchieved: bestLessonCombo,
          })
        );
      }
    }

    setStepIndex(nextIdx);
  }, [
    steps,
    stepIndex,
    isCompleted,
    onMarkComplete,
    totalQuestions,
    correctQuestionsCount,
    bestLessonCombo,
    onAwardXp,
    appendBadges,
  ]);

  // Unified primary forward action: feed next bite -> reveal next worked step -> advance stage
  const handlePrimaryAdvance = useCallback(() => {
    if (hasMoreBitesInSlide) {
      revealNextBite();
      return;
    }
    if (hasMoreWorkedSteps) {
      setRevealedStepsCount((count) => Math.min(lesson.guidedSteps.length, count + 1));
      scrollToLatestBite();
      return;
    }
    goNextStep();
  }, [
    hasMoreBitesInSlide,
    revealNextBite,
    hasMoreWorkedSteps,
    lesson.guidedSteps.length,
    scrollToLatestBite,
    goNextStep,
  ]);

  const goPrevStep = useCallback(() => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleSelectQuizOption = useCallback(
    (qIdx: number, optIdx: number) => {
      const question = lesson.practiceQuestions[qIdx];
      if (!question) return;

      const firstSubmission = !awardedQuestionsRef.current.has(qIdx);
      setQuizSelections((prev) => ({ ...prev, [qIdx]: optIdx }));

      if (firstSubmission) {
        awardedQuestionsRef.current.add(qIdx);
        const isRight = optIdx === question.correctIndex;
        if (isRight) {
          const nextCombo = combo + 1;
          setCombo(nextCombo);
          setBestLessonCombo((b) => Math.max(b, nextCombo));
          const reward =
            nextCombo >= 3
              ? XP_REWARDS.practiceQuestionCombo3
              : nextCombo === 2
              ? XP_REWARDS.practiceQuestionCombo2
              : XP_REWARDS.practiceQuestionBase;
          setQuestionXpAwarded((prev) => ({ ...prev, [qIdx]: reward }));
          setSessionXp((x) => x + reward);
          setXpBreakdown((b) => ({ ...b, questions: b.questions + reward }));
          appendBadges(
            onAwardXp({
              xpDelta: reward,
              questionCorrect: true,
              comboAchieved: nextCombo,
            })
          );
        } else {
          setCombo(0);
          setQuestionXpAwarded((prev) => ({ ...prev, [qIdx]: 0 }));
        }
      }
    },
    [lesson.practiceQuestions, combo, appendBadges, onAwardXp]
  );

  // Keyboard shortcuts (Space / ArrowRight feeds next bite or advances; ArrowLeft goes back; A/B/C picks option)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'Escape' && outlineOpen) {
        setOutlineOpen(false);
        return;
      }
      if (
        outlineOpen ||
        hubMode ||
        standaloneMode ||
        extraDrillMode ||
        !preferences.keyboardNavigation
      )
        return;

      if (e.key === 'ArrowRight' && !isCompleteScreen) {
        e.preventDefault();
        handlePrimaryAdvance();
      } else if (e.key === 'ArrowLeft' && stepIndex > 0) {
        e.preventDefault();
        goPrevStep();
      } else if (e.code === 'Space' && !isCompleteScreen) {
        // Don't hijack Space if user is focused on a button
        if (target?.tagName === 'BUTTON') return;
        e.preventDefault();
        if (currentStep.kind === 'flashcards' && !flashcardFlipped) {
          setFlashcardFlipped(true);
        } else {
          handlePrimaryAdvance();
        }
      } else if (currentStep.kind === 'question' && currentStep.index !== undefined) {
        const keyLower = e.key.toLowerCase();
        const optMap: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
        if (keyLower in optMap) {
          const q = lesson.practiceQuestions[currentStep.index];
          const optIdx = optMap[keyLower];
          if (q && optIdx < q.options.length) {
            e.preventDefault();
            handleSelectQuizOption(currentStep.index, optIdx);
          }
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    outlineOpen,
    hubMode,
    standaloneMode,
    extraDrillMode,
    preferences.keyboardNavigation,
    isCompleteScreen,
    stepIndex,
    currentStep.kind,
    currentStep.index,
    flashcardFlipped,
    lesson.practiceQuestions,
    handlePrimaryAdvance,
    goPrevStep,
    handleSelectQuizOption,
  ]);

  const courseMasteryPct =
    totalCourseLessons > 0
      ? Math.round((completedCourseLessonsCount / totalCourseLessons) * 100)
      : 0;

  const rankInfo = getRankForXp(gamification.xp);

  const handleRateLessonCard = (rating: 'again' | 'got-it') => {
    if (!currentFlashcard) return;
    setFlashcardRatings((prev) => ({ ...prev, [currentFlashcard.id]: rating }));

    if (rating === 'got-it' && !awardedCardsRef.current.has(currentFlashcard.id)) {
      awardedCardsRef.current.add(currentFlashcard.id);
      const delta = XP_REWARDS.lessonFlashcard;
      setSessionXp((x) => x + delta);
      setXpBreakdown((b) => ({ ...b, flashcards: b.flashcards + delta }));
      appendBadges(onAwardXp({ xpDelta: delta }));
    }

    if (flashcardIndex < totalFlashcards - 1) {
      setFlashcardFlipped(false);
      setFlashcardIndex((idx) => idx + 1);
    }
  };

  // Compute smart bottom button label for RevisionDojo little-by-little beginner feel
  const primaryButtonLabel = useMemo(() => {
    if (hasMoreBitesInSlide) {
      const nextBite = currentTeachingBites[revealedBitesCount];
      return nextBite
        ? `Got It · Next Card (${revealedBitesCount + 1}/${totalBitesInSlide})`
        : 'Continue';
    }
    if (hasMoreWorkedSteps) {
      return `Reveal Step ${revealedStepsCount + 1} of ${lesson.guidedSteps.length}`;
    }
    if (isLastInteractiveStep) {
      return 'Finish Lesson';
    }
    if (currentStep.kind === 'walkthrough') {
      return 'Try Flashcards';
    }
    if (currentStep.kind === 'flashcards') {
      return 'Try Practice Questions';
    }
    const nextStep = steps[stepIndex + 1];
    if (nextStep) {
      return `Next: ${nextStep.shortLabel}`;
    }
    return 'Continue';
  }, [
    hasMoreBitesInSlide,
    currentTeachingBites,
    revealedBitesCount,
    totalBitesInSlide,
    hasMoreWorkedSteps,
    revealedStepsCount,
    lesson.guidedSteps.length,
    isLastInteractiveStep,
    currentStep.kind,
    steps,
    stepIndex,
  ]);

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col">
      {/* Compact Sticky Top Studio Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToSyllabus}
          className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">{subjectName}</span>
          <span className="sm:hidden">Exit</span>
        </button>

        {/* Center: Mode Header OR Vibrant Segmented Step Progress Bar */}
        <div className="flex-1 max-w-lg mx-auto flex flex-col items-center gap-1 min-w-0">
          {hubMode || standaloneMode || extraDrillMode ? (
            <div className="text-center min-w-0 max-w-full">
              <p className="text-xs font-bold text-slate-900 truncate">{lesson.title}</p>
              <p className={`text-[11px] font-semibold truncate ${theme.textAccent}`}>
                {hubMode
                  ? 'Subtopic Homepage'
                  : standaloneMode === 'textbook'
                  ? 'Course Textbook Chapter'
                  : standaloneMode === 'videos'
                  ? 'Video Explainers'
                  : standaloneMode === 'mindmap'
                  ? 'Concept Mind Map'
                  : standaloneMode === 'podcast'
                  ? 'Audio Podcast Lesson'
                  : standaloneMode === 'blurting'
                  ? 'Active Recall Blurting'
                  : standaloneMode === 'feynman'
                  ? 'Feynman Teach-Back Studio'
                  : standaloneMode === 'written-exam'
                  ? 'IB Written Exam Builder'
                  : standaloneMode === 'blitz'
                  ? '60-Second Exam Blitz'
                  : standaloneMode === 'cheatsheet'
                  ? '1-Page Cheatsheet'
                  : standaloneMode === 'notes'
                  ? 'Quick Study Notes'
                  : extraDrillMode === 'match'
                  ? 'Match Pairs'
                  : extraDrillMode === 'fill-blank'
                  ? 'Fill-in-the-Blank'
                  : 'True or False Sprint'}{' '}
                · {subjectName} {level}
              </p>
            </div>
          ) : (
            <>
              <div
                className="w-full flex items-center gap-1.5"
                role="tablist"
                aria-label="Lesson progress steps"
              >
                {steps.slice(0, learningStepsCount).map((st, idx) => {
                  const isPast = idx < stepIndex || isCompleteScreen;
                  const isCurrent = idx === stepIndex && !isCompleteScreen;
                  const partialPct =
                    isCurrent && st.kind === 'teach' && totalBitesInSlide > 0
                      ? Math.round((revealedBitesCount / totalBitesInSlide) * 100)
                      : isCurrent && st.kind === 'walkthrough' && lesson.guidedSteps.length > 0
                      ? Math.round((revealedStepsCount / lesson.guidedSteps.length) * 100)
                      : isPast
                      ? 100
                      : 0;

                  return (
                    <button
                      key={st.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Jump to step ${idx + 1}: ${st.title}`}
                      onClick={() => setStepIndex(idx)}
                      className="flex-1 py-1.5 cursor-pointer group focus:outline-none"
                    >
                      <span
                        className={`relative block h-2.5 w-full rounded-full overflow-hidden transition-all ${
                          isCurrent
                            ? 'bg-indigo-100 ring-1 ring-indigo-300'
                            : 'bg-slate-200/80 group-hover:bg-slate-300'
                        }`}
                      >
                        <span
                          className={`block h-full rounded-full transition-all duration-200 ${
                            isPast ? 'bg-emerald-500' : theme.progressFill
                          }`}
                          style={{
                            width: isPast
                              ? '100%'
                              : isCurrent
                              ? `${Math.max(partialPct, 22)}%`
                              : '0%',
                          }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 truncate max-w-full">
                {isCompleteScreen ? (
                  <span className="font-bold text-emerald-600">Lesson Complete!</span>
                ) : (
                  <>
                    <span className={`font-bold tabular-nums ${theme.textAccent}`}>
                      Step {stepIndex + 1}/{learningStepsCount}
                    </span>
                    {' · '}
                    <span className="font-bold text-slate-800">{currentStep.phase}</span>
                    {' · '}
                    <span>{currentStep.shortLabel}</span>
                  </>
                )}
              </p>
            </>
          )}
        </div>

        {/* Right: Sunny Live Session XP / Combo HUD + Outline Drawer Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-amber-200 bg-amber-50 text-xs font-bold text-amber-900 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />+{sessionXp} XP
            </span>
            {combo >= 2 && (
              <span className="pl-2 border-l border-amber-200 inline-flex items-center gap-1 text-orange-600">
                <Flame className="w-3.5 h-3.5 fill-orange-500" />
                {combo}×
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOutlineOpen(true)}
            className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Outline</span>
          </button>
        </div>
      </header>

      {/* Main Centered Interactive Lesson Stage */}
      <main
        className={`flex-1 flex flex-col justify-start w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 transition-all ${
          standaloneMode === 'cheatsheet' ||
          standaloneMode === 'textbook' ||
          standaloneMode === 'videos' ||
          standaloneMode === 'mindmap'
            ? 'max-w-5xl'
            : hubMode ||
              standaloneMode === 'blurting' ||
              standaloneMode === 'podcast' ||
              standaloneMode === 'feynman' ||
              standaloneMode === 'written-exam'
            ? 'max-w-4xl'
            : 'max-w-3xl'
        }`}
      >
        <article className="dojo-card overflow-hidden">
          <div className={`no-print h-2 w-full bg-gradient-to-r ${theme.bannerGradient}`} />

          <div className="p-5 sm:p-8 md:p-9">
            {/* ── SUBTOPIC HOMEPAGE HUB: SECTION 01 LEARN + SECTION 02 REVIEW ── */}
            {hubMode && (
              <div className="space-y-8 animate-bite-reveal">
                {/* Top Breadcrumb + Completion Status */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <p className="text-xs text-slate-500 leading-relaxed min-w-0">
                    <span className={`font-bold ${theme.textAccent}`}>{subjectName}</span>
                    {' · '}
                    {unitCode}
                    {' · '}
                    <span className="text-slate-700 font-medium">{parentSubtopicTitle}</span>
                    {isHlOnly || lesson.hlOnly ? (
                      <span className="font-bold text-indigo-600"> · HL</span>
                    ) : null}
                  </p>
                  <span className="text-xs font-semibold text-slate-500 tabular-nums shrink-0">
                    Subtopic {lessonPosition}/{totalCourseLessons}
                    {isCompleted ? ' · Completed ✓' : ''}
                  </span>
                </div>

                {/* Subtopic Hero Header */}
                <div className="space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className={`font-bold ${theme.textAccent}`}>Subtopic Homepage</span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.examBlueprint.papers}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    {lesson.title}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                    {lesson.beginnerWelcome}
                  </p>

                  {/* Quick Sibling Subtopic Switcher (when this parent subtopic has multiple modules) */}
                  {siblingLessons.length > 1 && (
                    <div className="pt-2 flex flex-wrap items-center gap-1.5">
                      {siblingLessons.map((sib) => {
                        const isCurrentSib = sib.microIndex === lesson.microIndex;
                        return (
                          <button
                            key={sib.id}
                            type="button"
                            onClick={() =>
                              onSelectLesson(lesson.topicId, lesson.subIndex, sib.microIndex, 'hub')
                            }
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors max-w-[260px] truncate cursor-pointer ${
                              isCurrentSib
                                ? `${theme.sidebarActiveBg} text-white shadow-2xs`
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                            }`}
                          >
                            {sib.microIndex + 1}. {sib.title}
                            {sib.isCompleted ? ' ✓' : ''}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* ── SECTION 01: LEARN THE CONTENT ── */}
                <section aria-labelledby="subtopic-learn-heading" className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200/80">
                    <div>
                      <h2
                        id="subtopic-learn-heading"
                        className="text-lg font-extrabold text-slate-900"
                      >
                        <span className={`font-mono tabular-nums mr-2 text-sm ${theme.textAccent}`}>
                          01.
                        </span>
                        Learn the Content
                      </h2>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Build understanding your way with step-by-step lessons, the course textbook,
                        video explainers, interactive concept mind maps, audio podcast lessons,
                        study notes, and worked examples
                        {lesson.interactiveLabId ? ' plus an interactive lab' : ''}.
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {lesson.interactiveLabId ? '8 learning tools' : '7 learning tools'}
                    </span>
                  </div>

                  {/* Primary Featured Card: Guided Step-by-Step Lesson */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-indigo-50/85 via-white to-slate-50 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1.5 min-w-0">
                      <p className="text-xs font-bold text-indigo-700 inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        Recommended First · Step-by-Step Guided Lesson
                      </p>
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                        Interactive Lesson Walkthrough
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Start from zero and learn one small bite at a time with plain-English
                        analogies, visual diagrams, a worked IB example, and mastery check-ins.
                      </p>
                      <p className="text-xs font-semibold text-slate-500 pt-1 tabular-nums">
                        {lesson.teachingSlides.length} teaching stages · {lesson.guidedSteps.length}
                        -step worked example · +{XP_REWARDS.lessonComplete} XP completion bonus
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('lesson')}
                      className="dojo-btn-primary px-6 py-3.5 text-sm whitespace-nowrap shrink-0"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      {isCompleted ? 'Revisit Lesson' : 'Start Lesson'}
                    </button>
                  </div>

                  {/* Secondary Learn Cards: Textbook, Videos, Study Notes, Worked Example, Lab */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Textbook Chapter */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('textbook')}
                      className="dojo-card-interactive p-4 sm:p-5 text-left flex items-start gap-3.5 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 flex items-center justify-center shrink-0">
                        <BookMarked className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                            Textbook Chapter
                          </span>
                          <span className="text-xs font-bold text-slate-600 tabular-nums shrink-0">
                            9 sections
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Full IB textbook chapter with numbered figures, equations, margin notes, and exercises.
                        </p>
                      </div>
                    </button>

                    {/* Video Explainers */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('videos')}
                      className="dojo-card-interactive p-4 sm:p-5 text-left flex items-start gap-3.5 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                        <PlayCircle className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-rose-700 transition-colors">
                            Video Explainers
                          </span>
                          <span className="text-xs font-bold text-rose-700 tabular-nums shrink-0">
                            3 videos
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Watch narrated visual walkthroughs with captions, transcripts, and IB channels.
                        </p>
                      </div>
                    </button>

                    {/* Complete Study Notes */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('notes')}
                      className="dojo-card-interactive p-4 sm:p-5 text-left flex items-start gap-3.5 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors">
                            Study Notes
                          </span>
                          <span className="text-xs font-bold text-sky-700 tabular-nums shrink-0">
                            {lesson.keyDefinitions.length} terms
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Read the condensed revision sheet, visual diagram, and cause-to-outcome chain.
                        </p>
                      </div>
                    </button>

                    {/* Worked IB Example */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('walkthrough')}
                      className="dojo-card-interactive p-4 sm:p-5 text-left flex items-start gap-3.5 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                        <Lightbulb className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-amber-700 transition-colors">
                            Worked Example
                          </span>
                          <span className="text-xs font-bold text-amber-700 tabular-nums shrink-0">
                            {lesson.guidedSteps.length} steps
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Walk through a full IB exam problem step by step and see how marks are awarded.
                        </p>
                      </div>
                    </button>

                    {/* Interactive Concept Mind Map */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('mindmap')}
                      className="dojo-card-interactive p-4 sm:p-5 text-left flex items-start gap-3.5 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
                        <GitBranch className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                            Concept Mind Map
                          </span>
                          <span className="text-xs font-bold text-teal-700 tabular-nums shrink-0">
                            5 branches
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Explore how mechanisms, terms, formulas, and traps connect visually with Recall Blur.
                        </p>
                      </div>
                    </button>

                    {/* Audio Podcast Lesson */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('podcast')}
                      className="dojo-card-interactive p-4 sm:p-5 text-left flex items-start gap-3.5 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-200 text-violet-700 flex items-center justify-center shrink-0">
                        <Headphones className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-violet-700 transition-colors">
                            Audio Podcast Lesson
                          </span>
                          <span className="text-xs font-bold text-violet-700 tabular-nums shrink-0">
                            5 chapters
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Listen hands-free to a 5-part revision briefing with live script, speed control, and loop mode.
                        </p>
                      </div>
                    </button>

                    {/* Interactive Concept Lab / Language Coach (when available) */}
                    {lesson.interactiveLabId && (
                      <button
                        type="button"
                        onClick={() => handleSelectStudyMode('lab')}
                        className="dojo-card-interactive p-4 sm:p-5 text-left flex items-start gap-3.5 group sm:col-span-2"
                      >
                        <span className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                          <SlidersHorizontal className="w-5 h-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                              {getSpeechLangForTopic(lesson.topicId)
                                ? 'Language Coach'
                                : 'Interactive Lab'}
                            </span>
                            <span className="text-xs font-bold text-indigo-700 shrink-0">
                              Live
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                            {getSpeechLangForTopic(lesson.topicId)
                              ? 'Practice native audio pronunciation, grammar builders, and bilingual Band 7 models.'
                              : 'Move live sliders and see how this IB concept responds in real time.'}
                          </p>
                        </div>
                      </button>
                    )}
                  </div>
                </section>

                {/* ── SECTION 02: REVIEW & PRACTICE ── */}
                <section aria-labelledby="subtopic-review-heading" className="space-y-4 pt-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200/80">
                    <div>
                      <h2
                        id="subtopic-review-heading"
                        className="text-lg font-extrabold text-slate-900"
                      >
                        <span className="font-mono tabular-nums mr-2 text-sm text-teal-700">
                          02.
                        </span>
                        Review &amp; Practice
                      </h2>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Test and solidify memory with blurting, structured written exams, Feynman
                        teach-backs, 60-second blitzes, exam questions, cheatsheets, flashcards, and drills.
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      10 review tools
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Blurting Active Recall Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('blurting')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-700 flex items-center justify-center shrink-0">
                        <Brain className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-fuchsia-800 transition-colors">
                            Blurting Recall Studio
                          </span>
                          <span className="text-xs font-bold text-fuchsia-700 tabular-nums">
                            Blank Page
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Dump everything you remember from memory without peeking and audit missed gaps.
                        </p>
                      </div>
                    </button>

                    {/* IB Written Exam Builder Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('written-exam')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                        <FileCheck2 className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-emerald-800 transition-colors">
                            IB Written Exam Builder
                          </span>
                          <span className="text-xs font-bold text-emerald-700 tabular-nums">
                            12 marks
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Write full 2, 4, and 6-mark IB responses and self-mark with an official-style rubric.
                        </p>
                      </div>
                    </button>

                    {/* Feynman Teach-Back Studio Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('feynman')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
                        <MessageSquareQuote className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-sky-800 transition-colors">
                            Feynman Teach-Back
                          </span>
                          <span className="text-xs font-bold text-sky-700 tabular-nums">
                            3 stages
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Explain the concept in plain words and compare side by side with a Band 7 model.
                        </p>
                      </div>
                    </button>

                    {/* 60-Second Exam Blitz Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('blitz')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-orange-50 border border-orange-200 text-orange-700 flex items-center justify-center shrink-0">
                        <Timer className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-orange-800 transition-colors">
                            60-Second Exam Blitz
                          </span>
                          <span className="text-xs font-bold text-orange-700 tabular-nums">
                            Timed Sprint
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Rapid-fire 60s recall sprint with streak multipliers, keyboard shortcuts, and miss review.
                        </p>
                      </div>
                    </button>
                    {/* Practice Questions Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('quiz')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                        <HelpCircle className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                            Practice Questions
                          </span>
                          <span className="text-xs font-bold text-emerald-700 tabular-nums">
                            {totalQuestions} questions
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Test yourself with IB-style exam questions and instant markscheme feedback.
                        </p>
                      </div>
                    </button>

                    {/* 1-Page Cheatsheet Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('cheatsheet')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center shrink-0">
                        <FileSpreadsheet className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                            1-Page Cheatsheet
                          </span>
                          <span className="text-xs font-bold text-teal-700 tabular-nums">
                            Print / PDF
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          High-density formula sheet, definitions, self-test blur, and Band 7 traps.
                        </p>
                      </div>
                    </button>

                    {/* Flashcards Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('flashcards')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                        <Layers className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                            Flashcards
                          </span>
                          <span className="text-xs font-bold text-indigo-600 tabular-nums">
                            {totalFlashcards} cards
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Flip term-and-definition cards with formulas, key concepts, and swap mode.
                        </p>
                      </div>
                    </button>

                    {/* Match Pairs Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('match')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-violet-50 border border-violet-200 text-violet-600 flex items-center justify-center shrink-0">
                        <Puzzle className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-violet-700 transition-colors">
                            Match Pairs
                          </span>
                          <span className="text-xs font-bold text-violet-600 tabular-nums">
                            {matchPairs.length} pairs
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Race the clock to pair each syllabus term with its matching definition.
                        </p>
                      </div>
                    </button>

                    {/* Fill-in-the-Blank Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('fill-blank')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                        <PenLine className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-amber-700 transition-colors">
                            Fill-in-the-Blank
                          </span>
                          <span className="text-xs font-bold text-amber-700 tabular-nums">
                            {fillBlanks.length} blanks
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Complete missing syllabus terms using a word bank or active typing mode.
                        </p>
                      </div>
                    </button>

                    {/* True or False Sprint Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('true-false')}
                      className="dojo-card-interactive p-5 text-left flex items-start gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                        <Zap className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-900 group-hover:text-rose-700 transition-colors">
                            True or False Sprint
                          </span>
                          <span className="text-xs font-bold text-rose-700 tabular-nums">
                            {trueFalseItems.length} statements
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          Fast misconception buster: separate Band 7 facts from common exam traps.
                        </p>
                      </div>
                    </button>
                  </div>
                </section>

                {/* What You'll Learn Preview */}
                {lesson.learningObjectives.length > 0 && (
                  <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200 space-y-2.5">
                    <p className="text-xs font-bold text-slate-600">
                      What You&apos;ll Master Here
                    </p>
                    <ol className="space-y-2 text-sm text-slate-700">
                      {lesson.learningObjectives.map((obj, idx) => (
                        <li key={obj} className="flex items-baseline gap-2.5 leading-relaxed">
                          <span className={`font-mono text-xs font-bold tabular-nums shrink-0 ${theme.textAccent}`}>
                            0{idx + 1}.
                          </span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Bottom Subtopic Actions & Sibling Navigation */}
                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-4">
                    {prevLesson && (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectLesson(
                            prevLesson.topicId,
                            prevLesson.subIndex,
                            prevLesson.microIndex,
                            'hub'
                          )
                        }
                        className="inline-flex items-center gap-1 font-bold text-slate-600 hover:text-indigo-700 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        Previous Subtopic
                      </button>
                    )}
                    {nextLesson && (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectLesson(
                            nextLesson.topicId,
                            nextLesson.subIndex,
                            nextLesson.microIndex,
                            'hub'
                          )
                        }
                        className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                      >
                        Next Subtopic
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onToggleComplete}
                    className={`inline-flex items-center gap-1.5 font-bold cursor-pointer ${
                      isCompleted
                        ? 'text-emerald-700 hover:text-emerald-900'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isCompleted ? 'Marked Complete' : 'Mark Complete'}
                  </button>
                </div>
              </div>
            )}

            {/* Clean Context Line + Study Mode Switcher + 4-Step Journey Strip */}
            {!hubMode && !isCompleteScreen && (
              <div className="no-print pb-5 mb-6 border-b border-slate-100 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-slate-500 leading-relaxed min-w-0">
                    <span className={`font-bold ${theme.textAccent}`}>{subjectName}</span>
                    {' · '}
                    {unitCode}
                    {' · '}
                    <span className="text-slate-700 font-medium">{parentSubtopicTitle}</span>
                    {isHlOnly || lesson.hlOnly ? (
                      <span className="font-bold text-indigo-600"> · HL</span>
                    ) : null}
                  </p>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                    Subtopic {lessonPosition}/{totalCourseLessons}
                  </span>
                </div>

                {/* Clean Grouped Study Mode Switcher for This Subtopic */}
                <div
                  className="space-y-2"
                  role="tablist"
                  aria-label="Study options for this subtopic"
                >
                  {/* Row 1: Homepage + Learn Modes */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-400 mr-1">Learn:</span>
                    {(
                      [
                        { id: 'hub' as const, label: 'Homepage', icon: Home },
                        { id: 'lesson' as const, label: 'Lesson', icon: BookOpen },
                        { id: 'textbook' as const, label: 'Textbook', icon: BookMarked },
                        { id: 'videos' as const, label: 'Videos', icon: PlayCircle },
                        { id: 'mindmap' as const, label: 'Mind Map', icon: GitBranch },
                        { id: 'podcast' as const, label: 'Podcast', icon: Headphones },
                        { id: 'notes' as const, label: 'Notes', icon: FileText },
                        { id: 'walkthrough' as const, label: 'Example', icon: Lightbulb },
                        ...(lesson.interactiveLabId
                          ? [{ id: 'lab' as const, label: 'Lab', icon: SlidersHorizontal }]
                          : []),
                      ]
                    ).map((modeOpt) => {
                      const ModeIcon = modeOpt.icon;
                      const isModeActive = activeStudyMode === modeOpt.id;
                      return (
                        <button
                          key={modeOpt.id}
                          type="button"
                          role="tab"
                          aria-selected={isModeActive}
                          onClick={() => handleSelectStudyMode(modeOpt.id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                            isModeActive
                              ? `${theme.sidebarActiveBg} text-white border-transparent shadow-xs`
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-800'
                          }`}
                        >
                          <ModeIcon className="w-3.5 h-3.5 shrink-0" />
                          {modeOpt.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Row 2: Review & Testing Modes */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-400 mr-1">Review:</span>
                    {(
                      [
                        { id: 'blurting' as const, label: 'Blurting', icon: Brain },
                        { id: 'written-exam' as const, label: 'Written Exam', icon: FileCheck2 },
                        { id: 'feynman' as const, label: 'Feynman', icon: MessageSquareQuote },
                        { id: 'blitz' as const, label: '60s Blitz', icon: Timer },
                        {
                          id: 'quiz' as const,
                          label: `Questions (${totalQuestions})`,
                          icon: HelpCircle,
                        },
                        { id: 'cheatsheet' as const, label: 'Cheatsheet', icon: FileSpreadsheet },
                        {
                          id: 'flashcards' as const,
                          label: `Flashcards (${totalFlashcards})`,
                          icon: Layers,
                        },
                        { id: 'match' as const, label: 'Match', icon: Puzzle },
                        { id: 'fill-blank' as const, label: 'Fill Blanks', icon: PenLine },
                        { id: 'true-false' as const, label: 'True / False', icon: Zap },
                      ]
                    ).map((modeOpt) => {
                      const ModeIcon = modeOpt.icon;
                      const isModeActive = activeStudyMode === modeOpt.id;
                      return (
                        <button
                          key={modeOpt.id}
                          type="button"
                          role="tab"
                          aria-selected={isModeActive}
                          onClick={() => handleSelectStudyMode(modeOpt.id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                            isModeActive
                              ? `${theme.sidebarActiveBg} text-white border-transparent shadow-xs`
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-800'
                          }`}
                        >
                          <ModeIcon className="w-3.5 h-3.5 shrink-0" />
                          {modeOpt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clean 4-Phase Journey Strip (shown in guided Lesson flow) */}
                {!standaloneMode && !extraDrillMode &&
                  (() => {
                    const firstLearnIdx = 0;
                    const walkthroughIdx = steps.findIndex((s) => s.kind === 'walkthrough');
                    const flashcardsIdx = steps.findIndex((s) => s.kind === 'flashcards');
                    const questionsIdx = steps.findIndex((s) => s.kind === 'question');
                    const phases = [
                      {
                        label: '1. Learn',
                        targetIdx: firstLearnIdx,
                        active: currentStep.kind === 'teach' || currentStep.kind === 'lab',
                        done: stepIndex > (walkthroughIdx > 0 ? walkthroughIdx - 1 : 0),
                      },
                      {
                        label: '2. Example',
                        targetIdx: walkthroughIdx,
                        active: currentStep.kind === 'walkthrough',
                        done: walkthroughIdx >= 0 && stepIndex > walkthroughIdx,
                      },
                      {
                        label: '3. Flashcards',
                        targetIdx: flashcardsIdx,
                        active: currentStep.kind === 'flashcards',
                        done: flashcardsIdx >= 0 && stepIndex > flashcardsIdx,
                      },
                      {
                        label: '4. Quiz',
                        targetIdx: questionsIdx,
                        active: currentStep.kind === 'question',
                        done: false,
                      },
                    ].filter((p) => p.targetIdx >= 0);

                    return (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {phases.map((p) => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => setStepIndex(p.targetIdx)}
                            className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all text-left truncate cursor-pointer ${
                              p.active
                                ? 'bg-indigo-50 text-indigo-800 border-indigo-300'
                                : p.done
                                ? 'bg-emerald-50/80 text-emerald-800 border-emerald-200 hover:border-emerald-300'
                                : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-800'
                            }`}
                          >
                            {p.done && !p.active ? '✓ ' : ''}
                            {p.label}
                          </button>
                        ))}
                      </div>
                    );
                  })()}
              </div>
            )}

            {/* ── COURSE TEXTBOOK CHAPTER MODE ── */}
            {!hubMode && standaloneMode === 'textbook' && (
              <div className="space-y-6">
                <SubtopicTextbook
                  subjectId={subjectId}
                  subjectName={subjectName}
                  level={level}
                  unitCode={unitCode}
                  unitTitle={unitTitle}
                  parentSubtopicTitle={parentSubtopicTitle}
                  lesson={lesson}
                  onStartQuiz={() => handleSelectStudyMode('quiz')}
                  onOpenBlurting={() => handleSelectStudyMode('blurting')}
                  onOpenCheatsheet={() => handleSelectStudyMode('cheatsheet')}
                />
                <div className="no-print flex items-center justify-between gap-3 pt-4 border-t border-slate-100 text-xs">
                  {prevLesson ? (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLesson(
                          prevLesson.topicId,
                          prevLesson.subIndex,
                          prevLesson.microIndex,
                          'textbook'
                        )
                      }
                      className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline cursor-pointer truncate"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{prevLesson.title}</span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLesson(
                          nextLesson.topicId,
                          nextLesson.subIndex,
                          nextLesson.microIndex,
                          'textbook'
                        )
                      }
                      className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline cursor-pointer truncate"
                    >
                      <span className="truncate">{nextLesson.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ── NARRATED VIDEO EXPLAINERS MODE ── */}
            {!hubMode && standaloneMode === 'videos' && (
              <SubtopicVideos
                subjectId={subjectId}
                subjectName={subjectName}
                level={level}
                unitCode={unitCode}
                parentSubtopicTitle={parentSubtopicTitle}
                lesson={lesson}
                onStartQuiz={() => handleSelectStudyMode('quiz')}
                onOpenBlurting={() => handleSelectStudyMode('blurting')}
              />
            )}

            {/* ── INTERACTIVE CONCEPT MIND MAP MODE ── */}
            {!hubMode && standaloneMode === 'mindmap' && (
              <SubtopicMindMap
                subjectId={subjectId}
                subjectName={subjectName}
                level={level}
                unitCode={unitCode}
                parentSubtopicTitle={parentSubtopicTitle}
                lesson={lesson}
                onStartLesson={() => handleSelectStudyMode('lesson')}
                onOpenCheatsheet={() => handleSelectStudyMode('cheatsheet')}
              />
            )}

            {/* ── AUDIO PODCAST LESSON MODE ── */}
            {!hubMode && standaloneMode === 'podcast' && (
              <SubtopicAudioPodcast
                subjectId={subjectId}
                subjectName={subjectName}
                level={level}
                unitCode={unitCode}
                parentSubtopicTitle={parentSubtopicTitle}
                lesson={lesson}
                onOpenBlurting={() => handleSelectStudyMode('blurting')}
                onStartQuiz={() => handleSelectStudyMode('quiz')}
              />
            )}

            {/* ── ACTIVE RECALL BLURTING STUDIO MODE ── */}
            {!hubMode && standaloneMode === 'blurting' && (
              <SubtopicBlurting
                subjectId={subjectId}
                subjectName={subjectName}
                level={level}
                unitCode={unitCode}
                parentSubtopicTitle={parentSubtopicTitle}
                lesson={lesson}
                onAwardXp={(xpDelta) => {
                  setSessionXp((x) => x + xpDelta);
                  appendBadges(onAwardXp({ xpDelta }));
                }}
                onOpenCheatsheet={() => handleSelectStudyMode('cheatsheet')}
                onStartQuiz={() => handleSelectStudyMode('quiz')}
              />
            )}

            {/* ── FEYNMAN TEACH-BACK STUDIO MODE ── */}
            {!hubMode && standaloneMode === 'feynman' && (
              <SubtopicFeynmanStudio
                subjectId={subjectId}
                subjectName={subjectName}
                level={level}
                unitCode={unitCode}
                parentSubtopicTitle={parentSubtopicTitle}
                lesson={lesson}
                onAwardXp={(xpDelta) => {
                  setSessionXp((x) => x + xpDelta);
                  appendBadges(onAwardXp({ xpDelta }));
                }}
                onOpenCheatsheet={() => handleSelectStudyMode('cheatsheet')}
                onStartQuiz={() => handleSelectStudyMode('quiz')}
              />
            )}

            {/* ── IB WRITTEN EXAM BUILDER MODE ── */}
            {!hubMode && standaloneMode === 'written-exam' && (
              <SubtopicWrittenExam
                subjectId={subjectId}
                subjectName={subjectName}
                level={level}
                unitCode={unitCode}
                parentSubtopicTitle={parentSubtopicTitle}
                lesson={lesson}
                onAwardXp={(xpDelta) => {
                  setSessionXp((x) => x + xpDelta);
                  appendBadges(onAwardXp({ xpDelta }));
                }}
                onOpenCheatsheet={() => handleSelectStudyMode('cheatsheet')}
              />
            )}

            {/* ── 60-SECOND EXAM BLITZ MODE ── */}
            {!hubMode && standaloneMode === 'blitz' && (
              <SubtopicExamBlitz
                subjectId={subjectId}
                subjectName={subjectName}
                level={level}
                unitCode={unitCode}
                parentSubtopicTitle={parentSubtopicTitle}
                lesson={lesson}
                onAwardXp={(xpDelta) => {
                  setSessionXp((x) => x + xpDelta);
                  appendBadges(onAwardXp({ xpDelta }));
                }}
                onStartQuiz={() => handleSelectStudyMode('quiz')}
              />
            )}

            {/* ── 1-PAGE SUBTOPIC CHEATSHEET MODE ── */}
            {!hubMode && standaloneMode === 'cheatsheet' && (
              <div className="space-y-6 animate-bite-reveal">
                <SubtopicCheatsheet
                  subjectId={subjectId}
                  subjectName={subjectName}
                  level={level}
                  unitCode={unitCode}
                  unitTitle={unitTitle}
                  parentSubtopicTitle={parentSubtopicTitle}
                  lesson={lesson}
                  siblingLessons={fullSiblingMicroLessons}
                  onSwitchMicroLesson={(microIdx) =>
                    onSelectLesson(lesson.topicId, lesson.subIndex, microIdx, 'cheatsheet')
                  }
                  onStartLesson={() => handleSelectStudyMode('lesson')}
                  onStartFlashcards={() => handleSelectStudyMode('flashcards')}
                  onStartQuiz={() => handleSelectStudyMode('quiz')}
                  onAskTutor={onAskTutor}
                />

                {/* Prev / Next Subtopic Cheatsheet Links */}
                <div className="no-print flex items-center justify-between gap-3 pt-4 border-t border-slate-100 text-xs">
                  {prevLesson ? (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLesson(
                          prevLesson.topicId,
                          prevLesson.subIndex,
                          prevLesson.microIndex,
                          'cheatsheet'
                        )
                      }
                      className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline cursor-pointer truncate"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{prevLesson.title}</span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLesson(
                          nextLesson.topicId,
                          nextLesson.subIndex,
                          nextLesson.microIndex,
                          'cheatsheet'
                        )
                      }
                      className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline cursor-pointer truncate"
                    >
                      <span className="truncate">{nextLesson.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ── QUICK STUDY NOTES SHEET MODE ── */}
            {!hubMode && standaloneMode === 'notes' && (
              <div className="space-y-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-bold ${theme.textAccent}`}>
                      Complete Study Sheet · {unitCode} {unitTitle} · {lesson.readTime}
                    </p>
                    <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-snug">
                      {lesson.title}
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setVocabSelfTest((prev) => !prev);
                      setRevealedVocabTerms({});
                    }}
                    className="dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap shrink-0"
                  >
                    {vocabSelfTest ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Show Definitions
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Blur Definitions
                      </>
                    )}
                  </button>
                </div>

                {/* Plain-English Overview, Analogy & IB Exam Blueprint */}
                <section className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-indigo-700">Core Concept Summary</p>
                    <p className={`text-slate-800 ${bodyTextClass}`}>{lesson.beginnerWelcome}</p>
                    <p className={`text-slate-800 ${bodyTextClass}`}>{lesson.coreExplanation}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 space-y-1">
                    <p className="text-xs font-bold text-amber-800">
                      Mental Model · {lesson.everydayAnalogy.title}
                    </p>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {lesson.everydayAnalogy.scenario}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-bold text-slate-600 mb-1.5">Learning Objectives</p>
                      <ul className="space-y-1.5 text-sm text-slate-800">
                        {lesson.learningObjectives.map((obj) => (
                          <li key={obj} className="flex items-start gap-2">
                            <span className="font-bold text-indigo-600">·</span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 space-y-1.5 text-xs">
                      <p className="font-bold text-indigo-700">IB Exam Blueprint</p>
                      <p className="font-semibold text-slate-900">{lesson.examBlueprint.papers}</p>
                      <p className="text-slate-600 leading-relaxed">
                        {lesson.examBlueprint.whatExaminersReward}
                      </p>
                    </div>
                  </div>
                </section>

                {/* Cause -> Mechanism -> Outcome */}
                <section className="space-y-3">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Cause → Mechanism → Outcome
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {lesson.mechanismChain.map((stage, idx) => (
                      <div
                        key={stage.phase}
                        className={`p-4 rounded-xl border ${
                          idx === 0
                            ? 'bg-sky-50/60 border-sky-200/80'
                            : idx === 1
                            ? 'bg-indigo-50/60 border-indigo-200/80'
                            : 'bg-emerald-50/60 border-emerald-200/80'
                        }`}
                      >
                        <p className="text-xs font-bold text-slate-900">{stage.phase}</p>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Annotated Visual Diagram & Model Blueprint */}
                <section className="space-y-3">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Visual Diagram &amp; Model Blueprint
                  </h2>
                  <LessonDiagram
                    subjectId={subjectId}
                    topicId={lesson.topicId}
                    lessonTitle={lesson.title}
                    formulasOrFrameworks={lesson.formulasOrFrameworks}
                    showModelFlow
                  />
                </section>

                {/* Interactive Language Coach (French, Mandarin & Spanish) */}
                {getSpeechLangForTopic(lesson.topicId) && (
                  <section className="space-y-3">
                    <LanguageLearningCoach topicId={lesson.topicId} compact />
                  </section>
                )}

                {/* Key Definitions */}
                {lesson.keyDefinitions.length > 0 && (
                  <section className="space-y-3">
                    <h2 className="text-base font-extrabold text-slate-900">
                      {getSpeechLangForTopic(lesson.topicId)
                        ? 'Key Target-Language Vocabulary & Expressions'
                        : 'Key Terms & IB Definitions'}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {lesson.keyDefinitions.map((def) => {
                        const isHidden = vocabSelfTest && !revealedVocabTerms[def.term];
                        const noteSpeechLang = getSpeechLangForTopic(lesson.topicId);
                        return (
                          <div
                            key={def.term}
                            className="p-4 rounded-xl bg-white border border-slate-200"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-extrabold text-slate-900">{def.term}</p>
                              {noteSpeechLang && (
                                <button
                                  type="button"
                                  onClick={() => speakTargetLanguage(def.term, noteSpeechLang, false)}
                                  title="Listen to pronunciation"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 text-[11px] font-bold shrink-0 cursor-pointer"
                                >
                                  <Volume2 className="w-3 h-3" />
                                  Listen
                                </button>
                              )}
                            </div>
                            {isHidden ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedVocabTerms((prev) => ({ ...prev, [def.term]: true }))
                                }
                                className="mt-2 w-full text-left px-3 py-2 rounded-lg bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-600 hover:border-indigo-400 cursor-pointer"
                              >
                                Recall definition, then tap to reveal
                              </button>
                            ) : (
                              <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                                {def.definition}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Formulas & Frameworks */}
                {lesson.formulasOrFrameworks.length > 0 && (
                  <section className="space-y-3">
                    <h2 className="text-base font-extrabold text-slate-900">
                      Essential Formulas &amp; Frameworks
                    </h2>
                    <div className="space-y-2.5">
                      {lesson.formulasOrFrameworks.map((item) => (
                        <div
                          key={item.label}
                          className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                        >
                          <p className="text-xs font-bold text-indigo-700">{item.label}</p>
                          <p className="font-mono text-sm sm:text-base font-bold text-slate-900 bg-white px-3 py-2 rounded-lg border border-slate-200">
                            {item.expression}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {item.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Comparison Table */}
                {lesson.comparisonTable && lesson.comparisonTable.rows.length > 0 && (
                  <section className="space-y-3">
                    <h2 className="text-base font-extrabold text-slate-900">
                      {lesson.comparisonTable.title}
                    </h2>
                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200">
                            {lesson.comparisonTable.headers.map((h) => (
                              <th key={h} className="px-3.5 py-2.5 text-xs font-bold text-slate-700">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {lesson.comparisonTable.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-white">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3.5 py-2.5 text-sm leading-relaxed align-top ${
                                    cIdx === 0
                                      ? 'font-bold text-slate-900 bg-slate-50/50'
                                      : 'text-slate-700'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {/* Worked Example */}
                <section className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Worked IB Exam Walkthrough
                  </h2>
                  <ol className="space-y-3 pt-1">
                    {lesson.guidedSteps.map((gStep, gIdx) => (
                      <li key={gStep.label} className="flex items-start gap-2.5 text-sm">
                        <span className="w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5 tabular-nums">
                          {gIdx + 1}
                        </span>
                        <div className="min-w-0">
                          <span className="font-bold text-slate-900">{gStep.label}</span>
                          {gStep.markTag && (
                            <span className="text-xs font-bold text-indigo-600">
                              {' '}
                              · {gStep.markTag}
                            </span>
                          )}
                          <span className="block text-slate-700 leading-relaxed mt-0.5">
                            {gStep.content}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* Band 7 vs Common Mistake */}
                {lesson.commonMistakes.length > 0 && (
                  <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
                      <p className="text-xs font-bold text-rose-700 inline-flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5" />
                        Common Exam Mistake
                      </p>
                      <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                        {lesson.commonMistakes[0].mistake}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                      <p className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Band 7 Correction
                      </p>
                      <p className="mt-1.5 text-sm text-slate-900 leading-relaxed">
                        {lesson.commonMistakes[0].correction}
                      </p>
                    </div>
                  </section>
                )}

                {/* Markscheme Checklist */}
                <section className="space-y-2.5">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Examiner Markscheme Checklist
                  </h2>
                  <div className="space-y-2">
                    {lesson.markschemeChecklist.map((item, idx) => {
                      const checked = !!checkedMarkscheme[idx];
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() =>
                            setCheckedMarkscheme((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border flex items-start gap-2.5 transition-colors cursor-pointer ${
                            checked
                              ? 'bg-emerald-50/80 border-emerald-300'
                              : 'bg-white border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                              checked
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'border-slate-300'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                          </span>
                          <span className="text-sm text-slate-800 leading-relaxed">{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Quick Study Actions & Subtopic Navigation */}
                <div className="pt-5 border-t border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectStudyMode('lesson')}
                        className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Guided Lesson
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectStudyMode('flashcards')}
                        className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        Flashcards ({totalFlashcards})
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectStudyMode('quiz')}
                        className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        Practice Quiz ({totalQuestions})
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={onToggleComplete}
                      className="dojo-btn-soft px-3.5 py-2 text-xs whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isCompleted ? 'Marked Mastered' : 'Mark Mastered'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                    {prevLesson ? (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectLesson(
                            prevLesson.topicId,
                            prevLesson.subIndex,
                            prevLesson.microIndex,
                            'notes'
                          )
                        }
                        className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline cursor-pointer truncate"
                      >
                        <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{prevLesson.title}</span>
                      </button>
                    ) : (
                      <span />
                    )}
                    {nextLesson && (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectLesson(
                            nextLesson.topicId,
                            nextLesson.subIndex,
                            nextLesson.microIndex,
                            'notes'
                          )
                        }
                        className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline cursor-pointer truncate"
                      >
                        <span className="truncate">{nextLesson.title}</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ── EXTRA INTERACTIVE STUDY MODES (MATCH PAIRS / FILL-IN-THE-BLANK / TRUE-FALSE) ── */}
            {!hubMode && !standaloneMode && extraDrillMode && (
              <div className="space-y-6 animate-bite-reveal">
                {extraDrillMode === 'match' && (
                  <MatchPairsGame
                    pairs={matchPairs}
                    topicTitle={lesson.title}
                    onCompleteRound={() => {
                      if (!awardedDrillsRef.current.has('match')) {
                        awardedDrillsRef.current.add('match');
                        const delta = 15;
                        setSessionXp((x) => x + delta);
                        setXpBreakdown((b) => ({ ...b, flashcards: b.flashcards + delta }));
                        appendBadges(onAwardXp({ xpDelta: delta }));
                      }
                    }}
                  />
                )}

                {extraDrillMode === 'fill-blank' && (
                  <FillInBlankDrill
                    items={fillBlanks}
                    extraWordBank={lesson.keyDefinitions.map((d) => d.term)}
                    onCompleteDrill={() => {
                      if (!awardedDrillsRef.current.has('fill-blank')) {
                        awardedDrillsRef.current.add('fill-blank');
                        const delta = 15;
                        setSessionXp((x) => x + delta);
                        setXpBreakdown((b) => ({ ...b, questions: b.questions + delta }));
                        appendBadges(onAwardXp({ xpDelta: delta }));
                      }
                    }}
                  />
                )}

                {extraDrillMode === 'true-false' && (
                  <TrueFalseSprint
                    items={trueFalseItems}
                    onCompleteSprint={() => {
                      if (!awardedDrillsRef.current.has('true-false')) {
                        awardedDrillsRef.current.add('true-false');
                        const delta = 15;
                        setSessionXp((x) => x + delta);
                        setXpBreakdown((b) => ({ ...b, questions: b.questions + delta }));
                        appendBadges(onAwardXp({ xpDelta: delta }));
                      }
                    }}
                  />
                )}

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => handleSelectStudyMode('hub')}
                    className="dojo-btn-soft px-3.5 py-2 text-xs whitespace-nowrap"
                  >
                    <Home className="w-3.5 h-3.5" />
                    Back to Subtopic Hub
                  </button>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('flashcards')}
                      className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
                    >
                      Flashcards
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectStudyMode('quiz')}
                      className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
                    >
                      Practice Quiz
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── PHASE 1: GUIDED CONTINUOUS TEACHING FLOW ── */}
            {!hubMode && !standaloneMode && !extraDrillMode && currentStep.kind === 'teach' && currentStep.index !== undefined && (() => {
              const slideIdx = currentStep.index;
              const slide = lesson.teachingSlides[slideIdx];
              const visibleBites = currentTeachingBites.slice(0, revealedBitesCount);
              const nextStageStep = steps[stepIndex + 1];
              const chapterShortLabels = [
                'Big Picture',
                'Key Words',
                'How It Works',
                'Models & Rules',
                'Compare',
                'Band 7 Tips',
              ];

              return (
                <div className={isSpacious ? 'space-y-6' : 'space-y-5'}>
                  {/* 6-Chapter Teaching Story Arc Rail */}
                  <nav
                    aria-label="Teaching chapters"
                    className="flex items-center gap-1 overflow-x-auto pb-1 border-b border-slate-200/80"
                  >
                    {lesson.teachingSlides.map((st, idx) => {
                      const isActive = idx === slideIdx;
                      const isPassed = idx < slideIdx;
                      const shortName = chapterShortLabels[idx] || st.stepTag;
                      return (
                        <button
                          key={st.stepTag}
                          type="button"
                          onClick={() => {
                            setStepIndex(idx);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold whitespace-nowrap border-b-2 -mb-[5px] transition-colors cursor-pointer shrink-0 ${
                            isActive
                              ? `${theme.textAccent} border-current font-bold`
                              : isPassed
                              ? 'text-slate-700 border-transparent hover:text-indigo-700'
                              : 'text-slate-400 border-transparent hover:text-slate-700'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full text-[10px] font-bold inline-flex items-center justify-center tabular-nums ${
                              isActive
                                ? `${theme.sidebarActiveBg} text-white`
                                : isPassed
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {isPassed ? <Check className="w-2.5 h-2.5" strokeWidth={3} /> : idx + 1}
                          </span>
                          <span>{shortName}</span>
                        </button>
                      );
                    })}
                  </nav>

                  {/* Stage Header + Simple Summary Helper & Optional Focus Pacing Toggle */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className={`text-xs font-bold ${theme.textAccent}`}>
                        Chapter {slideIdx + 1} of {lesson.teachingSlides.length} · {slide.stepTag}
                      </p>
                      <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-snug">
                        {slideIdx === 0 ? lesson.title : slide.heading}
                      </h1>
                      {slideIdx === 0 ? (
                        <p className="mt-1.5 text-sm text-slate-500">
                          {unitCode} {unitTitle} · {lesson.readTime} · Guided flow from intuition to Band 7
                        </p>
                      ) : (
                        slide.subtitle && (
                          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                            {slide.subtitle}
                          </p>
                        )
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowSimpleSummary((prev) => !prev)}
                        className={
                          showSimpleSummary
                            ? 'dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap'
                            : 'dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap'
                        }
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                        {showSimpleSummary ? 'Hide Summary' : 'Simple Summary'}
                      </button>

                      {totalBitesInSlide > 1 && (
                        <button
                          type="button"
                          onClick={toggleFocusPacingMode}
                          title="Switch between smooth full-chapter flow and one-point-at-a-time focus mode"
                          className={
                            focusPacingMode
                              ? 'dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap'
                              : 'dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap'
                          }
                        >
                          <Layers className="w-3.5 h-3.5" />
                          {focusPacingMode ? 'Flow Mode' : 'One by One'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Conversational Chapter Opening Bridge */}
                  {slide.openingBridge && (
                    <div className="px-4 py-3.5 rounded-2xl bg-indigo-50/55 border border-indigo-100/90">
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {slide.openingBridge}
                      </p>
                    </div>
                  )}

                  {/* On-Demand Beginner Plain-English Crib Sheet */}
                  {showSimpleSummary && (
                    <div className="p-5 rounded-2xl bg-amber-50/90 border border-amber-200 space-y-3 animate-bite-reveal">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-amber-950 inline-flex items-center gap-1.5">
                          <Lightbulb className="w-4 h-4 text-amber-500" />
                          Simple 3-Point Summary (Plain English)
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowSimpleSummary(false)}
                          className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                      <div className="space-y-2 text-sm text-slate-800 leading-relaxed">
                        <p>
                          <span className="font-bold text-slate-950">The big idea in one sentence: </span>
                          {lesson.plainRecap.inOneSentence}
                        </p>
                        <p>
                          <span className="font-bold text-slate-950">Most important word to know: </span>
                          {lesson.plainRecap.keyTermToRemember}
                        </p>
                        <p>
                          <span className="font-bold text-slate-950">Main rule to remember: </span>
                          {lesson.plainRecap.mainRuleOrIdea}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Mini Progress Bar (shown only when Focus Pacing Mode is active) */}
                  {focusPacingMode && totalBitesInSlide > 1 && (
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {currentTeachingBites.map((bite, bIdx) => {
                        const unlocked = bIdx < revealedBitesCount;
                        return (
                          <span
                            key={bite.id}
                            className={`h-2 flex-1 rounded-full transition-all duration-200 ${
                              unlocked ? theme.progressFill : 'bg-slate-100'
                            }`}
                          />
                        );
                      })}
                    </div>
                  )}

                  {/* Smooth Vertical Teaching Flow Thread (connected editorial narrative, no fragmented box fatigue) */}
                  <div className="relative">
                    {visibleBites.map((bite, bIdx) => {
                      const isLastVisible = bIdx === visibleBites.length - 1;
                      const isHighlightedFocus = focusPacingMode && isLastVisible;

                      return (
                        <section
                          key={bite.id}
                          ref={isLastVisible ? latestBiteRef : null}
                          className={`relative pl-9 sm:pl-11 ${
                            isLastVisible ? 'pb-1' : 'pb-7 sm:pb-8'
                          } ${focusPacingMode ? 'animate-bite-reveal' : ''}`}
                        >
                          {/* Subtle vertical narrative connector thread linking each step */}
                          {!isLastVisible && (
                            <span
                              aria-hidden="true"
                              className="absolute left-[13px] sm:left-[15px] top-8 bottom-0 w-px bg-slate-200"
                            />
                          )}

                          {/* Step node */}
                          <span
                            className={`absolute left-0 top-0.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full text-xs font-bold inline-flex items-center justify-center tabular-nums transition-colors ${
                              isHighlightedFocus
                                ? `${theme.sidebarActiveBg} text-white shadow-xs`
                                : focusPacingMode && !isLastVisible
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-700 border border-slate-200/90'
                            }`}
                          >
                            {focusPacingMode && !isLastVisible ? (
                              <Check className="w-3.5 h-3.5" strokeWidth={3} />
                            ) : (
                              bIdx + 1
                            )}
                          </span>

                          {/* Clean editorial section container */}
                          <div
                            className={
                              isHighlightedFocus
                                ? 'rounded-2xl border border-indigo-200 bg-white p-4 sm:p-5 shadow-xs'
                                : 'pt-0.5'
                            }
                          >
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <h2 className="text-sm sm:text-[15px] font-bold text-slate-900 tracking-tight">
                                {bite.label}
                              </h2>
                              {focusPacingMode && isLastVisible && (
                                <span className="text-[11px] font-bold text-indigo-600 tabular-nums shrink-0">
                                  Point {bIdx + 1} of {totalBitesInSlide}
                                </span>
                              )}
                            </div>
                            {bite.content}
                          </div>
                        </section>
                      );
                    })}
                  </div>

                  {/* Focus Mode Next Point Prompt OR Smooth Narrative Chapter Handoff */}
                  {hasMoreBitesInSlide ? (
                    <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-indigo-50/75 border border-indigo-200">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-indigo-700">
                          Up Next · Point {revealedBitesCount + 1} of {totalBitesInSlide}
                        </p>
                        <p className="text-sm font-bold text-slate-900 truncate mt-0.5">
                          {currentTeachingBites[revealedBitesCount]?.label}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={revealNextBite}
                        className="dojo-btn-primary px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
                      >
                        Continue Reading
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="mt-2 pt-5 border-t border-slate-200 space-y-4">
                      {slide.closingTransition && (
                        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <div className="min-w-0 flex-1 space-y-1">
                            <p className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              Up Next{nextStageStep ? ` · ${nextStageStep.shortLabel}` : ''} (+{XP_REWARDS.teachingStep} XP)
                            </p>
                            <p className="text-sm text-slate-700 leading-relaxed">
                              {slide.closingTransition}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={goNextStep}
                            className="dojo-btn-primary px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
                          >
                            {nextStageStep ? `Next: ${nextStageStep.shortLabel}` : 'Continue'}
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {onAskTutor && (
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                          <span>Want a simpler explanation, extra example, or homework help on this part?</span>
                          <button
                            type="button"
                            onClick={() =>
                              onAskTutor(
                                `Can you explain "${slide.heading}" in ${lesson.title} in simpler words with another quick example?`,
                                slide.stepTag
                              )
                            }
                            className="inline-flex items-center gap-1.5 font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Ask Study Tutor about this chapter
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* ── OPTIONAL LIVE INTERACTIVE LAB (PART OF PHASE 1) ── */}
            {!hubMode && !standaloneMode && !extraDrillMode && currentStep.kind === 'lab' && lesson.interactiveLabId && (
              <div className="space-y-5">
                <div>
                  <p className={`text-xs font-bold inline-flex items-center gap-1.5 ${theme.textAccent}`}>
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Phase 1 · Interactive Concept Lab
                  </p>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    Explore {lesson.title} Live
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {getSpeechLangForTopic(lesson.topicId)
                      ? 'Listen to native pronunciation, practice the core grammar patterns interactively, and explore a Band 7 bilingual model text before trying flashcards and exam questions.'
                      : 'Adjust the variables below to observe how the IB relationship behaves before moving to the worked example and flashcards.'}
                  </p>
                </div>

                <InteractiveConceptLab labId={lesson.interactiveLabId} topicId={lesson.topicId} />
              </div>
            )}

            {/* ── GUIDED IB WORKED WALKTHROUGH (END OF PHASE 1) ── */}
            {!hubMode && !standaloneMode && !extraDrillMode && currentStep.kind === 'walkthrough' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className={`text-xs font-bold ${theme.textAccent}`}>
                      Phase 2 · Guided IB Worked Example
                    </p>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                      See How Full Marks Are Earned Step by Step
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Predict each next step in your head before revealing it — watch how method
                      and accuracy marks stack up.
                    </p>
                  </div>

                  {hasMoreWorkedSteps ? (
                    <button
                      type="button"
                      onClick={() => setRevealedStepsCount(lesson.guidedSteps.length)}
                      className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
                    >
                      Reveal All {lesson.guidedSteps.length} Steps
                    </button>
                  ) : (
                    lesson.guidedSteps.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setRevealedStepsCount(1)}
                        className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
                      >
                        Reset Steps
                      </button>
                    )
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-indigo-50/75 border border-indigo-200/80">
                  <p className="text-xs font-bold text-indigo-950">Worked-Example Tip</p>
                  <p className="mt-1 text-sm text-slate-800 leading-relaxed">
                    Try predicting the next line in your head before revealing each step — active
                    prediction locks in IB exam method marks.
                  </p>
                </div>

                {/* Progress bars for worked steps */}
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {lesson.guidedSteps.map((st, idx) => (
                    <span
                      key={st.label}
                      className={`h-2 flex-1 rounded-full transition-all duration-200 ${
                        idx < revealedStepsCount ? theme.progressFill : 'bg-slate-100'
                      }`}
                    />
                  ))}
                </div>

                <div className="space-y-3.5">
                  {lesson.guidedSteps.slice(0, revealedStepsCount).map((step, idx) => {
                    const isNewest = idx === revealedStepsCount - 1;
                    return (
                      <div
                        key={step.label}
                        ref={isNewest ? latestBiteRef : null}
                        className={`animate-bite-reveal rounded-2xl border-2 p-5 ${
                          isNewest
                            ? 'bg-white border-indigo-400 shadow-sm'
                            : 'bg-slate-50/75 border-slate-200/80'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b border-slate-100">
                          <p className="text-xs font-bold text-slate-900 inline-flex items-center gap-2">
                            <span
                              className={`w-6 h-6 rounded-lg text-[11px] font-bold inline-flex items-center justify-center tabular-nums ${
                                isNewest
                                  ? `${theme.sidebarActiveBg} text-white`
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span>{step.label}</span>
                          </p>
                          <div className="flex items-center gap-2 shrink-0">
                            {step.markTag && (
                              <span className="text-[11px] font-bold text-indigo-700 font-mono">
                                {step.markTag}
                              </span>
                            )}
                            {!isNewest && (
                              <Check className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={3} />
                            )}
                          </div>
                        </div>
                        <p className={`text-slate-800 ${bodyTextClass}`}>{step.content}</p>
                        {isNewest && hasMoreWorkedSteps && (
                          <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                            <span className="text-xs font-bold text-indigo-600 tabular-nums">
                              Step {revealedStepsCount} of {lesson.guidedSteps.length}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setRevealedStepsCount((count) =>
                                  Math.min(lesson.guidedSteps.length, count + 1)
                                );
                                scrollToLatestBite();
                              }}
                              className="dojo-btn-primary px-4 py-2 text-xs"
                            >
                              Reveal Next Step
                              <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {onAskTutor && (
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>Not sure why one of the worked steps works that way?</span>
                    <button
                      type="button"
                      onClick={() =>
                        onAskTutor(
                          `Can you break down the worked example for "${lesson.title}" even more slowly and show me why each step earns IB marks?`,
                          'Guided Worked Example'
                        )
                      }
                      className="inline-flex items-center gap-1.5 font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Ask Study Tutor about this worked example
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ── PHASE 2: INTERACTIVE IN-LESSON FLASHCARDS (TERMS & DEFINITIONS) ── */}
            {!hubMode && !standaloneMode && !extraDrillMode && currentStep.kind === 'flashcards' && currentFlashcard && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-indigo-600">
                      Phase 2 · Terms &amp; Definitions Flashcards (+{XP_REWARDS.lessonFlashcard} XP
                      per Mastered Card)
                    </p>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                      Lock In Every Key Term &amp; Formula
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Recall the definition for each term mentally, flip the card to verify, and
                      rate your mastery.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFlashcardDefFirst((prev) => !prev);
                        setFlashcardFlipped(false);
                      }}
                      className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap shrink-0"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      {flashcardDefFirst ? 'Definition → Term' : 'Term → Definition'}
                    </button>
                    <span className="text-xs font-bold text-emerald-700 tabular-nums">
                      {masteredFlashcardsCount} / {totalFlashcards} mastered
                    </span>
                  </div>
                </div>

                {/* Card Index Selector Row */}
                <div className="flex flex-wrap items-center gap-2">
                  {lesson.lessonFlashcards.map((fc, idx) => {
                    const rated = flashcardRatings[fc.id];
                    const isCurrent = idx === flashcardIndex;
                    return (
                      <button
                        key={fc.id}
                        type="button"
                        onClick={() => {
                          setFlashcardIndex(idx);
                          setFlashcardFlipped(false);
                        }}
                        className={`min-w-[70px] flex-1 py-2 px-2 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer tabular-nums whitespace-nowrap ${
                          isCurrent
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                            : rated === 'got-it'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        Card {idx + 1}
                        {rated === 'got-it' ? ' ✓' : rated === 'again' ? ' · Again' : ''}
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Flip Flashcard (Term/Concept <-> Definition) */}
                <div className="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50/60 via-white to-amber-50/40 shadow-sm p-6 sm:p-8 min-h-[280px] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-indigo-100 text-xs text-slate-500">
                      <span className="font-bold text-indigo-700">
                        {flashcardFlipped
                          ? flashcardDefFirst
                            ? currentFlashcard.category || 'Matching Term'
                            : 'Definition & Key Breakdown'
                          : flashcardDefFirst
                          ? 'Definition'
                          : currentFlashcard.category || 'Key Term'}
                      </span>
                      <span className="tabular-nums font-bold">
                        Flashcard {flashcardIndex + 1} of {totalFlashcards}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setFlashcardFlipped((f) => !f)}
                      className="w-full text-left mt-5 cursor-pointer group focus:outline-none"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {flashcardDefFirst
                          ? 'Definition'
                          : currentFlashcard.category || 'Term / Concept'}
                      </p>
                      <h3
                        className={`mt-1.5 font-extrabold text-slate-900 leading-snug group-hover:text-indigo-900 transition-colors ${
                          flashcardDefFirst ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {flashcardDefFirst ? currentFlashcard.back : currentFlashcard.front}
                      </h3>
                    </button>

                    {flashcardFlipped && (
                      <div className="mt-6 pt-5 border-t border-indigo-100 space-y-3 animate-bite-reveal">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                            {flashcardDefFirst
                              ? currentFlashcard.category || 'Matching Term'
                              : 'Definition & Key Breakdown'}
                          </p>
                          <p
                            className={`mt-1.5 text-slate-900 leading-relaxed ${
                              flashcardDefFirst ? 'text-xl font-extrabold' : 'text-sm sm:text-base'
                            }`}
                          >
                            {flashcardDefFirst ? currentFlashcard.front : currentFlashcard.back}
                          </p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-slate-800 leading-relaxed">
                          <span className="font-bold text-amber-900">Examiner Tip: </span>
                          {currentFlashcard.tip}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 pt-4 border-t border-indigo-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={flashcardIndex === 0}
                        onClick={() => {
                          setFlashcardIndex((i) => Math.max(0, i - 1));
                          setFlashcardFlipped(false);
                        }}
                        aria-label="Previous flashcard"
                        className="dojo-btn-soft p-2.5"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={flashcardIndex >= totalFlashcards - 1}
                        onClick={() => {
                          setFlashcardIndex((i) => Math.min(totalFlashcards - 1, i + 1));
                          setFlashcardFlipped(false);
                        }}
                        aria-label="Next flashcard"
                        className="dojo-btn-soft p-2.5"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {!flashcardFlipped ? (
                      <button
                        type="button"
                        onClick={() => setFlashcardFlipped(true)}
                        className="dojo-btn-primary px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap"
                      >
                        Reveal {flashcardDefFirst ? 'Term' : 'Definition'}
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setFlashcardFlipped(false)}
                          className="dojo-btn-soft px-3 py-2 text-xs whitespace-nowrap"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Hide
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRateLessonCard('again')}
                          className="dojo-btn-secondary px-4 py-2 text-xs whitespace-nowrap"
                        >
                          Review Again
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRateLessonCard('got-it')}
                          className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Got It (+{XP_REWARDS.lessonFlashcard} XP)
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {reviewedFlashcardsCount === totalFlashcards && (
                  <p className="text-xs font-bold text-emerald-700 text-center">
                    All {totalFlashcards} flashcards reviewed — try Match Pairs, Fill Blanks, or
                    Practice Questions next!
                  </p>
                )}
              </div>
            )}

            {/* ── PHASE 3: MULTI-QUESTION PRACTICE CHECK (EXAMINER STYLE) ── */}
            {!hubMode && !standaloneMode && !extraDrillMode && currentStep.kind === 'question' && currentStep.index !== undefined && (() => {
              const qIdx = currentStep.index;
              const question = lesson.practiceQuestions[qIdx];
              const chosen = quizSelections[qIdx];
              const isAnswered = chosen !== undefined;
              const isCorrect = isAnswered && chosen === question.correctIndex;
              const awardedForQ = questionXpAwarded[qIdx] ?? 0;

              return (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`text-xs font-bold ${theme.textAccent}`}>
                      Phase 4 · IB Practice Question {qIdx + 1} of {totalQuestions}
                    </p>
                    <div className="flex items-center gap-3 text-xs font-bold text-slate-700 tabular-nums">
                      {combo >= 2 && (
                        <span className="inline-flex items-center gap-1 text-orange-600">
                          <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                          {combo}× Combo
                        </span>
                      )}
                      <span>
                        Score: {correctQuestionsCount} / {answeredQuestionsCount}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                    {question.question}
                  </h2>

                  {/* Optional Concept Hint Toggle */}
                  {preferences.showQuestionHints && !isAnswered && (() => {
                    const hintFormula =
                      lesson.formulasOrFrameworks[
                        qIdx % Math.max(1, lesson.formulasOrFrameworks.length)
                      ];
                    const hintDef =
                      lesson.keyDefinitions[qIdx % Math.max(1, lesson.keyDefinitions.length)];
                    const hintText = hintFormula
                      ? `${hintFormula.label}: ${hintFormula.expression} — ${hintFormula.note}`
                      : hintDef
                      ? `${hintDef.term}: ${hintDef.definition}`
                      : lesson.coreExplanation;
                    const isHintOpen = Boolean(shownQuestionHints[qIdx]);

                    return (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setShownQuestionHints((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }))
                          }
                          className="dojo-btn-soft px-3.5 py-1.5 text-xs"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {isHintOpen ? 'Hide Syllabus Hint' : 'Show Syllabus Hint'}
                        </button>
                        {isHintOpen && (
                          <div className="mt-2.5 p-4 rounded-xl bg-amber-50/90 border-2 border-amber-200 text-xs sm:text-sm text-slate-800 leading-relaxed animate-bite-reveal">
                            <span className="font-bold text-amber-900">Syllabus hint: </span>
                            {hintText}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Tactile Multiple-Choice Cards with Keycaps */}
                  <div className="space-y-3">
                    {question.options.map((opt, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const isChosen = chosen === optIdx;
                      const isRight = optIdx === question.correctIndex;

                      let optionClasses =
                        'bg-white border-slate-200 text-slate-800 shadow-[0_3px_0_0_rgba(148,163,184,0.28)] hover:border-indigo-400 hover:bg-indigo-50/30 hover:shadow-[0_4px_0_0_rgba(79,70,229,0.2)]';
                      let keycapClasses = 'bg-slate-100 border-slate-300 text-slate-700';

                      if (isAnswered) {
                        if (isRight) {
                          optionClasses =
                            'bg-emerald-50 border-emerald-500 text-slate-900 shadow-[0_3px_0_0_#10b981]';
                          keycapClasses = 'bg-emerald-600 border-emerald-600 text-white';
                        } else if (isChosen) {
                          optionClasses =
                            'bg-rose-50 border-rose-500 text-slate-900 shadow-[0_3px_0_0_#f43f5e]';
                          keycapClasses = 'bg-rose-600 border-rose-600 text-white';
                        } else {
                          optionClasses = 'bg-white border-slate-200 text-slate-400 shadow-none';
                          keycapClasses = 'bg-slate-50 border-slate-200 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectQuizOption(qIdx, optIdx)}
                          className={`dojo-option-btn ${optionClasses}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg border-2 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5 ${keycapClasses}`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm sm:text-base leading-relaxed flex-1">
                            {opt}
                          </span>
                          {isAnswered && isRight && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          {isAnswered && isChosen && !isRight && (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-5 rounded-2xl border-2 animate-bite-reveal ${
                        isCorrect
                          ? 'border-emerald-300 bg-emerald-50/85'
                          : 'border-rose-300 bg-rose-50/85'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p
                            className={`text-xs font-bold inline-flex items-center gap-1.5 ${
                              isCorrect ? 'text-emerald-800' : 'text-rose-800'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                Spot on — Mark Awarded!
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4 text-rose-600" />
                                Close! Correct answer is{' '}
                                {String.fromCharCode(65 + question.correctIndex)}
                              </>
                            )}
                          </p>
                          {awardedForQ > 0 && (
                            <span className="text-xs font-bold text-amber-800 tabular-nums">
                              +{awardedForQ} XP earned
                            </span>
                          )}
                        </div>
                        <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
                          {question.explanation}
                        </p>
                        {onAskTutor && (
                          <button
                            type="button"
                            onClick={() =>
                              onAskTutor(
                                `I just answered this practice question on "${lesson.title}": "${question.question}". Can you explain clearly why option ${String.fromCharCode(
                                  65 + question.correctIndex
                                )} is right and how to spot it faster?`,
                                'Practice Question'
                              )
                            }
                            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Still unsure? Ask Study Tutor to explain this question
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* ── PHASE 4: LESSON COMPLETE SUMMARY SCREEN WITH XP BREAKDOWN ── */}
            {!hubMode && !standaloneMode && !extraDrillMode && currentStep.kind === 'complete' && (
              <div className="text-center py-4 space-y-6 animate-bite-reveal">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>

                <div>
                  <p className={`text-xs font-bold ${theme.textAccent}`}>
                    Lesson Complete! · {subjectName} ({level})
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {lesson.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                    Awesome work! You went step by step through every concept, diagram, flashcard,
                    and IB practice question.
                  </p>
                </div>

                {/* Gamification XP Reward Ledger */}
                <div className="max-w-xl mx-auto p-5 rounded-3xl bg-gradient-to-br from-amber-50 via-white to-indigo-50/80 border-2 border-amber-200 text-left space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-amber-200/70">
                    <div>
                      <p className="text-xs font-bold text-amber-800">Scholar XP Earned</p>
                      <p className="text-2xl font-extrabold text-indigo-600 tabular-nums mt-0.5">
                        +{sessionXp} XP
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-900">
                        Level {rankInfo.current.level} · {rankInfo.current.title}
                      </p>
                      <p className="text-xs text-slate-600 tabular-nums mt-0.5">
                        {gamification.xp.toLocaleString()} total XP · {gamification.streakDays}-day
                        streak
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div className="p-3 rounded-xl bg-white border border-indigo-100">
                      <span className="block text-slate-500">Teaching</span>
                      <span className="font-bold text-indigo-700 tabular-nums">
                        +{xpBreakdown.teaching} XP
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-sky-100">
                      <span className="block text-slate-500">Flashcards</span>
                      <span className="font-bold text-sky-700 tabular-nums">
                        +{xpBreakdown.flashcards} XP
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-emerald-100">
                      <span className="block text-slate-500">Questions</span>
                      <span className="font-bold text-emerald-700 tabular-nums">
                        +{xpBreakdown.questions} XP
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-amber-200">
                      <span className="block text-slate-500">Bonuses</span>
                      <span className="font-bold text-amber-700 tabular-nums">
                        +{xpBreakdown.completionBonus + xpBreakdown.perfectBonus} XP
                      </span>
                    </div>
                  </div>

                  {/* Rank Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">
                        {rankInfo.next
                          ? `Progress to Level ${rankInfo.next.level} (${rankInfo.next.title})`
                          : 'Highest Scholar Rank Achieved'}
                      </span>
                      <span className="font-bold text-indigo-700 tabular-nums">
                        {rankInfo.progressPct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full bg-white rounded-full overflow-hidden border border-indigo-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-400 transition-all"
                        style={{ width: `${Math.max(rankInfo.progressPct, 4)}%` }}
                      />
                    </div>
                  </div>

                  {/* Newly Unlocked Badges Banner */}
                  {newlyUnlockedBadges.length > 0 && (
                    <div className="pt-3 border-t border-amber-200/80 space-y-2">
                      <p className="text-xs font-bold text-amber-900">
                        New Scholar Badge{newlyUnlockedBadges.length > 1 ? 's' : ''} Unlocked!
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {newlyUnlockedBadges.map((badge) => (
                          <div
                            key={badge.id}
                            className="p-3 rounded-xl bg-white border-2 border-amber-300 flex items-center gap-3"
                          >
                            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                              {badge.romanNumeral}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 truncate">
                                {badge.title}
                              </p>
                              <p className="text-xs text-slate-600 leading-snug">
                                {badge.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 3-Part Performance Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-xl mx-auto">
                  <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200">
                    <p className="text-xs font-semibold text-indigo-700">Teaching Stages</p>
                    <p className="text-lg font-bold text-slate-900 mt-1 tabular-nums">
                      {lesson.teachingSlides.length + (lesson.interactiveLabId ? 2 : 1)} /{' '}
                      {lesson.teachingSlides.length + (lesson.interactiveLabId ? 2 : 1)}
                    </p>
                    <p className="text-xs text-slate-500">Content &amp; worked example</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200">
                    <p className="text-xs font-semibold text-sky-700">Lesson Flashcards</p>
                    <p className="text-lg font-bold text-slate-900 mt-1 tabular-nums">
                      {masteredFlashcardsCount} / {totalFlashcards}
                    </p>
                    <p className="text-xs text-slate-500">Rated Got It</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                    <p className="text-xs font-semibold text-emerald-700">Practice Questions</p>
                    <p className="text-lg font-bold text-slate-900 mt-1 tabular-nums">
                      {correctQuestionsCount} / {totalQuestions}
                    </p>
                    <p className="text-xs text-slate-500">
                      {correctQuestionsCount === totalQuestions && totalQuestions > 0
                        ? `Perfect score (+${XP_REWARDS.perfectQuizBonus} XP)`
                        : 'Correct answers'}
                    </p>
                  </div>
                </div>

                {/* Course Mastery Progress Snapshot */}
                <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">
                      {subjectName} ({level}) Mastery
                    </span>
                    <span className={`font-bold tabular-nums ${theme.textAccent}`}>
                      {completedCourseLessonsCount}/{totalCourseLessons} ({courseMasteryPct}%)
                    </span>
                  </div>
                  <div className="mt-2.5 h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${theme.progressFill}`}
                      style={{ width: `${Math.max(courseMasteryPct, 3)}%` }}
                    />
                  </div>
                </div>

                {/* Primary Next Actions */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLesson(
                          nextLesson.topicId,
                          nextLesson.subIndex,
                          nextLesson.microIndex
                        )
                      }
                      className="dojo-btn-primary px-6 py-3 text-sm"
                    >
                      Start Next Lesson
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onBackToSyllabus}
                    className="dojo-btn-secondary px-5 py-3 text-sm"
                  >
                    <BookOpen className="w-4 h-4" />
                    Back to {subjectName} Syllabus
                  </button>
                </div>

                {nextLesson && (
                  <p className="text-xs text-slate-500">
                    Up next: <span className="font-bold text-slate-900">{nextLesson.title}</span>
                  </p>
                )}

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-center gap-5 text-xs">
                  <button
                    type="button"
                    onClick={() => setStepIndex(0)}
                    className="inline-flex items-center gap-1.5 font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Review Lesson Again
                  </button>
                  <button
                    type="button"
                    onClick={onToggleComplete}
                    className="font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </article>
      </main>

      {/* Sticky Bottom Tactile Action Bar (hidden on Subtopic Homepage, Notes, Extra Drills & Lesson Complete screen) */}
      {!hubMode && !isCompleteScreen && !standaloneMode && !extraDrillMode && (
        <footer className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 sm:px-6 py-3.5">
          <div className="max-w-3xl w-full mx-auto flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrevStep}
              disabled={stepIndex === 0}
              className="dojo-btn-secondary px-4 py-2.5 text-xs sm:text-sm whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
              {preferences.keyboardNavigation ? (
                <>
                  <span>Press</span>
                  <span className="dojo-keycap px-2 py-0.5 text-[11px]">Space</span>
                  <span>or</span>
                  <span className="dojo-keycap px-1.5 py-0.5 text-[11px]">→</span>
                  <span>for next step</span>
                </>
              ) : (
                <span>Step-by-step guided study</span>
              )}
            </div>

            <button
              type="button"
              onClick={handlePrimaryAdvance}
              className="dojo-btn-primary px-5 sm:px-6 py-2.5 text-xs sm:text-sm whitespace-nowrap"
            >
              {primaryButtonLabel}
              {hasMoreBitesInSlide || hasMoreWorkedSteps ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </footer>
      )}

      {/* Slide-Over Lesson Outline & Sibling Lessons Drawer */}
      {outlineOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={() => setOutlineOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full max-w-sm bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
            <div className="px-5 h-15 border-b border-slate-200 flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-slate-900">Lesson Outline</p>
              <button
                type="button"
                onClick={() => setOutlineOpen(false)}
                aria-label="Close lesson outline"
                className="dojo-btn-soft p-1.5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <div>
                <p className="text-xs font-bold text-slate-500 mb-2.5">Stages in This Lesson</p>
                <div className="space-y-1.5">
                  {steps.slice(0, learningStepsCount).map((st, idx) => {
                    const isCurrent = idx === stepIndex;
                    const isVisited = idx < stepIndex || isCompleteScreen;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          setHubMode(false);
                          setStandaloneMode(null);
                          setExtraDrillMode(null);
                          setStepIndex(idx);
                          setOutlineOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 flex items-center justify-between gap-2.5 transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-xs'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`text-xs tabular-nums shrink-0 ${
                              isCurrent ? 'text-indigo-100' : 'text-slate-400'
                            }`}
                          >
                            {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                          </span>
                          <span className="text-xs truncate">
                            {st.phase} · {st.title}
                          </span>
                        </div>
                        {isVisited && !isCurrent && (
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" strokeWidth={3} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {siblingLessons.length > 1 && (
                <div className="pt-5 border-t border-slate-200">
                  <p className="text-xs font-bold text-slate-500 mb-2.5">
                    More in {parentSubtopicTitle}
                  </p>
                  <div className="space-y-1.5">
                    {siblingLessons.map((sib) => {
                      const isCurrent = sib.microIndex === lesson.microIndex;
                      return (
                        <button
                          key={sib.id}
                          type="button"
                          onClick={() => {
                            onSelectLesson(lesson.topicId, lesson.subIndex, sib.microIndex);
                            setOutlineOpen(false);
                          }}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 flex items-start justify-between gap-2.5 transition-all cursor-pointer ${
                            isCurrent
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                              : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'
                          }`}
                        >
                          <span className="text-xs font-semibold leading-snug flex-1">
                            {sib.title}
                            {sib.hlOnly ? ' · HL' : ''}
                          </span>
                          {sib.isCompleted && (
                            <Check
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                isCurrent ? 'text-white' : 'text-emerald-600'
                              }`}
                              strokeWidth={3}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {(prevLesson || nextLesson) && (
                <div className="pt-5 border-t border-slate-200 space-y-2">
                  <p className="text-xs font-bold text-slate-500">Course Navigation</p>
                  {prevLesson && (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectLesson(
                          prevLesson.topicId,
                          prevLesson.subIndex,
                          prevLesson.microIndex
                        );
                        setOutlineOpen(false);
                      }}
                      className="dojo-card-interactive w-full text-left px-3.5 py-2.5"
                    >
                      <span className="block text-xs text-slate-500">Previous Lesson</span>
                      <span className="block text-xs font-bold text-slate-900 truncate mt-0.5">
                        {prevLesson.title}
                      </span>
                    </button>
                  )}
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectLesson(
                          nextLesson.topicId,
                          nextLesson.subIndex,
                          nextLesson.microIndex
                        );
                        setOutlineOpen(false);
                      }}
                      className="dojo-card-interactive w-full text-left px-3.5 py-2.5"
                    >
                      <span className="block text-xs text-slate-500">Next Lesson</span>
                      <span className="block text-xs font-bold text-slate-900 truncate mt-0.5">
                        {nextLesson.title}
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onToggleComplete}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
              >
                {isCompleted ? 'Marked Complete ✓' : 'Mark Complete'}
              </button>
              <button
                type="button"
                onClick={onBackToSyllabus}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                Exit to Syllabus
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

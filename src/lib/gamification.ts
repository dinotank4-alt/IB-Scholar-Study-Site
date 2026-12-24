export type DailyXpGoal = 100 | 250 | 500;

export const DAILY_XP_GOAL_OPTIONS: DailyXpGoal[] = [100, 250, 500];

export interface GamificationState {
  xp: number;
  streakDays: number;
  longestStreak: number;
  lastStudyDate: string; // '' or 'YYYY-MM-DD'
  dailyXpGoal: DailyXpGoal;
  todayXp: number;
  todayDate: string; // '' or 'YYYY-MM-DD'
  lessonsToday: number;
  questionsCorrectToday: number;
  perfectQuizzes: number;
  bestCombo: number;
  unlockedBadges: string[];
  studyDays: string[]; // recent YYYY-MM-DD dates (max 30)
  claimedQuests: string[]; // 'YYYY-MM-DD:questId' (max 10)
}

export const DEFAULT_GAMIFICATION: GamificationState = {
  xp: 0,
  streakDays: 0,
  longestStreak: 0,
  lastStudyDate: '',
  dailyXpGoal: 250,
  todayXp: 0,
  todayDate: '',
  lessonsToday: 0,
  questionsCorrectToday: 0,
  perfectQuizzes: 0,
  bestCombo: 0,
  unlockedBadges: [],
  studyDays: [],
  claimedQuests: [],
};

export const XP_REWARDS = {
  teachingStep: 10,
  lessonFlashcard: 10,
  practiceQuestionBase: 25,
  practiceQuestionCombo2: 30,
  practiceQuestionCombo3: 40,
  lessonComplete: 100,
  perfectQuizBonus: 50,
  globalFlashcardMastered: 15,
  paper1Correct: 20,
  coreMilestone: 40,
} as const;

export interface ScholarRank {
  level: number;
  title: string;
  minXp: number;
  diplomaNote: string;
}

export const SCHOLAR_RANKS: ScholarRank[] = [
  { level: 1, title: 'Novice Candidate', minXp: 0, diplomaNote: 'Beginning the Diploma journey' },
  { level: 2, title: 'Apprentice Scholar', minXp: 250, diplomaNote: 'Building steady revision discipline' },
  { level: 3, title: 'Syllabus Explorer', minXp: 600, diplomaNote: 'Mapping core concepts across subjects' },
  { level: 4, title: 'Analytical Thinker', minXp: 1100, diplomaNote: 'Connecting theory to exam evidence' },
  { level: 5, title: 'Higher Level Contender', minXp: 1800, diplomaNote: 'Mastering multi-step IB analysis' },
  { level: 6, title: 'Markscheme Strategist', minXp: 2700, diplomaNote: 'Writing with examiner precision' },
  { level: 7, title: 'Band 6 Fellow', minXp: 3800, diplomaNote: 'Consistent distinction-level recall' },
  { level: 8, title: 'Diploma Honours', minXp: 5200, diplomaNote: 'Commanding cross-subject mastery' },
  { level: 9, title: 'Band 7 Laureate', minXp: 7000, diplomaNote: 'Top-band conceptual fluency' },
  { level: 10, title: '45-Point Grandmaster', minXp: 9500, diplomaNote: 'Peak IBDP academic excellence' },
];

export interface RankProgress {
  current: ScholarRank;
  next: ScholarRank | null;
  xpInLevel: number;
  xpForNextLevel: number;
  progressPct: number;
}

export function getRankForXp(xp: number): RankProgress {
  const safeXp = Math.max(0, Math.floor(xp));
  let current = SCHOLAR_RANKS[0];
  let next: ScholarRank | null = SCHOLAR_RANKS[1] ?? null;

  for (let i = 0; i < SCHOLAR_RANKS.length; i++) {
    if (safeXp >= SCHOLAR_RANKS[i].minXp) {
      current = SCHOLAR_RANKS[i];
      next = SCHOLAR_RANKS[i + 1] ?? null;
    } else {
      break;
    }
  }

  if (!next) {
    return {
      current,
      next: null,
      xpInLevel: safeXp - current.minXp,
      xpForNextLevel: 0,
      progressPct: 100,
    };
  }

  const span = Math.max(1, next.minXp - current.minXp);
  const xpInLevel = safeXp - current.minXp;
  return {
    current,
    next,
    xpInLevel,
    xpForNextLevel: span,
    progressPct: Math.min(100, Math.round((xpInLevel / span) * 100)),
  };
}

export interface BadgeContext {
  completedLessonsCount: number;
  masteredGlobalCardsCount: number;
  coreCompletedCount: number;
  gamification: GamificationState;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  category: 'Lessons' | 'Precision' | 'Streaks' | 'Scholar';
  romanNumeral: string;
  check: (ctx: BadgeContext) => boolean;
  progressLabel: (ctx: BadgeContext) => string;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-lesson',
    title: 'First Syllabus Step',
    description: 'Complete your first full IB micro-lesson.',
    category: 'Lessons',
    romanNumeral: 'I',
    check: (c) => c.completedLessonsCount >= 1,
    progressLabel: (c) => `${Math.min(c.completedLessonsCount, 1)} / 1 lesson`,
  },
  {
    id: 'five-lessons',
    title: 'Dedicated Candidate',
    description: 'Complete 5 IB micro-lessons across your courses.',
    category: 'Lessons',
    romanNumeral: 'V',
    check: (c) => c.completedLessonsCount >= 5,
    progressLabel: (c) => `${Math.min(c.completedLessonsCount, 5)} / 5 lessons`,
  },
  {
    id: 'twenty-lessons',
    title: 'Syllabus Tactician',
    description: 'Complete 20 IB micro-lessons across your syllabus.',
    category: 'Lessons',
    romanNumeral: 'XX',
    check: (c) => c.completedLessonsCount >= 20,
    progressLabel: (c) => `${Math.min(c.completedLessonsCount, 20)} / 20 lessons`,
  },
  {
    id: 'fifty-lessons',
    title: 'Archival Scholar',
    description: 'Complete 50 IB micro-lessons with sustained depth.',
    category: 'Lessons',
    romanNumeral: 'L',
    check: (c) => c.completedLessonsCount >= 50,
    progressLabel: (c) => `${Math.min(c.completedLessonsCount, 50)} / 50 lessons`,
  },
  {
    id: 'perfect-quiz',
    title: 'Band 7 Precision',
    description: 'Score 3 out of 3 on a lesson practice check.',
    category: 'Precision',
    romanNumeral: 'VII',
    check: (c) => c.gamification.perfectQuizzes >= 1,
    progressLabel: (c) => `${Math.min(c.gamification.perfectQuizzes, 1)} / 1 perfect check`,
  },
  {
    id: 'five-perfect',
    title: 'Markscheme Master',
    description: 'Achieve 5 perfect 3/3 lesson practice checks.',
    category: 'Precision',
    romanNumeral: 'MM',
    check: (c) => c.gamification.perfectQuizzes >= 5,
    progressLabel: (c) => `${Math.min(c.gamification.perfectQuizzes, 5)} / 5 perfect checks`,
  },
  {
    id: 'combo-three',
    title: 'Sharp Momentum',
    description: 'Answer 3 consecutive practice questions correctly in one lesson.',
    category: 'Precision',
    romanNumeral: 'III',
    check: (c) => c.gamification.bestCombo >= 3,
    progressLabel: (c) => `${Math.min(c.gamification.bestCombo, 3)} / 3 combo streak`,
  },
  {
    id: 'streak-three',
    title: '3-Day Study Streak',
    description: 'Earn XP on 3 consecutive calendar days.',
    category: 'Streaks',
    romanNumeral: 'D3',
    check: (c) => c.gamification.longestStreak >= 3 || c.gamification.streakDays >= 3,
    progressLabel: (c) =>
      `${Math.min(Math.max(c.gamification.longestStreak, c.gamification.streakDays), 3)} / 3 days`,
  },
  {
    id: 'streak-seven',
    title: '7-Day Scholar Streak',
    description: 'Maintain an unbroken 7-day study streak.',
    category: 'Streaks',
    romanNumeral: 'D7',
    check: (c) => c.gamification.longestStreak >= 7 || c.gamification.streakDays >= 7,
    progressLabel: (c) =>
      `${Math.min(Math.max(c.gamification.longestStreak, c.gamification.streakDays), 7)} / 7 days`,
  },
  {
    id: 'flashcard-adept',
    title: 'Active Recall Adept',
    description: 'Rate 10 global IB flashcards as Mastered.',
    category: 'Scholar',
    romanNumeral: 'AR',
    check: (c) => c.masteredGlobalCardsCount >= 10,
    progressLabel: (c) => `${Math.min(c.masteredGlobalCardsCount, 10)} / 10 cards mastered`,
  },
  {
    id: 'core-architect',
    title: 'Core Architect',
    description: 'Complete at least 3 Extended Essay or CAS milestones.',
    category: 'Scholar',
    romanNumeral: 'EE',
    check: (c) => c.coreCompletedCount >= 3,
    progressLabel: (c) => `${Math.min(c.coreCompletedCount, 3)} / 3 core milestones`,
  },
  {
    id: 'xp-thousand',
    title: '1,000 XP Honours',
    description: 'Accumulate 1,000 Scholar XP across lessons, cards, and drills.',
    category: 'Scholar',
    romanNumeral: 'M',
    check: (c) => c.gamification.xp >= 1000,
    progressLabel: (c) => `${Math.min(c.gamification.xp, 1000)} / 1,000 XP`,
  },
];

export interface DailyQuestStatus {
  id: string;
  title: string;
  description: string;
  current: number;
  target: number;
  rewardXp: number;
  completed: boolean;
  claimed: boolean;
}

export function getTodayDateString(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateString(now: Date = new Date()): string {
  const prev = new Date(now);
  prev.setDate(prev.getDate() - 1);
  return getTodayDateString(prev);
}

export function normalizeGamificationForToday(
  state: GamificationState,
  now: Date = new Date()
): GamificationState {
  const today = getTodayDateString(now);
  const yesterday = getYesterdayDateString(now);

  const isSameDay = state.todayDate === today;
  const streakStillAlive =
    state.lastStudyDate === today || state.lastStudyDate === yesterday;

  return {
    ...state,
    streakDays: streakStillAlive ? state.streakDays : 0,
    todayDate: today,
    todayXp: isSameDay ? state.todayXp : 0,
    lessonsToday: isSameDay ? state.lessonsToday : 0,
    questionsCorrectToday: isSameDay ? state.questionsCorrectToday : 0,
    claimedQuests: state.claimedQuests.filter((key) => key.startsWith(`${today}:`)).slice(0, 10),
  };
}

export function getDailyQuests(
  rawState: GamificationState,
  now: Date = new Date()
): DailyQuestStatus[] {
  const state = normalizeGamificationForToday(rawState, now);
  const today = state.todayDate;

  const defs = [
    {
      id: 'daily-lesson',
      title: 'Complete 1 IB Lesson',
      description: 'Finish all teaching steps, flashcards, and questions in one lesson today.',
      current: state.lessonsToday,
      target: 1,
      rewardXp: 75,
    },
    {
      id: 'daily-questions',
      title: 'Answer 5 Questions Correctly',
      description: 'Score 5 right answers across lesson checks or Paper 1 drills today.',
      current: state.questionsCorrectToday,
      target: 5,
      rewardXp: 50,
    },
    {
      id: 'daily-xp-goal',
      title: `Reach ${state.dailyXpGoal} Daily XP`,
      description: 'Hit your daily XP study target to lock in sustained momentum.',
      current: state.todayXp,
      target: state.dailyXpGoal,
      rewardXp: 100,
    },
  ];

  return defs.map((q) => {
    const claimed = state.claimedQuests.includes(`${today}:${q.id}`);
    return {
      ...q,
      current: Math.min(q.current, q.target),
      completed: q.current >= q.target,
      claimed,
    };
  });
}

export function getLastSevenDaysActivity(
  studyDays: string[],
  now: Date = new Date()
): { date: string; label: string; studied: boolean; isToday: boolean }[] {
  const set = new Set(studyDays);
  const weekdayShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const out: { date: string; label: string; studied: boolean; isToday: boolean }[] = [];

  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(now);
    d.setDate(d.getDate() - offset);
    const key = getTodayDateString(d);
    out.push({
      date: key,
      label: weekdayShort[d.getDay()],
      studied: set.has(key),
      isToday: offset === 0,
    });
  }
  return out;
}

export interface XpEventInput {
  xpDelta: number;
  lessonCompleted?: boolean;
  questionCorrect?: boolean;
  perfectQuiz?: boolean;
  comboAchieved?: number;
  completedLessonsCount: number;
  masteredGlobalCardsCount: number;
  coreCompletedCount: number;
}

export function applyXpEvent(
  prevState: GamificationState,
  event: XpEventInput,
  now: Date = new Date()
): { nextState: GamificationState; newlyUnlockedBadges: BadgeDefinition[] } {
  const today = getTodayDateString(now);
  const yesterday = getYesterdayDateString(now);
  const base = normalizeGamificationForToday(prevState, now);

  const safeDelta = Math.max(0, Math.round(event.xpDelta));
  const nextXp = Math.min(1000000, base.xp + safeDelta);
  const nextTodayXp = Math.min(50000, base.todayXp + safeDelta);

  let nextStreak = base.streakDays;
  let nextLastStudyDate = base.lastStudyDate;
  let nextStudyDays = [...base.studyDays];

  if (safeDelta > 0) {
    if (base.lastStudyDate === today) {
      nextStreak = Math.max(1, base.streakDays);
    } else if (base.lastStudyDate === yesterday) {
      nextStreak = base.streakDays + 1;
    } else {
      nextStreak = 1;
    }
    nextLastStudyDate = today;
    if (!nextStudyDays.includes(today)) {
      nextStudyDays = [...nextStudyDays, today].slice(-30);
    }
  }

  const nextLongestStreak = Math.max(base.longestStreak, nextStreak);
  const nextLessonsToday = base.lessonsToday + (event.lessonCompleted ? 1 : 0);
  const nextQuestionsCorrectToday =
    base.questionsCorrectToday + (event.questionCorrect ? 1 : 0);
  const nextPerfectQuizzes = base.perfectQuizzes + (event.perfectQuiz ? 1 : 0);
  const nextBestCombo = Math.max(base.bestCombo, event.comboAchieved ?? 0);

  const candidateState: GamificationState = {
    ...base,
    xp: nextXp,
    streakDays: nextStreak,
    longestStreak: nextLongestStreak,
    lastStudyDate: nextLastStudyDate,
    todayXp: nextTodayXp,
    todayDate: today,
    lessonsToday: nextLessonsToday,
    questionsCorrectToday: nextQuestionsCorrectToday,
    perfectQuizzes: nextPerfectQuizzes,
    bestCombo: nextBestCombo,
    studyDays: nextStudyDays,
  };

  // Evaluate badges
  const existingSet = new Set(candidateState.unlockedBadges);
  const newlyUnlockedBadges: BadgeDefinition[] = [];
  const ctx: BadgeContext = {
    completedLessonsCount: event.completedLessonsCount,
    masteredGlobalCardsCount: event.masteredGlobalCardsCount,
    coreCompletedCount: event.coreCompletedCount,
    gamification: candidateState,
  };

  for (const badge of BADGE_DEFINITIONS) {
    if (!existingSet.has(badge.id) && badge.check(ctx)) {
      existingSet.add(badge.id);
      newlyUnlockedBadges.push(badge);
    }
  }

  const nextState: GamificationState = {
    ...candidateState,
    unlockedBadges: Array.from(existingSet).slice(0, 20),
  };

  return { nextState, newlyUnlockedBadges };
}

export function claimDailyQuest(
  prevState: GamificationState,
  questId: string,
  counts: {
    completedLessonsCount: number;
    masteredGlobalCardsCount: number;
    coreCompletedCount: number;
  },
  now: Date = new Date()
): { nextState: GamificationState; awardedXp: number; newlyUnlockedBadges: BadgeDefinition[] } {
  const quests = getDailyQuests(prevState, now);
  const targetQuest = quests.find((q) => q.id === questId);
  if (!targetQuest || !targetQuest.completed || targetQuest.claimed) {
    return { nextState: prevState, awardedXp: 0, newlyUnlockedBadges: [] };
  }

  const today = getTodayDateString(now);
  const normalized = normalizeGamificationForToday(prevState, now);
  const claimKey = `${today}:${questId}`;
  const withClaim: GamificationState = {
    ...normalized,
    claimedQuests: Array.from(new Set([...normalized.claimedQuests, claimKey])).slice(0, 10),
  };

  const { nextState, newlyUnlockedBadges } = applyXpEvent(
    withClaim,
    {
      xpDelta: targetQuest.rewardXp,
      completedLessonsCount: counts.completedLessonsCount,
      masteredGlobalCardsCount: counts.masteredGlobalCardsCount,
      coreCompletedCount: counts.coreCompletedCount,
    },
    now
  );

  return { nextState, awardedXp: targetQuest.rewardXp, newlyUnlockedBadges };
}

export function sanitizeGamificationState(raw: unknown): GamificationState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_GAMIFICATION };
  }
  const obj = raw as Record<string, unknown>;
  const clampInt = (v: unknown, min: number, max: number, fallback: number): number => {
    const n = typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : fallback;
    return Math.max(min, Math.min(max, n));
  };
  const cleanDate = (v: unknown): string => {
    if (typeof v !== 'string') return '';
    return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '';
  };

  const rawGoal = obj.dailyXpGoal;
  const dailyXpGoal: DailyXpGoal =
    rawGoal === 100 || rawGoal === 250 || rawGoal === 500 ? rawGoal : 250;

  const unlockedBadges = Array.isArray(obj.unlockedBadges)
    ? Array.from(
        new Set(
          obj.unlockedBadges
            .filter((b): b is string => typeof b === 'string' && /^[a-z0-9-]+$/.test(b))
            .map((b) => b.slice(0, 32))
        )
      ).slice(0, 20)
    : [];

  const studyDays = Array.isArray(obj.studyDays)
    ? Array.from(
        new Set(
          obj.studyDays.filter(
            (d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)
          )
        )
      ).slice(-30)
    : [];

  const claimedQuests = Array.isArray(obj.claimedQuests)
    ? Array.from(
        new Set(
          obj.claimedQuests
            .filter(
              (q): q is string =>
                typeof q === 'string' && /^\d{4}-\d{2}-\d{2}:[a-z0-9-]+$/.test(q)
            )
            .map((q) => q.slice(0, 48))
        )
      ).slice(0, 10)
    : [];

  return {
    xp: clampInt(obj.xp, 0, 1000000, 0),
    streakDays: clampInt(obj.streakDays, 0, 3650, 0),
    longestStreak: clampInt(obj.longestStreak, 0, 3650, 0),
    lastStudyDate: cleanDate(obj.lastStudyDate),
    dailyXpGoal,
    todayXp: clampInt(obj.todayXp, 0, 50000, 0),
    todayDate: cleanDate(obj.todayDate),
    lessonsToday: clampInt(obj.lessonsToday, 0, 500, 0),
    questionsCorrectToday: clampInt(obj.questionsCorrectToday, 0, 5000, 0),
    perfectQuizzes: clampInt(obj.perfectQuizzes, 0, 10000, 0),
    bestCombo: clampInt(obj.bestCombo, 0, 1000, 0),
    unlockedBadges,
    studyDays,
    claimedQuests,
  };
}

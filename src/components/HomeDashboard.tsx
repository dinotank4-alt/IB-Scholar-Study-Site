import { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  Calculator,
  Check,
  ClipboardCheck,
  Flame,
  Layers,
  Palette,
  Play,
  Sparkles,
  Upload,
} from 'lucide-react';
import { IB_SUBJECTS, type SubjectData } from '../data/subjects';
import { getNestedLessonsForSubtopic } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import { FLASHCARDS, PRACTICE_QUESTIONS } from '../data/studyTools';
import type { ExamSession, GradeLevel } from '../lib/firebase';
import {
  getDailyQuests,
  getLastSevenDaysActivity,
  getRankForXp,
  type GamificationState,
} from '../lib/gamification';
import { getBannerSpec, type UserCustomization } from '../lib/customization';
import type { ProfilePictureAdjustments } from '../lib/profilePhoto';
import { ProfileAvatar } from './ProfileAvatar';
import type { ActiveLessonSession } from './SyllabusExplorer';
import type { WorkspaceView } from './CourseSidebar';

interface UpNextLessonItem {
  subjectId: string;
  subjectShortName: string;
  level: 'HL' | 'SL';
  topicId: string;
  topicCode: string;
  subIndex: number;
  parentSubtopicTitle: string;
  microIndex: number;
  lessonId: string;
  title: string;
  readTime: string;
}

interface HomeDashboardProps {
  studentName: string;
  gradeLevel: GradeLevel;
  examSession: ExamSession;
  targetScore: number;
  selectedCourseIds: string[];
  hlCourseIds: string[];
  completedLessons: Record<string, boolean>;
  completedLessonsCount: number;
  masteredFlashcardsCount: number;
  answeredQuizCount: number;
  quizAccuracy: number | null;
  projectedScore: number;
  diplomaEligible: boolean;
  casVerifiedCount: number;
  customSetsCount: number;
  gamification: GamificationState;
  customization: UserCustomization;
  profilePhotoUrl?: string | null;
  pfpAdjustments?: Partial<ProfilePictureAdjustments>;
  onStartLesson: (session: ActiveLessonSession) => void;
  onSelectCourse: (subjectId: string) => void;
  onSelectView: (view: WorkspaceView) => void;
  onClaimQuest: (questId: string) => void;
  onOpenQuickCustomize: () => void;
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getExamCountdownLabel(examSession: ExamSession): string {
  const [monthStr, yearStr] = examSession.split(' ');
  const year = Number(yearStr) || 2027;
  const monthIndex = monthStr === 'Nov' ? 10 : 4;
  const target = new Date(year, monthIndex, 1);
  const diffMs = target.getTime() - new Date().getTime();
  const days = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  return days === 0 ? `${examSession} underway` : `${days} days to ${examSession}`;
}

function findNextLessonForSubject(
  subject: SubjectData,
  level: 'HL' | 'SL',
  completedLessons: Record<string, boolean>
): UpNextLessonItem | null {
  const relevantTopics = subject.topics.filter((t) => (level === 'HL' ? true : !t.hlOnly));
  let firstFallback: UpNextLessonItem | null = null;

  for (const topic of relevantTopics) {
    for (let subIndex = 0; subIndex < topic.subtopics.length; subIndex++) {
      const subTitle = topic.subtopics[subIndex];
      const nested = getNestedLessonsForSubtopic(topic.id, subIndex).filter((m) =>
        level === 'HL' ? true : !m.hlOnly
      );
      for (const micro of nested) {
        const item: UpNextLessonItem = {
          subjectId: subject.id,
          subjectShortName: subject.shortName,
          level,
          topicId: topic.id,
          topicCode: topic.code,
          subIndex,
          parentSubtopicTitle: subTitle,
          microIndex: micro.microIndex,
          lessonId: micro.id,
          title: micro.title,
          readTime: micro.readTime,
        };
        if (!firstFallback) firstFallback = item;
        if (!completedLessons[micro.id]) {
          return item;
        }
      }
    }
  }

  return firstFallback;
}

export function HomeDashboard({
  studentName,
  gradeLevel,
  examSession,
  targetScore,
  selectedCourseIds,
  hlCourseIds,
  completedLessons,
  masteredFlashcardsCount,
  answeredQuizCount,
  quizAccuracy,
  projectedScore,
  customSetsCount,
  gamification,
  customization,
  profilePhotoUrl,
  pfpAdjustments,
  onStartLesson,
  onSelectCourse,
  onSelectView,
  onClaimQuest,
  onOpenQuickCustomize,
}: HomeDashboardProps) {
  const mySubjects = useMemo(
    () => IB_SUBJECTS.filter((s) => selectedCourseIds.includes(s.id)),
    [selectedCourseIds]
  );

  const upNextQueue = useMemo(() => {
    const items: UpNextLessonItem[] = [];
    for (const subj of mySubjects) {
      const level: 'HL' | 'SL' = hlCourseIds.includes(subj.id) ? 'HL' : 'SL';
      const next = findNextLessonForSubject(subj, level, completedLessons);
      if (next) items.push(next);
    }
    return items.slice(0, 4);
  }, [mySubjects, hlCourseIds, completedLessons]);

  const primaryNextLesson = upNextQueue[0] ?? null;
  const rankInfo = getRankForXp(gamification.xp);
  const dailyQuests = getDailyQuests(gamification);
  const sevenDays = getLastSevenDaysActivity(gamification.studyDays);
  const dailyGoalPct = Math.min(
    100,
    Math.round((gamification.todayXp / gamification.dailyXpGoal) * 100)
  );
  const countdownLabel = getExamCountdownLabel(examSession);
  const greeting = getTimeGreeting();

  const totalEnrolledLessons = useMemo(() => {
    let total = 0;
    for (const subj of mySubjects) {
      const level: 'HL' | 'SL' = hlCourseIds.includes(subj.id) ? 'HL' : 'SL';
      const relevantTopics = subj.topics.filter((t) => (level === 'HL' ? true : !t.hlOnly));
      for (const topic of relevantTopics) {
        topic.subtopics.forEach((_, idx) => {
          total += getNestedLessonsForSubtopic(topic.id, idx).filter((m) =>
            level === 'HL' ? true : !m.hlOnly
          ).length;
        });
      }
    }
    return total;
  }, [mySubjects, hlCourseIds]);

  const completedEnrolledLessons = useMemo(() => {
    let done = 0;
    for (const subj of mySubjects) {
      const level: 'HL' | 'SL' = hlCourseIds.includes(subj.id) ? 'HL' : 'SL';
      const relevantTopics = subj.topics.filter((t) => (level === 'HL' ? true : !t.hlOnly));
      for (const topic of relevantTopics) {
        topic.subtopics.forEach((_, idx) => {
          const nested = getNestedLessonsForSubtopic(topic.id, idx).filter((m) =>
            level === 'HL' ? true : !m.hlOnly
          );
          for (const n of nested) {
            if (completedLessons[n.id]) done += 1;
          }
        });
      }
    }
    return done;
  }, [mySubjects, hlCourseIds, completedLessons]);

  const overallCoursePct =
    totalEnrolledLessons > 0 ? Math.round((completedEnrolledLessons / totalEnrolledLessons) * 100) : 0;

  const bannerSpec = getBannerSpec(customization.bannerTheme);

  return (
    <div className="space-y-9 max-w-5xl mx-auto">
      {/* 1. Focused Welcome Hero */}
      <section
        className={`rounded-3xl bg-gradient-to-br ${bannerSpec.subtleHeroClass} border p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs`}
      >
        <div className="min-w-0 max-w-2xl">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => onSelectView('settings')}
              title="Customize your profile"
              className="shrink-0 cursor-pointer hover:scale-[1.03] transition-transform"
            >
              <ProfileAvatar
                icon={customization.avatarIcon}
                color={customization.avatarColor}
                displayName={studentName}
                photoUrl={profilePhotoUrl}
                adjustments={pfpAdjustments}
                shape="circle"
                size="md"
              />
            </button>
            <div className="min-w-0">
              <p className="text-xs font-bold theme-accent-text-dark tabular-nums truncate">
                {gradeLevel} · Target {targetScore}/45 · {countdownLabel}
                {customization.scholarTag.trim() ? ` · ${customization.scholarTag.trim()}` : ''}
              </p>
              <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {greeting}, {studentName}
              </h1>
            </div>
          </div>

          {customization.studyMotto.trim() && (
            <p className="mt-3 text-xs sm:text-sm font-medium text-slate-600 italic">
              “{customization.studyMotto.trim()}”
            </p>
          )}

          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {primaryNextLesson ? (
              <>
                Ready for your next deep-dive? Continue{' '}
                <span className="font-bold text-slate-900">
                  {primaryNextLesson.subjectShortName}: {primaryNextLesson.title}
                </span>{' '}
                with step-by-step explanations, worked IB examples, and flashcards.
              </>
            ) : (
              'Pick any IB course below to learn step by step from first principles to Band 7 exam mastery.'
            )}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {primaryNextLesson ? (
              <button
                type="button"
                onClick={() =>
                  onStartLesson({
                    subjectId: primaryNextLesson.subjectId,
                    level: primaryNextLesson.level,
                    topicId: primaryNextLesson.topicId,
                    subIndex: primaryNextLesson.subIndex,
                    microIndex: primaryNextLesson.microIndex,
                  })
                }
                className="dojo-btn-primary px-6 py-3 text-sm whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                Continue Next Lesson
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectCourse(selectedCourseIds[0] || 'chemistry')}
                className="dojo-btn-primary px-6 py-3 text-sm whitespace-nowrap"
              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onSelectView('upload-studio')}
              className="dojo-btn-secondary px-4 py-2.5 text-sm whitespace-nowrap"
            >
              <Upload className="w-4 h-4 theme-accent-text" />
              Upload My Notes
            </button>

            <button
              type="button"
              onClick={onOpenQuickCustomize}
              className="dojo-btn-soft px-3.5 py-2.5 text-xs whitespace-nowrap"
            >
              <Palette className="w-3.5 h-3.5 theme-accent-text" />
              Customize Page
            </button>

            <button
              type="button"
              onClick={() => onSelectView('settings')}
              className="text-xs font-bold text-slate-500 hover:text-slate-900 hover:underline cursor-pointer whitespace-nowrap px-1"
            >
              Edit profile &amp; courses
            </button>
          </div>
        </div>
      </section>

      {/* 1B. Clean Unboxed Study Progress Snapshot Strip */}
      {customization.showProgressStrip && (
        <section
          aria-label="Study progress overview"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 px-1 border-y border-slate-200/80"
        >
          <div className="pr-3">
            <p className="text-xs font-semibold text-slate-500">Course Mastery</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
              {completedEnrolledLessons}
              <span className="text-sm font-semibold text-slate-400">/{totalEnrolledLessons}</span>
            </p>
            <p className="text-xs theme-accent-text font-semibold mt-0.5 tabular-nums">
              {overallCoursePct}% across {mySubjects.length} courses
            </p>
          </div>

        <div className="md:border-l md:border-slate-200/80 md:pl-5 pr-3">
          <p className="text-xs font-semibold text-slate-500">Daily XP Goal</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {gamification.todayXp}
            <span className="text-sm font-semibold text-slate-400">
              /{gamification.dailyXpGoal}
            </span>
          </p>
          <p className="text-xs text-emerald-600 font-semibold mt-0.5 tabular-nums">
            {dailyGoalPct >= 100 ? 'Goal reached today' : `${dailyGoalPct}% complete`}
          </p>
        </div>

        <div className="md:border-l md:border-slate-200/80 md:pl-5 pr-3">
          <p className="text-xs font-semibold text-slate-500">Study Streak</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {gamification.streakDays}
            <span className="text-sm font-semibold text-slate-400"> days</span>
          </p>
          <p className="text-xs text-orange-600 font-semibold mt-0.5">
            Lv {rankInfo.current.level} · {rankInfo.current.title}
          </p>
        </div>

        <div className="md:border-l md:border-slate-200/80 md:pl-5">
          <p className="text-xs font-semibold text-slate-500">Projected Diploma</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
            {projectedScore}
            <span className="text-sm font-semibold text-slate-400">/45</span>
          </p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5 tabular-nums">
            Target {targetScore}/45 · {masteredFlashcardsCount} cards mastered
          </p>
        </div>
        </section>
      )}

      {/* 2. Your Courses Grid */}
      <section>
        <div className="flex items-baseline justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Your IB Courses</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any subject to explore units, step-by-step lessons, worked examples &amp; drills
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectView('settings')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline cursor-pointer whitespace-nowrap"
          >
            Manage courses
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mySubjects.map((subject) => {
            const theme = getSubjectTheme(subject.id);
            const level: 'HL' | 'SL' = hlCourseIds.includes(subject.id) ? 'HL' : 'SL';
            const relevantTopics = subject.topics.filter((t) => (level === 'HL' ? true : !t.hlOnly));
            let totalLessons = 0;
            let doneLessons = 0;
            for (const topic of relevantTopics) {
              topic.subtopics.forEach((_, idx) => {
                const nested = getNestedLessonsForSubtopic(topic.id, idx).filter((m) =>
                  level === 'HL' ? true : !m.hlOnly
                );
                totalLessons += nested.length;
                for (const n of nested) {
                  if (completedLessons[n.id]) doneLessons += 1;
                }
              });
            }
            const pct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectCourse(subject.id)}
                className="dojo-card-interactive text-left overflow-hidden flex flex-col justify-between group"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${theme.bannerGradient}`} />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-bold ${theme.textAccent}`}>
                        Group {subject.group} · {level}
                      </span>
                      <span className="tabular-nums font-bold text-slate-600">
                        {doneLessons}/{totalLessons}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1.5 group-hover:text-indigo-700 transition-colors">
                      {subject.name}
                    </h3>
                  </div>

                  <div className="mt-5">
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${theme.progressFill}`}
                        style={{ width: `${Math.max(pct, doneLessons > 0 ? 6 : 0)}%` }}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
                      <span>
                        {relevantTopics.length} units · {pct}%
                      </span>
                      <span className={`font-bold inline-flex items-center gap-1 ${theme.textAccent}`}>
                        Open
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean 4-Tile Study Tools Row */}
        {customization.showStudyTools && (
          <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => onSelectView('flashcards')}
              className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-all text-left cursor-pointer shadow-2xs"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 truncate">
                <Layers className="w-4 h-4 text-indigo-600 shrink-0" />
                Flashcards
              </span>
              <span className="text-xs font-bold text-indigo-600 tabular-nums shrink-0">
                {masteredFlashcardsCount}/{FLASHCARDS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectView('exam-prep')}
              className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 transition-all text-left cursor-pointer shadow-2xs"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 truncate">
                <ClipboardCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                Practice Quiz
              </span>
              <span className="text-xs font-bold text-emerald-600 tabular-nums shrink-0">
                {quizAccuracy !== null
                  ? `${quizAccuracy}%`
                  : `${answeredQuizCount}/${PRACTICE_QUESTIONS.length}`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectView('score-planner')}
              className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 hover:bg-amber-50/40 transition-all text-left cursor-pointer shadow-2xs"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 truncate">
                <Calculator className="w-4 h-4 text-amber-600 shrink-0" />
                Score Planner
              </span>
              <span className="text-xs font-bold text-amber-700 tabular-nums shrink-0">
                {projectedScore}/45
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectView('core')}
              className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-violet-300 hover:bg-violet-50/40 transition-all text-left cursor-pointer shadow-2xs"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 truncate">
                <Award className="w-4 h-4 text-violet-600 shrink-0" />
                DP Core
              </span>
              <span className="text-xs font-semibold text-violet-700 shrink-0">TOK · EE · CAS</span>
            </button>
          </div>
        )}

        {/* Upload Your Own Content & Generate Study Options Banner */}
        {customization.showUploadBanner && (
          <button
            type="button"
            onClick={() => onSelectView('upload-studio')}
            className="mt-4 w-full dojo-card-interactive p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-11 h-11 rounded-2xl theme-accent-bg flex items-center justify-center shrink-0 shadow-xs">
                <Upload className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold theme-accent-text inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Upload &amp; Generate Study Studio
                </p>
                <p className="text-sm sm:text-base font-extrabold text-slate-900 transition-colors">
                  Turn your own notes, PDFs, or photos into flashcards, quizzes &amp; matching games
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold theme-accent-text-dark whitespace-nowrap shrink-0">
              {customSetsCount > 0 ? `${customSetsCount} saved packs` : 'Open Studio'}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>
        )}
      </section>

      {/* 3. Today's Study Queue & Daily Quests */}
      {(customization.showUpNext || customization.showDailyQuests) && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Up Next Lessons */}
          {customization.showUpNext && (
            <div
              className={`${
                customization.showDailyQuests ? 'lg:col-span-7' : 'lg:col-span-12'
              } dojo-card overflow-hidden`}
            >
              <div className="px-5 py-4 border-b border-slate-100 flex items-baseline justify-between gap-2">
                <h2 className="text-base font-extrabold text-slate-900">Up Next for You</h2>
                <span className="text-xs text-slate-500">Jump right into your next step</span>
              </div>

          {upNextQueue.length === 0 ? (
            <div className="p-6 text-sm text-slate-500">
              Select a course above to start your next lesson.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {upNextQueue.map((item) => {
                const theme = getSubjectTheme(item.subjectId);
                return (
                  <button
                    key={item.lessonId}
                    type="button"
                    onClick={() =>
                      onStartLesson({
                        subjectId: item.subjectId,
                        level: item.level,
                        topicId: item.topicId,
                        subIndex: item.subIndex,
                        microIndex: item.microIndex,
                      })
                    }
                    className="w-full text-left px-5 py-3.5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <p className={`text-xs font-bold truncate ${theme.textAccent}`}>
                        {item.subjectShortName} ({item.level}) · {item.topicCode}
                      </p>
                      <p className="text-sm font-bold text-slate-900 truncate mt-0.5 group-hover:text-indigo-700 transition-colors">
                        {item.title}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 inline-flex items-center gap-1 shrink-0">
                      Start
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                );
              })}
              </div>
            )}
            </div>
          )}

          {/* Right: Daily Streak & Quests */}
          {customization.showDailyQuests && (
            <div
              className={`${
                customization.showUpNext ? 'lg:col-span-5' : 'lg:col-span-12'
              } dojo-card p-5 space-y-5`}
            >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-indigo-600">
                  Lv {rankInfo.current.level} · {rankInfo.current.title}
                </p>
                <p className="text-base font-extrabold text-slate-900 mt-0.5 tabular-nums">
                  {gamification.todayXp} / {gamification.dailyXpGoal} XP today
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectView('achievements')}
              className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline cursor-pointer tabular-nums shrink-0"
            >
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
              {gamification.streakDays}d streak
            </button>
          </div>

          <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all"
              style={{ width: `${Math.max(dailyGoalPct, gamification.todayXp > 0 ? 6 : 0)}%` }}
            />
          </div>

          {/* Clean Daily Quests */}
          <div className="divide-y divide-slate-100 border-t border-slate-100 pt-1">
            {dailyQuests.map((quest) => (
              <div
                key={quest.id}
                className="py-2.5 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 truncate">{quest.title}</p>
                  <p className="text-slate-500 tabular-nums">
                    {quest.current}/{quest.target} · +{quest.rewardXp} XP
                  </p>
                </div>
                {quest.claimed ? (
                  <span className="text-emerald-600 font-bold shrink-0">Done ✓</span>
                ) : quest.completed ? (
                  <button
                    type="button"
                    onClick={() => onClaimQuest(quest.id)}
                    className="dojo-btn-primary px-3 py-1.5 text-xs whitespace-nowrap shrink-0"
                  >
                    Claim
                  </button>
                ) : (
                  <span className="text-slate-400 font-semibold tabular-nums shrink-0">
                    {Math.min(100, Math.round((quest.current / quest.target) * 100))}%
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Colorful 7-Day Activity Strip */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            {sevenDays.map((day) => (
              <div key={day.date} className="flex flex-col items-center gap-1">
                <span className="text-[11px] font-semibold text-slate-500">{day.label}</span>
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold ${
                    day.studied
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : day.isToday
                      ? 'border-2 border-indigo-500 text-indigo-700 bg-indigo-50'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {day.studied ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : '·'}
                </span>
              </div>
            ))}
          </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

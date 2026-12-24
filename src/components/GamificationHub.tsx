import { useState } from 'react';
import { Award, Check, CheckCircle2, Flame, Sparkles, Target, Trophy } from 'lucide-react';
import {
  BADGE_DEFINITIONS,
  DAILY_XP_GOAL_OPTIONS,
  SCHOLAR_RANKS,
  getDailyQuests,
  getLastSevenDaysActivity,
  getRankForXp,
  normalizeGamificationForToday,
  type DailyXpGoal,
  type GamificationState,
} from '../lib/gamification';

interface GamificationHubProps {
  gamification: GamificationState;
  completedLessonsCount: number;
  masteredGlobalCardsCount: number;
  coreCompletedCount: number;
  onChangeDailyGoal: (goal: DailyXpGoal) => void;
  onClaimQuest: (questId: string) => void;
}

type BadgeFilter = 'All' | 'Lessons' | 'Precision' | 'Streaks' | 'Scholar';

export function GamificationHub({
  gamification,
  completedLessonsCount,
  masteredGlobalCardsCount,
  coreCompletedCount,
  onChangeDailyGoal,
  onClaimQuest,
}: GamificationHubProps) {
  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>('All');
  const [showRankLadder, setShowRankLadder] = useState(false);

  const normalized = normalizeGamificationForToday(gamification);
  const rankInfo = getRankForXp(normalized.xp);
  const dailyQuests = getDailyQuests(normalized);
  const sevenDays = getLastSevenDaysActivity(normalized.studyDays);
  const dailyGoalPct = Math.min(
    100,
    Math.round((normalized.todayXp / normalized.dailyXpGoal) * 100)
  );

  const badgeContext = {
    completedLessonsCount,
    masteredGlobalCardsCount,
    coreCompletedCount,
    gamification: normalized,
  };

  const unlockedSet = new Set(normalized.unlockedBadges);
  const unlockedCount = BADGE_DEFINITIONS.filter(
    (b) => unlockedSet.has(b.id) || b.check(badgeContext)
  ).length;

  const visibleBadges =
    badgeFilter === 'All'
      ? BADGE_DEFINITIONS
      : BADGE_DEFINITIONS.filter((b) => b.category === badgeFilter);

  return (
    <div className="space-y-8">
      {/* Header Masthead: Scholar Rank & Level */}
      <section className="dojo-card overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-amber-400 via-orange-400 to-indigo-500 w-full" />
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Quests, Streaks &amp; Badges
                </p>
                <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                  Level {rankInfo.current.level} · {rankInfo.current.title}
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {rankInfo.current.diplomaNote}. Earn XP from every step-by-step lesson,
                  flashcard, practice check, and daily quest.
                </p>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 min-w-[180px] text-left sm:text-right">
              <p className="text-xs font-bold text-amber-800">Total Scholar XP</p>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums mt-0.5">
                {normalized.xp.toLocaleString()} XP
              </p>
              <p className="text-xs font-semibold text-amber-800 mt-0.5 tabular-nums">
                {unlockedCount} / {BADGE_DEFINITIONS.length} badges unlocked
              </p>
            </div>
          </div>

          {/* Rank Progress Meter */}
          <div className="p-5 rounded-2xl bg-indigo-50/55 border border-indigo-100 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-900">
                {rankInfo.next
                  ? `Next Rank: Level ${rankInfo.next.level} · ${rankInfo.next.title}`
                  : 'Maximum Scholar Rank Achieved (Level 10)'}
              </span>
              <span className="font-bold text-indigo-700 tabular-nums">
                {rankInfo.next
                  ? `${rankInfo.xpInLevel.toLocaleString()} / ${rankInfo.xpForNextLevel.toLocaleString()} XP (${rankInfo.progressPct}%)`
                  : '100%'}
              </span>
            </div>
            <div className="h-3 w-full bg-white rounded-full overflow-hidden border border-indigo-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-400 transition-all"
                style={{ width: `${Math.max(rankInfo.progressPct, 4)}%` }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs text-slate-600 tabular-nums">
                Best Quiz Combo: <strong className="text-orange-600">{normalized.bestCombo}×</strong>{' '}
                · Perfect 3/3 Checks:{' '}
                <strong className="text-emerald-700">{normalized.perfectQuizzes}</strong>
              </span>
              <button
                type="button"
                onClick={() => setShowRankLadder((v) => !v)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                {showRankLadder ? 'Hide All 10 Ranks' : 'View All 10 Scholar Ranks'}
              </button>
            </div>
          </div>

          {showRankLadder && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-2">
              {SCHOLAR_RANKS.map((rank) => {
                const reached = normalized.xp >= rank.minXp;
                const isCurrent = rank.level === rankInfo.current.level;
                return (
                  <div
                    key={rank.level}
                    className={`p-3.5 rounded-xl border-2 text-xs ${
                      isCurrent
                        ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                        : reached
                        ? 'bg-emerald-50/75 text-slate-900 border-emerald-200'
                        : 'bg-white text-slate-500 border-slate-200'
                    }`}
                  >
                    <p className="font-bold tabular-nums">
                      Lv {rank.level} · {rank.minXp.toLocaleString()} XP
                    </p>
                    <p className="font-bold mt-0.5 leading-snug">{rank.title}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Streak Tracker + Daily XP Goal Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 7-Day Study Streak Calendar */}
        <section className="lg:col-span-6 p-6 dojo-card space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-orange-600 inline-flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-500" />
                Daily Study Streak
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900 tabular-nums">
                {normalized.streakDays} {normalized.streakDays === 1 ? 'Day' : 'Days'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Longest Streak</p>
              <p className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                {normalized.longestStreak} {normalized.longestStreak === 1 ? 'day' : 'days'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {sevenDays.map((day) => (
              <div
                key={day.date}
                className={`p-2.5 rounded-xl border-2 text-center transition-colors ${
                  day.studied
                    ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white border-orange-500 shadow-xs'
                    : day.isToday
                    ? 'bg-amber-50 text-amber-900 border-amber-300'
                    : 'bg-slate-50 text-slate-400 border-slate-200'
                }`}
              >
                <span className="block text-xs font-bold">{day.label}</span>
                <span className="mt-1.5 inline-flex items-center justify-center w-5 h-5">
                  {day.studied ? (
                    <Check className="w-4 h-4" strokeWidth={3} />
                  ) : (
                    <span className="text-xs">—</span>
                  )}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Earn any XP each day — completing a lesson step, flipping flashcards, or answering a
            practice check — to keep your streak burning.
          </p>
        </section>

        {/* Daily XP Target & Selector */}
        <section className="lg:col-span-6 p-6 dojo-card space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-indigo-600 inline-flex items-center gap-1.5">
                <Target className="w-4 h-4 text-indigo-600" />
                Today&apos;s XP Goal
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900 tabular-nums">
                {normalized.todayXp} / {normalized.dailyXpGoal} XP
              </p>
            </div>
            <span className="text-sm font-bold text-emerald-700 tabular-nums">{dailyGoalPct}%</span>
          </div>

          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all"
              style={{ width: `${Math.max(dailyGoalPct, normalized.todayXp > 0 ? 5 : 0)}%` }}
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700">Select Daily Study Pace</p>
            <div className="grid grid-cols-3 gap-2">
              {DAILY_XP_GOAL_OPTIONS.map((goal) => {
                const selected = normalized.dailyXpGoal === goal;
                const paceLabel =
                  goal === 100
                    ? 'Steady (100 XP)'
                    : goal === 250
                    ? 'Focused (250 XP)'
                    : 'Intensive (500 XP)';
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => onChangeDailyGoal(goal)}
                    className={
                      selected
                        ? 'dojo-btn-primary px-3 py-2 text-xs'
                        : 'dojo-btn-soft px-3 py-2 text-xs'
                    }
                  >
                    {paceLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-slate-600">
            Today&apos;s activity:{' '}
            <span className="font-bold text-indigo-700">{normalized.lessonsToday}</span> lesson
            {normalized.lessonsToday === 1 ? '' : 's'} finished ·{' '}
            <span className="font-bold text-emerald-700">{normalized.questionsCorrectToday}</span>{' '}
            correct answer{normalized.questionsCorrectToday === 1 ? '' : 's'}.
          </p>
        </section>
      </div>

      {/* 3 Daily Quests */}
      <section className="p-6 dojo-card space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 inline-flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Daily Revision Quests
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Hit today&apos;s mini-targets and claim bonus XP. Quests refresh daily.
            </p>
          </div>
          <span className="text-xs font-bold text-indigo-600 tabular-nums">
            {dailyQuests.filter((q) => q.completed).length} / {dailyQuests.length} ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dailyQuests.map((quest) => {
            const pct = Math.min(100, Math.round((quest.current / quest.target) * 100));
            return (
              <div
                key={quest.id}
                className="p-5 rounded-2xl bg-gradient-to-br from-white to-indigo-50/40 border border-slate-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-indigo-600">Daily Quest</span>
                    <span className="text-xs font-bold text-amber-700 tabular-nums">
                      +{quest.rewardXp} XP
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-1.5">{quest.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {quest.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="text-slate-500">Progress</span>
                      <span className="font-bold text-slate-900">
                        {quest.current} / {quest.target}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          quest.completed ? 'bg-emerald-500' : 'bg-indigo-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {quest.claimed ? (
                    <div className="w-full py-2 px-3 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-800 text-xs font-bold inline-flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Claimed (+{quest.rewardXp} XP)
                    </div>
                  ) : quest.completed ? (
                    <button
                      type="button"
                      onClick={() => onClaimQuest(quest.id)}
                      className="dojo-btn-primary w-full py-2.5 px-3 text-xs"
                    >
                      Claim +{quest.rewardXp} XP Bonus
                    </button>
                  ) : (
                    <div className="w-full py-2 px-3 rounded-xl bg-white border border-slate-200 text-slate-500 text-xs font-bold text-center">
                      In Progress
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 12 IB Scholar Badges */}
      <section className="p-6 dojo-card space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 inline-flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              IB Scholar Badges
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Collect permanent honors for finishing lessons, acing checks, and keeping your streak
              alive.
            </p>
          </div>

          <div className="dojo-segmented flex-wrap gap-1">
            {(['All', 'Lessons', 'Precision', 'Streaks', 'Scholar'] as BadgeFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBadgeFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    badgeFilter === cat
                      ? 'bg-indigo-600 text-white shadow-[0_2px_0_0_#3730a3]'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleBadges.map((badge) => {
            const isUnlocked = unlockedSet.has(badge.id) || badge.check(badgeContext);
            return (
              <div
                key={badge.id}
                className={`p-5 rounded-2xl border-2 flex items-start gap-4 transition-all ${
                  isUnlocked
                    ? 'bg-gradient-to-br from-white to-amber-50/70 border-amber-300 shadow-xs'
                    : 'bg-slate-50/80 border-slate-200'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-2xl border-2 flex items-center justify-center text-xs font-bold shrink-0 ${
                    isUnlocked
                      ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white border-indigo-700 shadow-xs'
                      : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  {badge.romanNumeral}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-indigo-600">{badge.category}</span>
                    {isUnlocked ? (
                      <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        Unlocked
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Locked</span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5 leading-snug">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{badge.description}</p>
                  <p className="text-xs font-bold text-slate-800 mt-2 tabular-nums">
                    {badge.progressLabel(badgeContext)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

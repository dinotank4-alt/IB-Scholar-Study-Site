import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  HelpCircle,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';

interface SubtopicExamBlitzProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  parentSubtopicTitle: string;
  lesson: NestedMicroLesson;
  onAwardXp?: (xpDelta: number) => void;
  onStartQuiz?: () => void;
}

interface BlitzQuestion {
  id: string;
  category: 'Definition Snap' | 'Formula & Rule' | 'Trap Detector' | 'IB Quick Check';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface BlitzMiss {
  question: BlitzQuestion;
  chosenIndex: number;
}

function shuffleWithSeed<T>(items: T[], seedOffset: number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.abs((i * 31 + seedOffset * 17 + 13) % (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1).trimEnd()}…`;
}

export function SubtopicExamBlitz({
  subjectId,
  subjectName,
  level,
  unitCode,
  parentSubtopicTitle,
  lesson,
  onAwardXp,
  onStartQuiz,
}: SubtopicExamBlitzProps) {
  const theme = getSubjectTheme(subjectId);
  const bestScoreKey = `ib_blitz_best_v1_${lesson.id}`;

  const [durationSec, setDurationSec] = useState<60 | 90>(60);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'finished'>('ready');
  const [roundSeed, setRoundSeed] = useState(1);

  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [misses, setMisses] = useState<BlitzMiss[]>([]);
  const [flashState, setFlashState] = useState<{
    chosenIndex: number;
    isCorrect: boolean;
  } | null>(null);
  const [xpAwarded, setXpAwarded] = useState(false);

  const [personalBest, setPersonalBest] = useState<number>(() => {
    try {
      const raw = window.localStorage.getItem(bestScoreKey);
      return raw ? Number(raw) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const advanceTimeoutRef = useRef<number | null>(null);

  // Build rich deterministic question bank from the entire lesson
  const questionDeck: BlitzQuestion[] = useMemo(() => {
    const pool: BlitzQuestion[] = [];

    // 1. Practice & Quick Check MCQs
    const rawChecks = [lesson.quickCheck, ...lesson.practiceQuestions];
    rawChecks.forEach((qc, idx) => {
      if (qc && qc.options && qc.options.length >= 2) {
        pool.push({
          id: `qc-${idx}`,
          category: 'IB Quick Check',
          prompt: qc.question,
          options: qc.options.map((o) => truncateText(o, 115)),
          correctIndex: qc.correctIndex,
          explanation: qc.explanation,
        });
      }
    });

    // 2. Key Definition Snaps
    const allDefs = lesson.keyDefinitions;
    if (allDefs.length >= 2) {
      allDefs.forEach((def, idx) => {
        const distractors = allDefs
          .filter((_, i) => i !== idx)
          .map((d) => truncateText(d.definition, 110));
        const fallbackDistractors = [
          truncateText(lesson.band7Contrast.weak, 110),
          truncateText(lesson.plainRecap.mainRuleOrIdea, 110),
        ];
        const wrongChoices = [...distractors, ...fallbackDistractors]
          .filter((txt) => txt !== truncateText(def.definition, 110))
          .slice(0, 3);

        if (wrongChoices.length >= 2) {
          const correctText = truncateText(def.definition, 110);
          const mixed = shuffleWithSeed([correctText, ...wrongChoices], idx + roundSeed);
          pool.push({
            id: `def-${idx}`,
            category: 'Definition Snap',
            prompt: `Which statement best defines "${def.term}"?`,
            options: mixed,
            correctIndex: mixed.indexOf(correctText),
            explanation: `${def.term}: ${def.definition}`,
          });
        }
      });
    }

    // 3. Formula / Framework Matches
    const formulas = lesson.formulasOrFrameworks;
    if (formulas.length >= 2) {
      formulas.forEach((f, idx) => {
        const otherLabels = formulas
          .filter((_, i) => i !== idx)
          .map((x) => `${x.label} (${truncateText(x.expression, 45)})`);
        const correctOpt = `${f.label} (${truncateText(f.expression, 45)})`;
        const extra = lesson.keyDefinitions
          .slice(0, 2)
          .map((d) => d.term);
        const wrongChoices = [...otherLabels, ...extra]
          .filter((o) => o !== correctOpt)
          .slice(0, 3);

        if (wrongChoices.length >= 2) {
          const mixed = shuffleWithSeed([correctOpt, ...wrongChoices], idx + roundSeed + 5);
          pool.push({
            id: `form-${idx}`,
            category: 'Formula & Rule',
            prompt: `Which formula or framework is used for: "${truncateText(f.note, 110)}"?`,
            options: mixed,
            correctIndex: mixed.indexOf(correctOpt),
            explanation: `${f.label}: ${f.expression} — ${f.note}`,
          });
        }
      });
    }

    // 4. IB Trap Detector (True / False) from commonMistakes & band7Contrast
    lesson.commonMistakes.forEach((m, idx) => {
      pool.push({
        id: `trap-false-${idx}`,
        category: 'Trap Detector',
        prompt: `True or False (IB Exam Standard): "${truncateText(m.mistake, 140)}"`,
        options: ['True — Accurate IB Statement', 'False — Common IB Exam Trap'],
        correctIndex: 1,
        explanation: `Examiner Fix: ${m.correction}`,
      });
      pool.push({
        id: `trap-true-${idx}`,
        category: 'Trap Detector',
        prompt: `True or False (IB Exam Standard): "${truncateText(m.correction, 140)}"`,
        options: ['True — Accurate IB Statement', 'False — Common IB Exam Trap'],
        correctIndex: 0,
        explanation: `Correct! This avoids the mistake: "${m.mistake}".`,
      });
    });

    if (lesson.plainRecap?.inOneSentence) {
      pool.push({
        id: 'recap-true',
        category: 'Trap Detector',
        prompt: `True or False: "${truncateText(lesson.plainRecap.inOneSentence, 140)}"`,
        options: ['True — Accurate Core Principle', 'False — Incorrect Statement'],
        correctIndex: 0,
        explanation: `Key Rule: ${lesson.plainRecap.mainRuleOrIdea}`,
      });
    }

    return shuffleWithSeed(pool, roundSeed);
  }, [lesson, roundSeed]);

  // Reset on lesson switch
  useEffect(() => {
    if (advanceTimeoutRef.current) {
      window.clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
    setPhase('ready');
    setTimeLeft(durationSec);
    setQIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setMisses([]);
    setFlashState(null);
    setXpAwarded(false);
    try {
      const raw = window.localStorage.getItem(bestScoreKey);
      setPersonalBest(raw ? Number(raw) || 0 : 0);
    } catch {
      setPersonalBest(0);
    }
  }, [lesson.id, bestScoreKey, durationSec]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (advanceTimeoutRef.current) {
        window.clearTimeout(advanceTimeoutRef.current);
      }
    };
  }, []);

  const finishRound = useCallback(
    (finalScore: number, finalCorrect: number) => {
      setPhase('finished');
      if (finalScore > personalBest) {
        setPersonalBest(finalScore);
        try {
          window.localStorage.setItem(bestScoreKey, String(finalScore));
        } catch {
          // Ignore storage error
        }
      }
      if (!xpAwarded && finalCorrect > 0) {
        setXpAwarded(true);
        const earnedXp = Math.min(45, 15 + finalCorrect * 3);
        onAwardXp?.(earnedXp);
      }
    },
    [personalBest, bestScoreKey, xpAwarded, onAwardXp]
  );

  // Countdown tick
  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      finishRound(score, correctCount);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timeLeft, finishRound, score, correctCount]);

  const startSprint = () => {
    if (advanceTimeoutRef.current) {
      window.clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
    setRoundSeed((s) => s + 1);
    setTimeLeft(durationSec);
    setQIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setMisses([]);
    setFlashState(null);
    setXpAwarded(false);
    setPhase('playing');
  };

  const currentQuestion = questionDeck.length > 0 ? questionDeck[qIndex % questionDeck.length] : null;
  const multiplier = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;

  const handleAnswer = useCallback(
    (optionIndex: number) => {
      if (phase !== 'playing' || !currentQuestion || flashState !== null) return;

      const isCorrect = optionIndex === currentQuestion.correctIndex;
      setFlashState({ chosenIndex: optionIndex, isCorrect });
      setAnsweredCount((c) => c + 1);

      if (isCorrect) {
        const nextStreak = streak + 1;
        const mult = nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        setCorrectCount((c) => c + 1);
        setScore((s) => s + 100 * mult);
      } else {
        setStreak(0);
        setMisses((prev) => [...prev, { question: currentQuestion, chosenIndex: optionIndex }]);
      }

      advanceTimeoutRef.current = window.setTimeout(() => {
        setFlashState(null);
        setQIndex((i) => i + 1);
      }, 420);
    },
    [phase, currentQuestion, flashState, streak]
  );

  // Keyboard shortcuts (1-4)
  useEffect(() => {
    if (phase !== 'playing' || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const num = Number(e.key);
      if (num >= 1 && num <= currentQuestion.options.length) {
        e.preventDefault();
        handleAnswer(num - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, currentQuestion, handleAnswer]);

  const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const timeProgressPct = Math.max(0, Math.min(100, (timeLeft / durationSec) * 100));

  return (
    <div className="space-y-6 pb-8">
      {/* READY SCREEN */}
      {phase === 'ready' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-stone-500">
            <span className={`font-semibold ${theme.textAccent}`}>Rapid-Fire Exam Blitz</span>
            <span>·</span>
            <span>{subjectName} ({level})</span>
            <span>·</span>
            <span>{unitCode}</span>
            <span>·</span>
            <span>{parentSubtopicTitle}</span>
          </div>

          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            {durationSec}-Second Blitz: {lesson.title}
          </h2>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed max-w-2xl">
            Build instant exam reflex by racing the clock across definitions, formulas, IB trap detectors, and quick checks.
            Hit 3+ in a row for a <strong className="text-stone-900">2×</strong> multiplier and 6+ for <strong className="text-stone-900">3×</strong>.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
              <div className="text-xs text-stone-500 font-medium">Question Pool</div>
              <div className="mt-1 font-mono text-xl font-bold text-stone-900 tabular-nums">
                {questionDeck.length} items
              </div>
              <div className="mt-0.5 text-xs text-stone-500">Mixed 4-format drill</div>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
              <div className="text-xs text-stone-500 font-medium">Personal Best</div>
              <div className="mt-1 font-mono text-xl font-bold text-stone-900 tabular-nums">
                {personalBest.toLocaleString()} pts
              </div>
              <div className="mt-0.5 text-xs text-stone-500">Saved on this device</div>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
              <div className="text-xs text-stone-500 font-medium">Sprint Length</div>
              <div className="mt-2 flex items-center gap-1.5">
                {([60, 90] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      setDurationSec(sec);
                      setTimeLeft(sec);
                    }}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold font-mono tabular-nums transition-colors ${
                      durationSec === sec
                        ? 'bg-stone-900 text-white'
                        : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-stone-500">
              Tip: Use keys <span className="font-mono font-semibold text-stone-700">1–4</span> on desktop for faster answers.
            </span>
            <button
              type="button"
              onClick={startSprint}
              disabled={questionDeck.length === 0}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 disabled:opacity-40 transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              Start {durationSec}s Blitz
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE PLAYING SCREEN */}
      {phase === 'playing' && currentQuestion && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
          {/* Live Countdown Progress Bar */}
          <div className="h-1.5 w-full bg-stone-100">
            <div
              className={`h-full transition-all duration-500 ${
                timeLeft <= 10 ? 'bg-rose-600' : 'bg-stone-900'
              }`}
              style={{ width: `${timeProgressPct}%` }}
            />
          </div>

          <div className="p-6 sm:p-7">
            {/* Live HUD */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <Timer
                    className={`w-4 h-4 ${
                      timeLeft <= 10 ? 'text-rose-600' : 'text-stone-600'
                    }`}
                  />
                  <span
                    className={`font-mono text-xl font-bold tabular-nums ${
                      timeLeft <= 10 ? 'text-rose-600' : 'text-stone-900'
                    }`}
                  >
                    {timeLeft}s
                  </span>
                </div>

                <span className="text-stone-300">|</span>

                <div className="font-mono text-sm font-bold text-stone-900 tabular-nums">
                  {score.toLocaleString()} pts
                </div>

                {streak >= 2 && (
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 font-mono tabular-nums">
                    <Flame className="w-3.5 h-3.5 text-amber-600" />
                    {streak} streak ({multiplier}×)
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => finishRound(score, correctCount)}
                className="text-xs font-semibold text-stone-500 hover:text-stone-900 transition-colors"
              >
                End Sprint Early
              </button>
            </div>

            {/* Question Prompt */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-stone-500 font-medium">
                <span className={theme.textAccent}>{currentQuestion.category}</span>
                <span className="font-mono tabular-nums">Question #{answeredCount + 1}</span>
              </div>
              <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                {currentQuestion.prompt}
              </h3>
            </div>

            {/* Answer Buttons */}
            <div className="mt-5 grid grid-cols-1 gap-2.5">
              {currentQuestion.options.map((opt, idx) => {
                let stateClass =
                  'border-stone-200 bg-white hover:border-stone-900 hover:bg-stone-50/70 text-stone-800';
                if (flashState !== null) {
                  if (idx === currentQuestion.correctIndex) {
                    stateClass = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                  } else if (idx === flashState.chosenIndex && !flashState.isCorrect) {
                    stateClass = 'border-rose-500 bg-rose-50 text-rose-950';
                  } else {
                    stateClass = 'border-stone-100 bg-stone-50/40 text-stone-400';
                  }
                }

                return (
                  <button
                    key={`${currentQuestion.id}-opt-${idx}`}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    disabled={flashState !== null}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all ${stateClass}`}
                  >
                    <span className="w-6 h-6 rounded-md border border-stone-200 bg-stone-50 flex items-center justify-center font-mono text-xs font-bold text-stone-600 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium leading-snug pt-0.5">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* FINISHED SCORECARD */}
      {phase === 'finished' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-7 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <Trophy className="w-4 h-4" />
                  <span>
                    Blitz Complete {xpAwarded ? '· XP Awarded' : ''}
                    {score > 0 && score >= personalBest ? ' · New Personal Best!' : ''}
                  </span>
                </div>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
                  {score.toLocaleString()} Points
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  {lesson.title} · {durationSec}-second rapid recall sprint
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={startSprint}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Play Again
                </button>
                {onStartQuiz && (
                  <button
                    type="button"
                    onClick={onStartQuiz}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Full IB Quiz
                  </button>
                )}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80">
                <div className="text-xs text-stone-500">Accuracy</div>
                <div className="mt-1 font-mono text-xl font-bold text-stone-900 tabular-nums">
                  {accuracyPct}%
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80">
                <div className="text-xs text-stone-500">Correct</div>
                <div className="mt-1 font-mono text-xl font-bold text-emerald-700 tabular-nums">
                  {correctCount} / {answeredCount}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80">
                <div className="text-xs text-stone-500">Best Streak</div>
                <div className="mt-1 font-mono text-xl font-bold text-amber-700 tabular-nums flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  {bestStreak}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80">
                <div className="text-xs text-stone-500">Personal Best</div>
                <div className="mt-1 font-mono text-xl font-bold text-stone-900 tabular-nums flex items-center gap-1">
                  <Award className="w-4 h-4 text-stone-600" />
                  {personalBest.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* Missed Items Recap */}
          {misses.length > 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
              <h3 className="font-display text-lg font-bold text-stone-900">
                Missed Questions to Lock In ({misses.length})
              </h3>
              <p className="mt-1 text-xs text-stone-500">
                Review each miss below before your next sprint to push accuracy above 90%.
              </p>

              <div className="mt-4 space-y-3">
                {misses.map((miss, idx) => (
                  <div
                    key={`${miss.question.id}-${idx}`}
                    className="p-4 rounded-xl border border-stone-200 bg-stone-50/50 space-y-2"
                  >
                    <div className="text-xs font-semibold text-stone-500">
                      {miss.question.category}
                    </div>
                    <p className="text-sm font-semibold text-stone-900">{miss.question.prompt}</p>
                    <div className="flex items-start gap-1.5 text-xs text-rose-700">
                      <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        Your answer: {miss.question.options[miss.chosenIndex]}
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 text-xs text-emerald-800 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        Correct answer: {miss.question.options[miss.question.correctIndex]}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 pt-1 border-t border-stone-200/70">
                      {miss.question.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : answeredCount > 0 ? (
            <div className="bg-emerald-50/70 rounded-2xl border border-emerald-200 p-5 text-sm font-medium text-emerald-900 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              Flawless sprint! You answered all {answeredCount} questions with 100% accuracy.
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

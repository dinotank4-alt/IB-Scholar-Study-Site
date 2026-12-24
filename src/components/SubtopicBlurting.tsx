import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Lightbulb,
  PenLine,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import { getSpeechLangForTopic, speakTargetLanguage } from '../data/languageLessonTools';

interface SubtopicBlurtingProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  parentSubtopicTitle: string;
  lesson: NestedMicroLesson;
  onAwardXp?: (xpDelta: number) => void;
  onOpenCheatsheet?: () => void;
  onStartQuiz?: () => void;
}

interface RecallCheckpoint {
  id: string;
  category: 'Key Term' | 'Formula & Rule' | 'Core Mechanism' | 'Markscheme Point';
  label: string;
  detail: string;
  keywords: string[];
}

const STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'from', 'this', 'into', 'when', 'where',
  'which', 'their', 'there', 'about', 'using', 'between', 'through', 'during',
  'under', 'over', 'into', 'your', 'have', 'been', 'will', 'would', 'could',
  'should', 'must', 'more', 'most', 'less', 'than', 'then', 'only', 'also',
  'such', 'each', 'both', 'some', 'many', 'make', 'made', 'does', 'doing',
  'used', 'uses', 'show', 'shows', 'give', 'gives', 'state', 'explain', 'define',
  'describe', 'compare', 'contrast', 'evaluate', 'discuss', 'apply', 'calculate',
  'always', 'never', 'very', 'often', 'because', 'while', 'after', 'before',
]);

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u4e00-\u9fff\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractKeywords(text: string): string[] {
  const normalized = normalizeForMatch(text);
  const tokens = normalized.split(' ').filter((tok) => {
    if (/[\u4e00-\u9fff]/.test(tok)) return tok.length >= 1;
    return tok.length >= 4 && !STOPWORDS.has(tok);
  });
  return Array.from(new Set(tokens)).slice(0, 8);
}

function isCheckpointMatched(blurtNormalized: string, checkpoint: RecallCheckpoint): boolean {
  if (!blurtNormalized) return false;
  const labelNorm = normalizeForMatch(checkpoint.label);
  if (labelNorm.length >= 3 && blurtNormalized.includes(labelNorm)) {
    return true;
  }

  // Check Chinese characters directly if present
  const hanziMatches = checkpoint.label.match(/[\u4e00-\u9fff]{2,}/g);
  if (hanziMatches && hanziMatches.some((chunk) => blurtNormalized.includes(chunk))) {
    return true;
  }

  if (checkpoint.keywords.length === 0) return false;
  let hits = 0;
  for (const kw of checkpoint.keywords) {
    const stem = kw.length > 5 ? kw.slice(0, kw.length - 1) : kw;
    if (blurtNormalized.includes(stem)) {
      hits += 1;
    }
  }
  const threshold = checkpoint.keywords.length <= 2 ? 1 : Math.min(2, checkpoint.keywords.length);
  return hits >= threshold;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function SubtopicBlurting({
  subjectId,
  subjectName,
  level,
  unitCode,
  parentSubtopicTitle,
  lesson,
  onAwardXp,
  onOpenCheatsheet,
  onStartQuiz,
}: SubtopicBlurtingProps) {
  const theme = getSubjectTheme(subjectId);
  const speechLang = getSpeechLangForTopic(lesson.topicId);

  const [timerPreset, setTimerPreset] = useState<number>(180); // 120, 180, 300, or 0 (untimed)
  const [secondsLeft, setSecondsLeft] = useState<number>(180);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [phase, setPhase] = useState<'write' | 'review'>('write');
  const [blurtText, setBlurtText] = useState<string>('');
  const [gapFillText, setGapFillText] = useState<string>('');
  const [hintsShown, setHintsShown] = useState<number>(0);
  const [manualOverrides, setManualOverrides] = useState<Record<string, boolean>>({});
  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [bestScorePct, setBestScorePct] = useState<number | null>(null);
  const [xpClaimed, setXpClaimed] = useState<boolean>(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Reset cleanly when switching lessons
  useEffect(() => {
    setPhase('write');
    setBlurtText('');
    setGapFillText('');
    setHintsShown(0);
    setManualOverrides({});
    setTimerRunning(false);
    setSecondsLeft(timerPreset);
    setRoundNumber(1);
    setBestScorePct(null);
    setXpClaimed(false);
  }, [lesson.id, timerPreset]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning || timerPreset === 0 || phase !== 'write') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setTimerRunning(false);
          setPhase('review');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerPreset, phase]);

  // Build syllabus checkpoints for automatic blurting recall grading
  const checkpoints: RecallCheckpoint[] = useMemo(() => {
    const list: RecallCheckpoint[] = [];

    lesson.keyDefinitions.slice(0, 6).forEach((def, idx) => {
      list.push({
        id: `term-${idx}`,
        category: 'Key Term',
        label: def.term,
        detail: def.definition,
        keywords: extractKeywords(`${def.term} ${def.definition}`),
      });
    });

    lesson.formulasOrFrameworks.slice(0, 4).forEach((fw, idx) => {
      list.push({
        id: `fw-${idx}`,
        category: 'Formula & Rule',
        label: fw.label,
        detail: `${fw.expression} — ${fw.note}`,
        keywords: extractKeywords(`${fw.label} ${fw.expression} ${fw.note}`),
      });
    });

    lesson.mechanismChain.forEach((stage, idx) => {
      list.push({
        id: `mech-${idx}`,
        category: 'Core Mechanism',
        label: `${stage.phase}: ${stage.title}`,
        detail: stage.detail,
        keywords: extractKeywords(`${stage.title} ${stage.detail}`),
      });
    });

    lesson.markschemeChecklist.slice(0, 4).forEach((point, idx) => {
      list.push({
        id: `ms-${idx}`,
        category: 'Markscheme Point',
        label: `Markscheme Criterion ${idx + 1}`,
        detail: point,
        keywords: extractKeywords(point),
      });
    });

    return list;
  }, [lesson]);

  const evaluatedCheckpoints = useMemo(() => {
    const combined = normalizeForMatch(`${blurtText} ${gapFillText}`);
    return checkpoints.map((cp) => {
      const autoMatched = isCheckpointMatched(combined, cp);
      const isRecalled =
        manualOverrides[cp.id] !== undefined ? manualOverrides[cp.id] : autoMatched;
      return {
        ...cp,
        autoMatched,
        isRecalled,
      };
    });
  }, [checkpoints, blurtText, gapFillText, manualOverrides]);

  const recalledCount = evaluatedCheckpoints.filter((c) => c.isRecalled).length;
  const totalCheckpoints = evaluatedCheckpoints.length;
  const scorePct =
    totalCheckpoints > 0 ? Math.round((recalledCount / totalCheckpoints) * 100) : 0;

  const wordCount = useMemo(() => {
    const trimmed = blurtText.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [blurtText]);

  const handleSelectTimer = (seconds: number) => {
    setTimerPreset(seconds);
    setSecondsLeft(seconds);
    setTimerRunning(false);
  };

  const handleCheckBlurt = () => {
    setTimerRunning(false);
    setPhase('review');
    setBestScorePct((prev) => (prev === null ? scorePct : Math.max(prev, scorePct)));
    if (!xpClaimed && wordCount >= 8 && onAwardXp) {
      onAwardXp(25);
      setXpClaimed(true);
    }
  };

  const handleStartNextRound = () => {
    setBestScorePct((prev) => (prev === null ? scorePct : Math.max(prev, scorePct)));
    setRoundNumber((r) => r + 1);
    setBlurtText('');
    setGapFillText('');
    setManualOverrides({});
    setHintsShown(0);
    setSecondsLeft(timerPreset);
    setTimerRunning(false);
    setPhase('write');
    window.setTimeout(() => textareaRef.current?.focus(), 60);
  };

  const missedCheckpoints = evaluatedCheckpoints.filter((c) => !c.isRecalled);
  const hitCheckpoints = evaluatedCheckpoints.filter((c) => c.isRecalled);

  return (
    <div className="space-y-6 animate-bite-reveal">
      {/* Header */}
      <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
            <span className={`font-bold ${theme.textAccent}`}>Active Recall Blurting</span>
            <span aria-hidden="true">·</span>
            <span>
              {subjectName} {level}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{unitCode}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Round {roundNumber}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Blurt Everything About {lesson.title}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Write down every definition, formula, mechanism, and exam point you remember from scratch
            without looking. Then compare your recall against the IB syllabus to uncover hidden gaps.
          </p>
        </div>

        {bestScorePct !== null && (
          <div className="text-left sm:text-right shrink-0">
            <p className="text-xs text-slate-500">Best Recall This Session</p>
            <p className="text-xl font-extrabold text-emerald-700 tabular-nums">{bestScorePct}%</p>
          </div>
        )}
      </div>

      {/* PHASE 1: BLANK-PAGE BRAIN DUMP */}
      {phase === 'write' && (
        <div className="space-y-5">
          {/* Timer & Controls Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 mr-1">
                <Clock className="w-3.5 h-3.5 text-indigo-600" />
                Timer:
              </span>
              <div className="dojo-segmented" role="group" aria-label="Blurting timer duration">
                {[
                  { label: '2 min', sec: 120 },
                  { label: '3 min', sec: 180 },
                  { label: '5 min', sec: 300 },
                  { label: 'Untimed', sec: 0 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelectTimer(opt.sec)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      timerPreset === opt.sec
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {timerPreset > 0 && (
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-base font-extrabold tabular-nums ${
                      secondsLeft <= 20 && timerRunning ? 'text-rose-600' : 'text-slate-900'
                    }`}
                  >
                    {formatTimer(secondsLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((prev) => !prev)}
                    className="dojo-btn-soft px-2.5 py-1 text-xs whitespace-nowrap"
                  >
                    <Play className="w-3 h-3" />
                    {timerRunning ? 'Pause' : 'Start Timer'}
                  </button>
                </div>
              )}
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {wordCount} {wordCount === 1 ? 'word' : 'words'}
              </span>
            </div>
          </div>

          {/* Prompting Checklist (Zero Spoilers) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Try to cover: <strong>Definitions</strong> · <strong>Formulas / Rules</strong> ·{' '}
              <strong>Cause → Mechanism → Outcome</strong> · <strong>Examiner Traps</strong>
            </span>
            <button
              type="button"
              onClick={() =>
                setHintsShown((prev) => Math.min(prev + 1, Math.min(4, checkpoints.length)))
              }
              disabled={hintsShown >= Math.min(4, checkpoints.length)}
              className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              {hintsShown === 0 ? 'Need a 1-word nudge?' : `Nudge (${hintsShown}/4)`}
            </button>
          </div>

          {hintsShown > 0 && (
            <div className="p-3.5 rounded-xl bg-amber-50/75 border border-amber-200 text-xs text-amber-950 space-y-1">
              <p className="font-bold">Memory Nudges (just the topic cues — you explain them!):</p>
              <p className="text-slate-800 leading-relaxed">
                {checkpoints
                  .slice(0, hintsShown)
                  .map((cp) => cp.label)
                  .join(' · ')}
              </p>
            </div>
          )}

          {/* Clean Blank-Page Writing Canvas */}
          <div className="rounded-2xl border border-slate-300 bg-white overflow-hidden focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span className="font-bold text-slate-700 inline-flex items-center gap-1.5">
                <PenLine className="w-3.5 h-3.5 text-indigo-600" />
                Blank Page — {parentSubtopicTitle}
              </span>
              <span>No notes allowed until you check</span>
            </div>
            <textarea
              ref={textareaRef}
              value={blurtText}
              onChange={(e) => {
                setBlurtText(e.target.value);
                if (!timerRunning && timerPreset > 0 && secondsLeft === timerPreset) {
                  setTimerRunning(true);
                }
              }}
              rows={11}
              placeholder={`Dump everything you know about "${lesson.title}" right here...\n\n• Key terms and definitions\n• Equations, laws, or grammar patterns\n• Step-by-step cause and effect\n• Distinctions or IB markscheme traps`}
              className="w-full p-4 sm:p-5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 leading-relaxed focus:outline-none resize-y bg-white"
            />
          </div>

          {/* Submit Blurt Action */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              Tip: Bullet points and rough shorthand are totally fine — focus on retrieving ideas from
              memory.
            </p>
            <div className="flex items-center gap-2.5">
              {blurtText.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => setBlurtText('')}
                  className="dojo-btn-soft px-3.5 py-2.5 text-xs"
                >
                  Clear Page
                </button>
              )}
              <button
                type="button"
                onClick={handleCheckBlurt}
                disabled={blurtText.trim().length < 3}
                className="dojo-btn-primary px-5 py-2.5 text-sm whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4" />
                Check My Blurt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: AUTOMATIC RECALL AUDIT & GAP-FILL PASS */}
      {phase === 'review' && (
        <div className="space-y-6 animate-bite-reveal">
          {/* Score Summary Banner */}
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold text-indigo-700">
                Round {roundNumber} Recall Coverage · Tap any checkpoint below to adjust
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
                  {scorePct}%
                </span>
                <span className="text-sm font-semibold text-slate-600 tabular-nums">
                  {recalledCount} of {totalCheckpoints} syllabus points covered
                </span>
              </div>
              <p className="text-xs text-slate-600">
                {scorePct >= 80
                  ? 'Strong memory retrieval. Lock in the final missed points below and test with exam questions.'
                  : scorePct >= 50
                  ? 'Good foundation. Write the missed points in the green-pen gap box below, then run Round 2.'
                  : 'Great diagnostic pass — seeing your exact gaps is what makes blurting work. Study the missed list below, then try Round 2.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {xpClaimed && (
                <span className="text-xs font-bold text-amber-700 inline-flex items-center gap-1 mr-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  +25 XP
                </span>
              )}
              <button
                type="button"
                onClick={handleStartNextRound}
                className="dojo-btn-primary px-4 py-2.5 text-xs whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Try Round {roundNumber + 1} (Blank Page)
              </button>
            </div>
          </div>

          {/* Two-Column Split: Missed Gaps vs Recalled Strengths */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Missed Points (Priority Focus) */}
            <div className="lg:col-span-7 rounded-xl border border-rose-200/80 bg-white overflow-hidden">
              <div className="px-4 py-3 bg-rose-50/70 border-b border-rose-200/70 flex items-center justify-between gap-2">
                <h2 className="text-xs font-extrabold text-rose-950 inline-flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  What You Missed ({missedCheckpoints.length})
                </h2>
                <span className="text-xs text-rose-800">Click any item if you actually recalled it</span>
              </div>

              {missedCheckpoints.length === 0 ? (
                <div className="p-5 text-sm font-semibold text-emerald-700">
                  Every single core syllabus checkpoint for {lesson.title} was covered!
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {missedCheckpoints.map((cp) => (
                    <div key={cp.id} className="p-4 flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 text-xs">
                          <span className="font-bold text-rose-700">{cp.category}</span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="font-bold text-slate-900">{cp.label}</span>
                          {speechLang && cp.category === 'Key Term' && (
                            <button
                              type="button"
                              onClick={() => speakTargetLanguage(cp.label, speechLang)}
                              className="text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {cp.detail}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setManualOverrides((prev) => ({ ...prev, [cp.id]: true }))
                        }
                        className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:border-emerald-400 hover:text-emerald-700 shrink-0 cursor-pointer whitespace-nowrap"
                      >
                        I knew this
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Recalled Points + Original Blurt */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-xl border border-emerald-200/80 bg-white overflow-hidden">
                <div className="px-4 py-3 bg-emerald-50/70 border-b border-emerald-200/70 flex items-center justify-between gap-2">
                  <h2 className="text-xs font-extrabold text-emerald-950 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Recalled From Memory ({hitCheckpoints.length})
                  </h2>
                </div>
                {hitCheckpoints.length === 0 ? (
                  <p className="p-4 text-xs text-slate-500">
                    No direct syllabus terms detected yet — review the missed concepts on the left
                    and try a second pass!
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {hitCheckpoints.map((cp) => (
                      <div key={cp.id} className="px-4 py-2.5 flex items-start justify-between gap-2 text-xs">
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900">{cp.label}</p>
                          <p className="text-slate-600 line-clamp-2 mt-0.5">{cp.detail}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setManualOverrides((prev) => ({ ...prev, [cp.id]: false }))
                          }
                          aria-label={`Unmark ${cp.label}`}
                          className="text-emerald-600 hover:text-slate-500 shrink-0 mt-0.5 cursor-pointer"
                          title="Mark as missed instead"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Your Original Blurt */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">Your Round {roundNumber} Blurt</span>
                  <span className="text-slate-500 tabular-nums">{wordCount} words</span>
                </div>
                <p className="p-4 text-xs sm:text-sm text-slate-700 whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto">
                  {blurtText}
                </p>
              </div>
            </div>
          </div>

          {/* Stage 3: Green-Pen Gap-Fill Pass */}
          {missedCheckpoints.length > 0 && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 space-y-3">
              <div>
                <h3 className="text-sm font-extrabold text-emerald-950">
                  Gap-Fill Pass (Write What You Missed in Your Own Words)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Rewriting missed definitions and formulas immediately strengthens recall before
                  your next blank-page round. Your coverage score updates live as you fill gaps.
                </p>
              </div>
              <textarea
                value={gapFillText}
                onChange={(e) => setGapFillText(e.target.value)}
                rows={4}
                placeholder="Write the missed terms, formulas, and markscheme points here in your own words..."
                className="w-full p-3.5 rounded-xl border border-emerald-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none leading-relaxed"
              />
            </div>
          )}

          {/* Bottom Next Actions */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setPhase('write')}
              className="dojo-btn-soft px-3.5 py-2 text-xs"
            >
              Back to Editing Blurt
            </button>
            <div className="flex flex-wrap items-center gap-2">
              {onOpenCheatsheet && (
                <button
                  type="button"
                  onClick={onOpenCheatsheet}
                  className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
                >
                  Review 1-Page Cheatsheet
                </button>
              )}
              {onStartQuiz && (
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
                >
                  Test With Exam Questions
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

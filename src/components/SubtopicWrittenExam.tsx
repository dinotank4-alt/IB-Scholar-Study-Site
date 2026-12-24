import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck2,
  FileSpreadsheet,
  Pause,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';

interface SubtopicWrittenExamProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  parentSubtopicTitle: string;
  lesson: NestedMicroLesson;
  onAwardXp?: (xpDelta: number) => void;
  onOpenCheatsheet?: () => void;
}

interface MarkschemePoint {
  id: string;
  tag: string;
  criterion: string;
  keywords: string[];
}

interface WrittenExamQuestion {
  id: string;
  numberLabel: string;
  commandTerm: string;
  commandGuidance: string;
  marks: number;
  prompt: string;
  markscheme: MarkschemePoint[];
  modelAnswer: string;
}

const STOP_WORDS = new Set([
  'about', 'after', 'again', 'against', 'always', 'because', 'before', 'being', 'between',
  'could', 'during', 'every', 'first', 'from', 'given', 'having', 'however', 'including',
  'into', 'known', 'makes', 'might', 'never', 'often', 'other', 'should', 'since', 'still',
  'their', 'there', 'these', 'those', 'through', 'under', 'using', 'usually', 'where',
  'which', 'while', 'within', 'without', 'would', 'student', 'examiner', 'answer', 'state',
  'explain', 'define', 'marks', 'clearly',
]);

function extractKeywords(text: string): string[] {
  return Array.from(
    new Set(
      text
        .toLowerCase()
        .replace(/[^a-z0-9\u00c0-\u024f\u4e00-\u9fff\s-]/g, ' ')
        .split(/\s+/)
        .map((w) => w.trim())
        .filter((w) => (w.length >= 4 || /[\u4e00-\u9fff]/.test(w)) && !STOP_WORDS.has(w))
    )
  ).slice(0, 7);
}

function estimateIbBand(pct: number): { band: number; label: string; colorClass: string } {
  if (pct >= 80) return { band: 7, label: 'Band 7 (Excellent)', colorClass: 'text-emerald-700' };
  if (pct >= 70) return { band: 6, label: 'Band 6 (Very Good)', colorClass: 'text-emerald-700' };
  if (pct >= 60) return { band: 5, label: 'Band 5 (Good)', colorClass: 'text-sky-700' };
  if (pct >= 50) return { band: 4, label: 'Band 4 (Satisfactory)', colorClass: 'text-amber-700' };
  if (pct >= 40) return { band: 3, label: 'Band 3 (Mediocre)', colorClass: 'text-amber-700' };
  if (pct >= 25) return { band: 2, label: 'Band 2 (Developing)', colorClass: 'text-rose-700' };
  return { band: 1, label: 'Band 1 (Needs Review)', colorClass: 'text-rose-700' };
}

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function SubtopicWrittenExam({
  subjectId,
  subjectName,
  level,
  unitCode,
  parentSubtopicTitle,
  lesson,
  onAwardXp,
  onOpenCheatsheet,
}: SubtopicWrittenExamProps) {
  const theme = getSubjectTheme(subjectId);

  const questions: WrittenExamQuestion[] = useMemo(() => {
    const primaryDef = lesson.keyDefinitions[0];
    const secondDef = lesson.keyDefinitions[1];
    const primaryFormula = lesson.formulasOrFrameworks[0];
    const primaryTrap = lesson.commonMistakes[0];
    const comparisonRows = lesson.comparisonTable?.rows ?? [];

    // Question 1 — [2 marks] Define / State
    const q1Prompt = primaryDef
      ? `Define "${primaryDef.term}" and state its key significance in ${lesson.title}.`
      : `State the core definition and main principle underlying ${lesson.title}.`;

    const q1Markscheme: MarkschemePoint[] = [
      {
        id: 'q1-m1',
        tag: '[1]',
        criterion: primaryDef
          ? `Accurate syllabus definition of ${primaryDef.term}: ${primaryDef.definition}`
          : `Accurate core statement: ${lesson.plainRecap.inOneSentence}`,
        keywords: extractKeywords(
          primaryDef ? `${primaryDef.term} ${primaryDef.definition}` : lesson.plainRecap.inOneSentence
        ),
      },
      {
        id: 'q1-m2',
        tag: '[1]',
        criterion: secondDef
          ? `Connects clearly to ${lesson.plainRecap.mainRuleOrIdea} (or contrasts with ${secondDef.term}).`
          : `Links directly to the guiding rule: ${lesson.plainRecap.mainRuleOrIdea}`,
        keywords: extractKeywords(
          `${lesson.plainRecap.mainRuleOrIdea} ${lesson.plainRecap.keyTermToRemember}`
        ),
      },
    ];

    const q1Model = primaryDef
      ? `${primaryDef.term} is defined as ${primaryDef.definition} In ${lesson.title}, this is significant because ${lesson.plainRecap.mainRuleOrIdea}`
      : `${lesson.plainRecap.inOneSentence} Specifically, ${lesson.plainRecap.mainRuleOrIdea}`;

    // Question 2 — [4 marks] Explain & Apply
    const q2Prompt = lesson.miniWorkedApplication?.prompt
      ? `${lesson.miniWorkedApplication.prompt} Explain your reasoning step by step, referring to the underlying mechanism or framework.`
      : `Explain how ${lesson.title} operates from initial cause to final outcome, citing any relevant rule, formula, or framework.`;

    const q2Markscheme: MarkschemePoint[] = [
      {
        id: 'q2-m1',
        tag: '[M1]',
        criterion: lesson.mechanismChain[0]
          ? `Identifies starting cause (${lesson.mechanismChain[0].title}): ${lesson.mechanismChain[0].detail}`
          : `Sets up the initial principle of ${lesson.title}.`,
        keywords: extractKeywords(
          lesson.mechanismChain[0]
            ? `${lesson.mechanismChain[0].title} ${lesson.mechanismChain[0].detail}`
            : lesson.coreExplanation
        ),
      },
      {
        id: 'q2-m2',
        tag: '[M1]',
        criterion: lesson.mechanismChain[1]
          ? `Explains core mechanism (${lesson.mechanismChain[1].title}): ${lesson.mechanismChain[1].detail}`
          : `Applies the core rule or framework accurately.`,
        keywords: extractKeywords(
          lesson.mechanismChain[1]
            ? `${lesson.mechanismChain[1].title} ${lesson.mechanismChain[1].detail}`
            : lesson.plainRecap.mainRuleOrIdea
        ),
      },
      {
        id: 'q2-m3',
        tag: '[A1]',
        criterion: primaryFormula
          ? `Uses or references the correct formula / framework (${primaryFormula.label}: ${primaryFormula.expression}).`
          : lesson.miniWorkedApplication?.steps[1] ||
            'Shows clear intermediate reasoning without skipping steps.',
        keywords: extractKeywords(
          primaryFormula
            ? `${primaryFormula.label} ${primaryFormula.expression} ${primaryFormula.note}`
            : lesson.miniWorkedApplication?.steps.join(' ') || lesson.title
        ),
      },
      {
        id: 'q2-m4',
        tag: '[A1]',
        criterion: lesson.miniWorkedApplication?.conclusion
          ? `Reaches a valid justified conclusion: ${lesson.miniWorkedApplication.conclusion}`
          : lesson.mechanismChain[2]
            ? `States the key outcome (${lesson.mechanismChain[2].title}): ${lesson.mechanismChain[2].detail}`
            : 'States a clear, justified final conclusion.',
        keywords: extractKeywords(
          lesson.miniWorkedApplication?.conclusion ||
            lesson.mechanismChain[2]?.detail ||
            lesson.plainRecap.inOneSentence
        ),
      },
    ];

    const q2Model = [
      ...lesson.miniWorkedApplication.steps.map((s, i) => `Step ${i + 1}: ${s}`),
      `Conclusion: ${lesson.miniWorkedApplication.conclusion}`,
    ].join('\n');

    // Question 3 — [6 marks] Compare / Evaluate / Band 7 Extended
    const q3Prompt =
      comparisonRows.length >= 2 && lesson.comparisonTable?.title
        ? `Compare and evaluate the key distinctions in "${lesson.comparisonTable.title}" for ${lesson.title}. In your response, highlight a common analytical pitfall and justify how to maintain precision.`
        : `Evaluate the application and limitations of ${lesson.title} in IB ${subjectName}. Support your response with structured reasoning and precise syllabus terminology.`;

    const q3Markscheme: MarkschemePoint[] = [
      {
        id: 'q3-m1',
        tag: '[1]',
        criterion:
          lesson.learningObjectives[0] ||
          `Establishes accurate conceptual framing for ${lesson.title}.`,
        keywords: extractKeywords(lesson.learningObjectives[0] || lesson.title),
      },
      {
        id: 'q3-m2',
        tag: '[1]',
        criterion: comparisonRows[0]
          ? `First clear distinction: ${comparisonRows[0].join(' — ')}`
          : lesson.guidedSteps[0]
            ? `${lesson.guidedSteps[0].label}: ${lesson.guidedSteps[0].content}`
            : 'Provides a well-supported analytical point.',
        keywords: extractKeywords(
          comparisonRows[0]?.join(' ') || lesson.guidedSteps[0]?.content || lesson.coreExplanation
        ),
      },
      {
        id: 'q3-m3',
        tag: '[1]',
        criterion: comparisonRows[1]
          ? `Second clear distinction / comparison: ${comparisonRows[1].join(' — ')}`
          : lesson.guidedSteps[1]
            ? `${lesson.guidedSteps[1].label}: ${lesson.guidedSteps[1].content}`
            : 'Develops a balanced comparison or counterpoint.',
        keywords: extractKeywords(
          comparisonRows[1]?.join(' ') || lesson.guidedSteps[1]?.content || lesson.plainRecap.mainRuleOrIdea
        ),
      },
      {
        id: 'q3-m4',
        tag: '[1]',
        criterion: primaryTrap
          ? `Avoids common pitfall (${primaryTrap.mistake}) and applies fix: ${primaryTrap.correction}`
          : 'Demonstrates high precision and avoids vague over-generalization.',
        keywords: extractKeywords(
          primaryTrap ? `${primaryTrap.mistake} ${primaryTrap.correction}` : lesson.band7Contrast.band7
        ),
      },
      {
        id: 'q3-m5',
        tag: '[1]',
        criterion:
          lesson.markschemeChecklist[0] ||
          `Meets examiner standard: ${lesson.examBlueprint.whatExaminersReward}`,
        keywords: extractKeywords(
          lesson.markschemeChecklist[0] || lesson.examBlueprint.whatExaminersReward
        ),
      },
      {
        id: 'q3-m6',
        tag: '[1]',
        criterion: `Sustained Band 7 precision & synthesis: ${lesson.band7Contrast.band7}`,
        keywords: extractKeywords(lesson.band7Contrast.band7),
      },
    ];

    const q3Model = [
      comparisonRows.length > 0
        ? `Key distinctions (${lesson.comparisonTable.title}): ${comparisonRows
            .slice(0, 3)
            .map((r) => r.join(' — '))
            .join('; ')}.`
        : lesson.coreExplanation,
      primaryTrap
        ? `Critical examiner caveat: Avoid stating "${primaryTrap.mistake}". Instead, ${primaryTrap.correction}`
        : '',
      `Band 7 standard synthesis: ${lesson.band7Contrast.band7}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    return [
      {
        id: 'q1',
        numberLabel: 'Question 1',
        commandTerm: 'Define & State',
        commandGuidance: 'Give the precise syllabus meaning of a term and state one specific connection.',
        marks: 2,
        prompt: q1Prompt,
        markscheme: q1Markscheme,
        modelAnswer: q1Model,
      },
      {
        id: 'q2',
        numberLabel: 'Question 2',
        commandTerm: 'Explain & Apply',
        commandGuidance: 'Give a detailed account including reasons, causes, or step-by-step working.',
        marks: 4,
        prompt: q2Prompt,
        markscheme: q2Markscheme,
        modelAnswer: q2Model,
      },
      {
        id: 'q3',
        numberLabel: 'Question 3',
        commandTerm: 'Compare & Evaluate',
        commandGuidance: 'Weigh distinctions, address a limitation or trap, and conclude with Band 7 precision.',
        marks: 6,
        prompt: q3Prompt,
        markscheme: q3Markscheme,
        modelAnswer: q3Model,
      },
    ];
  }, [lesson, subjectName]);

  const totalMarks = useMemo(
    () => questions.reduce((sum, q) => sum + q.marks, 0),
    [questions]
  );
  const recommendedSeconds = Math.round(totalMarks * 75); // ~1.25 min per IB mark = 15:00 for 12 marks

  const [answers, setAnswers] = useState<Record<string, string>>({
    q1: '',
    q2: '',
    q3: '',
  });
  const [phase, setPhase] = useState<'write' | 'grade'>('write');
  const [checkedMarks, setCheckedMarks] = useState<Record<string, boolean>>({});
  const [autoDetectedIds, setAutoDetectedIds] = useState<Record<string, boolean>>({});
  const [expandedModel, setExpandedModel] = useState<Record<string, boolean>>({
    q1: true,
    q2: true,
    q3: true,
  });
  const [secondsLeft, setSecondsLeft] = useState<number>(recommendedSeconds);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [xpAwarded, setXpAwarded] = useState<boolean>(false);

  // Reset when lesson changes
  useEffect(() => {
    setAnswers({ q1: '', q2: '', q3: '' });
    setPhase('write');
    setCheckedMarks({});
    setAutoDetectedIds({});
    setSecondsLeft(recommendedSeconds);
    setTimerRunning(false);
    setXpAwarded(false);
  }, [lesson.id, recommendedSeconds]);

  // Optional IB pace timer
  useEffect(() => {
    if (!timerRunning || phase !== 'write') return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, phase, secondsLeft]);

  const totalWords = Object.values(answers).reduce(
    (sum, txt) => sum + (txt.trim() ? txt.trim().split(/\s+/).length : 0),
    0
  );

  const handleEnterMarkscheme = () => {
    setTimerRunning(false);
    const detected: Record<string, boolean> = {};
    const initialChecks: Record<string, boolean> = {};

    for (const q of questions) {
      const norm = (answers[q.id] ?? '').toLowerCase();
      for (const mp of q.markscheme) {
        const hitCount = mp.keywords.filter((kw) => norm.includes(kw)).length;
        const threshold = mp.keywords.length >= 3 ? 2 : 1;
        const isHit = norm.trim().length > 12 && hitCount >= threshold;
        detected[mp.id] = isHit;
        initialChecks[mp.id] = isHit;
      }
    }

    setAutoDetectedIds(detected);
    setCheckedMarks(initialChecks);
    setPhase('grade');
  };

  const earnedMarks = useMemo(
    () => Object.values(checkedMarks).filter(Boolean).length,
    [checkedMarks]
  );
  const scorePct = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;
  const bandInfo = estimateIbBand(scorePct);

  const handleFinalizeScore = () => {
    if (!xpAwarded) {
      setXpAwarded(true);
      onAwardXp?.(35);
    }
  };

  const handleReset = () => {
    setAnswers({ q1: '', q2: '', q3: '' });
    setCheckedMarks({});
    setAutoDetectedIds({});
    setPhase('write');
    setSecondsLeft(recommendedSeconds);
    setTimerRunning(false);
    setXpAwarded(false);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Exam Paper Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-7 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-stone-500">
              <span className={`font-semibold ${theme.textAccent}`}>IB Written Exam Builder</span>
              <span>·</span>
              <span>{subjectName} ({level})</span>
              <span>·</span>
              <span>{unitCode}</span>
              <span>·</span>
              <span className="font-mono tabular-nums">{totalMarks} Marks Total</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Structured Paper Practice: {lesson.title}
            </h2>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">
              Practice writing full-sentence IB {lesson.examBlueprint.papers} responses under realistic mark allocations,
              then self-mark against point-by-point markscheme criteria.
            </p>
          </div>

          {/* Optional IB Pace Clock */}
          <div className="flex flex-col items-end gap-2 shrink-0">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-200 bg-stone-50">
              <Clock className="w-4 h-4 text-stone-500" />
              <span
                className={`font-mono text-base font-bold tabular-nums ${
                  secondsLeft <= 60 ? 'text-rose-600' : 'text-stone-900'
                }`}
              >
                {formatClock(secondsLeft)}
              </span>
              {phase === 'write' && (
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="ml-1 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-stone-200 text-[11px] font-semibold text-stone-700 hover:bg-stone-100 transition-colors"
                >
                  {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {timerRunning ? 'Pause' : 'Start Timer'}
                </button>
              )}
            </div>
            <span className="text-[11px] text-stone-400">
              Optional IB pace (~1.25 min/mark) · {parentSubtopicTitle}
            </span>
          </div>
        </div>
      </div>

      {/* WRITE PHASE */}
      {phase === 'write' && (
        <div className="space-y-5">
          {questions.map((q) => {
            const val = answers[q.id] ?? '';
            const words = val.trim() ? val.trim().split(/\s+/).length : 0;
            return (
              <div
                key={q.id}
                className="bg-white rounded-2xl border border-stone-200 p-6 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-100">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-mono text-xs font-bold text-stone-900">
                      {q.numberLabel}
                    </span>
                    <span className="text-stone-300">·</span>
                    <span className={`text-xs font-semibold ${theme.textAccent}`}>
                      {q.commandTerm}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-stone-700 tabular-nums">
                    [{q.marks} marks]
                  </span>
                </div>

                <p className="mt-3.5 text-[15px] font-medium text-stone-900 leading-relaxed">
                  {q.prompt}
                </p>
                <p className="mt-1.5 text-xs text-stone-500">
                  Command term focus: {q.commandGuidance}
                </p>

                <div className="mt-4">
                  <label htmlFor={`exam-${q.id}`} className="sr-only">
                    {q.numberLabel} response
                  </label>
                  <textarea
                    id={`exam-${q.id}`}
                    rows={q.marks >= 6 ? 7 : q.marks >= 4 ? 5 : 3}
                    value={val}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: e.target.value,
                      }))
                    }
                    placeholder="Write your full IB exam answer here using precise syllabus terminology..."
                    className="w-full rounded-xl border border-stone-300 bg-stone-50/40 px-4 py-3 text-sm text-stone-900 leading-relaxed placeholder:text-stone-400 focus:outline-none focus:bg-white focus:border-stone-900 transition-colors resize-y"
                  />
                  <div className="mt-2 flex items-center justify-between text-xs text-stone-400 font-mono tabular-nums">
                    <span>{words} words</span>
                    <span>Target: {q.marks} distinct markscheme points</span>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-600 hover:bg-stone-50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Paper
            </button>

            <button
              type="button"
              onClick={handleEnterMarkscheme}
              disabled={totalWords < 5}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 disabled:opacity-40 transition-colors"
            >
              <FileCheck2 className="w-4 h-4" />
              Open IB Markscheme &amp; Self-Mark ({totalMarks} Marks)
            </button>
          </div>
        </div>
      )}

      {/* MARKSCHEME GRADING PHASE */}
      {phase === 'grade' && (
        <div className="space-y-5">
          {/* Scoreboard Banner */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-stone-500">
                  Interactive IB Markscheme Audit
                </div>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-3xl font-bold text-stone-900 tabular-nums">
                    {earnedMarks} / {totalMarks}
                  </span>
                  <span className="font-mono text-sm font-semibold text-stone-500 tabular-nums">
                    ({scorePct}%)
                  </span>
                  <span className={`text-sm font-bold ${bandInfo.colorClass}`}>
                    · Estimated {bandInfo.label}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-stone-500">
                  We pre-checked criteria matched by your keywords. Tick or untick each point honestly after comparing with the Band 7 model answer.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!xpAwarded ? (
                  <button
                    type="button"
                    onClick={handleFinalizeScore}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors"
                  >
                    <Award className="w-4 h-4" />
                    Confirm Grade &amp; Claim +35 XP
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
                    <Check className="w-3.5 h-3.5" />
                    Grade Recorded · +35 XP
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setPhase('write')}
                  className="px-3.5 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
                >
                  Edit Answers
                </button>
              </div>
            </div>
          </div>

          {/* Per-Question Markscheme Checklist */}
          {questions.map((q) => {
            const qEarned = q.markscheme.filter((mp) => checkedMarks[mp.id]).length;
            const isModelOpen = expandedModel[q.id] ?? true;

            return (
              <div
                key={q.id}
                className="bg-white rounded-2xl border border-stone-200 p-6 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)] space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-100">
                  <div>
                    <span className="font-mono text-xs font-bold text-stone-900">
                      {q.numberLabel}
                    </span>
                    <span className="mx-2 text-stone-300">·</span>
                    <span className="text-xs font-semibold text-stone-600">{q.commandTerm}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-stone-900 tabular-nums">
                    {qEarned} / {q.marks} marks awarded
                  </span>
                </div>

                <p className="text-sm font-medium text-stone-800">{q.prompt}</p>

                {/* Student Answer Box */}
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
                  <div className="text-[11px] font-semibold text-stone-500">Your Written Answer</div>
                  {answers[q.id]?.trim() ? (
                    <p className="mt-1.5 text-sm text-stone-800 leading-relaxed whitespace-pre-line">
                      {answers[q.id]}
                    </p>
                  ) : (
                    <p className="mt-1.5 text-sm text-stone-400 italic">No answer written.</p>
                  )}
                </div>

                {/* Clickable Markscheme Criteria */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-stone-700">
                    Markscheme Criteria (click to award or remove marks):
                  </div>
                  {q.markscheme.map((mp) => {
                    const checked = Boolean(checkedMarks[mp.id]);
                    const autoHit = Boolean(autoDetectedIds[mp.id]);
                    return (
                      <button
                        key={mp.id}
                        type="button"
                        onClick={() =>
                          setCheckedMarks((prev) => ({
                            ...prev,
                            [mp.id]: !prev[mp.id],
                          }))
                        }
                        className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-colors ${
                          checked
                            ? 'bg-emerald-50/70 border-emerald-200 text-stone-900'
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-bold text-stone-900">{mp.tag}</span>
                            {autoHit && (
                              <span className="text-[11px] font-medium text-emerald-700">
                                · Keyword signal detected
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                            {mp.criterion}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Expandable Band 7 Model Answer */}
                <div className="border-t border-stone-100 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedModel((prev) => ({
                        ...prev,
                        [q.id]: !isModelOpen,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-stone-900"
                  >
                    {isModelOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    {isModelOpen ? 'Hide Band 7 Model Answer' : 'Show Band 7 Model Answer'}
                  </button>
                  {isModelOpen && (
                    <div className="mt-2.5 p-4 rounded-xl bg-emerald-50/40 border border-emerald-200/70 text-sm text-stone-800 leading-relaxed whitespace-pre-line">
                      {q.modelAnswer}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Written Paper
            </button>
            {onOpenCheatsheet && (
              <button
                type="button"
                onClick={onOpenCheatsheet}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Open 1-Page Cheatsheet
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

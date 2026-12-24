import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileSpreadsheet,
  HelpCircle,
  MessageSquareQuote,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';

interface SubtopicFeynmanStudioProps {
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

interface FeynmanPrompt {
  id: 'analogy' | 'mechanism' | 'trap';
  stepNumber: string;
  title: string;
  audience: string;
  instruction: string;
  placeholder: string;
  modelHeading: string;
  modelAnswer: string;
  modelNote?: string;
  keywords: { label: string; tokens: string[] }[];
}

const STOP_WORDS = new Set([
  'about', 'above', 'after', 'again', 'against', 'always', 'among', 'another', 'because',
  'before', 'being', 'between', 'cannot', 'could', 'doing', 'during', 'every', 'first',
  'found', 'from', 'given', 'having', 'however', 'important', 'including', 'into', 'known',
  'large', 'makes', 'might', 'never', 'often', 'other', 'should', 'since', 'small',
  'something', 'still', 'study', 'their', 'there', 'these', 'thing', 'think', 'those',
  'through', 'under', 'using', 'usually', 'where', 'which', 'while', 'within', 'without',
  'would', 'write', 'student', 'students', 'answer', 'question', 'explain', 'concept',
]);

function extractTokens(text: string): string[] {
  return Array.from(
    new Set(
      text
        .toLowerCase()
        .replace(/[^a-z0-9\u00c0-\u024f\u4e00-\u9fff\s-]/g, ' ')
        .split(/\s+/)
        .map((w) => w.trim())
        .filter((w) => (w.length >= 4 || /[\u4e00-\u9fff]/.test(w)) && !STOP_WORDS.has(w))
    )
  ).slice(0, 6);
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u024f\u4e00-\u9fff\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

const CLARITY_SIGNALS = [
  'because',
  'means',
  'like',
  'imagine',
  'example',
  'so that',
  'therefore',
  'causes',
  'leads to',
  'instead',
  'unlike',
  'whereas',
  'results in',
  'in simple',
  'think of',
];

export function SubtopicFeynmanStudio({
  subjectId,
  subjectName,
  level,
  unitCode,
  parentSubtopicTitle,
  lesson,
  onAwardXp,
  onOpenCheatsheet,
  onStartQuiz,
}: SubtopicFeynmanStudioProps) {
  const theme = getSubjectTheme(subjectId);
  const storageKey = `ib_feynman_v1_${lesson.id}`;

  const prompts: FeynmanPrompt[] = useMemo(() => {
    const defKeywords = lesson.keyDefinitions.slice(0, 3).map((d) => ({
      label: d.term,
      tokens: extractTokens(`${d.term} ${d.definition}`),
    }));

    const mechKeywords = lesson.mechanismChain.map((stage) => ({
      label: stage.title,
      tokens: extractTokens(`${stage.title} ${stage.detail}`),
    }));

    const trap = lesson.commonMistakes[0];
    const trapKeywords = [
      ...(trap
        ? [
            {
              label: 'Common Trap',
              tokens: extractTokens(trap.mistake),
            },
            {
              label: 'Examiner Fix',
              tokens: extractTokens(trap.correction),
            },
          ]
        : []),
      ...lesson.markschemeChecklist.slice(0, 2).map((item, idx) => ({
        label: `Band 7 Standard ${idx + 1}`,
        tokens: extractTokens(item),
      })),
    ];

    const mechanismSummary = lesson.mechanismChain
      .map((s) => `${s.phase} — ${s.title}: ${s.detail}`)
      .join('\n\n');

    return [
      {
        id: 'analogy',
        stepNumber: '01',
        title: 'Teach It in Plain Everyday Language',
        audience: 'Target listener: A curious 12-year-old or a friend outside IB',
        instruction: `Explain "${lesson.title}" without hiding behind textbook jargon. Give one concrete everyday analogy so anyone could picture the core idea immediately.`,
        placeholder: `Think of ${lesson.title} like... In simple terms, it means...`,
        modelHeading: `Model Plain Explanation & Analogy (${lesson.everydayAnalogy.title})`,
        modelAnswer: `${lesson.plainRecap.inOneSentence}\n\nAnalogy: ${lesson.everydayAnalogy.scenario}\n\nHow it connects: ${lesson.everydayAnalogy.connection}`,
        modelNote: `Key anchor term: ${lesson.plainRecap.keyTermToRemember}`,
        keywords: [
          {
            label: lesson.plainRecap.keyTermToRemember,
            tokens: extractTokens(lesson.plainRecap.keyTermToRemember),
          },
          ...defKeywords,
        ].filter((k) => k.tokens.length > 0),
      },
      {
        id: 'mechanism',
        stepNumber: '02',
        title: 'Walk Through How It Actually Works',
        audience: 'Target listener: A classmate revising the night before mocks',
        instruction:
          'Trace the logical chain step by step: What starts it? What is the core mechanism or rule? What outcome or conclusion does it produce?',
        placeholder:
          'First, it begins with... Because of that, the core process causes... As a result, we get...',
        modelHeading: 'Model 3-Stage Mechanism Chain',
        modelAnswer: mechanismSummary || lesson.coreExplanation,
        modelNote: lesson.formulasOrFrameworks[0]
          ? `Core formula / frame: ${lesson.formulasOrFrameworks[0].label} — ${lesson.formulasOrFrameworks[0].expression}`
          : lesson.plainRecap.mainRuleOrIdea,
        keywords: mechKeywords.filter((k) => k.tokens.length > 0),
      },
      {
        id: 'trap',
        stepNumber: '03',
        title: 'Warn Against the #1 IB Examiner Trap',
        audience: 'Target listener: A student aiming to jump from Band 4 to Band 7',
        instruction:
          'Explain the mistake students usually make on this subtopic and teach the exact phrasing or habit that earns full marks instead.',
        placeholder:
          'Most students lose marks here because they say... Instead, an IB examiner wants you to state...',
        modelHeading: 'Model Examiner Trap & Band 7 Upgrade',
        modelAnswer: trap
          ? `Common Trap: ${trap.mistake}\n\nBand 7 Fix: ${trap.correction}\n\nHigh-Scoring Phrasing: ${lesson.band7Contrast.band7}`
          : `Weak phrasing to avoid: ${lesson.band7Contrast.weak}\n\nBand 7 Upgrade: ${lesson.band7Contrast.band7}`,
        modelNote: lesson.examBlueprint.whatExaminersReward,
        keywords: trapKeywords.filter((k) => k.tokens.length > 0),
      },
    ];
  }, [lesson]);

  const [responses, setResponses] = useState<Record<'analogy' | 'mechanism' | 'trap', string>>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Record<'analogy' | 'mechanism' | 'trap', string>>;
        return {
          analogy: parsed.analogy ?? '',
          mechanism: parsed.mechanism ?? '',
          trap: parsed.trap ?? '',
        };
      }
    } catch {
      // Ignore storage read errors
    }
    return { analogy: '', mechanism: '', trap: '' };
  });

  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [showKeywordHints, setShowKeywordHints] = useState(false);
  const [phase, setPhase] = useState<'write' | 'review'>('write');
  const [xpAwarded, setXpAwarded] = useState(false);

  // Reset when switching lessons
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Record<'analogy' | 'mechanism' | 'trap', string>>;
        setResponses({
          analogy: parsed.analogy ?? '',
          mechanism: parsed.mechanism ?? '',
          trap: parsed.trap ?? '',
        });
      } else {
        setResponses({ analogy: '', mechanism: '', trap: '' });
      }
    } catch {
      setResponses({ analogy: '', mechanism: '', trap: '' });
    }
    setActivePromptIdx(0);
    setShowKeywordHints(false);
    setPhase('write');
    setXpAwarded(false);
  }, [storageKey]);

  // Persist draft locally
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(responses));
    } catch {
      // Ignore quota errors
    }
  }, [storageKey, responses]);

  const evaluation = useMemo(() => {
    const perPrompt = prompts.map((p) => {
      const text = responses[p.id] ?? '';
      const norm = normalizeText(text);
      const words = countWords(text);

      const keywordResults = p.keywords.map((kw) => {
        const matched = kw.tokens.some((tok) => norm.includes(tok));
        return { label: kw.label, matched };
      });

      const matchedCount = keywordResults.filter((k) => k.matched).length;
      const clarityHits = CLARITY_SIGNALS.filter((sig) => norm.includes(sig)).length;

      return {
        prompt: p,
        text,
        words,
        keywordResults,
        matchedCount,
        totalKeywords: keywordResults.length,
        clarityHits,
      };
    });

    const totalKeywords = perPrompt.reduce((sum, r) => sum + r.totalKeywords, 0);
    const totalMatched = perPrompt.reduce((sum, r) => sum + r.matchedCount, 0);
    const totalWords = perPrompt.reduce((sum, r) => sum + r.words, 0);
    const totalClarityHits = perPrompt.reduce((sum, r) => sum + r.clarityHits, 0);

    const coveragePct = totalKeywords > 0 ? Math.round((totalMatched / totalKeywords) * 100) : 0;
    const clarityLabel =
      totalWords < 25
        ? 'Too Brief — Add Concrete Detail'
        : totalClarityHits >= 3
          ? 'Clear & Cause-Driven'
          : totalClarityHits >= 1
            ? 'Readable — Add More Examples'
            : 'Descriptive — Connect "Because / Therefore"';

    return {
      perPrompt,
      totalKeywords,
      totalMatched,
      totalWords,
      coveragePct,
      clarityLabel,
    };
  }, [prompts, responses]);

  const totalWordsWritten =
    countWords(responses.analogy) +
    countWords(responses.mechanism) +
    countWords(responses.trap);

  const completedStagesCount = prompts.filter((p) => countWords(responses[p.id]) >= 10).length;

  const handleEvaluate = () => {
    setPhase('review');
    if (!xpAwarded && totalWordsWritten >= 20) {
      setXpAwarded(true);
      onAwardXp?.(30);
    }
  };

  const handleReset = () => {
    setResponses({ analogy: '', mechanism: '', trap: '' });
    setActivePromptIdx(0);
    setPhase('write');
    setXpAwarded(false);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore
    }
  };

  const currentPrompt = prompts[activePromptIdx] ?? prompts[0];
  const currentText = responses[currentPrompt.id] ?? '';

  return (
    <div className="space-y-6 pb-8">
      {/* Studio Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-7 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-stone-500">
              <span className={`font-semibold ${theme.textAccent}`}>Feynman Teach-Back Studio</span>
              <span>·</span>
              <span>{subjectName} ({level})</span>
              <span>·</span>
              <span>{unitCode}</span>
              <span>·</span>
              <span>{parentSubtopicTitle}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Teach &ldquo;{lesson.title}&rdquo; Back in Your Own Words
            </h2>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">
              If you cannot explain an IB concept simply, you have spotted the exact gap to fix before exams.
              Complete the three teach-back prompts below, then compare your explanation side by side with a Band 7 model.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPhase(phase === 'write' ? 'review' : 'write')}
              disabled={phase === 'write' && totalWordsWritten < 10}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 disabled:opacity-40 transition-colors"
            >
              {phase === 'write' ? 'View Feedback' : 'Edit Teach-Back'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              title="Clear draft and start fresh"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* 3-Stage Stepper Bar */}
        <div className="mt-5 pt-5 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {prompts.map((p, idx) => {
            const words = countWords(responses[p.id]);
            const isDone = words >= 10;
            const isActive = phase === 'write' && activePromptIdx === idx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPhase('write');
                  setActivePromptIdx(idx);
                }}
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  isActive
                    ? 'border-stone-900 bg-stone-50/90'
                    : isDone
                      ? 'border-emerald-200 bg-emerald-50/40 hover:border-emerald-300'
                      : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-stone-500 tabular-nums">
                    {p.stepNumber}. Stage {idx + 1}
                  </span>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 font-mono tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {words}w
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-stone-400 tabular-nums">
                      {words}w
                    </span>
                  )}
                </div>
                <div className="mt-1 text-xs font-semibold text-stone-900 leading-snug">
                  {p.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* WRITE PHASE */}
      {phase === 'write' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-7 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-stone-500 flex items-center gap-2">
                <MessageSquareQuote className="w-3.5 h-3.5 text-stone-600" />
                <span>{currentPrompt.audience}</span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-stone-900">
                {currentPrompt.stepNumber}. {currentPrompt.title}
              </h3>
              <p className="mt-1.5 text-sm text-stone-600 leading-relaxed max-w-2xl">
                {currentPrompt.instruction}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowKeywordHints((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-stone-50 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors shrink-0"
            >
              {showKeywordHints ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showKeywordHints ? 'Hide Prompt Nudges' : 'Need a Nudge?'}
            </button>
          </div>

          {showKeywordHints && currentPrompt.keywords.length > 0 && (
            <div className="mt-4 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-950">
              <span className="font-semibold">Concepts to weave into your explanation: </span>
              <span className="text-amber-900">
                {currentPrompt.keywords.map((k) => k.label).join(' · ')}
              </span>
            </div>
          )}

          <div className="mt-5">
            <label htmlFor={`feynman-${currentPrompt.id}`} className="sr-only">
              {currentPrompt.title}
            </label>
            <textarea
              id={`feynman-${currentPrompt.id}`}
              rows={7}
              value={currentText}
              onChange={(e) =>
                setResponses((prev) => ({
                  ...prev,
                  [currentPrompt.id]: e.target.value,
                }))
              }
              placeholder={currentPrompt.placeholder}
              className="w-full rounded-xl border border-stone-300 bg-stone-50/40 px-4 py-3.5 text-[15px] text-stone-900 leading-relaxed placeholder:text-stone-400 focus:outline-none focus:bg-white focus:border-stone-900 transition-colors resize-y"
            />
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
              <div className="flex items-center gap-2 font-mono tabular-nums">
                <span>{countWords(currentText)} words written</span>
                <span>·</span>
                <span>{completedStagesCount} / 3 stages drafted</span>
              </div>
              <span className="text-stone-400">Draft auto-saves in your browser</span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {activePromptIdx > 0 && (
                <button
                  type="button"
                  onClick={() => setActivePromptIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
                >
                  Previous Stage
                </button>
              )}
              {activePromptIdx < prompts.length - 1 && (
                <button
                  type="button"
                  onClick={() => setActivePromptIdx((i) => Math.min(prompts.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
                >
                  Next Stage
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleEvaluate}
              disabled={totalWordsWritten < 10}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-40 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Evaluate &amp; Compare to Band 7 Model
            </button>
          </div>
        </div>
      )}

      {/* REVIEW & COMPARISON PHASE */}
      {phase === 'review' && (
        <div className="space-y-5">
          {/* Diagnostic Summary Strip */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  <span>
                    Feynman Diagnostic Complete {xpAwarded ? '· +30 XP Earned' : ''}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-stone-900">
                  How Clearly Did You Teach &ldquo;{lesson.title}&rdquo;?
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPhase('write')}
                className="px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
              >
                Refine Missing Gaps
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
                <div className="text-xs text-stone-500 font-medium">Core Idea Coverage</div>
                <div className="mt-1 font-mono text-2xl font-bold text-stone-900 tabular-nums">
                  {evaluation.coveragePct}%
                </div>
                <div className="mt-1 text-xs text-stone-500 font-mono tabular-nums">
                  {evaluation.totalMatched} of {evaluation.totalKeywords} key ideas detected
                </div>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
                <div className="text-xs text-stone-500 font-medium">Explanation Clarity</div>
                <div className="mt-1 text-sm font-bold text-stone-900 leading-snug">
                  {evaluation.clarityLabel}
                </div>
                <div className="mt-1 text-xs text-stone-500 font-mono tabular-nums">
                  {evaluation.totalWords} total words taught
                </div>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
                <div className="text-xs text-stone-500 font-medium">Next Recommended Step</div>
                <div className="mt-1 text-sm font-bold text-stone-900 leading-snug">
                  {evaluation.coveragePct >= 75
                    ? 'Ready for IB Exam Practice'
                    : 'Rewrite 1–2 missing links simply'}
                </div>
                <div className="mt-1 text-xs text-stone-500">
                  Compare every gap below
                </div>
              </div>
            </div>
          </div>

          {/* Per-Stage Side-by-Side Comparison */}
          {evaluation.perPrompt.map((item, idx) => (
            <div
              key={item.prompt.id}
              className="bg-white rounded-2xl border border-stone-200 p-6 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.05)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-100">
                <div>
                  <span className="font-mono text-xs font-semibold text-stone-400">
                    {item.prompt.stepNumber}.
                  </span>{' '}
                  <span className="font-display text-base font-bold text-stone-900">
                    {item.prompt.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActivePromptIdx(idx);
                    setPhase('write');
                  }}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900 underline underline-offset-4"
                >
                  Edit Stage {idx + 1}
                </button>
              </div>

              {/* Detected vs Missed concepts */}
              {item.keywordResults.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  {item.keywordResults.map((kw) => (
                    <span
                      key={kw.label}
                      className={`inline-flex items-center gap-1 font-medium ${
                        kw.matched ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {kw.matched ? (
                        <Check className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      )}
                      {kw.label}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
                  <div className="text-xs font-semibold text-stone-500">Your Explanation</div>
                  {item.text.trim() ? (
                    <p className="mt-2 text-sm text-stone-800 leading-relaxed whitespace-pre-line">
                      {item.text}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-stone-400 italic">
                      No response written for this stage yet.
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80">
                  <div className="text-xs font-semibold text-emerald-800">
                    {item.prompt.modelHeading}
                  </div>
                  <p className="mt-2 text-sm text-stone-800 leading-relaxed whitespace-pre-line">
                    {item.prompt.modelAnswer}
                  </p>
                  {item.prompt.modelNote && (
                    <div className="mt-3 pt-2.5 border-t border-emerald-200/70 text-xs text-emerald-900 font-medium">
                      {item.prompt.modelNote}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Bottom Cross-Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setPhase('write')}
              className="px-4 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
            >
              Back to Edit Explanation
            </button>
            <div className="flex flex-wrap items-center gap-2.5">
              {onOpenCheatsheet && (
                <button
                  type="button"
                  onClick={onOpenCheatsheet}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  Review 1-Page Cheatsheet
                </button>
              )}
              {onStartQuiz && (
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Test with IB Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

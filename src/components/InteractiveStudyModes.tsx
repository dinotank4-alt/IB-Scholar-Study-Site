import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  HelpCircle,
  Keyboard,
  MousePointerClick,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';

export interface StudyFlashcardItem {
  id: string;
  term: string;
  category?: string;
  definition: string;
  tip?: string;
}

export interface StudyMatchPair {
  id: string;
  term: string;
  definition: string;
}

export interface StudyFillBlankItem {
  id: string;
  sentenceWithBlank: string;
  answer: string;
  hint?: string;
}

export interface StudyTrueFalseItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface StudyQuizQuestionItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function shuffleList<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function truncateText(text: string, maxLen: number): string {
  const clean = text.trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.55 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

/**
 * Derive clean Term <-> Definition matching pairs from any IB subtopic lesson.
 */
export function buildSubtopicMatchPairs(lesson: NestedMicroLesson): StudyMatchPair[] {
  const pairs: StudyMatchPair[] = [];
  const seenTerms = new Set<string>();

  const addPair = (id: string, term: string, definition: string) => {
    const cleanTerm = term.trim();
    const cleanDef = definition.trim();
    const key = cleanTerm.toLowerCase();
    if (!cleanTerm || !cleanDef || seenTerms.has(key)) return;
    seenTerms.add(key);
    pairs.push({
      id,
      term: truncateText(cleanTerm, 64),
      definition: truncateText(cleanDef, 145),
    });
  };

  lesson.keyDefinitions.forEach((def, idx) => {
    addPair(`def-${idx}`, def.term, def.definition);
  });

  lesson.formulasOrFrameworks.forEach((f, idx) => {
    addPair(`form-${idx}`, f.label, `${f.expression} — ${f.note}`);
  });

  lesson.lessonFlashcards.forEach((fc, idx) => {
    addPair(`fc-${idx}`, fc.front, fc.back);
  });

  if (lesson.comparisonTable && lesson.comparisonTable.rows.length > 0) {
    lesson.comparisonTable.rows.forEach((row, idx) => {
      if (row.length >= 2) {
        addPair(`row-${idx}`, row[0], row.slice(1).join(' · '));
      }
    });
  }

  return pairs.slice(0, 8);
}

/**
 * Derive active-recall Fill-in-the-Blank items from any IB subtopic lesson.
 */
export function buildSubtopicFillBlanks(lesson: NestedMicroLesson): StudyFillBlankItem[] {
  const items: StudyFillBlankItem[] = [];
  const usedAnswers = new Set<string>();

  const pushItem = (id: string, sentenceWithBlank: string, answer: string, hint?: string) => {
    const cleanAnswer = answer.trim();
    const key = cleanAnswer.toLowerCase();
    if (!cleanAnswer || !sentenceWithBlank.includes('_____') || usedAnswers.has(key)) return;
    usedAnswers.add(key);
    items.push({ id, sentenceWithBlank, answer: cleanAnswer, hint });
  };

  lesson.keyDefinitions.forEach((def, idx) => {
    const cleanTerm = def.term.trim();
    const cleanDef = def.definition.trim();
    const termRegex = new RegExp(`\\b${escapeRegExp(cleanTerm)}\\b`, 'i');
    if (termRegex.test(cleanDef)) {
      pushItem(
        `fb-def-${idx}`,
        cleanDef.replace(termRegex, '_____'),
        cleanTerm,
        `Key IB term from ${lesson.title} (${cleanTerm.length} characters, starts with "${cleanTerm[0]}").`
      );
    } else {
      const defStart = cleanDef.charAt(0).toLowerCase() + cleanDef.slice(1);
      pushItem(
        `fb-def-${idx}`,
        `_____ is defined as ${defStart}`,
        cleanTerm,
        `Starts with "${cleanTerm.slice(0, Math.min(3, cleanTerm.length))}…" and belongs to ${lesson.title}.`
      );
    }
  });

  lesson.formulasOrFrameworks.forEach((f, idx) => {
    const label = f.label.trim();
    if (label && f.expression.trim()) {
      pushItem(
        `fb-form-${idx}`,
        `In ${lesson.title}, _____ is expressed as: ${f.expression.trim()}.`,
        label,
        f.note
      );
    }
  });

  if (lesson.comparisonTable && lesson.comparisonTable.rows.length > 0) {
    lesson.comparisonTable.rows.forEach((row, idx) => {
      if (row.length >= 2 && row[0].trim().length <= 42) {
        pushItem(
          `fb-row-${idx}`,
          `In ${lesson.comparisonTable.title}, _____ is characterized by: ${truncateText(
            row.slice(1).join(' — '),
            140
          )}`,
          row[0].trim(),
          `Compare rows in ${lesson.comparisonTable.title}.`
        );
      }
    });
  }

  return items.slice(0, 6);
}

/**
 * Derive balanced True / False misconception-buster items from any IB subtopic lesson.
 */
export function buildSubtopicTrueFalse(lesson: NestedMicroLesson): StudyTrueFalseItem[] {
  const items: StudyTrueFalseItem[] = [];

  // True statements from real definitions
  lesson.keyDefinitions.slice(0, 2).forEach((def, idx) => {
    items.push({
      id: `tf-true-def-${idx}`,
      statement: `${def.term}: ${def.definition}`,
      isTrue: true,
      explanation: `Spot on! That is the accurate IB syllabus definition of ${def.term}.`,
    });
  });

  // False statements from common IB exam mistakes
  lesson.commonMistakes.slice(0, 2).forEach((pair, idx) => {
    items.push({
      id: `tf-false-mistake-${idx}`,
      statement: pair.mistake,
      isTrue: false,
      explanation: `False — that's a classic IB exam trap! Band 7 correction: ${pair.correction}`,
    });
  });

  // True statement from Band 7 contrast or formula
  if (lesson.formulasOrFrameworks.length > 0) {
    const f = lesson.formulasOrFrameworks[0];
    items.push({
      id: 'tf-true-formula',
      statement: `${f.label} is given by "${f.expression}". ${f.note}`,
      isTrue: true,
      explanation: `True! Knowing both the rule (${f.expression}) and its condition earns full method marks.`,
    });
  } else if (lesson.band7Contrast?.band7) {
    items.push({
      id: 'tf-true-band7',
      statement: lesson.band7Contrast.band7,
      isTrue: true,
      explanation: `True! This uses precise Band 7 markscheme phrasing for ${lesson.title}.`,
    });
  }

  // False statement by swapping two definitions if available
  if (lesson.keyDefinitions.length >= 2) {
    const first = lesson.keyDefinitions[0];
    const second = lesson.keyDefinitions[1];
    items.push({
      id: 'tf-false-swap',
      statement: `${first.term} is defined as: ${second.definition}`,
      isTrue: false,
      explanation: `False! That description actually defines "${second.term}". "${first.term}" means: ${first.definition}`,
    });
  } else if (lesson.band7Contrast?.weak) {
    items.push({
      id: 'tf-false-weak',
      statement: `For full Band 7 exam marks, it is enough to write: "${lesson.band7Contrast.weak}"`,
      isTrue: false,
      explanation: `False! That phrasing loses marks. Upgrade to: "${lesson.band7Contrast.band7}"`,
    });
  }

  // Interleave true and false deterministically based on lesson id
  const trues = items.filter((i) => i.isTrue);
  const falses = items.filter((i) => !i.isTrue);
  const mixed: StudyTrueFalseItem[] = [];
  const maxLen = Math.max(trues.length, falses.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (i < trues.length) mixed.push(trues[i]);
    if (i < falses.length) mixed.push(falses[i]);
  }
  return mixed.slice(0, 6);
}

/* ──────────────────────────────────────────────────────────────────────────
 * 1. DEFINITION FLASHCARD DECK (Term/Concept <-> Definition, NEVER Questions)
 * ────────────────────────────────────────────────────────────────────────── */
interface DefinitionFlashcardDeckProps {
  cards: StudyFlashcardItem[];
  heading?: string;
  subtitle?: string;
  xpPerCard?: number;
  onMasterCard?: (cardId: string) => void;
  footerHint?: string;
}

export function DefinitionFlashcardDeck({
  cards,
  heading = 'Terms & Definitions Flashcards',
  subtitle = 'Look at the term or formula, recall its definition mentally, then flip to check.',
  xpPerCard,
  onMasterCard,
  footerHint,
}: DefinitionFlashcardDeckProps) {
  const [deckOrder, setDeckOrder] = useState<StudyFlashcardItem[]>(cards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [definitionFirst, setDefinitionFirst] = useState(false);
  const [ratings, setRatings] = useState<Record<string, 'again' | 'got-it'>>({});

  useEffect(() => {
    setDeckOrder(cards);
    setIndex(0);
    setFlipped(false);
    setRatings({});
  }, [cards]);

  const total = deckOrder.length;
  const current = deckOrder[index] ?? deckOrder[0];
  const masteredCount = deckOrder.filter((c) => ratings[c.id] === 'got-it').length;
  const reviewedCount = Object.keys(ratings).length;

  if (!current) {
    return (
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
        No flashcards available for this topic yet.
      </div>
    );
  }

  const handleRate = (rating: 'again' | 'got-it') => {
    setRatings((prev) => ({ ...prev, [current.id]: rating }));
    if (rating === 'got-it' && onMasterCard) {
      onMasterCard(current.id);
    }
    if (index < total - 1) {
      setFlipped(false);
      setIndex((i) => i + 1);
    }
  };

  const handleShuffle = () => {
    setDeckOrder((prev) => shuffleList(prev));
    setIndex(0);
    setFlipped(false);
  };

  const frontTitle = definitionFirst ? 'Definition' : current.category || 'Key Term';
  const backTitle = definitionFirst ? current.category || 'Matching Term' : 'Definition & Key Breakdown';
  const frontText = definitionFirst ? current.definition : current.term;
  const backText = definitionFirst ? current.term : current.definition;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Active Recall Flashcards
            {xpPerCard ? ` · +${xpPerCard} XP per Mastered Card` : ''}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            {heading}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setDefinitionFirst((prev) => !prev);
              setFlipped(false);
            }}
            className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap shrink-0"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            {definitionFirst ? 'Definition → Term' : 'Term → Definition'}
          </button>
          <button
            type="button"
            onClick={handleShuffle}
            className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle
          </button>
          <span className="text-xs font-bold text-emerald-700 tabular-nums pl-1">
            {masteredCount}/{total} mastered
          </span>
        </div>
      </div>

      {/* Card Index Selector Row */}
      <div className="flex flex-wrap items-center gap-1.5">
        {deckOrder.map((fc, idx) => {
          const rated = ratings[fc.id];
          const isCurrent = idx === index;
          return (
            <button
              key={fc.id}
              type="button"
              onClick={() => {
                setIndex(idx);
                setFlipped(false);
              }}
              className={`min-w-[64px] flex-1 py-2 px-2 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer tabular-nums whitespace-nowrap ${
                isCurrent
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : rated === 'got-it'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : rated === 'again'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
              }`}
            >
              {idx + 1}
              {rated === 'got-it' ? ' ✓' : rated === 'again' ? ' · ↻' : ''}
            </button>
          );
        })}
      </div>

      {/* Interactive Flip Card */}
      <div className="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50/60 via-white to-amber-50/40 shadow-sm p-6 sm:p-8 min-h-[290px] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-indigo-100 text-xs text-slate-500">
            <span className="font-bold text-indigo-700">
              {flipped ? backTitle : frontTitle}
            </span>
            <span className="tabular-nums font-bold">
              Card {index + 1} of {total}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full text-left mt-5 cursor-pointer group focus:outline-none"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {frontTitle}
            </p>
            <h3
              className={`mt-1.5 font-extrabold text-slate-900 leading-snug group-hover:text-indigo-900 transition-colors ${
                definitionFirst ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'
              }`}
            >
              {frontText}
            </h3>
            {!flipped && (
              <p className="mt-4 text-xs font-semibold text-indigo-600">
                Tap card or press the button below to reveal {definitionFirst ? 'the term' : 'the definition'}
              </p>
            )}
          </button>

          {flipped && (
            <div className="mt-6 pt-5 border-t border-indigo-100 space-y-3 animate-bite-reveal">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {backTitle}
                </p>
                <p
                  className={`mt-1.5 text-slate-900 leading-relaxed ${
                    definitionFirst ? 'text-xl font-extrabold' : 'text-sm sm:text-base'
                  }`}
                >
                  {backText}
                </p>
              </div>
              {current.tip && (
                <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <span className="font-bold text-amber-900">Study Tip: </span>
                  {current.tip}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-7 pt-4 border-t border-indigo-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => {
                setIndex((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
              aria-label="Previous flashcard"
              className="dojo-btn-soft p-2.5"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={index >= total - 1}
              onClick={() => {
                setIndex((i) => Math.min(total - 1, i + 1));
                setFlipped(false);
              }}
              aria-label="Next flashcard"
              className="dojo-btn-soft p-2.5"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {!flipped ? (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="dojo-btn-primary px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap"
            >
              Reveal {definitionFirst ? 'Term' : 'Definition'}
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="dojo-btn-soft px-3 py-2 text-xs whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Hide
              </button>
              <button
                type="button"
                onClick={() => handleRate('again')}
                className="dojo-btn-secondary px-4 py-2 text-xs whitespace-nowrap"
              >
                Review Again
              </button>
              <button
                type="button"
                onClick={() => handleRate('got-it')}
                className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
              >
                <Check className="w-3.5 h-3.5" />
                Got It{xpPerCard ? ` (+${xpPerCard} XP)` : ''}
              </button>
            </div>
          )}
        </div>
      </div>

      {reviewedCount === total && footerHint && (
        <p className="text-xs font-bold text-emerald-700 text-center">{footerHint}</p>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 2. MATCH PAIRS GAME (Timed Term <-> Definition Matching Board)
 * ────────────────────────────────────────────────────────────────────────── */
interface MatchPairsGameProps {
  pairs: StudyMatchPair[];
  topicTitle: string;
  onCompleteRound?: (stats: { matched: number; mistakes: number; elapsedSeconds: number }) => void;
}

export function MatchPairsGame({ pairs, topicTitle, onCompleteRound }: MatchPairsGameProps) {
  const [roundSeed, setRoundSeed] = useState(0);
  const activePairs = useMemo(() => {
    const shuffled = shuffleList(pairs);
    return shuffled.slice(0, Math.min(6, shuffled.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pairs, roundSeed]);

  const termColumn = useMemo(() => shuffleList(activePairs), [activePairs]);
  const defColumn = useMemo(() => shuffleList(activePairs), [activePairs]);

  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [selectedDefId, setSelectedDefId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState<{ termId: string; defId: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [streak, setStreak] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setSelectedTermId(null);
    setSelectedDefId(null);
    setMatchedIds(new Set());
    setWrongPair(null);
    setMistakes(0);
    setStreak(0);
    setElapsedSeconds(0);
    setCompleted(false);
  }, [activePairs]);

  useEffect(() => {
    if (completed || activePairs.length === 0) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [completed, activePairs.length]);

  const evaluatePair = (termId: string, defId: string) => {
    if (termId === defId) {
      const nextMatched = new Set(matchedIds);
      nextMatched.add(termId);
      setMatchedIds(nextMatched);
      setSelectedTermId(null);
      setSelectedDefId(null);
      setWrongPair(null);
      setStreak((s) => s + 1);

      if (nextMatched.size === activePairs.length) {
        setCompleted(true);
        onCompleteRound?.({
          matched: nextMatched.size,
          mistakes,
          elapsedSeconds,
        });
      }
    } else {
      setWrongPair({ termId, defId });
      setMistakes((m) => m + 1);
      setStreak(0);
      window.setTimeout(() => {
        setWrongPair(null);
        setSelectedTermId(null);
        setSelectedDefId(null);
      }, 650);
    }
  };

  const handleSelectTerm = (id: string) => {
    if (matchedIds.has(id) || wrongPair) return;
    setSelectedTermId(id);
    if (selectedDefId) {
      evaluatePair(id, selectedDefId);
    }
  };

  const handleSelectDef = (id: string) => {
    if (matchedIds.has(id) || wrongPair) return;
    setSelectedDefId(id);
    if (selectedTermId) {
      evaluatePair(selectedTermId, id);
    }
  };

  if (activePairs.length < 2) {
    return (
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
        Need at least 2 terms to play Match Pairs. Try Flashcards or Notes instead!
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-violet-600">Interactive Matching Board</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            Match Terms to Definitions
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Tap one term on the left and its matching definition on the right to clear the board.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
          <span className="inline-flex items-center gap-1 text-slate-700">
            <Clock className="w-3.5 h-3.5 text-indigo-600" />
            {formatTimer(elapsedSeconds)}
          </span>
          <span className="text-emerald-700">
            {matchedIds.size}/{activePairs.length} matched
          </span>
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 text-orange-600">
              <Flame className="w-3.5 h-3.5 fill-orange-500" />
              {streak}×
            </span>
          )}
          <button
            type="button"
            onClick={() => setRoundSeed((s) => s + 1)}
            className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart
          </button>
        </div>
      </div>

      {completed ? (
        <div className="rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50/70 p-7 text-center space-y-4 animate-bite-reveal">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Board Cleared!
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
              All {activePairs.length} Pairs Matched for {topicTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 tabular-nums">
              Time: <strong className="text-slate-900">{formatTimer(elapsedSeconds)}</strong> ·
              Mistakes: <strong className="text-slate-900">{mistakes}</strong>
            </p>
          </div>
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setRoundSeed((s) => s + 1)}
              className="dojo-btn-primary px-6 py-2.5 text-sm"
            >
              <Shuffle className="w-4 h-4" />
              Play Another Round
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left column: Terms */}
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 px-1">
              1. Pick a Term / Concept
            </p>
            {termColumn.map((item) => {
              const isMatched = matchedIds.has(item.id);
              const isSelected = selectedTermId === item.id;
              const isWrong = wrongPair?.termId === item.id;

              return (
                <button
                  key={`term-${item.id}`}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectTerm(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                    isMatched
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-800 opacity-65 cursor-default'
                      : isWrong
                      ? 'bg-rose-50 border-rose-500 text-rose-900'
                      : isSelected
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm cursor-pointer'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-indigo-400 hover:bg-indigo-50/30 cursor-pointer'
                  }`}
                >
                  <span className="text-sm font-extrabold leading-snug">{item.term}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Right column: Definitions */}
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700 px-1">
              2. Pick Its Matching Definition
            </p>
            {defColumn.map((item) => {
              const isMatched = matchedIds.has(item.id);
              const isSelected = selectedDefId === item.id;
              const isWrong = wrongPair?.defId === item.id;

              return (
                <button
                  key={`def-${item.id}`}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectDef(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start justify-between gap-3 ${
                    isMatched
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-800 opacity-65 cursor-default'
                      : isWrong
                      ? 'bg-rose-50 border-rose-500 text-rose-900'
                      : isSelected
                      ? 'bg-teal-600 border-teal-600 text-white shadow-sm cursor-pointer'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-teal-400 hover:bg-teal-50/30 cursor-pointer'
                  }`}
                >
                  <span className="text-xs sm:text-sm leading-relaxed">{item.definition}</span>
                  {isMatched && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 3. FILL-IN-THE-BLANK DRILL (Word Bank OR Type-Answer Cloze Recall)
 * ────────────────────────────────────────────────────────────────────────── */
interface FillInBlankDrillProps {
  items: StudyFillBlankItem[];
  extraWordBank?: string[];
  onCompleteDrill?: (stats: { correct: number; total: number }) => void;
}

export function FillInBlankDrill({
  items,
  extraWordBank = [],
  onCompleteDrill,
}: FillInBlankDrillProps) {
  const [index, setIndex] = useState(0);
  const [inputMode, setInputMode] = useState<'bank' | 'type'>('bank');
  const [typedValue, setTypedValue] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [isRight, setIsRight] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIndex(0);
    setTypedValue('');
    setSelectedChoice(null);
    setChecked(false);
    setIsRight(false);
    setShowHint(false);
    setCorrectCount(0);
    setFinished(false);
  }, [items]);

  const current = items[index] ?? items[0];

  const wordBankOptions = useMemo(() => {
    if (!current) return [];
    const pool = [
      ...items.map((it) => it.answer),
      ...extraWordBank,
    ]
      .map((w) => w.trim())
      .filter((w) => w.length > 0 && w.toLowerCase() !== current.answer.toLowerCase());

    const uniqueDistractors = Array.from(new Set(pool));
    const distractors = shuffleList(uniqueDistractors).slice(0, 3);
    return shuffleList([current.answer, ...distractors]);
  }, [current, items, extraWordBank]);

  if (!current) {
    return (
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
        No fill-in-the-blank sentences available for this set yet.
      </div>
    );
  }

  const normalize = (val: string) =>
    val
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const submitAnswer = (candidate: string) => {
    if (checked || !candidate.trim()) return;
    const matched = normalize(candidate) === normalize(current.answer);
    setSelectedChoice(candidate);
    setChecked(true);
    setIsRight(matched);
    if (matched) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setFinished(true);
      onCompleteDrill?.({ correct: correctCount, total: items.length });
      return;
    }
    setIndex((i) => i + 1);
    setTypedValue('');
    setSelectedChoice(null);
    setChecked(false);
    setIsRight(false);
    setShowHint(false);
  };

  const handleReset = () => {
    setIndex(0);
    setTypedValue('');
    setSelectedChoice(null);
    setChecked(false);
    setIsRight(false);
    setShowHint(false);
    setCorrectCount(0);
    setFinished(false);
  };

  const sentenceParts = current.sentenceWithBlank.split('_____');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-amber-700">Active Recall Cloze Drill</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            Fill in the Blank
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Complete each key definition or rule by picking from the word bank or typing it yourself.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setInputMode((m) => (m === 'bank' ? 'type' : 'bank'))}
            className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
          >
            {inputMode === 'bank' ? (
              <>
                <Keyboard className="w-3.5 h-3.5" />
                Switch to Typing
              </>
            ) : (
              <>
                <MousePointerClick className="w-3.5 h-3.5" />
                Use Word Bank
              </>
            )}
          </button>
          <span className="text-xs font-bold text-slate-600 tabular-nums">
            {Math.min(index + 1, items.length)}/{items.length}
          </span>
        </div>
      </div>

      {finished ? (
        <div className="rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-white to-indigo-50/70 p-7 text-center space-y-4 animate-bite-reveal">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Fill-in-the-Blank Complete!
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
              You scored {correctCount} / {items.length}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              {correctCount === items.length
                ? 'Flawless recall! Every single blank answered accurately.'
                : 'Try switching to Typing Mode for an extra memory challenge.'}
            </p>
          </div>
          <div className="flex justify-center">
            <button type="button" onClick={handleReset} className="dojo-btn-primary px-6 py-2.5 text-sm">
              <RotateCcw className="w-4 h-4" />
              Practice Again
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 sm:p-7 space-y-5 shadow-xs">
          {/* Progress bar */}
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-500 transition-all duration-300"
              style={{ width: `${Math.round(((index + (checked ? 1 : 0)) / items.length) * 100)}%` }}
            />
          </div>

          {/* Cloze Sentence */}
          <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
            {sentenceParts.map((part, pIdx) => (
              <span key={pIdx}>
                {part}
                {pIdx < sentenceParts.length - 1 && (
                  <span
                    className={`inline-block mx-1.5 px-3 py-0.5 rounded-lg border-2 font-extrabold align-baseline ${
                      checked
                        ? isRight
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                          : 'bg-rose-50 border-rose-500 text-rose-800'
                        : 'bg-indigo-50 border-indigo-300 text-indigo-700'
                    }`}
                  >
                    {checked ? selectedChoice || '_____' : inputMode === 'type' && typedValue ? typedValue : '________'}
                  </span>
                )}
              </span>
            ))}
          </p>

          {/* Optional Hint */}
          {current.hint && !checked && (
            <div>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="dojo-btn-soft px-3 py-1.5 text-xs"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
              {showHint && (
                <p className="mt-2 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-slate-700 animate-bite-reveal">
                  <strong className="text-amber-900">Hint: </strong>
                  {current.hint}
                </p>
              )}
            </div>
          )}

          {/* Answer Controls */}
          {inputMode === 'bank' ? (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Choose the missing term
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {wordBankOptions.map((opt) => {
                  const isOptionRight = opt.toLowerCase() === current.answer.toLowerCase();
                  const isPicked = selectedChoice === opt;
                  let btnClass =
                    'bg-slate-50 border-slate-200 text-slate-900 hover:border-indigo-400 hover:bg-indigo-50/40 cursor-pointer';
                  if (checked) {
                    if (isOptionRight) {
                      btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                    } else if (isPicked) {
                      btnClass = 'bg-rose-50 border-rose-500 text-rose-900';
                    } else {
                      btnClass = 'bg-white border-slate-200 text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={checked}
                      onClick={() => submitAnswer(opt)}
                      className={`p-3.5 rounded-xl border-2 text-left text-sm font-bold transition-all flex items-center justify-between gap-2 ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {checked && isOptionRight && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {checked && isPicked && !isOptionRight && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitAnswer(typedValue);
              }}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={typedValue}
                disabled={checked}
                onChange={(e) => setTypedValue(e.target.value)}
                placeholder="Type the missing term or phrase..."
                className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-semibold text-slate-900 bg-white"
              />
              {!checked && (
                <button
                  type="submit"
                  disabled={!typedValue.trim()}
                  className="dojo-btn-primary px-5 py-3 text-sm whitespace-nowrap"
                >
                  Check Answer
                </button>
              )}
            </form>
          )}

          {/* Feedback */}
          {checked && (
            <div
              className={`p-4 rounded-2xl border-2 flex flex-wrap items-center justify-between gap-3 animate-bite-reveal ${
                isRight
                  ? 'bg-emerald-50/85 border-emerald-300'
                  : 'bg-rose-50/85 border-rose-300'
              }`}
            >
              <div className="space-y-0.5">
                <p
                  className={`text-xs font-bold inline-flex items-center gap-1.5 ${
                    isRight ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  {isRight ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Spot on — exact match!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600" />
                      Correct answer: {current.answer}
                    </>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="dojo-btn-primary px-5 py-2 text-xs sm:text-sm whitespace-nowrap"
              >
                {index + 1 >= items.length ? 'See Score' : 'Next Blank'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 4. TRUE OR FALSE SPRINT (Misconception Buster)
 * ────────────────────────────────────────────────────────────────────────── */
interface TrueFalseSprintProps {
  items: StudyTrueFalseItem[];
  onCompleteSprint?: (stats: { correct: number; total: number; bestStreak: number }) => void;
}

export function TrueFalseSprint({ items, onCompleteSprint }: TrueFalseSprintProps) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setFinished(false);
  }, [items]);

  const current = items[index] ?? items[0];

  if (!current) {
    return (
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
        No True/False statements available yet.
      </div>
    );
  }

  const isAnswered = picked !== null;
  const isRight = isAnswered && picked === current.isTrue;

  const handleChoose = (choice: boolean) => {
    if (isAnswered) return;
    setPicked(choice);
    if (choice === current.isTrue) {
      setCorrectCount((c) => c + 1);
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setFinished(true);
      onCompleteSprint?.({ correct: correctCount, total: items.length, bestStreak });
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  };

  const handleReset = () => {
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setFinished(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-rose-600">Misconception Buster</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            True or False Sprint
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Spot accurate facts and catch sneaky exam traps before they cost you marks.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 text-orange-600">
              <Flame className="w-3.5 h-3.5 fill-orange-500" />
              {streak}× Streak
            </span>
          )}
          <span className="text-slate-700">
            Statement {Math.min(index + 1, items.length)}/{items.length}
          </span>
        </div>
      </div>

      {finished ? (
        <div className="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-emerald-50/70 p-7 text-center space-y-4 animate-bite-reveal">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Sprint Complete!
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
              {correctCount} / {items.length} Correct · Best Streak {bestStreak}×
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              {correctCount === items.length
                ? 'Zero exam traps caught you! Outstanding accuracy.'
                : 'Every trap you spot here is a mark saved on exam day.'}
            </p>
          </div>
          <div className="flex justify-center">
            <button type="button" onClick={handleReset} className="dojo-btn-primary px-6 py-2.5 text-sm">
              <RotateCcw className="w-4 h-4" />
              Run Sprint Again
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{
                width: `${Math.round(((index + (isAnswered ? 1 : 0)) / items.length) * 100)}%`,
              }}
            />
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Evaluate This Statement
            </p>
            <p className="mt-2 text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed">
              &ldquo;{current.statement}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {([true, false] as const).map((choice) => {
              const label = choice ? 'True' : 'False';
              const isChosen = picked === choice;
              const isCorrectChoice = current.isTrue === choice;

              let btnStyle = choice
                ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900 hover:border-emerald-500 hover:bg-emerald-50 cursor-pointer'
                : 'bg-rose-50/60 border-rose-200 text-rose-900 hover:border-rose-500 hover:bg-rose-50 cursor-pointer';

              if (isAnswered) {
                if (isCorrectChoice) {
                  btnStyle = 'bg-emerald-600 border-emerald-600 text-white shadow-sm';
                } else if (isChosen) {
                  btnStyle = 'bg-rose-600 border-rose-600 text-white shadow-sm';
                } else {
                  btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={label}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleChoose(choice)}
                  className={`py-4 px-5 rounded-2xl border-2 text-base font-extrabold transition-all flex items-center justify-center gap-2 ${btnStyle}`}
                >
                  {choice ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 shrink-0" />
                  )}
                  {label}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`p-4 sm:p-5 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-bite-reveal ${
                isRight
                  ? 'bg-emerald-50/85 border-emerald-300'
                  : 'bg-rose-50/85 border-rose-300'
              }`}
            >
              <div className="space-y-1 flex-1 min-w-0">
                <p
                  className={`text-xs font-bold inline-flex items-center gap-1.5 ${
                    isRight ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isRight
                    ? `Correct! It is ${current.isTrue ? 'True' : 'False'}.`
                    : `Actually, it is ${current.isTrue ? 'True' : 'False'}.`}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">{current.explanation}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="dojo-btn-primary px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
              >
                {index + 1 >= items.length ? 'Finish Sprint' : 'Next Statement'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, ChevronLeft, ChevronRight, RotateCcw, Search, Shuffle, Sparkles } from 'lucide-react';
import { COMMAND_TERMS, FLASHCARDS } from '../data/studyTools';

export type CardConfidence = 'again' | 'good' | 'mastered';

interface FlashcardsAndTermsProps {
  cardConfidence: Record<string, CardConfidence>;
  onRateCard: (cardId: string, rating: CardConfidence) => void;
}

type Mode = 'flashcards' | 'terms';

export function FlashcardsAndTerms({ cardConfidence, onRateCard }: FlashcardsAndTermsProps) {
  const [mode, setMode] = useState<Mode>('flashcards');
  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [swapSides, setSwapSides] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const [aoFilter, setAoFilter] = useState<'ALL' | 'AO1' | 'AO2' | 'AO3' | 'AO4'>('ALL');
  const [termQuery, setTermQuery] = useState('');

  const subjects = useMemo(() => {
    const unique = Array.from(new Set(FLASHCARDS.map((c) => c.subject)));
    return ['All', ...unique];
  }, []);

  const deck = useMemo(() => {
    const filtered = FLASHCARDS.filter((card) => {
      if (subjectFilter !== 'All' && card.subject !== subjectFilter) return false;
      if (onlyUnmastered && cardConfidence[card.id] === 'mastered') return false;
      return true;
    });
    if (shuffleSeed === 0) return filtered;
    const copy = [...filtered];
    let s = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [subjectFilter, onlyUnmastered, cardConfidence, shuffleSeed]);

  const safeIndex = deck.length === 0 ? 0 : Math.min(cardIndex, deck.length - 1);
  const currentCard = deck[safeIndex];

  useEffect(() => {
    setCardIndex(0);
    setIsRevealed(false);
  }, [subjectFilter, onlyUnmastered, shuffleSeed]);

  const handleNext = () => {
    if (deck.length <= 1) return;
    setIsRevealed(false);
    setCardIndex((prev) => (prev + 1) % deck.length);
  };

  const handlePrev = () => {
    if (deck.length <= 1) return;
    setIsRevealed(false);
    setCardIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleRate = (rating: CardConfidence) => {
    if (!currentCard) return;
    onRateCard(currentCard.id, rating);
    if (deck.length > 1) {
      setIsRevealed(false);
      setCardIndex((prev) => (prev + 1) % deck.length);
    }
  };

  const filteredTerms = useMemo(() => {
    const q = termQuery.trim().toLowerCase();
    return COMMAND_TERMS.filter((item) => {
      if (aoFilter !== 'ALL' && item.ao !== aoFilter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.strategy.toLowerCase().includes(q)
      );
    });
  }, [aoFilter, termQuery]);

  const masteredCount = FLASHCARDS.filter((c) => cardConfidence[c.id] === 'mastered').length;

  return (
    <section id="flashcards" className="space-y-6">
      {/* Cheerful Studio Masthead */}
      <div className="dojo-card overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-400 w-full" />
        <div className="p-6 md:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 tabular-nums">
              Active Recall Definitions &amp; Formulas · {masteredCount}/{FLASHCARDS.length} Mastered
            </p>
            <h2 className="mt-1.5 text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              Flashcards &amp; IB Command Terms
            </h2>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">
              See a key IB term, formula, or framework on the front—then flip to check its exact
              definition and examiner tip.
            </p>
          </div>

          <div className="dojo-segmented w-fit shrink-0">
            <button
              type="button"
              onClick={() => setMode('flashcards')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'flashcards'
                  ? 'bg-indigo-600 text-white shadow-[0_2px_0_0_#3730a3]'
                  : 'text-slate-600 hover:bg-white hover:text-slate-900'
              }`}
            >
              Definition Flashcards
            </button>
            <button
              type="button"
              onClick={() => setMode('terms')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'terms'
                  ? 'bg-indigo-600 text-white shadow-[0_2px_0_0_#3730a3]'
                  : 'text-slate-600 hover:bg-white hover:text-slate-900'
              }`}
            >
              Command Terms
            </button>
          </div>
        </div>
      </div>

      <div className="dojo-card p-6 md:p-8">
        {mode === 'flashcards' ? (
          <div className="space-y-6">
            {/* Deck Filter Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                {subjects.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubjectFilter(sub)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      subjectFilter === sub
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSwapSides((s) => !s);
                    setIsRevealed(false);
                  }}
                  className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  {swapSides ? 'Definition → Term' : 'Term → Definition'}
                </button>
                <button
                  type="button"
                  onClick={() => setShuffleSeed((s) => s + 1)}
                  className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Shuffle
                </button>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={onlyUnmastered}
                    onChange={(e) => setOnlyUnmastered(e.target.checked)}
                    className="rounded border-slate-300 accent-indigo-600 w-4 h-4 cursor-pointer"
                  />
                  Needs review
                </label>
              </div>
            </div>

            {!currentCard ? (
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-10 text-center">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="text-lg font-bold text-slate-900">
                  Every card in this filter is mastered!
                </p>
                <p className="text-sm text-slate-600 mt-1.5">
                  Turn off &ldquo;Needs review&rdquo; or choose another subject to keep practicing.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOnlyUnmastered(false);
                    setSubjectFilter('All');
                  }}
                  className="dojo-btn-primary mt-5 px-5 py-2.5 text-xs"
                >
                  Show All Flashcards
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Active Card Stage */}
                <div className="lg:col-span-8 bg-gradient-to-br from-white via-indigo-50/30 to-amber-50/35 border-2 border-indigo-200 shadow-[0_6px_0_0_rgba(79,70,229,0.14)] rounded-2xl p-6 md:p-10 flex flex-col justify-between min-h-[340px]">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-slate-500 pb-5 border-b border-indigo-100">
                      <span className="font-semibold text-slate-600">
                        {currentCard.subject} · {currentCard.level} · {currentCard.category}
                        {cardConfidence[currentCard.id] && (
                          <>
                            {' '}
                            ·{' '}
                            <span
                              className={`font-bold capitalize ${
                                cardConfidence[currentCard.id] === 'mastered'
                                  ? 'text-emerald-700'
                                  : cardConfidence[currentCard.id] === 'good'
                                  ? 'text-amber-700'
                                  : 'text-rose-700'
                              }`}
                            >
                              {cardConfidence[currentCard.id]}
                            </span>
                          </>
                        )}
                      </span>
                      <span className="tabular-nums font-bold text-indigo-600">
                        Card {safeIndex + 1} of {deck.length}
                      </span>
                    </div>

                    <div className="mt-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                        {swapSides ? 'Definition / Key Breakdown' : currentCard.category}
                      </p>
                      <h3
                        className={
                          swapSides
                            ? 'text-base md:text-lg font-semibold text-slate-800 leading-relaxed'
                            : 'text-2xl md:text-3xl font-extrabold text-slate-900 leading-snug'
                        }
                      >
                        {swapSides ? currentCard.answer : currentCard.prompt}
                      </h3>
                    </div>

                    {isRevealed && (
                      <div className="mt-7 pt-6 border-t border-indigo-100 space-y-4 animate-bite-reveal">
                        <div className="bg-emerald-50/75 border border-emerald-200 rounded-xl p-4 sm:p-5">
                          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
                            {swapSides ? 'Term / Concept' : 'Definition & Key Breakdown'}
                          </p>
                          <p
                            className={
                              swapSides
                                ? 'text-xl font-extrabold text-slate-900 leading-snug'
                                : 'text-base text-slate-800 leading-relaxed'
                            }
                          >
                            {swapSides ? currentCard.prompt : currentCard.answer}
                          </p>
                        </div>
                        <div className="bg-amber-50/90 border border-amber-200 rounded-xl px-4 py-3 text-xs text-slate-800 leading-relaxed">
                          <span className="font-bold text-amber-800">Examiner tip: </span>
                          {currentCard.markschemeTip}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 pt-5 border-t border-indigo-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous flashcard"
                        className="dojo-btn-soft p-2.5"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next flashcard"
                        className="dojo-btn-soft p-2.5"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {!isRevealed ? (
                      <button
                        type="button"
                        onClick={() => setIsRevealed(true)}
                        className="dojo-btn-primary px-6 py-2.5 text-sm whitespace-nowrap shrink-0"
                      >
                        <Sparkles className="w-4 h-4" />
                        {swapSides ? 'Reveal Term' : 'Reveal Definition'}
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setIsRevealed(false)}
                          className="dojo-btn-soft px-3 py-2 text-xs"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Flip Back
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRate('again')}
                          className="px-3.5 py-2 text-xs font-bold text-rose-700 bg-rose-50 border-2 border-rose-300 shadow-[0_2px_0_0_#fda4af] rounded-xl hover:bg-rose-100 transition-all whitespace-nowrap cursor-pointer"
                        >
                          Review Again
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRate('good')}
                          className="px-3.5 py-2 text-xs font-bold text-amber-800 bg-amber-50 border-2 border-amber-300 shadow-[0_2px_0_0_#fcd34d] rounded-xl hover:bg-amber-100 transition-all whitespace-nowrap cursor-pointer"
                        >
                          Almost There
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRate('mastered')}
                          className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 border-2 border-emerald-700 shadow-[0_2px_0_0_#047857] rounded-xl hover:bg-emerald-500 transition-all whitespace-nowrap cursor-pointer"
                        >
                          Mastered
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Deck Queue Overview */}
                <div className="lg:col-span-4 bg-slate-50/90 border border-slate-200 rounded-2xl p-5">
                  <h4 className="text-sm font-bold text-slate-900">Study Queue</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Jump straight to any card in this deck.
                  </p>
                  <div className="mt-4 space-y-1.5 max-h-[310px] overflow-y-auto pr-1">
                    {deck.map((item, idx) => {
                      const status = cardConfidence[item.id];
                      const active = idx === safeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setCardIndex(idx);
                            setIsRevealed(false);
                          }}
                          className={`w-full text-left py-2.5 px-3 rounded-xl transition-colors cursor-pointer ${
                            active
                              ? 'bg-indigo-600 text-white shadow-xs'
                              : 'hover:bg-white text-slate-800'
                          }`}
                        >
                          <p className="text-xs font-bold line-clamp-2">{item.prompt}</p>
                          <p
                            className={`text-[11px] mt-1 ${
                              active ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            {item.subject} · {status ? `Rated ${status}` : 'Unreviewed'}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Command Terms Decoder */
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                {(
                  [
                    { id: 'ALL', label: 'All Objectives' },
                    { id: 'AO1', label: 'AO1 Knowledge' },
                    { id: 'AO2', label: 'AO2 Application' },
                    { id: 'AO3', label: 'AO3 Synthesis & Eval' },
                    { id: 'AO4', label: 'AO4 Skills' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAoFilter(item.id)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      aoFilter === item.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={termQuery}
                  onChange={(e) => setTermQuery(e.target.value)}
                  placeholder="Filter command terms..."
                  aria-label="Filter IB command terms"
                  className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-indigo-50/70 text-xs font-bold uppercase tracking-wider text-indigo-900">
                      <th className="py-3.5 px-5">Command Term</th>
                      <th className="py-3.5 px-5">Objective</th>
                      <th className="py-3.5 px-5">Official IB Meaning</th>
                      <th className="py-3.5 px-5">How to Earn Full Marks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredTerms.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-8 px-5 text-center text-slate-500">
                          No command terms match &ldquo;{termQuery}&rdquo;.
                        </td>
                      </tr>
                    ) : (
                      filteredTerms.map((item) => (
                        <tr key={item.term} className="hover:bg-indigo-50/35 transition-colors">
                          <td className="py-4 px-5 font-bold text-slate-900 whitespace-nowrap align-top">
                            {item.term}
                          </td>
                          <td className="py-4 px-5 align-top whitespace-nowrap">
                            <span className="text-xs font-bold text-indigo-600 tabular-nums">
                              {item.ao}
                            </span>
                            <span className="block text-xs text-slate-500 mt-0.5">
                              {item.aoLabel}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-slate-700 align-top leading-relaxed">
                            {item.definition}
                          </td>
                          <td className="py-4 px-5 text-slate-700 align-top leading-relaxed">
                            {item.strategy}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

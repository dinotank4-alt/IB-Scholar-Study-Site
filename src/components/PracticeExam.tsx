import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { PRACTICE_QUESTIONS } from '../data/studyTools';

interface PracticeExamProps {
  answers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetAnswers: () => void;
}

export function PracticeExam({ answers, onSelectAnswer, onResetAnswers }: PracticeExamProps) {
  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  const subjects = useMemo(() => {
    return ['All', ...Array.from(new Set(PRACTICE_QUESTIONS.map((q) => q.subject)))];
  }, []);

  const questions = useMemo(() => {
    if (subjectFilter === 'All') return PRACTICE_QUESTIONS;
    return PRACTICE_QUESTIONS.filter((q) => q.subject === subjectFilter);
  }, [subjectFilter]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [subjectFilter]);

  useEffect(() => {
    if (!timerActive) return;
    const id = window.setInterval(() => {
      setSecondsElapsed((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive]);

  const safeIndex = Math.min(currentIndex, Math.max(questions.length - 1, 0));
  const currentQ = questions[safeIndex];
  const chosenOption = currentQ ? answers[currentQ.id] : undefined;
  const isAnswered = chosenOption !== undefined;
  const isCorrect = isAnswered && chosenOption === currentQ.correctIndex;

  const totalAnswered = PRACTICE_QUESTIONS.filter((q) => answers[q.id] !== undefined).length;
  const totalCorrect = PRACTICE_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const formatClock = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <section id="exam-prep" className="space-y-6">
      {/* Cheerful Studio Masthead */}
      <div className="dojo-card overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500 w-full" />
        <div className="p-6 md:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 tabular-nums">
                Exam Practice · {totalCorrect}/{totalAnswered} Correct ({PRACTICE_QUESTIONS.length}{' '}
                Items)
              </p>
              <h2 className="mt-1.5 text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                Paper 1 &amp; Core Concept Practice
              </h2>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                Practice authentic IB-style questions one at a time. Every choice reveals clear
                step-by-step markscheme reasoning.
              </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setTimerActive((prev) => !prev)}
              className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap shrink-0"
            >
              <Clock className="w-3.5 h-3.5 text-white" />
              <span className="tabular-nums">{formatClock(secondsElapsed)}</span>
              <span>· {timerActive ? 'Pause Timer' : 'Start Timer'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onResetAnswers();
                setSecondsElapsed(0);
                setTimerActive(false);
                setCurrentIndex(0);
              }}
              className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Quiz
            </button>
          </div>
        </div>
      </div>

      <div className="dojo-card p-6 md:p-8">
        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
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
          <p className="text-xs font-bold text-emerald-700 tabular-nums shrink-0">
            Score: {totalCorrect} / {totalAnswered} answered ({PRACTICE_QUESTIONS.length} total)
          </p>
        </div>

        {currentQ && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
            {/* Active Question Card */}
            <div className="lg:col-span-8 bg-slate-50/75 border-2 border-slate-200 rounded-2xl p-6 md:p-8">
              <div className="flex items-center justify-between text-xs text-slate-500 pb-4 border-b border-slate-200">
                <span className="font-semibold text-slate-600">
                  {currentQ.subject} · {currentQ.paper} · {currentQ.level}
                </span>
                <span className="tabular-nums font-bold text-indigo-600">
                  Question {safeIndex + 1} of {questions.length}
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-bold text-slate-900 mt-5 leading-snug">
                {currentQ.question}
              </h3>

              <div className="mt-6 space-y-3">
                {currentQ.options.map((option, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = chosenOption === idx;
                  const isRightAnswer = idx === currentQ.correctIndex;

                  let stateClasses =
                    'bg-white border-slate-200 text-slate-800 shadow-[0_3px_0_0_rgba(148,163,184,0.28)] hover:border-indigo-400 hover:bg-indigo-50/30 hover:shadow-[0_4px_0_0_rgba(79,70,229,0.2)]';
                  let keycapClasses = 'bg-slate-100 border-slate-300 text-slate-700';

                  if (isAnswered) {
                    if (isRightAnswer) {
                      stateClasses =
                        'bg-emerald-50 border-emerald-500 text-slate-900 shadow-[0_3px_0_0_#10b981]';
                      keycapClasses = 'bg-emerald-600 border-emerald-600 text-white';
                    } else if (isSelected && !isRightAnswer) {
                      stateClasses =
                        'bg-rose-50 border-rose-500 text-slate-900 shadow-[0_3px_0_0_#f43f5e]';
                      keycapClasses = 'bg-rose-600 border-rose-600 text-white';
                    } else {
                      stateClasses = 'bg-white border-slate-200 text-slate-400 shadow-none';
                      keycapClasses = 'bg-slate-50 border-slate-200 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onSelectAnswer(currentQ.id, idx)}
                      className={`dojo-option-btn ${stateClasses}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg border-2 text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5 ${keycapClasses}`}
                      >
                        {letter}
                      </span>
                      <span className="text-sm leading-relaxed flex-1">{option}</span>
                      {isAnswered && isRightAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {isAnswered && isSelected && !isRightAnswer && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-6 border-2 rounded-2xl p-5 animate-bite-reveal ${
                    isCorrect
                      ? 'bg-emerald-50/85 border-emerald-300'
                      : 'bg-rose-50/85 border-rose-300'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span className="text-emerald-800">Correct — Mark Awarded!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600" />
                        <span className="text-rose-800">
                          Not quite — Correct Option is{' '}
                          {String.fromCharCode(65 + currentQ.correctIndex)}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-slate-700 mt-2.5 leading-relaxed">
                    {currentQ.markschemeExplanation}
                  </p>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="dojo-btn-secondary px-4 py-2 text-xs"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={safeIndex >= questions.length - 1}
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="dojo-btn-primary px-5 py-2 text-xs"
                >
                  Next Question
                </button>
              </div>
            </div>

            {/* Question Navigator */}
            <div className="lg:col-span-4 bg-slate-50/90 border border-slate-200 rounded-2xl p-6">
              <h4 className="text-sm font-bold text-slate-900">Question Map</h4>
              <p className="text-xs text-slate-500 mt-1">
                Track answered items and jump back to review any markscheme.
              </p>

              <div className="grid grid-cols-4 gap-2 mt-5">
                {questions.map((q, idx) => {
                  const ans = answers[q.id];
                  const answered = ans !== undefined;
                  const right = answered && ans === q.correctIndex;
                  const active = idx === safeIndex;

                  let btnStyle =
                    'bg-white border-slate-200 text-slate-700 hover:border-indigo-400 hover:text-indigo-700';
                  if (right) {
                    btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-800';
                  } else if (answered) {
                    btnStyle = 'bg-rose-100 border-rose-400 text-rose-800';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-11 rounded-xl border-2 text-xs font-bold tabular-nums transition-all cursor-pointer ${btnStyle} ${
                        active ? 'ring-2 ring-indigo-500 ring-offset-2' : ''
                      }`}
                    >
                      Q{idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed">
                <span className="font-bold text-amber-900">Pacing tip: </span>
                Aim for about 90 seconds per Paper 1 question, and flag calculation-heavy items for
                a calm second pass.
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

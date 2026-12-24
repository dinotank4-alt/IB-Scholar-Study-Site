import { useState } from 'react';
import { AlertTriangle, Check } from 'lucide-react';
import {
  CAS_OUTCOMES,
  CORE_GRADES,
  EE_CRITERIA,
  EE_MILESTONES,
  TOK_AOKS,
  TOK_COMPONENTS,
  TOK_KEY_CONCEPTS,
  TOK_OPTIONAL_THEMES,
  getCoreBonusPoints,
  getEeGradeFromMarks,
  type CoreGrade,
} from '../data/core';
import { EditorialImage } from './EditorialImage';

interface DpCoreWorkbenchProps {
  eeMilestones: Record<string, boolean>;
  onToggleEeMilestone: (id: string) => void;
  casOutcomes: Record<string, boolean>;
  onToggleCasOutcome: (id: string) => void;
  tokGrade: CoreGrade;
  eeGrade: CoreGrade;
  onSelectCoreGrades: (tok: CoreGrade, ee: CoreGrade) => void;
}

type CoreTab = 'tok' | 'ee' | 'cas';

export function DpCoreWorkbench({
  eeMilestones,
  onToggleEeMilestone,
  casOutcomes,
  onToggleCasOutcome,
  tokGrade,
  eeGrade,
  onSelectCoreGrades,
}: DpCoreWorkbenchProps) {
  const [activeCoreTab, setActiveCoreTab] = useState<CoreTab>('tok');
  const [eeScores, setEeScores] = useState<Record<string, number>>({
    'ee-a': 5,
    'ee-b': 5,
    'ee-c': 9,
    'ee-d': 3,
    'ee-e': 5,
  });

  const eeTotalMarks = Object.values(eeScores).reduce((sum, val) => sum + val, 0);
  const estimatedEeGrade = getEeGradeFromMarks(eeTotalMarks);
  const currentBonus = getCoreBonusPoints(tokGrade, eeGrade);

  const casCompletedCount = CAS_OUTCOMES.filter((o) => casOutcomes[o.id]).length;
  const eeMilestonesDone = EE_MILESTONES.filter((m) => eeMilestones[m.id]).length;

  return (
    <section id="core" className="space-y-6">
      {/* Cheerful Studio Masthead */}
      <div className="dojo-card overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-violet-500 via-indigo-500 to-emerald-500 w-full" />
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  The Diploma Core · Up to +3 Bonus Points
                </p>
                <h2 className="mt-1.5 text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                  Theory of Knowledge, Extended Essay &amp; CAS
                </h2>
                <p className="mt-2 text-base text-slate-600 leading-relaxed max-w-2xl">
                  Plan your TOK exhibition and essay, estimate your 34-mark Extended Essay rubric,
                  and check off all 7 CAS learning outcomes in one simple place.
                </p>
            </div>

            <div className="dojo-segmented mt-5 w-fit">
              {(
                [
                  { id: 'tok', label: 'Theory of Knowledge' },
                  { id: 'ee', label: 'Extended Essay' },
                  { id: 'cas', label: 'CAS Outcomes' },
                ] as { id: CoreTab; label: string }[]
              ).map((tab) => {
                const activeClasses =
                  tab.id === 'tok'
                    ? 'bg-violet-600 text-white shadow-[0_2px_0_0_#5b21b6]'
                    : tab.id === 'ee'
                    ? 'bg-indigo-600 text-white shadow-[0_2px_0_0_#3730a3]'
                    : 'bg-emerald-600 text-white shadow-[0_2px_0_0_#047857]';

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCoreTab(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      activeCoreTab === tab.id
                        ? activeClasses
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <EditorialImage
              src="/src/assets/images/editorial_dp_core_library_1797821689104.jpg"
              alt="Modern university library reading room with pale oak study tables"
              className="rounded-2xl border border-slate-200 h-32 sm:h-36 w-full max-w-xs"
            />
          </div>
        </div>
      </div>

      <div className="dojo-card p-6 md:p-8">
        {/* Main Core Split: Active Core Pillar (Left 7 cols) + Live Bonus Matrix (Right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-slate-50/75 border border-slate-200 rounded-2xl p-6 md:p-8">
            {activeCoreTab === 'tok' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">TOK Assessment Guide</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                    {TOK_COMPONENTS.map((comp) => (
                      <div
                        key={comp.title}
                        className="bg-white border border-violet-200/80 rounded-2xl p-5 shadow-xs"
                      >
                        <p className="text-xs font-bold text-violet-600">
                          {comp.weight} · {comp.length}
                        </p>
                        <h4 className="text-base font-bold text-slate-900 mt-1">{comp.title}</h4>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {comp.structure.map((line) => (
                            <li key={line} className="leading-relaxed">
                              — {line}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-700 leading-relaxed">
                          <span className="font-bold text-violet-700">Examiner tip: </span>
                          {comp.scoringTip}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-violet-700 mb-3">
                    The 5 Areas of Knowledge (AOKs)
                  </h4>
                  <div className="divide-y divide-slate-200 border-y border-slate-200">
                    {TOK_AOKS.map((aok) => (
                      <div key={aok.name} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-4 text-sm font-bold text-slate-900">
                          {aok.name}
                        </span>
                        <span className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                          {aok.centralTension}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white border border-slate-200 rounded-xl p-4">
                    <h4 className="text-sm font-bold text-violet-700 mb-2">12 TOK Key Concepts</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {TOK_KEY_CONCEPTS.join(' · ')}
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-4">
                    <h4 className="text-sm font-bold text-violet-700 mb-2">5 Optional Themes</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {TOK_OPTIONAL_THEMES.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeCoreTab === 'ee' && (
              <div className="space-y-8">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-bold text-slate-900">
                      Extended Essay Rubric Estimator
                    </h3>
                    <p className="text-sm font-bold text-indigo-600 tabular-nums">
                      {eeTotalMarks} / 34 marks · Estimated Grade {estimatedEeGrade}
                    </p>
                  </div>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Adjust each criterion slider to see how your 4,000-word essay and RPPF
                    reflections map to final grade bands (A: 27–34, B: 21–26, C: 14–20, D: 7–13, E:
                    0–6).
                  </p>

                  <div className="mt-5 space-y-4">
                    {EE_CRITERIA.map((crit) => {
                      const val = eeScores[crit.id] ?? 0;
                      return (
                        <div
                          key={crit.id}
                          className="bg-white border border-slate-200 rounded-xl p-4"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <label htmlFor={crit.id} className="text-sm font-bold text-slate-900">
                              {crit.code}: {crit.title}
                            </label>
                            <span className="text-sm font-bold text-indigo-600 tabular-nums whitespace-nowrap">
                              {val} / {crit.maxMarks}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">{crit.guidance}</p>
                          <input
                            id={crit.id}
                            type="range"
                            min={0}
                            max={crit.maxMarks}
                            value={val}
                            onChange={(e) => {
                              const next = Number(e.target.value);
                              const updated = { ...eeScores, [crit.id]: next };
                              setEeScores(updated);
                              const nextTotal = Object.values(updated).reduce((a, b) => a + b, 0);
                              onSelectCoreGrades(tokGrade, getEeGradeFromMarks(nextTotal));
                            }}
                            className="w-full mt-3 accent-indigo-600 cursor-pointer"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                  <div className="flex items-baseline justify-between mb-3">
                    <h4 className="text-sm font-bold text-slate-900">
                      EE &amp; RPPF Submission Milestones
                    </h4>
                    <span className="text-xs font-bold text-emerald-700 tabular-nums">
                      {eeMilestonesDone}/{EE_MILESTONES.length} completed
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {EE_MILESTONES.map((milestone) => {
                      const checked = Boolean(eeMilestones[milestone.id]);
                      return (
                        <button
                          key={milestone.id}
                          type="button"
                          onClick={() => onToggleEeMilestone(milestone.id)}
                          className={`w-full text-left flex items-start gap-3 p-3.5 border rounded-xl transition-colors cursor-pointer ${
                            checked
                              ? 'bg-emerald-50/70 border-emerald-200'
                              : 'bg-white border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-white border-slate-300 text-transparent'
                            }`}
                          >
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                          <span
                            className={`text-sm ${
                              checked ? 'text-slate-500 line-through' : 'text-slate-800 font-medium'
                            }`}
                          >
                            {milestone.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeCoreTab === 'cas' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      The 7 Mandatory CAS Learning Outcomes
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      Every Diploma candidate documents reflections across all 7 outcomes over 18
                      continuous months, including a collaborative CAS Project.
                    </p>
                  </div>
                  <span className="text-sm font-bold text-emerald-700 tabular-nums">
                    {casCompletedCount} / 7 verified
                  </span>
                </div>

                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl bg-white overflow-hidden">
                  {CAS_OUTCOMES.map((outcome) => {
                    const checked = Boolean(casOutcomes[outcome.id]);
                    return (
                      <button
                        key={outcome.id}
                        type="button"
                        onClick={() => onToggleCasOutcome(outcome.id)}
                        className={`w-full text-left p-4 flex items-start gap-3.5 transition-colors cursor-pointer ${
                          checked ? 'bg-emerald-50/50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white border-slate-300 text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            <span className="text-xs font-bold text-emerald-700 mr-2 tabular-nums">
                              {outcome.code}
                            </span>
                            {outcome.title}
                          </p>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {outcome.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Interactive TOK x EE Official Bonus Matrix */}
          <div className="lg:col-span-5 bg-indigo-50/45 border border-indigo-200/80 rounded-2xl p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Official IB Core Points Matrix
            </p>
            <h3 className="text-xl font-bold text-slate-900 mt-1">
              TOK × Extended Essay Bonus Points
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Click any cell below to set your projected TOK (rows) and EE (columns) grades. Your
              choice syncs automatically with the Score Planner.
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-center">
                <thead>
                  <tr>
                    <th className="p-2 text-xs font-bold text-slate-500 text-left">TOK \ EE</th>
                    {CORE_GRADES.map((ee) => (
                      <th key={ee} className="p-2 text-xs font-bold text-slate-800">
                        {ee}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CORE_GRADES.map((tok) => (
                    <tr key={tok}>
                      <th className="p-2 text-xs font-bold text-slate-800 text-left">{tok}</th>
                      {CORE_GRADES.map((ee) => {
                        const pts = getCoreBonusPoints(tok, ee);
                        const isSelected = tok === tokGrade && ee === eeGrade;
                        const isFail = pts === null;

                        return (
                          <td key={`${tok}-${ee}`} className="p-1">
                            <button
                              type="button"
                              onClick={() => onSelectCoreGrades(tok, ee)}
                              aria-label={`TOK ${tok}, Extended Essay ${ee}: ${
                                isFail ? 'Failing condition' : `${pts} bonus points`
                              }`}
                              className={`w-full h-11 rounded-xl text-xs font-bold transition-all cursor-pointer tabular-nums ${
                                isSelected
                                  ? isFail
                                    ? 'bg-rose-600 text-white ring-2 ring-rose-400 ring-offset-2'
                                    : 'bg-indigo-600 text-white ring-2 ring-indigo-400 ring-offset-2'
                                  : isFail
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                                  : pts === 3
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:border-emerald-400'
                                  : 'bg-white text-slate-800 border border-slate-200 hover:border-indigo-400'
                              }`}
                            >
                              {isFail ? 'FAIL' : `+${pts}`}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 pt-5 border-t border-indigo-200/80 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">Selected Core Combination</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  TOK Grade {tokGrade} · Extended Essay Grade {eeGrade}
                </p>
              </div>
              <div className="text-right">
                {currentBonus === null ? (
                  <p className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-700">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    Failing Condition
                  </p>
                ) : (
                  <p className="text-lg font-bold text-emerald-700 tabular-nums">
                    +{currentBonus} {currentBonus === 1 ? 'Point' : 'Points'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

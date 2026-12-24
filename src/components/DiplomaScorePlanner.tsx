import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CORE_GRADES, getCoreBonusPoints, type CoreGrade } from '../data/core';

export interface PlannedSubject {
  id: string;
  group: number;
  name: string;
  level: 'HL' | 'SL';
  grade: number;
}

interface DiplomaScorePlannerProps {
  subjects: PlannedSubject[];
  onUpdateSubject: (id: string, patch: Partial<PlannedSubject>) => void;
  tokGrade: CoreGrade;
  eeGrade: CoreGrade;
  onSelectCoreGrades: (tok: CoreGrade, ee: CoreGrade) => void;
  casComplete: boolean;
  onToggleCasComplete: () => void;
}

const TYPICAL_PERCENTAGE_BAND: Record<number, string> = {
  7: '~78% – 100%',
  6: '~65% – 77%',
  5: '~53% – 64%',
  4: '~41% – 52%',
  3: '~29% – 40%',
  2: '~17% – 28%',
  1: '0% – 16%',
};

export function evaluateDiplomaEligibility(
  subjects: PlannedSubject[],
  tokGrade: CoreGrade,
  eeGrade: CoreGrade,
  casComplete: boolean
) {
  const hlSubjects = subjects.filter((s) => s.level === 'HL');
  const slSubjects = subjects.filter((s) => s.level === 'SL');
  const hlTotal = hlSubjects.reduce((sum, s) => sum + s.grade, 0);
  const slTotal = slSubjects.reduce((sum, s) => sum + s.grade, 0);
  const subjectTotal = hlTotal + slTotal;
  const bonus = getCoreBonusPoints(tokGrade, eeGrade);
  const totalScore = subjectTotal + (bonus ?? 0);

  const countGrade1 = subjects.filter((s) => s.grade === 1).length;
  const countGrade2 = subjects.filter((s) => s.grade === 2).length;
  const countGrade3OrBelow = subjects.filter((s) => s.grade <= 3).length;

  const issues: string[] = [];

  if (!casComplete) {
    issues.push('CAS requirements are not marked complete.');
  }
  if (totalScore < 24) {
    issues.push(`Total score is ${totalScore} (minimum 24 points required).`);
  }
  if (bonus === null) {
    issues.push('Grade E in TOK or Extended Essay is an automatic failing condition.');
  }
  if (countGrade1 > 0) {
    issues.push('No Grade 1 is permitted in any subject.');
  }
  if (countGrade2 > 2) {
    issues.push(`You have ${countGrade2} Grade 2s (maximum two Grade 2s allowed).`);
  }
  if (countGrade3OrBelow > 3) {
    issues.push(
      `You have ${countGrade3OrBelow} grades of 3 or below (maximum three allowed).`
    );
  }
  if (hlSubjects.length < 3 || hlSubjects.length > 4) {
    issues.push('Diploma requires 3 (or 4) Higher Level subjects.');
  }
  if (hlTotal < 12) {
    issues.push(
      `Higher Level sum is ${hlTotal} (at least 12 points required across HL subjects).`
    );
  }
  const minSl = slSubjects.length === 2 ? 5 : 9;
  if (slTotal < minSl) {
    issues.push(
      `Standard Level sum is ${slTotal} (at least ${minSl} points required across ${slSubjects.length} SL subjects).`
    );
  }

  return {
    hlTotal,
    slTotal,
    subjectTotal,
    bonus,
    totalScore,
    eligible: issues.length === 0,
    issues,
  };
}

export function DiplomaScorePlanner({
  subjects,
  onUpdateSubject,
  tokGrade,
  eeGrade,
  onSelectCoreGrades,
  casComplete,
  onToggleCasComplete,
}: DiplomaScorePlannerProps) {
  const result = evaluateDiplomaEligibility(subjects, tokGrade, eeGrade, casComplete);

  return (
    <section id="score-planner" className="space-y-6">
      {/* Cheerful Studio Masthead */}
      <div className="dojo-card overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-amber-400 via-orange-400 to-indigo-500 w-full" />
        <div className="p-6 md:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Diploma Strategy · Live Eligibility Checker
              </p>
              <h2 className="mt-1.5 text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                45-Point IB Diploma Score Planner
              </h2>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                Slide your target grades across all six subjects plus TOK, Extended Essay, and CAS.
                Every official IB rule is checked live as you adjust.
              </p>
            </div>
          </div>

          <div
            className={`rounded-2xl border-2 px-5 py-3.5 shrink-0 text-left lg:text-right ${
              result.eligible
                ? 'bg-emerald-50/85 border-emerald-300'
                : 'bg-rose-50/85 border-rose-300'
            }`}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Projected Total
            </p>
            <p
              className={`text-2xl font-bold tabular-nums mt-0.5 ${
                result.eligible ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {result.totalScore} / 45
            </p>
            <p
              className={`text-xs font-semibold ${
                result.eligible ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {result.eligible ? 'All IB conditions met' : `${result.issues.length} issue(s) to fix`}
            </p>
          </div>
        </div>
      </div>

      <div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 6 Subject Sliders & Core Controls */}
          <div className="lg:col-span-7 dojo-card p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-700">
                Your Six Diploma Subjects
              </h3>
              <span className="text-xs font-medium text-slate-500">Toggle HL/SL · Slide 1–7</span>
            </div>

            <div className="divide-y divide-slate-100">
              {subjects.map((sub) => {
                const gradeColor =
                  sub.grade >= 6
                    ? 'text-emerald-600'
                    : sub.grade >= 4
                    ? 'text-indigo-600'
                    : 'text-rose-600';

                return (
                  <div key={sub.id} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-bold text-indigo-600 tabular-nums shrink-0">
                          G{sub.group}
                        </span>
                        <input
                          type="text"
                          value={sub.name}
                          onChange={(e) => onUpdateSubject(sub.id, { name: e.target.value })}
                          aria-label={`Group ${sub.group} subject name`}
                          className="text-sm font-bold text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none py-0.5 w-44 sm:w-56"
                        />
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                          {(['HL', 'SL'] as const).map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => onUpdateSubject(sub.id, { level: lvl })}
                              className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                                sub.level === lvl
                                  ? 'bg-indigo-600 text-white shadow-xs'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>

                        <div className="text-right w-28">
                          <span className={`text-base font-bold tabular-nums ${gradeColor}`}>
                            Grade {sub.grade}
                          </span>
                          <span className="block text-[11px] text-slate-500 tabular-nums">
                            {TYPICAL_PERCENTAGE_BAND[sub.grade]}
                          </span>
                        </div>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={1}
                      max={7}
                      step={1}
                      value={sub.grade}
                      aria-label={`${sub.name} target grade`}
                      onChange={(e) =>
                        onUpdateSubject(sub.id, { grade: Number(e.target.value) })
                      }
                      className="w-full mt-3 accent-indigo-600 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>

            {/* TOK / EE / CAS Row */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="tok-grade-select"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  TOK Grade
                </label>
                <select
                  id="tok-grade-select"
                  value={tokGrade}
                  onChange={(e) => onSelectCoreGrades(e.target.value as CoreGrade, eeGrade)}
                  className="w-full px-3 py-2 text-sm font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none cursor-pointer"
                >
                  {CORE_GRADES.map((g) => (
                    <option key={g} value={g}>
                      Grade {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="ee-grade-select"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Extended Essay Grade
                </label>
                <select
                  id="ee-grade-select"
                  value={eeGrade}
                  onChange={(e) => onSelectCoreGrades(tokGrade, e.target.value as CoreGrade)}
                  className="w-full px-3 py-2 text-sm font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none cursor-pointer"
                >
                  {CORE_GRADES.map((g) => (
                    <option key={g} value={g}>
                      Grade {g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col justify-end">
                <label
                  className={`flex items-center gap-2.5 px-3.5 py-2 border-2 rounded-xl cursor-pointer select-none h-[40px] transition-colors ${
                    casComplete
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={casComplete}
                    onChange={onToggleCasComplete}
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                  <span className="text-xs font-bold">CAS Completed</span>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Live Diploma Summary & Eligibility Audit */}
          <div className="lg:col-span-5 dojo-card p-6 md:p-8 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Projected Diploma Total
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl font-bold text-slate-900 tabular-nums">
                  {result.totalScore}
                </span>
                <span className="text-lg font-semibold text-slate-400 tabular-nums">/ 45</span>
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Global IB Diploma average is typically ~30.3 points; 38+ places candidates in the
                top competitive tier for selective universities.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 py-5 border-y border-slate-200">
              <div className="rounded-xl bg-indigo-50/75 border border-indigo-100 p-3">
                <p className="text-xs font-semibold text-indigo-700">HL Sum</p>
                <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                  {result.hlTotal}
                </p>
                <p className="text-[11px] text-slate-500">Min 12</p>
              </div>
              <div className="rounded-xl bg-sky-50/75 border border-sky-100 p-3">
                <p className="text-xs font-semibold text-sky-700">SL Sum</p>
                <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                  {result.slTotal}
                </p>
                <p className="text-[11px] text-slate-500">Min 9 (3 SL)</p>
              </div>
              <div className="rounded-xl bg-amber-50/85 border border-amber-200/80 p-3">
                <p className="text-xs font-semibold text-amber-800">Core Bonus</p>
                <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                  {result.bonus === null ? 'FAIL' : `+${result.bonus}`}
                </p>
                <p className="text-[11px] text-slate-500">
                  TOK {tokGrade} · EE {eeGrade}
                </p>
              </div>
            </div>

            {/* Official IB Award Eligibility Audit */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                IB Diploma Award Eligibility Check
              </h4>
              {result.eligible ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>Diploma Awarded — All Conditions Met</span>
                  </div>
                  <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
                    Your projected grades meet every IB minimum threshold (24+ points, HL ≥ 12, SL ≥
                    9, no failing grades in Core or subjects, and CAS complete).
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300">
                  <div className="flex items-center gap-2 text-sm font-bold text-rose-800">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>Failing Condition Detected</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    {result.issues.map((issue) => (
                      <li key={issue}>— {issue}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

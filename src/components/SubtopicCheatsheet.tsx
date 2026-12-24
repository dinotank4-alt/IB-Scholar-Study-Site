import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Printer,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import {
  getLanguageCoachPack,
  getSpeechLangForTopic,
  speakTargetLanguage,
} from '../data/languageLessonTools';

interface SubtopicCheatsheetProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  unitTitle: string;
  parentSubtopicTitle: string;
  lesson: NestedMicroLesson;
  /** Optional sibling micro-lessons inside the same parent subtopic to enable switching or combined review */
  siblingLessons?: NestedMicroLesson[];
  onSwitchMicroLesson?: (microIndex: number) => void;
  onStartLesson?: () => void;
  onStartFlashcards?: () => void;
  onStartQuiz?: () => void;
  onAskTutor?: (prompt: string, stageTitle?: string) => void;
}

function buildCheatsheetMarkdown(
  subjectName: string,
  level: 'HL' | 'SL',
  unitCode: string,
  unitTitle: string,
  parentSubtopicTitle: string,
  lessonsToExport: NestedMicroLesson[]
): string {
  const lines: string[] = [];
  const isMulti = lessonsToExport.length > 1;
  const headerTitle = isMulti ? parentSubtopicTitle : lessonsToExport[0]?.title ?? parentSubtopicTitle;

  lines.push(`# ${headerTitle} — IB ${subjectName} (${level}) Cheatsheet`);
  lines.push(`> ${unitCode}: ${unitTitle} · ${parentSubtopicTitle}`);
  lines.push('');

  for (const item of lessonsToExport) {
    if (isMulti) {
      lines.push(`## ${item.title}${item.hlOnly ? ' (HL)' : ''}`);
      lines.push('');
    }

    lines.push(`### 10-Second Core Idea`);
    lines.push(`- **Summary:** ${item.plainRecap.inOneSentence}`);
    lines.push(`- **Anchor Term:** ${item.plainRecap.keyTermToRemember}`);
    lines.push(`- **Golden Rule:** ${item.plainRecap.mainRuleOrIdea}`);
    lines.push(`- **IB Exam Papers:** ${item.examBlueprint.papers} (${item.examBlueprint.commonCommandTerms.join(', ')})`);
    lines.push('');

    if (item.formulasOrFrameworks.length > 0) {
      lines.push(`### Formulas, Rules & Frameworks`);
      for (const fw of item.formulasOrFrameworks) {
        lines.push(`- **${fw.label}:** \`${fw.expression}\` — ${fw.note}`);
      }
      lines.push('');
    }

    if (item.keyDefinitions.length > 0) {
      lines.push(`### Key Terms & Definitions`);
      for (const def of item.keyDefinitions) {
        lines.push(`- **${def.term}:** ${def.definition}`);
      }
      lines.push('');
    }

    if (item.mechanismChain.length > 0) {
      lines.push(`### Cause → Mechanism → Outcome`);
      for (const stage of item.mechanismChain) {
        lines.push(`- **${stage.phase} (${stage.title}):** ${stage.detail}`);
      }
      lines.push('');
    }

    if (item.comparisonTable && item.comparisonTable.rows.length > 0) {
      lines.push(`### ${item.comparisonTable.title}`);
      lines.push(`| ${item.comparisonTable.headers.join(' | ')} |`);
      lines.push(`| ${item.comparisonTable.headers.map(() => '---').join(' | ')} |`);
      for (const row of item.comparisonTable.rows) {
        lines.push(`| ${row.join(' | ')} |`);
      }
      lines.push('');
    }

    if (item.miniWorkedApplication) {
      lines.push(`### Rapid Worked Template`);
      lines.push(`**Prompt:** ${item.miniWorkedApplication.prompt}`);
      item.miniWorkedApplication.steps.forEach((step, idx) => {
        lines.push(`${idx + 1}. ${step}`);
      });
      lines.push(`**Conclusion:** ${item.miniWorkedApplication.conclusion}`);
      lines.push('');
    }

    if (item.commonMistakes.length > 0) {
      lines.push(`### Examiner Traps & Band 7 Fixes`);
      for (const trap of item.commonMistakes) {
        lines.push(`- **Avoid:** ${trap.mistake}`);
        lines.push(`  - **Write instead:** ${trap.correction}`);
      }
      lines.push('');
    }

    lines.push(`### Band 7 Markscheme Checklist`);
    for (const point of item.markschemeChecklist) {
      lines.push(`- [ ] ${point}`);
    }
    lines.push('');
    lines.push(`- **Weak (Band 4–5):** "${item.band7Contrast.weak}"`);
    lines.push(`- **Strong (Band 7):** "${item.band7Contrast.band7}"`);
    lines.push('');
  }

  return lines.join('\n');
}

export function SubtopicCheatsheet({
  subjectId,
  subjectName,
  level,
  unitCode,
  unitTitle,
  parentSubtopicTitle,
  lesson,
  siblingLessons,
  onSwitchMicroLesson,
  onStartLesson,
  onStartFlashcards,
  onStartQuiz,
  onAskTutor,
}: SubtopicCheatsheetProps) {
  const [recallMode, setRecallMode] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [compactMode, setCompactMode] = useState(false);
  const [scope, setScope] = useState<'single' | 'all-subtopic'>('single');
  const [checkedMarks, setCheckedMarks] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setScope('single');
    setRevealedKeys({});
    setCopied(false);
  }, [lesson.topicId, lesson.subIndex]);

  useEffect(() => {
    setRevealedKeys({});
    setCopied(false);
  }, [lesson.id]);

  const theme = getSubjectTheme(subjectId);
  const speechLang = getSpeechLangForTopic(lesson.topicId);
  const languageCoachPack = useMemo(
    () => (speechLang ? getLanguageCoachPack(lesson.topicId) : null),
    [lesson.topicId, speechLang]
  );

  const hasMultipleSiblings = Boolean(siblingLessons && siblingLessons.length > 1);
  const activeLessons = useMemo(() => {
    if (scope === 'all-subtopic' && siblingLessons && siblingLessons.length > 1) {
      return siblingLessons;
    }
    return [lesson];
  }, [scope, siblingLessons, lesson]);

  const toggleReveal = (key: string) => {
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCheck = (key: string) => {
    setCheckedMarks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyMarkdown = async () => {
    const md = buildCheatsheetMarkdown(
      subjectName,
      level,
      unitCode,
      unitTitle,
      parentSubtopicTitle,
      activeLessons
    );
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = md;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const totalChecklistCount = activeLessons.reduce(
    (sum, item) => sum + item.markschemeChecklist.length,
    0
  );
  const checkedCount = activeLessons.reduce(
    (sum, item) =>
      sum +
      item.markschemeChecklist.filter((_, idx) => Boolean(checkedMarks[`${item.id}-ms-${idx}`]))
        .length,
    0
  );

  return (
    <div className="cheatsheet-print-root space-y-6">
      {/* Masthead & Utility Toolbar */}
      <div className="pb-5 border-b border-slate-200 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
              <span className={`font-bold ${theme.textAccent}`}>{subjectName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-700">{level}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-600">{unitCode}</span>
              <span aria-hidden="true">·</span>
              <span>{unitTitle}</span>
              {lesson.hlOnly && scope === 'single' ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-indigo-700">HL Extension</span>
                </>
              ) : null}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {scope === 'all-subtopic' ? `${parentSubtopicTitle} — Complete Cheatsheet` : lesson.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {scope === 'all-subtopic'
                ? `Consolidated 1-page reference sheet covering all ${activeLessons.length} subtopic modules under ${parentSubtopicTitle}.`
                : `1-page exam reference sheet for ${parentSubtopicTitle} · ${lesson.examBlueprint.papers}`}
            </p>
          </div>

          {/* Functional Cheatsheet Controls (hidden on print) */}
          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setRecallMode((prev) => !prev);
                setRevealedKeys({});
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                recallMode
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:text-indigo-700'
              }`}
            >
              {recallMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {recallMode ? 'Show All Answers' : 'Self-Test Blur'}
            </button>

            <button
              type="button"
              onClick={() => setCompactMode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              {compactMode ? 'Detailed View' : 'Compact Density'}
            </button>

            <button
              type="button"
              onClick={() => void handleCopyMarkdown()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Notes
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="dojo-btn-primary px-3.5 py-2 text-xs whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / PDF
            </button>
          </div>
        </div>

        {/* Subtopic Scope Switcher (Single Module vs Full Subtopic Sheet) */}
        {hasMultipleSiblings && siblingLessons && (
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="dojo-segmented" role="group" aria-label="Cheatsheet scope">
              <button
                type="button"
                onClick={() => setScope('single')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  scope === 'single'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                This Subtopic Module
              </button>
              <button
                type="button"
                onClick={() => setScope('all-subtopic')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  scope === 'all-subtopic'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All {siblingLessons.length} Modules Combined
              </button>
            </div>

            {scope === 'single' && onSwitchMicroLesson && (
              <div className="flex flex-wrap items-center gap-1.5">
                {siblingLessons.map((sib) => {
                  const isCurrent = sib.microIndex === lesson.microIndex;
                  return (
                    <button
                      key={sib.id}
                      type="button"
                      onClick={() => onSwitchMicroLesson(sib.microIndex)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors max-w-[220px] truncate cursor-pointer ${
                        isCurrent
                          ? `${theme.sidebarActiveBg} text-white`
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                      }`}
                    >
                      {sib.microIndex + 1}. {sib.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Render One or All Modules in High-Density Reference Format */}
      <div className="space-y-10">
        {activeLessons.map((item, moduleIdx) => {
          const itemKeyPrefix = item.id;
          return (
            <section
              key={item.id}
              className={`space-y-5 ${
                moduleIdx > 0 ? 'pt-8 border-t-2 border-slate-200 break-before-page' : ''
              }`}
            >
              {activeLessons.length > 1 && (
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-slate-900">
                    <span className={`font-mono tabular-nums mr-2 ${theme.textAccent}`}>
                      0{moduleIdx + 1}.
                    </span>
                    {item.title}
                  </h2>
                  <span className="text-xs text-slate-500">
                    {item.examBlueprint.papers}
                    {item.hlOnly ? ' · HL Only' : ''}
                  </span>
                </div>
              )}

              {/* Row 1: 10-Second Summary Strip (Full Width) */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/85 p-4 sm:p-5 space-y-3.5 break-inside-avoid">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className={`font-bold ${theme.textAccent}`}>Core Summary at a Glance</span>
                  <span className="tabular-nums">
                    Command Terms: {item.examBlueprint.commonCommandTerms.join(' · ')}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                  <div>
                    <p className="text-xs font-bold text-slate-500">In One Sentence</p>
                    <p className="mt-1 text-sm text-slate-900 leading-relaxed font-medium">
                      {item.plainRecap.inOneSentence}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500">Anchor Concept</p>
                    <p className="mt-1 text-sm text-slate-900 leading-relaxed font-semibold">
                      {item.plainRecap.keyTermToRemember}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500">Golden Rule</p>
                    <p className="mt-1 text-sm text-slate-900 leading-relaxed">
                      {item.plainRecap.mainRuleOrIdea}
                    </p>
                  </div>
                </div>

                {/* Compact Cause -> Mechanism -> Outcome Flow */}
                {item.mechanismChain.length > 0 && (
                  <div className="pt-3 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-3">
                    {item.mechanismChain.map((stage) => (
                      <div key={stage.phase} className="text-xs leading-relaxed">
                        <span className="font-bold text-slate-900">{stage.phase}:</span>{' '}
                        <span className="text-slate-700">{stage.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Row 2: Two-Column High-Density Reference Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Column (7 cols): Formulas/Rules + Key Definitions + Comparison Table */}
                <div className="lg:col-span-7 space-y-5">
                  {/* Formulas, Equations & Analytical Rules */}
                  {item.formulasOrFrameworks.length > 0 && (
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden break-inside-avoid">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                        <h3 className="text-xs font-extrabold text-slate-900">
                          {speechLang
                            ? 'Must-Know Grammar Patterns & Sentence Frames'
                            : 'Essential Formulas, Laws & Frameworks'}
                        </h3>
                        <span className="text-xs text-slate-500 tabular-nums">
                          {item.formulasOrFrameworks.length}{' '}
                          {item.formulasOrFrameworks.length === 1 ? 'rule' : 'rules'}
                        </span>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {item.formulasOrFrameworks.map((fw, fIdx) => {
                          const revealId = `${itemKeyPrefix}-fw-${fIdx}`;
                          const isHidden = recallMode && !revealedKeys[revealId];
                          return (
                            <div
                              key={`${fw.label}-${fIdx}`}
                              className={compactMode ? 'px-4 py-2.5 space-y-1.5' : 'p-4 space-y-2'}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className={`text-xs font-bold ${theme.textAccent}`}>
                                  {fw.label}
                                </span>
                                {speechLang && (
                                  <button
                                    type="button"
                                    onClick={() => speakTargetLanguage(fw.expression, speechLang)}
                                    className="no-print inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                                    title="Listen to pronunciation"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                    Listen
                                  </button>
                                )}
                              </div>

                              {isHidden ? (
                                <button
                                  type="button"
                                  onClick={() => toggleReveal(revealId)}
                                  className="w-full text-left px-3 py-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-xs font-semibold text-slate-600 hover:border-indigo-400 hover:text-indigo-700 cursor-pointer"
                                >
                                  Recall formula / rule, then click to reveal
                                </button>
                              ) : (
                                <div className="px-3 py-2 rounded-lg bg-slate-900 text-slate-50 font-mono text-xs sm:text-sm font-semibold leading-relaxed overflow-x-auto">
                                  {fw.expression}
                                </div>
                              )}

                              {!compactMode && (
                                <p className="text-xs text-slate-600 leading-relaxed">{fw.note}</p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Rapid-Fire Key Terms & Definitions Table */}
                  {item.keyDefinitions.length > 0 && (
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden break-inside-avoid">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                        <h3 className="text-xs font-extrabold text-slate-900">
                          {speechLang
                            ? 'High-Yield Vocabulary & Pronunciation'
                            : 'Key Terms & Markscheme Definitions'}
                        </h3>
                        <span className="text-xs text-slate-500 tabular-nums">
                          {item.keyDefinitions.length} terms
                        </span>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {item.keyDefinitions.map((def, dIdx) => {
                          const revealId = `${itemKeyPrefix}-def-${dIdx}`;
                          const isHidden = recallMode && !revealedKeys[revealId];
                          return (
                            <div
                              key={`${def.term}-${dIdx}`}
                              className={`grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 ${
                                compactMode ? 'px-4 py-2' : 'px-4 py-3'
                              }`}
                            >
                              <div className="sm:col-span-4 flex items-start justify-between sm:justify-start gap-2">
                                <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                                  {def.term}
                                </span>
                                {speechLang && (
                                  <button
                                    type="button"
                                    onClick={() => speakTargetLanguage(def.term, speechLang)}
                                    aria-label={`Listen to ${def.term}`}
                                    className="no-print text-indigo-600 hover:text-indigo-800 shrink-0 mt-0.5 cursor-pointer"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                              <div className="sm:col-span-8">
                                {isHidden ? (
                                  <button
                                    type="button"
                                    onClick={() => toggleReveal(revealId)}
                                    className="w-full text-left px-2.5 py-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-600 hover:border-indigo-400 cursor-pointer"
                                  >
                                    Tap to reveal definition
                                  </button>
                                ) : (
                                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                    {def.definition}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Comparison Matrix */}
                  {item.comparisonTable && item.comparisonTable.rows.length > 0 && (
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden break-inside-avoid">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                        <h3 className="text-xs font-extrabold text-slate-900">
                          {item.comparisonTable.title}
                        </h3>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/50">
                              {item.comparisonTable.headers.map((header) => (
                                <th
                                  key={header}
                                  className="px-3.5 py-2 font-bold text-slate-700 whitespace-nowrap"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {item.comparisonTable.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                      cIdx === 0
                                        ? 'font-bold text-slate-900 bg-slate-50/40'
                                        : 'text-slate-700'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column (5 cols): Worked Template + Traps + Band 7 Upgrade + Markscheme Checklist */}
                <div className="lg:col-span-5 space-y-5">
                  {/* Rapid Worked Template */}
                  {item.miniWorkedApplication && (
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden break-inside-avoid">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                        <h3 className="text-xs font-extrabold text-slate-900">
                          Rapid Exam Method Template
                        </h3>
                      </div>
                      <div className="p-4 space-y-3 text-xs">
                        <p className="font-semibold text-slate-900 leading-relaxed">
                          {item.miniWorkedApplication.prompt}
                        </p>
                        <ol className="space-y-2 text-slate-700">
                          {item.miniWorkedApplication.steps.map((step, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2 leading-relaxed">
                              <span className="font-mono font-bold text-indigo-700 tabular-nums shrink-0">
                                0{sIdx + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                        <div className="pt-2.5 border-t border-slate-100">
                          <span className="font-bold text-emerald-700">Answer: </span>
                          <span className="text-slate-900 font-medium leading-relaxed">
                            {item.miniWorkedApplication.conclusion}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Common Examiner Traps */}
                  {item.commonMistakes.length > 0 && (
                    <div className="rounded-xl border border-rose-200/80 bg-white overflow-hidden break-inside-avoid">
                      <div className="px-4 py-2.5 bg-rose-50/70 border-b border-rose-200/70 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                        <h3 className="text-xs font-extrabold text-rose-950">
                          Examiner Traps &amp; Instant Fixes
                        </h3>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {item.commonMistakes.map((trap, mIdx) => {
                          const revealId = `${itemKeyPrefix}-trap-${mIdx}`;
                          const isHidden = recallMode && !revealedKeys[revealId];
                          return (
                            <div key={mIdx} className="p-3.5 space-y-2 text-xs">
                              <div className="flex items-start gap-2 text-rose-800 leading-relaxed">
                                <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                <span>
                                  <strong className="font-bold">Avoid:</strong> {trap.mistake}
                                </span>
                              </div>
                              {isHidden ? (
                                <button
                                  type="button"
                                  onClick={() => toggleReveal(revealId)}
                                  className="w-full text-left px-2.5 py-1.5 rounded-lg border border-dashed border-emerald-300 bg-emerald-50/40 text-xs text-emerald-800 hover:border-emerald-500 cursor-pointer"
                                >
                                  Tap to reveal Band 7 fix
                                </button>
                              ) : (
                                <div className="flex items-start gap-2 text-emerald-900 leading-relaxed">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>
                                    <strong className="font-bold">Write:</strong> {trap.correction}
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Band 4-5 vs Band 7 Phrasing Contrast */}
                  {!compactMode && (
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden break-inside-avoid">
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                        <h3 className="text-xs font-extrabold text-slate-900">
                          Band 4–5 vs. Band 7 Phrasing
                        </h3>
                      </div>
                      <div className="p-3.5 space-y-3 text-xs leading-relaxed">
                        <div className="p-3 rounded-lg bg-rose-50/55 border border-rose-200/70">
                          <p className="font-bold text-rose-700">Too Vague (Band 4–5)</p>
                          <p className="mt-1 text-slate-700 italic">
                            &ldquo;{item.band7Contrast.weak}&rdquo;
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200/80">
                          <p className="font-bold text-emerald-800">Markscheme Grade (Band 7)</p>
                          <p className="mt-1 text-slate-900 font-medium">
                            &ldquo;{item.band7Contrast.band7}&rdquo;
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Markscheme Self-Check */}
                  <div className="rounded-xl border border-slate-200 bg-white overflow-hidden break-inside-avoid">
                    <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                      <h3 className="text-xs font-extrabold text-slate-900">
                        Band 7 Markscheme Checklist
                      </h3>
                      <span className="text-xs font-bold text-emerald-700 tabular-nums">
                        {
                          item.markschemeChecklist.filter((_, idx) =>
                            Boolean(checkedMarks[`${item.id}-ms-${idx}`])
                          ).length
                        }
                        /{item.markschemeChecklist.length}
                      </span>
                    </div>
                    <div className="p-3 space-y-1.5">
                      {item.markschemeChecklist.map((point, idx) => {
                        const key = `${item.id}-ms-${idx}`;
                        const checked = Boolean(checkedMarks[key]);
                        return (
                          <button
                            key={point}
                            type="button"
                            onClick={() => toggleCheck(key)}
                            className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer ${
                              checked
                                ? 'bg-emerald-50/80 text-slate-900'
                                : 'hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <span
                              className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : 'bg-white border-slate-300'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                            </span>
                            <span>{point}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Language B Rapid Phrase & Connector Bank (French, Mandarin, Spanish) */}
      {languageCoachPack && speechLang && (
        <section className="rounded-xl border border-slate-200 bg-white overflow-hidden break-inside-avoid">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-extrabold text-slate-900">
                {languageCoachPack.languageLabel} Rapid Phrase Bank · {languageCoachPack.themeLabel}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                {languageCoachPack.grammarFocusTitle} — {languageCoachPack.grammarFocusSummary}
              </p>
            </div>
            <span className="text-xs text-slate-500">Tap speaker for audio</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="divide-y divide-slate-100">
              {languageCoachPack.phrases.slice(0, Math.ceil(languageCoachPack.phrases.length / 2)).map((phrase) => (
                <div key={phrase.target} className="px-4 py-2.5 flex items-start justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900">
                      {phrase.target}{' '}
                      <span className="font-mono font-normal text-indigo-700">
                        ({phrase.pronunciation})
                      </span>
                    </p>
                    <p className="text-slate-600 mt-0.5">
                      {phrase.english} · <span className="text-slate-500">{phrase.register}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakTargetLanguage(phrase.target, speechLang)}
                    aria-label={`Pronounce ${phrase.target}`}
                    className="no-print p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="divide-y divide-slate-100">
              {languageCoachPack.phrases.slice(Math.ceil(languageCoachPack.phrases.length / 2)).map((phrase) => (
                <div key={phrase.target} className="px-4 py-2.5 flex items-start justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900">
                      {phrase.target}{' '}
                      <span className="font-mono font-normal text-indigo-700">
                        ({phrase.pronunciation})
                      </span>
                    </p>
                    <p className="text-slate-600 mt-0.5">
                      {phrase.english} · <span className="text-slate-500">{phrase.register}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakTargetLanguage(phrase.target, speechLang)}
                    aria-label={`Pronounce ${phrase.target}`}
                    className="no-print p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer Quick Actions (hidden on print) */}
      <div className="no-print pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500 tabular-nums">
          Markscheme readiness: {checkedCount}/{totalChecklistCount} criteria verified
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {onAskTutor && (
            <button
              type="button"
              onClick={() =>
                onAskTutor(
                  `Quiz me rapidly on the key formulas, definitions, and exam traps from the "${lesson.title}" cheatsheet (${subjectName} ${level}).`,
                  `${lesson.title} Cheatsheet`
                )
              }
              className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              Quiz Me With Tutor
            </button>
          )}
          {onStartFlashcards && (
            <button
              type="button"
              onClick={onStartFlashcards}
              className="dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
            >
              Drill Flashcards
            </button>
          )}
          {onStartQuiz && (
            <button
              type="button"
              onClick={onStartQuiz}
              className="dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
            >
              Take Subtopic Quiz
            </button>
          )}
          {onStartLesson && (
            <button
              type="button"
              onClick={onStartLesson}
              className="dojo-btn-primary px-3.5 py-1.5 text-xs whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Open Full Lesson
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

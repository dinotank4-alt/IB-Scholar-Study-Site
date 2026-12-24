import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Printer,
  StickyNote,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import { LessonDiagram } from './LessonDiagram';
import { LanguageLearningCoach } from './LanguageLearningCoach';
import { getSpeechLangForTopic, speakTargetLanguage } from '../data/languageLessonTools';

interface SubtopicTextbookProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  unitTitle: string;
  parentSubtopicTitle: string;
  lesson: NestedMicroLesson;
  onStartQuiz?: () => void;
  onOpenBlurting?: () => void;
  onOpenCheatsheet?: () => void;
}

type FontScale = 'compact' | 'standard' | 'large';

const MARGIN_NOTES_STORAGE_PREFIX = 'ib-scholar-textbook-note-v1:';

export function SubtopicTextbook({
  subjectId,
  subjectName,
  level,
  unitCode,
  unitTitle,
  parentSubtopicTitle,
  lesson,
  onStartQuiz,
  onOpenBlurting,
  onOpenCheatsheet,
}: SubtopicTextbookProps) {
  const theme = getSubjectTheme(subjectId);
  const speechLang = getSpeechLangForTopic(lesson.topicId);

  const [fontScale, setFontScale] = useState<FontScale>('standard');
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [marginNote, setMarginNote] = useState<string>('');
  const [noteSaved, setNoteSaved] = useState<boolean>(false);

  // Load saved personal margin note for this textbook section
  useEffect(() => {
    setRevealedSolutions({});
    setNoteSaved(false);
    try {
      const saved = window.localStorage.getItem(`${MARGIN_NOTES_STORAGE_PREFIX}${lesson.id}`);
      setMarginNote(saved ?? '');
    } catch {
      setMarginNote('');
    }
  }, [lesson.id]);

  const handleMarginNoteChange = (val: string) => {
    setMarginNote(val);
    setNoteSaved(false);
    try {
      if (val.trim()) {
        window.localStorage.setItem(`${MARGIN_NOTES_STORAGE_PREFIX}${lesson.id}`, val);
      } else {
        window.localStorage.removeItem(`${MARGIN_NOTES_STORAGE_PREFIX}${lesson.id}`);
      }
      setNoteSaved(true);
    } catch {
      // ignore storage errors
    }
  };

  const proseSizeClass =
    fontScale === 'compact'
      ? 'text-sm leading-relaxed'
      : fontScale === 'large'
      ? 'text-base sm:text-lg leading-loose'
      : 'text-[15px] sm:text-base leading-[1.75]';

  const sectionAnchors = [
    { id: 'tb-overview', label: '1. Overview & Outcomes' },
    { id: 'tb-theory', label: '2. Core Theory & Mechanism' },
    { id: 'tb-figure', label: '3. Annotated Figure' },
    { id: 'tb-glossary', label: '4. Formal Definitions' },
    { id: 'tb-models', label: '5. Equations & Models' },
    ...(lesson.comparisonTable && lesson.comparisonTable.rows.length > 0
      ? [{ id: 'tb-table', label: '6. Comparative Analysis' }]
      : []),
    { id: 'tb-worked', label: '7. Worked Exam Example' },
    { id: 'tb-examiner', label: '8. Examiner Commentary' },
    { id: 'tb-exercises', label: '9. End-of-Section Exercises' },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Pull rich concept paragraphs from teachingSlides for continuous textbook prose
  const theorySlides = lesson.teachingSlides.filter(
    (s) => s.kind === 'concept' || s.kind === 'models' || s.kind === 'definitions'
  );

  return (
    <div className="space-y-6 animate-bite-reveal">
      {/* Textbook Chapter Masthead */}
      <div className="pb-5 border-b border-slate-200 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
              <span className={`font-bold ${theme.textAccent}`}>IB Diploma Course Textbook</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-700">
                {subjectName} ({level})
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{unitCode}</span>
              <span aria-hidden="true">·</span>
              <span>{lesson.readTime}</span>
              {lesson.hlOnly && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-indigo-700">HL Extension</span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {lesson.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Chapter: {unitTitle} · Section: {parentSubtopicTitle} · Assessed in{' '}
              {lesson.examBlueprint.papers}
            </p>
          </div>

          {/* Reader Controls */}
          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <div className="dojo-segmented" role="group" aria-label="Textbook reading size">
              {(
                [
                  { id: 'compact', label: 'A-' },
                  { id: 'standard', label: 'A' },
                  { id: 'large', label: 'A+' },
                ] as { id: FontScale; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontScale(opt.id)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    fontScale === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Chapter
            </button>
          </div>
        </div>
      </div>

      {/* Textbook Two-Column Layout: Sticky Chapter Contents + Main Academic Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sticky Chapter Navigation & Margin Notebook */}
        <aside className="no-print lg:col-span-3 lg:sticky lg:top-20 space-y-5">
          <nav
            aria-label="Chapter contents"
            className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
          >
            <p className="text-xs font-extrabold text-slate-900 inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              Chapter Contents
            </p>
            <ul className="space-y-1">
              {sectionAnchors.map((sec) => (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="w-full text-left px-2 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-white hover:text-indigo-700 transition-colors cursor-pointer"
                  >
                    {sec.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Personal Margin Note */}
          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/80 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-amber-950 inline-flex items-center gap-1.5">
                <StickyNote className="w-3.5 h-3.5 text-amber-600" />
                My Margin Notes
              </p>
              {noteSaved && (
                <span className="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> Saved
                </span>
              )}
            </div>
            <textarea
              value={marginNote}
              onChange={(e) => handleMarginNoteChange(e.target.value)}
              rows={4}
              placeholder="Jot personal questions, page reminders, or mnemonics for this section..."
              className="w-full p-2.5 rounded-lg border border-amber-200 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-amber-400 focus:outline-none leading-relaxed resize-y"
            />
          </div>
        </aside>

        {/* Main Academic Textbook Prose */}
        <div className="lg:col-span-9 space-y-10 max-w-3xl">
          {/* §1. Overview & Learning Outcomes */}
          <section id="tb-overview" className="scroll-mt-24 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
              <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>01.</span>
              Overview &amp; Syllabus Learning Outcomes
            </h2>

            <p className={`text-slate-800 ${proseSizeClass}`}>{lesson.beginnerWelcome}</p>

            {/* Textbook Learning Objectives Box */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <p className="text-xs font-extrabold text-slate-900">
                By the end of this section, you should be able to:
              </p>
              <ol className="space-y-2 text-sm text-slate-800">
                {lesson.learningObjectives.map((obj, idx) => (
                  <li key={obj} className="flex items-baseline gap-2.5 leading-relaxed">
                    <span className={`font-mono text-xs font-bold tabular-nums shrink-0 ${theme.textAccent}`}>
                      {idx + 1}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ol>
              <div className="pt-3 border-t border-slate-200/80 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
                <span>
                  <strong className="text-slate-900">Command terms:</strong>{' '}
                  {lesson.examBlueprint.commonCommandTerms.join(', ')}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-slate-900">Examiner priority:</strong>{' '}
                  {lesson.examBlueprint.whatExaminersReward}
                </span>
              </div>
            </div>

            {/* Real-World Context Callout */}
            <div className="p-5 rounded-xl bg-indigo-50/55 border border-indigo-200/80 space-y-1.5">
              <p className="text-xs font-extrabold text-indigo-900">
                Real-World Intuition · {lesson.everydayAnalogy.title}
              </p>
              <p className={`text-slate-800 ${proseSizeClass}`}>{lesson.everydayAnalogy.scenario}</p>
              <p className="text-xs sm:text-sm font-medium text-indigo-950 pt-1">
                {lesson.everydayAnalogy.connection}
              </p>
            </div>
          </section>

          {/* §2. Core Theory & Conceptual Mechanism */}
          <section id="tb-theory" className="scroll-mt-24 space-y-5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
              <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>02.</span>
              Core Theory &amp; Conceptual Mechanism
            </h2>

            <p className={`text-slate-800 ${proseSizeClass}`}>{lesson.coreExplanation}</p>

            {/* Detailed Teaching Sections from Slides */}
            {theorySlides.map((slide, sIdx) => (
              <div key={`${slide.heading}-${sIdx}`} className="space-y-3">
                <h3 className="text-base font-extrabold text-slate-900">{slide.heading}</h3>
                {slide.body.map((para, pIdx) => (
                  <p key={pIdx} className={`text-slate-800 ${proseSizeClass}`}>
                    {para}
                  </p>
                ))}
                {slide.teachingPoints && slide.teachingPoints.length > 0 && (
                  <div className="space-y-2.5 pl-4 border-l border-slate-200">
                    {slide.teachingPoints.map((pt) => (
                      <div key={pt.heading} className="space-y-0.5">
                        <p className="text-sm font-bold text-slate-900">{pt.heading}</p>
                        <p className="text-sm text-slate-700 leading-relaxed">{pt.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* 3-Stage Mechanism Breakdown */}
            <div className="space-y-3 pt-2">
              <h3 className="text-base font-extrabold text-slate-900">
                Sequential Mechanism: Cause → Process → Outcome
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {lesson.mechanismChain.map((stage) => (
                  <div
                    key={stage.phase}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <p className={`text-xs font-extrabold ${theme.textAccent}`}>{stage.phase}</p>
                    <p className="text-sm font-bold text-slate-900">{stage.title}</p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Principle Summary */}
            <div className="p-4 rounded-xl bg-slate-900 text-slate-50 space-y-1">
              <p className="text-xs font-bold text-indigo-300">Core Textbook Principle</p>
              <p className="text-sm sm:text-base font-semibold leading-relaxed">
                {lesson.plainRecap.mainRuleOrIdea}
              </p>
            </div>
          </section>

          {/* §3. Annotated Figure & Conceptual Diagram */}
          <section id="tb-figure" className="scroll-mt-24 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
              <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>03.</span>
              Annotated Figure &amp; Visual Model
            </h2>

            <figure className="space-y-3">
              <LessonDiagram
                subjectId={subjectId}
                topicId={lesson.topicId}
                lessonTitle={lesson.title}
                formulasOrFrameworks={lesson.formulasOrFrameworks}
                showModelFlow
              />
              <figcaption className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-900">Figure {unitCode}.1:</strong> Conceptual
                diagram and model workflow for {lesson.title}.
              </figcaption>
            </figure>

            {lesson.diagramGuidePoints.length > 0 && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <p className="text-xs font-extrabold text-slate-900">How to Read This Figure</p>
                <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {lesson.diagramGuidePoints.map((pt, idx) => (
                    <li key={idx} className="flex items-baseline gap-2 leading-relaxed">
                      <span className="font-mono text-xs font-bold text-indigo-700 tabular-nums shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {speechLang && (
              <div className="pt-2">
                <LanguageLearningCoach topicId={lesson.topicId} compact />
              </div>
            )}
          </section>

          {/* §4. Formal Definitions & Glossary */}
          <section id="tb-glossary" className="scroll-mt-24 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
              <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>04.</span>
              {speechLang ? 'Core Vocabulary & Idiomatic Expressions' : 'Formal IB Glossary & Definitions'}
            </h2>

            <dl className="divide-y divide-slate-200/80 border border-slate-200 rounded-xl overflow-hidden bg-white">
              {lesson.keyDefinitions.map((def) => (
                <div key={def.term} className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <dt className="sm:col-span-4 text-sm font-extrabold text-slate-900 flex items-start justify-between sm:justify-start gap-2">
                    <span>{def.term}</span>
                    {speechLang && (
                      <button
                        type="button"
                        onClick={() => speakTargetLanguage(def.term, speechLang)}
                        aria-label={`Listen to ${def.term}`}
                        className="no-print text-indigo-600 hover:text-indigo-800 shrink-0 mt-0.5 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </dt>
                  <dd className={`sm:col-span-8 text-slate-700 ${proseSizeClass}`}>
                    {def.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* §5. Mathematical Models, Laws & Frameworks */}
          {lesson.formulasOrFrameworks.length > 0 && (
            <section id="tb-models" className="scroll-mt-24 space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
                <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>05.</span>
                {speechLang
                  ? 'Grammar Structures & Analytical Frameworks'
                  : 'Governing Equations, Laws & Frameworks'}
              </h2>

              <div className="space-y-4">
                {lesson.formulasOrFrameworks.map((fw, idx) => (
                  <div
                    key={fw.label}
                    className="p-5 rounded-xl bg-white border border-slate-200 space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-slate-900">{fw.label}</h3>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        Equation {unitCode}.{idx + 1}
                      </span>
                    </div>
                    <div className="px-4 py-3 rounded-lg bg-slate-900 text-slate-50 font-mono text-sm sm:text-base font-semibold overflow-x-auto">
                      {fw.expression}
                    </div>
                    <p className={`text-slate-700 ${proseSizeClass}`}>{fw.note}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* §6. Comparative Analysis Table */}
          {lesson.comparisonTable && lesson.comparisonTable.rows.length > 0 && (
            <section id="tb-table" className="scroll-mt-24 space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
                <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>06.</span>
                Comparative Analysis
              </h2>

              <p className="text-xs font-bold text-slate-600">
                Table {unitCode}.1: {lesson.comparisonTable.title}
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      {lesson.comparisonTable.headers.map((header) => (
                        <th key={header} className="px-4 py-3 text-xs font-extrabold text-slate-800">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {lesson.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-relaxed ${
                              cIdx === 0
                                ? 'font-bold text-slate-900 bg-slate-50/45'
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
            </section>
          )}

          {/* §7. Worked Exam Example */}
          <section id="tb-worked" className="scroll-mt-24 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
              <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>07.</span>
              Worked IB Examination Examples
            </h2>

            {/* Full Guided Worked Example */}
            <div className="rounded-xl border border-indigo-200 bg-white overflow-hidden">
              <div className="px-5 py-3 bg-indigo-50/75 border-b border-indigo-200/80 flex items-center justify-between">
                <span className="text-xs font-extrabold text-indigo-950">
                  Worked Example {unitCode}.1 · Full IB Markscheme Walkthrough
                </span>
                <span className="text-xs font-semibold text-indigo-700 tabular-nums">
                  {lesson.guidedSteps.length} steps
                </span>
              </div>
              <div className="p-5 space-y-4">
                {lesson.guidedSteps.map((step, idx) => (
                  <div key={step.label} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-extrabold text-slate-900">
                        <span className="font-mono text-indigo-700 mr-1.5 tabular-nums">
                          Step {idx + 1}:
                        </span>
                        {step.label}
                      </p>
                      {step.markTag && (
                        <span className="font-mono text-xs font-bold text-emerald-700 shrink-0">
                          {step.markTag}
                        </span>
                      )}
                    </div>
                    <p className={`text-slate-700 ${proseSizeClass}`}>{step.content}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini Applied Example */}
            {lesson.miniWorkedApplication && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
                <p className="text-xs font-extrabold text-slate-900">
                  Worked Example {unitCode}.2 · Quick Application
                </p>
                <p className="text-sm font-bold text-slate-900 leading-relaxed">
                  {lesson.miniWorkedApplication.prompt}
                </p>
                <ol className="space-y-1.5 text-sm text-slate-700">
                  {lesson.miniWorkedApplication.steps.map((st, idx) => (
                    <li key={idx} className="flex items-baseline gap-2 leading-relaxed">
                      <span className="font-mono text-xs font-bold text-indigo-700 tabular-nums shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{st}</span>
                    </li>
                  ))}
                </ol>
                <p className="text-sm font-semibold text-emerald-800 pt-1">
                  Conclusion: {lesson.miniWorkedApplication.conclusion}
                </p>
              </div>
            )}
          </section>

          {/* §8. Examiner Commentary & Common Pitfalls */}
          <section id="tb-examiner" className="scroll-mt-24 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
              <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>08.</span>
              Examiner Commentary &amp; Band 7 Precision
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200/80 space-y-1.5">
                <p className="text-xs font-extrabold text-rose-800 inline-flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />
                  Typical Band 4–5 Response
                </p>
                <p className="text-sm text-slate-800 italic leading-relaxed">
                  &ldquo;{lesson.band7Contrast.weak}&rdquo;
                </p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-1.5">
                <p className="text-xs font-extrabold text-emerald-800 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Band 7 Markscheme Standard
                </p>
                <p className="text-sm text-slate-900 font-medium leading-relaxed">
                  &ldquo;{lesson.band7Contrast.band7}&rdquo;
                </p>
              </div>
            </div>

            {lesson.commonMistakes.length > 0 && (
              <div className="divide-y divide-slate-200/80 border border-slate-200 rounded-xl overflow-hidden bg-white">
                {lesson.commonMistakes.map((item, idx) => (
                  <div key={idx} className="p-4 space-y-1.5 text-sm">
                    <p className="text-rose-800 leading-relaxed">
                      <strong className="font-bold">Common Pitfall {idx + 1}:</strong>{' '}
                      {item.mistake}
                    </p>
                    <p className="text-emerald-900 leading-relaxed">
                      <strong className="font-bold">How to earn full credit:</strong>{' '}
                      {item.correction}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* §9. End-of-Section Review Exercises */}
          <section id="tb-exercises" className="scroll-mt-24 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 pb-2 border-b border-slate-200">
              <span className={`font-mono text-sm tabular-nums mr-2 ${theme.textAccent}`}>09.</span>
              End-of-Section Review Exercises
            </h2>

            <div className="space-y-3">
              {lesson.revealCards.map((card, idx) => {
                const key = `rev-${idx}`;
                const open = Boolean(revealedSolutions[key]);
                return (
                  <div
                    key={key}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSolutions((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                      className="w-full text-left px-4 py-3.5 flex items-start justify-between gap-3 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-bold text-slate-900 leading-snug">
                        <span className="font-mono text-xs text-indigo-700 mr-2 tabular-nums">
                          Q{idx + 1}.
                        </span>
                        {card.prompt}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 mt-0.5 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/70 text-sm text-slate-800 leading-relaxed">
                        <strong className="text-emerald-800">Worked Solution: </strong>
                        {card.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Chapter Footer Actions */}
            <div className="no-print pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Finished reading this textbook section? Put it into long-term memory next.
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenBlurting && (
                  <button
                    type="button"
                    onClick={onOpenBlurting}
                    className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
                  >
                    Try Blurting Recall
                  </button>
                )}
                {onOpenCheatsheet && (
                  <button
                    type="button"
                    onClick={onOpenCheatsheet}
                    className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    1-Page Cheatsheet
                  </button>
                )}
                {onStartQuiz && (
                  <button
                    type="button"
                    onClick={onStartQuiz}
                    className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
                  >
                    Practice Exam Questions
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

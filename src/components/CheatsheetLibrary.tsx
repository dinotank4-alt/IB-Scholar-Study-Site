import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  FileSpreadsheet,
  Search,
  X,
} from 'lucide-react';
import { IB_SUBJECTS } from '../data/subjects';
import {
  getNestedLessonsForSubtopic,
  TOTAL_LESSONS_COUNT,
  type NestedMicroLesson,
} from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import { SubtopicCheatsheet } from './SubtopicCheatsheet';
import type { ActiveLessonSession } from './SyllabusExplorer';

interface CheatsheetLibraryProps {
  myCourseIds: string[];
  hlCourseIds: string[];
  initialSubjectId?: string;
  completedLessons: Record<string, boolean>;
  onStartLesson: (session: ActiveLessonSession) => void;
  onAskTutor?: (prompt: string, stageTitle?: string) => void;
}

interface SelectedSheetTarget {
  subjectId: string;
  level: 'HL' | 'SL';
  topicId: string;
  unitCode: string;
  unitTitle: string;
  subIndex: number;
  parentSubtopicTitle: string;
  microIndex: number;
}

export function CheatsheetLibrary({
  myCourseIds,
  hlCourseIds,
  initialSubjectId,
  completedLessons,
  onStartLesson,
  onAskTutor,
}: CheatsheetLibraryProps) {
  const defaultSubject =
    initialSubjectId && IB_SUBJECTS.some((s) => s.id === initialSubjectId)
      ? initialSubjectId
      : myCourseIds[0] || IB_SUBJECTS[0].id;

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(defaultSubject);
  const [showAllSubjects, setShowAllSubjects] = useState<boolean>(false);
  const [levelOverride, setLevelOverride] = useState<Record<string, 'HL' | 'SL'>>({});
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTarget, setSelectedTarget] = useState<SelectedSheetTarget | null>(null);

  const activeSubject = useMemo(
    () => IB_SUBJECTS.find((s) => s.id === selectedSubjectId) || IB_SUBJECTS[0],
    [selectedSubjectId]
  );

  const activeLevel: 'HL' | 'SL' =
    levelOverride[activeSubject.id] ?? (hlCourseIds.includes(activeSubject.id) ? 'HL' : 'SL');

  const theme = getSubjectTheme(activeSubject.id);

  const subjectList = useMemo(() => {
    const mine = IB_SUBJECTS.filter((s) => myCourseIds.includes(s.id));
    if (!showAllSubjects && mine.length > 0) return mine;
    return IB_SUBJECTS;
  }, [myCourseIds, showAllSubjects]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Build grouped topics -> subtopics -> micro-lessons for the selected subject
  const filteredTopics = useMemo(() => {
    const levelTopics = activeSubject.topics.filter((t) => (activeLevel === 'HL' ? true : !t.hlOnly));

    return levelTopics
      .map((topic) => {
        const topicMatch =
          normalizedQuery.length > 0 &&
          (topic.title.toLowerCase().includes(normalizedQuery) ||
            topic.code.toLowerCase().includes(normalizedQuery));

        const subtopics = topic.subtopics
          .map((subTitle, subIndex) => {
            const lessons = getNestedLessonsForSubtopic(topic.id, subIndex).filter((m) =>
              activeLevel === 'HL' ? true : !m.hlOnly
            );
            if (lessons.length === 0) return null;

            const subMatch =
              normalizedQuery.length > 0 && subTitle.toLowerCase().includes(normalizedQuery);

            const matchingLessons =
              !normalizedQuery || topicMatch || subMatch
                ? lessons
                : lessons.filter((m) => {
                    const hay = [
                      m.title,
                      m.plainRecap.inOneSentence,
                      m.plainRecap.keyTermToRemember,
                      ...m.keyDefinitions.map((d) => `${d.term} ${d.definition}`),
                      ...m.formulasOrFrameworks.map((f) => `${f.label} ${f.expression}`),
                    ]
                      .join(' ')
                      .toLowerCase();
                    return hay.includes(normalizedQuery);
                  });

            if (matchingLessons.length === 0) return null;

            return {
              subIndex,
              subTitle,
              allLessons: lessons,
              matchingLessons,
            };
          })
          .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

        if (subtopics.length === 0) return null;

        return {
          topic,
          subtopics,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [activeSubject, activeLevel, normalizedQuery]);

  const subjectSheetCount = useMemo(() => {
    return activeSubject.topics
      .filter((t) => (activeLevel === 'HL' ? true : !t.hlOnly))
      .reduce((sum, topic) => {
        return (
          sum +
          topic.subtopics.reduce((subSum, _, subIndex) => {
            const list = getNestedLessonsForSubtopic(topic.id, subIndex).filter((m) =>
              activeLevel === 'HL' ? true : !m.hlOnly
            );
            return subSum + list.length;
          }, 0)
        );
      }, 0);
  }, [activeSubject, activeLevel]);

  // Resolve the active cheatsheet lesson if user opened one inline
  const activeSheetPayload: {
    target: SelectedSheetTarget;
    lesson: NestedMicroLesson;
    siblings: NestedMicroLesson[];
    subjectName: string;
  } | null = useMemo(() => {
    if (!selectedTarget) return null;
    const subj = IB_SUBJECTS.find((s) => s.id === selectedTarget.subjectId);
    if (!subj) return null;
    const siblings = getNestedLessonsForSubtopic(
      selectedTarget.topicId,
      selectedTarget.subIndex
    ).filter((m) => (selectedTarget.level === 'HL' ? true : !m.hlOnly));
    const current =
      siblings.find((m) => m.microIndex === selectedTarget.microIndex) ?? siblings[0];
    if (!current) return null;
    return {
      target: selectedTarget,
      lesson: current,
      siblings,
      subjectName: subj.name,
    };
  }, [selectedTarget]);

  if (activeSheetPayload) {
    const { target, lesson, siblings, subjectName } = activeSheetPayload;
    const sheetTheme = getSubjectTheme(target.subjectId);

    return (
      <section className="space-y-5 max-w-5xl mx-auto">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedTarget(null)}
            className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All {subjectName} Cheatsheets
          </button>

          <p className="text-xs text-slate-500">
            {target.unitCode} · {target.parentSubtopicTitle}
          </p>
        </div>

        <article className="dojo-card overflow-hidden">
          <div className={`no-print h-2 w-full bg-gradient-to-r ${sheetTheme.bannerGradient}`} />
          <div className="p-5 sm:p-8">
            <SubtopicCheatsheet
              subjectId={target.subjectId}
              subjectName={subjectName}
              level={target.level}
              unitCode={target.unitCode}
              unitTitle={target.unitTitle}
              parentSubtopicTitle={target.parentSubtopicTitle}
              lesson={lesson}
              siblingLessons={siblings}
              onSwitchMicroLesson={(microIndex) =>
                setSelectedTarget((prev) => (prev ? { ...prev, microIndex } : prev))
              }
              onStartLesson={() =>
                onStartLesson({
                  subjectId: target.subjectId,
                  level: target.level,
                  topicId: target.topicId,
                  subIndex: target.subIndex,
                  microIndex: lesson.microIndex,
                  initialMode: 'lesson',
                })
              }
              onStartFlashcards={() =>
                onStartLesson({
                  subjectId: target.subjectId,
                  level: target.level,
                  topicId: target.topicId,
                  subIndex: target.subIndex,
                  microIndex: lesson.microIndex,
                  initialMode: 'flashcards',
                })
              }
              onStartQuiz={() =>
                onStartLesson({
                  subjectId: target.subjectId,
                  level: target.level,
                  topicId: target.topicId,
                  subIndex: target.subIndex,
                  microIndex: lesson.microIndex,
                  initialMode: 'quiz',
                })
              }
              onAskTutor={onAskTutor}
            />
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="dojo-card overflow-hidden">
        <div className={`h-2.5 w-full bg-gradient-to-r ${theme.bannerGradient}`} />
        <div className="p-6 md:p-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <p className={`text-xs font-bold ${theme.textAccent}`}>
                IB Diploma Reference Vault · {TOTAL_LESSONS_COUNT} Subtopic Cheatsheets
              </p>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Subtopic Cheatsheets
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Print-ready 1-page reference sheets for every single IB subtopic — packed with
                formulas, definitions, comparison matrices, worked templates, and Band 7 traps.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="dojo-segmented" role="group" aria-label="Course filter">
                <button
                  type="button"
                  onClick={() => setShowAllSubjects(false)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    !showAllSubjects
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  My Courses
                </button>
                <button
                  type="button"
                  onClick={() => setShowAllSubjects(true)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    showAllSubjects
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All 12 Subjects
                </button>
              </div>
            </div>
          </div>

          {/* Subject Selector Strip */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
            {subjectList.map((subj) => {
              const isSelected = subj.id === activeSubject.id;
              const subjTheme = getSubjectTheme(subj.id);
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => {
                    setSelectedSubjectId(subj.id);
                    setSearchQuery('');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? `${subjTheme.sidebarActiveBg} text-white shadow-xs`
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
                  }`}
                >
                  {subj.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subject Cheatsheet Directory */}
      <div className="dojo-card p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">{activeSubject.name}</h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {subjectSheetCount} subtopic cheatsheets available ({activeLevel}) · Click any sheet
              to view, self-test, or print
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="dojo-segmented" role="group" aria-label="Select HL or SL">
              <button
                type="button"
                onClick={() =>
                  setLevelOverride((prev) => ({ ...prev, [activeSubject.id]: 'HL' }))
                }
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeLevel === 'HL'
                    ? `${theme.sidebarActiveBg} text-white shadow-xs`
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                HL
              </button>
              <button
                type="button"
                onClick={() =>
                  setLevelOverride((prev) => ({ ...prev, [activeSubject.id]: 'SL' }))
                }
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeLevel === 'SL'
                    ? `${theme.sidebarActiveBg} text-white shadow-xs`
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                SL
              </button>
            </div>

            <div className="relative flex-1 sm:flex-none sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeSubject.shortName} formulas or terms...`}
                aria-label={`Search cheatsheets in ${activeSubject.name}`}
                className="w-full pl-9 pr-8 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredTopics.length === 0 ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-sm text-slate-600">
              No cheatsheets in {activeSubject.name} matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="dojo-btn-secondary px-4 py-1.5 text-xs"
            >
              Show All Cheatsheets
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200/80">
            {filteredTopics.map(({ topic, subtopics }) => (
              <div key={topic.id} className="py-6 first:pt-1 last:pb-1 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className={`text-xs font-bold font-mono tabular-nums ${theme.textAccent}`}>
                      {topic.code}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">{topic.title}</h3>
                    {topic.hlOnly && (
                      <span className="text-xs font-bold text-indigo-600">· HL Extension</span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {subtopics.reduce((acc, s) => acc + s.matchingLessons.length, 0)} sheets
                  </span>
                </div>

                <div className="space-y-3">
                  {subtopics.map(({ subIndex, subTitle, matchingLessons }) => (
                    <div
                      key={`${topic.id}-${subIndex}`}
                      className="rounded-xl border border-slate-200/90 bg-slate-50/55 overflow-hidden"
                    >
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-bold text-slate-800">{subTitle}</p>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedTarget({
                              subjectId: activeSubject.id,
                              level: activeLevel,
                              topicId: topic.id,
                              unitCode: topic.code,
                              unitTitle: topic.title,
                              subIndex,
                              parentSubtopicTitle: subTitle,
                              microIndex: matchingLessons[0].microIndex,
                            })
                          }
                          className={`text-xs font-bold hover:underline cursor-pointer whitespace-nowrap ${theme.textAccent}`}
                        >
                          Open Subtopic Sheet
                        </button>
                      </div>

                      <div className="divide-y divide-slate-100 bg-white">
                        {matchingLessons.map((micro) => {
                          const isDone = Boolean(completedLessons[micro.id]);
                          return (
                            <button
                              key={micro.id}
                              type="button"
                              onClick={() =>
                                setSelectedTarget({
                                  subjectId: activeSubject.id,
                                  level: activeLevel,
                                  topicId: topic.id,
                                  unitCode: topic.code,
                                  unitTitle: topic.title,
                                  subIndex,
                                  parentSubtopicTitle: subTitle,
                                  microIndex: micro.microIndex,
                                })
                              }
                              className="w-full text-left px-4 py-3 hover:bg-indigo-50/45 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer group"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                                  {micro.title}
                                  {micro.hlOnly ? (
                                    <span className="text-xs font-bold text-indigo-600"> · HL</span>
                                  ) : null}
                                </p>
                                <p className="text-xs text-slate-500 line-clamp-1">
                                  {micro.plainRecap.inOneSentence}
                                </p>
                              </div>

                              <div className="flex items-center gap-3 text-xs text-slate-500 shrink-0 tabular-nums">
                                <span>
                                  {micro.formulasOrFrameworks.length} rules ·{' '}
                                  {micro.keyDefinitions.length} terms
                                  {isDone ? ' · Studied' : ''}
                                </span>
                                <span className="inline-flex items-center gap-1 font-bold text-teal-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                                  <FileSpreadsheet className="w-3.5 h-3.5" />
                                  Cheatsheet
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

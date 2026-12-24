import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Layers,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { IB_SUBJECTS } from '../data/subjects';
import { getNestedLessonsForSubtopic, getSubtopicLessonId } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import type { SubtopicStudyMode } from './SubtopicLessonReader';

export interface ActiveLessonSession {
  subjectId: string;
  level: 'HL' | 'SL';
  topicId: string;
  subIndex: number;
  microIndex: number;
  initialMode?: SubtopicStudyMode;
}

interface SyllabusExplorerProps {
  selectedSubjectId: string;
  defaultLevel: 'HL' | 'SL';
  completedLessons: Record<string, boolean>;
  onToggleLesson: (lessonId: string) => void;
  onToggleUnitLessons: (lessonIds: string[], markComplete: boolean) => void;
  onStartLesson: (session: ActiveLessonSession) => void;
}

type DetailTab = 'syllabus' | 'cheatsheets' | 'assessment' | 'frameworks';
type StatusFilter = 'all' | 'todo' | 'done';

function buildInitialExpandedSubtopics(): Record<string, boolean> {
  const initial: Record<string, boolean> = {
    'chem-s1-1': true,
    'chem-r1-0': true,
    'bm-5-4': true,
  };
  for (const subject of IB_SUBJECTS) {
    const firstTopic = subject.topics[0];
    if (firstTopic) {
      initial[getSubtopicLessonId(firstTopic.id, 0)] = true;
    }
  }
  return initial;
}

export function SyllabusExplorer({
  selectedSubjectId,
  defaultLevel,
  completedLessons,
  onToggleLesson,
  onToggleUnitLessons,
  onStartLesson,
}: SyllabusExplorerProps) {
  const [level, setLevel] = useState<'HL' | 'SL'>(defaultLevel);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [activeTab, setActiveTab] = useState<DetailTab>('syllabus');
  const [expandedSubtopics, setExpandedSubtopics] = useState<Record<string, boolean>>(() =>
    buildInitialExpandedSubtopics()
  );

  useEffect(() => {
    setLevel(defaultLevel);
    setSearchQuery('');
    setStatusFilter('all');
  }, [selectedSubjectId, defaultLevel]);

  const activeSubject = useMemo(() => {
    return IB_SUBJECTS.find((s) => s.id === selectedSubjectId) || IB_SUBJECTS[0];
  }, [selectedSubjectId]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesStatus = (lessonId: string) => {
    if (statusFilter === 'todo') return !completedLessons[lessonId];
    if (statusFilter === 'done') return Boolean(completedLessons[lessonId]);
    return true;
  };

  const getVisibleNested = (topicId: string, subIndex: number) =>
    getNestedLessonsForSubtopic(topicId, subIndex).filter((m) =>
      level === 'HL' ? true : !m.hlOnly
    );

  const visibleTopics = useMemo(() => {
    const levelFiltered = activeSubject.topics.filter((t) => {
      if (level !== 'HL' && t.hlOnly) return false;
      return t.subtopics.some((_, subIdx) =>
        getNestedLessonsForSubtopic(t.id, subIdx).some((m) => (level === 'HL' ? true : !m.hlOnly))
      );
    });

    return levelFiltered.filter((topic) => {
      const topicHeaderMatch =
        normalizedQuery.length > 0 &&
        (topic.title.toLowerCase().includes(normalizedQuery) ||
          topic.code.toLowerCase().includes(normalizedQuery));

      return topic.subtopics.some((subTitle, subIdx) => {
        const nested = getNestedLessonsForSubtopic(topic.id, subIdx).filter((m) =>
          level === 'HL' ? true : !m.hlOnly
        );
        if (nested.length === 0) return false;
        const subHeaderMatch =
          normalizedQuery.length > 0 && subTitle.toLowerCase().includes(normalizedQuery);
        return nested.some((m) => {
          const passesStatus =
            statusFilter === 'all'
              ? true
              : statusFilter === 'todo'
              ? !completedLessons[m.id]
              : Boolean(completedLessons[m.id]);
          if (!passesStatus) return false;
          if (!normalizedQuery || topicHeaderMatch || subHeaderMatch) return true;
          return m.title.toLowerCase().includes(normalizedQuery);
        });
      });
    });
  }, [activeSubject, level, normalizedQuery, statusFilter, completedLessons]);

  const flattenedCourseLessons = useMemo(() => {
    const list: {
      topicId: string;
      subIndex: number;
      microIndex: number;
      lessonId: string;
    }[] = [];

    const levelFiltered = activeSubject.topics.filter((t) => (level === 'HL' ? true : !t.hlOnly));
    for (const topic of levelFiltered) {
      topic.subtopics.forEach((_, subIndex) => {
        const nestedLessons = getNestedLessonsForSubtopic(topic.id, subIndex).filter((m) =>
          level === 'HL' ? true : !m.hlOnly
        );
        nestedLessons.forEach((micro) => {
          list.push({
            topicId: topic.id,
            subIndex,
            microIndex: micro.microIndex,
            lessonId: micro.id,
          });
        });
      });
    }
    return list;
  }, [activeSubject, level]);

  const subjectCompletedLessonsCount = flattenedCourseLessons.filter(
    (entry) => completedLessons[entry.lessonId]
  ).length;
  const subjectProgressPct =
    flattenedCourseLessons.length > 0
      ? Math.round((subjectCompletedLessonsCount / flattenedCourseLessons.length) * 100)
      : 0;

  const launchLesson = (
    topicId: string,
    subIndex: number,
    microIndex: number,
    initialMode: SubtopicStudyMode = 'hub'
  ) => {
    setExpandedSubtopics((prev) => ({
      ...prev,
      [getSubtopicLessonId(topicId, subIndex)]: true,
    }));
    onStartLesson({
      subjectId: activeSubject.id,
      level,
      topicId,
      subIndex,
      microIndex,
      initialMode,
    });
  };

  const toggleSubtopicExpanded = (subKey: string) => {
    setExpandedSubtopics((prev) => ({
      ...prev,
      [subKey]: !prev[subKey],
    }));
  };

  const visibleSubtopicKeys = useMemo(() => {
    const keys: string[] = [];
    for (const topic of visibleTopics) {
      topic.subtopics.forEach((_, idx) => {
        const nested = getNestedLessonsForSubtopic(topic.id, idx).filter((m) =>
          level === 'HL' ? true : !m.hlOnly
        );
        if (nested.length > 0) {
          keys.push(getSubtopicLessonId(topic.id, idx));
        }
      });
    }
    return keys;
  }, [visibleTopics, level]);

  const allSubtopicsExpanded =
    visibleSubtopicKeys.length > 0 && visibleSubtopicKeys.every((k) => Boolean(expandedSubtopics[k]));

  const toggleExpandAllSubtopics = () => {
    const nextState = !allSubtopicsExpanded;
    setExpandedSubtopics((prev) => {
      const next = { ...prev };
      for (const k of visibleSubtopicKeys) {
        next[k] = nextState;
      }
      return next;
    });
  };

  const theme = getSubjectTheme(activeSubject.id);

  return (
    <section className="space-y-6 max-w-5xl mx-auto">
      {/* Colorful Subject Hero Banner */}
      <div className="dojo-card overflow-hidden">
        <div className={`h-2.5 w-full bg-gradient-to-r ${theme.bannerGradient}`} />
        <div className={`p-6 md:p-8 bg-gradient-to-br ${theme.softGradient}`}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl min-w-0">
                <p className={`text-xs font-bold ${theme.textAccent}`}>
                  Group {activeSubject.group} · {activeSubject.groupLabel} · {activeSubject.syllabusCycle}
                </p>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 mt-1.5 leading-tight">
                  {activeSubject.name}
                </h1>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {activeSubject.overview}
                </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
              {/* HL / SL Segmented Toggle */}
              <div className="dojo-segmented">
                <button
                  type="button"
                  onClick={() => setLevel('HL')}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    level === 'HL'
                      ? `${theme.sidebarActiveBg} text-white shadow-xs`
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  Higher Level (HL)
                </button>
                <button
                  type="button"
                  onClick={() => setLevel('SL')}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    level === 'SL'
                      ? `${theme.sidebarActiveBg} text-white shadow-xs`
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  Standard Level (SL)
                </button>
              </div>

              {flattenedCourseLessons.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const firstUnfinished =
                      flattenedCourseLessons.find((l) => !completedLessons[l.lessonId]) ||
                      flattenedCourseLessons[0];
                    launchLesson(
                      firstUnfinished.topicId,
                      firstUnfinished.subIndex,
                      firstUnfinished.microIndex
                    );
                  }}
                  className="dojo-btn-primary px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  {subjectCompletedLessonsCount > 0 ? 'Continue Next Lesson' : 'Start Lesson 1'}
                </button>
              )}
            </div>
          </div>

          {/* Course Progress Meter */}
          <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs text-slate-700">
              <span className="font-bold text-slate-900">Course Progress ({level})</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="tabular-nums font-bold text-slate-900">
                {subjectCompletedLessonsCount} / {flattenedCourseLessons.length} lessons (
                {subjectProgressPct}%)
              </span>
            </div>
            <div className="w-full sm:w-56 h-2.5 bg-slate-200/75 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${theme.progressFill}`}
                style={{ width: `${Math.max(subjectProgressPct, subjectCompletedLessonsCount > 0 ? 5 : 0)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 3-Level Syllabus Explorer */}
      <div className="dojo-card p-6 md:p-8">
        {/* Course Sub-Tabs & In-Course Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-6 overflow-x-auto">
            {(
              [
                { id: 'syllabus', label: 'Units, Sub-Topics & Lessons' },
                { id: 'cheatsheets', label: 'Subtopic Cheatsheets' },
                { id: 'assessment', label: 'Papers & IA Weighting' },
                { id: 'frameworks', label: 'Formulas & Examiner Traps' },
              ] as { id: DetailTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 -mb-[17px] text-sm font-bold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? `border-indigo-600 text-indigo-700`
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'syllabus' && (
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Status Filter */}
              <div className="dojo-segmented" role="group" aria-label="Filter lessons by completion status">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'todo', label: 'To Learn' },
                    { id: 'done', label: 'Completed' },
                  ] as { id: StatusFilter; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStatusFilter(opt.id)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                      statusFilter === opt.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative flex-1 sm:flex-none sm:w-52">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Filter ${activeSubject.shortName}...`}
                  aria-label={`Filter lessons in ${activeSubject.name}`}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={toggleExpandAllSubtopics}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {allSubtopicsExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            </div>
          )}
        </div>

        {/* Tab 1: 3-Level Units -> Expandable Sub-Topics -> Nested Micro-Lessons */}
        {activeTab === 'syllabus' && (
          <div className="divide-y divide-slate-200/80 mt-4">
            {visibleTopics.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm text-slate-600">
                  {statusFilter === 'done'
                    ? `No completed lessons match yet in ${activeSubject.name}.`
                    : statusFilter === 'todo'
                    ? `All matching lessons in ${activeSubject.name} are completed.`
                    : `No lessons in ${activeSubject.name} match "${searchQuery}".`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                  }}
                  className="dojo-btn-secondary px-4 py-1.5 text-xs"
                >
                  Show All Lessons
                </button>
              </div>
            ) : (
              visibleTopics.map((topic) => {
                const unitNestedIds: string[] = [];
                topic.subtopics.forEach((_, subIndex) => {
                  const nested = getVisibleNested(topic.id, subIndex);
                  nested.forEach((n) => unitNestedIds.push(n.id));
                });

                const unitCompletedCount = unitNestedIds.filter(
                  (id) => completedLessons[id]
                ).length;
                const unitPct =
                  unitNestedIds.length > 0
                    ? Math.round((unitCompletedCount / unitNestedIds.length) * 100)
                    : 0;
                const isUnitMastered =
                  unitNestedIds.length > 0 && unitCompletedCount === unitNestedIds.length;

                return (
                  <div key={topic.id} className="py-6 first:pt-4 last:pb-1">
                    {/* Level 1: Unit Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleUnitLessons(unitNestedIds, !isUnitMastered)}
                          aria-pressed={isUnitMastered}
                          aria-label={`Mark all nested lessons in ${topic.title} as complete`}
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isUnitMastered
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'bg-white border-slate-300 text-transparent hover:border-indigo-500'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </button>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <span className={`text-xs font-bold tabular-nums ${theme.textAccent}`}>
                              {topic.code}
                            </span>
                            <h4 className="text-base font-extrabold text-slate-900">{topic.title}</h4>
                            {topic.hlOnly && (
                              <span className="text-xs font-bold text-indigo-600">· HL Extension</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 mt-1">
                        <div
                          aria-hidden="true"
                          className="hidden sm:block w-20 h-2 bg-slate-100 rounded-full overflow-hidden"
                        >
                          <div
                            className={`h-full rounded-full transition-all ${theme.progressFill}`}
                            style={{ width: `${Math.max(unitPct, unitCompletedCount > 0 ? 6 : 0)}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-600 tabular-nums whitespace-nowrap">
                          {unitCompletedCount}/{unitNestedIds.length} lessons
                        </span>
                      </div>
                    </div>

                    {/* Level 2: Expandable Sub-Topics */}
                    <div className="mt-4 sm:ml-9 space-y-2.5">
                      {topic.subtopics.map((subTitle, subIndex) => {
                        const subKey = getSubtopicLessonId(topic.id, subIndex);
                        const nestedLessons = getVisibleNested(topic.id, subIndex);
                        if (nestedLessons.length === 0) return null;

                        const queryFiltered =
                          normalizedQuery.length > 0 &&
                          !subTitle.toLowerCase().includes(normalizedQuery) &&
                          !topic.title.toLowerCase().includes(normalizedQuery) &&
                          !topic.code.toLowerCase().includes(normalizedQuery)
                            ? nestedLessons.filter((n) =>
                                n.title.toLowerCase().includes(normalizedQuery)
                              )
                            : nestedLessons;

                        const filteredNested = queryFiltered.filter((n) => matchesStatus(n.id));

                        if (filteredNested.length === 0) {
                          return null;
                        }

                        const subNestedIds = nestedLessons.map((n) => n.id);
                        const subCompletedCount = subNestedIds.filter(
                          (id) => completedLessons[id]
                        ).length;
                        const isSubMastered =
                          subNestedIds.length > 0 && subCompletedCount === subNestedIds.length;
                        const hasInteractiveLab = nestedLessons.some((n) =>
                          Boolean(n.interactiveLabId)
                        );

                        const isExpanded =
                          normalizedQuery.length > 0 ||
                          statusFilter !== 'all' ||
                          Boolean(expandedSubtopics[subKey]);

                        return (
                          <div
                            key={subKey}
                            className={`border rounded-2xl overflow-hidden transition-colors ${
                              isExpanded
                                ? `${theme.borderTint} ${theme.surfaceTint}`
                                : 'border-slate-200/90 bg-slate-50/70'
                            }`}
                          >
                            {/* Sub-Topic Accordion Header */}
                            <div className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white/65 transition-colors">
                              <div className="flex items-center gap-3 min-w-0 flex-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onToggleUnitLessons(subNestedIds, !isSubMastered)
                                  }
                                  aria-pressed={isSubMastered}
                                  aria-label={`Mark all nested lessons in "${subTitle}" complete`}
                                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                    isSubMastered
                                      ? 'bg-emerald-500 border-emerald-500 text-white'
                                      : 'bg-white border-slate-300 text-transparent hover:border-indigo-500'
                                  }`}
                                >
                                  <Check className="w-3 h-3" strokeWidth={3} />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => toggleSubtopicExpanded(subKey)}
                                  aria-expanded={isExpanded}
                                  className="text-left min-w-0 flex-1 cursor-pointer group"
                                >
                                  <span className="block text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                                    {subTitle}
                                  </span>
                                  <span className="block text-xs text-slate-600 mt-0.5">
                                    <span className="tabular-nums font-semibold">
                                      {subCompletedCount}/{nestedLessons.length}
                                    </span>{' '}
                                    lessons
                                    {hasInteractiveLab ? (
                                      <span className={`font-bold ${theme.textAccent}`}>
                                        {' '}
                                        · Interactive Lab
                                      </span>
                                    ) : null}
                                  </span>
                                </button>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    launchLesson(
                                      topic.id,
                                      subIndex,
                                      nestedLessons[0].microIndex,
                                      'cheatsheet'
                                    )
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg text-teal-700 hover:bg-white/85 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
                                  <span className="hidden sm:inline">Cheatsheet</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => toggleSubtopicExpanded(subKey)}
                                  aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${subTitle}`}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg transition-colors shrink-0 cursor-pointer ${theme.textAccent} hover:bg-white/80`}
                                >
                                  <span className="hidden sm:inline">
                                    {isExpanded ? 'Hide' : 'Lessons'}
                                  </span>
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform ${
                                      isExpanded ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>
                              </div>
                            </div>

                            {/* Level 3: Nested Sub-Topic Micro-Lessons */}
                            {isExpanded && (
                              <div className="border-t border-slate-200/80 bg-white divide-y divide-slate-100">
                                {filteredNested.map((micro) => {
                                  const isDone = Boolean(completedLessons[micro.id]);
                                  return (
                                    <div
                                      key={micro.id}
                                      className="flex flex-col md:flex-row md:items-center justify-between gap-3 pl-9 pr-4 py-3 hover:bg-slate-50/75 transition-colors"
                                    >
                                      <div className="flex items-start gap-3 min-w-0 flex-1">
                                        <button
                                          type="button"
                                          onClick={() => onToggleLesson(micro.id)}
                                          aria-pressed={isDone}
                                          aria-label={`Mark subtopic "${micro.title}" complete`}
                                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                            isDone
                                              ? 'bg-emerald-500 border-emerald-500 text-white'
                                              : 'bg-white border-slate-300 text-transparent hover:border-indigo-500'
                                          }`}
                                        >
                                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                                        </button>

                                        <button
                                          type="button"
                                          onClick={() =>
                                            launchLesson(topic.id, subIndex, micro.microIndex, 'hub')
                                          }
                                          className="text-left min-w-0 flex-1 cursor-pointer group"
                                        >
                                          <span
                                            className={`block text-sm font-bold group-hover:text-indigo-700 transition-colors ${
                                              isDone ? 'text-slate-500' : 'text-slate-900'
                                            }`}
                                          >
                                            {micro.title}
                                            {micro.hlOnly ? (
                                              <span className="text-xs font-bold text-indigo-600">
                                                {' '}
                                                · HL
                                              </span>
                                            ) : null}
                                          </span>
                                          <span className="block text-xs text-slate-500 mt-0.5">
                                            {micro.readTime} · {micro.lessonFlashcards.length}{' '}
                                            cards · {micro.practiceQuestions.length} questions
                                            {isDone ? ' · Completed ✓' : ''}
                                          </span>
                                        </button>
                                      </div>

                                      {/* Clean Per-Subtopic Study Options */}
                                      <div className="flex flex-wrap items-center gap-2 pl-7 md:pl-0 shrink-0">
                                        <div className="flex items-center gap-1 text-xs">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              launchLesson(
                                                topic.id,
                                                subIndex,
                                                micro.microIndex,
                                                'cheatsheet'
                                              )
                                            }
                                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-teal-700 font-bold hover:bg-teal-50 transition-colors whitespace-nowrap cursor-pointer"
                                          >
                                            <FileSpreadsheet className="w-3 h-3 shrink-0 text-teal-600" />
                                            Sheet
                                          </button>

                                          <button
                                            type="button"
                                            onClick={() =>
                                              launchLesson(
                                                topic.id,
                                                subIndex,
                                                micro.microIndex,
                                                'notes'
                                              )
                                            }
                                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-slate-600 font-semibold hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
                                          >
                                            <FileText className="w-3 h-3 shrink-0 text-amber-500" />
                                            Notes
                                          </button>

                                          <button
                                            type="button"
                                            onClick={() =>
                                              launchLesson(
                                                topic.id,
                                                subIndex,
                                                micro.microIndex,
                                                'flashcards'
                                              )
                                            }
                                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-slate-600 font-semibold hover:bg-slate-100 hover:text-indigo-700 transition-colors whitespace-nowrap cursor-pointer"
                                          >
                                            <Layers className="w-3 h-3 shrink-0 text-indigo-500" />
                                            Cards
                                          </button>

                                          <button
                                            type="button"
                                            onClick={() =>
                                              launchLesson(
                                                topic.id,
                                                subIndex,
                                                micro.microIndex,
                                                'quiz'
                                              )
                                            }
                                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-slate-600 font-semibold hover:bg-slate-100 hover:text-emerald-700 transition-colors whitespace-nowrap cursor-pointer"
                                          >
                                            <HelpCircle className="w-3 h-3 shrink-0 text-emerald-600" />
                                            Quiz
                                          </button>

                                          {micro.interactiveLabId && (
                                            <button
                                              type="button"
                                              onClick={() =>
                                                launchLesson(
                                                  topic.id,
                                                  subIndex,
                                                  micro.microIndex,
                                                  'lab'
                                                )
                                              }
                                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-violet-700 font-bold hover:bg-violet-50 transition-colors whitespace-nowrap cursor-pointer"
                                            >
                                              <SlidersHorizontal className="w-3 h-3 shrink-0" />
                                              Lab
                                            </button>
                                          )}
                                        </div>

                                        <button
                                          type="button"
                                          onClick={() =>
                                            launchLesson(topic.id, subIndex, micro.microIndex, 'hub')
                                          }
                                          className={
                                            isDone
                                              ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors whitespace-nowrap cursor-pointer'
                                              : `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg ${theme.sidebarActiveBg} text-xs font-bold text-white hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer shadow-2xs`
                                          }
                                        >
                                          <BookOpen className="w-3 h-3 shrink-0" />
                                          {isDone ? 'Review' : 'Start'}
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <p className="mt-3 sm:ml-9 text-xs text-slate-600 leading-relaxed">
                      <span className="font-bold text-slate-800">Unit exam focus: </span>
                      {topic.examFocus}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Tab 1B: Dedicated Subtopic Cheatsheets Directory for This Course */}
        {activeTab === 'cheatsheets' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Every Subtopic Cheatsheet · {activeSubject.shortName} ({level})
                </h3>
                <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  {flattenedCourseLessons.length} printable 1-page reference sheets with formulas,
                  key terms, comparison tables, worked templates, and Band 7 markscheme traps.
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-200/80">
              {activeSubject.topics
                .filter((t) => (level === 'HL' ? true : !t.hlOnly))
                .map((topic) => (
                  <div key={topic.id} className="py-5 first:pt-0 last:pb-0 space-y-3.5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className={`text-xs font-bold font-mono tabular-nums ${theme.textAccent}`}>
                        {topic.code}
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900">{topic.title}</h4>
                      {topic.hlOnly && (
                        <span className="text-xs font-bold text-indigo-600">· HL Extension</span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {topic.subtopics.map((subTitle, subIndex) => {
                        const nested = getVisibleNested(topic.id, subIndex);
                        if (nested.length === 0) return null;
                        return (
                          <div
                            key={`${topic.id}-${subIndex}`}
                            className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
                          >
                            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-slate-900 truncate">{subTitle}</p>
                              <button
                                type="button"
                                onClick={() =>
                                  launchLesson(
                                    topic.id,
                                    subIndex,
                                    nested[0].microIndex,
                                    'cheatsheet'
                                  )
                                }
                                className="text-xs font-bold text-teal-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Open Sheet
                              </button>
                            </div>
                            <div className="divide-y divide-slate-100">
                              {nested.map((micro) => (
                                <button
                                  key={micro.id}
                                  type="button"
                                  onClick={() =>
                                    launchLesson(
                                      topic.id,
                                      subIndex,
                                      micro.microIndex,
                                      'cheatsheet'
                                    )
                                  }
                                  className="w-full text-left px-4 py-2.5 hover:bg-teal-50/45 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                                >
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold text-slate-900 group-hover:text-teal-800 truncate">
                                      {micro.title}
                                      {micro.hlOnly ? (
                                        <span className="text-indigo-600"> · HL</span>
                                      ) : null}
                                    </p>
                                    <p className="text-[11px] text-slate-500 tabular-nums mt-0.5">
                                      {micro.formulasOrFrameworks.length} rules ·{' '}
                                      {micro.keyDefinitions.length} terms ·{' '}
                                      {micro.commonMistakes.length} traps
                                    </p>
                                  </div>
                                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-700 shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Tab 2: Assessments & IA */}
        {activeTab === 'assessment' && (
          <div className="mt-6 space-y-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold text-slate-600">
                    <th className="py-3 pr-4">Component</th>
                    <th className="py-3 px-4">Duration / Scope</th>
                    <th className="py-3 pl-4 text-right">{level} Weight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {activeSubject.assessments
                    .filter((c) => (level === 'HL' ? c.hlWeight > 0 : c.slWeight > 0))
                    .map((component) => {
                      const weight = level === 'HL' ? component.hlWeight : component.slWeight;
                      return (
                        <tr key={component.name}>
                          <td className="py-4 pr-4 align-top">
                            <p className="font-bold text-slate-900">{component.name}</p>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              {component.focus}
                            </p>
                          </td>
                          <td className="py-4 px-4 align-top text-xs text-slate-700 whitespace-nowrap">
                            {component.duration}
                          </td>
                          <td className="py-4 pl-4 align-top text-right whitespace-nowrap">
                            <span className={`text-sm font-bold tabular-nums ${theme.textAccent}`}>
                              {weight}%
                            </span>
                            <div className="w-24 h-2 bg-slate-100 rounded-full ml-auto mt-2 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${theme.progressFill}`}
                                style={{ width: `${weight}%` }}
                              />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>

            <div className={`p-5 rounded-2xl border ${theme.borderTint} ${theme.surfaceTint}`}>
              <h4 className={`text-sm font-bold ${theme.textAccent}`}>
                Internal Assessment (IA) Overview
              </h4>
              <p className="text-sm text-slate-800 mt-2 leading-relaxed">
                {activeSubject.iaSummary}
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Frameworks & Examiner Traps */}
        {activeTab === 'frameworks' && (
          <div className="mt-6 space-y-8">
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-4">
                High-Yield Formulas &amp; Analytical Frameworks
              </h4>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                {activeSubject.frameworks.map((fw) => (
                  <div key={fw.label} className="p-4 md:p-5 bg-white">
                    <p className={`text-xs font-bold ${theme.textAccent}`}>{fw.label}</p>
                    <p className="text-sm md:text-base font-bold text-slate-900 mt-1.5 font-mono">
                      {fw.expression}
                    </p>
                    <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{fw.usage}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200">
              <h4 className="text-sm font-bold text-amber-950 mb-3">
                Common IB Examiner Pitfalls to Avoid
              </h4>
              <ul className="space-y-2.5">
                {activeSubject.examinerPitfalls.map((pitfall, idx) => (
                  <li
                    key={pitfall}
                    className="text-sm text-slate-800 leading-relaxed flex items-baseline gap-3"
                  >
                    <span className="text-xs font-bold text-amber-700 tabular-nums shrink-0 font-mono">
                      0{idx + 1}.
                    </span>
                    <span>{pitfall}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

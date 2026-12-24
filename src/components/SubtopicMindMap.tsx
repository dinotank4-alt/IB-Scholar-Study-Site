import { useEffect, useMemo, useState } from 'react';
import {
  Eye,
  EyeOff,
  GitBranch,
  Layers,
  Maximize2,
  Minimize2,
  Volume2,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import { getSpeechLangForTopic, speakTargetLanguage } from '../data/languageLessonTools';

interface SubtopicMindMapProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  parentSubtopicTitle: string;
  lesson: NestedMicroLesson;
  onStartLesson?: () => void;
  onOpenCheatsheet?: () => void;
}

interface MindMapNode {
  id: string;
  label: string;
  detail: string;
  subDetail?: string;
}

interface MindMapBranch {
  id: string;
  title: string;
  subtitle: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  strokeColor: string;
  nodes: MindMapNode[];
}

export function SubtopicMindMap({
  subjectId,
  subjectName,
  level,
  unitCode,
  parentSubtopicTitle,
  lesson,
  onStartLesson,
  onOpenCheatsheet,
}: SubtopicMindMapProps) {
  const theme = getSubjectTheme(subjectId);
  const speechLang = getSpeechLangForTopic(lesson.topicId);

  const branches: MindMapBranch[] = useMemo(() => {
    const list: MindMapBranch[] = [
      {
        id: 'mechanism',
        title: 'Cause → Mechanism → Outcome',
        subtitle: 'Sequential logic chain',
        accentBg: 'bg-sky-50/80',
        accentBorder: 'border-sky-200',
        accentText: 'text-sky-800',
        strokeColor: '#0284c7',
        nodes: lesson.mechanismChain.map((st, idx) => ({
          id: `mech-${idx}`,
          label: `${st.phase}: ${st.title}`,
          detail: st.detail,
        })),
      },
      {
        id: 'definitions',
        title: speechLang ? 'Core Vocabulary & Phrases' : 'Key Definitions & Terms',
        subtitle: `${lesson.keyDefinitions.length} syllabus anchors`,
        accentBg: 'bg-indigo-50/80',
        accentBorder: 'border-indigo-200',
        accentText: 'text-indigo-800',
        strokeColor: '#4f46e5',
        nodes: lesson.keyDefinitions.slice(0, 6).map((def, idx) => ({
          id: `def-${idx}`,
          label: def.term,
          detail: def.definition,
        })),
      },
      {
        id: 'formulas',
        title: speechLang ? 'Grammar Patterns & Frames' : 'Formulas, Laws & Models',
        subtitle: 'Exam tools & expressions',
        accentBg: 'bg-amber-50/80',
        accentBorder: 'border-amber-200',
        accentText: 'text-amber-900',
        strokeColor: '#d97706',
        nodes: lesson.formulasOrFrameworks.map((fw, idx) => ({
          id: `fw-${idx}`,
          label: fw.label,
          detail: fw.expression,
          subDetail: fw.note,
        })),
      },
      {
        id: 'distinctions',
        title: 'Key Distinctions & Traps',
        subtitle: 'Separating Band 7 from Band 4–5',
        accentBg: 'bg-rose-50/80',
        accentBorder: 'border-rose-200',
        accentText: 'text-rose-800',
        strokeColor: '#e11d48',
        nodes: [
          ...lesson.comparisonTable.rows.slice(0, 3).map((row, idx) => ({
            id: `cmp-${idx}`,
            label: row[0],
            detail: row.slice(1).join(' · '),
          })),
          ...lesson.commonMistakes.slice(0, 2).map((m, idx) => ({
            id: `trap-${idx}`,
            label: `Trap #${idx + 1}`,
            detail: m.mistake,
            subDetail: `Band 7 fix: ${m.correction}`,
          })),
        ],
      },
      {
        id: 'connections',
        title: 'Exam Blueprint & Links',
        subtitle: lesson.examBlueprint.papers,
        accentBg: 'bg-emerald-50/80',
        accentBorder: 'border-emerald-200',
        accentText: 'text-emerald-800',
        strokeColor: '#059669',
        nodes: [
          {
            id: 'bp-papers',
            label: 'Assessed Papers',
            detail: `${lesson.examBlueprint.papers} · Command terms: ${lesson.examBlueprint.commonCommandTerms.join(', ')}`,
            subDetail: lesson.examBlueprint.whatExaminersReward,
          },
          ...lesson.siblingConceptLinks.slice(0, 3).map((link, idx) => ({
            id: `sib-${idx}`,
            label: link.heading,
            detail: link.detail,
          })),
        ],
      },
    ];
    return list.filter((b) => b.nodes.length > 0);
  }, [lesson, speechLang]);

  const [selectedBranchId, setSelectedBranchId] = useState<string>('all');
  const [selectedNode, setSelectedNode] = useState<{ branchTitle: string; node: MindMapNode } | null>(
    null
  );
  const [expandedBranches, setExpandedBranches] = useState<Record<string, boolean>>({});
  const [recallBlur, setRecallBlur] = useState<boolean>(false);
  const [revealedNodeIds, setRevealedNodeIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const initial: Record<string, boolean> = {};
    branches.forEach((b) => {
      initial[b.id] = true;
    });
    setExpandedBranches(initial);
    setSelectedBranchId('all');
    setSelectedNode(
      branches[0]?.nodes[0]
        ? { branchTitle: branches[0].title, node: branches[0].nodes[0] }
        : null
    );
    setRecallBlur(false);
    setRevealedNodeIds({});
  }, [lesson.id, branches]);

  const allExpanded = branches.every((b) => expandedBranches[b.id]);

  const toggleAllBranches = () => {
    const nextVal = !allExpanded;
    const map: Record<string, boolean> = {};
    branches.forEach((b) => {
      map[b.id] = nextVal;
    });
    setExpandedBranches(map);
  };

  const visibleBranches =
    selectedBranchId === 'all' ? branches : branches.filter((b) => b.id === selectedBranchId);

  return (
    <div className="space-y-6 animate-bite-reveal">
      {/* Header */}
      <div className="pb-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
            <span className={`font-bold ${theme.textAccent}`}>Interactive Concept Mind Map</span>
            <span aria-hidden="true">·</span>
            <span>
              {subjectName} ({level})
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{unitCode}</span>
            <span aria-hidden="true">·</span>
            <span>{parentSubtopicTitle}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Visual Map: {lesson.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            See how every mechanism, definition, equation, and exam link connects around the core
            idea. Tap any node to inspect details or toggle Visual Recall to test yourself.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setRecallBlur((prev) => !prev);
              setRevealedNodeIds({});
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
              recallBlur
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
            }`}
          >
            {recallBlur ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {recallBlur ? 'Show All Details' : 'Visual Recall Blur'}
          </button>

          <button
            type="button"
            onClick={toggleAllBranches}
            className="dojo-btn-secondary px-3 py-2 text-xs whitespace-nowrap"
          >
            {allExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {allExpanded ? 'Collapse Branches' : 'Expand All'}
          </button>
        </div>
      </div>

      {/* Branch Focus Filter */}
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter mind map branch">
        <button
          type="button"
          role="tab"
          aria-selected={selectedBranchId === 'all'}
          onClick={() => setSelectedBranchId('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            selectedBranchId === 'all'
              ? `${theme.sidebarActiveBg} text-white`
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
          }`}
        >
          Full Map ({branches.length} branches)
        </button>
        {branches.map((b) => (
          <button
            key={b.id}
            type="button"
            role="tab"
            aria-selected={selectedBranchId === b.id}
            onClick={() => setSelectedBranchId(b.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              selectedBranchId === b.id
                ? `${theme.sidebarActiveBg} text-white`
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
            }`}
          >
            {b.title}
          </button>
        ))}
      </div>

      {/* Central Hub + Interactive Visual Branch Canvas */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/75 p-5 sm:p-6 space-y-6">
        {/* Central Core Node */}
        <div className="max-w-2xl mx-auto text-center p-5 rounded-2xl bg-slate-900 text-white shadow-sm space-y-1.5">
          <p className="text-xs font-bold text-indigo-300 inline-flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5" />
            Central Concept Hub
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-white">{lesson.title}</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {lesson.plainRecap.inOneSentence}
          </p>
        </div>

        {/* SVG Connector Tree Bar */}
        <div className="hidden md:block -my-3" aria-hidden="true">
          <svg viewBox="0 0 800 32" className="w-full h-8 text-slate-300" preserveAspectRatio="none">
            <line x1="400" y1="0" x2="400" y2="16" stroke="currentColor" strokeWidth="2" />
            <line x1="120" y1="16" x2="680" y2="16" stroke="currentColor" strokeWidth="2" />
            <line x1="120" y1="16" x2="120" y2="32" stroke="currentColor" strokeWidth="2" />
            <line x1="400" y1="16" x2="400" y2="32" stroke="currentColor" strokeWidth="2" />
            <line x1="680" y1="16" x2="680" y2="32" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>

        {/* Branch Cards Grid */}
        <div
          className={`grid grid-cols-1 gap-4 ${
            visibleBranches.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visibleBranches.map((branch) => {
            const isOpen = Boolean(expandedBranches[branch.id]);
            return (
              <div
                key={branch.id}
                className={`rounded-xl border ${branch.accentBorder} bg-white overflow-hidden`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedBranches((prev) => ({ ...prev, [branch.id]: !prev[branch.id] }))
                  }
                  className={`w-full text-left px-4 py-3 ${branch.accentBg} border-b ${branch.accentBorder} flex items-center justify-between gap-2 cursor-pointer`}
                >
                  <div>
                    <p className={`text-xs font-extrabold ${branch.accentText}`}>{branch.title}</p>
                    <p className="text-[11px] text-slate-600">{branch.subtitle}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-600 tabular-nums shrink-0">
                    {branch.nodes.length} nodes · {isOpen ? 'Hide' : 'Show'}
                  </span>
                </button>

                {isOpen && (
                  <div className="p-3.5 space-y-2">
                    {branch.nodes.map((node) => {
                      const isSelected = selectedNode?.node.id === node.id;
                      const isBlurred = recallBlur && !revealedNodeIds[node.id];
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => {
                            setSelectedNode({ branchTitle: branch.title, node });
                            if (recallBlur) {
                              setRevealedNodeIds((prev) => ({ ...prev, [node.id]: true }));
                            }
                          }}
                          className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'border-indigo-500 bg-indigo-50/60 shadow-2xs'
                              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                              {node.label}
                            </p>
                            {speechLang && branch.id === 'definitions' && (
                              <span
                                role="button"
                                tabIndex={0}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakTargetLanguage(node.label, speechLang);
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    speakTargetLanguage(node.label, speechLang);
                                  }
                                }}
                                className="text-indigo-600 hover:text-indigo-800 shrink-0"
                                aria-label={`Pronounce ${node.label}`}
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                          {isBlurred ? (
                            <p className="mt-1 text-xs text-slate-400 italic">
                              Recall connection, then click node to reveal...
                            </p>
                          ) : (
                            <p className="mt-1 text-xs text-slate-600 leading-relaxed line-clamp-2">
                              {node.detail}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Inspector Panel */}
      {selectedNode && (
        <div className="p-5 rounded-2xl border border-indigo-200 bg-white space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-indigo-700 inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Node Spotlight · {selectedNode.branchTitle}
            </p>
            {speechLang && (
              <button
                type="button"
                onClick={() => speakTargetLanguage(selectedNode.node.label, speechLang)}
                className="text-xs font-bold text-indigo-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Listen
              </button>
            )}
          </div>
          <h3 className="text-base font-extrabold text-slate-900">{selectedNode.node.label}</h3>
          <p className="text-sm text-slate-800 leading-relaxed">{selectedNode.node.detail}</p>
          {selectedNode.node.subDetail && (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 border-t border-slate-100">
              {selectedNode.node.subDetail}
            </p>
          )}
        </div>
      )}

      {/* Footer Actions */}
      <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500">
          Mental map clear? Dive into the full lesson or condense into a 1-page cheatsheet.
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {onOpenCheatsheet && (
            <button
              type="button"
              onClick={onOpenCheatsheet}
              className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
            >
              Open 1-Page Cheatsheet
            </button>
          )}
          {onStartLesson && (
            <button
              type="button"
              onClick={onStartLesson}
              className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
            >
              Start Guided Lesson
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

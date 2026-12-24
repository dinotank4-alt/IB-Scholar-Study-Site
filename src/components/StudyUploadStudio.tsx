import { useMemo, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Loader2,
  PenLine,
  Plus,
  Puzzle,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { IB_SUBJECTS } from '../data/subjects';
import type { CustomStudySet } from '../lib/firebase';
import {
  DefinitionFlashcardDeck,
  FillInBlankDrill,
  MatchPairsGame,
  TrueFalseSprint,
  type StudyMatchPair,
} from './InteractiveStudyModes';

type StudioMode = 'flashcards' | 'quiz' | 'match' | 'fill-blank' | 'true-false' | 'notes';

interface StudyUploadStudioProps {
  customSets: CustomStudySet[];
  isSignedIn: boolean;
  onSaveStudySet: (set: CustomStudySet) => Promise<void>;
  onDeleteStudySet: (setId: string) => Promise<void>;
  onAwardXp?: (xpDelta: number) => void;
}

const MAX_FILE_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 18 * 1024 * 1024;
const MAX_FILES = 6;

interface AttachedStudyFile {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  base64Data: string;
}
const ALLOWED_MIME_TYPES = new Set([
  'text/plain',
  'text/markdown',
  'text/csv',
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

function inferMimeType(file: File): string {
  if (file.type && ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
    return file.type.toLowerCase();
  }
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.md') || lower.endsWith('.markdown')) return 'text/markdown';
  if (lower.endsWith('.csv')) return 'text/csv';
  if (lower.endsWith('.txt')) return 'text/plain';
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.webp')) return 'image/webp';
  return file.type || '';
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function StudyUploadStudio({
  customSets,
  isSignedIn,
  onSaveStudySet,
  onDeleteStudySet,
  onAwardXp,
}: StudyUploadStudioProps) {
  const [activeSetId, setActiveSetId] = useState<string | null>(null);
  const [activeMode, setActiveMode] = useState<StudioMode>('flashcards');

  // Upload & Paste form state
  const [titleInput, setTitleInput] = useState('');
  const [subjectInput, setSubjectInput] = useState('General Study');
  const [notesInput, setNotesInput] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<AttachedStudyFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Active custom set quiz & notes self-test state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [blurDefinitions, setBlurDefinitions] = useState(false);
  const [revealedTerms, setRevealedTerms] = useState<Record<string, boolean>>({});
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeSet = useMemo(
    () => customSets.find((s) => s.id === activeSetId) ?? null,
    [customSets, activeSetId]
  );

  const activeMatchPairs: StudyMatchPair[] = useMemo(() => {
    if (!activeSet) return [];
    return activeSet.flashcards.map((fc) => ({
      id: fc.id,
      term: fc.term,
      definition: fc.definition,
    }));
  }, [activeSet]);

  const subjectOptions = useMemo(
    () => ['General Study', ...IB_SUBJECTS.map((s) => s.shortName)],
    []
  );

  const totalAttachedBytes = useMemo(
    () => selectedFiles.reduce((sum, f) => sum + f.size, 0),
    [selectedFiles]
  );

  const handleAttachFiles = async (incomingList: File[]) => {
    if (incomingList.length === 0) return;
    setErrorMessage(null);

    const issues: string[] = [];
    const additions: AttachedStudyFile[] = [];
    let runningCount = selectedFiles.length;
    let runningBytes = selectedFiles.reduce((sum, f) => sum + f.size, 0);
    const existingKeys = new Set(selectedFiles.map((f) => `${f.name}::${f.size}`));

    for (const file of incomingList) {
      if (runningCount >= MAX_FILES) {
        issues.push(`Up to ${MAX_FILES} files can be attached per study pack.`);
        break;
      }

      const key = `${file.name}::${file.size}`;
      if (existingKeys.has(key)) {
        continue;
      }

      const mimeType = inferMimeType(file);
      if (!ALLOWED_MIME_TYPES.has(mimeType)) {
        issues.push(
          `"${file.name}" is unsupported (use PDF, PNG, JPG, WebP, TXT, MD, or CSV).`
        );
        continue;
      }
      if (file.size === 0 || file.size > MAX_FILE_BYTES) {
        issues.push(`"${file.name}" must be under 8 MB.`);
        continue;
      }
      if (runningBytes + file.size > MAX_TOTAL_BYTES) {
        issues.push(
          `Adding "${file.name}" exceeds the 18 MB combined limit. Remove a file or split into two packs.`
        );
        continue;
      }

      try {
        const base64Data = await readFileAsBase64(file);
        additions.push({
          id: `file_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          size: file.size,
          mimeType,
          base64Data,
        });
        existingKeys.add(key);
        runningCount++;
        runningBytes += file.size;
      } catch (err) {
        issues.push(
          err instanceof Error ? `${file.name}: ${err.message}` : `Failed reading "${file.name}".`
        );
      }
    }

    if (additions.length > 0) {
      setSelectedFiles((prev) => [...prev, ...additions]);
      if (!titleInput.trim()) {
        const firstClean = additions[0].name.replace(/\.[^.]+$/, '').slice(0, 80);
        setTitleInput(firstClean);
      }
    }

    if (issues.length > 0) {
      setErrorMessage(issues.join(' '));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files ? Array.from(e.target.files) : [];
    if (fileList.length > 0) {
      void handleAttachFiles(fileList);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const fileList = e.dataTransfer.files ? Array.from(e.dataTransfer.files) : [];
    if (fileList.length > 0) {
      void handleAttachFiles(fileList);
    }
  };

  const handleRemoveFile = (id: string) => {
    setSelectedFiles((prev) => prev.filter((f) => f.id !== id));
    setErrorMessage(null);
  };

  const handleGenerate = async () => {
    setErrorMessage(null);
    if (selectedFiles.length === 0 && notesInput.trim().length < 30) {
      setErrorMessage(
        'Paste at least a short paragraph of notes (30+ characters) or attach one or more PDFs, images, or text files.'
      );
      return;
    }

    setGenerating(true);
    try {
      const response = await fetch('/api/study-studio/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: titleInput.trim() || undefined,
          subject: subjectInput !== 'General Study' ? subjectInput : undefined,
          textContent: notesInput.trim() || undefined,
          files: selectedFiles.map((f) => ({
            name: f.name,
            mimeType: f.mimeType,
            base64Data: f.base64Data,
          })),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        studySet?: Omit<CustomStudySet, 'id' | 'createdAtIso'>;
      };

      if (!response.ok || !payload.studySet) {
        throw new Error(
          payload.error || 'Could not generate your study pack right now. Please try again.'
        );
      }

      const setId = `set_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const newSet: CustomStudySet = {
        id: setId,
        title: payload.studySet.title,
        subject: payload.studySet.subject,
        sourceLabel: payload.studySet.sourceLabel,
        summaryPoints: payload.studySet.summaryPoints,
        flashcards: payload.studySet.flashcards,
        quizQuestions: payload.studySet.quizQuestions,
        fillBlanks: payload.studySet.fillBlanks,
        trueFalseItems: payload.studySet.trueFalseItems,
        createdAtIso: new Date().toISOString(),
      };

      await onSaveStudySet(newSet);
      onAwardXp?.(20);

      // Reset form & open newly created study pack
      setTitleInput('');
      setNotesInput('');
      setSelectedFiles([]);
      setQuizAnswers({});
      setBlurDefinitions(false);
      setRevealedTerms({});
      setActiveSetId(newSet.id);
      setActiveMode('flashcards');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong while generating your study set.'
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleOpenSet = (id: string) => {
    setActiveSetId(id);
    setActiveMode('flashcards');
    setQuizAnswers({});
    setBlurDefinitions(false);
    setRevealedTerms({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDeleteStudySet(id);
      if (activeSetId === id) {
        setActiveSetId(null);
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Could not delete this study set right now.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  // ── VIEW B: ACTIVE CUSTOM STUDY SET WORKSPACE (6 INTERACTIVE MODES) ──
  if (activeSet) {
    const answeredCount = Object.keys(quizAnswers).length;
    const correctCount = activeSet.quizQuestions.filter(
      (q) => quizAnswers[q.id] === q.correctIndex
    ).length;

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="dojo-card overflow-hidden">
          <div className="h-2 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-400" />
          <div className="p-5 sm:p-7 space-y-5">
            {/* Header Row */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-1 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => setActiveSetId(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Upload Studio
                </button>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  {activeSet.title}
                </h1>
                <p className="text-xs font-semibold text-slate-500">
                  {activeSet.subject} · From {activeSet.sourceLabel} ·{' '}
                  <span className="tabular-nums">{activeSet.flashcards.length} flashcards</span> ·{' '}
                  <span className="tabular-nums">{activeSet.quizQuestions.length} quiz questions</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => void handleDelete(activeSet.id)}
                disabled={deletingId === activeSet.id}
                className="dojo-btn-soft px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 hover:border-rose-200 whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete Set
              </button>
            </div>

            {/* 6 Study Mode Tabs */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Study modes for your custom study set"
            >
              {(
                [
                  {
                    id: 'flashcards' as const,
                    label: `Flashcards (${activeSet.flashcards.length})`,
                    icon: Layers,
                  },
                  {
                    id: 'quiz' as const,
                    label: `Practice Quiz (${activeSet.quizQuestions.length})`,
                    icon: HelpCircle,
                  },
                  {
                    id: 'match' as const,
                    label: `Match Pairs (${Math.min(6, activeMatchPairs.length)})`,
                    icon: Puzzle,
                  },
                  {
                    id: 'fill-blank' as const,
                    label: `Fill Blanks (${activeSet.fillBlanks.length})`,
                    icon: PenLine,
                  },
                  {
                    id: 'true-false' as const,
                    label: `True / False (${activeSet.trueFalseItems.length})`,
                    icon: Zap,
                  },
                  {
                    id: 'notes' as const,
                    label: 'Quick Notes',
                    icon: FileText,
                  },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const isActive = activeMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveMode(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Mode 1: Definition Flashcards */}
            {activeMode === 'flashcards' && (
              <DefinitionFlashcardDeck
                cards={activeSet.flashcards}
                heading={`${activeSet.title} — Flashcards`}
                subtitle="Every card displays a key term, concept, or formula on the front and its definition on the back."
                xpPerCard={5}
                onMasterCard={() => onAwardXp?.(5)}
                footerHint="All flashcards reviewed! Try Match Pairs, Fill Blanks, or Practice Quiz next."
              />
            )}

            {/* Mode 2: Practice Quiz */}
            {activeMode === 'quiz' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-emerald-700">Custom Practice Quiz</p>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                      Test Your Understanding
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Pick the best answer for each question to check your mastery of{' '}
                      {activeSet.title}.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
                    <span className="text-emerald-700">
                      Score: {correctCount}/{answeredCount}
                    </span>
                    {answeredCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setQuizAnswers({})}
                        className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset Quiz
                      </button>
                    )}
                  </div>
                </div>

                {activeSet.quizQuestions.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
                    No quiz questions were generated for this set.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {activeSet.quizQuestions.map((q, qIdx) => {
                      const chosen = quizAnswers[q.id];
                      const isAnswered = chosen !== undefined;
                      const isRight = isAnswered && chosen === q.correctIndex;

                      return (
                        <div
                          key={q.id}
                          className="rounded-2xl border-2 border-slate-200 bg-white p-5 sm:p-6 space-y-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                              <span className="text-indigo-600 tabular-nums mr-2">
                                Q{qIdx + 1}.
                              </span>
                              {q.question}
                            </p>
                          </div>

                          <div className="space-y-2.5">
                            {q.options.map((opt, optIdx) => {
                              const letter = String.fromCharCode(65 + optIdx);
                              const isChosen = chosen === optIdx;
                              const isCorrectOpt = optIdx === q.correctIndex;

                              let optStyle =
                                'bg-slate-50/70 border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40 cursor-pointer';
                              let capStyle = 'bg-white border-slate-300 text-slate-700';

                              if (isAnswered) {
                                if (isCorrectOpt) {
                                  optStyle = 'bg-emerald-50 border-emerald-500 text-slate-900';
                                  capStyle = 'bg-emerald-600 border-emerald-600 text-white';
                                } else if (isChosen) {
                                  optStyle = 'bg-rose-50 border-rose-500 text-slate-900';
                                  capStyle = 'bg-rose-600 border-rose-600 text-white';
                                } else {
                                  optStyle = 'bg-white border-slate-200 text-slate-400';
                                  capStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                                }
                              }

                              return (
                                <button
                                  key={`${q.id}-${optIdx}`}
                                  type="button"
                                  disabled={isAnswered}
                                  onClick={() => {
                                    setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                    if (optIdx === q.correctIndex) {
                                      onAwardXp?.(10);
                                    }
                                  }}
                                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-start gap-3 ${optStyle}`}
                                >
                                  <span
                                    className={`w-6 h-6 rounded-md border text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5 ${capStyle}`}
                                  >
                                    {letter}
                                  </span>
                                  <span className="text-sm leading-relaxed flex-1">{opt}</span>
                                  {isAnswered && isCorrectOpt && (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                  )}
                                  {isAnswered && isChosen && !isCorrectOpt && (
                                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {isAnswered && (
                            <div
                              className={`p-4 rounded-xl border text-sm leading-relaxed animate-bite-reveal ${
                                isRight
                                  ? 'bg-emerald-50/80 border-emerald-200 text-slate-800'
                                  : 'bg-rose-50/80 border-rose-200 text-slate-800'
                              }`}
                            >
                              <span
                                className={`font-bold ${
                                  isRight ? 'text-emerald-800' : 'text-rose-800'
                                }`}
                              >
                                {isRight
                                  ? 'Spot on! '
                                  : `Correct answer is ${String.fromCharCode(
                                      65 + q.correctIndex
                                    )}. `}
                              </span>
                              {q.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Mode 3: Match Pairs */}
            {activeMode === 'match' && (
              <MatchPairsGame
                pairs={activeMatchPairs}
                topicTitle={activeSet.title}
                onCompleteRound={() => onAwardXp?.(15)}
              />
            )}

            {/* Mode 4: Fill-in-the-Blank */}
            {activeMode === 'fill-blank' && (
              <FillInBlankDrill
                items={activeSet.fillBlanks}
                extraWordBank={activeSet.flashcards.map((f) => f.term)}
                onCompleteDrill={() => onAwardXp?.(15)}
              />
            )}

            {/* Mode 5: True or False Sprint */}
            {activeMode === 'true-false' && (
              <TrueFalseSprint
                items={activeSet.trueFalseItems}
                onCompleteSprint={() => onAwardXp?.(15)}
              />
            )}

            {/* Mode 6: Quick Notes & Term Sheet */}
            {activeMode === 'notes' && (
              <div className="space-y-6 animate-bite-reveal">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-sky-700">Condensed Revision Sheet</p>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      Key Takeaways &amp; Terms
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBlurDefinitions((b) => !b);
                      setRevealedTerms({});
                    }}
                    className="dojo-btn-soft px-3.5 py-2 text-xs whitespace-nowrap"
                  >
                    {blurDefinitions ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Show All Definitions
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Blur Definitions
                      </>
                    )}
                  </button>
                </div>

                {activeSet.summaryPoints.length > 0 && (
                  <div className="p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                      Main Takeaways
                    </p>
                    <ul className="space-y-2 text-sm text-slate-800 leading-relaxed">
                      {activeSet.summaryPoints.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    All Key Terms &amp; Definitions ({activeSet.flashcards.length})
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeSet.flashcards.map((fc) => {
                      const isHidden = blurDefinitions && !revealedTerms[fc.id];
                      return (
                        <div
                          key={fc.id}
                          className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-extrabold text-slate-900">{fc.term}</p>
                            <span className="text-[11px] font-bold text-indigo-600 shrink-0">
                              {fc.category}
                            </span>
                          </div>
                          {isHidden ? (
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedTerms((prev) => ({ ...prev, [fc.id]: true }))
                              }
                              className="w-full text-left px-3 py-2 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-600 hover:border-indigo-400 cursor-pointer"
                            >
                              Recall definition aloud, then tap to reveal
                            </button>
                          ) : (
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {fc.definition}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── VIEW A: UPLOAD & GENERATE STUDIO HOME + SAVED SETS LIBRARY ──
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Studio Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-amber-50/80 border-2 border-indigo-100 p-6 sm:p-8 shadow-sm">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Upload &amp; Generate Study Studio
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Turn Your Notes, PDFs &amp; Photos Into Study Packs
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Upload class slides, textbook photos, PDFs, or paste your notes below to instantly
            build Term &amp; Definition flashcards, a practice quiz, Match Pairs, Fill-in-the-Blank,
            and True/False drills.
          </p>
        </div>
      </section>

      {/* Main Creator Card */}
      <section className="dojo-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900 inline-flex items-center gap-2">
            <Plus className="w-5 h-5 text-indigo-600" />
            Create a New Study Pack
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {isSignedIn ? 'Saves automatically to your account' : 'Saves locally on this device'}
          </span>
        </div>

        {/* Title & Subject Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-slate-700">Study Set Title (optional)</span>
            <input
              type="text"
              value={titleInput}
              maxLength={80}
              disabled={generating}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder="e.g., Chemistry Topic 4 — Chemical Bonding"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-indigo-500 focus:outline-none text-sm text-slate-900"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-slate-700">Subject</span>
            <select
              value={subjectInput}
              disabled={generating}
              onChange={(e) => setSubjectInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-indigo-500 focus:outline-none text-sm font-medium text-slate-900"
            >
              {subjectOptions.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Multi-File Dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
            dragActive
              ? 'border-indigo-500 bg-indigo-50/70'
              : 'border-slate-300 bg-slate-50/60 hover:border-indigo-400'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.txt,.md,.csv,.png,.jpg,.jpeg,.webp,application/pdf,text/plain,text/markdown,text/csv,image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />

          {selectedFiles.length > 0 ? (
            <div className="space-y-3 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                <p className="text-xs font-bold text-slate-700 tabular-nums">
                  {selectedFiles.length} of {MAX_FILES}{' '}
                  {selectedFiles.length === 1 ? 'file' : 'files'} attached ·{' '}
                  {formatBytes(totalAttachedBytes)} total
                </p>
                <div className="flex items-center gap-2">
                  {selectedFiles.length < MAX_FILES && (
                    <button
                      type="button"
                      disabled={generating}
                      onClick={() => fileInputRef.current?.click()}
                      className="dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add More Files
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={generating}
                    onClick={() => {
                      setSelectedFiles([]);
                      setErrorMessage(null);
                    }}
                    className="dojo-btn-soft px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 whitespace-nowrap"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedFiles.map((file) => {
                  const isImage = file.mimeType.startsWith('image/');
                  return (
                    <div
                      key={file.id}
                      className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-white border border-indigo-200/90"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                            isImage
                              ? 'bg-amber-50 text-amber-600'
                              : 'bg-indigo-50 text-indigo-600'
                          }`}
                        >
                          {isImage ? (
                            <ImageIcon className="w-4 h-4" />
                          ) : (
                            <FileText className="w-4 h-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {file.name}
                          </p>
                          <p className="text-[11px] text-slate-500 tabular-nums">
                            {formatBytes(file.size)} · Ready
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={generating}
                        onClick={() => handleRemoveFile(file.id)}
                        aria-label={`Remove ${file.name}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {selectedFiles.length < MAX_FILES && (
                <p className="text-[11px] text-slate-500 text-center pt-1">
                  Drag &amp; drop more PDFs, photos, or notes here to combine them into one study
                  pack.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="w-11 h-11 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Drag &amp; drop multiple PDFs, textbook photos, or note files
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Attach up to {MAX_FILES} files at once · PDF, PNG, JPG, WebP, TXT, Markdown, CSV
                  (8 MB per file, 18 MB total)
                </p>
              </div>
              <button
                type="button"
                disabled={generating}
                onClick={() => fileInputRef.current?.click()}
                className="dojo-btn-secondary px-4 py-2 text-xs whitespace-nowrap"
              >
                Choose Files from Device
              </button>
            </div>
          )}
        </div>

        {/* Paste Notes Area */}
        <label className="block space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              Or Paste Study Notes / Textbook Excerpt
            </span>
            <span className="text-xs text-slate-400 tabular-nums">
              {notesInput.length.toLocaleString()} / 60,000 chars
            </span>
          </div>
          <textarea
            rows={6}
            maxLength={60000}
            disabled={generating}
            value={notesInput}
            onChange={(e) => setNotesInput(e.target.value)}
            placeholder="Paste lecture notes, key terms, lab handouts, or chapter summaries here..."
            className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-indigo-500 focus:outline-none text-sm text-slate-900 leading-relaxed resize-y"
          />
        </label>

        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <p className="text-xs text-slate-500">
            Generates Term → Definition flashcards, Practice Quiz, Match Pairs, Fill Blanks,
            True/False, and Quick Notes.
          </p>
          <button
            type="button"
            disabled={generating || (selectedFiles.length === 0 && notesInput.trim().length < 30)}
            onClick={() => void handleGenerate()}
            className="dojo-btn-primary px-6 py-3 text-sm whitespace-nowrap shrink-0"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Building your study pack...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Study Pack
              </>
            )}
          </button>
        </div>
      </section>

      {/* Saved Custom Study Sets Library */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-xl font-extrabold text-slate-900">Your Generated Study Packs</h2>
          <span className="text-xs font-bold text-slate-500 tabular-nums">
            {customSets.length} {customSets.length === 1 ? 'pack' : 'packs'}
          </span>
        </div>

        {customSets.length === 0 ? (
          <div className="dojo-card p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-base font-extrabold text-slate-900">No custom study packs yet</p>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Upload a handout, snap a photo of your whiteboard, or paste notes above to build a
              complete study pack in seconds.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customSets.map((set) => (
              <div
                key={set.id}
                className="dojo-card overflow-hidden flex flex-col justify-between group"
              >
                <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-400" />
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-indigo-600 truncate">{set.subject}</span>
                      <span className="text-slate-400 truncate max-w-[160px]">
                        {set.sourceLabel}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {set.title}
                    </h3>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {set.flashcards.length} flashcards · {set.quizQuestions.length} quiz ·{' '}
                      {set.fillBlanks.length} blanks · {set.trueFalseItems.length} T/F
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleOpenSet(set.id)}
                      className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Open Study Pack
                    </button>

                    <button
                      type="button"
                      disabled={deletingId === set.id}
                      onClick={() => void handleDelete(set.id)}
                      aria-label={`Delete ${set.title}`}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

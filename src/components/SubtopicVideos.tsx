import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mic,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Subtitles,
  Video,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { NestedMicroLesson } from '../data/lessons';
import { getSubjectTheme } from '../data/subjectThemes';
import { getSpeechLangForTopic, speakTargetLanguage } from '../data/languageLessonTools';
import {
  NATURAL_VOICE_OPTIONS,
  cleanSpokenClause,
  fetchNaturalNarration,
  getActiveSentenceIndex,
  loadSavedVoice,
  lowerClauseStart,
  polishForSpokenFlow,
  prefetchNaturalNarration,
  savePreferredVoice,
  speakFallbackSmoothly,
  splitSpokenSentences,
  type NaturalVoiceId,
} from '../lib/naturalNarration';

interface SubtopicVideosProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  parentSubtopicTitle: string;
  lesson: NestedMicroLesson;
  onStartQuiz?: () => void;
  onOpenBlurting?: () => void;
}

interface MechanismVisualStage {
  phase: string;
  title: string;
  detail: string;
}

interface TermVisualItem {
  term: string;
  definition: string;
}

interface VideoScene {
  id: string;
  chapterTitle: string;
  durationSec: number;
  narration: string;
  visualKind:
    | 'intro'
    | 'analogy'
    | 'mechanism'
    | 'terms'
    | 'formula'
    | 'table'
    | 'walkthrough'
    | 'traps'
    | 'band7';
  headline: string;
  subline?: string;
  bullets?: string[];
  mechanismStages?: MechanismVisualStage[];
  termItems?: TermVisualItem[];
  codeBlock?: string;
  pairLeft?: { title: string; body: string };
  pairRight?: { title: string; body: string };
  markTag?: string;
  tableHeaders?: string[];
  tableRows?: string[][];
}

interface VideoEpisode {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  visualMotif: 'orbit' | 'grid' | 'steps';
  totalDurationSec: number;
  scenes: VideoScene[];
}

interface CuratedChannel {
  name: string;
  focus: string;
  queryPrefix: string;
}

const SUBJECT_VIDEO_CHANNELS: Record<string, CuratedChannel[]> = {
  chemistry: [
    { name: 'MSJChem', focus: 'Concise syllabus-by-syllabus IB Chemistry tutorials', queryPrefix: 'MSJChem IB Chemistry' },
    { name: 'Richard Thornley', focus: 'Visual intuition & IB Chemistry worked problems', queryPrefix: 'Richard Thornley IB Chemistry' },
  ],
  biology: [
    { name: 'Cheryl Hickman (IB Biology)', focus: 'Full 2025 IB Biology theme-by-theme lectures', queryPrefix: 'IB Biology' },
    { name: 'Alex Lee', focus: 'Clear diagram-driven IB Biology explanations', queryPrefix: 'Alex Lee IB Biology' },
  ],
  physics: [
    { name: 'Chris Doner', focus: 'Deep IB Physics derivations & Paper 2 walkthroughs', queryPrefix: 'Chris Doner IB Physics' },
    { name: 'OSC IB Physics', focus: 'Fast exam revision & formula breakdowns', queryPrefix: 'OSC IB Physics' },
  ],
  'math-aa': [
    { name: 'Revision Village', focus: 'IB Math AA exam-style worked video solutions', queryPrefix: 'IB Math AA' },
    { name: 'OSC IB Math', focus: 'Step-by-step concept & GDC walkthroughs', queryPrefix: 'OSC IB Math AA' },
  ],
  economics: [
    { name: 'EconplusDal', focus: 'IB Economics diagrams, policies & evaluation essays', queryPrefix: 'EconplusDal IB Economics' },
    { name: 'Brad Cartwright', focus: 'IB Economics Paper 1 & Paper 2 exam technique', queryPrefix: 'Brad Cartwright IB Economics' },
  ],
  'business-management': [
    { name: 'LeMaster Business', focus: 'IB Business Management tools & case-study strategy', queryPrefix: 'IB Business Management' },
    { name: 'Diplomaly', focus: 'BM finance, marketing & Paper 1/2 frameworks', queryPrefix: 'IB Business Management' },
  ],
  'eng-a-langlit': [
    { name: 'IB English Guys', focus: 'Paper 1, Paper 2, IO & HL Essay masterclasses', queryPrefix: 'IB English Guys' },
    { name: 'LitCharts / IB English', focus: 'Textual analysis & authorial choices', queryPrefix: 'IB English A Language and Literature' },
  ],
  history: [
    { name: 'DobbieCast History', focus: 'IB History Paper 2 & Paper 3 historiography', queryPrefix: 'IB History' },
    { name: 'Tom Richey / History', focus: 'Causes, perspectives & exam essay structure', queryPrefix: 'IB History' },
  ],
  'french-b': [
    { name: 'Easy French', focus: 'Authentic Francophone street interviews & listening', queryPrefix: 'Easy French' },
    { name: 'Français Authentique', focus: 'Natural French idioms & IB B oral preparation', queryPrefix: 'IB French B' },
  ],
  'mandarin-b': [
    { name: 'Yoyo Chinese', focus: 'Clear Mandarin grammar, tones & Pinyin breakdowns', queryPrefix: 'Yoyo Chinese' },
    { name: 'Mandarin Corner', focus: 'Real-world Chinese listening with Hanzi & Pinyin', queryPrefix: 'Mandarin Chinese IB' },
  ],
  'spanish-b': [
    { name: 'Dreaming Spanish', focus: 'Comprehensible Hispanic listening across levels', queryPrefix: 'Spanish listening' },
    { name: 'Butterfly Spanish', focus: 'Crystal-clear Spanish verb & grammar lessons', queryPrefix: 'IB Spanish B' },
  ],
  'visual-arts': [
    { name: 'The Art Assignment', focus: 'Contemporary art context, concepts & critique', queryPrefix: 'Visual Arts analysis' },
    { name: 'Smarthistory', focus: 'Formal visual analysis & Comparative Study depth', queryPrefix: 'Smarthistory' },
  ],
};

function formatTime(sec: number): string {
  const safe = Number.isFinite(sec) && sec > 0 ? sec : 0;
  const m = Math.floor(safe / 60);
  const s = Math.floor(safe % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function estimateSpokenSeconds(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(8, Math.round(words / 2.4));
}

function buildMechanismNarration(lesson: NestedMicroLesson): string {
  const stages = lesson.mechanismChain;
  if (!stages || stages.length === 0) {
    return polishForSpokenFlow(lesson.coreExplanation);
  }
  const parts: string[] = [
    `Let’s trace how ${cleanSpokenClause(lesson.title)} unfolds step by step.`,
  ];
  stages.forEach((stage, idx) => {
    const cleanDetail = polishForSpokenFlow(stage.detail);
    if (idx === 0) {
      parts.push(`It all starts with ${lowerClauseStart(stage.title)}. ${cleanDetail}`);
    } else if (idx === 1) {
      parts.push(`From there, we move into ${lowerClauseStart(stage.title)}. ${cleanDetail}`);
    } else {
      parts.push(`That leads directly to ${lowerClauseStart(stage.title)}. ${cleanDetail}`);
    }
  });
  return polishForSpokenFlow(parts.join(' '));
}

function buildTermsNarration(lesson: NestedMicroLesson): string {
  const defs = lesson.keyDefinitions.slice(0, 3);
  const parts: string[] = [
    `To write with real precision on ${cleanSpokenClause(lesson.title)}, keep these core terms right at your fingertips.`,
  ];
  defs.forEach((d, idx) => {
    const defText = lowerClauseStart(d.definition);
    if (idx === 0) {
      parts.push(`First, ${cleanSpokenClause(d.term)} means ${defText}.`);
    } else if (idx === 1) {
      parts.push(`Right beside it, ${cleanSpokenClause(d.term)} describes ${defText}.`);
    } else {
      parts.push(`And finally, ${cleanSpokenClause(d.term)} refers to ${defText}.`);
    }
  });
  parts.push(
    `Hold onto this central takeaway as you revise: ${lowerClauseStart(lesson.plainRecap.mainRuleOrIdea)}.`
  );
  return polishForSpokenFlow(parts.join(' '));
}

function buildVideoPlaylist(
  subjectName: string,
  level: 'HL' | 'SL',
  lesson: NestedMicroLesson
): VideoEpisode[] {
  const introNarration = polishForSpokenFlow(
    `Welcome in. Today we’re unpacking ${cleanSpokenClause(lesson.title)} together. At its heart, ${lowerClauseStart(
      lesson.plainRecap.inOneSentence
    )}. Over the next couple of minutes, we’ll walk through the intuition, trace how it works step by step, and lock in the exact ideas IB ${subjectName} examiners look for.`
  );

  const analogyNarration = polishForSpokenFlow(
    `Before we get into technical detail, picture this familiar idea: ${lowerClauseStart(
      lesson.everydayAnalogy.title
    )}. ${polishForSpokenFlow(lesson.everydayAnalogy.scenario)} Bringing that straight back to our syllabus, ${lowerClauseStart(
      lesson.everydayAnalogy.connection
    )}.`
  );

  const mechanismNarration = buildMechanismNarration(lesson);
  const termsNarration = buildTermsNarration(lesson);

  const ep1Scenes: VideoScene[] = [
    {
      id: 'ep1-intro',
      chapterTitle: 'The Big Picture',
      durationSec: estimateSpokenSeconds(introNarration),
      visualKind: 'intro',
      headline: lesson.title,
      subline: `${subjectName} (${level}) · ${lesson.examBlueprint.papers}`,
      bullets: lesson.learningObjectives.slice(0, 3),
      narration: introNarration,
    },
    {
      id: 'ep1-analogy',
      chapterTitle: 'Everyday Intuition',
      durationSec: estimateSpokenSeconds(analogyNarration),
      visualKind: 'analogy',
      headline: lesson.everydayAnalogy.title,
      pairLeft: {
        title: 'Everyday Picture',
        body: lesson.everydayAnalogy.scenario,
      },
      pairRight: {
        title: 'IB Syllabus Link',
        body: lesson.everydayAnalogy.connection,
      },
      narration: analogyNarration,
    },
    {
      id: 'ep1-mechanism',
      chapterTitle: 'Cause → Mechanism → Outcome',
      durationSec: estimateSpokenSeconds(mechanismNarration),
      visualKind: 'mechanism',
      headline: 'How It Works Step by Step',
      mechanismStages: lesson.mechanismChain.slice(0, 3).map((m) => ({
        phase: m.phase,
        title: m.title,
        detail: m.detail,
      })),
      narration: mechanismNarration,
    },
    {
      id: 'ep1-terms',
      chapterTitle: 'Essential Vocabulary',
      durationSec: estimateSpokenSeconds(termsNarration),
      visualKind: 'terms',
      headline: 'Key Syllabus Terms to Lock In',
      termItems: lesson.keyDefinitions.slice(0, 4).map((d) => ({
        term: d.term,
        definition: d.definition,
      })),
      narration: termsNarration,
    },
  ];

  const ep2FormulaScenes: VideoScene[] = lesson.formulasOrFrameworks.slice(0, 3).map((fw, idx) => {
    const lead =
      idx === 0
        ? `Let’s focus on our first key framework, ${cleanSpokenClause(fw.label)}.`
        : idx === 1
        ? `Building on that, here is ${cleanSpokenClause(fw.label)}.`
        : `And one more essential rule to keep handy is ${cleanSpokenClause(fw.label)}.`;
    const narration = polishForSpokenFlow(
      `${lead} Take a quick look at the structure on screen. ${polishForSpokenFlow(
        fw.note
      )} Knowing when to reach for this rule saves valuable time in exam conditions.`
    );
    return {
      id: `ep2-fw-${idx}`,
      chapterTitle: fw.label,
      durationSec: estimateSpokenSeconds(narration),
      visualKind: 'formula',
      headline: fw.label,
      codeBlock: fw.expression,
      subline: fw.note,
      narration,
    };
  });

  const tableNarration =
    lesson.comparisonTable && lesson.comparisonTable.rows.length > 0
      ? polishForSpokenFlow(
          `Examiners often test whether you can separate closely related ideas in ${cleanSpokenClause(
            lesson.comparisonTable.title
          )}. Look across ${lesson.comparisonTable.rows
            .slice(0, 3)
            .map((r) => cleanSpokenClause(r[0]))
            .join(', ')}. Whenever you compare these in an exam, anchor every point to a clear criterion instead of writing vague descriptions.`
        )
      : '';

  const methodStepsSpoken = lesson.miniWorkedApplication.steps
    .map((st, idx) => {
      const prefix =
        idx === 0
          ? 'First,'
          : idx === 1
          ? 'Next,'
          : idx === 2
          ? 'Then,'
          : 'Finally,';
      return `${prefix} ${lowerClauseStart(st)}.`;
    })
    .join(' ');

  const cleanPrompt = lesson.miniWorkedApplication.prompt.replace(
    /^Mini Practice Before the Full Walkthrough:\s*/i,
    ''
  );

  const methodNarration = polishForSpokenFlow(
    `Now let’s apply this directly to a real exam scenario. Suppose the question asks you to ${lowerClauseStart(
      cleanPrompt
    )}. ${methodStepsSpoken} Putting those steps together gives our clear conclusion: ${lowerClauseStart(
      lesson.miniWorkedApplication.conclusion
    )}.`
  );

  const ep2Scenes: VideoScene[] = [
    ...ep2FormulaScenes,
    ...(lesson.comparisonTable && lesson.comparisonTable.rows.length > 0
      ? [
          {
            id: 'ep2-table',
            chapterTitle: 'Side-by-Side Comparison',
            durationSec: estimateSpokenSeconds(tableNarration),
            visualKind: 'table' as const,
            headline: lesson.comparisonTable.title,
            tableHeaders: lesson.comparisonTable.headers,
            tableRows: lesson.comparisonTable.rows.slice(0, 4),
            narration: tableNarration,
          },
        ]
      : []),
    {
      id: 'ep2-method',
      chapterTitle: 'Quick Application Method',
      durationSec: estimateSpokenSeconds(methodNarration),
      visualKind: 'walkthrough',
      headline: 'Rapid Exam Application',
      subline: lesson.miniWorkedApplication.prompt,
      bullets: [
        ...lesson.miniWorkedApplication.steps,
        `Conclusion: ${lesson.miniWorkedApplication.conclusion}`,
      ],
      narration: methodNarration,
    },
  ];

  const ep3StepScenes: VideoScene[] = lesson.guidedSteps.slice(0, 3).map((step, idx) => {
    const lead =
      idx === 0
        ? `Let’s walk through a real IB-style worked solution together. First, focus on ${lowerClauseStart(
            step.label
          )}.`
        : idx === 1
        ? `Building smoothly from there, step two is ${lowerClauseStart(step.label)}.`
        : `Finally, to seal the marks in step three, turn to ${lowerClauseStart(step.label)}.`;
    const narration = polishForSpokenFlow(`${lead} ${polishForSpokenFlow(step.content)}`);
    return {
      id: `ep3-step-${idx}`,
      chapterTitle: `Worked Step ${idx + 1}`,
      durationSec: estimateSpokenSeconds(narration),
      visualKind: 'walkthrough',
      headline: `Step ${idx + 1}: ${step.label}`,
      subline: step.content,
      markTag: step.markTag,
      narration,
    };
  });

  const trapNarration =
    lesson.commonMistakes.length > 0
      ? polishForSpokenFlow(
          `Watch out for the number one exam trap on this subtopic. Many students drop easy marks because ${lowerClauseStart(
            lesson.commonMistakes[0].mistake
          )}. Instead, keep your answer airtight like this: ${lowerClauseStart(
            lesson.commonMistakes[0].correction
          )}.`
        )
      : '';

  const band7Narration = polishForSpokenFlow(
    `To finish, listen to the difference between an average answer and a Band 7 answer. A vague Band 4 response tends to say: ${cleanSpokenClause(
      lesson.band7Contrast.weak
    )}. Now hear how much sharper a Band 7 response sounds: ${cleanSpokenClause(
      lesson.band7Contrast.band7
    )}. That clear cause-and-effect precision is exactly what examiners reward.`
  );

  const ep3Scenes: VideoScene[] = [
    ...ep3StepScenes,
    ...(lesson.commonMistakes.length > 0
      ? [
          {
            id: 'ep3-traps',
            chapterTitle: 'Common Examiner Traps',
            durationSec: estimateSpokenSeconds(trapNarration),
            visualKind: 'traps' as const,
            headline: 'Mistakes That Drop Easy Marks',
            pairLeft: {
              title: 'Common Trap',
              body: lesson.commonMistakes[0].mistake,
            },
            pairRight: {
              title: 'Band 7 Correction',
              body: lesson.commonMistakes[0].correction,
            },
            narration: trapNarration,
          },
        ]
      : []),
    {
      id: 'ep3-band7',
      chapterTitle: 'Band 4–5 vs. Band 7',
      durationSec: estimateSpokenSeconds(band7Narration),
      visualKind: 'band7',
      headline: 'Upgrade Your Phrasing to Band 7',
      pairLeft: {
        title: 'Band 4–5 (Too Vague)',
        body: lesson.band7Contrast.weak,
      },
      pairRight: {
        title: 'Band 7 Markscheme Standard',
        body: lesson.band7Contrast.band7,
      },
      narration: band7Narration,
    },
  ];

  const sumDuration = (scenes: VideoScene[]) =>
    scenes.reduce((total, s) => total + s.durationSec, 0);

  return [
    {
      id: 'concept',
      number: '01',
      title: 'Concept Crash Course',
      subtitle: 'Big picture, everyday analogy, 3-stage mechanism & key terms',
      visualMotif: 'orbit',
      totalDurationSec: sumDuration(ep1Scenes),
      scenes: ep1Scenes,
    },
    {
      id: 'models',
      number: '02',
      title: 'Formulas, Models & Comparisons',
      subtitle: 'Governing rules, side-by-side distinctions & rapid method',
      visualMotif: 'grid',
      totalDurationSec: sumDuration(ep2Scenes),
      scenes: ep2Scenes,
    },
    {
      id: 'exam',
      number: '03',
      title: 'Worked Exam Solution & Band 7 Traps',
      subtitle: 'Markscheme walkthrough, pitfalls & Band 7 phrasing upgrade',
      visualMotif: 'steps',
      totalDurationSec: sumDuration(ep3Scenes),
      scenes: ep3Scenes,
    },
  ];
}

function EpisodeThumbnail({
  motif,
  number,
  accentHex,
  active,
}: {
  motif: 'orbit' | 'grid' | 'steps';
  number: string;
  accentHex: string;
  active: boolean;
}) {
  return (
    <div
      className="relative w-16 h-11 rounded-lg overflow-hidden shrink-0 border flex items-center justify-center"
      style={{
        background: active
          ? `radial-gradient(circle at 25% 20%, ${accentHex}66, #0d111d 78%)`
          : 'linear-gradient(135deg, #121624 0%, #1c2235 100%)',
        borderColor: active ? `${accentHex}99` : 'rgba(148,163,184,0.22)',
      }}
    >
      <svg
        viewBox="0 0 64 44"
        className="absolute inset-0 w-full h-full opacity-55"
        aria-hidden="true"
      >
        {motif === 'orbit' && (
          <>
            <circle cx="32" cy="22" r="16" fill="none" stroke={accentHex} strokeWidth="0.8" strokeDasharray="2 2" />
            <circle cx="32" cy="22" r="9" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" />
            <circle cx="47" cy="18" r="2" fill={accentHex} />
          </>
        )}
        {motif === 'grid' && (
          <>
            <line x1="16" y1="0" x2="16" y2="44" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
            <line x1="32" y1="0" x2="32" y2="44" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
            <line x1="48" y1="0" x2="48" y2="44" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
            <path d="M10 32 Q 26 10, 54 14" fill="none" stroke={accentHex} strokeWidth="1.4" />
          </>
        )}
        {motif === 'steps' && (
          <>
            <rect x="10" y="27" width="12" height="9" rx="1.5" fill="rgba(255,255,255,0.18)" />
            <rect x="26" y="20" width="12" height="16" rx="1.5" fill="rgba(255,255,255,0.28)" />
            <rect x="42" y="12" width="12" height="24" rx="1.5" fill={accentHex} fillOpacity="0.72" />
          </>
        )}
      </svg>
      <span className="relative z-10 font-mono text-[11px] font-bold text-white/95 tabular-nums tracking-tight">
        {number}
      </span>
    </div>
  );
}

export function SubtopicVideos({
  subjectId,
  subjectName,
  level,
  unitCode,
  parentSubtopicTitle,
  lesson,
  onStartQuiz,
  onOpenBlurting,
}: SubtopicVideosProps) {
  const theme = getSubjectTheme(subjectId);
  const speechLang = getSpeechLangForTopic(lesson.topicId);

  const episodes = useMemo(
    () => buildVideoPlaylist(subjectName, level, lesson),
    [subjectName, level, lesson]
  );

  const [episodeIdx, setEpisodeIdx] = useState(0);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [selectedVoice, setSelectedVoice] = useState<NaturalVoiceId>(() => loadSavedVoice());
  const [sceneProgress, setSceneProgress] = useState<number>(0);
  const [sceneDurations, setSceneDurations] = useState<Record<string, number>>({});
  const [syncedScripts, setSyncedScripts] = useState<Record<string, string>>({});
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedSceneKeyRef = useRef<string>('');
  const abortRef = useRef<AbortController | null>(null);
  const silentTimerRef = useRef<number | null>(null);
  const fallbackCancelRef = useRef<(() => void) | null>(null);
  const sceneAdvanceTimerRef = useRef<number | null>(null);
  const playbackRateRef = useRef<number>(playbackRate);
  playbackRateRef.current = playbackRate;

  const activeEpisode = episodes[episodeIdx] ?? episodes[0];
  const activeScene = activeEpisode.scenes[sceneIdx] ?? activeEpisode.scenes[0];
  const activeSpokenScript = syncedScripts[activeScene.id] ?? activeScene.narration;

  const activeSentences = useMemo(
    () => splitSpokenSentences(activeSpokenScript),
    [activeSpokenScript]
  );
  const currentSentenceIdx = getActiveSentenceIndex(activeSentences, sceneProgress);
  const liveCaptionSentence = activeSentences[currentSentenceIdx] ?? activeSpokenScript;

  const stopAllPlayback = useCallback((resetAudioSource = false) => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (silentTimerRef.current !== null) {
      window.clearInterval(silentTimerRef.current);
      silentTimerRef.current = null;
    }
    if (sceneAdvanceTimerRef.current !== null) {
      window.clearTimeout(sceneAdvanceTimerRef.current);
      sceneAdvanceTimerRef.current = null;
    }
    if (fallbackCancelRef.current) {
      fallbackCancelRef.current();
      fallbackCancelRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      if (resetAudioSource) {
        audioRef.current.currentTime = 0;
        loadedSceneKeyRef.current = '';
      }
    }
    setIsBuffering(false);
  }, []);

  const advanceToNextScene = useCallback(() => {
    if (sceneIdx < activeEpisode.scenes.length - 1) {
      loadedSceneKeyRef.current = '';
      setSceneIdx((prev) => prev + 1);
      setSceneProgress(0);
    } else {
      setIsPlaying(false);
      setSceneProgress(1);
    }
  }, [sceneIdx, activeEpisode.scenes.length]);

  const advanceRef = useRef(advanceToNextScene);
  advanceRef.current = advanceToNextScene;

  useEffect(() => {
    stopAllPlayback(true);
    setEpisodeIdx(0);
    setSceneIdx(0);
    setIsPlaying(false);
    setSceneProgress(0);
    setSyncedScripts({});
    setVoiceNotice(null);
  }, [lesson.id, stopAllPlayback]);

  useEffect(() => {
    return () => {
      stopAllPlayback(true);
    };
  }, [stopAllPlayback]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.preservesPitch = true;
    }
  }, [playbackRate]);

  // Gently warm the opening scene after mount so pressing Play feels instant
  useEffect(() => {
    if (!voiceEnabled) return;
    const warmTimer = window.setTimeout(() => {
      prefetchNaturalNarration({
        text: activeScene.narration,
        voice: selectedVoice,
        mode: 'video',
        subject: subjectName,
      });
    }, 450);
    return () => window.clearTimeout(warmTimer);
  }, [activeScene.narration, selectedVoice, voiceEnabled, subjectName]);

  // Prefetch the upcoming scene while the current one plays so transitions have zero dead air
  useEffect(() => {
    if (!isPlaying || !voiceEnabled) return;
    const nextScene = activeEpisode.scenes[sceneIdx + 1];
    if (!nextScene) return;
    prefetchNaturalNarration({
      text: nextScene.narration,
      voice: selectedVoice,
      mode: 'video',
      subject: subjectName,
    });
  }, [isPlaying, voiceEnabled, activeEpisode.scenes, sceneIdx, selectedVoice, subjectName]);

  useEffect(() => {
    if (!isPlaying) {
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }
      if (silentTimerRef.current !== null) {
        window.clearInterval(silentTimerRef.current);
        silentTimerRef.current = null;
      }
      if (sceneAdvanceTimerRef.current !== null) {
        window.clearTimeout(sceneAdvanceTimerRef.current);
        sceneAdvanceTimerRef.current = null;
      }
      if (fallbackCancelRef.current) {
        fallbackCancelRef.current();
        fallbackCancelRef.current = null;
      }
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      setIsBuffering(false);
      return;
    }

    if (!voiceEnabled) {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      const durationMs = Math.max(4000, (activeScene.durationSec * 1000) / playbackRateRef.current);
      const startProgress = sceneProgress >= 0.99 ? 0 : sceneProgress;
      const startedAt = Date.now() - startProgress * durationMs;

      silentTimerRef.current = window.setInterval(() => {
        const pct = Math.min(1, (Date.now() - startedAt) / durationMs);
        setSceneProgress(pct);
        if (pct >= 1) {
          if (silentTimerRef.current !== null) {
            window.clearInterval(silentTimerRef.current);
            silentTimerRef.current = null;
          }
          sceneAdvanceTimerRef.current = window.setTimeout(() => advanceRef.current(), 220);
        }
      }, 90);

      return () => {
        if (silentTimerRef.current !== null) {
          window.clearInterval(silentTimerRef.current);
          silentTimerRef.current = null;
        }
        if (sceneAdvanceTimerRef.current !== null) {
          window.clearTimeout(sceneAdvanceTimerRef.current);
          sceneAdvanceTimerRef.current = null;
        }
      };
    }

    const sceneVoiceKey = `${activeEpisode.id}|${activeScene.id}|${selectedVoice}`;
    let cancelled = false;

    const attachAudioListeners = (audio: HTMLAudioElement) => {
      audio.ontimeupdate = () => {
        if (cancelled) return;
        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          setSceneProgress(Math.min(1, audio.currentTime / audio.duration));
        }
      };
      audio.onloadedmetadata = () => {
        if (cancelled) return;
        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          setSceneDurations((prev) => ({
            ...prev,
            [activeScene.id]: audio.duration,
          }));
        }
      };
      audio.onended = () => {
        if (cancelled) return;
        setSceneProgress(1);
        sceneAdvanceTimerRef.current = window.setTimeout(() => advanceRef.current(), 320);
      };
    };

    if (
      audioRef.current &&
      loadedSceneKeyRef.current === sceneVoiceKey &&
      audioRef.current.src &&
      audioRef.current.currentTime > 0 &&
      !audioRef.current.ended
    ) {
      const audio = audioRef.current;
      audio.playbackRate = playbackRateRef.current;
      audio.preservesPitch = true;
      attachAudioListeners(audio);
      audio.play().catch(() => {});
      return () => {
        cancelled = true;
        if (sceneAdvanceTimerRef.current !== null) {
          window.clearTimeout(sceneAdvanceTimerRef.current);
          sceneAdvanceTimerRef.current = null;
        }
      };
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setIsBuffering(true);
    setVoiceNotice(null);

    fetchNaturalNarration({
      text: activeScene.narration,
      voice: selectedVoice,
      mode: 'video',
      subject: subjectName,
      signal: controller.signal,
    })
      .then(({ audioUrl, spokenText }) => {
        if (cancelled) return;
        setIsBuffering(false);
        setSyncedScripts((prev) =>
          prev[activeScene.id] === spokenText ? prev : { ...prev, [activeScene.id]: spokenText }
        );

        if (!audioRef.current) {
          audioRef.current = new Audio();
        }
        const audio = audioRef.current;
        audio.pause();
        audio.src = audioUrl;
        audio.currentTime = 0;
        audio.playbackRate = playbackRateRef.current;
        audio.preservesPitch = true;
        loadedSceneKeyRef.current = sceneVoiceKey;
        attachAudioListeners(audio);

        return audio.play();
      })
      .catch((err) => {
        if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) return;
        setIsBuffering(false);
        setVoiceNotice('Using device voice fallback while studio voice reconnects.');
        fallbackCancelRef.current = speakFallbackSmoothly({
          text: activeScene.narration,
          rate: playbackRateRef.current,
          onProgress: (pct) => {
            if (!cancelled) setSceneProgress(pct);
          },
          onEnd: () => {
            if (!cancelled) {
              sceneAdvanceTimerRef.current = window.setTimeout(() => advanceRef.current(), 280);
            }
          },
        });
      });

    return () => {
      cancelled = true;
      controller.abort();
      if (sceneAdvanceTimerRef.current !== null) {
        window.clearTimeout(sceneAdvanceTimerRef.current);
        sceneAdvanceTimerRef.current = null;
      }
      if (fallbackCancelRef.current) {
        fallbackCancelRef.current();
        fallbackCancelRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, episodeIdx, sceneIdx, voiceEnabled, selectedVoice, activeScene, activeEpisode.id, subjectName]);

  const selectEpisode = (idx: number) => {
    stopAllPlayback(true);
    setEpisodeIdx(idx);
    setSceneIdx(0);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const jumpToScene = (idx: number) => {
    stopAllPlayback(true);
    setSceneIdx(idx);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (!isPlaying && sceneIdx === activeEpisode.scenes.length - 1 && sceneProgress >= 0.99) {
      stopAllPlayback(true);
      setSceneIdx(0);
      setSceneProgress(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleVoiceChange = (nextVoice: NaturalVoiceId) => {
    savePreferredVoice(nextVoice);
    const wasPlaying = isPlaying;
    stopAllPlayback(true);
    setSelectedVoice(nextVoice);
    setSceneProgress(0);
    if (wasPlaying) {
      setIsPlaying(true);
    }
  };

  const getSceneDuration = useCallback(
    (sc: VideoScene) => sceneDurations[sc.id] ?? sc.durationSec,
    [sceneDurations]
  );

  const episodeTotalSec = useMemo(
    () => activeEpisode.scenes.reduce((sum, sc) => sum + getSceneDuration(sc), 0),
    [activeEpisode.scenes, getSceneDuration]
  );

  const elapsedTotalSec = useMemo(() => {
    let before = 0;
    for (let i = 0; i < sceneIdx; i++) {
      before += getSceneDuration(activeEpisode.scenes[i]);
    }
    return before + getSceneDuration(activeScene) * sceneProgress;
  }, [activeEpisode.scenes, sceneIdx, activeScene, sceneProgress, getSceneDuration]);

  // Progressive visual spotlight index for multi-item scenes (mechanism stages, terms, bullets)
  const highlightedMechanismIdx =
    activeScene.mechanismStages && activeScene.mechanismStages.length > 0
      ? Math.min(
          activeScene.mechanismStages.length - 1,
          Math.floor(sceneProgress * activeScene.mechanismStages.length)
        )
      : 0;

  const highlightedTermIdx =
    activeScene.termItems && activeScene.termItems.length > 0
      ? Math.min(
          activeScene.termItems.length - 1,
          Math.floor(sceneProgress * activeScene.termItems.length)
        )
      : 0;

  const channels = SUBJECT_VIDEO_CHANNELS[subjectId] ?? [
    { name: 'IB Diploma Study Videos', focus: 'Syllabus topic walkthroughs & past-paper solutions', queryPrefix: `IB ${subjectName}` },
  ];

  return (
    <div className="space-y-6 animate-bite-reveal">
      {/* Editorial Header */}
      <div className="pb-4 border-b border-slate-200/90 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
            <span className={`font-semibold ${theme.textAccent}`}>Studio Video Explainers</span>
            <span aria-hidden="true">·</span>
            <span>
              {subjectName} ({level})
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{unitCode}</span>
            <span aria-hidden="true">·</span>
            <span>{episodes.length} episodes</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
            {lesson.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Visual motion explainers for {parentSubtopicTitle}, narrated with a warm human tutor
            voice, progressive visual cues, and live captions.
          </p>
        </div>

        {speechLang && (
          <button
            type="button"
            onClick={() =>
              speakTargetLanguage(
                lesson.keyDefinitions[0]?.term ?? lesson.title,
                speechLang,
                false
              )
            }
            className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
            Hear Native Accent
          </button>
        )}
      </div>

      {/* Main Cinema Stage + Curated Playlist Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 cols: Bespoke 16:9 Cinema Broadcast Stage */}
        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-2xl overflow-hidden bg-[#0A0D14] text-white shadow-[0_22px_50px_-18px_rgba(15,23,42,0.55)] ring-1 ring-slate-900/15">
            {/* Widescreen 16:9 Broadcast Stage */}
            <div
              className="relative aspect-video p-5 sm:p-8 flex flex-col justify-between overflow-hidden"
              style={{
                background: `radial-gradient(ellipse 80% 70% at 15% 10%, ${theme.accentHex}29, transparent 58%), radial-gradient(ellipse 65% 65% at 88% 92%, ${theme.accentHex}1c, transparent 60%), linear-gradient(160deg, #0b0e17 0%, #111625 55%, #0c101b 100%)`,
              }}
            >
              {/* Subtle Architectural Drafting Grid Backdrop */}
              <svg
                className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.06]"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id={`studio-grid-${lesson.id}`}
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 36 0 L 0 0 0 36"
                      fill="none"
                      stroke="white"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#studio-grid-${lesson.id})`} />
              </svg>

              {/* Top Broadcast Masthead */}
              <div className="relative z-10 flex items-center justify-between gap-3 text-[11px] sm:text-xs text-slate-300/90">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-1.5 h-4 rounded-full shrink-0"
                    style={{ backgroundColor: theme.accentHex }}
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-white/95 truncate">
                    {activeEpisode.number}. {activeEpisode.title}
                  </span>
                </div>
                <span className="font-mono tabular-nums shrink-0 text-slate-300">
                  0{sceneIdx + 1} / 0{activeEpisode.scenes.length} · {activeScene.chapterTitle}
                </span>
              </div>

              {/* Bespoke Scene-Specific Visual Canvas */}
              <div
                key={activeScene.id}
                className="relative z-10 my-auto py-2 sm:py-3 animate-stage-scene w-full"
              >
                {/* INTRO SCENE */}
                {activeScene.visualKind === 'intro' && (
                  <div className="space-y-4 max-w-2xl">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-slate-300 tracking-wide">
                        {activeScene.subline}
                      </p>
                      <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                        {activeScene.headline}
                      </h2>
                    </div>
                    <div
                      className="h-px w-16"
                      style={{ backgroundColor: `${theme.accentHex}cc` }}
                    />
                    {activeScene.bullets && activeScene.bullets.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                        {activeScene.bullets.map((b, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-xl bg-white/[0.045] border border-white/10 backdrop-blur-xs space-y-1"
                          >
                            <span
                              className="font-mono text-[11px] font-bold tabular-nums"
                              style={{ color: theme.accentHex }}
                            >
                              0{i + 1}
                            </span>
                            <p className="text-[11px] sm:text-xs text-slate-100 leading-snug line-clamp-3">
                              {b}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ANALOGY SCENE */}
                {activeScene.visualKind === 'analogy' &&
                  activeScene.pairLeft &&
                  activeScene.pairRight && (
                    <div className="space-y-3.5">
                      <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
                        {activeScene.headline}
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-11 gap-2.5 items-stretch">
                        <div className="sm:col-span-5 p-3.5 rounded-xl bg-white/[0.05] border border-white/12 space-y-1.5">
                          <p className="text-[11px] font-semibold text-slate-300">
                            {activeScene.pairLeft.title}
                          </p>
                          <p className="text-xs sm:text-[13px] text-white/95 leading-relaxed line-clamp-4">
                            {activeScene.pairLeft.body}
                          </p>
                        </div>
                        <div className="hidden sm:flex sm:col-span-1 items-center justify-center">
                          <span
                            className="w-7 h-7 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.06]"
                            style={{ color: theme.accentHex }}
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <div
                          className="sm:col-span-5 p-3.5 rounded-xl border space-y-1.5"
                          style={{
                            backgroundColor: `${theme.accentHex}1a`,
                            borderColor: `${theme.accentHex}55`,
                          }}
                        >
                          <p className="text-[11px] font-semibold text-white/85">
                            {activeScene.pairRight.title}
                          </p>
                          <p className="text-xs sm:text-[13px] text-white leading-relaxed line-clamp-4">
                            {activeScene.pairRight.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                {/* MECHANISM 3-STAGE FLOW SCENE */}
                {activeScene.visualKind === 'mechanism' && activeScene.mechanismStages && (
                  <div className="space-y-3.5">
                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
                      {activeScene.headline}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {activeScene.mechanismStages.map((stage, idx) => {
                        const isFocus = isPlaying && idx === highlightedMechanismIdx;
                        return (
                          <div
                            key={stage.phase}
                            className={`p-3.5 rounded-xl border transition-all duration-300 space-y-1.5 ${
                              isFocus
                                ? 'bg-white/[0.09] border-white/30 scale-[1.01]'
                                : 'bg-white/[0.035] border-white/10 opacity-85'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="font-mono text-[11px] font-bold tabular-nums"
                                style={{ color: isFocus ? '#ffffff' : theme.accentHex }}
                              >
                                0{idx + 1}
                              </span>
                              <span className="text-[10px] text-slate-400 truncate">
                                {stage.phase.replace(/^\d+\.\s*/, '')}
                              </span>
                            </div>
                            <p className="text-xs sm:text-[13px] font-bold text-white leading-snug line-clamp-2">
                              {stage.title}
                            </p>
                            <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-3">
                              {stage.detail}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* VOCABULARY / TERMS GRID SCENE */}
                {activeScene.visualKind === 'terms' && activeScene.termItems && (
                  <div className="space-y-3">
                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
                      {activeScene.headline}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeScene.termItems.map((item, idx) => {
                        const isFocus = isPlaying && idx === highlightedTermIdx;
                        return (
                          <div
                            key={item.term}
                            className={`p-3 rounded-xl border transition-all duration-300 space-y-1 ${
                              isFocus
                                ? 'bg-white/[0.09] border-white/30'
                                : 'bg-white/[0.04] border-white/10'
                            }`}
                          >
                            <p
                              className="text-xs sm:text-[13px] font-bold truncate"
                              style={{ color: isFocus ? '#ffffff' : '#e2e8f0' }}
                            >
                              {item.term}
                            </p>
                            <p className="text-[11px] text-slate-300 leading-snug line-clamp-2">
                              {item.definition}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* FORMULA / FRAMEWORK SPOTLIGHT SCENE */}
                {activeScene.visualKind === 'formula' && (
                  <div className="space-y-3.5 max-w-2xl">
                    <p className="text-xs font-medium text-slate-300">
                      Governing Formula &amp; Framework
                    </p>
                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
                      {activeScene.headline}
                    </h2>
                    {activeScene.codeBlock && (
                      <div
                        className="px-5 py-4 rounded-xl border font-mono text-base sm:text-xl font-semibold text-white overflow-x-auto tracking-tight"
                        style={{
                          backgroundColor: `${theme.accentHex}1a`,
                          borderColor: `${theme.accentHex}66`,
                        }}
                      >
                        {activeScene.codeBlock}
                      </div>
                    )}
                    {activeScene.subline && (
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-3">
                        {activeScene.subline}
                      </p>
                    )}
                  </div>
                )}

                {/* COMPARISON TABLE SCENE */}
                {activeScene.visualKind === 'table' &&
                  activeScene.tableHeaders &&
                  activeScene.tableRows && (
                    <div className="space-y-3">
                      <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
                        {activeScene.headline}
                      </h2>
                      <div className="overflow-x-auto rounded-xl border border-white/12 bg-white/[0.04] text-[11px] sm:text-xs">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-white/12 text-slate-200 bg-white/[0.04]">
                              {activeScene.tableHeaders.map((h) => (
                                <th key={h} className="px-3 py-2 font-semibold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/[0.08] text-slate-200">
                            {activeScene.tableRows.slice(0, 3).map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-3 py-2 align-top ${
                                      cIdx === 0 ? 'font-semibold text-white' : 'text-slate-300'
                                    }`}
                                  >
                                    <span className="line-clamp-2">{cell}</span>
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                {/* WORKED SOLUTION / APPLICATION SCENE */}
                {activeScene.visualKind === 'walkthrough' && (
                  <div className="space-y-3 max-w-2xl">
                    {activeScene.markTag && (
                      <p className="font-mono text-xs font-semibold text-emerald-300">
                        Markscheme Credit · {activeScene.markTag}
                      </p>
                    )}
                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white leading-snug">
                      {activeScene.headline}
                    </h2>
                    {activeScene.subline && (
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-3">
                        {activeScene.subline}
                      </p>
                    )}
                    {activeScene.bullets && activeScene.bullets.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {activeScene.bullets.slice(0, 4).map((b, i) => (
                          <div
                            key={i}
                            className="flex items-baseline gap-2.5 px-3 py-2 rounded-lg bg-white/[0.045] border border-white/[0.08] text-xs sm:text-[13px] text-slate-100"
                          >
                            <span
                              className="font-mono text-[11px] font-bold tabular-nums shrink-0"
                              style={{ color: theme.accentHex }}
                            >
                              0{i + 1}.
                            </span>
                            <span className="line-clamp-2">{b}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* TRAPS & BAND 7 CONTRAST SCENES */}
                {(activeScene.visualKind === 'traps' || activeScene.visualKind === 'band7') &&
                  activeScene.pairLeft &&
                  activeScene.pairRight && (
                    <div className="space-y-3.5">
                      <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
                        {activeScene.headline}
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-4 rounded-xl bg-rose-500/[0.09] border border-rose-400/25 space-y-1.5">
                          <p className="text-[11px] font-semibold text-rose-200 inline-flex items-center gap-1.5">
                            <XCircle className="w-3.5 h-3.5 text-rose-300 shrink-0" />
                            {activeScene.pairLeft.title}
                          </p>
                          <p className="text-xs sm:text-[13px] text-slate-100 leading-relaxed line-clamp-4">
                            {activeScene.pairLeft.body}
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-emerald-500/[0.09] border border-emerald-400/30 space-y-1.5">
                          <p className="text-[11px] font-semibold text-emerald-200 inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                            {activeScene.pairRight.title}
                          </p>
                          <p className="text-xs sm:text-[13px] text-white leading-relaxed line-clamp-4">
                            {activeScene.pairRight.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
              </div>

              {/* Cinema Floating Subtitle Bar */}
              {captionsOn && (
                <div className="relative z-10 mt-1 flex items-center justify-center">
                  <div className="max-w-2xl w-full px-4 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-xs sm:text-[13px] text-slate-100/95 leading-relaxed text-center flex items-center justify-center gap-2.5">
                    <span className="line-clamp-2">{liveCaptionSentence}</span>
                    {isBuffering && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-300 shrink-0">
                        <Loader2 className="w-3 h-3 animate-spin" />
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Refined Cinema Play Curtain When Idle at Frame 0 */}
              {!isPlaying && sceneProgress === 0 && sceneIdx === 0 && (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={`Play ${activeEpisode.title}`}
                  className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-black/30 to-black/15 hover:via-black/20 transition-colors flex flex-col items-center justify-center gap-3 cursor-pointer group"
                >
                  <span
                    className="w-16 h-16 rounded-full text-white shadow-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ring-4 ring-white/15"
                    style={{ backgroundColor: theme.accentHex }}
                  >
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  </span>
                  <span className="text-xs font-semibold text-white/90 tracking-wide">
                    Play Video {activeEpisode.number} · {formatTime(episodeTotalSec)}
                  </span>
                </button>
              )}
            </div>

            {/* Segmented Cinema Chapter Timeline */}
            <div className="px-4 sm:px-5 pt-3 pb-1.5 bg-[#0F1320] flex items-center gap-1.5">
              {activeEpisode.scenes.map((sc, idx) => {
                const fillPct =
                  idx < sceneIdx ? 100 : idx === sceneIdx ? Math.round(sceneProgress * 100) : 0;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    title={`Jump to ${sc.chapterTitle}`}
                    className="flex-1 py-1.5 cursor-pointer group"
                  >
                    <span className="block h-1.5 w-full rounded-full bg-white/12 overflow-hidden transition-transform group-hover:scale-y-125">
                      <span
                        className="block h-full rounded-full transition-all duration-150"
                        style={{
                          width: `${fillPct}%`,
                          backgroundColor: idx <= sceneIdx ? theme.accentHex : 'transparent',
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tactile Cinema Transport Dock */}
            <div className="px-4 sm:px-5 py-3 bg-[#0F1320] border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2.5 text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-white font-semibold cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap"
                  style={{ backgroundColor: theme.accentHex }}
                >
                  {isBuffering ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                  {isBuffering ? 'Loading' : isPlaying ? 'Pause' : 'Play'}
                </button>

                <button
                  type="button"
                  onClick={() => jumpToScene(Math.max(0, sceneIdx - 1))}
                  disabled={sceneIdx === 0}
                  aria-label="Previous chapter"
                  className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 disabled:opacity-30 cursor-pointer transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    jumpToScene(Math.min(activeEpisode.scenes.length - 1, sceneIdx + 1))
                  }
                  disabled={sceneIdx >= activeEpisode.scenes.length - 1}
                  aria-label="Next chapter"
                  className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 disabled:opacity-30 cursor-pointer transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopAllPlayback(true);
                    setSceneIdx(0);
                    setSceneProgress(0);
                    setIsPlaying(true);
                  }}
                  aria-label="Restart video"
                  className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <span className="ml-1.5 font-mono text-[11px] text-slate-400 tabular-nums">
                  {formatTime(elapsedTotalSec)} / {formatTime(episodeTotalSec)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-slate-200 cursor-pointer hover:bg-white/10 transition-colors">
                  <Mic className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                  <span className="sr-only">Choose narrator voice</span>
                  <select
                    value={selectedVoice}
                    onChange={(e) => handleVoiceChange(e.target.value as NaturalVoiceId)}
                    className="bg-transparent text-xs font-medium text-slate-100 focus:outline-none cursor-pointer"
                  >
                    {NATURAL_VOICE_OPTIONS.map((v) => (
                      <option key={v.id} value={v.id} className="bg-slate-900 text-white">
                        {v.label}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={() => setVoiceEnabled((prev) => !prev)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium cursor-pointer border transition-colors ${
                    voiceEnabled
                      ? 'bg-white/[0.06] border-white/10 text-white hover:bg-white/10'
                      : 'bg-transparent border-white/[0.06] text-slate-400'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  {voiceEnabled ? 'Audio' : 'Muted'}
                </button>

                <button
                  type="button"
                  onClick={() => setCaptionsOn((prev) => !prev)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium cursor-pointer border transition-colors ${
                    captionsOn
                      ? 'bg-white/[0.08] border-white/15 text-white'
                      : 'bg-transparent border-white/[0.06] text-slate-400'
                  }`}
                >
                  <Subtitles className="w-3.5 h-3.5" />
                  CC
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const speeds = [0.85, 1, 1.15, 1.3];
                    const next = speeds[(speeds.indexOf(playbackRate) + 1) % speeds.length];
                    setPlaybackRate(next);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-slate-100 font-mono font-semibold tabular-nums hover:bg-white/10 cursor-pointer transition-colors"
                >
                  {playbackRate}×
                </button>
              </div>
            </div>

            {voiceNotice && (
              <div className="px-5 py-2 bg-[#0F1320] border-t border-white/[0.06] text-[11px] text-amber-300">
                {voiceNotice}
              </div>
            )}
          </div>

          {/* Editorial Synced Transcript */}
          <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50/70 border-b border-slate-200/80 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">
                Interactive Transcript · {activeEpisode.title}
              </span>
              <span className="text-slate-500">Click any chapter to jump</span>
            </div>
            <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
              {activeEpisode.scenes.map((sc, idx) => {
                const isActive = idx === sceneIdx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    className={`w-full text-left px-5 py-3.5 transition-colors flex items-start gap-3.5 cursor-pointer ${
                      isActive ? 'bg-slate-50' : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <span
                      className="font-mono text-xs font-bold tabular-nums shrink-0 mt-0.5"
                      style={{ color: isActive ? theme.accentHex : '#94a3b8' }}
                    >
                      0{idx + 1}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p
                          className={`text-xs font-bold ${
                            isActive ? 'text-slate-950' : 'text-slate-800'
                          }`}
                        >
                          {sc.chapterTitle}
                        </p>
                        <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                          {formatTime(getSceneDuration(sc))}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        {sc.narration}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 4 cols: Curated Playlist With Mini Frame Previews + Recommended IB Channels */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
            <div className="px-4 py-3.5 bg-slate-50/70 border-b border-slate-200/80 flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-900 inline-flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5" style={{ color: theme.accentHex }} />
                Course Playlist ({episodes.length})
              </h2>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {formatTime(episodes.reduce((a, b) => a + b.totalDurationSec, 0))} total
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {episodes.map((ep, idx) => {
                const isCurrent = idx === episodeIdx;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => selectEpisode(idx)}
                    className={`w-full text-left p-3.5 transition-colors flex items-start gap-3 cursor-pointer ${
                      isCurrent ? 'bg-slate-50' : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <EpisodeThumbnail
                      motif={ep.visualMotif}
                      number={ep.number}
                      accentHex={theme.accentHex}
                      active={isCurrent}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-bold text-slate-900 leading-snug">{ep.title}</p>
                        <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                          {formatTime(ep.totalDurationSec)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug line-clamp-2">
                        {ep.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curated External IB Video Channels */}
          <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
            <div className="px-4 py-3.5 bg-slate-50/70 border-b border-slate-200/80">
              <h2 className="text-xs font-bold text-slate-900">
                Recommended IB YouTube Channels
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Direct search for &ldquo;{lesson.title}&rdquo;
              </p>
            </div>
            <div className="divide-y divide-slate-100">
              {channels.map((ch) => {
                const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
                  `${ch.queryPrefix} ${lesson.title}`
                )}`;
                return (
                  <a
                    key={ch.name}
                    href={searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 hover:bg-slate-50 transition-colors flex items-start justify-between gap-2.5 group"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        {ch.name}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{ch.focus}</p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 shrink-0 mt-0.5 transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500">
          Finished watching? Lock in what you just heard before it fades.
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {onOpenBlurting && (
            <button
              type="button"
              onClick={onOpenBlurting}
              className="dojo-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
            >
              Blurt From Memory
            </button>
          )}
          {onStartQuiz && (
            <button
              type="button"
              onClick={onStartQuiz}
              className="dojo-btn-primary px-4 py-2 text-xs whitespace-nowrap"
            >
              Try Practice Questions
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

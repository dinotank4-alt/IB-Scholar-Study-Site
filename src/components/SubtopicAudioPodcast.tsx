import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Headphones,
  Loader2,
  Mic,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Volume2,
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

interface SubtopicAudioPodcastProps {
  subjectId: string;
  subjectName: string;
  level: 'HL' | 'SL';
  unitCode: string;
  parentSubtopicTitle: string;
  lesson: NestedMicroLesson;
  onOpenBlurting?: () => void;
  onStartQuiz?: () => void;
}

interface PodcastChapter {
  id: string;
  indexLabel: string;
  title: string;
  estimatedSec: number;
  script: string;
  keyLine: string;
}

// Sculpted acoustic waveform profile (44 bars) for tactile audio scrubbing
const WAVEFORM_BARS = [
  28, 42, 60, 48, 76, 88, 54, 40, 68, 92, 74, 52, 36, 62, 84, 96, 70, 50, 64, 86,
  78, 44, 58, 90, 82, 66, 46, 72, 94, 60, 48, 76, 88, 64, 42, 56, 80, 70, 52, 68,
  58, 44, 36, 28,
];

function formatDuration(sec: number): string {
  const safe = Number.isFinite(sec) && sec > 0 ? sec : 0;
  const m = Math.floor(safe / 60);
  const s = Math.floor(safe % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function estimatePodcastSeconds(script: string): number {
  const words = script.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(14, Math.round(words / 2.33));
}

export function SubtopicAudioPodcast({
  subjectId,
  subjectName,
  level,
  unitCode,
  parentSubtopicTitle,
  lesson,
  onOpenBlurting,
  onStartQuiz,
}: SubtopicAudioPodcastProps) {
  const theme = getSubjectTheme(subjectId);
  const speechLang = getSpeechLangForTopic(lesson.topicId);

  const chapters: PodcastChapter[] = useMemo(() => {
    const ch1Script = polishForSpokenFlow(
      `Welcome back to your IB ${subjectName} ${level} audio guide. Today we’re unpacking ${cleanSpokenClause(
        lesson.title
      )} inside ${cleanSpokenClause(
        parentSubtopicTitle
      )}. At its heart, ${lowerClauseStart(
        lesson.plainRecap.inOneSentence
      )}. To make this feel intuitive right away, picture ${lowerClauseStart(
        lesson.everydayAnalogy.title
      )}. ${polishForSpokenFlow(
        lesson.everydayAnalogy.scenario
      )} Bringing that straight back to the IB syllabus, ${lowerClauseStart(
        lesson.everydayAnalogy.connection
      )}. Now that the big picture makes sense, let’s trace how it works in detail.`
    );

    const chainFlow = lesson.mechanismChain
      .map((st, idx) => {
        const connector =
          idx === 0
            ? `It begins with ${lowerClauseStart(st.title)}.`
            : idx === 1
            ? `From there, we move into ${lowerClauseStart(st.title)}.`
            : `And that naturally leads to ${lowerClauseStart(st.title)}.`;
        return `${connector} ${polishForSpokenFlow(st.detail)}`;
      })
      .join(' ');

    const ch2Script = polishForSpokenFlow(
      `Let’s zoom in on the logic behind ${cleanSpokenClause(
        lesson.title
      )}. ${polishForSpokenFlow(
        lesson.coreExplanation
      )} When you explain this on an exam, walk through it as one connected three-part progression. ${chainFlow} If you hold onto just one guiding idea from this section, remember that ${lowerClauseStart(
        lesson.plainRecap.mainRuleOrIdea
      )}.`
    );

    const defsFlow = lesson.keyDefinitions
      .slice(0, 4)
      .map((d, idx) => {
        const defClean = lowerClauseStart(d.definition);
        if (idx === 0) return `First, ${cleanSpokenClause(d.term)} means ${defClean}.`;
        if (idx === 1) return `Right alongside it, ${cleanSpokenClause(d.term)} describes ${defClean}.`;
        if (idx === 2) return `Next, ${cleanSpokenClause(d.term)} refers to ${defClean}.`;
        return `And finally, ${cleanSpokenClause(d.term)} is ${defClean}.`;
      })
      .join(' ');

    const rulesFlow = lesson.formulasOrFrameworks
      .slice(0, 3)
      .map((f, idx) => {
        const lead =
          idx === 0
            ? `In your exam toolkit, keep ${cleanSpokenClause(f.label)} close at hand.`
            : `You’ll also want ${cleanSpokenClause(f.label)} ready.`;
        return `${lead} ${polishForSpokenFlow(f.note)}`;
      })
      .join(' ');

    const ch3Script = polishForSpokenFlow(
      `Now let’s lock in the exact vocabulary and frameworks examiners expect to see. ${defsFlow} ${rulesFlow}`
    );

    const stepsFlow = lesson.miniWorkedApplication.steps
      .map((st, idx) => {
        const lead =
          idx === 0
            ? 'First,'
            : idx === 1
            ? 'Next,'
            : idx === 2
            ? 'Then,'
            : 'Finally,';
        return `${lead} ${lowerClauseStart(st)}.`;
      })
      .join(' ');

    const cleanPrompt = lesson.miniWorkedApplication.prompt.replace(
      /^Mini Practice Before the Full Walkthrough:\s*/i,
      ''
    );

    const ch4Script = polishForSpokenFlow(
      `Let’s hear how this plays out on ${cleanSpokenClause(
        lesson.examBlueprint.papers
      )}. Imagine opening your paper and being asked to ${lowerClauseStart(
        cleanPrompt
      )}. Walk through it steadily step by step. ${stepsFlow} Bringing those pieces together lands cleanly on our conclusion: ${lowerClauseStart(
        lesson.miniWorkedApplication.conclusion
      )}.`
    );

    const trapsFlow = lesson.commonMistakes
      .slice(0, 2)
      .map((m, idx) => {
        const lead =
          idx === 0
            ? 'First, watch out for this common slip:'
            : 'And here is a second trap worth avoiding:';
        return `${lead} ${lowerClauseStart(m.mistake)}. Instead, earn full credit like this: ${lowerClauseStart(
          m.correction
        )}.`;
      })
      .join(' ');

    const ch5Script = polishForSpokenFlow(
      `Before we wrap up, let’s protect your marks from the easiest mistakes students make. ${trapsFlow} Finally, listen to the difference between an average Band 4 response and a sharp Band 7 response. A vague Band 4 answer tends to say: ${cleanSpokenClause(
        lesson.band7Contrast.weak
      )}. Now hear how much stronger a Band 7 answer sounds: ${cleanSpokenClause(
        lesson.band7Contrast.band7
      )}. Great work revising today. Whenever you’re ready, test what stuck with a quick blurt or a few exam questions.`
    );

    const list: PodcastChapter[] = [
      {
        id: 'ch-1',
        indexLabel: '01',
        title: 'Big Picture & Everyday Analogy',
        estimatedSec: estimatePodcastSeconds(ch1Script),
        keyLine: lesson.plainRecap.inOneSentence,
        script: ch1Script,
      },
      {
        id: 'ch-2',
        indexLabel: '02',
        title: 'Deep Dive: Cause, Mechanism & Outcome',
        estimatedSec: estimatePodcastSeconds(ch2Script),
        keyLine: lesson.plainRecap.mainRuleOrIdea,
        script: ch2Script,
      },
      {
        id: 'ch-3',
        indexLabel: '03',
        title: speechLang ? 'Vocabulary & Grammar Frames' : 'Key Definitions & Formulas',
        estimatedSec: estimatePodcastSeconds(ch3Script),
        keyLine: lesson.formulasOrFrameworks[0]?.expression ?? lesson.plainRecap.keyTermToRemember,
        script: ch3Script,
      },
      {
        id: 'ch-4',
        indexLabel: '04',
        title: 'Worked Exam Walkthrough',
        estimatedSec: estimatePodcastSeconds(ch4Script),
        keyLine: lesson.miniWorkedApplication.conclusion,
        script: ch4Script,
      },
      {
        id: 'ch-5',
        indexLabel: '05',
        title: 'Examiner Traps & Band 7 Upgrade',
        estimatedSec: estimatePodcastSeconds(ch5Script),
        keyLine: lesson.band7Contrast.band7,
        script: ch5Script,
      },
    ];
    return list;
  }, [subjectName, level, parentSubtopicTitle, lesson, speechLang]);

  const [chapterIdx, setChapterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [rate, setRate] = useState<number>(1);
  const [loopChapter, setLoopChapter] = useState<boolean>(false);
  const [selectedVoice, setSelectedVoice] = useState<NaturalVoiceId>(() => loadSavedVoice());
  const [progress, setProgress] = useState<number>(0);
  const [chapterDurations, setChapterDurations] = useState<Record<string, number>>({});
  const [syncedScripts, setSyncedScripts] = useState<Record<string, string>>({});
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedChapterKeyRef = useRef<string>('');
  const abortRef = useRef<AbortController | null>(null);
  const fallbackCancelRef = useRef<(() => void) | null>(null);
  const advanceTimeoutRef = useRef<number | null>(null);
  const rateRef = useRef<number>(rate);
  rateRef.current = rate;
  const loopRef = useRef<boolean>(loopChapter);
  loopRef.current = loopChapter;

  const activeChapter = chapters[chapterIdx] ?? chapters[0];
  const activeSpokenScript = syncedScripts[activeChapter.id] ?? activeChapter.script;
  const activeSentences = useMemo(
    () => splitSpokenSentences(activeSpokenScript),
    [activeSpokenScript]
  );
  const activeSentenceIdx = getActiveSentenceIndex(activeSentences, progress);
  const selectedVoiceMeta =
    NATURAL_VOICE_OPTIONS.find((v) => v.id === selectedVoice) ?? NATURAL_VOICE_OPTIONS[0];

  const stopAllAudio = useCallback((resetSource = false) => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (advanceTimeoutRef.current !== null) {
      window.clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
    if (fallbackCancelRef.current) {
      fallbackCancelRef.current();
      fallbackCancelRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      if (resetSource) {
        audioRef.current.currentTime = 0;
        loadedChapterKeyRef.current = '';
      }
    }
    setIsBuffering(false);
  }, []);

  const handleChapterComplete = useCallback(() => {
    if (loopRef.current) {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
      setProgress(0);
    } else if (chapterIdx < chapters.length - 1) {
      loadedChapterKeyRef.current = '';
      setChapterIdx((c) => c + 1);
      setProgress(0);
    } else {
      setIsPlaying(false);
      setProgress(1);
    }
  }, [chapterIdx, chapters.length]);

  const completeRef = useRef(handleChapterComplete);
  completeRef.current = handleChapterComplete;

  useEffect(() => {
    stopAllAudio(true);
    setChapterIdx(0);
    setIsPlaying(false);
    setProgress(0);
    setSyncedScripts({});
    setVoiceNotice(null);
  }, [lesson.id, stopAllAudio]);

  useEffect(() => {
    return () => {
      stopAllAudio(true);
    };
  }, [stopAllAudio]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
      audioRef.current.preservesPitch = true;
    }
  }, [rate]);

  // Gently warm the active chapter on mount so pressing Play starts smoothly
  useEffect(() => {
    const warmTimer = window.setTimeout(() => {
      prefetchNaturalNarration({
        text: activeChapter.script,
        voice: selectedVoice,
        mode: 'podcast',
        subject: subjectName,
      });
    }, 450);
    return () => window.clearTimeout(warmTimer);
  }, [activeChapter.script, selectedVoice, subjectName]);

  // Prefetch the next chapter in the background while playing
  useEffect(() => {
    if (!isPlaying) return;
    const nextChapter = chapters[chapterIdx + 1];
    if (!nextChapter) return;
    prefetchNaturalNarration({
      text: nextChapter.script,
      voice: selectedVoice,
      mode: 'podcast',
      subject: subjectName,
    });
  }, [isPlaying, chapterIdx, chapters, selectedVoice, subjectName]);

  useEffect(() => {
    if (!isPlaying) {
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }
      if (advanceTimeoutRef.current !== null) {
        window.clearTimeout(advanceTimeoutRef.current);
        advanceTimeoutRef.current = null;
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

    const chapterVoiceKey = `${lesson.id}|${activeChapter.id}|${selectedVoice}`;
    let cancelled = false;

    const attachAudioListeners = (audio: HTMLAudioElement) => {
      audio.ontimeupdate = () => {
        if (cancelled) return;
        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          setProgress(Math.min(1, audio.currentTime / audio.duration));
        }
      };
      audio.onloadedmetadata = () => {
        if (cancelled) return;
        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          setChapterDurations((prev) => ({
            ...prev,
            [activeChapter.id]: audio.duration,
          }));
        }
      };
      audio.onended = () => {
        if (cancelled) return;
        setProgress(1);
        advanceTimeoutRef.current = window.setTimeout(() => completeRef.current(), 380);
      };
    };

    if (
      audioRef.current &&
      loadedChapterKeyRef.current === chapterVoiceKey &&
      audioRef.current.src &&
      audioRef.current.currentTime > 0 &&
      !audioRef.current.ended
    ) {
      const audio = audioRef.current;
      audio.playbackRate = rateRef.current;
      audio.preservesPitch = true;
      attachAudioListeners(audio);
      audio.play().catch(() => {});
      return () => {
        cancelled = true;
        if (advanceTimeoutRef.current !== null) {
          window.clearTimeout(advanceTimeoutRef.current);
          advanceTimeoutRef.current = null;
        }
      };
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setIsBuffering(true);
    setVoiceNotice(null);

    fetchNaturalNarration({
      text: activeChapter.script,
      voice: selectedVoice,
      mode: 'podcast',
      subject: subjectName,
      signal: controller.signal,
    })
      .then(({ audioUrl, spokenText }) => {
        if (cancelled) return;
        setIsBuffering(false);
        setSyncedScripts((prev) =>
          prev[activeChapter.id] === spokenText ? prev : { ...prev, [activeChapter.id]: spokenText }
        );

        if (!audioRef.current) {
          audioRef.current = new Audio();
        }
        const audio = audioRef.current;
        audio.pause();
        audio.src = audioUrl;
        audio.currentTime = 0;
        audio.playbackRate = rateRef.current;
        audio.preservesPitch = true;
        loadedChapterKeyRef.current = chapterVoiceKey;
        attachAudioListeners(audio);

        return audio.play();
      })
      .catch((err) => {
        if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) return;
        setIsBuffering(false);
        setVoiceNotice('Using device voice fallback while studio voice reconnects.');
        fallbackCancelRef.current = speakFallbackSmoothly({
          text: activeChapter.script,
          rate: rateRef.current,
          onProgress: (pct) => {
            if (!cancelled) setProgress(pct);
          },
          onEnd: () => {
            if (!cancelled) {
              advanceTimeoutRef.current = window.setTimeout(() => completeRef.current(), 320);
            }
          },
        });
      });

    return () => {
      cancelled = true;
      controller.abort();
      if (advanceTimeoutRef.current !== null) {
        window.clearTimeout(advanceTimeoutRef.current);
        advanceTimeoutRef.current = null;
      }
      if (fallbackCancelRef.current) {
        fallbackCancelRef.current();
        fallbackCancelRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, chapterIdx, selectedVoice, activeChapter, lesson.id, subjectName]);

  const handleVoiceChange = (nextVoice: NaturalVoiceId) => {
    savePreferredVoice(nextVoice);
    const wasPlaying = isPlaying;
    stopAllAudio(true);
    setSelectedVoice(nextVoice);
    setProgress(0);
    if (wasPlaying) {
      setIsPlaying(true);
    }
  };

  const handleScrub = (pct: number) => {
    const clamped = Math.max(0, Math.min(0.99, pct));
    setProgress(clamped);
    if (audioRef.current && audioRef.current.duration && Number.isFinite(audioRef.current.duration)) {
      audioRef.current.currentTime = clamped * audioRef.current.duration;
    }
  };

  const handleTogglePlay = () => {
    if (!isPlaying && chapterIdx === chapters.length - 1 && progress >= 0.99) {
      stopAllAudio(true);
      setChapterIdx(0);
      setProgress(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const activeDurationSec = chapterDurations[activeChapter.id] ?? activeChapter.estimatedSec;
  const totalSec = chapters.reduce((s, c) => s + (chapterDurations[c.id] ?? c.estimatedSec), 0);

  return (
    <div className="space-y-6 animate-bite-reveal">
      {/* Editorial Header */}
      <div className="pb-4 border-b border-slate-200/90 space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
          <span className={`font-semibold ${theme.textAccent}`}>Audio Podcast Studio</span>
          <span aria-hidden="true">·</span>
          <span>
            {subjectName} ({level})
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{unitCode}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{formatDuration(totalSec)} full episode</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
          Listen &amp; Learn: {lesson.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Warm, human-voiced study briefing for {parentSubtopicTitle} — crafted with natural
          conversational pacing, acoustic waveform scrubbing, and live synchronized script.
        </p>
      </div>

      {/* Bespoke Hi-Fi Studio Podcast Deck */}
      <div
        className="rounded-2xl overflow-hidden text-white shadow-[0_22px_50px_-18px_rgba(15,23,42,0.5)] ring-1 ring-slate-900/15"
        style={{
          background: `radial-gradient(ellipse 75% 85% at 0% 0%, ${theme.accentHex}38, transparent 58%), radial-gradient(ellipse 65% 75% at 100% 100%, ${theme.accentHex}22, transparent 60%), linear-gradient(155deg, #0c0f1a 0%, #141928 55%, #0d111d 100%)`,
        }}
      >
        <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Square Boutique Podcast Cover Art */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div
              className="relative w-44 h-44 sm:w-48 sm:h-48 md:w-full md:max-w-[210px] aspect-square rounded-2xl overflow-hidden p-4 flex flex-col justify-between border border-white/15 shadow-2xl"
              style={{
                background: `radial-gradient(circle at 22% 18%, ${theme.accentHex}aa 0%, ${theme.accentHex}33 46%, #0b0e18 100%)`,
              }}
            >
              {/* Concentric Acoustic Art Lines */}
              <svg
                viewBox="0 0 200 200"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
                aria-hidden="true"
              >
                <circle cx="152" cy="54" r="34" fill="none" stroke="white" strokeWidth="0.9" />
                <circle cx="152" cy="54" r="56" fill="none" stroke="white" strokeWidth="0.7" strokeDasharray="3 4" />
                <circle cx="152" cy="54" r="78" fill="none" stroke="white" strokeWidth="0.6" />
                <circle cx="152" cy="54" r="102" fill="none" stroke="white" strokeWidth="0.5" opacity="0.5" />
              </svg>

              <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-white/85">
                <span className="font-semibold tracking-tight">{unitCode}</span>
                <span>{level}</span>
              </div>

              <div className="relative z-10 space-y-1.5">
                <div className="w-8 h-8 rounded-xl bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center">
                  <Headphones className="w-4 h-4 text-white" />
                </div>
                <p className="text-[11px] font-medium text-white/80 truncate">{subjectName}</p>
                <p className="font-display text-sm sm:text-[15px] font-bold text-white leading-snug line-clamp-2">
                  {lesson.title}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Now Playing Readout, Interactive Waveform Scrubber & Transport */}
          <div className="md:col-span-8 space-y-5 min-w-0">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-300">
                <span className="font-mono font-semibold tabular-nums" style={{ color: theme.accentHex }}>
                  Chapter {activeChapter.indexLabel} / 0{chapters.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>Host: {selectedVoiceMeta.label}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">
                {activeChapter.title}
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed line-clamp-2">
                {activeChapter.keyLine}
              </p>
            </div>

            {/* Interactive 44-Bar Acoustic Waveform Scrubber */}
            <div className="space-y-2">
              <div
                role="slider"
                tabIndex={0}
                aria-label="Chapter audio waveform scrubber"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  if (rect.width > 0) {
                    handleScrub((e.clientX - rect.left) / rect.width);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') handleScrub(progress + 0.08);
                  if (e.key === 'ArrowLeft') handleScrub(progress - 0.08);
                }}
                className="h-12 flex items-center gap-[3px] cursor-pointer group select-none"
              >
                {WAVEFORM_BARS.map((heightPct, idx) => {
                  const barFraction = (idx + 0.5) / WAVEFORM_BARS.length;
                  const isPlayed = barFraction <= progress;
                  const isCurrentBar =
                    isPlaying &&
                    !isBuffering &&
                    Math.abs(barFraction - progress) < 0.06;
                  return (
                    <span
                      key={idx}
                      className={`flex-1 rounded-full transition-colors duration-150 ${
                        isCurrentBar ? 'animate-audio-bar' : ''
                      }`}
                      style={{
                        height: `${heightPct}%`,
                        backgroundColor: isPlayed ? theme.accentHex : 'rgba(255,255,255,0.18)',
                        animationDelay: `${(idx % 5) * 110}ms`,
                      }}
                    />
                  );
                })}
              </div>

              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                <span>{formatDuration(activeDurationSec * progress)}</span>
                <span>{formatDuration(activeDurationSec)}</span>
              </div>
            </div>

            {/* Hi-Fi Transport & Voice Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    stopAllAudio(true);
                    setChapterIdx((c) => Math.max(0, c - 1));
                    setProgress(0);
                  }}
                  disabled={chapterIdx === 0}
                  aria-label="Previous chapter"
                  className="p-2.5 rounded-xl bg-white/[0.07] hover:bg-white/15 border border-white/10 disabled:opacity-30 text-slate-100 cursor-pointer transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold cursor-pointer whitespace-nowrap shadow-lg transition-opacity hover:opacity-90"
                  style={{ backgroundColor: theme.accentHex }}
                >
                  {isBuffering ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  {isBuffering ? 'Preparing…' : isPlaying ? 'Pause' : 'Play Episode'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopAllAudio(true);
                    setChapterIdx((c) => Math.min(chapters.length - 1, c + 1));
                    setProgress(0);
                  }}
                  disabled={chapterIdx >= chapters.length - 1}
                  aria-label="Next chapter"
                  className="p-2.5 rounded-xl bg-white/[0.07] hover:bg-white/15 border border-white/10 disabled:opacity-30 text-slate-100 cursor-pointer transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.07] border border-white/10 text-slate-100 cursor-pointer hover:bg-white/12 transition-colors">
                  <Mic className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                  <span className="sr-only">Choose podcast host voice</span>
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
                  onClick={() => setLoopChapter((prev) => !prev)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium cursor-pointer border transition-colors ${
                    loopChapter
                      ? 'bg-white/15 border-white/25 text-white'
                      : 'bg-white/[0.05] border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Repeat className="w-3.5 h-3.5" />
                  Loop
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const speeds = [0.85, 1, 1.15, 1.3];
                    setRate(speeds[(speeds.indexOf(rate) + 1) % speeds.length]);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-white/[0.07] border border-white/10 text-slate-100 font-mono font-semibold tabular-nums hover:bg-white/12 cursor-pointer transition-colors"
                >
                  {rate}×
                </button>
              </div>
            </div>

            {voiceNotice && (
              <p className="text-[11px] text-amber-300">{voiceNotice}</p>
            )}
          </div>
        </div>
      </div>

      {/* Chapters Tracklist + Synchronized Magazine Read-Along Script */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
          <div className="px-4 py-3.5 bg-slate-50/70 border-b border-slate-200/80 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900">Episode Chapters</span>
            <span className="font-mono text-[11px] text-slate-500 tabular-nums">
              {chapters.length} parts
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {chapters.map((ch, idx) => {
              const isCurrent = idx === chapterIdx;
              const chSec = chapterDurations[ch.id] ?? ch.estimatedSec;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    stopAllAudio(true);
                    setChapterIdx(idx);
                    setProgress(0);
                    setIsPlaying(true);
                  }}
                  className={`w-full text-left p-4 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                    isCurrent ? 'bg-slate-50' : 'hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {isCurrent && isPlaying && !isBuffering ? (
                      <span
                        className="w-5 h-5 flex items-end justify-center gap-[2px] shrink-0 pt-0.5"
                        aria-hidden="true"
                      >
                        <span
                          className="w-[3px] h-3.5 rounded-full animate-audio-bar"
                          style={{ backgroundColor: theme.accentHex, animationDelay: '0ms' }}
                        />
                        <span
                          className="w-[3px] h-4 rounded-full animate-audio-bar"
                          style={{ backgroundColor: theme.accentHex, animationDelay: '180ms' }}
                        />
                        <span
                          className="w-[3px] h-3 rounded-full animate-audio-bar"
                          style={{ backgroundColor: theme.accentHex, animationDelay: '340ms' }}
                        />
                      </span>
                    ) : (
                      <span
                        className="font-mono text-xs font-bold tabular-nums mt-0.5 w-5 shrink-0"
                        style={{ color: isCurrent ? theme.accentHex : '#94a3b8' }}
                      >
                        {ch.indexLabel}.
                      </span>
                    )}
                    <div className="min-w-0">
                      <p
                        className={`text-xs font-bold leading-snug ${
                          isCurrent ? 'text-slate-950' : 'text-slate-800'
                        }`}
                      >
                        {ch.title}
                      </p>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{ch.keyLine}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0 mt-0.5">
                    {formatDuration(chSec)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
          <div className="px-5 py-3.5 bg-slate-50/70 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-900">
              Synchronized Script · Chapter {activeChapter.indexLabel}
            </span>
            {speechLang ? (
              <button
                type="button"
                onClick={() =>
                  speakTargetLanguage(
                    lesson.keyDefinitions.map((d) => d.term).slice(0, 3).join('. '),
                    speechLang,
                    true
                  )
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Hear Slow Target-Language Terms
              </button>
            ) : (
              <span className="text-[11px] text-slate-400">Click any sentence to seek</span>
            )}
          </div>
          <div className="p-5 sm:p-6 space-y-5">
            <p className="text-[15px] sm:text-base leading-[1.95] text-slate-700">
              {activeSentences.map((sentence, idx) => {
                const isSpokenNow = isPlaying && idx === activeSentenceIdx;
                const isPast = isPlaying && idx < activeSentenceIdx;
                return (
                  <span
                    key={`${activeChapter.id}-s-${idx}`}
                    onClick={() => {
                      if (activeSentences.length > 0) {
                        handleScrub(idx / activeSentences.length);
                        if (!isPlaying) setIsPlaying(true);
                      }
                    }}
                    className={`transition-colors duration-200 rounded-md px-1 py-0.5 cursor-pointer ${
                      isSpokenNow
                        ? 'bg-indigo-50 text-slate-950 font-medium'
                        : isPast
                        ? 'text-slate-500 hover:bg-slate-50'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {sentence}{' '}
                  </span>
                );
              })}
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs leading-relaxed">
              <span className="font-bold" style={{ color: theme.accentHex }}>
                Chapter Key Takeaway ·{' '}
              </span>
              <span className="text-slate-800">{activeChapter.keyLine}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500">
          Done listening? Test how much stuck right away.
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
              Practice Exam Questions
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

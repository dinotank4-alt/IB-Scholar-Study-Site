import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Languages,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  getLanguageCoachPack,
  speakTargetLanguage,
  type LanguageThemeCoachPack,
} from '../data/languageLessonTools';

interface LanguageLearningCoachProps {
  topicId: string;
  compact?: boolean;
}

type CoachTab = 'phrases' | 'grammar' | 'model';

export function LanguageLearningCoach({ topicId, compact = false }: LanguageLearningCoachProps) {
  const pack: LanguageThemeCoachPack | null = getLanguageCoachPack(topicId);
  const [activeTab, setActiveTab] = useState<CoachTab>('phrases');
  const [showEnglish, setShowEnglish] = useState(true);
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [drillAnswers, setDrillAnswers] = useState<Record<number, number>>({});

  if (!pack) return null;

  const isMandarin = pack.lang === 'zh';

  const handleSpeak = (text: string, slow = false) => {
    setSpeakingText(`${text}-${slow ? 'slow' : 'norm'}`);
    speakTargetLanguage(text, pack.speechLang, slow);
    window.setTimeout(() => {
      setSpeakingText((prev) => (prev === `${text}-${slow ? 'slow' : 'norm'}` ? null : prev));
    }, 1500);
  };

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200/80">
        <div className="space-y-1">
          <p className="text-xs font-bold text-indigo-600 inline-flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5" />
            Interactive Language Coach · {pack.languageLabel}
          </p>
          <h5 className="text-base sm:text-lg font-extrabold text-slate-900">
            {pack.themeLabel}
          </h5>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
            {pack.grammarFocusSummary}
          </p>
        </div>

        {/* Helpful Study Toggles (Pinyin/Pronunciation & English Recall) */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowPronunciation((v) => !v)}
            className="dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
          >
            {showPronunciation ? (
              <EyeOff className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
            {showPronunciation
              ? isMandarin
                ? 'Hide Pinyin'
                : 'Hide Pronunciation'
              : isMandarin
              ? 'Show Pinyin'
              : 'Show Pronunciation'}
          </button>
          <button
            type="button"
            onClick={() => setShowEnglish((v) => !v)}
            className="dojo-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
          >
            {showEnglish ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showEnglish ? 'Hide English' : 'Show English'}
          </button>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="dojo-segmented w-full sm:w-auto overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('phrases')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'phrases'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          1. Listen &amp; Vocab ({pack.phrases.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('grammar')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'grammar'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          2. Grammar Builder ({pack.grammarDrills.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('model')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'model'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          3. Bilingual Model Text
        </button>
      </div>

      {/* TAB 1: PHRASEBOOK + AUDIO PRONUNCIATION */}
      {activeTab === 'phrases' && (
        <div
          className={`grid grid-cols-1 ${
            compact ? 'md:grid-cols-2' : 'md:grid-cols-2'
          } gap-3.5`}
        >
          {pack.phrases.map((phrase) => {
            const isSpeakingNormal = speakingText === `${phrase.target}-norm`;
            const isSpeakingSlow = speakingText === `${phrase.target}-slow`;
            return (
              <div
                key={phrase.target}
                className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-base font-extrabold text-slate-900 leading-snug">
                        {phrase.target}
                      </p>
                      {showPronunciation && (
                        <p className="text-xs font-mono text-indigo-600 mt-0.5">
                          {phrase.pronunciation}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSpeak(phrase.target, false)}
                        title="Listen at normal speed"
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          isSpeakingNormal
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Listen
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSpeak(phrase.target, true)}
                        title="Listen slowly"
                        className={`px-2 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          isSpeakingSlow
                            ? 'bg-amber-500 text-white border-amber-500'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Slow
                      </button>
                    </div>
                  </div>

                  {showEnglish ? (
                    <div className="text-xs sm:text-sm text-slate-700">
                      <span className="font-bold text-slate-900">{phrase.english}</span>
                      <span className="text-slate-400"> · </span>
                      <span className="text-slate-500 italic">lit. &ldquo;{phrase.literal}&rdquo;</span>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">
                      English hidden — recall the meaning aloud or click Show English.
                    </p>
                  )}
                </div>

                {/* Real sentence in context */}
                <div className="pt-2.5 border-t border-slate-100 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                      {phrase.exampleTarget}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSpeak(phrase.exampleTarget, false)}
                      aria-label={`Listen to example sentence: ${phrase.exampleTarget}`}
                      className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {showPronunciation && phrase.examplePronunciation && (
                    <p className="text-[11px] font-mono text-indigo-500 leading-relaxed">
                      {phrase.examplePronunciation}
                    </p>
                  )}
                  {showEnglish && (
                    <p className="text-xs text-slate-500 leading-relaxed">{phrase.exampleEnglish}</p>
                  )}
                  <p className="text-[11px] text-slate-400 pt-0.5">Register: {phrase.register}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: INTERACTIVE GRAMMAR BUILDER */}
      {activeTab === 'grammar' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-indigo-50/75 border border-indigo-200/80">
            <p className="text-xs font-bold text-indigo-900">{pack.grammarFocusTitle}</p>
            <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
              Tap the option that completes each real {pack.languageLabel} sentence accurately.
              Every choice explains the plain-English rule right away.
            </p>
          </div>

          {pack.grammarDrills.map((drill, dIdx) => {
            const chosen = drillAnswers[dIdx];
            const answered = chosen !== undefined;
            const isCorrect = chosen === drill.correctIndex;
            const completedSentence = `${drill.promptBefore}${
              answered ? drill.options[drill.correctIndex] : '___'
            }${drill.promptAfter}`;

            return (
              <div
                key={dIdx}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 tabular-nums">
                      Pattern {dIdx + 1} of {pack.grammarDrills.length}
                    </p>
                    <p className="text-base font-extrabold text-slate-900 leading-relaxed">
                      {drill.promptBefore}
                      <span
                        className={`inline-block px-2 py-0.5 mx-1 rounded-md border ${
                          answered
                            ? isCorrect
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-amber-50 border-amber-300 text-amber-900'
                            : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                        }`}
                      >
                        {answered ? drill.options[chosen] : '_____'}
                      </span>
                      {drill.promptAfter}
                    </p>
                    <p className="text-xs text-slate-500">{drill.englishCue}</p>
                  </div>
                  {answered && (
                    <button
                      type="button"
                      onClick={() => handleSpeak(completedSentence.replace(/\([^)]*\)/g, ''), false)}
                      className="dojo-btn-soft px-2.5 py-1.5 text-xs shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Hear Full
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {drill.options.map((opt, oIdx) => {
                    const isPicked = chosen === oIdx;
                    const isRightOpt = oIdx === drill.correctIndex;
                    let cls =
                      'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40';
                    if (answered) {
                      if (isRightOpt) {
                        cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                      } else if (isPicked) {
                        cls = 'bg-rose-50 border-rose-300 text-rose-800';
                      } else {
                        cls = 'bg-slate-50 border-slate-200 text-slate-400';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setDrillAnswers((prev) => ({
                            ...prev,
                            [dIdx]: oIdx,
                          }))
                        }
                        className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`p-3 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                      isCorrect
                        ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50/80 border-amber-200 text-amber-950'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="font-bold">
                        {isCorrect
                          ? 'Spot on! '
                          : `Best choice: ${drill.options[drill.correctIndex]}. `}
                      </span>
                      {drill.ruleTip}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: BILINGUAL MODEL PARAGRAPH */}
      {activeTab === 'model' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <p className="text-xs font-bold text-indigo-600 inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {pack.modelTextType}
              </p>
              <h6 className="text-base font-extrabold text-slate-900 mt-0.5">{pack.modelTitle}</h6>
            </div>
            <button
              type="button"
              onClick={() =>
                handleSpeak(
                  pack.modelLines.map((l) => l.target).join(' '),
                  false
                )
              }
              className="dojo-btn-soft px-3 py-1.5 text-xs whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Read Whole Model Aloud
            </button>
          </div>

          <div className="space-y-4">
            {pack.modelLines.map((line, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                    {line.target}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSpeak(line.target, false)}
                    aria-label="Listen to this model sentence"
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {showPronunciation && line.pronunciation && (
                  <p className="text-xs font-mono text-indigo-600 leading-relaxed">
                    {line.pronunciation}
                  </p>
                )}

                {showEnglish && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {line.english}
                  </p>
                )}

                <p className="text-xs text-emerald-800 bg-emerald-50/80 border border-emerald-200/70 rounded-lg px-3 py-1.5 flex items-start gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <span className="font-bold">Why this scores Band 7: </span>
                    {line.band7Note}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

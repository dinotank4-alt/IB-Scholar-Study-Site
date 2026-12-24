// Natural human narration utilities: spoken-flow script polishing, flagship Gemini TTS client
// with synchronized spokenText + LRU caching & prefetching, and smooth browser speech fallback.

export type NaturalVoiceId = 'Zephyr' | 'Kore' | 'Puck' | 'Charon' | 'Fenrir';

export interface VoiceOption {
  id: NaturalVoiceId;
  label: string;
  vibe: string;
}

export interface NaturalNarrationResult {
  audioUrl: string;
  spokenText: string;
}

export const NATURAL_VOICE_OPTIONS: VoiceOption[] = [
  { id: 'Zephyr', label: 'Clara (Warm Tutor)', vibe: 'Smooth & conversational' },
  { id: 'Kore', label: 'Maya (Clear & Calm)', vibe: 'Steady & reassuring' },
  { id: 'Puck', label: 'Leo (Upbeat Host)', vibe: 'Energetic & engaging' },
  { id: 'Charon', label: 'Marcus (Deep Narrator)', vibe: 'Rich & unhurried' },
  { id: 'Fenrir', label: 'Noah (Crisp Studio)', vibe: 'Sharp & focused' },
];

const VOICE_STORAGE_KEY = 'ib_scholar_natural_voice_v1';

export function loadSavedVoice(): NaturalVoiceId {
  try {
    const raw = window.localStorage.getItem(VOICE_STORAGE_KEY);
    if (raw && NATURAL_VOICE_OPTIONS.some((v) => v.id === raw)) {
      return raw as NaturalVoiceId;
    }
  } catch {
    // ignore storage errors
  }
  return 'Zephyr';
}

export function savePreferredVoice(voice: NaturalVoiceId): void {
  try {
    window.localStorage.setItem(VOICE_STORAGE_KEY, voice);
  } catch {
    // ignore storage errors
  }
}

/**
 * Ensures text sounds like natural human speech rather than raw notes, symbols, or stuttering shorthand.
 * Preserves academic accuracy while converting formulas, parentheticals, and marks into effortless spoken flow.
 */
export function polishForSpokenFlow(raw: string): string {
  let text = raw
    // Strip markdown bold/code formatting and guillemets
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[«»]/g, '')
    // Strip IB markscheme bracket tags like [M1], [A1], [R1]
    .replace(/\s*\[[A-Z]\d+\]/g, '')
    // Convert common IB paper/level/state parentheticals smoothly instead of stuttering commas
    .replace(/\(MCQ\)/gi, 'multiple choice')
    .replace(/\(Data\)/gi, 'data analysis')
    .replace(/\(HL\)/g, 'Higher Level')
    .replace(/\(SL\)/g, 'Standard Level')
    .replace(/\(aq\)/g, ' aqueous')
    .replace(/\(s\)/g, ' solid')
    .replace(/\(l\)/g, ' liquid')
    .replace(/\(g\)/g, ' gas')
    .replace(/\(e\.g\.,?\s*([^)]+)\)/gi, ' such as $1')
    .replace(/\(i\.e\.,?\s*([^)]+)\)/gi, ' meaning $1')
    // Common abbreviations -> spoken words
    .replace(/\be\.g\.,?/gi, 'for example')
    .replace(/\bi\.e\.,?/gi, 'that is')
    .replace(/\bvs\.\s*/gi, 'versus ')
    .replace(/\betc\./gi, 'and so on')
    // Common chemical & scientific notation -> spoken words
    .replace(/mol\s*dm⁻³/g, 'moles per cubic decimeter')
    .replace(/kJ\s*mol⁻¹/g, 'kilojoules per mole')
    .replace(/J\s*mol⁻¹\s*K⁻¹/g, 'joules per mole per kelvin')
    .replace(/\bm\/z\b/g, 'mass-to-charge ratio')
    .replace(/\bH₂O\b/g, 'water')
    .replace(/\bCO₂\b/g, 'carbon dioxide')
    .replace(/\bO₂\b/g, 'oxygen')
    .replace(/\bN₂\b/g, 'nitrogen')
    .replace(/\bH₂\b/g, 'hydrogen')
    .replace(/\bCl₂\b/g, 'chlorine')
    .replace(/\bBr₂\b/g, 'bromine')
    .replace(/\bNH₃\b/g, 'ammonia')
    .replace(/\bCH₄\b/g, 'methane')
    .replace(/\bNaCl\b/g, 'sodium chloride')
    .replace(/\bHCl\b/g, 'hydrochloric acid')
    // Replace visual arrows & middle dots with natural spoken connectors
    .replace(/\s*(?:→|->|⇒)\s*/g, ' leading to ')
    .replace(/\s*(?:↔|<->|⇌)\s*/g, ' and ')
    .replace(/\s*·\s*/g, ', ')
    // Smooth em-dashes and spaced hyphens into gentle phrasing
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s+-\s+/g, ', ')
    // Convert math/science symbols to spoken words
    .replace(/°C\b/g, ' degrees Celsius')
    .replace(/°F\b/g, ' degrees Fahrenheit')
    .replace(/Σ/g, 'the sum of ')
    .replace(/Δ/g, 'delta ')
    .replace(/≈/g, ' is approximately ')
    .replace(/≥/g, ' is greater than or equal to ')
    .replace(/≤/g, ' is less than or equal to ')
    .replace(/≠/g, ' does not equal ')
    .replace(/\s×\s/g, ' times ')
    .replace(/\s÷\s/g, ' divided by ')
    // Replace slashes between plain words with "or" (avoid breaking dates/fractions like 1/2)
    .replace(/\b([A-Za-z]{2,})\/([A-Za-z]{2,})\b/g, '$1 or $2')
    // Integrate remaining parentheticals smoothly without double-comma stutter
    .replace(/\s*\(([^()]{1,90})\)/g, ', $1,')
    // Remove duplicate punctuation & tidy whitespace
    .replace(/,\s*,+/g, ',')
    .replace(/:\s*,/g, ':')
    .replace(/;\s*,/g, ';')
    .replace(/,\s*([.!?])/g, '$1')
    .replace(/\.\s*\./g, '.')
    .replace(/:\s*\./g, '.')
    .replace(/\s+([,.;!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  if (text && !/[.!?]$/.test(text)) {
    text = `${text}.`;
  }
  return text;
}

/**
 * Cleans an individual clause so it blends seamlessly inside a larger spoken sentence.
 */
export function cleanSpokenClause(raw: string): string {
  return polishForSpokenFlow(raw).replace(/[.!?]+$/, '').trim();
}

/**
 * Lowercases the leading letter of a clause when embedding mid-sentence, unless it looks like
 * an acronym (IB, DNA, GDP, HL, SL, ATP, etc.) or proper noun like "I".
 */
export function lowerClauseStart(raw: string): string {
  const cleaned = cleanSpokenClause(raw);
  if (!cleaned) return '';
  const firstWord = cleaned.split(/\s+/)[0] ?? '';
  if (
    firstWord.length <= 1 ||
    /^[A-Z0-9]{2,}$/.test(firstWord) ||
    /^(IB|HL|SL|UK|US|UN|EU|GDP|DNA|RNA|ATP|pH|CO2|Ar|Mr|Ke|Kc|Ka|Kb|Kw)$/.test(firstWord)
  ) {
    return cleaned;
  }
  return cleaned.charAt(0).toLowerCase() + cleaned.slice(1);
}

/**
 * Splits a flowing script into displayable sentences for synced live captions & read-along highlighting.
 */
export function splitSpokenSentences(script: string): string[] {
  const normalized = script.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  const matches = normalized.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  if (!matches) return [normalized];
  return matches.map((s) => s.trim()).filter(Boolean);
}

/**
 * Estimates which sentence is currently spoken based on normalized audio progress (0..1)
 * weighted by character count so longer sentences hold the highlight proportionally longer.
 */
export function getActiveSentenceIndex(sentences: string[], progress: number): number {
  if (sentences.length <= 1) return 0;
  const clamped = Math.max(0, Math.min(0.9999, progress));
  const weights = sentences.map((s) => Math.max(12, s.length));
  const total = weights.reduce((a, b) => a + b, 0);
  const target = clamped * total;
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (target <= acc) return i;
  }
  return sentences.length - 1;
}

// ── Client-side Audio Blob URL + Synchronized SpokenText Cache with In-Flight Deduplication ──
const MAX_CLIENT_AUDIO_CACHE = 48;
const narrationCache = new Map<string, NaturalNarrationResult>();
const inFlightRequests = new Map<string, Promise<NaturalNarrationResult>>();

function makeCacheKey(
  text: string,
  voice: NaturalVoiceId,
  mode: 'video' | 'podcast',
  language: string,
  subject: string
): string {
  return `v2|${mode}|${voice}|${language}|${subject}|${text}`;
}

function storeNarrationResult(key: string, result: NaturalNarrationResult): void {
  if (narrationCache.has(key)) {
    narrationCache.delete(key);
  }
  narrationCache.set(key, result);
  while (narrationCache.size > MAX_CLIENT_AUDIO_CACHE) {
    const oldestKey = narrationCache.keys().next().value;
    if (oldestKey !== undefined) {
      const oldest = narrationCache.get(oldestKey);
      if (oldest?.audioUrl) {
        try {
          URL.revokeObjectURL(oldest.audioUrl);
        } catch {
          // ignore
        }
      }
      narrationCache.delete(oldestKey);
    } else {
      break;
    }
  }
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

export async function fetchNaturalNarration(params: {
  text: string;
  voice: NaturalVoiceId;
  mode: 'video' | 'podcast';
  language?: string;
  subject?: string;
  signal?: AbortSignal;
}): Promise<NaturalNarrationResult> {
  const language = params.language ?? 'en-US';
  const subject = params.subject ?? '';
  const clientPolished = polishForSpokenFlow(params.text);
  const key = makeCacheKey(clientPolished, params.voice, params.mode, language, subject);

  const cached = narrationCache.get(key);
  if (cached) {
    narrationCache.delete(key);
    narrationCache.set(key, cached);
    return cached;
  }

  const existing = inFlightRequests.get(key);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: clientPolished,
        voice: params.voice,
        mode: params.mode,
        language,
        subject,
        returnJson: true,
        enhanceFlow: true,
      }),
      signal: params.signal,
    });

    if (!res.ok) {
      let errMessage = 'Natural voice synthesis is temporarily unavailable.';
      try {
        const errJson = (await res.json()) as { error?: string };
        if (errJson?.error) errMessage = errJson.error;
      } catch {
        // ignore JSON parse error
      }
      throw new Error(errMessage);
    }

    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = (await res.json()) as {
        audioBase64?: string;
        mimeType?: string;
        spokenText?: string;
      };
      if (!data.audioBase64 || data.audioBase64.length < 100) {
        throw new Error('Received empty voice audio.');
      }
      const audioUrl = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
      const result: NaturalNarrationResult = {
        audioUrl,
        spokenText: data.spokenText?.trim() || clientPolished,
      };
      storeNarrationResult(key, result);
      return result;
    }

    const blob = await res.blob();
    if (blob.size < 100) {
      throw new Error('Received empty voice audio.');
    }
    const result: NaturalNarrationResult = {
      audioUrl: URL.createObjectURL(blob),
      spokenText: clientPolished,
    };
    storeNarrationResult(key, result);
    return result;
  })();

  inFlightRequests.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlightRequests.delete(key);
  }
}

/**
 * Quietly pre-warms the next scene or chapter in the background so transitions flow with zero dead air.
 */
export function prefetchNaturalNarration(params: {
  text: string;
  voice: NaturalVoiceId;
  mode: 'video' | 'podcast';
  language?: string;
  subject?: string;
}): void {
  fetchNaturalNarration(params).catch(() => {
    // Silent background prefetch
  });
}

/**
 * Picks the most natural-sounding local browser voice as an offline fallback.
 */
export function pickBestBrowserVoice(lang = 'en-US'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const langPrefix = lang.toLowerCase().split('-')[0];
  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
  const pool = matching.length > 0 ? matching : voices;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let score = 0;
    if (name.includes('natural') || name.includes('neural')) score += 60;
    if (name.includes('online')) score += 30;
    if (name.includes('google us english') || name.includes('google uk english')) score += 50;
    if (name.includes('aria') || name.includes('jenny') || name.includes('guy') || name.includes('ava')) score += 45;
    if (name.includes('samantha') || name.includes('daniel') || name.includes('karen') || name.includes('moira') || name.includes('serena')) score += 40;
    if (name.includes('enhanced') || name.includes('premium')) score += 35;
    if (v.lang.toLowerCase() === lang.toLowerCase()) score += 10;
    if (name.includes('espeak') || name.includes('compact')) score -= 30;
    return score;
  };

  return [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] ?? null;
}

/**
 * Groups sentences into longer flowing chunks (~320 chars) so offline fallback never sounds choppy.
 */
function buildFlowingChunks(sentences: string[]): string[] {
  const chunks: string[] = [];
  let current = '';
  for (const s of sentences) {
    if (current && current.length + s.length + 1 > 340) {
      chunks.push(current);
      current = s;
    } else {
      current = current ? `${current} ${s}` : s;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

/**
 * Speaks flowing paragraphs via Web Speech API (used ONLY if /api/tts fails or offline).
 */
export function speakFallbackSmoothly(params: {
  text: string;
  rate: number;
  lang?: string;
  onProgress?: (pct: number) => void;
  onEnd?: () => void;
}): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    params.onEnd?.();
    return () => {};
  }

  let cancelled = false;
  const sentences = splitSpokenSentences(polishForSpokenFlow(params.text));
  const chunks = buildFlowingChunks(sentences);
  const preferredVoice = pickBestBrowserVoice(params.lang ?? 'en-US');

  window.speechSynthesis.cancel();

  const speakAt = (idx: number) => {
    if (cancelled) return;
    if (idx >= chunks.length) {
      params.onProgress?.(1);
      params.onEnd?.();
      return;
    }

    params.onProgress?.(idx / Math.max(1, chunks.length));
    const u = new SpeechSynthesisUtterance(chunks[idx]);
    u.lang = params.lang ?? 'en-US';
    if (preferredVoice) u.voice = preferredVoice;
    u.rate = Math.max(0.8, Math.min(1.45, params.rate * 0.98));
    u.pitch = 1.0;

    u.onend = () => {
      if (cancelled) return;
      speakAt(idx + 1);
    };
    u.onerror = () => {
      if (cancelled) return;
      params.onEnd?.();
    };

    window.speechSynthesis.speak(u);
  };

  speakAt(0);

  return () => {
    cancelled = true;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  };
}

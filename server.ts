import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MAX_TEXT_CHARS = 60000;
const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB decoded per file
const MAX_TOTAL_UPLOAD_BYTES = 18 * 1024 * 1024; // 18 MB decoded combined
const MAX_UPLOAD_FILES = 6;

let cachedAiClient: GoogleGenAI | null = null;
let cachedAiKey = '';
let cachedAudioAiClient: GoogleGenAI | null = null;
let cachedAudioAiKey = '';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  if (!cachedAiClient || cachedAiKey !== apiKey) {
    cachedAiKey = apiKey;
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

// Audio TTS requires v1beta
function getGeminiAudioClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  if (!cachedAudioAiClient || cachedAudioAiKey !== apiKey) {
    cachedAudioAiKey = apiKey;
    cachedAudioAiClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAudioAiClient;
}

const TEXT_MIME_TYPES = new Set(['text/plain', 'text/markdown', 'text/csv']);
const IMAGE_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const DOCUMENT_MIME_TYPES = new Set(['application/pdf']);
const ALLOWED_MIME_TYPES = new Set([
  ...TEXT_MIME_TYPES,
  ...IMAGE_MIME_TYPES,
  ...DOCUMENT_MIME_TYPES,
]);

const VALID_CARD_CATEGORIES = new Set([
  'Definition',
  'Formula',
  'Key Concept',
  'Exam Rule',
  'Case Study',
]);

// Simple in-memory rate limiter (20 generations per 10 min per IP)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, prev);
    return false;
  }
  prev.push(now);
  rateBuckets.set(ip, prev);
  return true;
}

// Separate generous rate limiter for interactive tutor chat (60 messages per 10 min per IP)
const tutorRateBuckets = new Map<string, number[]>();
const TUTOR_RATE_MAX_REQUESTS = 60;

function checkTutorRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (tutorRateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= TUTOR_RATE_MAX_REQUESTS) {
    tutorRateBuckets.set(ip, prev);
    return false;
  }
  prev.push(now);
  tutorRateBuckets.set(ip, prev);
  return true;
}

// Generous rate limiter for natural voice narration (140 clips per 10 min per IP)
const ttsRateBuckets = new Map<string, number[]>();
const TTS_RATE_MAX_REQUESTS = 140;

function checkTtsRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (ttsRateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= TTS_RATE_MAX_REQUESTS) {
    ttsRateBuckets.set(ip, prev);
    return false;
  }
  prev.push(now);
  ttsRateBuckets.set(ip, prev);
  return true;
}

const VALID_TTS_VOICES = new Set(['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir']);

interface CachedTtsEntry {
  wavBuffer: Buffer;
  spokenText: string;
}

const ttsEntryCache = new Map<string, CachedTtsEntry>();
const MAX_TTS_CACHE_ITEMS = 72;
const spokenScriptCache = new Map<string, string>();
const MAX_SPOKEN_SCRIPT_CACHE = 120;

function getCachedTtsEntry(key: string): CachedTtsEntry | null {
  const hit = ttsEntryCache.get(key);
  if (!hit) return null;
  ttsEntryCache.delete(key);
  ttsEntryCache.set(key, hit);
  return hit;
}

function setCachedTtsEntry(key: string, entry: CachedTtsEntry): void {
  if (ttsEntryCache.has(key)) {
    ttsEntryCache.delete(key);
  }
  ttsEntryCache.set(key, entry);
  while (ttsEntryCache.size > MAX_TTS_CACHE_ITEMS) {
    const oldest = ttsEntryCache.keys().next().value;
    if (oldest !== undefined) {
      ttsEntryCache.delete(oldest);
    } else {
      break;
    }
  }
}

function getCachedSpokenScript(key: string): string | null {
  const hit = spokenScriptCache.get(key);
  if (!hit) return null;
  spokenScriptCache.delete(key);
  spokenScriptCache.set(key, hit);
  return hit;
}

function setCachedSpokenScript(key: string, value: string): void {
  if (spokenScriptCache.has(key)) {
    spokenScriptCache.delete(key);
  }
  spokenScriptCache.set(key, value);
  while (spokenScriptCache.size > MAX_SPOKEN_SCRIPT_CACHE) {
    const oldest = spokenScriptCache.keys().next().value;
    if (oldest !== undefined) {
      spokenScriptCache.delete(oldest);
    } else {
      break;
    }
  }
}

async function smoothScriptForHumanSpeech(
  rawText: string,
  mode: 'video' | 'podcast',
  subjectHint: string
): Promise<string> {
  const scriptKey = `${mode}|${subjectHint}|${rawText}`;
  const cached = getCachedSpokenScript(scriptKey);
  if (cached) return cached;

  const ai = getGeminiClient();
  if (!ai) return rawText;

  try {
    const systemInstruction = [
      `You lightly polish an IB Diploma ${subjectHint || 'academic'} script so it flows smoothly and naturally when read aloud by a warm human ${mode === 'podcast' ? 'podcast host' : 'video educator'}.`,
      'Strict rules:',
      '- Preserve the EXACT same ideas, facts, definitions, numbers, and sentence count as the input. NEVER add extra explanations, filler sentences, or new examples.',
      '- Keep the output strictly within +-10% of the input word count.',
      '- Convert raw chemical formulas, isotopes, math expressions, units, and shorthand into natural spoken words (e.g., H2O or H₂O -> "water", CO₂ -> "carbon dioxide", ³⁴₁₆S²⁻ -> "a sulfur-34 ion with a two-minus charge", mol dm⁻³ -> "moles per cubic decimeter", m/z -> "mass-to-charge ratio", ΔH -> "delta H", Ar -> "relative atomic mass", Paper 1A (MCQ) -> "Paper 1A multiple choice", remove [M1]/[A1] tags).',
      '- Smooth choppy punctuation, colons, parenthetical interruptions, and stiff transitions so every sentence flows naturally like human speech.',
      '- Keep any French, Spanish, or Mandarin target-language phrases authentic inside the English narration.',
      '- Output ONLY the polished spoken text — no markdown, no bullets, no asterisks, no brackets, and no preamble.',
    ].join('\n');

    const approxTokens = Math.min(480, Math.max(90, Math.ceil(rawText.length / 2.6)));

    const interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      store: false,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: 'minimal',
        max_output_tokens: approxTokens,
      },
      input: rawText,
    });

    const cleaned = interaction.output_text
      ?.replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/[*_`#]/g, '')
      .replace(/\[[^\]]*\]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (cleaned && cleaned.length >= Math.min(25, rawText.length * 0.45)) {
      setCachedSpokenScript(scriptKey, cleaned);
      return cleaned;
    }
  } catch (err) {
    console.warn('Spoken script smoothing skipped, using polished input:', err);
  }
  return rawText;
}

function clampString(value: unknown, maxLen: number, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  return value.trim().slice(0, maxLen) || fallback;
}

interface GeneratedFlashcard {
  id: string;
  term: string;
  category: string;
  definition: string;
  tip: string;
}

interface GeneratedQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface GeneratedFillBlank {
  id: string;
  sentenceWithBlank: string;
  answer: string;
  hint: string;
}

interface GeneratedTrueFalse {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

interface RawStudyResponse {
  title?: unknown;
  subject?: unknown;
  summaryPoints?: unknown;
  flashcards?: unknown;
  quizQuestions?: unknown;
  fillBlanks?: unknown;
  trueFalseItems?: unknown;
}

const STUDY_PACK_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Concise, clear study set title (max 80 chars).',
    },
    subject: {
      type: 'string',
      description: 'Subject or topic area name (max 50 chars).',
    },
    summaryPoints: {
      type: 'array',
      description: '4 to 7 clear, concise key revision takeaways from the uploaded material.',
      items: { type: 'string' },
    },
    flashcards: {
      type: 'array',
      description:
        '6 to 12 study flashcards. Each front MUST be a concise Term, Concept, Formula, or Rule — NEVER a question.',
      items: {
        type: 'object',
        properties: {
          term: {
            type: 'string',
            description:
              'A concise term, concept name, formula name, or rule (NO questions, NEVER end with a question mark).',
          },
          category: {
            type: 'string',
            enum: ['Definition', 'Formula', 'Key Concept', 'Exam Rule', 'Case Study'],
          },
          definition: {
            type: 'string',
            description: 'Clear, accurate definition, formula expression, or explanation.',
          },
          tip: {
            type: 'string',
            description: 'Short study or exam tip to remember this term accurately.',
          },
        },
        required: ['term', 'category', 'definition', 'tip'],
      },
    },
    quizQuestions: {
      type: 'array',
      description: '5 to 8 multiple-choice exam-style practice questions.',
      items: {
        type: 'object',
        properties: {
          question: { type: 'string' },
          options: {
            type: 'array',
            items: { type: 'string' },
          },
          correctIndex: {
            type: 'integer',
            description: '0-based index (0, 1, 2, or 3) of the correct option.',
          },
          explanation: { type: 'string' },
        },
        required: ['question', 'options', 'correctIndex', 'explanation'],
      },
    },
    fillBlanks: {
      type: 'array',
      description: '4 to 6 active-recall fill-in-the-blank items.',
      items: {
        type: 'object',
        properties: {
          sentenceWithBlank: {
            type: 'string',
            description: 'A clear statement containing exactly one "_____" blank.',
          },
          answer: {
            type: 'string',
            description: 'The exact missing term or short phrase that fills "_____".',
          },
          hint: {
            type: 'string',
            description: 'A short helpful clue without giving away the exact word.',
          },
        },
        required: ['sentenceWithBlank', 'answer', 'hint'],
      },
    },
    trueFalseItems: {
      type: 'array',
      description: '5 to 8 balanced True/False misconception-buster statements.',
      items: {
        type: 'object',
        properties: {
          statement: { type: 'string' },
          isTrue: { type: 'boolean' },
          explanation: { type: 'string' },
        },
        required: ['statement', 'isTrue', 'explanation'],
      },
    },
  },
  required: [
    'title',
    'subject',
    'summaryPoints',
    'flashcards',
    'quizQuestions',
    'fillBlanks',
    'trueFalseItems',
  ],
};

function sanitizeGeneratedStudyPack(
  raw: RawStudyResponse,
  fallbackTitle: string,
  fallbackSubject: string
) {
  const title = clampString(raw.title, 80, fallbackTitle || 'Custom Study Pack');
  const subject = clampString(raw.subject, 50, fallbackSubject || 'Custom Study');

  const summaryPoints = Array.isArray(raw.summaryPoints)
    ? raw.summaryPoints
        .map((p) => clampString(p, 260))
        .filter((p) => p.length > 0)
        .slice(0, 8)
    : [];

  const flashcards: GeneratedFlashcard[] = [];
  if (Array.isArray(raw.flashcards)) {
    const seenTerms = new Set<string>();
    for (const item of raw.flashcards) {
      if (!item || typeof item !== 'object') continue;
      const obj = item as Record<string, unknown>;
      // Strip trailing question mark if model ever slips, ensuring pure terms/concepts
      const term = clampString(obj.term, 90).replace(/\?+$/, '').trim();
      const definition = clampString(obj.definition, 420);
      const rawCategory = clampString(obj.category, 30, 'Definition');
      const category = VALID_CARD_CATEGORIES.has(rawCategory) ? rawCategory : 'Definition';
      const tip = clampString(obj.tip, 220, 'Focus on exact terminology and cause-and-effect.');
      if (!term || !definition || seenTerms.has(term.toLowerCase())) continue;
      seenTerms.add(term.toLowerCase());
      flashcards.push({
        id: `fc-${flashcards.length + 1}`,
        term,
        category,
        definition,
        tip,
      });
      if (flashcards.length >= 12) break;
    }
  }

  const quizQuestions: GeneratedQuizQuestion[] = [];
  if (Array.isArray(raw.quizQuestions)) {
    for (const item of raw.quizQuestions) {
      if (!item || typeof item !== 'object') continue;
      const obj = item as Record<string, unknown>;
      const question = clampString(obj.question, 280);
      const options = Array.isArray(obj.options)
        ? obj.options
            .map((o) => clampString(o, 180))
            .filter((o) => o.length > 0)
            .slice(0, 4)
        : [];
      const rawIdx = typeof obj.correctIndex === 'number' ? Math.round(obj.correctIndex) : 0;
      const correctIndex =
        options.length > 0 ? Math.max(0, Math.min(options.length - 1, rawIdx)) : 0;
      const explanation = clampString(obj.explanation, 360, 'Review the key concept in your notes.');
      if (!question || options.length < 2) continue;
      quizQuestions.push({
        id: `q-${quizQuestions.length + 1}`,
        question,
        options,
        correctIndex,
        explanation,
      });
      if (quizQuestions.length >= 8) break;
    }
  }

  const fillBlanks: GeneratedFillBlank[] = [];
  if (Array.isArray(raw.fillBlanks)) {
    for (const item of raw.fillBlanks) {
      if (!item || typeof item !== 'object') continue;
      const obj = item as Record<string, unknown>;
      let sentenceWithBlank = clampString(obj.sentenceWithBlank, 280);
      const answer = clampString(obj.answer, 70);
      const hint = clampString(obj.hint, 180, 'Check the key terms from your uploaded notes.');
      if (!sentenceWithBlank || !answer) continue;
      if (!sentenceWithBlank.includes('_____')) {
        sentenceWithBlank = sentenceWithBlank.replace(/_{2,}/, '_____');
      }
      if (!sentenceWithBlank.includes('_____')) continue;
      fillBlanks.push({
        id: `fb-${fillBlanks.length + 1}`,
        sentenceWithBlank,
        answer,
        hint,
      });
      if (fillBlanks.length >= 6) break;
    }
  }

  const trueFalseItems: GeneratedTrueFalse[] = [];
  if (Array.isArray(raw.trueFalseItems)) {
    for (const item of raw.trueFalseItems) {
      if (!item || typeof item !== 'object') continue;
      const obj = item as Record<string, unknown>;
      const statement = clampString(obj.statement, 280);
      const isTrue = Boolean(obj.isTrue);
      const explanation = clampString(obj.explanation, 320, 'Verify against your uploaded study notes.');
      if (!statement) continue;
      trueFalseItems.push({
        id: `tf-${trueFalseItems.length + 1}`,
        statement,
        isTrue,
        explanation,
      });
      if (trueFalseItems.length >= 8) break;
    }
  }

  return {
    title,
    subject,
    summaryPoints,
    flashcards,
    quizQuestions,
    fillBlanks,
    trueFalseItems,
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '28mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/study-studio/generate', async (req: Request, res: Response) => {
    try {
      const clientIp = req.ip || 'unknown';
      if (!checkRateLimit(clientIp)) {
        res.status(429).json({
          error: 'You have generated many study sets recently. Please wait a few minutes and try again.',
        });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(500).json({
          error: 'GEMINI_API_KEY is not configured on the server yet. Add it in your AI Studio Secrets panel.',
        });
        return;
      }

      interface IncomingUploadFile {
        name?: unknown;
        mimeType?: unknown;
        base64Data?: unknown;
      }

      const body = (req.body ?? {}) as {
        title?: unknown;
        subject?: unknown;
        textContent?: unknown;
        file?: IncomingUploadFile | null;
        files?: IncomingUploadFile[] | null;
      };

      const requestedTitle = clampString(body.title, 80);
      const requestedSubject = clampString(body.subject, 50);
      let combinedText =
        typeof body.textContent === 'string' ? body.textContent.trim().slice(0, MAX_TEXT_CHARS) : '';

      const rawFiles: IncomingUploadFile[] = Array.isArray(body.files)
        ? body.files
        : body.file && typeof body.file === 'object'
        ? [body.file]
        : [];

      if (rawFiles.length > MAX_UPLOAD_FILES) {
        res.status(400).json({
          error: `You can upload up to ${MAX_UPLOAD_FILES} files per study pack.`,
        });
        return;
      }

      const attachedParts: Array<
        | { type: 'document'; data: string; mime_type: string }
        | { type: 'image'; data: string; mime_type: string }
      > = [];
      const uploadedNames: string[] = [];
      let totalDecodedBytes = 0;

      for (let i = 0; i < rawFiles.length; i++) {
        const rawFile = rawFiles[i];
        if (!rawFile || typeof rawFile !== 'object') continue;

        const fileName = clampString(rawFile.name, 100, `Uploaded File ${i + 1}`);
        const mimeType = clampString(rawFile.mimeType, 60).toLowerCase();
        const base64Data = typeof rawFile.base64Data === 'string' ? rawFile.base64Data.trim() : '';

        if (!ALLOWED_MIME_TYPES.has(mimeType)) {
          res.status(400).json({
            error: `Unsupported file type for "${fileName}". Please upload PDFs, images (PNG/JPEG/WebP), or text files (.txt, .md, .csv).`,
          });
          return;
        }

        if (!base64Data) {
          res.status(400).json({ error: `"${fileName}" appears to be empty.` });
          return;
        }

        const decodedBuffer = Buffer.from(base64Data, 'base64');
        if (decodedBuffer.byteLength === 0 || decodedBuffer.byteLength > MAX_FILE_BYTES) {
          res.status(400).json({
            error: `"${fileName}" must be between 1 byte and 8 MB.`,
          });
          return;
        }

        totalDecodedBytes += decodedBuffer.byteLength;
        if (totalDecodedBytes > MAX_TOTAL_UPLOAD_BYTES) {
          res.status(400).json({
            error: 'Combined uploaded files must total 18 MB or less. Remove a file or upload in two sets.',
          });
          return;
        }

        uploadedNames.push(fileName);

        if (TEXT_MIME_TYPES.has(mimeType)) {
          const decodedText = decodedBuffer.toString('utf8').trim();
          if (decodedText) {
            combinedText = [combinedText, `--- FILE: ${fileName} ---\n${decodedText}`]
              .filter(Boolean)
              .join('\n\n')
              .slice(0, MAX_TEXT_CHARS);
          }
        } else if (DOCUMENT_MIME_TYPES.has(mimeType)) {
          attachedParts.push({
            type: 'document',
            data: base64Data,
            mime_type: mimeType,
          });
        } else if (IMAGE_MIME_TYPES.has(mimeType)) {
          attachedParts.push({
            type: 'image',
            data: base64Data,
            mime_type: mimeType,
          });
        }
      }

      const sourceLabel =
        uploadedNames.length === 0
          ? 'Pasted Notes'
          : uploadedNames.length === 1
          ? uploadedNames[0]
          : `${uploadedNames.length} files (${uploadedNames[0].slice(0, 28)} + ${uploadedNames.length - 1} more)`;

      if (attachedParts.length === 0 && combinedText.length < 30) {
        res.status(400).json({
          error:
            'Please paste at least 30 characters of notes or upload one or more PDFs, images, or text documents.',
        });
        return;
      }

      const userPromptLines = [
        'Transform ALL provided student study materials (including every uploaded file and pasted note) into one cohesive, accurate IB-quality Study Pack.',
        requestedTitle ? `Preferred title: ${requestedTitle}` : '',
        requestedSubject ? `Subject context: ${requestedSubject}` : '',
        uploadedNames.length > 1 ? `Uploaded source files: ${uploadedNames.join(', ')}` : '',
        '',
        'CRITICAL RULES:',
        '1. Every flashcard "term" MUST be a concise concept name, vocabulary term, formula title, or rule — NEVER a question and NEVER ending with "?". Put the full definition, formula, or breakdown in "definition".',
        '2. Synthesize key ideas across ALL provided files into 6-12 high-value flashcards, 5-6 multiple-choice quiz questions (4 options each), 4-5 fill-in-the-blank items (each containing exactly one "_____"), 5-6 True/False statements (balanced true & false with clear explanations), and 4-6 concise summary notes.',
        '3. Ground every single fact strictly in the uploaded material.',
        combinedText ? `\n--- STUDENT CONTENT ---\n${combinedText}` : '',
      ].filter(Boolean);

      const inputParts: Array<
        | { type: 'text'; text: string }
        | { type: 'document'; data: string; mime_type: string }
        | { type: 'image'; data: string; mime_type: string }
      > = [{ type: 'text', text: userPromptLines.join('\n') }, ...attachedParts];

      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        store: false,
        generation_config: {
          thinking_level: 'minimal',
        },
        system_instruction:
          'You are an expert IB Diploma tutor creating structured active-recall study sets from student notes, textbook photos, or PDFs. Flashcard fronts must ALWAYS be concise Terms, Concepts, Formulas, or Rules (never questions), paired with clear definitions on the back. Return strictly valid JSON matching the requested schema.',
        input: inputParts,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: STUDY_PACK_SCHEMA,
        },
      });

      const rawText = interaction.output_text;
      if (!rawText) {
        res.status(502).json({
          error: 'The AI returned an empty response. Please try again with clearer notes or a different file.',
        });
        return;
      }

      let parsed: RawStudyResponse;
      try {
        parsed = JSON.parse(rawText) as RawStudyResponse;
      } catch {
        res.status(502).json({
          error: 'Could not parse the generated study pack JSON. Please try generating again.',
        });
        return;
      }

      const sanitized = sanitizeGeneratedStudyPack(
        parsed,
        requestedTitle || sourceLabel.replace(/\.[^.]+$/, ''),
        requestedSubject || 'Custom Study'
      );

      if (sanitized.flashcards.length === 0 && sanitized.quizQuestions.length === 0) {
        res.status(422).json({
          error:
            'Not enough readable study content was detected in your upload. Try adding clearer notes or a higher-contrast image.',
        });
        return;
      }

      res.json({
        studySet: {
          ...sanitized,
          sourceLabel: clampString(sourceLabel, 80, 'Pasted Notes'),
        },
      });
    } catch (error) {
      console.error('Study studio generation failed:', error);
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Failed to generate study materials. Please try again.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/tutor-chat', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkTutorRateLimit(clientIp)) {
      res.status(429).json({
        error: 'You have sent a lot of tutor messages quickly. Please wait a minute and try again.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'AI Tutor is not configured on the server yet (missing GEMINI_API_KEY).',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      message?: unknown;
      history?: unknown;
      context?: {
        subjectName?: unknown;
        unitTitle?: unknown;
        lessonTitle?: unknown;
        stageTitle?: unknown;
        summary?: unknown;
        keyTerms?: unknown;
        formulas?: unknown;
      };
    };

    const userMessage = clampString(body.message, 2500);
    if (!userMessage) {
      res.status(400).json({ error: 'Please type a question before sending.' });
      return;
    }

    // Keep recent conversation compact for snappy low-latency replies
    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const recentHistory = rawHistory
      .slice(-8)
      .map((item) => {
        const turn = (item ?? {}) as { role?: unknown; text?: unknown };
        const role = turn.role === 'assistant' ? 'Tutor' : 'Student';
        const text = clampString(turn.text, 900);
        return text ? `${role}: ${text}` : '';
      })
      .filter(Boolean);

    // Optional current lesson/course study context
    const ctx = body.context && typeof body.context === 'object' ? body.context : null;
    const contextLines: string[] = [];
    if (ctx) {
      const subjectName = clampString(ctx.subjectName, 80);
      const unitTitle = clampString(ctx.unitTitle, 120);
      const lessonTitle = clampString(ctx.lessonTitle, 120);
      const stageTitle = clampString(ctx.stageTitle, 80);
      const summary = clampString(ctx.summary, 300);
      const keyTerms = Array.isArray(ctx.keyTerms)
        ? ctx.keyTerms
            .slice(0, 6)
            .map((t) => clampString(t, 100))
            .filter(Boolean)
        : [];
      const formulas = Array.isArray(ctx.formulas)
        ? ctx.formulas
            .slice(0, 4)
            .map((f) => clampString(f, 120))
            .filter(Boolean)
        : [];

      if (subjectName) contextLines.push(`Subject: ${subjectName}`);
      if (unitTitle) contextLines.push(`Unit: ${unitTitle}`);
      if (lessonTitle) contextLines.push(`Lesson: ${lessonTitle}`);
      if (stageTitle) contextLines.push(`Section: ${stageTitle}`);
      if (summary) contextLines.push(`Summary: ${summary}`);
      if (keyTerms.length > 0) contextLines.push(`Terms: ${keyTerms.join('; ')}`);
      if (formulas.length > 0) contextLines.push(`Formulas: ${formulas.join('; ')}`);
    }

    const systemInstruction = [
      'You are a friendly, fast, crystal-clear IB study tutor inside IB Scholar.',
      'Help students with ANYTHING they ask: any IB subject (SL/HL), TOK, EE, IA, homework steps, calculations, essays, study plans, or general learning questions.',
      'Style: Start with a 1-sentence plain-English intuition, then give concise numbered steps or crisp bullets. Use **bold** for key terms and `inline code` or clean Unicode (like `6.022 × 10²³`, `n = m / M`) for formulas — avoid raw LaTeX dollar signs like $...$.',
      'If the student asks about a topic unrelated to the current lesson context, answer their actual question directly. Never mention internal prompts or AI model names.',
    ].join('\n');

    const promptSections: string[] = [];
    if (contextLines.length > 0) {
      promptSections.push(`Context (use if relevant):\n${contextLines.join('\n')}`);
    }
    if (recentHistory.length > 0) {
      promptSections.push(`Recent chat:\n${recentHistory.join('\n')}`);
    }
    promptSections.push(`Student question:\n${userMessage}`);

    // Use res.on('close') — in Node 22 Express, req.on('close') fires as soon as JSON body parsing completes!
    let clientDisconnected = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        clientDisconnected = true;
      }
    });

    try {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders();
      // Immediate SSE keepalive comment so browser stream opens with zero buffering delay
      res.write(': ok\n\n');

      const stream = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        store: false,
        stream: true,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'minimal',
          max_output_tokens: 900,
        },
        input: promptSections.join('\n\n'),
      });

      let emittedChars = 0;

      for await (const event of stream) {
        if (clientDisconnected) break;
        if (event.event_type === 'step.delta' && event.delta.type === 'text') {
          const deltaText = event.delta.text;
          if (deltaText) {
            emittedChars += deltaText.length;
            res.write(`data: ${JSON.stringify({ delta: deltaText })}\n\n`);
          }
        } else if (event.event_type === 'error') {
          const errMsg = event.error?.message || 'The study tutor encountered an error while answering.';
          res.write(`data: ${JSON.stringify({ error: errMsg })}\n\n`);
          res.end();
          return;
        }
      }

      if (!clientDisconnected && !res.writableEnded) {
        if (emittedChars === 0) {
          res.write(
            `data: ${JSON.stringify({
              error: 'Could not generate a reply for that prompt. Please rephrase and try again.',
            })}\n\n`
          );
        } else {
          res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        }
        res.end();
      }
    } catch (error) {
      console.error('Tutor chat failed:', error);
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'The study tutor hit a connection snag. Please try asking again.';
      if (!res.headersSent) {
        res.status(500).json({ error: message });
      } else if (!clientDisconnected && !res.writableEnded) {
        res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
        res.end();
      }
    }
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (!checkTtsRateLimit(clientIp)) {
        res.status(429).json({
          error: 'Voice narration rate limit reached. Please wait a moment and try again.',
        });
        return;
      }

      const audioAi = getGeminiAudioClient();
      if (!audioAi) {
        res.status(503).json({
          error: 'Natural voice narration is not configured on the server yet (missing GEMINI_API_KEY).',
        });
        return;
      }

      const body = (req.body ?? {}) as {
        text?: unknown;
        voice?: unknown;
        mode?: unknown;
        language?: unknown;
        subject?: unknown;
        returnJson?: unknown;
        enhanceFlow?: unknown;
      };

      const rawText = clampString(body.text, 2600);
      if (!rawText) {
        res.status(400).json({ error: 'Text is required for voice narration.' });
        return;
      }

      const requestedVoice = clampString(body.voice, 24, 'Zephyr');
      const voice = VALID_TTS_VOICES.has(requestedVoice) ? requestedVoice : 'Zephyr';
      const mode: 'video' | 'podcast' = body.mode === 'podcast' ? 'podcast' : 'video';
      const language = clampString(body.language, 16, 'en-US');
      const subjectHint = clampString(body.subject, 48, '');
      const returnJson = body.returnJson === true;
      const enhanceFlow = body.enhanceFlow !== false;

      const style =
        mode === 'podcast'
          ? 'A warm, engaging, genuinely human podcast host speaking smoothly and continuously with effortless conversational flow, connected legato phrasing, gentle vocal warmth, natural rhythm, and relaxed transitions between thoughts. Speak as if explaining an idea one-on-one to a student over coffee. Never sound choppy, clipped, staccato, or like a screen reader.'
          : 'A warm, articulate, genuinely human educator narrating a polished explainer video with smooth connected phrasing, natural conversational cadence, steady unhurried rhythm, gentle emphasis on key ideas, and effortless flow across sentences. Avoid abrupt stops, robotic cadence, or clipped pauses.';

      const cacheKey = `v2|${mode}|${voice}|${language}|${subjectHint}|${enhanceFlow ? '1' : '0'}|${rawText}`;
      const cached = getCachedTtsEntry(cacheKey);
      if (cached) {
        res.setHeader('Cache-Control', 'private, max-age=3600');
        if (returnJson) {
          res.json({
            audioBase64: cached.wavBuffer.toString('base64'),
            mimeType: 'audio/wav',
            spokenText: cached.spokenText,
          });
        } else {
          res.setHeader('Content-Type', 'audio/wav');
          res.send(cached.wavBuffer);
        }
        return;
      }

      const spokenText = enhanceFlow
        ? await smoothScriptForHumanSpeech(rawText, mode, subjectHint)
        : rawText;

      const synthesizeWithModel = async (model: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts') =>
        audioAi.interactions.create({
          model,
          input: [
            {
              type: 'text',
              text: spokenText,
              annotations: [
                {
                  type: 'speech_metadata',
                  style,
                },
              ],
            },
          ],
          response_format: { type: 'audio' },
          generation_config: {
            speech_config: [
              {
                language,
                voice,
              },
            ],
          },
          store: false,
        });

      let interaction;
      try {
        interaction = await synthesizeWithModel('gemini-3.8-flash-tts');
      } catch (primaryErr) {
        console.warn('Primary gemini-3.8-flash-tts failed, retrying lite fallback:', primaryErr);
        interaction = await synthesizeWithModel('gemini-3.8-flash-lite-tts');
      }

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({
          error: 'Voice synthesizer returned an empty audio clip. Please try again.',
        });
        return;
      }

      const wavBuffer = Buffer.from(audio.data, 'base64');
      setCachedTtsEntry(cacheKey, { wavBuffer, spokenText });

      res.setHeader('Cache-Control', 'private, max-age=3600');
      if (returnJson) {
        res.json({
          audioBase64: audio.data,
          mimeType: audio.mime_type || 'audio/wav',
          spokenText,
        });
      } else {
        res.setHeader('Content-Type', audio.mime_type || 'audio/wav');
        res.send(wavBuffer);
      }
    } catch (error) {
      console.error('TTS generation failed:', error);
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Could not synthesize voice narration right now.';
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IB Scholar server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  X,
} from 'lucide-react';

export interface TutorContext {
  subjectName?: string;
  unitTitle?: string;
  lessonTitle?: string;
  stageTitle?: string;
  summary?: string;
  keyTerms?: string[];
  formulas?: string[];
}

export interface ExternalTutorRequest {
  id: number;
  prompt?: string;
  stageTitle?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  error?: boolean;
}

interface StudyTutorChatbotProps {
  context?: TutorContext | null;
  studentName?: string;
  isInsideLesson?: boolean;
  externalRequest?: ExternalTutorRequest | null;
}

/**
 * Safe React inline-markdown formatter (zero dangerouslySetInnerHTML).
 * Handles **bold**, `inline code/formula`, and *italic* cleanly.
 */
function renderInlineTokens(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={`b-${keyIdx++}`} className="font-bold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(
        <code
          key={`c-${keyIdx++}`}
          className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-800 font-mono text-[12px]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      tokens.push(
        <em key={`i-${keyIdx++}`} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else {
      tokens.push(token);
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

/**
 * Safe React block-markdown renderer for structured tutor explanations.
 */
function FormattedTutorMessage({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code / equation block
    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push(
        <pre
          key={`code-${blocks.length}`}
          className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Heading (#, ##, ###)
    const headingMatch = trimmed.match(/^#{1,3}\s+(.+)$/);
    if (headingMatch) {
      blocks.push(
        <p key={`h-${blocks.length}`} className="font-bold text-slate-900 text-[13px] pt-1">
          {renderInlineTokens(headingMatch[1])}
        </p>
      );
      i++;
      continue;
    }

    // Unordered list (- or *)
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul-${blocks.length}`} className="space-y-1.5 pl-4 list-disc marker:text-indigo-500">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineTokens(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list (1. 2. 3.)
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ''));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${blocks.length}`}
          className="space-y-1.5 pl-4 list-decimal marker:font-bold marker:text-indigo-600"
        >
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed pl-0.5">
              {renderInlineTokens(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph (group contiguous non-special lines)
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !/^#{1,3}\s+/.test(lines[i].trim()) &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+[.)]\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={`p-${blocks.length}`} className="leading-relaxed">
        {renderInlineTokens(paraLines.join(' '))}
      </p>
    );
  }

  return <div className="space-y-2 text-[13.5px] text-slate-700">{blocks}</div>;
}

export function StudyTutorChatbot({
  context,
  studentName,
  isInsideLesson = false,
  externalRequest,
}: StudyTutorChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [useLessonContext, setUseLessonContext] = useState(true);
  const [stageOverride, setStageOverride] = useState<string | undefined>(undefined);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const handledExternalIdRef = useRef<number>(0);

  const hasLessonContext = Boolean(context?.lessonTitle || context?.subjectName);

  // Scroll smoothly as new tokens arrive
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isOpen]);

  // Focus input when opening drawer
  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => textareaRef.current?.focus(), 80);
    }
  }, [isOpen]);

  // Reset stage override when moving to a new lesson
  useEffect(() => {
    setStageOverride(undefined);
    if (context?.lessonTitle) {
      setUseLessonContext(true);
    }
  }, [context?.lessonTitle]);

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  }, []);

  const sendMessage = useCallback(
    async (rawText: string, customStageTitle?: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isStreaming) return;

      const userMsgId = `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const assistantMsgId = `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

      const historySnapshot = messages
        .filter((m) => !m.error && m.text.trim().length > 0)
        .slice(-12)
        .map((m) => ({ role: m.role, text: m.text }));

      setMessages((prev) => [
        ...prev,
        { id: userMsgId, role: 'user', text: trimmed },
        { id: assistantMsgId, role: 'assistant', text: '' },
      ]);
      setDraft('');
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const activeContext =
        useLessonContext && context
          ? {
              ...context,
              stageTitle: customStageTitle || stageOverride || context.stageTitle,
            }
          : undefined;

      try {
        const response = await fetch('/api/tutor-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            message: trimmed,
            history: historySnapshot,
            context: activeContext,
          }),
        });

        const contentType = response.headers.get('content-type') || '';

        if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
          let errorText = 'The study tutor had trouble answering right now. Please try again.';
          try {
            const errJson = (await response.json()) as { error?: string };
            if (errJson?.error) errorText = errJson.error;
          } catch {
            // Keep default fallback message
          }
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId ? { ...m, text: errorText, error: true } : m
            )
          );
          return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');

          const events = buffer.split('\n\n');
          buffer = events.pop() ?? '';

          for (const rawEvent of events) {
            const dataLines = rawEvent
              .split('\n')
              .filter((line) => line.startsWith('data: '))
              .map((line) => line.slice(6));
            if (dataLines.length === 0) continue;

            const payloadStr = dataLines.join('\n').trim();
            if (!payloadStr) continue;

            try {
              const payload = JSON.parse(payloadStr) as {
                delta?: string;
                done?: boolean;
                error?: string;
              };

              if (payload.error) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMsgId
                      ? {
                          ...m,
                          text: accumulated ? `${accumulated}\n\n(${payload.error})` : payload.error!,
                          error: !accumulated,
                        }
                      : m
                  )
                );
                return;
              }

              if (payload.delta) {
                accumulated += payload.delta;
                const snapshot = accumulated;
                setMessages((prev) =>
                  prev.map((m) => (m.id === assistantMsgId ? { ...m, text: snapshot } : m))
                );
              }
            } catch {
              // Ignore malformed partial SSE frames
            }
          }
        }

        if (!accumulated.trim()) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    text: 'The tutor returned an empty response. Try asking your question in a slightly different way.',
                    error: true,
                  }
                : m
            )
          );
        }
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId && !m.text.trim()
                ? { ...m, text: 'Stopped generating reply.' }
                : m
            )
          );
        } else {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    text: 'Could not reach the study tutor right now. Check your connection and try again.',
                    error: true,
                  }
                : m
            )
          );
        }
      } finally {
        abortRef.current = null;
        setIsStreaming(false);
      }
    },
    [context, isStreaming, messages, stageOverride, useLessonContext]
  );

  // Handle external open/prefill requests from the top bar or inline lesson buttons
  useEffect(() => {
    if (!externalRequest || externalRequest.id === handledExternalIdRef.current) return;
    handledExternalIdRef.current = externalRequest.id;
    setIsOpen(true);
    if (externalRequest.stageTitle) {
      setStageOverride(externalRequest.stageTitle);
      setUseLessonContext(true);
    }
    if (externalRequest.prompt && externalRequest.prompt.trim()) {
      void sendMessage(externalRequest.prompt, externalRequest.stageTitle);
    }
  }, [externalRequest, sendMessage]);

  const handleClearChat = () => {
    stopStreaming();
    setMessages([]);
    setDraft('');
  };

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard not available
    }
  };

  const quickPrompts =
    useLessonContext && context?.lessonTitle
      ? [
          `Explain "${context.lessonTitle}" in super simple words`,
          'Give me another worked example step by step',
          'Quiz me with 1 quick practice question',
          'What IB exam traps should I avoid here?',
        ]
      : [
          'Explain a tricky IB concept step by step',
          'Help me check a math or science homework step',
          'Give me tips to structure a Band 7 essay or IA',
          'Help me plan a realistic IB revision schedule',
        ];

  const firstName = studentName?.trim().split(/\s+/)[0];

  return (
    <>
      {/* Floating Launcher Button (positioned cleanly above sticky lesson footer when inside a lesson) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open IB Scholar study tutor chat"
          className={`fixed z-40 right-4 sm:right-6 ${
            isInsideLesson ? 'bottom-20 sm:bottom-20' : 'bottom-5 sm:bottom-6'
          } inline-flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-slate-900 hover:bg-indigo-600 text-white shadow-xl hover:shadow-2xl border border-slate-700/80 transition-all duration-200 cursor-pointer group`}
        >
          <span className="w-9 h-9 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/40 flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-xs font-extrabold tracking-tight whitespace-nowrap">
              Study Tutor
            </span>
            <span className="block text-[10px] text-slate-300 group-hover:text-indigo-100 whitespace-nowrap">
              Help on anything
            </span>
          </span>
        </button>
      )}

      {/* Interactive Tutor Drawer */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="IB Scholar Study Tutor Chat"
          className="fixed z-50 bottom-3 right-3 sm:bottom-5 sm:right-5 w-[calc(100vw-1.5rem)] sm:w-[420px] h-[min(650px,84vh)] bg-white border border-slate-200/95 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-bite-reveal"
        >
          {/* Crisp Header */}
          <header className="px-4 py-3.5 bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-extrabold tracking-tight truncate">
                  Study Tutor
                </h2>
                <p className="text-[11px] text-indigo-100 truncate">
                  Ask for step-by-step help on anything
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="Start a fresh conversation"
                  aria-label="Clear chat"
                  className="p-2 rounded-xl text-indigo-100 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Study Tutor chat"
                className="p-2 rounded-xl text-indigo-100 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Optional Active Lesson Context Strip */}
          {hasLessonContext && (
            <div className="px-4 py-2 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-2 text-xs shrink-0">
              <div className="min-w-0 flex items-center gap-1.5 text-slate-600">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span className="truncate">
                  {useLessonContext ? (
                    <>
                      Context:{' '}
                      <strong className="font-semibold text-slate-900">
                        {context?.subjectName ? `${context.subjectName} · ` : ''}
                        {context?.lessonTitle || context?.unitTitle}
                      </strong>
                    </>
                  ) : (
                    'General mode · Ask about any topic'
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setUseLessonContext((prev) => !prev)}
                className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {useLessonContext ? 'Ask generally' : 'Use lesson'}
              </button>
            </div>
          )}

          {/* Scrollable Message Thread */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#FAFBFD]">
            {messages.length === 0 ? (
              <div className="space-y-4 pt-1">
                <div className="bg-white border border-slate-200/90 rounded-2xl px-4 py-3.5 shadow-2xs text-[13.5px] text-slate-700 leading-relaxed space-y-1.5">
                  <p className="font-bold text-slate-900">
                    Hey{firstName ? ` ${firstName}` : ''}! How can I help?
                  </p>
                  <p>
                    {useLessonContext && context?.lessonTitle
                      ? `We're looking at "${context.lessonTitle}", or you can ask about any other IB subject, homework problem, formula, essay, or concept.`
                      : 'Ask for specific help on anything — IB subjects, homework problems, formulas, TOK/EE essays, study plans, or any tricky idea.'}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-slate-500 px-1">
                    Try asking:
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="text-left px-3.5 py-2.5 rounded-xl bg-white hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-300 text-xs font-semibold text-slate-700 hover:text-indigo-800 transition-colors cursor-pointer flex items-center justify-between gap-2"
                      >
                        <span className="leading-snug">{prompt}</span>
                        <MessageCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isEmptyAssistant = !isUser && !msg.text && isStreaming;

                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 ${
                        isUser
                          ? 'bg-indigo-600 text-white rounded-tr-md text-[13.5px] leading-relaxed shadow-xs'
                          : msg.error
                          ? 'bg-rose-50 border border-rose-200 text-rose-800 rounded-tl-md text-[13px]'
                          : 'bg-white border border-slate-200/90 rounded-tl-md shadow-2xs'
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                      ) : isEmptyAssistant ? (
                        <div className="flex items-center gap-1.5 py-1 text-xs font-semibold text-slate-500">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce"
                            style={{ animationDelay: '120ms' }}
                          />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce"
                            style={{ animationDelay: '240ms' }}
                          />
                          <span className="ml-1">Thinking...</span>
                        </div>
                      ) : (
                        <>
                          <FormattedTutorMessage text={msg.text} />
                          {msg.error && !isStreaming && (
                            <div className="mt-2 pt-1.5 border-t border-rose-200/70 flex justify-end">
                              <button
                                type="button"
                                onClick={() => {
                                  const idx = messages.findIndex((m) => m.id === msg.id);
                                  const prevUser =
                                    idx > 0 && messages[idx - 1]?.role === 'user'
                                      ? messages[idx - 1].text
                                      : '';
                                  if (prevUser) {
                                    setMessages((prev) => prev.filter((m) => m.id !== msg.id));
                                    void sendMessage(prevUser);
                                  }
                                }}
                                className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 hover:text-rose-900 cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" />
                                Retry
                              </button>
                            </div>
                          )}
                          {!msg.error && !isStreaming && (
                            <div className="mt-2 pt-1.5 border-t border-slate-100 flex justify-end">
                              <button
                                type="button"
                                onClick={() => void handleCopyMessage(msg.id, msg.text)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-600" />
                                    <span className="text-emerald-700">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Composer Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(draft);
            }}
            className="p-3 bg-white border-t border-slate-200/90 shrink-0"
          >
            <div className="flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 focus-within:bg-white focus-within:border-indigo-400 transition-colors">
              <textarea
                ref={textareaRef}
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendMessage(draft);
                  }
                }}
                placeholder="Ask anything — a concept, equation, essay, or step..."
                aria-label="Type your study question"
                className="flex-1 bg-transparent resize-none text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none max-h-28 py-1 leading-snug"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  aria-label="Stop generating response"
                  className="p-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer shrink-0"
                >
                  <Square className="w-4 h-4 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="Send message to Study Tutor"
                  className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="mt-1.5 px-1 text-[10px] text-slate-400 flex items-center justify-between">
              <span>Press Enter to send · Shift+Enter for a new line</span>
              <span>Double-check exam calculations</span>
            </p>
          </form>
        </section>
      )}
    </>
  );
}

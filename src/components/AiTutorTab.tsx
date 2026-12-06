import React, { useEffect, useRef, useState } from "react";
import {
  History,
  MessageSquarePlus,
  Send,
  Trash2,
  Sigma,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { MathText } from "./MathText";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  createdAt: number;
}

interface ChatSession {
  id: string;
  title: string;
  updatedAt: number;
  messages: ChatMessage[];
}

interface AiTutorTabProps {
  prefillPrompt?: string | null;
  onConsumePrefill?: () => void;
}

const STORAGE_KEY = "toan10_bai11_tutor_sessions_v1";

const FORMULA_BUTTONS: { label: string; snippet: string; title: string }[] = [
  { label: "u⃗", snippet: "$\\overrightarrow{u}$", title: "Vectơ u" },
  { label: "v⃗", snippet: "$\\overrightarrow{v}$", title: "Vectơ v" },
  { label: "AB⃗", snippet: "$\\overrightarrow{AB}$", title: "Vectơ AB" },
  { label: "0⃗", snippet: "$\\overrightarrow{0}$", title: "Vectơ không" },
  { label: "u⃗ · v⃗", snippet: "$\\overrightarrow{u} \\cdot \\overrightarrow{v}$", title: "Tích vô hướng" },
  { label: "⊥", snippet: "$\\perp$", title: "Vuông góc" },
  { label: "(u⃗, v⃗)", snippet: "$(\\overrightarrow{u}, \\overrightarrow{v})$", title: "Góc giữa hai vectơ" },
  { label: "|u⃗|", snippet: "$|\\overrightarrow{u}|$", title: "Độ dài vectơ" },
  { label: "cos", snippet: "$\\cos(\\overrightarrow{u}, \\overrightarrow{v})$", title: "Côsin góc" },
  { label: "√a", snippet: "$\\sqrt{}$", title: "Căn bậc hai" },
  { label: "a/b", snippet: "$\\dfrac{}{}$", title: "Phân số" },
  { label: "°", snippet: "^\\circ", title: "Độ" },
];

const STARTER_PROMPTS = [
  "Làm sao xác định góc $(\\overrightarrow{AB}, \\overrightarrow{BC})$ không bị nhầm với góc trong $\\widehat{ABC}$?",
  "Hướng dẫn từng bước cách tìm toạ độ trực tâm $H$ của $\\triangle ABC$ khi biết toạ độ $A, B, C$.",
  "Cho $|\\overrightarrow{a}| = 2$, $|\\overrightarrow{b}| = 3$ và $(\\overrightarrow{a}, \\overrightarrow{b}) = 60^\\circ$. Gợi ý giúp em tính $|\\overrightarrow{a} + 2\\overrightarrow{b}|$.",
  "Giải thích ý nghĩa công thức công cơ học $A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{MN}| \\cdot \\cos(\\overrightarrow{F}, \\overrightarrow{MN})$.",
];

function createEmptySession(): ChatSession {
  const now = Date.now();
  return {
    id: `sess-${now}-${Math.random().toString(36).slice(2, 7)}`,
    title: "Hội thoại mới",
    updatedAt: now,
    messages: [
      {
        id: `welcome-${now}`,
        role: "model",
        text: "Chào em! Thầy là Gia sư Toán 10 KNTT đồng hành cùng em trong **Bài 11: Tích vô hướng của hai vectơ**. Em có thể gửi đề bài tập ngoài SGK hoặc chỗ nào còn vướng mắc, thầy sẽ gợi ý từng bước để em tự giải ra nhé!",
        createdAt: now,
      },
    ],
  };
}

function loadSessions(): ChatSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createEmptySession()];
    const parsed = JSON.parse(raw) as ChatSession[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [createEmptySession()];
    }
    return parsed;
  } catch {
    return [createEmptySession()];
  }
}

export const AiTutorTab: React.FC<AiTutorTabProps> = ({
  prefillPrompt,
  onConsumePrefill,
}) => {
  const [sessions, setSessions] = useState<ChatSession[]>(() => loadSessions());
  const [activeSessionId, setActiveSessionId] = useState<string>(() => loadSessions()[0].id);
  const [input, setInput] = useState<string>("");
  const [showFormulaBar, setShowFormulaBar] = useState<boolean>(true);
  const [showHistoryMobile, setShowHistoryMobile] = useState<boolean>(false);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // Ignore storage quota errors
    }
  }, [sessions]);

  // Ensure activeSessionId always points to an existing session
  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ?? sessions[0];

  useEffect(() => {
    if (prefillPrompt) {
      setInput(prefillPrompt);
      onConsumePrefill?.();
      textareaRef.current?.focus();
    }
  }, [prefillPrompt, onConsumePrefill]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeSession?.messages.length, isStreaming]);

  const handleNewSession = () => {
    if (isStreaming) return;
    const fresh = createEmptySession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(fresh.id);
    setErrorMsg(null);
    setShowHistoryMobile(false);
  };

  const handleDeleteSession = (id: string) => {
    if (isStreaming) return;
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id);
      if (remaining.length === 0) {
        const fresh = createEmptySession();
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (id === activeSessionId) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const insertFormulaSnippet = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setInput((prev) => `${prev}${prev ? " " : ""}${snippet}`);
      return;
    }
    const start = el.selectionStart ?? input.length;
    const end = el.selectionEnd ?? input.length;
    const nextValue = input.slice(0, start) + snippet + input.slice(end);
    setInput(nextValue);

    requestAnimationFrame(() => {
      el.focus();
      const cursorPos = start + snippet.length;
      el.setSelectionRange(cursorPos, cursorPos);
    });
  };

  const sendMessage = async (overrideText?: string) => {
    const textToSend = (overrideText ?? input).trim();
    if (!textToSend || isStreaming || !activeSession) return;

    setErrorMsg(null);
    if (!overrideText) {
      setInput("");
    }

    const now = Date.now();
    const userMsg: ChatMessage = {
      id: `usr-${now}`,
      role: "user",
      text: textToSend,
      createdAt: now,
    };

    const assistantMsgId = `mod-${now + 1}`;
    const assistantPlaceholder: ChatMessage = {
      id: assistantMsgId,
      role: "model",
      text: "",
      createdAt: now + 1,
    };

    // Derive session title from first real user prompt
    const isFirstUserMessage =
      activeSession.messages.filter((m) => m.role === "user").length === 0;
    const derivedTitle = isFirstUserMessage
      ? textToSend.replace(/\$+/g, "").slice(0, 42) + (textToSend.length > 42 ? "…" : "")
      : activeSession.title;

    const historyPayload = [...activeSession.messages, userMsg]
      .filter((m) => !m.id.startsWith("welcome-"))
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              title: derivedTitle,
              updatedAt: now,
              messages: [...s.messages, userMsg, assistantPlaceholder],
            }
          : s
      )
    );

    setIsStreaming(true);

    try {
      const response = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historyPayload }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(
          errData.error || `Lỗi máy chủ (${response.status}). Vui lòng thử lại.`
        );
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("Không thể đọc luồng phản hồi từ Gia sư AI.");
      }

      const decoder = new TextDecoder();
      let buffer = "";
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const jsonStr = trimmed.slice(5).trim();
          if (!jsonStr) continue;

          try {
            const payload = JSON.parse(jsonStr) as {
              text?: string;
              done?: boolean;
              error?: string;
            };
            if (payload.error) {
              throw new Error(payload.error);
            }
            if (payload.text) {
              accumulated += payload.text;
              setSessions((prev) =>
                prev.map((s) =>
                  s.id === activeSession.id
                    ? {
                        ...s,
                        updatedAt: Date.now(),
                        messages: s.messages.map((m) =>
                          m.id === assistantMsgId ? { ...m, text: accumulated } : m
                        ),
                      }
                    : s
                )
              );
            }
          } catch (parseErr) {
            if (parseErr instanceof Error && parseErr.message !== "Unexpected end of JSON input") {
              throw parseErr;
            }
          }
        }
      }

      if (!accumulated.trim()) {
        throw new Error("Gia sư AI chưa trả về nội dung. Em vui lòng gửi lại câu hỏi nhé.");
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Không thể kết nối với Gia sư AI lúc này.";
      setErrorMsg(msg);
      // Remove empty assistant placeholder if it didn't receive text
      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeSession.id
            ? {
                ...s,
                messages: s.messages.filter(
                  (m) => m.id !== assistantMsgId || m.text.trim().length > 0
                ),
              }
            : s
        )
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const hasMathPreview = input.includes("$") || input.includes("\\");

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            Phương pháp gợi mở từng bước · Tự động lưu lịch sử ôn tập
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            Gia sư AI Toán 10 KNTT
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHistoryMobile((v) => !v)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <History className="h-4 w-4" />
            Lịch sử ({sessions.length})
          </button>
          <button
            type="button"
            onClick={handleNewSession}
            disabled={isStreaming}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Cuộc trò chuyện mới
          </button>
        </div>
      </div>

      {/* Main Split: History Sidebar + Chat Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch min-h-[620px]">
        {/* History Sidebar */}
        <aside
          className={`lg:col-span-3 rounded-xl border border-slate-200 bg-white flex flex-col overflow-hidden ${
            showHistoryMobile ? "block" : "hidden lg:flex"
          }`}
        >
          <div className="border-b border-slate-200 px-4 py-3 flex items-center justify-between bg-slate-50/70">
            <span className="font-display text-xs font-bold text-slate-700">
              Lịch sử hội thoại
            </span>
            <span className="text-xs text-slate-500 tabular-nums">
              {sessions.length} phiên
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[560px]">
            {sessions.map((sess) => {
              const isCurrent = sess.id === activeSession?.id;
              const userTurns = sess.messages.filter((m) => m.role === "user").length;
              return (
                <div
                  key={sess.id}
                  className={`group flex items-start justify-between gap-2 px-3.5 py-3 transition-colors ${
                    isCurrent ? "bg-sky-50/80" : "hover:bg-slate-50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!isStreaming) {
                        setActiveSessionId(sess.id);
                        setShowHistoryMobile(false);
                      }
                    }}
                    className="flex-1 min-w-0 text-left space-y-0.5"
                  >
                    <div
                      className={`text-xs font-semibold truncate ${
                        isCurrent ? "text-sky-900" : "text-slate-800"
                      }`}
                    >
                      {sess.title}
                    </div>
                    <div className="text-[11px] text-slate-500 tabular-nums">
                      {userTurns} câu hỏi ·{" "}
                      {new Date(sess.updatedAt).toLocaleDateString("vi-VN")}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteSession(sess.id)}
                    disabled={isStreaming}
                    className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 opacity-75 group-hover:opacity-100 transition-colors shrink-0"
                    aria-label={`Xoá hội thoại ${sess.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Chat Workspace */}
        <div className="lg:col-span-9 rounded-xl border border-slate-200 bg-white flex flex-col overflow-hidden">
          {/* Messages Thread */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 max-h-[460px] bg-slate-50/30">
            {activeSession?.messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[78%] rounded-xl px-4 py-3 text-[15px] ${
                      isUser
                        ? "bg-sky-600 text-white"
                        : "border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    <div
                      className={`text-[11px] font-medium mb-1 ${
                        isUser ? "text-sky-100" : "text-slate-500"
                      }`}
                    >
                      {isUser ? "Học sinh" : "Gia sư Toán 10 KNTT"}
                    </div>
                    {msg.text ? (
                      <MathText
                        text={msg.text}
                        className={isUser ? "text-white [&_strong]:text-white" : ""}
                      />
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-slate-500 py-1">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-600" />
                        <span>Đang suy nghĩ bước gợi ý...</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Starter Prompts when session is fresh */}
          {activeSession &&
            activeSession.messages.filter((m) => m.role === "user").length === 0 && (
              <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-3">
                <div className="text-xs font-medium text-slate-500 mb-2">
                  Gợi ý câu hỏi nhanh:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {STARTER_PROMPTS.map((prompt, idx) => (
                    <button
                      key={`sp-${idx}`}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      disabled={isStreaming}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-700 hover:border-sky-300 hover:bg-sky-50/40 transition-colors"
                    >
                      <MathText text={prompt} />
                    </button>
                  ))}
                </div>
              </div>
            )}

          {/* Error Banner */}
          {errorMsg && (
            <div className="border-t border-rose-200 bg-rose-50 px-4 py-2.5 flex items-center gap-2 text-xs text-rose-800">
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Math Formula Input Bar + Composer */}
          <div className="border-t border-slate-200 bg-white p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowFormulaBar((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  showFormulaBar
                    ? "border-sky-300 bg-sky-50 text-sky-800"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Sigma className="h-3.5 w-3.5" />
                Thanh chèn công thức toán
              </button>
              <span className="text-[11px] text-slate-400">
                Hỗ trợ LaTeX $...$ · Nhấn Enter để gửi, Shift+Enter xuống dòng
              </span>
            </div>

            {showFormulaBar && (
              <div className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50/70 p-2">
                {FORMULA_BUTTONS.map((btn) => (
                  <button
                    key={btn.title}
                    type="button"
                    title={btn.title}
                    onClick={() => insertFormulaSnippet(btn.snippet)}
                    className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 hover:border-sky-400 hover:bg-sky-50 transition-colors whitespace-nowrap"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            )}

            {/* Live Math Preview of current draft */}
            {hasMathPreview && input.trim().length > 0 && (
              <div className="rounded-lg border border-sky-200 bg-sky-50/40 px-3 py-2 text-xs text-slate-800">
                <div className="text-[11px] font-medium text-sky-700 mb-0.5">
                  Xem trước công thức sẽ gửi:
                </div>
                <MathText text={input} />
              </div>
            )}

            <div className="flex items-end gap-2.5">
              <textarea
                ref={textareaRef}
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Nhập đề bài hoặc thắc mắc của em (ví dụ: Cho u⃗ = (2; -1)...) hoặc dùng thanh chèn công thức ở trên..."
                className="flex-1 resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => sendMessage()}
                disabled={isStreaming || !input.trim()}
                className="inline-flex h-[44px] items-center gap-1.5 rounded-lg bg-sky-600 px-4 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
              >
                {isStreaming ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                Gửi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

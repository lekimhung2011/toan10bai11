import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  CheckCheck,
} from "lucide-react";
import { LESSON_11_DATA } from "../data/lesson11Data";
import { MathText } from "./MathText";
import { SolutionDiagram, SolutionDiagramId } from "./SolutionDiagram";

const OPTION_LETTERS = ["A", "B", "C", "D"];
const TF_LETTERS = ["a", "b", "c", "d"];

function computeTrueFalseScore(correctCount: number): number {
  if (correctCount === 1) return 0.1;
  if (correctCount === 2) return 0.25;
  if (correctCount === 3) return 0.5;
  if (correctCount === 4) return 1.0;
  return 0;
}

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, "")
    .replace(/,/g, ".");
}

function isShortAnswerCorrect(userInput: string, accepted: string[]): boolean {
  const norm = normalizeAnswer(userInput);
  if (!norm) return false;
  return accepted.some((ans) => normalizeAnswer(ans) === norm);
}

export const QuizTab: React.FC = () => {
  const { multipleChoice, trueFalse, shortAnswer } = LESSON_11_DATA.quiz;

  // Part I state: selected option index per question (immediate check on click)
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  // Part II state: selected boolean per (questionId -> index -> boolean) + checked flag
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<number, boolean>>>({});
  const [tfChecked, setTfChecked] = useState<Record<string, boolean>>({});

  // Part III state: text input per questionId + checked flag
  const [saInputs, setSaInputs] = useState<Record<string, string>>({});
  const [saChecked, setSaChecked] = useState<Record<string, boolean>>({});

  // Score calculation (total = 10.00: Part I = 6 * 0.5 = 3.0, Part II = 2 * 1.0 = 2.0, Part III = 4 * 1.25 = 5.0)
  const mcqScore = multipleChoice.reduce((sum, q) => {
    const chosen = mcqAnswers[q.id];
    return sum + (chosen === q.correctIndex ? 0.5 : 0);
  }, 0);
  const mcqCorrectCount = multipleChoice.filter((q) => mcqAnswers[q.id] === q.correctIndex).length;

  const tfScore = trueFalse.reduce((sum, q) => {
    if (!tfChecked[q.id]) return sum;
    const answers = tfAnswers[q.id] || {};
    const correctSub = q.statements.filter((st, idx) => answers[idx] === st.isTrue).length;
    return sum + computeTrueFalseScore(correctSub);
  }, 0);

  const saScore = shortAnswer.reduce((sum, q) => {
    if (!saChecked[q.id]) return sum;
    return sum + (isShortAnswerCorrect(saInputs[q.id] || "", q.acceptedAnswers) ? 1.25 : 0);
  }, 0);
  const saCorrectCount = shortAnswer.filter(
    (q) => saChecked[q.id] && isShortAnswerCorrect(saInputs[q.id] || "", q.acceptedAnswers)
  ).length;

  const totalScore = mcqScore + tfScore + saScore;

  const handleGradeAll = () => {
    const nextTfChecked: Record<string, boolean> = {};
    trueFalse.forEach((q) => {
      nextTfChecked[q.id] = true;
    });
    setTfChecked(nextTfChecked);

    const nextSaChecked: Record<string, boolean> = {};
    shortAnswer.forEach((q) => {
      nextSaChecked[q.id] = true;
    });
    setSaChecked(nextSaChecked);
  };

  const handleResetAll = () => {
    setMcqAnswers({});
    setTfAnswers({});
    setTfChecked({});
    setSaInputs({});
    setSaChecked({});
  };

  const insertSymbolToSa = (qId: string, sym: string) => {
    setSaInputs((prev) => ({
      ...prev,
      [qId]: (prev[qId] || "") + sym,
    }));
  };

  return (
    <div className="space-y-8">
      {/* Header & Scoreboard */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500">
              Bộ đề kiểm tra cấu trúc mới · Dữ liệu tĩnh hiển thị tức thì
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
              Luyện tập kiểm tra Bài 11 (3 phần chuẩn)
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleGradeAll}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              <CheckCheck className="h-4 w-4" />
              Chấm toàn bộ bài
            </button>
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại đề
            </button>
          </div>
        </div>

        {/* Score Breakdown Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="text-xs text-slate-500">Phần I · Trắc nghiệm ABCD</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="font-mono tabular-nums text-lg font-bold text-slate-900">
                {mcqScore.toFixed(2)} <span className="text-xs font-normal text-slate-500">/ 3.00</span>
              </span>
              <span className="text-xs text-slate-500 tabular-nums">
                {mcqCorrectCount}/{multipleChoice.length} câu
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="text-xs text-slate-500">Phần II · Đúng / Sai</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="font-mono tabular-nums text-lg font-bold text-slate-900">
                {tfScore.toFixed(2)} <span className="text-xs font-normal text-slate-500">/ 2.00</span>
              </span>
              <span className="text-xs text-slate-500 tabular-nums">
                {Object.values(tfChecked).filter(Boolean).length}/{trueFalse.length} câu đã chấm
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="text-xs text-slate-500">Phần III · Trả lời ngắn</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="font-mono tabular-nums text-lg font-bold text-slate-900">
                {saScore.toFixed(2)} <span className="text-xs font-normal text-slate-500">/ 5.00</span>
              </span>
              <span className="text-xs text-slate-500 tabular-nums">
                {saCorrectCount}/{shortAnswer.length} câu
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-sky-800">
              <Award className="h-3.5 w-3.5 text-sky-600" />
              Tổng điểm hiện tại
            </div>
            <div className="mt-1 font-mono tabular-nums text-xl font-extrabold text-sky-900">
              {totalScore.toFixed(2)} <span className="text-xs font-medium text-sky-700">/ 10.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* PART I: Multiple Choice */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2.5">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Phần I. Trắc nghiệm nhiều lựa chọn (6 câu · 0,5 điểm/câu)
          </h2>
          <span className="text-xs text-slate-500">
            Chọn đáp án để chấm điểm và xem lời giải ngay
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {multipleChoice.map((q, qIdx) => {
            const chosen = mcqAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-slate-900">
                    Câu {qIdx + 1}
                  </span>
                  <span className="text-xs text-slate-500">
                    Mức độ: {q.level}
                  </span>
                </div>

                <MathText text={q.question} className="text-[15px] text-slate-800" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const rightOpt = optIdx === q.correctIndex;

                    let optionStyle =
                      "border-slate-200 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-300";
                    if (isAnswered) {
                      if (rightOpt) {
                        optionStyle = "border-emerald-400 bg-emerald-50 text-emerald-950";
                      } else if (selected && !rightOpt) {
                        optionStyle = "border-rose-400 bg-rose-50 text-rose-950";
                      } else {
                        optionStyle = "border-slate-200 bg-slate-50/50 text-slate-500";
                      }
                    }

                    return (
                      <button
                        key={`${q.id}-opt-${optIdx}`}
                        type="button"
                        onClick={() =>
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex items-start gap-3 rounded-lg border p-3.5 text-left text-sm transition-colors ${optionStyle}`}
                      >
                        <span className="font-mono font-bold text-xs px-2 py-0.5 rounded border border-current/20 shrink-0 mt-0.5">
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <div className="flex-1 min-w-0">
                          <MathText text={opt} />
                        </div>
                        {isAnswered && rightOpt && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        {isAnswered && selected && !rightOpt && (
                          <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`rounded-lg border p-3.5 text-sm space-y-1.5 ${
                      isCorrect
                        ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
                        : "border-rose-200 bg-rose-50/60 text-rose-950"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-xs">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span>Chính xác (+0,50 điểm)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600" />
                          <span>Chưa đúng · Đáp án đúng là {OPTION_LETTERS[q.correctIndex]}</span>
                        </>
                      )}
                    </div>
                    <SolutionDiagram
                      id={q.id as SolutionDiagramId}
                      caption={`Hình vẽ minh hoạ lời giải Câu ${qIdx + 1}`}
                    />
                    <MathText text={q.explanation} className="text-slate-800" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* PART II: True / False */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2.5">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Phần II. Trắc nghiệm Đúng / Sai (2 câu · tối đa 1,0 điểm/câu)
          </h2>
          <span className="text-xs text-slate-500">
            Quy tắc chuẩn: 1 ý = 0,10đ · 2 ý = 0,25đ · 3 ý = 0,50đ · 4 ý = 1,00đ
          </span>
        </div>

        <div className="space-y-5">
          {trueFalse.map((q, qIdx) => {
            const qAns = tfAnswers[q.id] || {};
            const checked = !!tfChecked[q.id];
            const correctCount = q.statements.filter(
              (st, i) => qAns[i] === st.isTrue
            ).length;
            const earned = checked ? computeTrueFalseScore(correctCount) : 0;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-slate-900">
                    Câu {qIdx + 1} (Đúng / Sai)
                  </span>
                  <span className="text-xs text-slate-500">
                    Mức độ: {q.level}
                  </span>
                </div>

                <MathText text={q.stem} className="text-[15px] text-slate-800" />

                <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 overflow-hidden">
                  {q.statements.map((st, stIdx) => {
                    const chosenVal = qAns[stIdx];
                    const isSubCorrect = chosenVal === st.isTrue;

                    return (
                      <div key={`${q.id}-st-${stIdx}`} className="p-4 space-y-2.5 bg-white">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-start gap-2.5 flex-1 min-w-0 text-sm text-slate-800">
                            <span className="font-mono font-bold text-slate-600 shrink-0">
                              {TF_LETTERS[stIdx]})
                            </span>
                            <div className="flex-1 min-w-0">
                              <MathText text={st.text} />
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setTfAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: { ...(prev[q.id] || {}), [stIdx]: true },
                                }))
                              }
                              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                                chosenVal === true
                                  ? "border-sky-600 bg-sky-600 text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              Đúng
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setTfAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: { ...(prev[q.id] || {}), [stIdx]: false },
                                }))
                              }
                              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                                chosenVal === false
                                  ? "border-sky-600 bg-sky-600 text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              Sai
                            </button>
                          </div>
                        </div>

                        {checked && (
                          <div
                            className={`rounded-md border px-3 py-2 text-xs space-y-1 ${
                              isSubCorrect
                                ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                                : "border-rose-200 bg-rose-50/70 text-rose-950"
                            }`}
                          >
                            <div className="flex items-center gap-1.5 font-semibold">
                              {isSubCorrect ? (
                                <>
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                                  <span>Đúng ({st.isTrue ? "Mệnh đề Đúng" : "Mệnh đề Sai"})</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="h-3.5 w-3.5 text-rose-600" />
                                  <span>
                                    Chưa đúng · Đáp án chuẩn: {st.isTrue ? "Đúng" : "Sai"}
                                  </span>
                                </>
                              )}
                            </div>
                            <MathText text={st.explanation} className="text-slate-800" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setTfChecked((prev) => ({ ...prev, [q.id]: true }))
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    Chấm điểm câu này
                  </button>

                  {checked && (
                    <div className="space-y-2">
                      <div className="text-xs font-medium text-slate-700 tabular-nums">
                        Đúng <strong className="text-slate-900">{correctCount}/4</strong> ý · Đạt{" "}
                        <strong className="font-mono text-sky-700">{earned.toFixed(2)} điểm</strong>
                      </div>
                    </div>
                  )}
                </div>

                {checked && (
                  <SolutionDiagram
                    id={q.id as SolutionDiagramId}
                    caption={`Hình vẽ minh hoạ lời giải Câu ${qIdx + 1} (Đúng / Sai)`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* PART III: Short Answer */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2.5">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Phần III. Trả lời ngắn (4 câu · 1,25 điểm/câu)
          </h2>
          <span className="text-xs text-slate-500">
            Nhập kết quả số (hỗ trợ dấu thập phân . hoặc , và phân số dạng a/b)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shortAnswer.map((q, qIdx) => {
            const val = saInputs[q.id] || "";
            const checked = !!saChecked[q.id];
            const correct = checked && isShortAnswerCorrect(val, q.acceptedAnswers);

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-900">
                      Câu {qIdx + 1}
                    </span>
                    <span className="text-xs text-slate-500">Mức độ: {q.level}</span>
                  </div>
                  <MathText text={q.question} className="text-[15px] text-slate-800" />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        setSaInputs((prev) => ({ ...prev, [q.id]: nextVal }));
                        if (saChecked[q.id]) {
                          setSaChecked((prev) => ({ ...prev, [q.id]: false }));
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          setSaChecked((prev) => ({ ...prev, [q.id]: true }));
                        }
                      }}
                      placeholder="Nhập đáp số..."
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono tabular-nums text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                      aria-label={`Đáp số câu trả lời ngắn ${qIdx + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSaChecked((prev) => ({ ...prev, [q.id]: true }))
                      }
                      className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      Kiểm tra
                    </button>
                  </div>

                  {/* Quick helper keys for negative sign, decimal, fraction */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span>Chèn nhanh:</span>
                    {["-", ".", "/"].map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => insertSymbolToSa(q.id, sym)}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-slate-700 hover:bg-slate-100"
                      >
                        {sym}
                      </button>
                    ))}
                  </div>

                  {checked && (
                    <div
                      className={`rounded-lg border p-3.5 text-sm space-y-1.5 ${
                        correct
                          ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                          : "border-rose-200 bg-rose-50/70 text-rose-950"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-semibold text-xs">
                        {correct ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span>Chính xác (+1,25 điểm)</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 text-rose-600" />
                            <span>Chưa đúng · Đáp án chuẩn: {q.answer}</span>
                          </>
                        )}
                      </div>
                      <SolutionDiagram
                        id={q.id as SolutionDiagramId}
                        caption={`Hình vẽ minh hoạ lời giải Câu ${qIdx + 1} (Trả lời ngắn)`}
                      />
                      <MathText text={q.explanation} className="text-slate-800" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

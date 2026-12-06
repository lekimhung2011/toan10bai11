import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Eye,
  Lightbulb,
} from "lucide-react";
import { LESSON_11_DATA } from "../data/lesson11Data";
import { MathText } from "./MathText";
import { SolutionDiagram, SolutionDiagramId } from "./SolutionDiagram";

const EXAMPLE_NAME_TO_DIAGRAM: Record<string, SolutionDiagramId> = {
  "HĐ1 (Hình 4.39)": "hd1",
  "Ví dụ 1": "vd1",
  "Luyện tập 1": "lt1",
  "Ví dụ 2": "vd2",
  "Luyện tập 2": "lt2",
  "Ví dụ 3": "vd3",
  "Luyện tập 3": "lt3",
  "Ví dụ 4 (Trang 69)": "vd4",
};

interface TextbookTabProps {
  onAskTutor: (prompt: string) => void;
}

type FilterCategory = "all" | "activities" | "practice" | "exercises";

interface UnifiedTextbookItem {
  id: string;
  name: string;
  pageLabel: string;
  group: "activities" | "practice" | "exercises";
  groupLabel: string;
  problem: string;
  hint: string;
  solution: string;
  hasFigure439?: boolean;
  diagramId?: SolutionDiagramId;
}

/**
 * Clean geometric SVG diagram for Hình 4.39 in HĐ1 (Trang 66).
 */
const Figure439Diagram: React.FC = () => {
  return (
    <div className="my-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3 flex flex-col items-center">
      <svg
        viewBox="0 0 380 210"
        className="w-full max-w-[360px] h-auto"
        role="img"
        aria-label="Hình 4.39: Tam giác ABC có góc A = 60 độ, góc C = 80 độ, tia đối CD của CA, góc CBD = 30 độ"
      >
        <defs>
          <marker id="fig-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
          </marker>
        </defs>
        {/* Coordinates approximate angles: A(45,170), C(195,170), D(335,170), B(162,55) */}
        <line x1="45" y1="170" x2="345" y2="170" stroke="#334155" strokeWidth="1.8" />
        <line x1="45" y1="170" x2="162" y2="55" stroke="#0284c7" strokeWidth="2" />
        <line x1="162" y1="55" x2="195" y2="170" stroke="#334155" strokeWidth="1.8" />
        <line x1="162" y1="55" x2="330" y2="170" stroke="#059669" strokeWidth="1.8" />

        {/* Angle markers */}
        <path d="M 73 170 A 28 28 0 0 0 65 150" fill="none" stroke="#0284c7" strokeWidth="1.4" />
        <text x="76" y="158" fontSize="11" fill="#0369a1" fontWeight="600">60°</text>

        <path d="M 173 170 A 22 22 0 0 1 189 149" fill="none" stroke="#475569" strokeWidth="1.4" />
        <text x="155" y="152" fontSize="11" fill="#334155" fontWeight="600">80°</text>

        <path d="M 171 84 A 30 30 0 0 0 187 72" fill="none" stroke="#059669" strokeWidth="1.4" />
        <text x="188" y="88" fontSize="11" fill="#065f46" fontWeight="600">30°</text>

        {/* Vertices */}
        <circle cx="45" cy="170" r="3" fill="#0f172a" />
        <circle cx="162" cy="55" r="3" fill="#0f172a" />
        <circle cx="195" cy="170" r="3" fill="#0f172a" />
        <circle cx="330" cy="170" r="3" fill="#0f172a" />

        <text x="34" y="185" fontSize="13" fontWeight="700" fill="#0f172a">A</text>
        <text x="160" y="44" fontSize="13" fontWeight="700" fill="#0f172a" textAnchor="middle">B</text>
        <text x="195" y="187" fontSize="13" fontWeight="700" fill="#0f172a" textAnchor="middle">C</text>
        <text x="334" y="185" fontSize="13" fontWeight="700" fill="#0f172a">D</text>
      </svg>
      <span className="text-xs text-slate-500 mt-1">Hình 4.39 · Minh hoạ HĐ1 (Trang 66)</span>
    </div>
  );
};

export const TextbookTab: React.FC<TextbookTabProps> = ({ onAskTutor }) => {
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [hintsOpen, setHintsOpen] = useState<Record<string, boolean>>({});
  const [solutionsOpen, setSolutionsOpen] = useState<Record<string, boolean>>({});

  // Build unified list covering HĐ1, Ví dụ 1-4, Luyện tập 1-4, Vận dụng, Bài 4.21-4.26
  const items: UnifiedTextbookItem[] = [];

  LESSON_11_DATA.sections.forEach((sec) => {
    sec.examples.forEach((ex, idx) => {
      const isPractice = ex.name.toLowerCase().includes("luyện tập");
      items.push({
        id: `${sec.id}-${idx}`,
        name: ex.name,
        pageLabel: `Trang ${sec.page}`,
        group: isPractice ? "practice" : "activities",
        groupLabel: isPractice ? "Luyện tập" : ex.name.startsWith("HĐ") ? "Hoạt động" : "Ví dụ SGK",
        problem: ex.problem,
        hint: ex.hint,
        solution: ex.solution,
        hasFigure439: ex.name.includes("4.39"),
        diagramId: EXAMPLE_NAME_TO_DIAGRAM[ex.name],
      });
    });
  });

  LESSON_11_DATA.exercises.forEach((ex) => {
    items.push({
      id: ex.id,
      name: ex.name,
      pageLabel: `Trang ${ex.page}`,
      group: ex.category === "exercise" ? "exercises" : "practice",
      groupLabel:
        ex.category === "practice"
          ? "Luyện tập"
          : ex.category === "application"
          ? "Vận dụng"
          : "Bài tập SGK",
      problem: ex.problem,
      hint: ex.hint,
      solution: ex.solution,
      diagramId: ex.id as SolutionDiagramId,
    });
  });

  const filteredItems =
    filter === "all" ? items : items.filter((item) => item.group === filter);

  const toggleHint = (id: string) =>
    setHintsOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleSolution = (id: string) =>
    setSolutionsOpen((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-6">
      {/* Header & Filter */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            Toán 10 · Kết nối tri thức với cuộc sống · Trang 66–70
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            SGK Tương tác: Hoạt động, Ví dụ & Bài tập
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
          {(
            [
              { id: "all", label: `Tất cả (${items.length})` },
              { id: "activities", label: "HĐ & Ví dụ 1–4" },
              { id: "practice", label: "Luyện tập & Vận dụng" },
              { id: "exercises", label: "Bài tập 4.21–4.26" },
            ] as { id: FilterCategory; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? "bg-white text-sky-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Problem Cards */}
      <div className="grid grid-cols-1 gap-4">
        {filteredItems.map((item) => {
          const hintVisible = !!hintsOpen[item.id];
          const solutionVisible = !!solutionsOpen[item.id];

          return (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {item.name}
                </h2>
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <span>{item.groupLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.pageLabel}</span>
                </div>
              </div>

              {item.hasFigure439 && <Figure439Diagram />}

              <MathText text={item.problem} className="text-[15px] text-slate-800" />

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => toggleHint(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    hintVisible
                      ? "border-amber-300 bg-amber-50 text-amber-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Lightbulb className="h-4 w-4 text-amber-600" />
                  Gợi ý từng bước
                  {hintVisible ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleSolution(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    solutionVisible
                      ? "border-sky-300 bg-sky-50 text-sky-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Eye className="h-4 w-4 text-sky-600" />
                  Lời giải chi tiết
                  {solutionVisible ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAskTutor(
                      `Thầy/cô gợi ý giúp em bài "${item.name}":\n${item.problem}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                >
                  Hỏi thêm Gia sư AI
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {hintVisible && (
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
                  <div className="font-semibold text-xs text-amber-800 mb-1.5">
                    Gợi ý từng bước
                  </div>
                  <MathText text={item.hint} />
                </div>
              )}

              {solutionVisible && (
                <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-4 text-sm text-slate-900">
                  <div className="font-semibold text-xs text-sky-800 mb-1.5">
                    Lời giải chi tiết
                  </div>
                  {item.diagramId && (
                    <SolutionDiagram
                      id={item.diagramId}
                      caption={`Hình vẽ minh hoạ lời giải ${item.name}`}
                    />
                  )}
                  <MathText text={item.solution} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};

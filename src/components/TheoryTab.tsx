import React, { useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Eye,
  Lightbulb,
  MoveRight,
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  MinusCircle,
  XCircle,
} from "lucide-react";
import { LESSON_11_DATA, SPECIAL_COSINE_TABLE } from "../data/lesson11Data";
import { Formula, MathText } from "./MathText";
import { SolutionDiagram, SolutionDiagramId } from "./SolutionDiagram";

const EXAMPLE_DIAGRAM_MAP: Record<string, SolutionDiagramId> = {
  "HĐ1 (Hình 4.39)": "hd1",
  "Ví dụ 1": "vd1",
  "Luyện tập 1": "lt1",
  "Ví dụ 2": "vd2",
  "Luyện tập 2": "lt2",
  "Ví dụ 3": "vd3",
  "Luyện tập 3": "lt3",
  "Ví dụ 4 (Trang 69)": "vd4",
};

interface TheoryTabProps {
  onAskTutor?: (prompt: string) => void;
  onGoToLab?: () => void;
}

/**
 * Interactive SVG 1: Angle between two vectors & translation to a common origin.
 */
const AngleTranslationSandbox: React.FC = () => {
  const [angleDeg, setAngleDeg] = useState<number>(120);
  const [translatePct, setTranslatePct] = useState<number>(100);
  const [showHeadToTailTrap, setShowHeadToTailTrap] = useState<boolean>(false);

  // Canvas dimensions
  const width = 560;
  const height = 340;
  const originA = { x: 185, y: 225 };
  const lenU = 135;
  const lenV = 125;

  // Vector u points horizontally right from A (or slightly up if head-to-tail mode)
  const uEnd = { x: originA.x + lenU, y: originA.y };

  // In "head-to-tail" trap mode, v originally starts at B = uEnd (like AB and BC).
  // When translatePct = 0, v starts at separated point; when translatePct = 100, v starts at originA.
  const separatedOrigin = showHeadToTailTrap
    ? { x: uEnd.x, y: uEnd.y }
    : { x: 350, y: 120 };

  const t = translatePct / 100;
  const vStart = {
    x: separatedOrigin.x * (1 - t) + originA.x * t,
    y: separatedOrigin.y * (1 - t) + originA.y * t,
  };

  const rad = (angleDeg * Math.PI) / 180;
  // Angle measured counterclockwise from positive x-axis
  const vEnd = {
    x: vStart.x + lenV * Math.cos(rad),
    y: vStart.y - lenV * Math.sin(rad),
  };

  // Arc for common-origin angle when t > 0.85
  const arcR = 46;
  const arcEndX = originA.x + arcR * Math.cos(rad);
  const arcEndY = originA.y - arcR * Math.sin(rad);
  const largeArc = angleDeg > 180 ? 1 : 0;

  // Interior angle arc when in head-to-tail trap mode (angle ABC = 180 - angleDeg)
  const interiorDeg = 180 - angleDeg;
  const trapArcR = 34;

  const angleStateLabel =
    angleDeg === 0
      ? "Cùng hướng (0°)"
      : angleDeg < 90
      ? "Góc nhọn (< 90°)"
      : angleDeg === 90
      ? "Vuông góc (90°)"
      : angleDeg < 180
      ? "Góc tù (> 90°)"
      : "Ngược hướng (180°)";

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Mô phỏng tương tác: Đưa hai vectơ về chung điểm gốc
          </h4>
          <p className="text-xs text-slate-500">
            Kéo thanh tịnh tiến để quan sát cách xác định góc <Formula latex="(\overrightarrow{u}, \overrightarrow{v})" /> chuẩn xác
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-200/70 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setShowHeadToTailTrap(false);
              setTranslatePct(100);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              !showHeadToTailTrap
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Hai vectơ tự do
          </button>
          <button
            type="button"
            onClick={() => {
              setShowHeadToTailTrap(true);
              setTranslatePct(0);
              setAngleDeg(120);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              showHeadToTailTrap
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Bẫy nối đuôi (AB, BC)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-4 bg-slate-50/40 border-b lg:border-b-0 lg:border-r border-slate-200 flex items-center justify-center">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full max-w-[560px] h-auto select-none"
            role="img"
            aria-label="Mô phỏng tịnh tiến hai vectơ về chung gốc A"
          >
            <defs>
              <pattern id="theory-grid-1" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#e2e8f0" strokeWidth="0.7" />
              </pattern>
              <marker id="arrow-u-1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7" />
              </marker>
              <marker id="arrow-v-1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669" />
              </marker>
              <marker id="arrow-v-ghost" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#94a3b8" />
              </marker>
            </defs>

            <rect width={width} height={height} fill="url(#theory-grid-1)" rx="8" />

            {/* Ghost original v when translated */}
            {t > 0.05 && (
              <g opacity={0.55}>
                <line
                  x1={separatedOrigin.x}
                  y1={separatedOrigin.y}
                  x2={separatedOrigin.x + lenV * Math.cos(rad)}
                  y2={separatedOrigin.y - lenV * Math.sin(rad)}
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  markerEnd="url(#arrow-v-ghost)"
                />
                <text
                  x={separatedOrigin.x + (lenV * Math.cos(rad)) / 2 + 8}
                  y={separatedOrigin.y - (lenV * Math.sin(rad)) / 2 - 8}
                  fill="#64748b"
                  fontSize="12"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {showHeadToTailTrap ? "BC (ban đầu)" : "v (vị trí cũ)"}
                </text>
              </g>
            )}

            {/* Angle arc when close to common origin */}
            {t > 0.85 && angleDeg > 0 && angleDeg < 180 && (
              <g opacity={(t - 0.85) / 0.15}>
                <path
                  d={`M ${originA.x + arcR} ${originA.y} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcEndX} ${arcEndY} L ${originA.x} ${originA.y} Z`}
                  fill="rgba(2, 132, 199, 0.12)"
                />
                <path
                  d={`M ${originA.x + arcR} ${originA.y} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcEndX} ${arcEndY}`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2"
                />
                {angleDeg === 90 && (
                  <path
                    d={`M ${originA.x + 14} ${originA.y} L ${originA.x + 14} ${originA.y - 14} L ${originA.x} ${originA.y - 14}`}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="1.6"
                  />
                )}
                <text
                  x={originA.x + (arcR + 18) * Math.cos(rad / 2)}
                  y={originA.y - (arcR + 18) * Math.sin(rad / 2) + 4}
                  fill="#0369a1"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  textAnchor="middle"
                >
                  {angleDeg}°
                </text>
              </g>
            )}

            {/* Head-to-tail trap interior angle highlight */}
            {showHeadToTailTrap && t < 0.2 && angleDeg > 0 && angleDeg < 180 && (
              <g>
                <path
                  d={`M ${uEnd.x - trapArcR} ${uEnd.y} A ${trapArcR} ${trapArcR} 0 0 1 ${
                    uEnd.x + trapArcR * Math.cos(rad)
                  } ${uEnd.y - trapArcR * Math.sin(rad)}`}
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
                <text
                  x={uEnd.x - 42}
                  y={uEnd.y - 26}
                  fill="#b45309"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="DM Sans, sans-serif"
                >
                  Góc trong B = {interiorDeg}° (Chưa chung gốc!)
                </text>
              </g>
            )}

            {/* Vector u (AB) */}
            <line
              x1={originA.x}
              y1={originA.y}
              x2={uEnd.x}
              y2={uEnd.y}
              stroke="#0284c7"
              strokeWidth="3"
              markerEnd="url(#arrow-u-1)"
            />
            <circle cx={originA.x} cy={originA.y} r="4.5" fill="#0f172a" />
            <text
              x={originA.x - 14}
              y={originA.y + 18}
              fill="#0f172a"
              fontSize="13"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              A
            </text>
            <text
              x={uEnd.x + 8}
              y={uEnd.y + 18}
              fill="#0284c7"
              fontSize="13"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {showHeadToTailTrap ? "B" : "B"}
            </text>
            <text
              x={originA.x + lenU / 2}
              y={originA.y + 20}
              fill="#0284c7"
              fontSize="13"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
              textAnchor="middle"
            >
              {showHeadToTailTrap ? "vectơ AB" : "vectơ u"}
            </text>

            {/* Vector v (or BC) */}
            <line
              x1={vStart.x}
              y1={vStart.y}
              x2={vEnd.x}
              y2={vEnd.y}
              stroke="#059669"
              strokeWidth="3"
              markerEnd="url(#arrow-v-1)"
            />
            <circle cx={vStart.x} cy={vStart.y} r="3.5" fill="#059669" />
            <text
              x={vEnd.x + 10 * Math.cos(rad)}
              y={vEnd.y - 10 * Math.sin(rad) - 6}
              fill="#059669"
              fontSize="13"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {showHeadToTailTrap ? (t > 0.85 ? "C'" : "C") : "C"}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Tiến trình tịnh tiến về gốc A</span>
                <span className="font-mono tabular-nums text-sky-700 font-semibold">
                  {translatePct}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={translatePct}
                onChange={(e) => setTranslatePct(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
                aria-label="Tiến trình tịnh tiến vectơ về chung điểm gốc"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>Vị trí tách rời</span>
                <span>Chung gốc A</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Số đo góc <Formula latex="(\overrightarrow{u}, \overrightarrow{v})" /></span>
                <span className="font-mono tabular-nums text-slate-900 font-semibold">
                  {angleDeg}°
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                step={5}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
                aria-label="Điều chỉnh góc giữa hai vectơ"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[0, 30, 45, 60, 90, 120, 150, 180].map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => {
                      setAngleDeg(deg);
                      setTranslatePct(100);
                    }}
                    className={`px-2 py-1 text-xs font-mono tabular-nums rounded border transition-colors ${
                      angleDeg === deg
                        ? "border-sky-600 bg-sky-50 text-sky-800 font-semibold"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {deg}°
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-xs">Phân loại góc</span>
              <span className="font-medium text-slate-900 text-xs">{angleStateLabel}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-xs">Giá trị <Formula latex="\cos(\overrightarrow{u}, \overrightarrow{v})" /></span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {Math.cos(rad).toFixed(3)}
              </span>
            </div>
            {showHeadToTailTrap && (
              <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-md p-2 leading-relaxed">
                <MathText text={`Khi góc trong $\\widehat{ABC} = ${interiorDeg}^\\circ$, góc $(\\overrightarrow{AB}, \\overrightarrow{BC})$ thực tế bằng $180^\\circ - ${interiorDeg}^\\circ = ${angleDeg}^\\circ$!`} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Interactive SVG 2: Mechanical work & dot product sign visualization.
 */
const WorkDotProductSandbox: React.FC = () => {
  const [force, setForce] = useState<number>(80);
  const [distance, setDistance] = useState<number>(10);
  const [angleDeg, setAngleDeg] = useState<number>(60);

  const rad = (angleDeg * Math.PI) / 180;
  const cosVal = Math.cos(rad);
  const work = force * distance * cosVal;
  const projForce = force * cosVal;

  const signState =
    Math.abs(work) < 1e-6
      ? {
          label: "Bằng 0 · Lực vuông góc phương chuyển dời",
          tone: "text-slate-700 bg-slate-100 border-slate-300",
          icon: <MinusCircle className="h-4 w-4 text-slate-600 shrink-0" />,
        }
      : work > 0
      ? {
          label: "Dương (+) · Góc nhọn (Công phát động)",
          tone: "text-emerald-800 bg-emerald-50 border-emerald-200",
          icon: <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />,
        }
      : {
          label: "Âm (-) · Góc tù (Công cản)",
          tone: "text-rose-800 bg-rose-50 border-rose-200",
          icon: <XCircle className="h-4 w-4 text-rose-600 shrink-0" />,
        };

  // SVG coordinates
  const originM = { x: 140, y: 215 };
  const mnLenPx = 120 + (distance / 20) * 140; // 134 to 260 px
  const pointN = { x: originM.x + mnLenPx, y: originM.y };
  const fLenPx = 50 + (force / 150) * 90;
  const fTip = {
    x: originM.x + fLenPx * Math.cos(rad),
    y: originM.y - fLenPx * Math.sin(rad),
  };
  const projTipX = fTip.x;

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Mô phỏng tương tác: Công cơ học & Dấu của tích vô hướng
          </h4>
          <p className="text-xs text-slate-500">
            Quan sát độ dài hình chiếu của lực <Formula latex="\overrightarrow{F}" /> lên phương chuyển động <Formula latex="MN" /> và dấu của <Formula latex="A = \overrightarrow{F} \cdot \overrightarrow{MN}" />
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForce(80);
            setDistance(10);
            setAngleDeg(60);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Đặt lại
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-4 bg-slate-50/40 border-b lg:border-b-0 lg:border-r border-slate-200 flex items-center justify-center">
          <svg
            viewBox="0 0 560 300"
            className="w-full max-w-[560px] h-auto select-none"
            role="img"
            aria-label="Mô phỏng công cơ học của lực F trên đoạn MN"
          >
            <defs>
              <marker id="arrow-mn" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669" />
              </marker>
              <marker id="arrow-force" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7" />
              </marker>
            </defs>

            {/* Horizontal floor */}
            <line x1="25" y1={originM.y + 18} x2="535" y2={originM.y + 18} stroke="#cbd5e1" strokeWidth="2" />
            <line x1="25" y1={originM.y} x2="535" y2={originM.y} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />

            {/* Moving block at M */}
            <rect
              x={originM.x - 22}
              y={originM.y - 18}
              width="44"
              height="36"
              rx="4"
              fill="#f1f5f9"
              stroke="#64748b"
              strokeWidth="1.8"
            />
            {/* Ghost target block at N */}
            <rect
              x={pointN.x - 22}
              y={pointN.y - 18}
              width="44"
              height="36"
              rx="4"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* Orthogonal projection line from F tip onto horizontal */}
            {angleDeg > 0 && angleDeg < 180 && (
              <>
                <line
                  x1={fTip.x}
                  y1={fTip.y}
                  x2={projTipX}
                  y2={originM.y}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <line
                  x1={originM.x}
                  y1={originM.y - 4}
                  x2={projTipX}
                  y2={originM.y - 4}
                  stroke={work >= 0 ? "#0284c7" : "#e11d48"}
                  strokeWidth="3.5"
                  opacity="0.45"
                />
              </>
            )}

            {/* Angle arc */}
            {angleDeg > 0 && angleDeg < 180 && (
              <>
                <path
                  d={`M ${originM.x + 36} ${originM.y} A 36 36 0 ${angleDeg > 180 ? 1 : 0} 0 ${
                    originM.x + 36 * Math.cos(rad)
                  } ${originM.y - 36 * Math.sin(rad)}`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="1.8"
                />
                <text
                  x={originM.x + 52 * Math.cos(rad / 2)}
                  y={originM.y - 52 * Math.sin(rad / 2) + 4}
                  fill="#0369a1"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  textAnchor="middle"
                >
                  {angleDeg}°
                </text>
              </>
            )}

            {/* Displacement vector MN */}
            <line
              x1={originM.x}
              y1={originM.y}
              x2={pointN.x}
              y2={pointN.y}
              stroke="#059669"
              strokeWidth="3"
              markerEnd="url(#arrow-mn)"
            />
            <circle cx={originM.x} cy={originM.y} r="4" fill="#0f172a" />
            <text x={originM.x - 6} y={originM.y + 34} fill="#0f172a" fontSize="13" fontWeight="700">
              M
            </text>
            <text x={pointN.x - 4} y={pointN.y + 34} fill="#059669" fontSize="13" fontWeight="700">
              N
            </text>
            <text
              x={(originM.x + pointN.x) / 2}
              y={originM.y + 38}
              fill="#059669"
              fontSize="12"
              fontWeight="600"
              textAnchor="middle"
            >
              |MN| = {distance} m
            </text>

            {/* Force vector F */}
            <line
              x1={originM.x}
              y1={originM.y}
              x2={fTip.x}
              y2={fTip.y}
              stroke="#0284c7"
              strokeWidth="3.2"
              markerEnd="url(#arrow-force)"
            />
            <text
              x={fTip.x + 10 * Math.cos(rad)}
              y={fTip.y - 10 * Math.sin(rad) - 6}
              fill="#0284c7"
              fontSize="13"
              fontWeight="700"
              textAnchor="middle"
            >
              F = {force} N
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Độ lớn lực <Formula latex="|\overrightarrow{F}|" /></span>
                <span className="font-mono tabular-nums font-semibold text-sky-700">{force} N</span>
              </div>
              <input
                type="range"
                min={20}
                max={150}
                step={5}
                value={force}
                onChange={(e) => setForce(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
                aria-label="Độ lớn lực F"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Quãng đường <Formula latex="|\overrightarrow{MN}|" /></span>
                <span className="font-mono tabular-nums font-semibold text-emerald-700">{distance} m</span>
              </div>
              <input
                type="range"
                min={2}
                max={20}
                step={1}
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
                aria-label="Quãng đường MN"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Góc <Formula latex="(\overrightarrow{F}, \overrightarrow{MN})" /></span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                step={5}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full accent-slate-800 cursor-pointer"
                aria-label="Góc giữa lực F và độ dời MN"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <div className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${signState.tone}`}>
              {signState.icon}
              <span>{signState.label}</span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Thành phần lực theo phương MN:</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {projForce.toFixed(1)} N
                </span>
              </div>
              <div className="flex items-center justify-between text-sm pt-1 border-t border-slate-200">
                <span className="font-medium text-slate-700">Công cơ học <Formula latex="A" />:</span>
                <span className="font-mono tabular-nums text-base font-bold text-slate-900">
                  {Math.abs(work) < 1e-6 ? "0" : work.toFixed(1)} J
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TheoryTab: React.FC<TheoryTabProps> = ({ onAskTutor, onGoToLab }) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(LESSON_11_DATA.sections[0].id);
  const [expandedHints, setExpandedHints] = useState<Record<string, boolean>>({});
  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});

  const activeSection =
    LESSON_11_DATA.sections.find((s) => s.id === activeSectionId) ?? LESSON_11_DATA.sections[0];

  const toggleHint = (key: string) =>
    setExpandedHints((prev) => ({ ...prev, [key]: !prev[key] }));
  const toggleSolution = (key: string) =>
    setExpandedSolutions((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-6">
      {/* Section Header & Segmented Selector */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            {LESSON_11_DATA.book} · Lý thuyết trọng tâm
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
            {LESSON_11_DATA.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200">
          {LESSON_11_DATA.sections.map((sec) => {
            const isActive = sec.id === activeSection.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSectionId(sec.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-white text-sky-700 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {sec.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Section Content */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-slate-900">
            {activeSection.title}
          </h2>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            SGK Trang {activeSection.page}
          </span>
        </div>

        {/* Core Theory Blocks */}
        <div className="grid grid-cols-1 gap-3">
          {activeSection.theory.map((item, idx) => (
            <div
              key={`${activeSection.id}-th-${idx}`}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 text-[15px] text-slate-800"
            >
              <div className="flex items-start gap-3.5">
                <span className="font-mono tabular-nums text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 rounded-md px-2 py-1 mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <MathText text={item} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pitfall Alert Box (No thick left accent stripe!) */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 flex-1 min-w-0">
              <div className="font-display text-sm font-bold text-amber-950">
                Mẹo tránh bẫy thường gặp
              </div>
              <MathText text={activeSection.pitfall} className="text-sm text-amber-900" />
            </div>
          </div>
        </div>

        {/* Section-specific Interactive Simulations & Reference Tables */}
        {activeSection.id === "muc-1" && (
          <div className="space-y-6">
            <AngleTranslationSandbox />

            {/* Special Cosine Values Table */}
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
                <h4 className="font-display text-sm font-semibold text-slate-900">
                  Bảng giá trị <Formula latex="\cos(\overrightarrow{u}, \overrightarrow{v})" /> các góc đặc biệt
                </h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-500">
                      <th className="px-4 py-3 whitespace-nowrap">Góc <Formula latex="(\overrightarrow{u}, \overrightarrow{v})" /></th>
                      {SPECIAL_COSINE_TABLE.map((col) => (
                        <th key={col.degree} className="px-3 py-3 text-center font-mono tabular-nums text-slate-900">
                          {col.degree}°
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-4 py-3.5 font-medium text-slate-700 whitespace-nowrap">
                        <Formula latex="\cos(\overrightarrow{u}, \overrightarrow{v})" />
                      </td>
                      {SPECIAL_COSINE_TABLE.map((col) => (
                        <td key={col.degree} className="px-3 py-3.5 text-center">
                          <Formula latex={col.cosLatex} />
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-slate-50/40 text-xs text-slate-500">
                      <td className="px-4 py-2.5 font-medium whitespace-nowrap">Trạng thái</td>
                      {SPECIAL_COSINE_TABLE.map((col) => (
                        <td key={col.degree} className="px-2 py-2.5 text-center whitespace-nowrap">
                          {col.note}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeSection.id === "muc-2" && <WorkDotProductSandbox />}

        {activeSection.id === "muc-3" && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-display text-base font-semibold text-slate-900">
                Thử nghiệm ngay công thức toạ độ trên hệ trục Oxy
              </h4>
              <p className="text-sm text-slate-600">
                Kéo thả trực tiếp hai vectơ <Formula latex="\overrightarrow{u}(x_1; y_1)" /> và <Formula latex="\overrightarrow{v}(x_2; y_2)" /> để xem tích vô hướng và góc thay đổi theo thời gian thực.
              </p>
            </div>
            {onGoToLab && (
              <button
                type="button"
                onClick={onGoToLab}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
              >
                <MoveRight className="h-4 w-4" />
                Mở Phòng thí nghiệm
              </button>
            )}
          </div>
        )}

        {/* Section Examples & Activities */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Hoạt động & Ví dụ minh hoạ trong mục này
            </h3>
            <span className="text-xs text-slate-500 tabular-nums">
              {activeSection.examples.length} nội dung SGK
            </span>
          </div>

          <div className="space-y-4">
            {activeSection.examples.map((ex, i) => {
              const key = `${activeSection.id}-ex-${i}`;
              const hintOpen = !!expandedHints[key];
              const solOpen = !!expandedSolutions[key];

              return (
                <div
                  key={key}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-slate-900">
                      {ex.name}
                    </h4>
                    <span className="text-xs text-slate-500">
                      SGK Trang {activeSection.page} · Có lời giải sẵn
                    </span>
                  </div>

                  <MathText text={ex.problem} className="text-[15px] text-slate-800" />

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleHint(key)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        hintOpen
                          ? "border-amber-300 bg-amber-50 text-amber-900"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                      Gợi ý từng bước
                      {hintOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSolution(key)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        solOpen
                          ? "border-sky-300 bg-sky-50 text-sky-900"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Eye className="h-4 w-4 text-sky-600" />
                      Lời giải chi tiết
                      {solOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>

                    {onAskTutor && (
                      <button
                        type="button"
                        onClick={() =>
                          onAskTutor(
                            `Em muốn hỏi thêm về ${ex.name}: ${ex.problem}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                      >
                        Hỏi Gia sư AI
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {hintOpen && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-4 text-sm text-amber-950">
                      <div className="font-semibold text-xs text-amber-800 mb-1">
                        Gợi ý hướng giải
                      </div>
                      <MathText text={ex.hint} />
                    </div>
                  )}

                  {solOpen && (
                    <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-4 text-sm text-slate-900">
                      <div className="font-semibold text-xs text-sky-800 mb-1.5">
                        Lời giải chi tiết
                      </div>
                      {EXAMPLE_DIAGRAM_MAP[ex.name] && (
                        <SolutionDiagram
                          id={EXAMPLE_DIAGRAM_MAP[ex.name]}
                          caption={`Hình minh hoạ lời giải ${ex.name}`}
                        />
                      )}
                      <MathText text={ex.solution} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

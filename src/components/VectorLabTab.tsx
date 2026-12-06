import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  Compass,
  MinusCircle,
  RotateCcw,
  XCircle,
  ArrowRightLeft,
} from "lucide-react";
import { Formula } from "./MathText";

const RANGE = 8; // -8 to +8 on both axes
const SVG_SIZE = 540;
const PADDING = 36;
const PLOT_SIZE = SVG_SIZE - PADDING * 2;
const STEP = PLOT_SIZE / (RANGE * 2);
const CENTER = SVG_SIZE / 2;

function toSvgX(x: number): number {
  return CENTER + x * STEP;
}

function toSvgY(y: number): number {
  return CENTER - y * STEP;
}

function clampCoord(val: number): number {
  return Math.max(-RANGE, Math.min(RANGE, val));
}

function formatNum(val: number): string {
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

function formatRadicalLength(x: number, y: number): string {
  const sq = Math.round((x * x + y * y) * 1000) / 1000;
  if (sq === 0) return "0";
  const root = Math.sqrt(sq);
  if (Math.abs(root - Math.round(root)) < 1e-6) {
    return String(Math.round(root));
  }
  if (Number.isInteger(sq)) {
    return `\\sqrt{${sq}} \\approx ${root.toFixed(2)}`;
  }
  return root.toFixed(2);
}

interface PresetOption {
  label: string;
  u: [number, number];
  v: [number, number];
}

const PRESETS: PresetOption[] = [
  { label: "Vuông góc (Bài 4.21a)", u: [-3, 1], v: [2, 6] },
  { label: "Góc 45° (Bài 4.21b)", u: [3, 1], v: [2, 4] },
  { label: "Góc nhọn", u: [4, 2], v: [1, 5] },
  { label: "Góc tù", u: [4, 1], v: [-3, 4] },
  { label: "Cùng hướng", u: [2, 1], v: [6, 3] },
  { label: "Ngược hướng", u: [3, -2], v: [-6, 4] },
];

export const VectorLabTab: React.FC = () => {
  const [ux, setUx] = useState<number>(3);
  const [uy, setUy] = useState<number>(1);
  const [vx, setVx] = useState<number>(2);
  const [vy, setVy] = useState<number>(4);
  const [snapToInt, setSnapToInt] = useState<boolean>(true);
  const [showProjection, setShowProjection] = useState<boolean>(true);
  const [dragging, setDragging] = useState<"u" | "v" | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const magU = Math.hypot(ux, uy);
  const magV = Math.hypot(vx, vy);
  const dot = ux * vx + uy * vy;
  const bothNonZero = magU > 1e-6 && magV > 1e-6;
  const cosTheta = bothNonZero ? Math.max(-1, Math.min(1, dot / (magU * magV))) : 0;
  const angleRad = bothNonZero ? Math.acos(cosTheta) : 0;
  const angleDeg = bothNonZero ? (angleRad * 180) / Math.PI : 0;

  // Determine dual-coded status
  let statusBadge: {
    label: string;
    detail: string;
    tone: string;
    icon: React.ReactNode;
  };

  if (!bothNonZero) {
    statusBadge = {
      label: "Có vectơ không (0; 0)",
      detail: "Tích vô hướng bằng 0; góc giữa vectơ 0 và vectơ khác nhận giá trị tuỳ ý từ 0° đến 180°.",
      tone: "bg-slate-100 border-slate-300 text-slate-800",
      icon: <MinusCircle className="h-4 w-4 text-slate-600 shrink-0" />,
    };
  } else if (Math.abs(dot) < 1e-6) {
    statusBadge = {
      label: "Hai vectơ vuông góc",
      detail: "Tích vô hướng bằng 0 nên góc giữa hai vectơ đúng bằng 90°.",
      tone: "bg-sky-50 border-sky-200 text-sky-900",
      icon: <Compass className="h-4 w-4 text-sky-600 shrink-0" />,
    };
  } else if (Math.abs(cosTheta - 1) < 1e-4) {
    statusBadge = {
      label: "Hai vectơ cùng hướng (0°)",
      detail: "cos = 1 và tích vô hướng đạt giá trị lớn nhất bằng |u|·|v|.",
      tone: "bg-emerald-50 border-emerald-200 text-emerald-900",
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />,
    };
  } else if (Math.abs(cosTheta + 1) < 1e-4) {
    statusBadge = {
      label: "Hai vectơ ngược hướng (180°)",
      detail: "cos = -1 và tích vô hướng đạt giá trị nhỏ nhất bằng -|u|·|v|.",
      tone: "bg-rose-50 border-rose-200 text-rose-900",
      icon: <XCircle className="h-4 w-4 text-rose-600 shrink-0" />,
    };
  } else if (dot > 0) {
    statusBadge = {
      label: "Góc nhọn · Tích vô hướng dương (> 0)",
      detail: "0° < (u, v) < 90° nên cos(u, v) > 0.",
      tone: "bg-emerald-50 border-emerald-200 text-emerald-900",
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />,
    };
  } else {
    statusBadge = {
      label: "Góc tù · Tích vô hướng âm (< 0)",
      detail: "90° < (u, v) < 180° nên cos(u, v) < 0.",
      tone: "bg-rose-50 border-rose-200 text-rose-900",
      icon: <XCircle className="h-4 w-4 text-rose-600 shrink-0" />,
    };
  }

  // Orthogonal projection of u onto line of v
  const projScalar = magV > 1e-6 ? dot / (magV * magV) : 0;
  const projX = projScalar * vx;
  const projY = projScalar * vy;

  // Angle arc geometry in SVG space
  const renderAngleArc = () => {
    if (!bothNonZero || angleDeg < 1) return null;
    const arcR = Math.min(48, Math.max(24, Math.min(magU, magV) * STEP * 0.45));
    const au = Math.atan2(uy, ux);
    const av = Math.atan2(vy, vx);
    let diff = av - au;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;

    const p1x = CENTER + arcR * Math.cos(au);
    const p1y = CENTER - arcR * Math.sin(au);
    const p2x = CENTER + arcR * Math.cos(av);
    const p2y = CENTER - arcR * Math.sin(av);

    // In SVG y-down coordinates, positive math angle change (diff > 0) is counterclockwise (sweep-flag = 0)
    const sweepFlag = diff >= 0 ? 0 : 1;
    const midAngle = au + diff / 2;
    const labelR = arcR + 18;
    const labelX = CENTER + labelR * Math.cos(midAngle);
    const labelY = CENTER - labelR * Math.sin(midAngle) + 4;

    if (Math.abs(Math.abs(diff) - Math.PI) < 1e-3) {
      // 180 degree semicircle
      const perpAngle = au + Math.PI / 2;
      const midX = CENTER + arcR * Math.cos(perpAngle);
      const midY = CENTER - arcR * Math.sin(perpAngle);
      return (
        <g>
          <path
            d={`M ${p1x} ${p1y} A ${arcR} ${arcR} 0 0 0 ${midX} ${midY} A ${arcR} ${arcR} 0 0 0 ${p2x} ${p2y}`}
            fill="rgba(100, 116, 139, 0.1)"
            stroke="#475569"
            strokeWidth="1.8"
          />
          <text
            x={CENTER + (arcR + 18) * Math.cos(perpAngle)}
            y={CENTER - (arcR + 18) * Math.sin(perpAngle) + 4}
            fill="#334155"
            fontSize="12"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
            textAnchor="middle"
          >
            180°
          </text>
        </g>
      );
    }

    return (
      <g>
        <path
          d={`M ${CENTER} ${CENTER} L ${p1x} ${p1y} A ${arcR} ${arcR} 0 0 ${sweepFlag} ${p2x} ${p2y} Z`}
          fill={dot >= 0 ? "rgba(2, 132, 199, 0.12)" : "rgba(225, 29, 72, 0.1)"}
        />
        <path
          d={`M ${p1x} ${p1y} A ${arcR} ${arcR} 0 0 ${sweepFlag} ${p2x} ${p2y}`}
          fill="none"
          stroke={dot >= 0 ? "#0284c7" : "#e11d48"}
          strokeWidth="2"
        />
        <text
          x={labelX}
          y={labelY}
          fill={dot >= 0 ? "#0369a1" : "#be123c"}
          fontSize="12"
          fontWeight="700"
          fontFamily="IBM Plex Mono, monospace"
          textAnchor="middle"
        >
          {angleDeg.toFixed(1)}°
        </text>
      </g>
    );
  };

  const updateFromPointer = (clientX: number, clientY: number, target: "u" | "v") => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = SVG_SIZE / rect.width;
    const scaleY = SVG_SIZE / rect.height;
    const px = (clientX - rect.left) * scaleX;
    const py = (clientY - rect.top) * scaleY;

    let rawX = (px - CENTER) / STEP;
    let rawY = (CENTER - py) / STEP;

    if (snapToInt) {
      rawX = Math.round(rawX);
      rawY = Math.round(rawY);
    } else {
      rawX = Math.round(rawX * 10) / 10;
      rawY = Math.round(rawY * 10) / 10;
    }

    const cx = clampCoord(rawX);
    const cy = clampCoord(rawY);

    if (target === "u") {
      setUx(cx);
      setUy(cy);
    } else {
      setVx(cx);
      setVy(cy);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    updateFromPointer(e.clientX, e.clientY, dragging);
  };

  const handlePointerUp = () => {
    setDragging(null);
  };

  const gridLines = [];
  for (let i = -RANGE; i <= RANGE; i++) {
    gridLines.push(i);
  }

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            Hệ trục toạ độ Oxy · Kéo thả trực tiếp đầu mút vectơ
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            Phòng thí nghiệm Vectơ tương tác
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSnapToInt((s) => !s)}
            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              snapToInt
                ? "border-sky-600 bg-sky-50 text-sky-800"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            Bám lưới nguyên: {snapToInt ? "Bật" : "Tắt"}
          </button>
          <button
            type="button"
            onClick={() => setShowProjection((p) => !p)}
            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              showProjection
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            Hình chiếu: {showProjection ? "Hiện" : "Ẩn"}
          </button>
          <button
            type="button"
            onClick={() => {
              setUx(3);
              setUy(1);
              setVx(2);
              setVy(4);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Đặt lại
          </button>
        </div>
      </div>

      {/* Main 2-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Zone: Oxy Coordinate Canvas (60-65%) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 mb-3">
            <span className="text-xs text-slate-500">
              Nhấn giữ và kéo hai điểm tròn đầu mũi tên để thay đổi toạ độ trên mặt phẳng <Formula latex="Oxy" />
            </span>
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="text-sky-700 font-mono tabular-nums">
                u({formatNum(ux)}; {formatNum(uy)})
              </span>
              <span className="text-emerald-700 font-mono tabular-nums">
                v({formatNum(vx)}; {formatNum(vy)})
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center flex-1">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="w-full max-w-[540px] h-auto touch-none select-none rounded-lg border border-slate-200 bg-slate-50/40"
              role="img"
              aria-label="Hệ trục toạ độ Oxy tương tác của hai vectơ u và v"
            >
              <defs>
                <marker id="lab-arrow-u" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284c7" />
                </marker>
                <marker id="lab-arrow-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#059669" />
                </marker>
              </defs>

              {/* Grid lines */}
              {gridLines.map((n) => (
                <g key={`grid-${n}`}>
                  <line
                    x1={toSvgX(n)}
                    y1={PADDING}
                    x2={toSvgX(n)}
                    y2={SVG_SIZE - PADDING}
                    stroke={n === 0 ? "#64748b" : "#e2e8f0"}
                    strokeWidth={n === 0 ? 1.6 : 0.8}
                  />
                  <line
                    x1={PADDING}
                    y1={toSvgY(n)}
                    x2={SVG_SIZE - PADDING}
                    y2={toSvgY(n)}
                    stroke={n === 0 ? "#64748b" : "#e2e8f0"}
                    strokeWidth={n === 0 ? 1.6 : 0.8}
                  />
                  {n !== 0 && n % 2 === 0 && (
                    <>
                      <text
                        x={toSvgX(n)}
                        y={CENTER + 14}
                        fill="#64748b"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                        textAnchor="middle"
                      >
                        {n}
                      </text>
                      <text
                        x={CENTER - 10}
                        y={toSvgY(n) + 3}
                        fill="#64748b"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                        textAnchor="end"
                      >
                        {n}
                      </text>
                    </>
                  )}
                </g>
              ))}

              {/* Axis labels */}
              <text x={SVG_SIZE - PADDING + 10} y={CENTER + 4} fill="#334155" fontSize="13" fontWeight="700">
                x
              </text>
              <text x={CENTER - 4} y={PADDING - 10} fill="#334155" fontSize="13" fontWeight="700">
                y
              </text>
              <text x={CENTER - 12} y={CENTER + 14} fill="#0f172a" fontSize="12" fontWeight="700">
                O
              </text>

              {/* Orthogonal projection of u onto v */}
              {showProjection && bothNonZero && (
                <g>
                  {/* Extended line along v if projScalar > 1 or < 0 */}
                  {(projScalar > 1 || projScalar < 0) && (
                    <line
                      x1={CENTER}
                      y1={CENTER}
                      x2={toSvgX(projX)}
                      y2={toSvgY(projY)}
                      stroke="#94a3b8"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                  )}
                  <line
                    x1={toSvgX(ux)}
                    y1={toSvgY(uy)}
                    x2={toSvgX(projX)}
                    y2={toSvgY(projY)}
                    stroke="#64748b"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />
                  <circle cx={toSvgX(projX)} cy={toSvgY(projY)} r="3.5" fill="#475569" />
                </g>
              )}

              {/* Angle Arc */}
              {renderAngleArc()}

              {/* Vector v */}
              {magV > 1e-6 && (
                <line
                  x1={CENTER}
                  y1={CENTER}
                  x2={toSvgX(vx)}
                  y2={toSvgY(vy)}
                  stroke="#059669"
                  strokeWidth="3"
                  markerEnd="url(#lab-arrow-v)"
                />
              )}

              {/* Vector u */}
              {magU > 1e-6 && (
                <line
                  x1={CENTER}
                  y1={CENTER}
                  x2={toSvgX(ux)}
                  y2={toSvgY(uy)}
                  stroke="#0284c7"
                  strokeWidth="3"
                  markerEnd="url(#lab-arrow-u)"
                />
              )}

              {/* Draggable Handle for v */}
              <g
                className="cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => {
                  e.currentTarget.ownerSVGElement?.setPointerCapture(e.pointerId);
                  setDragging("v");
                }}
              >
                <circle cx={toSvgX(vx)} cy={toSvgY(vy)} r="16" fill="transparent" />
                <circle
                  cx={toSvgX(vx)}
                  cy={toSvgY(vy)}
                  r={dragging === "v" ? 8 : 6.5}
                  fill="#059669"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={toSvgX(vx) + (vx >= 0 ? 12 : -12)}
                  y={toSvgY(vy) + (vy >= 0 ? -10 : 18)}
                  fill="#065f46"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  textAnchor={vx >= 0 ? "start" : "end"}
                >
                  v({formatNum(vx)}; {formatNum(vy)})
                </text>
              </g>

              {/* Draggable Handle for u */}
              <g
                className="cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => {
                  e.currentTarget.ownerSVGElement?.setPointerCapture(e.pointerId);
                  setDragging("u");
                }}
              >
                <circle cx={toSvgX(ux)} cy={toSvgY(uy)} r="16" fill="transparent" />
                <circle
                  cx={toSvgX(ux)}
                  cy={toSvgY(uy)}
                  r={dragging === "u" ? 8 : 6.5}
                  fill="#0284c7"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={toSvgX(ux) + (ux >= 0 ? 12 : -12)}
                  y={toSvgY(uy) + (uy >= 0 ? -10 : 18)}
                  fill="#075985"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  textAnchor={ux >= 0 ? "start" : "end"}
                >
                  u({formatNum(ux)}; {formatNum(uy)})
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Right Zone: Numeric Controls & Live Calculations (35-40%) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Status Banner */}
          <div className={`rounded-xl border p-4 space-y-1 ${statusBadge.tone}`}>
            <div className="flex items-center gap-2 font-display text-sm font-bold">
              {statusBadge.icon}
              <span>{statusBadge.label}</span>
            </div>
            <p className="text-xs opacity-90 leading-relaxed">{statusBadge.detail}</p>
          </div>

          {/* Coordinate Inputs */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Nhập toạ độ vectơ
              </h3>
              <button
                type="button"
                onClick={() => {
                  setUx(vx);
                  setUy(vy);
                  setVx(ux);
                  setVy(uy);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                <ArrowRightLeft className="h-3.5 w-3.5" />
                Đổi chỗ u ↔ v
              </button>
            </div>

            {/* Vector u */}
            <div className="rounded-lg border border-sky-200 bg-sky-50/40 p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-800">
                  <Formula latex="\overrightarrow{u} = (x_1; y_1)" />
                </span>
                <span className="font-mono tabular-nums text-xs text-sky-700">
                  |<Formula latex="\overrightarrow{u}" />| = <Formula latex={formatRadicalLength(ux, uy)} />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1 text-xs text-slate-600">
                  <span className="font-medium">Hoành độ x₁</span>
                  <input
                    type="number"
                    min={-RANGE}
                    max={RANGE}
                    step={snapToInt ? 1 : 0.5}
                    value={ux}
                    onChange={(e) => setUx(clampCoord(Number(e.target.value) || 0))}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono tabular-nums text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                  />
                </label>
                <label className="space-y-1 text-xs text-slate-600">
                  <span className="font-medium">Tung độ y₁</span>
                  <input
                    type="number"
                    min={-RANGE}
                    max={RANGE}
                    step={snapToInt ? 1 : 0.5}
                    value={uy}
                    onChange={(e) => setUy(clampCoord(Number(e.target.value) || 0))}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono tabular-nums text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Vector v */}
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-800">
                  <Formula latex="\overrightarrow{v} = (x_2; y_2)" />
                </span>
                <span className="font-mono tabular-nums text-xs text-emerald-700">
                  |<Formula latex="\overrightarrow{v}" />| = <Formula latex={formatRadicalLength(vx, vy)} />
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1 text-xs text-slate-600">
                  <span className="font-medium">Hoành độ x₂</span>
                  <input
                    type="number"
                    min={-RANGE}
                    max={RANGE}
                    step={snapToInt ? 1 : 0.5}
                    value={vx}
                    onChange={(e) => setVx(clampCoord(Number(e.target.value) || 0))}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono tabular-nums text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                  />
                </label>
                <label className="space-y-1 text-xs text-slate-600">
                  <span className="font-medium">Tung độ y₂</span>
                  <input
                    type="number"
                    min={-RANGE}
                    max={RANGE}
                    step={snapToInt ? 1 : 0.5}
                    value={vy}
                    onChange={(e) => setVy(clampCoord(Number(e.target.value) || 0))}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono tabular-nums text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Live Formulas & Results */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Kết quả tính toán trực tiếp
            </h3>

            <div className="space-y-2.5 text-sm">
              <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3 space-y-1">
                <div className="text-xs text-slate-500">Tích vô hướng</div>
                <div className="overflow-x-auto text-slate-900">
                  <Formula
                    latex={`\\overrightarrow{u} \\cdot \\overrightarrow{v} = (${formatNum(ux)})\\cdot(${formatNum(vx)}) + (${formatNum(uy)})\\cdot(${formatNum(vy)}) = ${formatNum(dot)}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
                  <div className="text-xs text-slate-500 mb-1">
                    <Formula latex="\cos(\overrightarrow{u}, \overrightarrow{v})" />
                  </div>
                  <div className="font-mono tabular-nums text-base font-bold text-slate-900">
                    {bothNonZero ? cosTheta.toFixed(3) : "Không xác định"}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
                  <div className="text-xs text-slate-500 mb-1">
                    Số đo góc <Formula latex="(\overrightarrow{u}, \overrightarrow{v})" />
                  </div>
                  <div className="font-mono tabular-nums text-base font-bold text-slate-900">
                    {bothNonZero ? `${angleDeg.toFixed(1)}°` : "0° – 180°"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="text-xs font-semibold text-slate-600">
              Mẫu thử nhanh thường gặp
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setUx(preset.u[0]);
                    setUy(preset.u[1]);
                    setVx(preset.v[0]);
                    setVy(preset.v[1]);
                  }}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

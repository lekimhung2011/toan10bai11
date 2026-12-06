import React from "react";

export type SolutionDiagramId =
  | "hd1"
  | "vd1"
  | "lt1"
  | "vd2"
  | "lt2"
  | "vd3"
  | "lt3"
  | "vd4"
  | "lt-4"
  | "vd-1"
  | "bt-4-21"
  | "bt-4-22"
  | "bt-4-23"
  | "bt-4-24"
  | "bt-4-25"
  | "bt-4-26"
  | "mcq-1"
  | "mcq-2"
  | "mcq-3"
  | "mcq-4"
  | "mcq-5"
  | "mcq-6"
  | "tf-1"
  | "tf-2"
  | "sa-1"
  | "sa-2"
  | "sa-3"
  | "sa-4";

interface SolutionDiagramProps {
  id: SolutionDiagramId;
  caption?: string;
}

const COLORS = {
  u: "#0284c7", // sky-600
  v: "#059669", // emerald-600
  accent: "#d97706", // amber-600
  rose: "#e11d48", // rose-600
  slate: "#334155",
  dark: "#0f172a",
  muted: "#94a3b8",
  grid: "#e2e8f0",
};

/**
 * Shared SVG marker definitions for crisp vector arrowheads
 */
const MarkerDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    <marker
      id={`${prefix}-arrow-u`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={COLORS.u} />
    </marker>
    <marker
      id={`${prefix}-arrow-v`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={COLORS.v} />
    </marker>
    <marker
      id={`${prefix}-arrow-amber`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={COLORS.accent} />
    </marker>
    <marker
      id={`${prefix}-arrow-rose`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={COLORS.rose} />
    </marker>
    <marker
      id={`${prefix}-arrow-slate`}
      viewBox="0 0 10 10"
      refX="8.5"
      refY="5"
      markerWidth="5.5"
      markerHeight="5.5"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={COLORS.slate} />
    </marker>
  </defs>
);

interface OxyPlotProps {
  prefix: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  width?: number;
  height?: number;
  children: (mapX: (x: number) => number, mapY: (y: number) => number) => React.ReactNode;
}

const OxyPlot: React.FC<OxyPlotProps> = ({
  prefix,
  xMin,
  xMax,
  yMin,
  yMax,
  width = 340,
  height = 240,
  children,
}) => {
  const pad = 26;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;
  const scale = Math.min(plotW / (xMax - xMin), plotH / (yMax - yMin));
  const usedW = (xMax - xMin) * scale;
  const usedH = (yMax - yMin) * scale;
  const offsetX = (width - usedW) / 2;
  const offsetY = (height - usedH) / 2;

  const mapX = (x: number) => offsetX + (x - xMin) * scale;
  const mapY = (y: number) => offsetY + (yMax - y) * scale;

  const xs: number[] = [];
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) xs.push(x);
  const ys: number[] = [];
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) ys.push(y);

  const ox = mapX(0);
  const oy = mapY(0);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full max-w-[380px] h-auto select-none"
      role="img"
      aria-label="Hình vẽ minh hoạ lời giải trên hệ trục Oxy"
    >
      <MarkerDefs prefix={prefix} />
      <rect
        x={offsetX}
        y={offsetY}
        width={usedW}
        height={usedH}
        fill="#f8fafc"
        stroke="#e2e8f0"
        strokeWidth="1"
        rx="4"
      />
      {xs.map((x) => (
        <line
          key={`gx-${x}`}
          x1={mapX(x)}
          y1={offsetY}
          x2={mapX(x)}
          y2={offsetY + usedH}
          stroke={x === 0 ? "#64748b" : "#e2e8f0"}
          strokeWidth={x === 0 ? 1.4 : 0.7}
        />
      ))}
      {ys.map((y) => (
        <line
          key={`gy-${y}`}
          x1={offsetX}
          y1={mapY(y)}
          x2={offsetX + usedW}
          y2={mapY(y)}
          stroke={y === 0 ? "#64748b" : "#e2e8f0"}
          strokeWidth={y === 0 ? 1.4 : 0.7}
        />
      ))}
      {yMin <= 0 && yMax >= 0 && (
        <text x={offsetX + usedW + 6} y={oy + 4} fontSize="11" fontWeight="700" fill={COLORS.slate}>
          x
        </text>
      )}
      {xMin <= 0 && xMax >= 0 && (
        <text x={ox - 4} y={offsetY - 6} fontSize="11" fontWeight="700" fill={COLORS.slate}>
          y
        </text>
      )}
      {xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0 && (
        <text x={ox - 11} y={oy + 12} fontSize="10" fontWeight="700" fill={COLORS.dark}>
          O
        </text>
      )}
      {children(mapX, mapY)}
    </svg>
  );
};

export const SolutionDiagram: React.FC<SolutionDiagramProps> = ({ id, caption }) => {
  const renderSvg = () => {
    switch (id) {
      case "hd1": {
        // A(45, 165), C(140, 165), D(230, 165), B(118, 39)
        return (
          <svg viewBox="0 0 320 195" className="w-full max-w-[340px] h-auto" role="img" aria-label="Hình vẽ lời giải HĐ1">
            <MarkerDefs prefix={id} />
            <line x1="45" y1="165" x2="275" y2="165" stroke={COLORS.slate} strokeWidth="1.6" />
            <line x1="45" y1="165" x2="118" y2="39" stroke={COLORS.slate} strokeWidth="1.6" />
            <line x1="118" y1="39" x2="140" y2="165" stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="118" y1="39" x2="230" y2="165" stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="230" y1="165" x2="140" y2="165" stroke={COLORS.accent} strokeWidth="2" markerEnd={`url(#${id}-arrow-amber)`} />
            <path d="M 69 165 A 24 24 0 0 0 57 144" fill="none" stroke={COLORS.slate} strokeWidth="1.3" />
            <text x="69" y="154" fontSize="10.5" fill={COLORS.slate} fontWeight="600">60°</text>
            <path d="M 124 165 A 16 16 0 0 1 137 149" fill="none" stroke={COLORS.slate} strokeWidth="1.3" />
            <text x="111" y="152" fontSize="10.5" fill={COLORS.slate} fontWeight="600">80°</text>
            <path d="M 140 147 A 18 18 0 0 1 153 152" fill="none" stroke={COLORS.rose} strokeWidth="1.3" />
            <text x="148" y="142" fontSize="10" fill={COLORS.rose} fontWeight="700">100°</text>
            <path d="M 122 65 A 26 26 0 0 0 135 61" fill="none" stroke={COLORS.v} strokeWidth="1.4" />
            <text x="139" y="72" fontSize="10.5" fill={COLORS.v} fontWeight="700">30°</text>
            <path d="M 205 165 A 25 25 0 0 1 212 146" fill="none" stroke={COLORS.accent} strokeWidth="1.5" />
            <text x="184" y="152" fontSize="10.5" fill={COLORS.accent} fontWeight="700">50°</text>
            <circle cx="45" cy="165" r="3" fill={COLORS.dark} />
            <circle cx="118" cy="39" r="3" fill={COLORS.dark} />
            <circle cx="140" cy="165" r="3" fill={COLORS.dark} />
            <circle cx="230" cy="165" r="3" fill={COLORS.dark} />
            <text x="33" y="179" fontSize="12" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="118" y="29" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">B</text>
            <text x="140" y="182" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">C</text>
            <text x="234" y="180" fontSize="12" fontWeight="700" fill={COLORS.dark}>D</text>
          </svg>
        );
      }

      case "vd1": {
        // A(85, 145), B(195, 145), D(305, 145), C(85, 81.5)
        return (
          <svg viewBox="0 0 360 185" className="w-full max-w-[360px] h-auto" role="img" aria-label="Hình vẽ lời giải Ví dụ 1">
            <MarkerDefs prefix={id} />
            <line x1="85" y1="145" x2="195" y2="145" stroke={COLORS.u} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="195" y1="145" x2="305" y2="145" stroke={COLORS.u} strokeWidth="2" strokeDasharray="5 3" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="85" y1="145" x2="85" y2="81.5" stroke={COLORS.slate} strokeWidth="2" markerEnd={`url(#${id}-arrow-slate)`} />
            <line x1="195" y1="145" x2="85" y2="81.5" stroke={COLORS.v} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-v)`} />
            {/* Right angle at A */}
            <path d="M 85 133 L 97 133 L 97 145" fill="none" stroke={COLORS.slate} strokeWidth="1.3" />
            {/* Angle B = 30 */}
            <path d="M 165 145 A 30 30 0 0 1 169 130" fill="none" stroke={COLORS.slate} strokeWidth="1.3" />
            <text x="145" y="138" fontSize="10.5" fill={COLORS.slate} fontWeight="600">30°</text>
            {/* Angle DBC = 150 */}
            <path d="M 225 145 A 30 30 0 0 0 169 130" fill="none" stroke={COLORS.rose} strokeWidth="1.7" />
            <text x="208" y="114" fontSize="11" fill={COLORS.rose} fontWeight="700">150°</text>
            {/* Angle C = 60 */}
            <path d="M 85 101 A 20 20 0 0 0 102 91" fill="none" stroke={COLORS.slate} strokeWidth="1.3" />
            <text x="98" y="110" fontSize="10.5" fill={COLORS.slate} fontWeight="600">60°</text>

            <circle cx="85" cy="145" r="3" fill={COLORS.dark} />
            <circle cx="195" cy="145" r="3" fill={COLORS.dark} />
            <circle cx="305" cy="145" r="3" fill={COLORS.dark} />
            <circle cx="85" cy="81.5" r="3" fill={COLORS.dark} />
            <text x="72" y="159" fontSize="12" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="195" y="162" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">B</text>
            <text x="308" y="159" fontSize="12" fontWeight="700" fill={COLORS.dark}>D</text>
            <text x="76" y="74" fontSize="12" fontWeight="700" fill={COLORS.dark}>C</text>
            <text x="252" y="161" fontSize="10.5" fill={COLORS.u} fontWeight="600">tịnh tiến AB</text>
          </svg>
        );
      }

      case "lt1":
      case "mcq-4": {
        // Equilateral triangle ABC side 105: A(55, 150), B(160, 150), D(265, 150), C(107.5, 59)
        return (
          <svg viewBox="0 0 320 185" className="w-full max-w-[330px] h-auto" role="img" aria-label="Hình vẽ tam giác đều ABC và góc ngoài 120 độ">
            <MarkerDefs prefix={id} />
            <line x1="55" y1="150" x2="160" y2="150" stroke={COLORS.u} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="160" y1="150" x2="265" y2="150" stroke={COLORS.u} strokeWidth="2" strokeDasharray="5 3" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="160" y1="150" x2="107.5" y2="59" stroke={COLORS.v} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="55" y1="150" x2="107.5" y2="59" stroke={COLORS.slate} strokeWidth="1.5" />
            <path d="M 135 150 A 25 25 0 0 1 147.5 128" fill="none" stroke={COLORS.slate} strokeWidth="1.3" />
            <text x="122" y="140" fontSize="10.5" fill={COLORS.slate} fontWeight="600">60°</text>
            <path d="M 188 150 A 28 28 0 0 0 146 126" fill="none" stroke={COLORS.rose} strokeWidth="1.7" />
            <text x="180" y="118" fontSize="11" fill={COLORS.rose} fontWeight="700">120°</text>
            <circle cx="55" cy="150" r="3" fill={COLORS.dark} />
            <circle cx="160" cy="150" r="3" fill={COLORS.dark} />
            <circle cx="265" cy="150" r="3" fill={COLORS.dark} />
            <circle cx="107.5" cy="59" r="3" fill={COLORS.dark} />
            <text x="44" y="164" fontSize="12" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="160" y="166" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">B</text>
            <text x="268" y="164" fontSize="12" fontWeight="700" fill={COLORS.dark}>D</text>
            <text x="107.5" y="48" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">C</text>
          </svg>
        );
      }

      case "vd2":
      case "mcq-6": {
        // Square ABCD: A(80, 145), B(180, 145), C(180, 45), D(80, 45)
        const isMcq6 = id === "mcq-6";
        return (
          <svg viewBox="0 0 320 185" className="w-full max-w-[330px] h-auto" role="img" aria-label="Hình vẽ hình vuông ABCD">
            <MarkerDefs prefix={id} />
            <rect x="80" y="45" width="100" height="100" fill="#f8fafc" stroke={COLORS.slate} strokeWidth="1.4" />
            <line x1="80" y1="145" x2="180" y2="145" stroke={COLORS.u} strokeWidth="2.4" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="80" y1="145" x2="80" y2="45" stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="80" y1="145" x2="180" y2="45" stroke={COLORS.accent} strokeWidth="2" markerEnd={`url(#${id}-arrow-amber)`} />
            <line x1="180" y1="145" x2="80" y2="45" stroke={COLORS.rose} strokeWidth="2" markerEnd={`url(#${id}-arrow-rose)`} />
            {/* Extension of AB for 135 deg */}
            {!isMcq6 && (
              <>
                <line x1="180" y1="145" x2="260" y2="145" stroke={COLORS.u} strokeWidth="1.7" strokeDasharray="4 3" markerEnd={`url(#${id}-arrow-u)`} />
                <path d="M 206 145 A 26 26 0 0 0 161.6 126.6" fill="none" stroke={COLORS.rose} strokeWidth="1.5" />
                <text x="196" y="116" fontSize="10.5" fill={COLORS.rose} fontWeight="700">135°</text>
              </>
            )}
            <path d="M 108 145 A 28 28 0 0 0 100 125" fill="none" stroke={COLORS.accent} strokeWidth="1.4" />
            <text x="114" y="136" fontSize="10" fill={COLORS.accent} fontWeight="700">45°</text>
            {isMcq6 && (
              <>
                <path d="M 80 118 A 27 27 0 0 1 99 126" fill="none" stroke={COLORS.rose} strokeWidth="1.4" />
                <text x="89" y="114" fontSize="10" fill={COLORS.rose} fontWeight="700">45°</text>
                <circle cx="130" cy="95" r="2.8" fill={COLORS.dark} />
                <text x="137" y="99" fontSize="11" fontWeight="700" fill={COLORS.dark}>O</text>
              </>
            )}
            <text x="68" y="159" fontSize="12" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="182" y="161" fontSize="12" fontWeight="700" fill={COLORS.dark}>B</text>
            <text x="184" y="42" fontSize="12" fontWeight="700" fill={COLORS.dark}>C</text>
            <text x="67" y="42" fontSize="12" fontWeight="700" fill={COLORS.dark}>D</text>
            <text x="130" y="164" fontSize="10.5" fill={COLORS.slate} textAnchor="middle">
              {isMcq6 ? "cạnh = 2" : "cạnh = a"}
            </text>
          </svg>
        );
      }

      case "lt2": {
        // Triangle ABC with sides a, b, c and vectors AB, AC
        return (
          <svg viewBox="0 0 320 185" className="w-full max-w-[330px] h-auto" role="img" aria-label="Hình vẽ tam giác ABC với các cạnh a, b, c">
            <MarkerDefs prefix={id} />
            <line x1="65" y1="145" x2="255" y2="145" stroke={COLORS.u} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="65" y1="145" x2="145" y2="48" stroke={COLORS.v} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="255" y1="145" x2="145" y2="48" stroke={COLORS.slate} strokeWidth="1.8" />
            <path d="M 95 145 A 30 30 0 0 0 84 122" fill="none" stroke={COLORS.accent} strokeWidth="1.6" />
            <text x="98" y="132" fontSize="11" fill={COLORS.accent} fontWeight="700">A</text>
            <text x="53" y="158" fontSize="12" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="260" y="158" fontSize="12" fontWeight="700" fill={COLORS.dark}>B</text>
            <text x="145" y="38" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">C</text>
            <text x="160" y="163" fontSize="11.5" fontWeight="600" fill={COLORS.u} textAnchor="middle">c = AB</text>
            <text x="93" y="92" fontSize="11.5" fontWeight="600" fill={COLORS.v} textAnchor="end">b = AC</text>
            <text x="210" y="90" fontSize="11.5" fontWeight="600" fill={COLORS.slate}>a = BC</text>
          </svg>
        );
      }

      case "vd3": {
        return (
          <OxyPlot prefix={id} xMin={-1} xMax={6} yMin={-4} yMax={4}>
            {(mx, my) => (
              <g>
                <line x1={mx(0)} y1={my(0)} x2={mx(2)} y2={my(-3)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
                <line x1={mx(0)} y1={my(0)} x2={mx(5)} y2={my(3)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
                <line x1={mx(0)} y1={my(0)} x2={mx(1)} y2={my(0)} stroke={COLORS.accent} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-amber)`} />
                <line x1={mx(0)} y1={my(0)} x2={mx(0)} y2={my(1)} stroke={COLORS.rose} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-rose)`} />
                <text x={mx(2) + 6} y={my(-3) + 4} fontSize="11" fontWeight="700" fill={COLORS.u}>u(2; -3)</text>
                <text x={mx(5) - 4} y={my(3) - 8} fontSize="11" fontWeight="700" fill={COLORS.v} textAnchor="end">v(5; 3)</text>
                <text x={mx(1) + 4} y={my(0) + 12} fontSize="10.5" fontWeight="700" fill={COLORS.accent}>i(1; 0)</text>
                <text x={mx(0) - 6} y={my(1) - 4} fontSize="10.5" fontWeight="700" fill={COLORS.rose} textAnchor="end">j(0; 1)</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "lt3": {
        return (
          <OxyPlot prefix={id} xMin={-2} xMax={4} yMin={-6} yMax={2}>
            {(mx, my) => (
              <g>
                <line x1={mx(0)} y1={my(0)} x2={mx(0)} y2={my(-5)} stroke={COLORS.u} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-u)`} />
                <line x1={mx(0)} y1={my(0)} x2={mx(1.732)} y2={my(1)} stroke={COLORS.v} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-v)`} />
                {/* 120 deg arc */}
                <path
                  d={`M ${mx(0)} ${my(-1.4)} A 26 26 0 0 0 ${mx(1.2)} ${my(0.7)}`}
                  fill="none"
                  stroke={COLORS.rose}
                  strokeWidth="1.6"
                />
                <text x={mx(1.25)} y={my(-0.65)} fontSize="11" fontWeight="700" fill={COLORS.rose}>120°</text>
                <text x={mx(0) + 8} y={my(-5) + 4} fontSize="11" fontWeight="700" fill={COLORS.u}>u(0; -5)</text>
                <text x={mx(1.732) + 6} y={my(1) - 4} fontSize="11" fontWeight="700" fill={COLORS.v}>v(√3; 1)</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "vd4": {
        // Right triangle ABC at A(60, 155), B(60, 55), C(233, 155), M(146.5, 105), P(60, 115), Q(152.4, 155)
        return (
          <svg viewBox="0 0 310 185" className="w-full max-w-[340px] h-auto" role="img" aria-label="Hình vẽ Ví dụ 4: Tam giác ABC vuông tại A, góc B = 60 độ, M trung điểm BC, PM vuông góc MQ">
            <MarkerDefs prefix={id} />
            <polygon points="60,155 60,55 233,155" fill="#f8fafc" stroke={COLORS.slate} strokeWidth="1.7" />
            <line x1="146.5" y1="105" x2="60" y2="115" stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="146.5" y1="105" x2="152.4" y2="155" stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
            {/* Right angle at A */}
            <path d="M 60 143 L 72 143 L 72 155" fill="none" stroke={COLORS.slate} strokeWidth="1.3" />
            {/* Right angle at M */}
            <path d="M 135 106.5 L 136.5 117.5 L 147.8 116" fill="none" stroke={COLORS.rose} strokeWidth="1.4" />
            {/* Angle B = 60 */}
            <path d="M 60 80 A 25 25 0 0 0 81.6 67.5" fill="none" stroke={COLORS.accent} strokeWidth="1.4" />
            <text x="68" y="88" fontSize="10.5" fill={COLORS.accent} fontWeight="700">60°</text>
            <circle cx="60" cy="155" r="2.8" fill={COLORS.dark} />
            <circle cx="60" cy="55" r="2.8" fill={COLORS.dark} />
            <circle cx="233" cy="155" r="2.8" fill={COLORS.dark} />
            <circle cx="146.5" cy="105" r="3" fill={COLORS.dark} />
            <circle cx="60" cy="115" r="3" fill={COLORS.u} />
            <circle cx="152.4" cy="155" r="3" fill={COLORS.v} />
            <text x="48" y="168" fontSize="12" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="58" y="45" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">B</text>
            <text x="239" y="166" fontSize="12" fontWeight="700" fill={COLORS.dark}>C</text>
            <text x="154" y="99" fontSize="12" fontWeight="700" fill={COLORS.dark}>M</text>
            <text x="45" y="118" fontSize="12" fontWeight="700" fill={COLORS.u}>P</text>
            <text x="152" y="172" fontSize="12" fontWeight="700" fill={COLORS.v} textAnchor="middle">Q</text>
          </svg>
        );
      }

      case "lt-4": {
        // A(-1,2), B(8,-1), C(8,8), H(6,2)
        return (
          <OxyPlot prefix={id} xMin={-2} xMax={10} yMin={-2} yMax={9}>
            {(mx, my) => (
              <g>
                <polygon
                  points={`${mx(-1)},${my(2)} ${mx(8)},${my(-1)} ${mx(8)},${my(8)}`}
                  fill="rgba(2, 132, 199, 0.05)"
                  stroke={COLORS.slate}
                  strokeWidth="1.6"
                />
                {/* Altitudes AH and BH */}
                <line x1={mx(-1)} y1={my(2)} x2={mx(8)} y2={my(2)} stroke={COLORS.u} strokeWidth="1.6" strokeDasharray="4 3" />
                <line x1={mx(8)} y1={my(-1)} x2={mx(6)} y2={my(2)} stroke={COLORS.v} strokeWidth="1.6" strokeDasharray="4 3" />
                <circle cx={mx(-1)} cy={my(2)} r="3" fill={COLORS.dark} />
                <circle cx={mx(8)} cy={my(-1)} r="3" fill={COLORS.dark} />
                <circle cx={mx(8)} cy={my(8)} r="3" fill={COLORS.dark} />
                <circle cx={mx(6)} cy={my(2)} r="3.6" fill={COLORS.rose} />
                <text x={mx(-1) - 6} y={my(2) - 6} fontSize="10.5" fontWeight="700" fill={COLORS.dark} textAnchor="end">A(-1;2)</text>
                <text x={mx(8) + 5} y={my(-1) + 4} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>B(8;-1)</text>
                <text x={mx(8) + 5} y={my(8) + 4} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>C(8;8)</text>
                <text x={mx(6) - 4} y={my(2) - 8} fontSize="10.5" fontWeight="700" fill={COLORS.rose} textAnchor="end">H(6;2)</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "vd-1": {
        // Force F decomposed into F1 (along AB) and F2 (perp AB)
        return (
          <svg viewBox="0 0 340 180" className="w-full max-w-[360px] h-auto" role="img" aria-label="Hình vẽ phân tích lực F = F1 + F2">
            <MarkerDefs prefix={id} />
            <line x1="40" y1="135" x2="300" y2="135" stroke="#cbd5e1" strokeWidth="1.8" />
            <rect x="52" y="109" width="36" height="26" rx="3" fill="#f1f5f9" stroke={COLORS.slate} strokeWidth="1.5" />
            {/* F1 along AB */}
            <line x1="70" y1="122" x2="185" y2="122" stroke={COLORS.v} strokeWidth="2.4" markerEnd={`url(#${id}-arrow-v)`} />
            {/* F2 perpendicular */}
            <line x1="70" y1="122" x2="70" y2="42" stroke={COLORS.accent} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-amber)`} />
            {/* Dashed rectangle */}
            <line x1="70" y1="42" x2="185" y2="42" stroke={COLORS.muted} strokeWidth="1.3" strokeDasharray="4 3" />
            <line x1="185" y1="42" x2="185" y2="122" stroke={COLORS.muted} strokeWidth="1.3" strokeDasharray="4 3" />
            {/* Total F */}
            <line x1="70" y1="122" x2="185" y2="42" stroke={COLORS.u} strokeWidth="2.6" markerEnd={`url(#${id}-arrow-u)`} />
            {/* Displacement AB */}
            <line x1="70" y1="154" x2="265" y2="154" stroke={COLORS.slate} strokeWidth="1.8" markerEnd={`url(#${id}-arrow-slate)`} />
            <text x="64" y="168" fontSize="11" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="266" y="168" fontSize="11" fontWeight="700" fill={COLORS.dark}>B</text>
            <text x="132" y="72" fontSize="12" fontWeight="700" fill={COLORS.u}>F</text>
            <text x="135" y="114" fontSize="11.5" fontWeight="700" fill={COLORS.v}>F₁</text>
            <text x="53" y="78" fontSize="11.5" fontWeight="700" fill={COLORS.accent}>F₂</text>
          </svg>
        );
      }

      case "bt-4-21": {
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
            <div className="flex flex-col items-center">
              <OxyPlot prefix={`${id}-a`} xMin={-4} xMax={4} yMin={-1} yMax={7} width={220} height={200}>
                {(mx, my) => (
                  <g>
                    <line x1={mx(0)} y1={my(0)} x2={mx(-3)} y2={my(1)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-a-arrow-u)`} />
                    <line x1={mx(0)} y1={my(0)} x2={mx(2)} y2={my(6)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-a-arrow-v)`} />
                    <text x={mx(-3)} y={my(1) - 8} fontSize="10" fontWeight="700" fill={COLORS.u}>a(-3;1)</text>
                    <text x={mx(2) - 4} y={my(6) - 6} fontSize="10" fontWeight="700" fill={COLORS.v} textAnchor="end">b(2;6)</text>
                    <text x={mx(-0.4)} y={my(1.3)} fontSize="10" fontWeight="700" fill={COLORS.rose}>90°</text>
                  </g>
                )}
              </OxyPlot>
              <span className="text-[11px] font-medium text-slate-600 mt-1">a) Vuông góc (90°)</span>
            </div>

            <div className="flex flex-col items-center">
              <OxyPlot prefix={`${id}-b`} xMin={-1} xMax={5} yMin={-1} yMax={5} width={220} height={200}>
                {(mx, my) => (
                  <g>
                    <line x1={mx(0)} y1={my(0)} x2={mx(3)} y2={my(1)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-b-arrow-u)`} />
                    <line x1={mx(0)} y1={my(0)} x2={mx(2)} y2={my(4)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-b-arrow-v)`} />
                    <text x={mx(3) - 4} y={my(1) + 14} fontSize="10" fontWeight="700" fill={COLORS.u}>a(3;1)</text>
                    <text x={mx(2) + 4} y={my(4) - 4} fontSize="10" fontWeight="700" fill={COLORS.v}>b(2;4)</text>
                    <text x={mx(1.3)} y={my(1.1)} fontSize="10" fontWeight="700" fill={COLORS.rose}>45°</text>
                  </g>
                )}
              </OxyPlot>
              <span className="text-[11px] font-medium text-slate-600 mt-1">b) Góc 45°</span>
            </div>

            <div className="flex flex-col items-center">
              <OxyPlot prefix={`${id}-c`} xMin={-3} xMax={3} yMin={-3} yMax={3} width={220} height={200}>
                {(mx, my) => (
                  <g>
                    <line x1={mx(0)} y1={my(0)} x2={mx(-1.414)} y2={my(1)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-c-arrow-u)`} />
                    <line x1={mx(0)} y1={my(0)} x2={mx(2)} y2={my(-1.414)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-c-arrow-v)`} />
                    <text x={mx(-1.414)} y={my(1) - 8} fontSize="9.5" fontWeight="700" fill={COLORS.u}>a(-√2;1)</text>
                    <text x={mx(2)} y={my(-1.414) + 13} fontSize="9.5" fontWeight="700" fill={COLORS.v} textAnchor="end">b(2;-√2)</text>
                    <text x={mx(0.9)} y={my(0.7)} fontSize="10" fontWeight="700" fill={COLORS.rose}>180°</text>
                  </g>
                )}
              </OxyPlot>
              <span className="text-[11px] font-medium text-slate-600 mt-1">c) Ngược hướng (180°)</span>
            </div>
          </div>
        );
      }

      case "bt-4-22": {
        return (
          <svg viewBox="0 0 360 155" className="w-full max-w-[380px] h-auto" role="img" aria-label="Hình vẽ hai trường hợp cùng hướng và ngược hướng">
            <MarkerDefs prefix={id} />
            {/* Case a: same direction */}
            <text x="20" y="24" fontSize="11.5" fontWeight="700" fill={COLORS.dark}>a) Cùng hướng: (u, v) = 0°</text>
            <line x1="25" y1="48" x2="135" y2="48" stroke={COLORS.u} strokeWidth="2.4" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="25" y1="70" x2="165" y2="70" stroke={COLORS.v} strokeWidth="2.4" markerEnd={`url(#${id}-arrow-v)`} />
            <text x="142" y="52" fontSize="11" fontWeight="700" fill={COLORS.u}>u</text>
            <text x="172" y="74" fontSize="11" fontWeight="700" fill={COLORS.v}>v</text>

            {/* Case b: opposite direction */}
            <text x="20" y="106" fontSize="11.5" fontWeight="700" fill={COLORS.dark}>b) Ngược hướng: (u, v) = 180°</text>
            <line x1="25" y1="130" x2="145" y2="130" stroke={COLORS.u} strokeWidth="2.4" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="315" y1="130" x2="185" y2="130" stroke={COLORS.v} strokeWidth="2.4" markerEnd={`url(#${id}-arrow-v)`} />
            <text x="80" y="122" fontSize="11" fontWeight="700" fill={COLORS.u}>u</text>
            <text x="245" y="122" fontSize="11" fontWeight="700" fill={COLORS.v}>v</text>
          </svg>
        );
      }

      case "bt-4-23": {
        // A(1,2), B(-4,3), M1(-1,0), M2(-2,0)
        return (
          <OxyPlot prefix={id} xMin={-5} xMax={3} yMin={-1} yMax={4}>
            {(mx, my) => (
              <g>
                {/* M1(-1,0) right angle */}
                <line x1={mx(1)} y1={my(2)} x2={mx(-1)} y2={my(0)} stroke={COLORS.u} strokeWidth="1.9" />
                <line x1={mx(-4)} y1={my(3)} x2={mx(-1)} y2={my(0)} stroke={COLORS.u} strokeWidth="1.9" />
                {/* M2(-2,0) right angle */}
                <line x1={mx(1)} y1={my(2)} x2={mx(-2)} y2={my(0)} stroke={COLORS.v} strokeWidth="1.7" strokeDasharray="4 3" />
                <line x1={mx(-4)} y1={my(3)} x2={mx(-2)} y2={my(0)} stroke={COLORS.v} strokeWidth="1.7" strokeDasharray="4 3" />
                <circle cx={mx(1)} cy={my(2)} r="3.2" fill={COLORS.dark} />
                <circle cx={mx(-4)} cy={my(3)} r="3.2" fill={COLORS.dark} />
                <circle cx={mx(-1)} cy={my(0)} r="3.5" fill={COLORS.u} />
                <circle cx={mx(-2)} cy={my(0)} r="3.5" fill={COLORS.v} />
                <text x={mx(1) + 6} y={my(2) - 4} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>A(1;2)</text>
                <text x={mx(-4) - 4} y={my(3) - 6} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>B(-4;3)</text>
                <text x={mx(-1) + 4} y={my(0) + 14} fontSize="10.5" fontWeight="700" fill={COLORS.u}>M₁(-1;0)</text>
                <text x={mx(-2) - 4} y={my(0) + 14} fontSize="10.5" fontWeight="700" fill={COLORS.v} textAnchor="end">M₂(-2;0)</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "bt-4-24": {
        // A(-4,1), B(2,4), C(2,-2), H(0.5, 1)
        return (
          <OxyPlot prefix={id} xMin={-5} xMax={4} yMin={-3} yMax={5}>
            {(mx, my) => (
              <g>
                <polygon
                  points={`${mx(-4)},${my(1)} ${mx(2)},${my(4)} ${mx(2)},${my(-2)}`}
                  fill="rgba(2, 132, 199, 0.05)"
                  stroke={COLORS.slate}
                  strokeWidth="1.6"
                />
                <line x1={mx(-4)} y1={my(1)} x2={mx(2)} y2={my(1)} stroke={COLORS.u} strokeWidth="1.6" strokeDasharray="4 3" />
                <line x1={mx(2)} y1={my(4)} x2={mx(0.5)} y2={my(1)} stroke={COLORS.v} strokeWidth="1.6" strokeDasharray="4 3" />
                <circle cx={mx(-4)} cy={my(1)} r="3" fill={COLORS.dark} />
                <circle cx={mx(2)} cy={my(4)} r="3" fill={COLORS.dark} />
                <circle cx={mx(2)} cy={my(-2)} r="3" fill={COLORS.dark} />
                <circle cx={mx(0.5)} cy={my(1)} r="3.5" fill={COLORS.rose} />
                <text x={mx(-4)} y={my(1) - 8} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>A(-4;1)</text>
                <text x={mx(2) + 5} y={my(4)} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>B(2;4)</text>
                <text x={mx(2) + 5} y={my(-2) + 4} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>C(2;-2)</text>
                <text x={mx(0.5)} y={my(1) + 14} fontSize="10.5" fontWeight="700" fill={COLORS.rose} textAnchor="middle">H(1/2;1)</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "bt-4-25": {
        // Triangle ABC with altitude CH = AC sin A
        return (
          <svg viewBox="0 0 320 185" className="w-full max-w-[330px] h-auto" role="img" aria-label="Hình vẽ chứng minh công thức diện tích tam giác">
            <MarkerDefs prefix={id} />
            <line x1="55" y1="145" x2="260" y2="145" stroke={COLORS.u} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="55" y1="145" x2="145" y2="45" stroke={COLORS.v} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="260" y1="145" x2="145" y2="45" stroke={COLORS.slate} strokeWidth="1.6" />
            <line x1="145" y1="45" x2="145" y2="145" stroke={COLORS.rose} strokeWidth="1.6" strokeDasharray="4 3" />
            <path d="M 145 133 L 157 133 L 157 145" fill="none" stroke={COLORS.rose} strokeWidth="1.3" />
            <path d="M 85 145 A 30 30 0 0 0 75 123" fill="none" stroke={COLORS.accent} strokeWidth="1.5" />
            <text x="88" y="133" fontSize="11" fontWeight="700" fill={COLORS.accent}>A</text>
            <text x="43" y="158" fontSize="12" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="264" y="158" fontSize="12" fontWeight="700" fill={COLORS.dark}>B</text>
            <text x="145" y="35" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">C</text>
            <text x="145" y="162" fontSize="11" fontWeight="700" fill={COLORS.rose} textAnchor="middle">H</text>
            <text x="152" y="102" fontSize="10.5" fontWeight="600" fill={COLORS.rose}>h = AC·sinA</text>
          </svg>
        );
      }

      case "bt-4-26": {
        // Triangle ABC with centroid G and arbitrary point M
        return (
          <svg viewBox="0 0 340 190" className="w-full max-w-[350px] h-auto" role="img" aria-label="Hình vẽ tam giác ABC có trọng tâm G và điểm M bất kì">
            <MarkerDefs prefix={id} />
            <polygon points="55,155 215,155 135,45" fill="#f8fafc" stroke={COLORS.slate} strokeWidth="1.6" />
            {/* Centroid G = (135, 118.3) */}
            <line x1="135" y1="118" x2="55" y2="155" stroke={COLORS.v} strokeWidth="1.8" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="135" y1="118" x2="215" y2="155" stroke={COLORS.v} strokeWidth="1.8" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="135" y1="118" x2="135" y2="45" stroke={COLORS.v} strokeWidth="1.8" markerEnd={`url(#${id}-arrow-v)`} />
            {/* Arbitrary M(285, 85) */}
            <line x1="285" y1="85" x2="135" y2="118" stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="285" y1="85" x2="215" y2="155" stroke={COLORS.muted} strokeWidth="1.3" strokeDasharray="4 3" />
            <line x1="285" y1="85" x2="135" y2="45" stroke={COLORS.muted} strokeWidth="1.3" strokeDasharray="4 3" />
            <circle cx="135" cy="118" r="3.4" fill={COLORS.rose} />
            <circle cx="285" cy="85" r="3.4" fill={COLORS.u} />
            <text x="44" y="168" fontSize="12" fontWeight="700" fill={COLORS.dark}>A</text>
            <text x="219" y="168" fontSize="12" fontWeight="700" fill={COLORS.dark}>B</text>
            <text x="135" y="36" fontSize="12" fontWeight="700" fill={COLORS.dark} textAnchor="middle">C</text>
            <text x="122" y="114" fontSize="12" fontWeight="700" fill={COLORS.rose}>G</text>
            <text x="292" y="88" fontSize="12" fontWeight="700" fill={COLORS.u}>M</text>
          </svg>
        );
      }

      case "mcq-1": {
        return (
          <svg viewBox="0 0 300 155" className="w-full max-w-[300px] h-auto" role="img" aria-label="Minh hoạ định nghĩa tích vô hướng">
            <MarkerDefs prefix={id} />
            <line x1="55" y1="120" x2="225" y2="120" stroke={COLORS.u} strokeWidth="2.4" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="55" y1="120" x2="165" y2="42" stroke={COLORS.v} strokeWidth="2.4" markerEnd={`url(#${id}-arrow-v)`} />
            <path d="M 95 120 A 40 40 0 0 0 87 97" fill="none" stroke={COLORS.accent} strokeWidth="1.7" />
            <text x="103" y="106" fontSize="11" fontWeight="700" fill={COLORS.accent}>(u, v)</text>
            <circle cx="55" cy="120" r="3" fill={COLORS.dark} />
            <text x="145" y="138" fontSize="12" fontWeight="700" fill={COLORS.u}>u</text>
            <text x="172" y="42" fontSize="12" fontWeight="700" fill={COLORS.v}>v</text>
          </svg>
        );
      }

      case "mcq-2": {
        return (
          <OxyPlot prefix={id} xMin={-1} xMax={5} yMin={-1} yMax={4} width={280} height={200}>
            {(mx, my) => (
              <g>
                <line x1={mx(0)} y1={my(0)} x2={mx(4)} y2={my(1)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
                <line x1={mx(0)} y1={my(0)} x2={mx(2)} y2={my(3)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
                <text x={mx(4)} y={my(1) + 14} fontSize="10.5" fontWeight="700" fill={COLORS.u} textAnchor="end">u(x₁; y₁)</text>
                <text x={mx(2) + 6} y={my(3) - 4} fontSize="10.5" fontWeight="700" fill={COLORS.v}>v(x₂; y₂)</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "mcq-3": {
        return (
          <OxyPlot prefix={id} xMin={-1} xMax={7} yMin={-5} yMax={4} width={300} height={220}>
            {(mx, my) => (
              <g>
                <line x1={mx(0)} y1={my(0)} x2={mx(2)} y2={my(-4)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
                <line x1={mx(0)} y1={my(0)} x2={mx(6)} y2={my(3)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
                <text x={mx(2) + 6} y={my(-4) + 4} fontSize="10.5" fontWeight="700" fill={COLORS.u}>a(2; -4)</text>
                <text x={mx(6) - 4} y={my(3) - 6} fontSize="10.5" fontWeight="700" fill={COLORS.v} textAnchor="end">b(6; 3)</text>
                <text x={mx(1.1)} y={my(-0.4)} fontSize="10.5" fontWeight="700" fill={COLORS.rose}>90°</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "mcq-5": {
        return (
          <OxyPlot prefix={id} xMin={-2} xMax={2} yMin={-4} yMax={1} width={280} height={220}>
            {(mx, my) => (
              <g>
                <line x1={mx(0)} y1={my(0)} x2={mx(1)} y2={my(-2)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
                <line x1={mx(0)} y1={my(0)} x2={mx(-1)} y2={my(-3)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
                <text x={mx(1) + 6} y={my(-2)} fontSize="10.5" fontWeight="700" fill={COLORS.u}>u(1; -2)</text>
                <text x={mx(-1) - 6} y={my(-3)} fontSize="10.5" fontWeight="700" fill={COLORS.v} textAnchor="end">v(-1; -3)</text>
                <text x={mx(0)} y={my(-1.5)} fontSize="10.5" fontWeight="700" fill={COLORS.rose} textAnchor="middle">45°</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "tf-1": {
        // A(1,2), B(-2,6), C(4,6)
        return (
          <OxyPlot prefix={id} xMin={-3} xMax={5} yMin={0} yMax={7}>
            {(mx, my) => (
              <g>
                <polygon
                  points={`${mx(1)},${my(2)} ${mx(-2)},${my(6)} ${mx(4)},${my(6)}`}
                  fill="rgba(2, 132, 199, 0.06)"
                  stroke={COLORS.slate}
                  strokeWidth="1.5"
                />
                <line x1={mx(1)} y1={my(2)} x2={mx(-2)} y2={my(6)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
                <line x1={mx(1)} y1={my(2)} x2={mx(4)} y2={my(6)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
                <circle cx={mx(1)} cy={my(2)} r="3" fill={COLORS.dark} />
                <circle cx={mx(-2)} cy={my(6)} r="3" fill={COLORS.dark} />
                <circle cx={mx(4)} cy={my(6)} r="3" fill={COLORS.dark} />
                <text x={mx(1)} y={my(2) + 14} fontSize="10.5" fontWeight="700" fill={COLORS.dark} textAnchor="middle">A(1;2)</text>
                <text x={mx(-2)} y={my(6) - 6} fontSize="10.5" fontWeight="700" fill={COLORS.dark} textAnchor="middle">B(-2;6)</text>
                <text x={mx(4)} y={my(6) - 6} fontSize="10.5" fontWeight="700" fill={COLORS.dark} textAnchor="middle">C(4;6)</text>
                <text x={mx(-1.2)} y={my(4)} fontSize="10" fontWeight="600" fill={COLORS.u}>AB=5</text>
                <text x={mx(3.2)} y={my(4)} fontSize="10" fontWeight="600" fill={COLORS.v}>AC=5</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "tf-2": {
        // Right trapezoid D(0,0), C(a,0), A(0,a), B(2a,a), M(a,a)
        return (
          <OxyPlot prefix={id} xMin={-0.5} xMax={2.5} yMin={-0.5} yMax={1.5} width={340} height={210}>
            {(mx, my) => (
              <g>
                <polygon
                  points={`${mx(0)},${my(0)} ${mx(1)},${my(0)} ${mx(2)},${my(1)} ${mx(0)},${my(1)}`}
                  fill="rgba(5, 150, 105, 0.05)"
                  stroke={COLORS.slate}
                  strokeWidth="1.6"
                />
                <line x1={mx(1)} y1={my(1)} x2={mx(1)} y2={my(0)} stroke={COLORS.muted} strokeWidth="1.4" strokeDasharray="4 3" />
                <line x1={mx(0)} y1={my(1)} x2={mx(1)} y2={my(0)} stroke={COLORS.u} strokeWidth="2.1" markerEnd={`url(#${id}-arrow-u)`} />
                <line x1={mx(2)} y1={my(1)} x2={mx(1)} y2={my(0)} stroke={COLORS.v} strokeWidth="2.1" markerEnd={`url(#${id}-arrow-v)`} />
                <line x1={mx(2)} y1={my(1)} x2={mx(0)} y2={my(0)} stroke={COLORS.rose} strokeWidth="1.8" strokeDasharray="4 3" markerEnd={`url(#${id}-arrow-rose)`} />
                <circle cx={mx(1)} cy={my(1)} r="3" fill={COLORS.dark} />
                <text x={mx(0) - 8} y={my(0) + 13} fontSize="11" fontWeight="700" fill={COLORS.dark}>D</text>
                <text x={mx(1) + 4} y={my(0) + 13} fontSize="11" fontWeight="700" fill={COLORS.dark}>C</text>
                <text x={mx(0) - 8} y={my(1) - 6} fontSize="11" fontWeight="700" fill={COLORS.dark}>A</text>
                <text x={mx(1)} y={my(1) - 6} fontSize="11" fontWeight="700" fill={COLORS.dark} textAnchor="middle">M</text>
                <text x={mx(2) + 5} y={my(1) - 5} fontSize="11" fontWeight="700" fill={COLORS.dark}>B</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "sa-1": {
        // u(3,-4), v(5,12) scaled on Oxy
        return (
          <OxyPlot prefix={id} xMin={-1} xMax={7} yMin={-5} yMax={13} width={280} height={220}>
            {(mx, my) => (
              <g>
                <line x1={mx(0)} y1={my(0)} x2={mx(3)} y2={my(-4)} stroke={COLORS.u} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-u)`} />
                <line x1={mx(0)} y1={my(0)} x2={mx(5)} y2={my(12)} stroke={COLORS.v} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-v)`} />
                <text x={mx(3) + 5} y={my(-4) + 4} fontSize="10.5" fontWeight="700" fill={COLORS.u}>u(3; -4)</text>
                <text x={mx(5) - 4} y={my(12) - 5} fontSize="10.5" fontWeight="700" fill={COLORS.v} textAnchor="end">v(5; 12)</text>
              </g>
            )}
          </OxyPlot>
        );
      }

      case "sa-2": {
        // Crate pulled 15m by F = 80N at 60 deg
        return (
          <svg viewBox="0 0 320 165" className="w-full max-w-[320px] h-auto" role="img" aria-label="Hình vẽ kéo thùng hàng 15m bằng lực 80N góc 60 độ">
            <MarkerDefs prefix={id} />
            <line x1="25" y1="130" x2="295" y2="130" stroke="#cbd5e1" strokeWidth="2" />
            <rect x="48" y="96" width="38" height="34" rx="3" fill="#f1f5f9" stroke={COLORS.slate} strokeWidth="1.5" />
            <line x1="67" y1="113" x2="245" y2="113" stroke={COLORS.v} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="67" y1="113" x2="122" y2="30" stroke={COLORS.u} strokeWidth="2.5" markerEnd={`url(#${id}-arrow-u)`} />
            <path d="M 97 113 A 30 30 0 0 0 84 88" fill="none" stroke={COLORS.accent} strokeWidth="1.6" />
            <text x="98" y="96" fontSize="11" fontWeight="700" fill={COLORS.accent}>60°</text>
            <text x="128" y="42" fontSize="11" fontWeight="700" fill={COLORS.u}>F = 80 N</text>
            <text x="160" y="128" fontSize="11" fontWeight="700" fill={COLORS.v} textAnchor="middle">MN = 15 m</text>
          </svg>
        );
      }

      case "sa-3": {
        // Vector triangle: a (length 3), b (length 4), a-b (length sqrt(13)) -> angle 60 deg!
        return (
          <svg viewBox="0 0 300 175" className="w-full max-w-[300px] h-auto" role="img" aria-label="Hình vẽ quy tắc hiệu hai vectơ a, b và a-b">
            <MarkerDefs prefix={id} />
            {/* O(60, 140), B(220, 140) [len 160 = 4u], A(120, 36) [len 120 = 3u at 60 deg] */}
            <line x1="60" y1="140" x2="220" y2="140" stroke={COLORS.v} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-v)`} />
            <line x1="60" y1="140" x2="120" y2="36" stroke={COLORS.u} strokeWidth="2.3" markerEnd={`url(#${id}-arrow-u)`} />
            <line x1="220" y1="140" x2="120" y2="36" stroke={COLORS.rose} strokeWidth="2.2" markerEnd={`url(#${id}-arrow-rose)`} />
            <circle cx="60" cy="140" r="3" fill={COLORS.dark} />
            <text x="48" y="152" fontSize="11" fontWeight="700" fill={COLORS.dark}>O</text>
            <text x="78" y="84" fontSize="11" fontWeight="700" fill={COLORS.u}>|a| = 3</text>
            <text x="140" y="156" fontSize="11" fontWeight="700" fill={COLORS.v} textAnchor="middle">|b| = 4</text>
            <text x="178" y="82" fontSize="11" fontWeight="700" fill={COLORS.rose}>|a - b| = √13</text>
          </svg>
        );
      }

      case "sa-4": {
        // A(2,1), B(-1,3), C(4,5) with altitudes intersecting at geometric orthocenter
        return (
          <OxyPlot prefix={id} xMin={-2} xMax={5} yMin={0} yMax={6} width={280} height={210}>
            {(mx, my) => (
              <g>
                <polygon
                  points={`${mx(2)},${my(1)} ${mx(-1)},${my(3)} ${mx(4)},${my(5)}`}
                  fill="rgba(2, 132, 199, 0.05)"
                  stroke={COLORS.slate}
                  strokeWidth="1.5"
                />
                <line x1={mx(2)} y1={my(1)} x2={mx(1.75)} y2={my(1.625)} stroke={COLORS.u} strokeWidth="1.6" strokeDasharray="3 3" />
                <line x1={mx(-1)} y1={my(3)} x2={mx(1.75)} y2={my(1.625)} stroke={COLORS.v} strokeWidth="1.6" strokeDasharray="3 3" />
                <circle cx={mx(2)} cy={my(1)} r="3" fill={COLORS.dark} />
                <circle cx={mx(-1)} cy={my(3)} r="3" fill={COLORS.dark} />
                <circle cx={mx(4)} cy={my(5)} r="3" fill={COLORS.dark} />
                <circle cx={mx(1.75)} cy={my(1.625)} r="3.4" fill={COLORS.rose} />
                <text x={mx(2) + 6} y={my(1) + 4} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>A(2;1)</text>
                <text x={mx(-1) - 4} y={my(3) - 6} fontSize="10.5" fontWeight="700" fill={COLORS.dark}>B(-1;3)</text>
                <text x={mx(4)} y={my(5) - 6} fontSize="10.5" fontWeight="700" fill={COLORS.dark} textAnchor="end">C(4;5)</text>
                <text x={mx(1.75) - 6} y={my(1.625) + 14} fontSize="10.5" fontWeight="700" fill={COLORS.rose}>H</text>
              </g>
            )}
          </OxyPlot>
        );
      }
    }
  };

  return (
    <div className="my-3 rounded-lg border border-slate-200/90 bg-white p-3 flex flex-col items-center">
      {renderSvg()}
      {caption && (
        <span className="mt-1.5 text-[11px] font-medium text-slate-500 text-center">
          {caption}
        </span>
      )}
    </div>
  );
};

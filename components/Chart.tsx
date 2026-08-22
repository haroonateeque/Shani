/* The signature chart — geometry lifted from styleguide.html (viewBox 800×300,
   plot area x 60→760, y 40→260). Points are normalised 0–100. */

type Props = {
  points: number[];
  aria: string;
  yLabels?: [string, string, string];
  xLabels?: string[];
};

const W = 800;
const X0 = 60;
const X1 = 760;
const Y_TOP = 40;
const Y_BOT = 260;

export default function Chart({ points, aria, yLabels, xLabels }: Props) {
  const n = points.length;
  const step = n > 1 ? (X1 - X0) / (n - 1) : 0;
  const xy = points.map((p, i) => {
    const x = X0 + i * step;
    const y = Y_BOT - (p / 100) * (Y_BOT - Y_TOP);
    return [x, y] as const;
  });

  const line = xy.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  const area = `${line} L${X1} ${Y_BOT} L${X0} ${Y_BOT} Z`;
  const [lastX, lastY] = xy[xy.length - 1];

  return (
    <svg className="chart" viewBox={`0 0 ${W} 300`} role="img" aria-label={aria}>
      <line className="chart__grid" x1={X0} y1={Y_TOP} x2={X1 - 20} y2={Y_TOP} />
      <line className="chart__grid" x1={X0} y1={150} x2={X1 - 20} y2={150} />
      <line className="chart__grid" x1={X0} y1={Y_BOT} x2={X1 - 20} y2={Y_BOT} />
      {yLabels && (
        <>
          <text className="chart__axis" x="0" y={Y_TOP + 4}>{yLabels[0]}</text>
          <text className="chart__axis" x="0" y={154}>{yLabels[1]}</text>
          <text className="chart__axis" x="0" y={Y_BOT + 4}>{yLabels[2]}</text>
        </>
      )}
      <path className="chart__area" d={area} />
      <path className="chart__line" d={line} />
      <circle className="chart__dot" cx={lastX} cy={lastY} r="5" />
      {xLabels?.map((label, i) => (
        <text
          key={label}
          className="chart__axis"
          x={Math.min(Math.max(X0 + i * step - 12, 2), W - 34)}
          y={284}
        >
          {label}
        </text>
      ))}
    </svg>
  );
}

import { FLOOD, SSPL } from "@/features/profile/data/numbers";

/**
 * Three hairline charts, drawn from `numbers.ts`. Plain SVG, themed through
 * CSS variables so they read in both modes. 680 × 260 viewBox; y from
 * 20 (top of scale) to 220 (zero).
 */
const W = 680;
const TOP = 20;
const BASE = 220;
const FONT = "var(--font-mono), ui-monospace, monospace";

function Grid({ labels }: { labels: [string, string, string] }) {
  return (
    <>
      <g stroke="var(--edge)" strokeWidth="1">
        {[20, 70, 120, 170].map((y) => (
          <line key={y} x1="48" y1={y} x2={W - 16} y2={y} />
        ))}
        <line x1="48" y1={BASE} x2={W - 16} y2={BASE} stroke="var(--border)" />
      </g>
      <g fill="var(--muted-foreground)" fontSize="11" textAnchor="end">
        <text x="40" y={TOP + 4}>{labels[0]}</text>
        <text x="40" y={124}>{labels[1]}</text>
        <text x="40" y={BASE + 4}>{labels[2]}</text>
      </g>
    </>
  );
}

const pct = (v: number) => BASE - (v / 100) * (BASE - TOP);

export function LeakageChart() {
  const bars = [
    { label: "LEAKY SPLIT", v: SSPL.leakyAcc, kind: "reported" },
    { label: "GROUPED", v: SSPL.groupedAcc, kind: "honest" },
    { label: "CORRUPTED", v: SSPL.corruptMeanAcc, kind: "honest" },
    { label: "NOISE", v: SSPL.families[5].acc, kind: "accent" },
  ];
  const x0 = 88;
  const step = 148;
  const bw = 104;
  return (
    <svg
      viewBox={`0 0 ${W} 260`}
      role="img"
      aria-label={`Accuracy under four evaluation conditions: ${bars.map((b) => b.v).join(", ")} percent`}
      className="block h-auto w-full slashed-zero"
      style={{ fontFamily: FONT }}
    >
      <Grid labels={["100", "50", "0"]} />
      {bars.map((b, i) => {
        const x = x0 + i * step;
        const y = pct(b.v);
        const h = BASE - y;
        return (
          <g key={b.label}>
            {b.kind === "reported" ? (
              <rect x={x} y={y} width={bw} height={h} fill="none" stroke="var(--muted-foreground)" strokeDasharray="3 3" />
            ) : (
              <rect
                x={x}
                y={y}
                width={bw}
                height={h}
                fill={b.kind === "accent" ? "var(--info)" : "var(--muted)"}
                stroke={b.kind === "accent" ? "var(--info)" : "var(--border)"}
              />
            )}
            <text x={x + bw / 2} y={y - 8} fontSize="13" fontWeight="500" fill="var(--foreground)" textAnchor="middle">
              {b.v.toFixed(1)}%
            </text>
            <text x={x + bw / 2} y="244" fontSize="10" fill="var(--muted-foreground)" textAnchor="middle" letterSpacing="1">
              {b.label}
            </text>
            {i < bars.length - 1 && (
              <>
                <path d={`M${x + bw} ${y} H${x + step}`} stroke="var(--muted-foreground)" strokeDasharray="2 4" fill="none" />
                <text x={x + bw + 4} y={y - 4} fontSize="10" fill="var(--muted-foreground)">
                  −{(b.v - bars[i + 1].v).toFixed(1)}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function CorruptionChart() {
  const x0 = 70;
  const step = 100;
  const bw = 70;
  return (
    <svg
      viewBox={`0 0 ${W} 260`}
      role="img"
      aria-label={`Accuracy at corruption severity 5 by family: ${SSPL.families.map((f) => `${f.label} ${f.acc}`).join(", ")} percent; clean ${SSPL.cleanAcc}`}
      className="block h-auto w-full slashed-zero"
      style={{ fontFamily: FONT }}
    >
      <Grid labels={["100", "50", "0"]} />
      {SSPL.families.map((f, i) => {
        const x = x0 + i * step;
        const y = pct(f.acc);
        const accent = f.key === "noise";
        return (
          <g key={f.key}>
            <rect
              x={x}
              y={y}
              width={bw}
              height={BASE - y}
              fill={accent ? "var(--info)" : "var(--muted)"}
              stroke={accent ? "var(--info)" : "var(--border)"}
            />
            <text x={x + bw / 2} y={y - 7} fontSize="12" fontWeight="500" fill="var(--foreground)" textAnchor="middle">
              {f.acc.toFixed(1)}
            </text>
            <text x={x + bw / 2} y="244" fontSize="10" fill="var(--muted-foreground)" textAnchor="middle" letterSpacing="1">
              {f.label.toUpperCase()}
            </text>
          </g>
        );
      })}
      <line x1="48" y1={pct(SSPL.cleanAcc)} x2={W - 16} y2={pct(SSPL.cleanAcc)} stroke="var(--muted-foreground)" strokeDasharray="3 3" />
      <text x={W - 16} y={pct(SSPL.cleanAcc) - 5} fontSize="10" fill="var(--muted-foreground)" textAnchor="end">
        clean {SSPL.cleanAcc}
      </text>
      <line x1="48" y1={pct(SSPL.corruptMeanAcc)} x2={W - 16} y2={pct(SSPL.corruptMeanAcc)} stroke="var(--muted-foreground)" strokeDasharray="1 3" />
      <text x={W - 16} y={pct(SSPL.corruptMeanAcc) + 11} fontSize="10" fill="var(--muted-foreground)" textAnchor="end">
        mean {SSPL.corruptMeanAcc}
      </text>
    </svg>
  );
}

/** RMSE from 0.6 (bottom) to 1.0 (top). */
const rmseY = (v: number) => BASE - ((v - 0.6) / 0.4) * (BASE - TOP);

export function FloodChart() {
  const x0 = 80;
  const step = 120;
  const bw = 80;
  return (
    <svg
      viewBox={`0 0 ${W} 260`}
      role="img"
      aria-label={`Flood damage prediction, RMSE by model, holdout and rolling origin: ${FLOOD.models.map((m) => `${m.label} ${m.rmse} and ${m.roll}`).join("; ")}`}
      className="block h-auto w-full slashed-zero"
      style={{ fontFamily: FONT }}
    >
      <Grid labels={["1.0", "0.8", "0.6"]} />
      {FLOOD.models.map((m, i) => {
        const x = x0 + i * step;
        const y = rmseY(m.rmse);
        const cx = x + bw / 2;
        const ry = rmseY(m.roll);
        const sd = (m.rollSd / 0.4) * (BASE - TOP);
        return (
          <g key={m.key}>
            <rect x={x} y={y} width={bw} height={BASE - y} fill="var(--muted)" stroke="var(--border)" />
            <line x1={cx} y1={ry - sd} x2={cx} y2={ry + sd} stroke="var(--info)" strokeWidth="1.5" />
            <circle cx={cx} cy={ry} r="4.5" fill="var(--info)" stroke="var(--background)" strokeWidth="1.5" />
            <text x={cx} y={y - 7} fontSize="12" fontWeight="500" fill="var(--foreground)" textAnchor="middle">
              {m.rmse.toFixed(3)}
            </text>
            <text x={cx} y="244" fontSize="10" fill="var(--muted-foreground)" textAnchor="middle" letterSpacing="1">
              {m.label.toUpperCase()}
            </text>
          </g>
        );
      })}
      <path d={`M${x0 + bw} ${rmseY(FLOOD.models[0].rmse) - 9} H${x0 + step}`} stroke="var(--muted-foreground)" strokeDasharray="2 4" fill="none" />
      <text x={x0 + bw + (step - bw) / 2} y={rmseY(FLOOD.models[0].rmse) - 13} fontSize="9" fill="var(--muted-foreground)" textAnchor="middle">
        p = {FLOOD.dmP}
      </text>
    </svg>
  );
}

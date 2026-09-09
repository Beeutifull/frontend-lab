type Stage = "layout" | "paint" | "composite";

const STAGES: { key: Stage; label: string }[] = [
  { key: "layout", label: "Layout" },
  { key: "paint", label: "Paint" },
  { key: "composite", label: "Composite" },
];

const ROWS: {
  title: string;
  example: string;
  active: Stage[];
}[] = [
  {
    title: "Layout properties",
    example: "width, top, padding, font-size",
    active: ["layout", "paint", "composite"],
  },
  {
    title: "Paint properties",
    example: "color, background, box-shadow",
    active: ["paint", "composite"],
  },
  {
    title: "Composite properties",
    example: "transform, opacity",
    active: ["composite"],
  },
];

const ROW_H = 96;
const STAGE_X = [200, 370, 540];
const BOX_W = 130;
const BOX_H = 40;

/**
 * Shows the same "three buckets" as the cost table, but as skipped vs.
 * hit stages — the shortcut transform/opacity take is easier to
 * remember as a picture than as a sentence.
 */
export function PropertyCostPaths() {
  return (
    <div className="not-prose my-8 overflow-x-auto">
      <svg
        viewBox={`0 0 800 ${ROWS.length * ROW_H + 20}`}
        role="img"
        aria-label="Diagram: changing a layout property (width, top, padding, font-size) triggers Layout, Paint, and Composite. Changing a paint property (color, background, box-shadow) skips Layout and only triggers Paint and Composite. Changing a composite property (transform, opacity) skips both Layout and Paint, triggering only Composite."
        style={{ minWidth: 560, width: "100%", height: "auto" }}
      >
        <defs>
          <marker
            id="cost-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" className="fill-fg-faint" />
          </marker>
        </defs>

        {ROWS.map((row, i) => {
          const y = i * ROW_H + 10;
          const boxY = y + 30;
          return (
            <g key={row.title}>
              <text x={0} y={y + 8} className="fill-fg font-mono text-[12px]">
                {row.title}
              </text>
              <text x={0} y={y + 24} className="fill-fg-faint font-mono text-[10px]">
                {row.example}
              </text>

              {/* start node */}
              <rect
                x={40}
                y={boxY}
                width={70}
                height={BOX_H}
                className="fill-bg stroke-border"
                strokeWidth={1.5}
              />
              <text
                x={75}
                y={boxY + BOX_H / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-fg-muted font-mono text-[11px]"
              >
                Style
              </text>

              {STAGES.map((stage, si) => {
                const hit = row.active.includes(stage.key);
                const x = STAGE_X[si];
                const prevX = si === 0 ? 110 : STAGE_X[si - 1] + BOX_W;
                return (
                  <g key={stage.key}>
                    <line
                      x1={prevX}
                      y1={boxY + BOX_H / 2}
                      x2={x}
                      y2={boxY + BOX_H / 2}
                      className={hit ? "stroke-accent" : "stroke-fg-faint"}
                      strokeWidth={1.5}
                      strokeDasharray={hit ? undefined : "3 4"}
                      markerEnd="url(#cost-arrow)"
                    />
                    <rect
                      x={x}
                      y={boxY}
                      width={BOX_W}
                      height={BOX_H}
                      className={hit ? "fill-bg stroke-accent" : "fill-bg stroke-fg-faint"}
                      strokeWidth={1.5}
                      strokeDasharray={hit ? undefined : "3 4"}
                    />
                    <text
                      x={x + BOX_W / 2}
                      y={boxY + BOX_H / 2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={`font-mono text-[11px] ${hit ? "fill-accent" : "fill-fg-faint"}`}
                    >
                      {hit ? stage.label : "skipped"}
                    </text>
                  </g>
                );
              })}

              <line
                x1={STAGE_X[2] + BOX_W}
                y1={boxY + BOX_H / 2}
                x2={STAGE_X[2] + BOX_W + 40}
                y2={boxY + BOX_H / 2}
                className="stroke-fg-faint"
                strokeWidth={1.5}
                markerEnd="url(#cost-arrow)"
              />
              <text
                x={STAGE_X[2] + BOX_W + 46}
                y={boxY + BOX_H / 2}
                dominantBaseline="middle"
                className="fill-fg font-mono text-[11px] uppercase tracking-wider"
              >
                Screen
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

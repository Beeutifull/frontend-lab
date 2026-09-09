function Box({
  x,
  y,
  w,
  h,
  label,
  sublabel,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sublabel?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        className={accent ? "fill-bg stroke-accent" : "fill-bg stroke-border"}
        strokeWidth={1.5}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + (sublabel ? -4 : 0)}
        textAnchor="middle"
        dominantBaseline="middle"
        className={`fill-fg font-mono text-[13px] ${accent ? "fill-accent" : ""}`}
      >
        {label}
      </text>
      {sublabel && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-fg-faint font-mono text-[10px] uppercase tracking-wider"
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      className="stroke-fg-faint"
      strokeWidth={1.5}
      markerEnd="url(#pipeline-arrow)"
    />
  );
}

/**
 * The five-stage rendering pipeline: parsing (HTML/CSS in parallel),
 * merging into the render tree, then the sequential Layout → Paint →
 * Composite chain. Used in the "critical rendering path" curriculum day.
 */
export function RenderPipelineDiagram() {
  return (
    <div className="not-prose my-8 overflow-x-auto">
      <svg
        viewBox="0 0 800 640"
        role="img"
        aria-label="Diagram: HTML parses into the DOM and CSS parses into the CSSOM, in parallel. They merge into the Render Tree (the Style step). From there, Layout, Paint, and Composite run in sequence, ending at the screen."
        style={{ minWidth: 480, width: "100%", height: "auto" }}
      >
        <defs>
          <marker
            id="pipeline-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" className="fill-fg-faint" />
          </marker>
        </defs>

        <Box x={60} y={20} w={160} h={56} label="HTML" />
        <Box x={580} y={20} w={160} h={56} label="CSS" />

        <Arrow x1={140} y1={76} x2={140} y2={116} />
        <Arrow x1={660} y1={76} x2={660} y2={116} />
        <text x={155} y={100} className="fill-fg-faint font-mono text-[11px]">parse</text>
        <text x={675} y={100} className="fill-fg-faint font-mono text-[11px]">parse</text>

        <Box x={60} y={120} w={160} h={56} label="DOM" />
        <Box x={580} y={120} w={160} h={56} label="CSSOM" />

        <Arrow x1={160} y1={176} x2={370} y2={224} />
        <Arrow x1={640} y1={176} x2={430} y2={224} />

        <Box x={300} y={228} w={200} h={56} label="Render Tree" sublabel="Style" accent />
        <Arrow x1={400} y1={284} x2={400} y2={324} />

        <Box x={300} y={328} w={200} h={56} label="Layout" sublabel="Reflow" />
        <Arrow x1={400} y1={384} x2={400} y2={424} />

        <Box x={300} y={428} w={200} h={56} label="Paint" />
        <Arrow x1={400} y1={484} x2={400} y2={524} />

        <Box x={300} y={528} w={200} h={56} label="Composite" />
        <Arrow x1={400} y1={584} x2={400} y2={614} />

        <text
          x={400}
          y={630}
          textAnchor="middle"
          className="fill-fg font-mono text-[12px] uppercase tracking-widest"
        >
          Screen
        </text>
      </svg>
    </div>
  );
}

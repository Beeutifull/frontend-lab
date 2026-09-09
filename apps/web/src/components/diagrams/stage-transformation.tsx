function Panel({
  x,
  title,
  caption,
  children,
}: {
  x: number;
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <g transform="translate(10, 10)">{children}</g>
      <text x={70} y={150} textAnchor="middle" className="fill-fg font-mono text-[13px] font-bold">
        {title}
      </text>
      <text x={70} y={168} textAnchor="middle" className="fill-fg-faint font-mono text-[10px]">
        {caption}
      </text>
    </g>
  );
}

function TreeIcon({ filled }: { filled: boolean }) {
  const nodeCls = filled ? "fill-accent stroke-accent" : "fill-bg stroke-fg-faint";
  const lineCls = filled ? "stroke-accent" : "stroke-fg-faint";
  return (
    <g>
      <line x1={70} y1={28} x2={35} y2={70} className={lineCls} strokeWidth={1.5} strokeDasharray={filled ? undefined : "3 3"} />
      <line x1={70} y1={28} x2={105} y2={70} className={lineCls} strokeWidth={1.5} strokeDasharray={filled ? undefined : "3 3"} />
      <circle cx={70} cy={20} r={9} className={nodeCls} strokeWidth={1.5} />
      <circle cx={35} cy={78} r={9} className={nodeCls} strokeWidth={1.5} />
      <circle cx={105} cy={78} r={9} className={nodeCls} strokeWidth={1.5} />
      {filled && <rect x={82} y={4} width={10} height={10} className="fill-accent" />}
    </g>
  );
}

function DimensionArrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-fg-muted" strokeWidth={1} markerStart="url(#dim-tick)" markerEnd="url(#dim-tick)" />;
}

/**
 * Five panels, one box, five states — Parse leaves it unstyled and
 * structural, Style attaches a computed appearance with no geometry
 * yet, Layout gives it exact dimensions, Paint fills the pixels, and
 * Composite stacks it with its layer neighbors into the final frame.
 * Complements RenderPipelineDiagram (which shows data flow, not what
 * physically changes at each step).
 */
export function StageTransformation() {
  return (
    <div className="not-prose my-8 overflow-x-auto">
      <svg
        viewBox="0 0 800 180"
        role="img"
        aria-label="Five panels showing the same element at each pipeline stage: Parse shows an unstyled node tree; Style shows the same tree with a computed appearance attached but no size yet; Layout shows a box with measured width and height; Paint shows the box filled with pixels and content; Composite shows several layered boxes stacked into the final frame."
        style={{ minWidth: 640, width: "100%", height: "auto" }}
      >
        <defs>
          <marker id="dim-tick" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6">
            <path d="M 5 0 L 5 10" className="stroke-fg-muted" strokeWidth={2} />
          </marker>
        </defs>

        <Panel x={0} title="Parse" caption="structure only">
          <TreeIcon filled={false} />
        </Panel>

        <Panel x={160} title="Style" caption="+ computed style">
          <TreeIcon filled />
        </Panel>

        <Panel x={320} title="Layout" caption="+ exact geometry">
          <rect x={30} y={20} width={80} height={60} className="fill-bg stroke-accent" strokeWidth={1.5} />
          <DimensionArrow x1={30} y1={10} x2={110} y2={10} />
          <DimensionArrow x1={16} y1={20} x2={16} y2={80} />
        </Panel>

        <Panel x={480} title="Paint" caption="+ pixels drawn">
          <rect x={30} y={20} width={80} height={60} className="fill-accent stroke-accent" strokeWidth={1.5} />
          <line x1={40} y1={40} x2={90} y2={40} className="stroke-bg" strokeWidth={2} />
          <line x1={40} y1={52} x2={80} y2={52} className="stroke-bg" strokeWidth={2} />
          <line x1={40} y1={64} x2={85} y2={64} className="stroke-bg" strokeWidth={2} />
        </Panel>

        <Panel x={640} title="Composite" caption="layers merged">
          <rect x={15} y={40} width={70} height={50} className="fill-bg stroke-fg-faint" strokeWidth={1.5} />
          <rect x={28} y={28} width={70} height={50} className="fill-bg stroke-fg-faint" strokeWidth={1.5} />
          <rect x={41} y={16} width={70} height={50} className="fill-accent stroke-accent" strokeWidth={1.5} />
        </Panel>
      </svg>
    </div>
  );
}

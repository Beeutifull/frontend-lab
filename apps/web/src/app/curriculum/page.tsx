import type { Metadata } from "next";
import Link from "next/link";
import { curriculumByPhase, curriculumProgress } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Curriculum",
  description:
    "The full roadmap toward top-tier frontend engineering, decided upfront — one topic a day.",
};

export default function CurriculumPage() {
  const { written, total } = curriculumProgress();
  const pct = Math.round((written / total) * 100);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-black text-fg">Curriculum</h1>
      <p className="mt-3 max-w-2xl text-fg-muted">
        The map, decided upfront rather than invented one day at a time.
        Front-loaded on fundamentals — framework APIs churn, the platform
        underneath mostly doesn&apos;t. Not exhaustive; gaps get added as
        they&apos;re actually found, not guessed at now.
      </p>

      <div className="mt-8 border border-border p-5">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-fg-muted">
          <span>Progress</span>
          <span>
            {written} / {total} days written
          </span>
        </div>
        <div className="mt-3 h-1.5 w-full bg-bg-elevated">
          <div
            className="h-full bg-accent"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mt-16 space-y-16">
        {curriculumByPhase().map(({ phase, days }) => (
          <section key={phase.id}>
            <div className="mb-6 border-b border-border pb-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {phase.title}
              </h2>
              <p className="mt-1 text-sm text-fg-muted">{phase.description}</p>
            </div>
            <div className="divide-y divide-border">
              {days.map((d) => {
                const inner = (
                  <>
                    <span className="w-10 shrink-0 font-mono text-xs text-fg-faint">
                      {String(d.day).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`font-semibold ${
                          d.postSlug ? "text-fg" : "text-fg-muted"
                        }`}
                      >
                        {d.title}
                      </div>
                      <p className="mt-0.5 text-sm text-fg-faint">{d.blurb}</p>
                    </div>
                    <span className="ml-auto shrink-0 font-mono text-[11px] uppercase tracking-widest text-fg-faint">
                      {d.postSlug ? "Read →" : "Not yet written"}
                    </span>
                  </>
                );

                return d.postSlug ? (
                  <Link
                    key={d.day}
                    href={`/blog/${d.postSlug}`}
                    className="group flex items-start gap-4 py-4 transition-colors hover:text-accent"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div key={d.day} className="flex items-start gap-4 py-4 opacity-60">
                    {inner}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

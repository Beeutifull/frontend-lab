import type { Metadata } from "next";
import Link from "next/link";
import {
  curriculumByPhase,
  curriculumProgress,
  trackInfo,
  type CurriculumTrack,
} from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Curriculum",
  description:
    "The roadmap toward senior React, then toward the top 10% on top of that — decided upfront, one topic a day.",
};

const TRACKS: CurriculumTrack[] = ["senior", "elite"];

export default function CurriculumPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-black text-fg">Curriculum</h1>
      <p className="mt-3 max-w-2xl text-fg-muted">
        Two tracks, not one flat list. Track 1 is a real, checkable bar:
        what actually gets someone hired and trusted as a senior React
        engineer. Track 2 is the narrower, genuinely rare depth on top of
        that — and even finishing both doesn&apos;t equal &quot;top 10 in
        the world&quot; by itself. That also takes years of real
        production ownership, a specialization, and outside validation no
        reading list provides. This is the knowledge substrate, not the
        whole claim.
      </p>

      {TRACKS.map((track) => {
        const { written, total } = curriculumProgress(track);
        const pct = Math.round((written / total) * 100);
        const info = trackInfo[track];

        return (
          <section key={track} className="mt-16">
            <div className="border border-border p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="font-mono text-sm uppercase tracking-widest text-fg">
                  {info.title}
                </h2>
                <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                  {written} / {total} days written
                </span>
              </div>
              <p className="mt-1 text-sm text-fg-muted">{info.description}</p>
              <div className="mt-3 h-1.5 w-full bg-bg-elevated">
                <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="mt-10 space-y-14">
              {curriculumByPhase(track).map(({ phase, days }) => (
                <div key={phase.id}>
                  <div className="mb-6 border-b border-border pb-4">
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                      {phase.title}
                    </h3>
                    <p className="mt-1 text-sm text-fg-muted">
                      {phase.description}
                    </p>
                  </div>
                  <div className="divide-y divide-border">
                    {days.map((d, i) => {
                      const inner = (
                        <>
                          <span className="w-10 shrink-0 font-mono text-xs text-fg-faint">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <div
                              className={`font-semibold ${
                                d.postSlug ? "text-fg" : "text-fg-muted"
                              }`}
                            >
                              {d.title}
                            </div>
                            <p className="mt-0.5 text-sm text-fg-faint">
                              {d.blurb}
                            </p>
                          </div>
                          <span className="ml-auto shrink-0 font-mono text-[11px] uppercase tracking-widest text-fg-faint">
                            {d.postSlug ? "Read →" : "Not yet written"}
                          </span>
                        </>
                      );

                      return d.postSlug ? (
                        <Link
                          key={d.id}
                          href={`/blog/${d.postSlug}`}
                          className="group flex items-start gap-4 py-4 transition-colors hover:text-accent"
                        >
                          {inner}
                        </Link>
                      ) : (
                        <div
                          key={d.id}
                          className="flex items-start gap-4 py-4 opacity-60"
                        >
                          {inner}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

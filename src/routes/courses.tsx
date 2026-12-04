import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { courses } from "@/lib/site-data";

const title = "Courses — Mohamed Elmanzalawi";
const description =
  "Open, self-paced courses designed by Mohamed Elmanzalawi, from bioinformatics pipelines with Learning Nextflow to Japanese with Nihongo Path.";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Courses,
});

function Courses() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <Reveal>
        <p className="eyebrow">Teaching</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Courses</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Open, self-paced courses I've designed for learning hands-on, from bioinformatics
          tools to languages.
        </p>
      </Reveal>

      <div className="mt-10 space-y-4">
        {courses.map((c, i) => (
          <Reveal as="article" key={c.title} delay={i * 70}>
            <div className="rounded-xl border border-border bg-card p-6 transition-smooth hover:border-teal/40 hover:shadow-soft sm:p-8">
              <h2 className="text-xl font-semibold sm:text-2xl">{c.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{c.summary}</p>

              {c.levels.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.levels.map((l) => (
                    <li key={l} className="rounded-md border border-teal/40 bg-teal/[0.08] px-3 py-1 font-mono text-[11px] text-teal">
                      {l}
                    </li>
                  ))}
                </ul>
              )}

              {c.topics.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {c.topics.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {c.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {c.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium transition-smooth hover:-translate-y-0.5 hover:border-teal/60 hover:bg-card hover:shadow-soft"
                    >
                      {l.label}
                      <ExternalLink className="size-3.5 text-muted-foreground transition-smooth group-hover:text-teal" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

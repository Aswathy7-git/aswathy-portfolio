import type { Project } from "@/data/portfolio";
import { ArrowIcon, GithubIcon } from "./Icons";

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
        {label}
      </h4>
      <div className="mt-2 text-[15px] leading-relaxed">{children}</div>
    </div>
  );
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/60 md:p-9">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-accent">
            0{index + 1} · {project.kind}
            {project.featured && " · Featured"}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
            {project.name}
          </h3>
        </div>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
        >
          <GithubIcon className="h-4 w-4" />
          GitHub
          <ArrowIcon className="h-3.5 w-3.5 -rotate-45" />
        </a>
      </header>

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        <Block label="Problem">
          <p className="text-muted">{project.problem}</p>
        </Block>
        <Block label="Solution">
          <p className="text-muted">{project.solution}</p>
        </Block>
        <Block label="What I built">
          <ul className="space-y-2 text-muted">
            {project.contribution.map((c) => (
              <li key={c} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Block>
        <Block label="Outcome">
          <p className="text-muted">{project.outcome}</p>
        </Block>
      </div>

      <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
        {project.stack.map((s) => (
          <li
            key={s}
            className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent"
          >
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}

import { highlights, profile } from "@/data/portfolio";
import AgentPipeline from "./AgentPipeline";
import { ArrowIcon, DownloadIcon, GithubIcon, LinkedinIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid max-w-content gap-12 px-5 pb-20 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-14 md:px-8 md:pb-28">
        <div>
          <p className="font-mono text-sm text-accent">
            {profile.title} · {profile.focus}
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              View projects
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <DownloadIcon className="h-4 w-4" />
              Résumé
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-3 text-muted transition-colors hover:text-fg"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-3 text-muted transition-colors hover:text-fg"
            >
              <LinkedinIcon />
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-6">
            {highlights.map((h) => (
              <div key={h.label}>
                <dt className="font-display text-3xl font-semibold md:text-4xl">
                  {h.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted md:text-sm">
                  {h.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:justify-self-end md:w-full md:max-w-sm">
          <AgentPipeline />
        </div>
      </div>
    </section>
  );
}

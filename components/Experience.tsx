import { experience } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading index="03" title="Experience" subtitle="Professional experience" />
        <div className="space-y-12">
          {experience.map((job) => (
            <Reveal key={job.company}>
              <div className="grid gap-6 md:grid-cols-[0.5fr_1.5fr] md:gap-12">
                <div>
                  <p className="font-mono text-sm text-accent">{job.period}</p>
                  <p className="mt-1 text-sm text-muted">
                    {job.duration} · {job.location}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-muted">{job.company}</p>
                  <ul className="mt-6 space-y-3">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-muted">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

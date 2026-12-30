import { skillGroups } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading index="04" title="Skills" subtitle="Technical skills" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 60}>
              <div
                className={`h-full rounded-xl border p-6 transition-colors hover:border-accent/60 ${
                  g.primary ? "border-accent/40 bg-accent/5" : "border-line bg-card"
                }`}
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {g.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line px-2.5 py-1 text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

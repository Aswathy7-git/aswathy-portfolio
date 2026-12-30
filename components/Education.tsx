import { certifications, education } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          index="05"
          title="Education"
          subtitle="Education & certifications"
        />
        <Reveal>
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Degrees
              </h3>
              <ul className="mt-5 divide-y divide-line">
                {education.map((e) => (
                  <li key={e.degree} className="flex items-start justify-between gap-4 py-4">
                    <div>
                      <p className="font-medium">{e.degree}</p>
                      <p className="text-sm text-muted">{e.school}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm">{e.period}</p>
                      <p className="text-sm text-muted">{e.score}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Certifications
              </h3>
              <ul className="mt-5 divide-y divide-line">
                {certifications.map((c) => (
                  <li key={c} className="py-4">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

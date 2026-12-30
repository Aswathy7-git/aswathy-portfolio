import { about, achievements } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading index="02" title="About" subtitle="A developer who ships AI features" />
        <Reveal>
          <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr]">
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Community
              </h3>
              <ul className="mt-4 space-y-3">
                {achievements.map((a) => (
                  <li key={a} className="border-l-2 border-line pl-4 text-sm">
                    {a}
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

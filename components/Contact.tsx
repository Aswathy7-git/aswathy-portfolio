import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from "./Icons";

export default function Contact() {
  const items = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: MailIcon,
    },
    {
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      Icon: PhoneIcon,
    },
    {
      label: "LinkedIn",
      value: "aswathy-c-290a652a7",
      href: profile.linkedin,
      Icon: LinkedinIcon,
    },
    {
      label: "GitHub",
      value: "Aswathy7-git",
      href: profile.github,
      Icon: GithubIcon,
    },
  ];

  return (
    <section id="contact" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading index="06" title="Contact" subtitle="Let's talk" />
        <Reveal>
          <p className="max-w-xl text-lg text-muted">
            Hiring for a full-stack or AI-focused role? The quickest way to reach
            me is by email.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block break-all font-display text-2xl font-semibold tracking-tight text-accent underline-offset-4 hover:underline md:text-4xl"
          >
            {profile.email}
          </a>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {items.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent/60"
                >
                  <Icon className="h-5 w-5 shrink-0 text-accent" />
                  <span className="min-w-0">
                    <span className="block font-mono text-xs uppercase tracking-[0.18em] text-muted">
                      {label}
                    </span>
                    <span className="block truncate">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

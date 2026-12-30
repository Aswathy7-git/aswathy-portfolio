type Props = {
  index: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ index, title, subtitle }: Props) {
  return (
    <div className="mb-10 md:mb-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {index} / {title}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
        {subtitle ?? title}
      </h2>
    </div>
  );
}

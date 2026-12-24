export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-[var(--accent)]">
        {eyebrow}
      </p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl break-keep leading-7 text-[var(--muted-foreground)]">
        {description}
      </p>
    </div>
  );
}

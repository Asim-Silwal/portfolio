import { Reveal } from "../Reveal";

export function ProcessStep({
  index,
  title,
  description,
  delay = 0,
}: {
  index: string;
  title: string;
  description?: string | undefined;
  delay?: number | undefined;
}) {
  return (
    <Reveal delay={delay} className="border-t border-border pt-5">
      <p className="label-meta text-primary">{index}</p>
      <h3 className="mt-3 text-lg font-semibold tracking-tight">{title}</h3>
      {description ? (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function ProcessFlow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-3">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center gap-3">
          <span className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary">
            {step}
          </span>
          {i < steps.length - 1 ? (
            <span aria-hidden className="text-sm text-primary/60">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

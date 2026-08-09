import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "../Reveal";

export function CaseStudySection({
  index,
  label,
  title,
  intro,
  children,
  id,
  className,
}: {
  index?: string | undefined;
  label?: string | undefined;
  title: string;
  intro?: ReactNode | undefined;
  children?: ReactNode | undefined;
  id?: string | undefined;
  className?: string | undefined;
}) {
  return (
    <section
      id={id}
      className={cn("container-editorial py-20 md:py-28", className)}
    >
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="label-meta">
            {index ? `${index} — ` : ""}
            {label ?? title}
          </p>
          <h2 className="mt-4 text-2xl leading-tight font-semibold sm:text-3xl md:text-4xl">
            {title}
          </h2>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6">
          {intro ? (
            <Reveal delay={80}>
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                {intro}
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
      {children ? <div className="mt-12 md:mt-16">{children}</div> : null}
    </section>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-dashed border-primary/40 bg-accent-blue-soft/60 px-2 py-0.5 font-mono text-xs tracking-wide text-primary">
      {children}
    </span>
  );
}

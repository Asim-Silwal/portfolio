import { Link } from "@tanstack/react-router";
import { Reveal } from "../Reveal";

export function NextProject({
  name,
  summary,
}: {
  name: string;
  summary: string;
}) {
  return (
    <Reveal className="container-editorial py-20">
      <div className="rounded-3xl border border-border bg-card p-8 md:p-14">
        <p className="label-meta">Next project</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
          {name}
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          {summary}
        </p>
        <Link
          to="/work"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          Back to all work <span aria-hidden>→</span>
        </Link>
      </div>
    </Reveal>
  );
}

import { Link } from "@tanstack/react-router";
import { ImagePlaceholder } from "../ImagePlaceholder";
import { Reveal } from "../Reveal";

export function CaseStudyHero({
  project,
  title,
  subtitle,
  meta,
  heroLabel,
  heroSrc,
}: {
  project: string;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  heroLabel: string;
  heroSrc?: string;
}) {
  return (
    <header className="container-editorial pt-16 pb-10 md:pt-24">
      <Reveal>
        <Link
          to="/work"
          className="label-meta inline-flex items-center gap-2 transition-colors hover:text-primary"
        >
          <span aria-hidden>←</span> Work
        </Link>
      </Reveal>

      <Reveal delay={60} className="mt-8 max-w-4xl">
        <p className="label-meta text-primary">{project}</p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-semibold sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      </Reveal>

      <Reveal delay={120} className="mt-12">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-y border-border py-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="label-meta">{m.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-foreground">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={160} className="mt-12">
        <ImagePlaceholder
          src={heroSrc}
          alt={heroLabel}
          label={heroLabel}
          ratio="16 / 9"
          className="rounded-3xl"
        />
      </Reveal>
    </header>
  );
}

import { Reveal } from "../Reveal";

const interests = ["Travel", "Guitar", "Hiking"];

export function InterestsSection() {
  return (
    <section className="container-editorial py-10">
      <Reveal className="flex flex-col gap-4 border-t border-border pt-10 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="font-display text-2xl">Outside the screen</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {interests.map((i) => (
            <li key={i} className="flex items-center gap-2">
              <span aria-hidden className="size-1 rounded-full bg-primary/60" />
              {i}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

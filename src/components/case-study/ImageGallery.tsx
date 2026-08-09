import { ImagePlaceholder } from "../ImagePlaceholder";
import { Reveal } from "../Reveal";

export function ImageGallery({
  items,
  columns = 3,
  ratio = "9 / 16",
}: {
  items: string[];
  columns?: 2 | 3 | 4;
  ratio?: string;
}) {
  const cols =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 4
        ? "grid-cols-2 md:grid-cols-4"
        : "grid-cols-2 md:grid-cols-3";
  return (
    <div className={`grid gap-5 ${cols}`}>
      {items.map((label, i) => (
        <Reveal key={label} delay={i * 50}>
          <figure className="space-y-3">
            <ImagePlaceholder label={label} ratio={ratio} />
            <figcaption className="label-meta">{label}</figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

export function FullBleedImage({
  label,
  ratio = "16 / 9",
}: {
  label: string;
  ratio?: string;
}) {
  return (
    <Reveal>
      <ImagePlaceholder label={label} ratio={ratio} className="rounded-3xl" />
    </Reveal>
  );
}

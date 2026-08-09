import { ImagePlaceholder } from "../ImagePlaceholder";
import { Reveal } from "../Reveal";

const swatches = [
  { name: "Ink", value: "oklch(0.21 0.014 265)" },
  { name: "Paper", value: "oklch(0.988 0.004 95)" },
  { name: "Accent", value: "oklch(0.55 0.216 262)" },
  { name: "Accent soft", value: "oklch(0.94 0.035 258)" },
  { name: "[ADD JYOO COLOR]", value: "oklch(0.93 0.01 90)" },
  { name: "[ADD JYOO COLOR]", value: "oklch(0.9 0.008 90)" },
];

export function DesignSystemShowcase() {
  return (
    <div className="grid gap-6 md:grid-cols-12">
      <Reveal className="md:col-span-5">
        <div className="h-full rounded-2xl border border-border bg-card p-6">
          <p className="label-meta">Color tokens</p>
          <ul className="mt-5 grid grid-cols-3 gap-4">
            {swatches.map((s, i) => (
              <li key={`${s.name}-${i}`}>
                <span
                  aria-hidden
                  className="block aspect-square rounded-xl border border-border"
                  style={{ background: s.value }}
                />
                <span className="mt-2 block text-[11px] leading-snug text-muted-foreground">
                  {s.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={80} className="md:col-span-7">
        <div className="h-full rounded-2xl border border-border bg-card p-6">
          <p className="label-meta">Type scale</p>
          <div className="mt-5 space-y-3">
            <p className="text-4xl font-semibold tracking-tight">
              Display / 40
            </p>
            <p className="text-2xl font-semibold tracking-tight">
              Heading / 24
            </p>
            <p className="text-base">Body / 16 — speaking-first lesson copy</p>
            <p className="label-meta">Label / 11 — metadata</p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={120} className="md:col-span-12">
        <ImagePlaceholder
          label="JYOO DESIGN SYSTEM"
          ratio="16 / 9"
          className="rounded-3xl"
        />
      </Reveal>
    </div>
  );
}

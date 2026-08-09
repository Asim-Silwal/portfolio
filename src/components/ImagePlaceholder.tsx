import { cn } from "@/lib/utils";

export function ImagePlaceholder({
  label,
  ratio = "16 / 10",
  className,
  imageClassName,
  note,
  src,
  alt,
}: {
  label: string;
  ratio?: string | undefined;
  className?: string | undefined;
  imageClassName?: string | undefined;
  note?: string | undefined;
  src?: string | undefined;
  alt?: string | undefined;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder for ${label}`}
      style={{ aspectRatio: ratio }}
      className={cn(
        "relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-border bg-warm",
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt ?? label}
          className={cn(
            "absolute inset-0 h-full w-full",
            imageClassName ?? "object-cover",
          )}
        />
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <span className="label-meta relative z-10 text-center">{label}</span>
          {note ? (
            <span className="relative z-10 max-w-[28ch] text-center text-xs text-muted-foreground">
              {note}
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}

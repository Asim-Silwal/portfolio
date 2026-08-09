import { Link } from "@tanstack/react-router";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  {
    href: "https://drive.google.com/file/d/16Da-CZSOLEIyf7-_9FKsTpBBvuUX4K9u/view?usp=sharing",
    label: "Resume",
    external: true,
  },
  { href: "/#contact", label: "Contact" },
] as const;

export function AvailabilityBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground ${className}`}
    >
      <span aria-hidden className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
      </span>
      Open to remote opportunities
    </span>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="container-editorial flex h-16 items-center justify-between gap-6"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight"
        >
          <span aria-hidden className="size-2 rounded-full bg-primary" />
          Asim Silwal
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.external ? "_blank" : undefined}
                  rel={l.external ? "noreferrer noopener" : undefined}
                  className="rounded-full px-3 py-2 text-sm transition-colors hover:text-primary text-muted-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <AvailabilityBadge className="ml-2 hidden lg:inline-flex" />
        </div>
      </nav>
    </header>
  );
}

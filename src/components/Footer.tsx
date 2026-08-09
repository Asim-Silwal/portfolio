import { Link } from "@tanstack/react-router";

export const LINKEDIN_URL = "https://www.linkedin.com/in/asimsilwal";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border bg-surface/90">
      <div className="container-editorial py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_minmax(280px,1fr)] lg:items-end">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
              Ready to build something meaningful?
            </p>
            <div className="max-w-2xl space-y-4">
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Product design that feels thoughtful, human, and polished.
              </p>
              <p className="text-sm leading-7 text-muted-foreground">
                I design usable products with clear journeys, strong visual
                systems, and a sense of craft. Let’s make your next digital
                experience feel simple and delightful.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3"
            >
              <a
                href="/#work"
                className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition hover:border-primary hover:text-primary"
              >
                Work
              </a>
              <a
                href="/#about"
                className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition hover:border-primary hover:text-primary"
              >
                About
              </a>
              <a
                href="https://drive.google.com/file/d/16Da-CZSOLEIyf7-_9FKsTpBBvuUX4K9u/view?usp=sharing"
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition hover:border-primary hover:text-primary"
              >
                Resume
              </a>
              <a
                href="/#contact"
                className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition hover:border-primary hover:text-primary"
              >
                Contact
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition hover:border-primary hover:text-primary"
              >
                LinkedIn
              </a>
            </nav>
            <a
              href="#contact"
              className="inline-flex max-w-max items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90"
            >
              Say hello
            </a>
          </div>
        </div>
      </div>
      <div className="container-editorial border-t border-border/70 py-6 text-sm text-muted-foreground flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
        <p>© {new Date().getFullYear()} — Asim Silwal</p>
        <p className="text-muted-foreground">
          Designed and built with intention.
        </p>
      </div>
    </footer>
  );
}

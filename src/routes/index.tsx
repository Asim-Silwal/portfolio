import { createFileRoute } from "@tanstack/react-router";
import { ButtonLink, ButtonAnchor } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { AvailabilityBadge } from "@/components/Navbar";
import { LINKEDIN_URL } from "@/components/Footer";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { projects } from "@/data/projects";

const profileImage = "/images/profile.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Asim Silwal — Product Designer & UI Engineer" },
      {
        name: "description",
        content:
          "I design digital experiences that feel simple, useful and unmistakably human. Product design, design systems and UI engineering.",
      },
      {
        property: "og:title",
        content: "Asim Silwal — Product Designer & UI Engineer",
      },
      {
        property: "og:description",
        content:
          "Clean interfaces, thoughtful interactions and systems that ship.",
      },
    ],
  }),
  component: Index,
});

const principles = [
  {
    n: "01",
    title: "Understand",
    body: "Start with the problem, context and people.",
  },
  {
    n: "02",
    title: "Simplify",
    body: "Turn complex requirements into clear experiences.",
  },
  {
    n: "03",
    title: "Systemize",
    body: "Build reusable visual and interaction patterns.",
  },
  {
    n: "04",
    title: "Refine",
    body: "Polish the details that make an interface feel finished.",
  },
];

const pipeline = [
  "Idea",
  "Wireframe",
  "System",
  "High-fidelity UI",
  "Prototype",
  "Production",
];

function Index() {
  const featuredProject = projects[0]!;

  return (
    <>
      {/* HERO */}
      <section className="container-editorial pt-6 pb-20 md:pt-10 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_minmax(320px,0.8fr)] lg:items-center">
          <Reveal className="max-w-2xl">
            <p className="label-meta text-primary">
              Product Designer &amp; UI Engineer
            </p>
            <h1 className="mt-6 text-[3.2rem] leading-[1.02] font-display font-semibold sm:text-[4.4rem] md:text-[5rem]">
              I design polished digital products that feel easy to use.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I build interfaces, systems and interactions that feel polished,
              purposeful, and easy to use.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink to="/work">View my work</ButtonLink>
              <ButtonLink to="/about" variant="secondary">
                About me
              </ButtonLink>
            </div>
            <div className="mt-10 hidden lg:block">
              <AvailabilityBadge />
            </div>
          </Reveal>

          <Reveal delay={120} className="self-stretch">
            <ImagePlaceholder
              src={profileImage}
              alt="Portrait of Asim Silwal"
              label="Portrait"
              ratio="4 / 5"
              className="h-full rounded-[2rem] border border-border"
            />
          </Reveal>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section
        id="work"
        className="container-editorial border-t border-border py-20 md:py-28"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <SectionHeading
            eyebrow=""
            title="Case study"
            description="A focused story of one product experience I designed from concept to high-fidelity UI."
            className="max-w-3xl"
          />
          <div className="shrink-0 pt-2 md:pt-0">
            <ButtonLink to="/work" variant="secondary">
              View all case studies
            </ButtonLink>
          </div>
        </div>
        <div className="mt-16 md:mt-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="order-2 lg:order-1">
              <div className="rounded-[2rem] border border-border bg-card p-10 shadow-sm">
                <span className="label-meta text-primary uppercase tracking-[0.3em]">
                  Product design
                </span>
                <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                  JYOO
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Speaking-first heritage language learning experience focused
                  initially on Newari.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Mobile App
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Design System
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Interaction Design
                  </span>
                </div>
                <div className="mt-8">
                  <ButtonLink to="/work/jyoo" variant="primary">
                    Read case study
                  </ButtonLink>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <ImagePlaceholder
                src="/images/Jyoo-cover-image.png"
                alt="JYOO hero image"
                label="JYOO hero image"
                ratio="16 / 9"
                className="rounded-[2rem] border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN APPROACH */}
      <section className="container-editorial border-t border-border py-20 md:py-28">
        <SectionHeading
          eyebrow="Approach"
          title="Designing with intention."
          description="I like to understand the problem first, simplify the experience, then build a visual system that makes the product feel coherent."
        />
        <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal
              key={p.n}
              delay={i * 70}
              as="li"
              className="border-t border-border pt-5"
            >
              <p className="label-meta text-primary">{p.n}</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="container-editorial border-t border-border py-20 md:py-28"
      >
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="label-meta">About</p>
            <h2 className="mt-5 text-3xl leading-[1.08] font-semibold sm:text-4xl md:text-5xl">
              A little about me.
            </h2>
            <div className="mt-8 max-w-xl space-y-5 leading-relaxed text-muted-foreground md:text-lg">
              <p>
                I'm a Product Designer &amp; UI Engineer who enjoys turning
                ideas into clear, thoughtful digital experiences.
              </p>
              <p>
                My work sits between UX, visual design and implementation. I
                care about structure, typography, interaction and the small
                details that make products feel intuitive.
              </p>
              <p>
                I'm particularly drawn to clean interfaces, subtle branding and
                design systems that make products easier to build and easier to
                use.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100} className="md:col-span-3 md:col-start-10">
            <ImagePlaceholder
              src={profileImage}
              alt="Portrait of Asim Silwal"
              label="PORTRAIT"
              ratio="4 / 5"
              className="rounded-2xl"
            />
          </Reveal>
        </div>
      </section>

      <div className="border-t border-border">
        <SkillsSection />
      </div>

      {/* CTA */}
      <section id="contact" className="container-editorial pt-16 md:pt-24">
        <Reveal className="rounded-3xl border border-border bg-card p-8 md:p-16">
          <AvailabilityBadge />
          <h2 className="mt-6 max-w-2xl text-3xl leading-[1.06] font-semibold sm:text-4xl md:text-5xl">
            Let's build something thoughtful.
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground md:text-lg">
            I'm open to full-time and part-time remote opportunities, freelance
            projects and interesting collaborations.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonAnchor
              variant="primary"
              href="mailto:silwalasim70@gmail.com"
            >
              Get in touch
            </ButtonAnchor>
            <ButtonAnchor
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </ButtonAnchor>
          </div>
        </Reveal>
      </section>
    </>
  );
}

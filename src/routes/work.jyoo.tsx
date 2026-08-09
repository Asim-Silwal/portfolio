import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import {
  CaseStudySection,
  Placeholder,
} from "@/components/case-study/CaseStudySection";
import {
  ImageGallery,
  FullBleedImage,
} from "@/components/case-study/ImageGallery";
import { ProcessStep } from "@/components/case-study/ProcessStep";
import { DesignSystemShowcase } from "@/components/case-study/DesignSystemShowcase";
import { NextProject } from "@/components/case-study/NextProject";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/work/jyoo")({
  head: () => ({
    meta: [
      { title: "JYOO — Heritage language learning case study | Asim Silwal" },
      {
        name: "description",
        content:
          "JYOO is a speaking-first heritage language learning experience focused initially on Newari. A product design case study by Asim Silwal.",
      },
      {
        property: "og:title",
        content: "JYOO — Heritage language learning case study",
      },
      {
        property: "og:description",
        content:
          "Speaking-first heritage language learning for Nepali families abroad — design system, UI and prototype.",
      },
    ],
  }),
  component: JyooCaseStudy,
});

const process = [
  "Problem",
  "Research / Surveys",
  "Miro synthesis",
  "Vision board",
  "Trend board",
  "Mood board",
  "Story & character",
  "Visual identity",
  "Typography & color",
  "Information architecture",
  "Wireframes",
  "UI design",
  "Design system",
  "Interaction states",
  "Prototype",
];

const screens = [
  "JYOO ONBOARDING SCREENS",
  "JYOO HOME",
  "JYOO SELECT CHAPTER",
  "JYOO LISTENING QUIZ",
  "JYOO BASIC WORD LESSON",
  "JYOO STREAK COUNTER",
  "JYOO ABOUT LANGUAGE",
  "JYOO ACHIEVEMENT",
  "JYOO PROFILE",
  "JYOO SETTINGS",
];

function JyooCaseStudy() {
  return (
    <article>
      <CaseStudyHero
        project="Case study — 2025"
        title="JYOO — a speaking-first way to keep a heritage language alive."
        subtitle="A mobile learning experience focused initially on Newari, designed for Nepali families living abroad who want their children to stay connected to their cultural and native languages."
        heroLabel="JYOO HERO IMAGE"
        heroSrc="/images/Jyoo-cover-image.png"
        meta={[
          { label: "Role", value: "Product Designer" },
          {
            label: "Focus",
            value:
              "Visual/UI, UX, Design System, Prototyping, Interaction, Typography",
          },
          { label: "Platform", value: "Mobile app" },
        ]}
      />
      <CaseStudySection
        index="01"
        title="Project overview"
        intro={
          <>
            <p>
              JYOO is a speaking-first heritage language learning experience
              focused initially on Newari. Nepal has many local and regional
              languages including Newari, Maithili, Tamang, Rai and others.
            </p>
            <p>
              The product is intended particularly for Nepali families living
              abroad, such as in the UK and USA, who want their children to
              maintain a connection with their cultural and native languages. It
              can eventually expand to additional languages.
            </p>
          </>
        }
      />

      <CaseStudySection
        index="02"
        title="The problem"
        intro={
          <>
            <p className="font-display text-2xl leading-snug text-foreground italic md:text-3xl">
              “How can a modern digital learning experience help younger
              generations living outside Nepal learn and maintain a connection
              with their native and cultural languages?”
            </p>
            <p>
              Heritage languages are usually spoken before they are read.
              Existing tools optimise for widely-taught world languages and
              text-based drills, which leaves smaller languages — and the
              speaking practice they depend on — underserved.
            </p>
          </>
        }
      />

      <section className="container-editorial py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 items-start">
          <div className="md:col-span-5">
            <p className="label-meta">05 — JYOO story</p>
            <h2 className="mt-4 text-2xl leading-tight font-semibold sm:text-3xl md:text-4xl">
              A cat from the bahals of Patan.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                Born under the shadow of a bronze bell in a hidden bahal of
                Patan, Jyoo isn't just an average street cat—he is a Haku Myau
                with a mission.
              </p>
              <p>
                For centuries, his ancestors were the silent guardians of the
                Kathmandu Valley, eavesdropping on the ancient stories, songs,
                and secrets whispered in Newari.
              </p>
              <p>
                Noticing the courtyards grew quieter as the years passed, Jyoo
                decided to leap from the temple rafters and into the digital
                world. Now, he's a mischievous, wide-eyed mentor on a quest to
                bring those voices back to life.
              </p>
            </div>
          </div>
          <div className="md:col-span-7 flex items-start justify-end">
            <div className="w-full max-w-[28rem]">
              <ImagePlaceholder
                src="/images/haku.png"
                alt="Jyoo character"
                label="JYOO CHARACTER"
                ratio="3 / 4"
                className="rounded-3xl max-h-[28rem] border-0 bg-transparent"
                imageClassName="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <CaseStudySection
        index="06"
        label="Personality & voice"
        title="Mischievous, wise, and always on your side."
        intro={
          <>
            <p>
              Jyoo's voice is that of a mischievous yet wise neighborhood
              friend, the one who knows all the best shortcuts through the
              bahals of Patan.
            </p>
            <p>
              Jyoo speaks with high energy and infectious curiosity, using
              simple, punchy sentences that turn every lesson into a game.
            </p>
            <p>
              Whether the user gets an answer right or misses a streak, Jyoo's
              responses are always emotionally resonant; he is your biggest
              cheerleader when you succeed and a slightly dramatic, “tearing-up”
              companion when you need that extra nudge to keep going.
            </p>
          </>
        }
      >
        <ImagePlaceholder
          src="/images/expression.png"
          alt="Jyoo expression"
          label="JYOO EXPRESSION"
          ratio="4 / 3"
          className="rounded-3xl max-h-[32rem]"
          imageClassName="object-contain"
        />
      </CaseStudySection>

      <CaseStudySection
        index="07"
        title="User flow"
        intro={
          <p>
            Core flow: Onboarding → Choose Language → Select Chapter → Lesson →
            Listening Quiz → Streak → Achievement
          </p>
        }
      >
        <ImagePlaceholder
          src="/images/Flow.png"
          alt="Jyoo user flow"
          label="JYOO USER FLOW"
          ratio="16 / 9"
          className="rounded-3xl"
          imageClassName="object-contain"
        />
      </CaseStudySection>

      <CaseStudySection
        index="08"
        title="Wireframes"
        intro={
          <p>
            Low-fidelity frames were used to test hierarchy, lesson pacing and
            how much a single screen should ask of a young learner.
          </p>
        }
      >
        <div className="grid gap-5 grid-cols-1 md:grid-cols-3 items-start justify-items-center">
          {[
            {
              src: "/images/Onboarding.png",
              alt: "Jyoo onboarding wireframe",
              label: "Onboarding",
            },
            {
              src: "/images/Home.png",
              alt: "Jyoo home screen wireframe",
              label: "Home",
            },
            {
              src: "/images/Lesson.png",
              alt: "Jyoo lesson wireframe",
              label: "Lesson",
            },
          ].map((image) => (
            <figure key={image.label} className="w-full max-w-[18rem]">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full rounded-3xl border border-border object-contain"
              />
            </figure>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection
        index="12"
        title="Typography & Colors"
        intro={
          <p>
            Type had to hold both Devanagari and Latin comfortably, at sizes a
            child can read while speaking along. <br></br>The palette balances
            warmth, energy, and calm—yellow adds playfulness, navy provides
            structure, soft blue creates a gentle learning environment, and
            off-white keeps the UI clean.
          </p>
        }
      >
        <div className="grid gap-5 md:grid-cols-2">
          <ImagePlaceholder
            src="/images/typography.png"
            alt="Jyoo typography"
            label="Typography"
            ratio="4 / 3"
            className="rounded-3xl"
            imageClassName="object-contain"
          />
          <ImagePlaceholder
            src="/images/color.png"
            alt="Jyoo colors"
            label="Colors"
            ratio="4 / 3"
            className="rounded-3xl"
            imageClassName="object-contain"
          />
        </div>
      </CaseStudySection>

      <CaseStudySection
        index="15"
        title="Final UI"
        intro={
          <p>
            High-fidelity screens across onboarding, learning, progress and
            profile.
          </p>
        }
      >
        <div className="mt-10 grid gap-6 grid-cols-2 md:grid-cols-4">
          {[
            { src: "/images/f_onboarding.png" },
            { src: "/images/f_home.png" },
            { src: "/images/f_chapter.png" },
            { src: "/images/f_basic.png" },
            { src: "/images/f_listening.png" },
            { src: "/images/f_streak.png" },
            { src: "/images/f_language.png" },
            { src: "/images/f_achievement.png" },
            { src: "/images/f_profile.png" },
            { src: "/images/f_setting.png" },
          ].map((image) => (
            <figure
              key={image.src}
              className="mx-auto w-full max-w-[24rem] overflow-hidden rounded-[2rem] border border-border bg-card p-3 shadow-sm"
            >
              <img
                src={image.src}
                alt=""
                className="w-full rounded-[1.75rem] object-contain"
              />
            </figure>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection
        index="16"
        title="Key product experiences"
        intro={
          <p>
            The moments that carry the product: hearing a word, saying it back,
            and being noticed for showing up again tomorrow.
          </p>
        }
      >
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Listening quiz", "Hear the word, choose what you heard."],
            [
              "Basic word lesson",
              "Short, speakable units instead of long drills.",
            ],
            ["Streak counter", "Gentle continuity, not pressure."],
            ["About language", "Cultural context alongside vocabulary."],
            ["Achievement", "Jyoo celebrates the small wins."],
            ["Profile", "Progress that a parent can also read."],
          ].map(([title, body], i) => (
            <Reveal
              key={title}
              delay={i * 60}
              className="border-t border-border pt-5"
            >
              <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </Reveal>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection
        index="18"
        title="Prototype"
        intro={
          <p>
            An interactive prototype connects onboarding through to a completed
            lesson. Click below to open the live Figma prototype.
          </p>
        }
      >
        <div className="flex flex-col gap-6">
          <a
            href="https://www.figma.com/proto/FBZQ6MqoVl1Q1umjVZcaJQ/Jyoo---Language-Learning-App?node-id=745-4350&viewport=-1481%2C-53%2C0.57&t=TPIryrXIoVCLBUx5-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=427%3A3487&show-proto-sidebar=1&page-id=427%3A3486"
            target="_blank"
            rel="noreferrer"
            className="inline-flex max-w-max items-center justify-center rounded-full border border-border bg-muted px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-accent/90"
          >
            Click here for prototype
          </a>
          <div className="overflow-hidden rounded-3xl border border-border">
            <iframe
              style={{ border: "1px solid rgba(0, 0, 0, 0.1)" }}
              width="100%"
              height="450"
              src="https://embed.figma.com/proto/FBZQ6MqoVl1Q1umjVZcaJQ/Jyoo---Language-Learning-App?node-id=745-4350&viewport=-1481%2C-53%2C0.57&scaling=scale-down&content-scaling=fixed&starting-point-node-id=427%3A3487&show-proto-sidebar=1&page-id=427%3A3486&embed-host=share"
              allowFullScreen
              title="Jyoo Figma Prototype"
            />
          </div>
        </div>
      </CaseStudySection>

      <NextProject
        name="BYJU'S"
        summary="A mobile learning experience redesigned around parent visibility, learning progress and subscription transparency."
      />
    </article>
  );
}

import { Reveal } from "../Reveal";

const skills = [
  "Visual/UI Design",
  "UX Design",
  "Design Systems",
  "Prototyping",
  "Interaction Design",
  "Mobile App Design",
  "Typography",
  "Information Architecture",
  "User Flows",
];

const tools = [
  "Figma",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe InDesign",
  "Canva",
  "HTML",
  "CSS",
  "Git",
  "GitHub",
  "WordPress",
  "AWS",
  "Vercel",
];

function List({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="label-meta">{label}</p>
      <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section className="container-editorial py-16 md:py-20">
      <Reveal className="grid gap-12 border-t border-border pt-12 md:grid-cols-2 md:gap-16">
        <List label="Skills" items={skills} />
        <List label="Tools" items={tools} />
      </Reveal>
    </section>
  );
}

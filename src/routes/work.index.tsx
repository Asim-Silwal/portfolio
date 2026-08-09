import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Asim Silwal" },
      {
        name: "description",
        content:
          "Selected product design work by Asim Silwal: JYOO, BYJU'S and Baba Adventure — from idea to high-fidelity prototype.",
      },
      { property: "og:title", content: "Work — Asim Silwal" },
      {
        property: "og:description",
        content:
          "Products, interfaces and systems designed from idea to high-fidelity prototype.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <div className="container-editorial py-20 md:py-28">
      <SectionHeading
        eyebrow="Selected work"
        title="Products, interfaces and systems."
        description="A few products, interfaces and systems I've designed from idea to high-fidelity prototype."
      />
      <div className="mt-16 md:mt-24">
        <ProjectGrid items={projects} />
      </div>
    </div>
  );
}

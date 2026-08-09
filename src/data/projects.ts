export type Project = {
  slug: string;
  name: string;
  year: string;
  summary: string;
  tags: string[];
  placeholder: string;
  imageSrc?: string;
  href?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    slug: "jyoo",
    name: "JYOO",
    year: "2025",
    summary:
      "Speaking-first heritage language learning experience focused initially on Newari.",
    tags: [
      "Product Design",
      "Mobile App",
      "Design System",
      "Interaction Design",
    ],
    placeholder: "JYOO HERO IMAGE",
    imageSrc: "/images/Jyoo-cover-image.png",
    href: "/work/jyoo",
  },
  {
    slug: "byjus",
    name: "BYJU'S",
    year: "2024",
    summary:
      "A mobile learning experience redesigned around parent visibility, learning progress and subscription transparency.",
    tags: ["UX Design", "Mobile App", "Product Design"],
    placeholder: "BYJU'S COVER IMAGE",
    imageSrc: "/images/byjus-cover.png",
    status: "Case study coming soon",
  },
  {
    slug: "baba-adventure",
    name: "Baba Adventure",
    year: "2024",
    summary:
      "A travel experience redesigned around clearer navigation, bus booking, hotel booking, flight booking and trip planning.",
    tags: ["UX/UI", "Web Design", "Interaction Design"],
    placeholder: "BABA ADVENTURE COVER IMAGE",
    imageSrc: "/images/baba-cover.png",
    status: "Case study coming soon",
  },
];

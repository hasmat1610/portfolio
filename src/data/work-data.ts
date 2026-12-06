export interface Technology {
  label: string;
  color: string;
}

export interface WorkItem {
  image: string;
  title: string;
  description: string;
  website: string;
  technologies: Technology[];
  category: "react" | "wordpress";
  slug: string;
}

export const TECHNOLOGIES = {
  react: { label: "React", color: "cgblue" },
  node: { label: "Node.js", color: "green" },
  wordpress: { label: "WordPress", color: "purple" },
  lottie: { label: "Lottie", color: "lottie" },
  gsap: { label: "GSAP", color: "gsap" },
  bootstrap: { label: "Bootstrap", color: "blue" },
  tailwind: { label: "Tailwind CSS", color: "azuredream" },
  sass: { label: "Sass", color: "pink" },
  jquery: { label: "jQuery", color: "yellow" },
  nextjs: { label: "Next.js", color: "black" },
  aos: { label: "AOS", color: "orange" },
} as const;

export const workData: WorkItem[] = [
  {
    image: "/images/work/showcase/collegeease.webp",
    title: "CollegeEase",
    description:
      "College admissions counseling platform where I built responsive dashboard screens, reusable UI components, and Lottie state animations using React, Bootstrap, and Sass.",
    website: "https://app.collegeease.com/auth/signup",
    technologies: [
      TECHNOLOGIES.react,
      TECHNOLOGIES.node,
      TECHNOLOGIES.bootstrap,
      TECHNOLOGIES.sass,
      TECHNOLOGIES.lottie,
    ],
    category: "react",
    slug: "collegeease",
  },
  {
    image: "/images/work/showcase/divorcex.webp",
    title: "DivorceX",
    description:
      "Co-parenting web platform where I built responsive dashboard screens and a shared UI component library in React and Tailwind CSS.",
    website: "https://app.divorcex.ai/auth/signup",
    technologies: [TECHNOLOGIES.react, TECHNOLOGIES.node, TECHNOLOGIES.tailwind],
    category: "react",
    slug: "divorcex",
  },
  {
    image: "/images/work/showcase/insyd.webp",
    title: "Insyd",
    description:
      "Mental health community platform where I built responsive frontend pages, accessible layouts, and AOS scroll transitions using Next.js.",
    website: "https://insyd.app/",
    technologies: [TECHNOLOGIES.nextjs, TECHNOLOGIES.node, TECHNOLOGIES.aos],
    category: "react",
    slug: "insyd",
  },
  {
    image: "/images/work/showcase/mukandsumi.webp",
    title: "MukandSumi",
    description:
      "Corporate website for an industrial steel manufacturer where I built responsive WordPress templates, jQuery interactions, and AOS scroll animations.",
    website: "https://www.mukandsumi.com/",
    technologies: [TECHNOLOGIES.wordpress, TECHNOLOGIES.jquery, TECHNOLOGIES.aos],
    category: "wordpress",
    slug: "mukandsumi",
  },
  {
    image: "/images/work/showcase/modenx.webp",
    title: "ModenX",
    description:
      "Retail technology website where I developed responsive WordPress layouts, interactive UI sections, and Lottie animations with jQuery.",
    website: "https://modenx.marchingants.org/",
    technologies: [
      TECHNOLOGIES.wordpress,
      TECHNOLOGIES.jquery,
      TECHNOLOGIES.lottie,
    ],
    category: "wordpress",
    slug: "modenx",
  },
  {
    image: "/images/work/showcase/theomkargroup.webp",
    title: "The Omkar Group",
    description:
      "Real estate and construction website where I built responsive WordPress pages with Bootstrap grids, jQuery, GSAP, and AOS animations.",
    website: "https://theomkargroup.com/",
    technologies: [
      TECHNOLOGIES.wordpress,
      TECHNOLOGIES.jquery,
      TECHNOLOGIES.bootstrap,
      TECHNOLOGIES.gsap,
      TECHNOLOGIES.aos,
    ],
    category: "wordpress",
    slug: "theomkargroup",
  },
];

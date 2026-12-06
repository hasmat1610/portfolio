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
    image: "/images/work/showcase/collegeease.jpg",
    title: "CollegeEase",
    description:
      "College admissions web app built in React and Sass with counselor workflows and student progress tracking.",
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
    image: "/images/work/showcase/divorcex.jpg",
    title: "DivorceX",
    description:
      "Co-parenting React and Tailwind app with shared calendar scheduling, expense tracking, and parent messaging tools.",
    website: "https://app.divorcex.ai/auth/signup",
    technologies: [TECHNOLOGIES.react, TECHNOLOGIES.node, TECHNOLOGIES.tailwind],
    category: "react",
    slug: "divorcex",
  },
  {
    image: "/images/work/showcase/insyd.jpg",
    title: "Insyd",
    description:
      "Anonymous mental health community built with Next.js, giving members a private space to share and connect.",
    website: "https://insyd.app/",
    technologies: [TECHNOLOGIES.nextjs, TECHNOLOGIES.node, TECHNOLOGIES.aos],
    category: "react",
    slug: "insyd",
  },
  {
    image: "/images/work/showcase/mukandsumi.jpg",
    title: "MukandSumi",
    description:
      "Corporate WordPress site for a 50-year steel manufacturer, rebuilt with responsive layouts and fast page loads.",
    website: "https://www.mukandsumi.com/",
    technologies: [TECHNOLOGIES.wordpress, TECHNOLOGIES.jquery, TECHNOLOGIES.aos],
    category: "wordpress",
    slug: "mukandsumi",
  },
  {
    image: "/images/work/showcase/modenx.jpg",
    title: "ModenX",
    description:
      "WordPress marketing site for a retail analytics platform featuring Lottie motion and interactive sections.",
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
    image: "/images/work/showcase/theomkargroup.jpg",
    title: "The Omkar Group",
    description:
      "Real estate and construction WordPress site built with Bootstrap grids and custom GSAP scroll animations.",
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

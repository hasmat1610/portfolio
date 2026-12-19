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
  gutenberg: { label: "Gutenberg", color: "purple" },
  elementor: { label: "Elementor", color: "pink" },
  gravityforms: { label: "Gravity Forms", color: "orange" },
  swiper: { label: "Swiper.js", color: "blue" },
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
    image: "/images/work/showcase/sm92.webp",
    title: "SM92",
    description:
      "Independent Manchester digital marketing agency built at ManekTech with a custom WordPress theme, Gutenberg blocks, Bootstrap grids, Swiper sliders, and AOS motion.",
    website: "https://sm92.com/",
    technologies: [
      TECHNOLOGIES.wordpress,
      TECHNOLOGIES.gutenberg,
      TECHNOLOGIES.bootstrap,
      TECHNOLOGIES.swiper,
      TECHNOLOGIES.aos,
    ],
    category: "wordpress",
    slug: "sm92",
  },
  {
    image: "/images/work/showcase/dustwun.webp",
    title: "Dustwun",
    description:
      "Bespoke private security and risk-management website in Los Angeles developed at ManekTech with a custom WordPress theme, Gutenberg blocks, Gravity Forms, Swiper, and AOS.",
    website: "https://welcome.dustwun.co/",
    technologies: [
      TECHNOLOGIES.wordpress,
      TECHNOLOGIES.gutenberg,
      TECHNOLOGIES.gravityforms,
      TECHNOLOGIES.swiper,
      TECHNOLOGIES.aos,
    ],
    category: "wordpress",
    slug: "dustwun",
  },
  {
    image: "/images/work/showcase/aciesinternational.webp",
    title: "Acies International",
    description:
      "Netherlands-based global executive protection and strategic intelligence site built at ManekTech with a custom WordPress theme, Gutenberg, Bootstrap, Swiper, and AOS.",
    website: "https://aciesinternational.com/",
    technologies: [
      TECHNOLOGIES.wordpress,
      TECHNOLOGIES.gutenberg,
      TECHNOLOGIES.bootstrap,
      TECHNOLOGIES.swiper,
      TECHNOLOGIES.aos,
    ],
    category: "wordpress",
    slug: "aciesinternational",
  },
  {
    image: "/images/work/showcase/goodfellowfarms.webp",
    title: "Goodfellow Farms",
    description:
      "Farm-to-table restaurant, food store, and yacht provisioning website in Nassau built at ManekTech with a custom WordPress theme, Gutenberg blocks, Bootstrap, Swiper, and AOS.",
    website: "https://www.goodfellowfarms.com/",
    technologies: [
      TECHNOLOGIES.wordpress,
      TECHNOLOGIES.gutenberg,
      TECHNOLOGIES.bootstrap,
      TECHNOLOGIES.swiper,
      TECHNOLOGIES.aos,
    ],
    category: "wordpress",
    slug: "goodfellowfarms",
  },
  {
    image: "/images/work/showcase/spindelsanera.webp",
    title: "Spindelsanera",
    description:
      "Swedish exterior pest-control service site built at ManekTech featuring fixed-price villa packages, responsive Bootstrap grids, Swiper carousels, and AOS scroll reveals.",
    website: "https://spindelsanera.com/",
    technologies: [
      TECHNOLOGIES.wordpress,
      TECHNOLOGIES.bootstrap,
      TECHNOLOGIES.swiper,
      TECHNOLOGIES.aos,
    ],
    category: "wordpress",
    slug: "spindelsanera",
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
];

import { workData, type WorkItem } from "./work-data";

export interface CaseStudyVisual {
  id: string;
  label: string;
  aspect: "16/9" | "4/3" | "16/10";
  prompt: string;
  image?: string;
}

export interface CaseStudyData {
  slug: string;
  subtitle: string;
  scope: string;
  role: string;
  client: string;
  year: string;
  overview: string[];
  challenge: string[];
  approach: string[];
  outcome: string[];
  outcomes: { metric: string; label: string }[];
  visuals: {
    hero: CaseStudyVisual;
    gallery: [CaseStudyVisual, CaseStudyVisual];
    showcase: CaseStudyVisual;
  };
}

export const caseStudies: Record<string, CaseStudyData> = {
  collegeease: {
    slug: "collegeease",
    subtitle: "Designing and engineering admissions dashboards for students, parents, and counselors",
    scope: "React Dashboards, UI Kit, Lottie",
    role: "Frontend Developer",
    client: "CollegeEase",
    year: "2024",
    overview: [
      "CollegeEase is a digital college admissions counseling platform used by students, parents, and Independent Educational Consultants (IECs) to organize university lists, essay prompts, and application deadlines in one workspace.",
      "I built the responsive frontend dashboard screens, reusable UI components, and Lottie state animations using React, Bootstrap, and Sass—focusing on turning dense admissions data into a clear step-by-step workflow.",
    ],
    challenge: [
      "Counselors and students track dozens of universities simultaneously across 80+ selection factors, essay prompts, financial aid forms, and shifting deadlines. The UI needed to stay scannable on both desktop and mobile without overwhelming first-time applicants.",
      "Interactive states—such as loading student roadmaps, empty university lists, and milestone completions—also needed clear visual feedback that didn't bloat the frontend bundle.",
    ],
    approach: [
      "I structured a modular React component library backed by custom Sass design tokens and Bootstrap's responsive grid so application roadmaps, school comparison cards, and counselor master views shared consistent spacing and typography.",
      "To make task progress feel responsive, I integrated lightweight vector Lottie animations for state transitions and paired them with clear status badges and deadline indicators.",
    ],
    outcome: [
      "The updated React frontend delivered faster perceived load times across student and counselor dashboards while keeping every core workflow—from school shortlisting to essay tracking—consistent across screen sizes.",
    ],
    outcomes: [
      { metric: "~30%", label: "Faster perceived load" },
      { metric: "20+", label: "Reusable UI components" },
      { metric: "100%", label: "Responsive breakpoints" },
    ],
    visuals: {
      hero: {
        id: "collegeease-hero",
        label: "01 · Hero Dashboard Mockup",
        aspect: "16/9",
        image: "/images/case-studies/collegeease-live-desktop.png",
        prompt:
          "Minimal editorial product photography of a sleek MacBook Pro on a warm travertine stone desk displaying a clean college admissions analytics dashboard UI with crisp white cards, blue and orange accent charts, soft natural window shadows, architectural studio lighting, 8k",
      },
      gallery: [
        {
          id: "collegeease-components",
          label: "02 · Component System & States",
          aspect: "4/3",
          image: "/images/case-studies/collegeease-live-form-detail.png",
          prompt:
            "Clean flat-lay UI design system presentation on warm off-white #faf9f6 background showing modular student application status cards, essay tracker rows, and progress steps with sharp minimalist typography and subtle orange accents, high-resolution UI showcase",
        },
        {
          id: "collegeease-mobile",
          label: "03 · Responsive Mobile Views",
          aspect: "4/3",
          image: "/images/case-studies/collegeease-live-illustration-detail.png",
          prompt:
            "Minimalist studio shot of two matte black smartphones resting on concrete surface showing responsive college counseling mobile dashboard screens, clean deadline calendar and checklist UI, soft directional daylight, editorial tech photography",
        },
      ],
      showcase: {
        id: "collegeease-showcase",
        label: "04 · Full Workflow & Lottie States",
        aspect: "16/10",
        image: "/images/case-studies/collegeease-live-tablet.png",
        prompt:
          "Wide editorial presentation of multiple web application screens floating in clean isometric grid on neutral stone background, showing student onboarding, school shortlisting, and counselor review views, ultra-crisp UI mockup",
      },
    },
  },
  divorcex: {
    slug: "divorcex",
    subtitle: "Building a calm co-parenting workspace and shared UI library in React and Tailwind CSS",
    scope: "React UI, Tailwind Component Library",
    role: "Frontend Developer",
    client: "DivorceX",
    year: "2024",
    overview: [
      "DivorceX is an AI-assisted co-parenting and family-law organization platform built to lower conflict and turn fragmented exchanges into structured, court-ready records.",
      "Working on the React frontend, I built responsive dashboard screens and maintained a shared Tailwind CSS component library covering modules like MessageX, CaseX incident logs, and DocX document views.",
    ],
    challenge: [
      "Users often arrive during high-stress situations, so the interface couldn't feel noisy or intimidating. Dense communication logs, calendar schedules, and legal document summaries needed a calm visual hierarchy and predictable navigation.",
      "Multiple product modules were shipping in parallel, which meant duplicate button, modal, and form styles could easily drift without a single shared component foundation.",
    ],
    approach: [
      "I consolidated core UI primitives—forms, message composers, timeline cards, and status badges—into a shared React + Tailwind CSS component library with accessible contrast and keyboard support.",
      "Each dashboard view was built with clean spacing, clear typography scales, and mobile-first breakpoints so parents can review schedules or log incidents cleanly from any device.",
    ],
    outcome: [
      "The shared component library kept visual consistency across every DivorceX module, reduced UI duplication during feature rollouts, and delivered fast, readable screens for everyday co-parenting workflows.",
    ],
    outcomes: [
      { metric: "1", label: "Shared UI library" },
      { metric: "90+", label: "Lighthouse accessibility" },
      { metric: "Sub-2s", label: "Route transitions" },
    ],
    visuals: {
      hero: {
        id: "divorcex-hero",
        label: "01 · Hero Platform Preview",
        aspect: "16/9",
        image: "/images/work/showcase/divorcex.webp",
        prompt:
          "Editorial studio shot of a laptop on dark slate stone displaying a calm modern co-parenting calendar and AI message assistant web app UI, crisp typography, clean white interface, moody soft side lighting, 8k",
      },
      gallery: [
        {
          id: "divorcex-calendar",
          label: "02 · Shared Calendar & Logs",
          aspect: "4/3",
          image: "/images/work/showcase/divorcex-card.png",
          prompt:
            "Clean high-resolution UI close-up of a minimalist shared monthly calendar and incident log interface on off-white #faf9f6 surface, crisp Tailwind CSS grid, subtle color-coded tags",
        },
        {
          id: "divorcex-library",
          label: "03 · Shared UI Component Library",
          aspect: "4/3",
          image: "/images/work/divorcex.webp",
          prompt:
            "Minimalist design system showcase grid on light neutral background showing reusable modal, alert, form, and MessageX composer UI components with clean documentation labels",
        },
      ],
      showcase: {
        id: "divorcex-showcase",
        label: "04 · End-to-End Platform Screens",
        aspect: "16/10",
        image: "/images/work/showcase/divorcex.webp",
        prompt:
          "Wide architectural presentation of desktop and tablet screens displaying co-parenting dashboard, CaseX log timeline, and DocX document summary interfaces on warm minimalist studio backdrop",
      },
    },
  },
  insyd: {
    slug: "insyd",
    subtitle: "Crafting accessible Next.js pages for an AEC & architecture professional community",
    scope: "Next.js, Accessible Layouts, Motion",
    role: "Frontend Developer",
    client: "Insyd",
    year: "2024",
    overview: [
      "Insyd is a dedicated professional social network and community platform built for architects and professionals across the Architecture, Engineering, and Construction (AEC) industry.",
      "I developed responsive Next.js frontend pages, accessible layout structures, and smooth scroll-triggered transitions tailored to showcase architectural work and community discussions.",
    ],
    challenge: [
      "Architecture and design professionals expect crisp visual presentation, strong typographic hierarchy, and zero layout clutter—while mobile users on-site need fast initial page loads.",
      "Interactive community feeds and landing sections also needed to meet strict accessibility standards for keyboard navigation and color contrast.",
    ],
    approach: [
      "I built semantic Next.js page templates with clean grid proportions, accessible contrast ratios, and responsive image handling so project showcases stay sharp across viewports.",
      "Subtle AOS scroll transitions were tuned to reinforce reading flow without delaying interaction or hurting Core Web Vitals.",
    ],
    outcome: [
      "Delivered fast-rendering, accessible Next.js pages that gave the AEC community platform a polished editorial feel across desktop and mobile devices.",
    ],
    outcomes: [
      { metric: "95+", label: "PageSpeed score" },
      { metric: "WCAG", label: "AA compliant" },
      { metric: "SSR", label: "Fast initial paint" },
    ],
    visuals: {
      hero: {
        id: "insyd-hero",
        label: "01 · Hero Web Experience",
        aspect: "16/9",
        image: "/images/work/showcase/insyd.webp",
        prompt:
          "Warm editorial photography of a laptop on natural oak desk showing an architecture and AEC community platform website with minimalist project cards, clean typography, and soft architectural daylight shadows",
      },
      gallery: [
        {
          id: "insyd-typography",
          label: "02 · Architectural Feed & Contrast",
          aspect: "4/3",
          image: "/images/work/showcase/insyd-card.png",
          prompt:
            "Minimalist web UI layout showcase featuring architecture portfolio cards, accessible typography hierarchy, and clean neutral palette on off-white canvas",
        },
        {
          id: "insyd-mobile",
          label: "03 · Mobile Community Flow",
          aspect: "4/3",
          image: "/images/work/insyd.webp",
          prompt:
            "Minimal smartphone mockup on travertine surface displaying mobile architecture community feed and project discussion cards, natural daylight",
        },
      ],
      showcase: {
        id: "insyd-showcase",
        label: "04 · Responsive Page System",
        aspect: "16/10",
        image: "/images/work/showcase/insyd.webp",
        prompt:
          "Clean multi-screen showcase of Next.js AEC community and showcase pages arranged in an editorial grid on warm off-white surface",
      },
    },
  },
  mukandsumi: {
    slug: "mukandsumi",
    subtitle: "Engineering a fast, CMS-editable WordPress corporate site for an alloy steel leader",
    scope: "WordPress, Custom Templates, UI",
    role: "UI & WordPress Developer",
    client: "Mukand Sumi Special Steel Ltd.",
    year: "2023",
    overview: [
      "Mukand Sumi Special Steel Limited (MSSSL)—part of the Mukand / Bajaj Group—manufactures high-grade alloy steel round bars, wire rods, and bright bars at its Hospet plant for automotive and industrial engineering.",
      "I built responsive WordPress templates, custom jQuery interactions, and performance-tuned AOS scroll animations so technical capabilities and corporate credentials are easy to navigate and update.",
    ],
    challenge: [
      "Industrial B2B buyers and engineering partners need quick access to steel grades, plant capabilities, and quality certifications—not decorative bloat that slows down mobile connections.",
      "Internal teams also needed clean, structured WordPress templates to update product specifications and corporate announcements without breaking layout alignment.",
    ],
    approach: [
      "I developed custom, semantic WordPress page templates with structured specification sections, lightweight jQuery navigation controls, and responsive grid breakpoints.",
      "Assets and scroll animations were tuned to keep mobile load times fast and cross-browser rendering consistent across corporate desktops and mobile devices.",
    ],
    outcome: [
      "Launched a dependable, CMS-editable corporate website that presents MSSSL's manufacturing scale clearly while maintaining strong mobile speed and clean markup.",
    ],
    outcomes: [
      { metric: "90+", label: "PageSpeed mobile" },
      { metric: "100%", label: "CMS editable" },
      { metric: "Fast", label: "Cross-browser UI" },
    ],
    visuals: {
      hero: {
        id: "mukandsumi-hero",
        label: "01 · Corporate Homepage Preview",
        aspect: "16/9",
        image: "/images/work/showcase/mukandsumi.webp",
        prompt:
          "Architectural studio shot of a widescreen monitor on brushed steel and concrete desk displaying an industrial alloy steel manufacturing corporate website, sharp grid layout, moody dramatic lighting",
      },
      gallery: [
        {
          id: "mukandsumi-specs",
          label: "02 · Steel Grade Specifications",
          aspect: "4/3",
          image: "/images/work/mukandsumi.webp",
          prompt:
            "Crisp web UI table and technical specification cards for alloy steel round bars and wire rods, minimalist Swiss grid typography on off-white background",
        },
        {
          id: "mukandsumi-cms",
          label: "03 · Custom WordPress Templates",
          aspect: "4/3",
          image: "/images/work/showcase/mukandsumi.webp",
          prompt:
            "Clean editorial split-screen mockup showing industrial corporate about page and steel manufacturing facility showcase on tablet and desktop",
        },
      ],
      showcase: {
        id: "mukandsumi-showcase",
        label: "04 · Full Corporate Architecture",
        aspect: "16/10",
        image: "/images/work/showcase/mukandsumi.webp",
        prompt:
          "Wide presentation of multiple industrial corporate website pages in clean architectural grid on dark charcoal backdrop",
      },
    },
  },
  modenx: {
    slug: "modenx",
    subtitle: "Building interactive WordPress product storytelling for a phygital retail tech platform",
    scope: "WordPress, UI, Lottie Motion",
    role: "UI & WordPress Developer",
    client: "modenX",
    year: "2023",
    overview: [
      "modenX is a phygital retail technology platform built for luxury boutiques, flagships, and malls—turning physical store visits into recognized customer experiences through its Presora portable status layer.",
      "I built the responsive WordPress layouts, interactive UI sections, and lightweight Lottie animations with jQuery to communicate how store recognition and mall intelligence work in practice.",
    ],
    challenge: [
      "Explaining abstract concepts like the 'presence economy', opt-in customer recognition, and multi-tenant mall analytics required clear visual storytelling rather than walls of text.",
      "Heavy video embeds would have hurt mobile performance, so motion needed to stay vector-crisp and lightweight.",
    ],
    approach: [
      "I paired modular WordPress layout sections with custom-triggered Lottie animations and clean jQuery interactions to walk visitors through in-store recognition and privacy-first data flows.",
      "Responsive breakpoints were tuned so product diagrams and interactive callouts remain legible from large desktop monitors down to mobile phones.",
    ],
    outcome: [
      "Delivered a responsive, interactive WordPress marketing site with crisp vector motion and modular sections that the team can extend as new retail solutions launch.",
    ],
    outcomes: [
      { metric: "Lottie", label: "Lightweight motion" },
      { metric: "Mobile", label: "First-class UX" },
      { metric: "CMS", label: "Modular sections" },
    ],
    visuals: {
      hero: {
        id: "modenx-hero",
        label: "01 · Retail Tech Showcase",
        aspect: "16/9",
        image: "/images/work/showcase/modenx.webp",
        prompt:
          "Modern minimalist studio shot of a MacBook on matte white pedestal displaying a sleek luxury retail technology website with crisp Presora recognition UI illustrations and bold typography",
      },
      gallery: [
        {
          id: "modenx-motion",
          label: "02 · Interactive Feature Sections",
          aspect: "4/3",
          image: "/images/work/showcase/modenx-card.png",
          prompt:
            "Clean UI showcase of interactive retail footfall intelligence and store associate alert workflow cards on warm off-white background, minimalist vector accents",
        },
        {
          id: "modenx-mobile",
          label: "03 · Mobile Product Flow",
          aspect: "4/3",
          image: "/images/work/modenx.webp",
          prompt:
            "Sleek smartphone mockup on light stone surface showing responsive retail tech landing page and Presora status overview",
        },
      ],
      showcase: {
        id: "modenx-showcase",
        label: "04 · Complete Landing System",
        aspect: "16/10",
        image: "/images/work/showcase/modenx.webp",
        prompt:
          "Wide editorial grid displaying 4 responsive retail technology web pages on neutral light gray backdrop",
      },
    },
  },
  theomkargroup: {
    slug: "theomkargroup",
    subtitle: "Crafting a responsive WordPress flagship for industrial infrastructure and precast solutions",
    scope: "WordPress, GSAP, Bootstrap",
    role: "UI & WordPress Developer",
    client: "The Omkar Group",
    year: "2023",
    overview: [
      "The Omkar Group is an ISO 9001:2015 certified industrial and infrastructure group headquartered in Kolkata, specializing in manufacturing precast concrete construction products, fly ash bricks, designer tiles, and kerb stones.",
      "I developed responsive WordPress templates using Bootstrap grids, jQuery, GSAP, and AOS animations to showcase their product catalog and infrastructure divisions cleanly.",
    ],
    challenge: [
      "Presenting a broad catalog of industrial construction products alongside corporate credentials required clear categorization and fast image loading across desktop and mobile.",
      "Scroll and entrance animations needed to feel deliberate and smooth without introducing layout shifts or sluggish scrolling.",
    ],
    approach: [
      "I built structured WordPress page templates on a Bootstrap grid with modular product showcase blocks, pairing GSAP choreography with lightweight AOS scroll reveals.",
      "Clean semantic markup and responsive image sizing kept product galleries sharp while preserving fast page loads.",
    ],
    outcome: [
      "Shipped a responsive, SEO-structured WordPress flagship that presents The Omkar Group's industrial divisions and construction product lines with smooth motion.",
    ],
    outcomes: [
      { metric: "GSAP", label: "Smooth transitions" },
      { metric: "SEO", label: "Structured markup" },
      { metric: "100%", label: "Responsive grid" },
    ],
    visuals: {
      hero: {
        id: "omkar-hero",
        label: "01 · Corporate Flagship Preview",
        aspect: "16/9",
        image: "/images/work/showcase/theomkargroup.webp",
        prompt:
          "Architectural studio shot of a laptop on raw concrete table displaying an industrial construction and precast concrete products website with clean grid photography",
      },
      gallery: [
        {
          id: "omkar-projects",
          label: "02 · Product Catalog & Divisions",
          aspect: "4/3",
          image: "/images/work/theomkargroup.webp",
          prompt:
            "Minimalist industrial web UI displaying precast concrete products, designer pavers, and infrastructure division cards with clean editorial typography on off-white canvas",
        },
        {
          id: "omkar-mobile",
          label: "03 · Mobile Catalog & Inquiry",
          aspect: "4/3",
          image: "/images/work/showcase/theomkargroup.webp",
          prompt:
            "Minimalist smartphone on warm sandstone displaying industrial construction product detail page and quick quote inquiry interface",
        },
      ],
      showcase: {
        id: "omkar-showcase",
        label: "04 · Multi-Page Corporate System",
        aspect: "16/10",
        image: "/images/work/showcase/theomkargroup.webp",
        prompt:
          "Wide architectural presentation of industrial infrastructure web pages and product gallery layouts arranged cleanly on warm stone surface",
      },
    },
  },
};

export function getCaseStudyBySlug(slug: string): {
  work: WorkItem;
  study: CaseStudyData;
  moreWorks: WorkItem[];
} | null {
  const index = workData.findIndex((item) => item.slug === slug);
  if (index === -1) return null;

  const work = workData[index];
  const study = caseStudies[slug];
  if (!study) return null;

  const moreWorks = [
    workData[(index + 1) % workData.length],
    workData[(index + 2) % workData.length],
    workData[(index + 3) % workData.length],
  ];
  return { work, study, moreWorks };
}

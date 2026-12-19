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
          image: "/images/work/showcase/divorcex-card.webp",
          prompt:
            "Clean high-resolution UI close-up of a minimalist shared monthly calendar and incident log interface on off-white #faf9f6 surface, crisp Tailwind CSS grid, subtle color-coded tags",
        },
        {
          id: "divorcex-library",
          label: "03 · Shared UI Component Library",
          aspect: "4/3",
          image: "/images/case-studies/divorcex-editorial.webp",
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
  sm92: {
    slug: "sm92",
    subtitle: "Custom WordPress flagship for a digital-first marketing agency in Manchester",
    scope: "Custom WordPress Theme, Gutenberg, Motion",
    role: "Senior Frontend & UI Developer (ManekTech)",
    client: "SM92",
    year: "2026",
    overview: [
      "SM92 is an independent digital-first marketing agency based in Manchester, UK, partnering with brands across automotive, home services, and healthcare including Aston Martin, Molly Maid, Porthaven, and Visiting Angels.",
      "Built at ManekTech, the site pairs a bold monochrome editorial aesthetic with a custom WordPress theme, reusable Gutenberg blocks, Bootstrap grids, Swiper carousels, and AOS scroll choreography.",
    ],
    challenge: [
      "An agency site needs strong typographic presence, live Manchester details (time/weather), full-bleed hero video, and rich case study storytelling—without letting large media or animations stall mobile rendering.",
      "Internal teams also needed modular Gutenberg blocks to publish new client stories and service pages consistently without developer intervention.",
    ],
    approach: [
      "I structured custom WordPress templates and flexible Gutenberg block patterns anchored to SM92's high-contrast black, white, and charcoal design system.",
      "Swiper sliders and AOS reveals were tuned across responsive breakpoints alongside CookieYes compliance and clean semantic markup.",
    ],
    outcome: [
      "Delivered a sharp, agency-grade custom WordPress platform with modular case-study blocks, fluid motion, and consistent desktop-to-mobile typography.",
    ],
    outcomes: [
      { metric: "Custom", label: "WordPress theme" },
      { metric: "Gutenberg", label: "Modular block system" },
      { metric: "100%", label: "Responsive layouts" },
    ],
    visuals: {
      hero: {
        id: "sm92-hero",
        label: "01 · Agency Flagship Preview",
        aspect: "16/9",
        image: "/images/work/showcase/sm92.webp",
        prompt: "Minimalist studio mockup of SM92 monochrome digital agency website on dark basalt stone",
      },
      gallery: [
        {
          id: "sm92-blocks",
          label: "02 · Case Study Grid & Typography",
          aspect: "4/3",
          image: "/images/work/showcase/sm92.webp",
          prompt: "Close-up editorial layout of monochrome agency work grid and bold grotesque headings",
        },
        {
          id: "sm92-mobile",
          label: "03 · Responsive Navigation & Motion",
          aspect: "4/3",
          image: "/images/work/showcase/sm92.webp",
          prompt: "Responsive mobile and tablet views of SM92 agency case study templates",
        },
      ],
      showcase: {
        id: "sm92-showcase",
        label: "04 · Full Editorial System",
        aspect: "16/10",
        image: "/images/work/showcase/sm92.webp",
        prompt: "Wide editorial showcase of SM92 custom WordPress templates",
      },
    },
  },
  dustwun: {
    slug: "dustwun",
    subtitle: "Minimalist WordPress presence for a Los Angeles bespoke private security firm",
    scope: "Custom WordPress Theme, Gutenberg, Gravity Forms",
    role: "Senior Frontend & UI Developer (ManekTech)",
    client: "DUSTWUN",
    year: "2026",
    overview: [
      "DUSTWUN delivers bespoke private security and risk-management solutions designed to protect clients while preserving normal operations, anchored by a restrained Los Angeles monochrome brand identity.",
      "Built at ManekTech with a custom WordPress theme, modular Gutenberg blocks, Gravity Forms inquiry flows, Swiper carousels, and AOS scroll animations.",
    ],
    challenge: [
      "Private security brands demand quiet authority—generous dark breathing room, precise typography, discreet coordinate details, and a frictionless consultation form without loud marketing clutter.",
    ],
    approach: [
      "I engineered a sharp matte-black and white custom WordPress theme with reusable Gutenberg sections and a styled Gravity Forms inquiry flow matching the orbital theme.",
      "Subtle AOS reveals and responsive Swiper modules keep the experience deliberate across desktop, tablet, and mobile screens.",
    ],
    outcome: [
      "Shipped a poised, ultra-minimal WordPress platform with discreet lead capture and clean CMS editability.",
    ],
    outcomes: [
      { metric: "Custom", label: "WordPress theme" },
      { metric: "Forms", label: "Gravity Forms flow" },
      { metric: "100%", label: "Responsive UI" },
    ],
    visuals: {
      hero: {
        id: "dustwun-hero",
        label: "01 · Monochrome Hero Preview",
        aspect: "16/9",
        image: "/images/work/showcase/dustwun.webp",
        prompt: "Moody minimalist studio mockup of DUSTWUN monochrome private security website",
      },
      gallery: [
        {
          id: "dustwun-typography",
          label: "02 · Swiss Type & Contrast",
          aspect: "4/3",
          image: "/images/work/showcase/dustwun.webp",
          prompt: "Detail view of DUSTWUN monochrome grid and coordinate readout",
        },
        {
          id: "dustwun-mobile",
          label: "03 · Mobile Consultation Flow",
          aspect: "4/3",
          image: "/images/work/showcase/dustwun.webp",
          prompt: "Mobile and desktop view of DUSTWUN consultation experience",
        },
      ],
      showcase: {
        id: "dustwun-showcase",
        label: "04 · Complete Platform System",
        aspect: "16/10",
        image: "/images/work/showcase/dustwun.webp",
        prompt: "Wide presentation of DUSTWUN custom WordPress website",
      },
    },
  },
  aciesinternational: {
    slug: "aciesinternational",
    subtitle: "Prestigious WordPress platform for global executive protection and intelligence",
    scope: "Custom WordPress Theme, Gutenberg, Bootstrap",
    role: "Senior Frontend & UI Developer (ManekTech)",
    client: "Acies International",
    year: "2026",
    overview: [
      "Acies International is a Netherlands-based private security and risk consultancy (ND6046) operating worldwide across Executive Protection, Strategic Intelligence, and Global Operations including maritime security and crisis response.",
      "Built at ManekTech with a custom WordPress theme, Gutenberg blocks, Bootstrap responsive grids, Swiper v11 sliders, and AOS scroll choreography in deep forest green, warm cream, and espresso charcoal.",
    ],
    challenge: [
      "Balancing strict institutional credibility (Dutch Ministry of Justice & Security registration) with refined editorial warmth required crisp alignment, calm pacing, and strong mobile readability.",
    ],
    approach: [
      "I built reusable Gutenberg-powered WordPress templates on a Bootstrap grid with structured service columns, clean Montserrat typography, Yoast SEO markup, and CookieYes consent integration.",
    ],
    outcome: [
      "Delivered a cohesive, CMS-editable WordPress flagship that communicates global operational trust across every viewport.",
    ],
    outcomes: [
      { metric: "3", label: "Global service divisions" },
      { metric: "SEO", label: "Yoast structured markup" },
      { metric: "Custom", label: "Gutenberg theme" },
    ],
    visuals: {
      hero: {
        id: "acies-hero",
        label: "01 · Executive Security Preview",
        aspect: "16/9",
        image: "/images/work/showcase/aciesinternational.webp",
        prompt: "Studio mockup of Acies International forest green and cream security website on travertine",
      },
      gallery: [
        {
          id: "acies-divisions",
          label: "02 · Service Division Grid",
          aspect: "4/3",
          image: "/images/work/showcase/aciesinternational.webp",
          prompt: "Three-column Executive Protection, Strategic Intelligence, and Global Operations cards",
        },
        {
          id: "acies-tablet",
          label: "03 · Tablet & Mobile Templates",
          aspect: "4/3",
          image: "/images/work/showcase/aciesinternational.webp",
          prompt: "Tablet and laptop responsive layouts for Acies International",
        },
      ],
      showcase: {
        id: "acies-showcase",
        label: "04 · Multi-Page Security System",
        aspect: "16/10",
        image: "/images/work/showcase/aciesinternational.webp",
        prompt: "Wide showcase of Acies International custom WordPress pages",
      },
    },
  },
  goodfellowfarms: {
    slug: "goodfellowfarms",
    subtitle: "Warm editorial WordPress site for a Bahamas farm, restaurant, and yacht provisioner",
    scope: "Custom WordPress Theme, Gutenberg, Bootstrap",
    role: "Senior Frontend & UI Developer (ManekTech)",
    client: "Goodfellow Farms",
    year: "2026",
    overview: [
      "Goodfellow Farms is a farm-to-table restaurant, food store, and yacht provisioning agribusiness in western New Providence (Nassau), The Bahamas, serving nearby communities including Lyford Cay, Albany, and Old Fort Bay.",
      "Built at ManekTech using a custom WordPress theme, Gutenberg blocks, Bootstrap grids, Swiper sliders, AOS reveals, and Select2 form styling.",
    ],
    challenge: [
      "Bringing three distinct offerings—The Restaurant, Farm Store, and Yacht Provisioning—under one warm, cohesive visual system without crowding produce photography or mobile inquiry flows.",
    ],
    approach: [
      "I crafted modular WordPress templates around the client's warm cream, forest green, olive sage, and terracotta palette with clean three-column cards, crisp typographic hierarchy, and Yoast SEO foundations.",
    ],
    outcome: [
      "Launched a welcoming, fast-navigating custom WordPress experience that spotlights fresh local produce and streamlines inquiries across desktop and mobile.",
    ],
    outcomes: [
      { metric: "3", label: "Integrated offerings" },
      { metric: "Custom", label: "Gutenberg theme" },
      { metric: "100%", label: "Responsive design" },
    ],
    visuals: {
      hero: {
        id: "goodfellow-hero",
        label: "01 · Farm-to-Table Preview",
        aspect: "16/9",
        image: "/images/work/showcase/goodfellowfarms.webp",
        prompt: "Warm sunlit studio mockup of Goodfellow Farms website on limestone and linen",
      },
      gallery: [
        {
          id: "goodfellow-grid",
          label: "02 · Offerings Grid & Palette",
          aspect: "4/3",
          image: "/images/work/showcase/goodfellowfarms.webp",
          prompt: "Detail view of Restaurant, Farm Store, and Yacht Provisioning sections",
        },
        {
          id: "goodfellow-mobile",
          label: "03 · Responsive Store & Dining",
          aspect: "4/3",
          image: "/images/work/showcase/goodfellowfarms.webp",
          prompt: "Mobile-friendly produce showcase and provisioning inquiry layout",
        },
      ],
      showcase: {
        id: "goodfellow-showcase",
        label: "04 · Complete Editorial System",
        aspect: "16/10",
        image: "/images/work/showcase/goodfellowfarms.webp",
        prompt: "Wide editorial view of Goodfellow Farms custom WordPress website",
      },
    },
  },
  spindelsanera: {
    slug: "spindelsanera",
    subtitle: "High-clarity Scandinavian service website with fixed-price villa packages",
    scope: "Responsive Frontend, Bootstrap, Swiper, AOS",
    role: "Senior Frontend & UI Developer (ManekTech)",
    client: "Spindelsanera (Ecotera AB)",
    year: "2026",
    overview: [
      "Spindelsanera (operated by Ecotera AB) provides exterior spider, egg-sac, and cobweb removal across Skåne, Blekinge, and Halland in Sweden—highlighting transparent fixed-price villa packages and neighborhood discounts.",
      "Built at ManekTech with vibrant magenta, blush pink, and charcoal brand styling on responsive Bootstrap grids, Swiper carousels, AOS scroll animations, and CookieConsent v3 integration.",
    ],
    challenge: [
      "Homeowners want immediate pricing clarity, trust cues, and a prominent booking action right above the fold—especially on mobile devices—while keeping the bright magenta palette crisp and readable.",
    ],
    approach: [
      "I built high-contrast pricing cards, streamlined Swedish navigation, and lightweight motion reveals so visitors can review villa packages, add-ons, and contact numbers effortlessly.",
    ],
    outcome: [
      "Shipped a fast, approachable service website built around clear fixed-price conversion cues and clean cross-device responsiveness.",
    ],
    outcomes: [
      { metric: "3", label: "Swedish regions served" },
      { metric: "Clear", label: "Fixed-price UX" },
      { metric: "100%", label: "Responsive grid" },
    ],
    visuals: {
      hero: {
        id: "spindelsanera-hero",
        label: "01 · Service Landing Preview",
        aspect: "16/9",
        image: "/images/work/showcase/spindelsanera.webp",
        prompt: "Bright Scandinavian studio mockup of Spindelsanera website with magenta accents and villa photo",
      },
      gallery: [
        {
          id: "spindelsanera-pricing",
          label: "02 · Fixed-Price Package Card",
          aspect: "4/3",
          image: "/images/work/showcase/spindelsanera.webp",
          prompt: "Detail view of Villapaket pricing card and CTA hierarchy",
        },
        {
          id: "spindelsanera-responsive",
          label: "03 · Responsive Service Flow",
          aspect: "4/3",
          image: "/images/work/showcase/spindelsanera.webp",
          prompt: "Responsive layouts across desktop and mobile devices",
        },
      ],
      showcase: {
        id: "spindelsanera-showcase",
        label: "04 · Complete Landing Experience",
        aspect: "16/10",
        image: "/images/work/showcase/spindelsanera.webp",
        prompt: "Wide showcase of Spindelsanera website design",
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
          image: "/images/work/showcase/modenx-card.webp",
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

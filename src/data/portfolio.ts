export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  role: string;
  image: string;
  bentoSpan: "wide" | "standard";
  backdropColor: string;
  darkBackdropColor: string;
  summary: string;
  outcomeBadge: string;
  stack: string[];
  liveUrl?: string;
  context: string;
  decision: string;
  outcome: string;
  highlights: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  description: string;
}

export const SITE_PROFILE = {
  name: "Hasmat Patel",
  role: "Senior Frontend & UI Developer",
  experienceBadge: "8.8+ Years Experience",
  location: "Ahmedabad, India",
  availability: "Senior Frontend & UI Developer • 8.8+ Years",
  headline: "Crafting fast, accessible interfaces & scalable design systems.",
  subheadline:
    "Over 8.8 years (8 years, 10 months) building responsive React, Next.js, Astro, and WordPress products—turning Figma systems into clean code with 90+ Google PageSpeed scores.",
  email: "hasmat1610@gmail.com",
  phoneDisplay: "+91 9265804775",
  phoneHref: "tel:+919265804775",
  linkedin: "https://www.linkedin.com/in/hasmat-patel/",
  github: "https://github.com/hasmat1610",
  resumePdf: "/resume",
  coreStack: [
    "React.js",
    "Next.js",
    "Astro",
    "TypeScript",
    "Tailwind CSS",
    "WordPress",
    "Figma MCP",
    "GSAP / Motion",
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "collegeease",
    title: "CollegeEase",
    category: "EdTech SaaS Platform",
    role: "Senior Frontend Developer",
    image: "/images/case-studies/collegeease.jpg",
    bentoSpan: "wide",
    backdropColor: "#dceef2",
    darkBackdropColor: "#1b2930",
    summary:
      "Component-based React & TypeScript dashboards with real-time student progress tracking and lightweight Lottie feedback.",
    outcomeBadge: "~30% faster load",
    stack: ["React.js", "TypeScript", "React Bootstrap", "SCSS", "Lottie", "Node.js"],
    liveUrl: "https://app.collegeease.com/auth/signup",
    context:
      "Independent Educational Consultants needed a responsive workspace to manage multi-stage college applications, student milestones, and counselor notes without sluggish dashboard reloads.",
    decision:
      "Architected modular, strongly typed React.js and React Bootstrap dashboard primitives in TypeScript, paired with SCSS token styling, optimized asset loading, and lightweight Lottie state feedback.",
    outcome:
      "Improved page load performance by ~30%, unified responsive behavior across desktop and tablet viewports, and streamlined daily counselor workflows.",
    highlights: [
      "Built reusable TypeScript and React Bootstrap dashboard views for real-time student tracking",
      "Integrated lightweight Lottie animations for onboarding and milestone completion states",
      "Reduced screen transition overhead and asset weights for ~30% faster page loads",
      "Connected frontend views with Node.js APIs using predictable loading and error states",
    ],
  },
  {
    slug: "divorcex",
    title: "DivorceX.ai",
    category: "Co-Parenting Web Platform",
    role: "Senior Frontend Developer",
    image: "/images/case-studies/divorcex.jpg",
    bentoSpan: "standard",
    backdropColor: "#f2e5d5",
    darkBackdropColor: "#28221b",
    summary:
      "High-clarity, WCAG-accessible co-parenting dashboard and shared Tailwind CSS component library.",
    outcomeBadge: "WCAG-first UI",
    stack: ["React.js", "TypeScript", "Tailwind CSS", "JavaScript", "Node.js"],
    liveUrl: "https://app.divorcex.ai/auth/signup",
    context:
      "Separated co-parents needed a calm, low-friction web platform to coordinate schedules, structured messaging, and shared documentation without visual clutter.",
    decision:
      "Built scalable React.js and TypeScript dashboard views backed by a shared Tailwind CSS component library emphasizing typographic hierarchy, high-contrast tokens, and keyboard navigation.",
    outcome:
      "Delivered a fast, WCAG-accessible multi-screen frontend that keeps dense communication logs and calendars scannable across desktop and mobile.",
    highlights: [
      "Maintained a shared Tailwind CSS component library for consistent, rapid feature delivery",
      "Enforced high-contrast color pairs, clear type scale, and full keyboard usability",
      "Structured responsive scheduling and messaging interfaces in React.js and TypeScript",
      "Optimized component rendering to keep complex conversation threads responsive",
    ],
  },
  {
    slug: "insyd",
    title: "Insyd",
    category: "Mental Health Social App",
    role: "Senior Frontend Developer",
    image: "/images/case-studies/insyd.jpg",
    bentoSpan: "standard",
    backdropColor: "#e2efd9",
    darkBackdropColor: "#1d281b",
    summary:
      "Next.js social platform delivering safe, anonymous community interaction with smooth AOS transitions.",
    outcomeBadge: "Next.js SSR",
    stack: ["Next.js", "React", "Node.js", "AOS", "Responsive UI"],
    liveUrl: "https://insyd.app/",
    context:
      "A mental-wellness community needed a mobile-first web app with fast initial page loads, anonymous posting flows, and calm visual pacing.",
    decision:
      "Implemented responsive Next.js layouts with server-rendered entry points, reusable feed and thread cards, and restrained AOS scroll reveals that never block first paint.",
    outcome:
      "Shipped a fast, welcoming social web interface supporting anonymous community threads, responsive navigation, and smooth mobile reading.",
    highlights: [
      "Built mobile-first Next.js views tuned for fast initial render and comfortable reading",
      "Added subtle AOS scroll reveals without delaying above-the-fold paint",
      "Designed reusable feed, prompt, and comment card components for rapid iteration",
      "Integrated frontend views with Node.js endpoints for smooth state updates",
    ],
  },
  {
    slug: "modenx",
    title: "ModenX",
    category: "Retail Technology Platform",
    role: "WordPress Frontend Developer",
    image: "/images/case-studies/modenx.jpg",
    bentoSpan: "wide",
    backdropColor: "#f4e1d2",
    darkBackdropColor: "#2c211b",
    summary:
      "Interactive retail technology website blending custom HTML5/CSS3/WordPress templates with smooth scroll motion.",
    outcomeBadge: "90+ PageSpeed",
    stack: ["WordPress", "HTML5", "CSS3", "JavaScript", "jQuery", "Lottie", "AOS"],
    liveUrl: "https://modenx.marchingants.org/",
    context:
      "ModenX needed an engaging product showcase to demonstrate smart in-store retail hardware and convert enterprise demo inquiries on mobile and desktop.",
    decision:
      "Engineered custom responsive WordPress templates with semantic HTML5/CSS3, lightweight Lottie and AOS motion cues, compressed media assets, and structured Contact Form 7 lead flows.",
    outcome:
      "Delivered a 90+ PageSpeed-ready product showcase with smooth scroll choreography, crisp mobile responsiveness, and higher-clarity demo capture.",
    highlights: [
      "Crafted interactive product reveals using AOS and lightweight Lottie motion",
      "Optimized images, scripts, and CSS bundles for fast mobile PageSpeed performance",
      "Built custom WordPress page templates with structured Contact Form 7 lead capture",
      "Maintained consistent layout precision across modern desktop and mobile browsers",
    ],
  },
  {
    slug: "mukandsumi",
    title: "Mukand Sumi Special Steel Ltd.",
    category: "Enterprise Industrial Website",
    role: "WordPress Frontend Developer",
    image: "/images/case-studies/mukandsumi.jpg",
    bentoSpan: "standard",
    backdropColor: "#e5e0f2",
    darkBackdropColor: "#221e2e",
    summary:
      "Performance-focused enterprise WordPress build for a specialty steel manufacturer with clean AOS motion.",
    outcomeBadge: "Enterprise UI",
    stack: ["WordPress", "HTML5", "CSS3", "jQuery", "AOS"],
    liveUrl: "https://www.mukandsumi.com/",
    context:
      "An industrial specialty steel manufacturer with 50+ years of heritage needed a modern corporate website reflecting engineering precision and technical credibility.",
    decision:
      "Structured a clean, mobile-first WordPress theme using semantic HTML5/CSS3 markup, clear product specification grids, and performance-tuned AOS scroll animations.",
    outcome:
      "Delivered a fast, cross-browser enterprise platform that communicates technical capability clearly across desktop, tablet, and mobile viewports.",
    highlights: [
      "Built responsive corporate and product specification layouts for multi-device clarity",
      "Tuned AOS scroll transitions to stay GPU-smooth without hurting initial load speed",
      "Organized a maintainable WordPress theme structure for straightforward content updates",
      "Verified cross-browser rendering and semantic heading hierarchy across key pages",
    ],
  },
  {
    slug: "theomkargroup",
    title: "The Omkar Group",
    category: "Real Estate & Architecture",
    role: "WordPress Frontend Developer",
    image: "/images/case-studies/theomkargroup.jpg",
    bentoSpan: "standard",
    backdropColor: "#e4e4e2",
    darkBackdropColor: "#222429",
    summary:
      "Architectural showcase combining WordPress, Bootstrap, GSAP, and AOS animations for residential and commercial projects.",
    outcomeBadge: "GSAP + AOS",
    stack: ["WordPress", "Bootstrap", "GSAP", "AOS", "jQuery"],
    liveUrl: "https://theomkargroup.com/",
    context:
      "A real estate and construction group needed a visual digital showcase to present flagship residential and commercial developments with architectural polish.",
    decision:
      "Combined a responsive Bootstrap and WordPress theme with choreographed GSAP and AOS scroll transitions, clean project grids, and high-contrast editorial typography.",
    outcome:
      "Produced an engaging, cross-browser real estate showcase with intuitive project discovery, smooth gallery motion, and reliable mobile usability.",
    highlights: [
      "Implemented GSAP and AOS scroll transitions tailored for architectural project galleries",
      "Built responsive project showcase grids with Bootstrap and custom CSS",
      "Balanced high-resolution property imagery with fast loading and clean layout stability",
      "Ensured consistent typography and navigation across mobile and desktop browsers",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "ManekTech",
    role: "Senior Frontend & UI Developer",
    period: "Mar 2026 – Present",
    current: true,
    bullets: [
      "Build production web applications and client platforms in React, Next.js, Astro, and Headless WordPress using modular, reusable TypeScript and JavaScript components.",
      "Convert Figma design systems and design tokens into production React and frontend builds within 1–2 days via Figma MCP workflows.",
      "Maintain 90+ Google PageSpeed scores, Core Web Vitals benchmarks, cross-browser compatibility, and WCAG 2.2 accessibility across releases.",
    ],
  },
  {
    company: "Techuz InfoWeb Private Limited",
    role: "Senior UI Developer",
    period: "Sep 2023 – Mar 2026",
    bullets: [
      "Developed responsive React.js and Next.js interfaces delivering reusable component libraries with sub-2s load times.",
      "Streamlined HTML-to-React integration across client projects, reducing frontend development turnaround by 40%.",
      "Implemented interactive GSAP and AOS animations (+20% user engagement) and mentored junior UI developers.",
    ],
  },
  {
    company: "Nyusoft Solutions LLP",
    role: "Senior UI Developer",
    period: "Aug 2021 – Aug 2023",
    bullets: [
      "Delivered scalable frontend builds achieving 90+ Google PageSpeed scores and reducing page load times by 30%.",
      "Collaborated with UI, UX, and backend teams to raise user engagement by 20% and project delivery speed by 25%.",
      "Mentored junior developers and introduced GSAP/AOS micro-interactions (+15% user interaction).",
    ],
  },
  {
    company: "Citrusbug Technolabs",
    role: "Junior UI Developer",
    period: "Feb 2018 – Aug 2021",
    bullets: [
      "Built 50+ responsive websites in HTML5, CSS3, SCSS, and Bootstrap with 95%+ cross-browser and accessibility compliance.",
      "Converted static HTML templates into dynamic WordPress Elementor themes, cutting build time by 40% and improving SEO structure by 25%.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend & Architecture",
    items: [
      "React.js",
      "Next.js (App Router)",
      "Astro",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3 / SCSS",
      "REST APIs",
      "React Hooks & Context API",
    ],
  },
  {
    title: "UI Systems & Design Workflow",
    items: [
      "Tailwind CSS",
      "shadcn/ui",
      "Bootstrap",
      "Figma",
      "Figma MCP",
      "Design Tokens",
      "Adobe XD",
      "Sketch",
      "Lovable.dev",
    ],
  },
  {
    title: "Motion, Quality & Speed",
    items: [
      "GSAP",
      "AOS",
      "Lottie",
      "Motion.dev",
      "WCAG 2.2 Accessibility",
      "Core Web Vitals",
      "90+ Google PageSpeed",
      "SEO Markup",
    ],
  },
  {
    title: "CMS, Mobile & Tooling",
    items: [
      "WordPress Custom Themes",
      "Elementor",
      "WPBakery",
      "ACF & Contact Form 7",
      "Headless WP REST API",
      "React Native (Expo)",
      "Git & GitHub",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: "Diploma in Computer Engineering",
    institution: "R.C. Technical Institute, Ahmedabad (GTU)",
    period: "2014 – 2017",
    description:
      "Core foundation in software engineering, web fundamentals, databases, and interface development.",
  },
  {
    title: "Web Designing Certification",
    institution: "Xplora Design Skool, Ahmedabad",
    period: "2017",
    description:
      "Visual hierarchy, layout systems, responsive UI design, and interactive front-end craft.",
  },
];

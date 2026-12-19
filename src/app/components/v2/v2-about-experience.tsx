import Image from "next/image";

const ROLES = [
  {
    year: "Mar 2026 – Present",
    title: "Senior Frontend & UI Developer",
    company: "ManekTech",
    highlight: "Core Web Vitals & WCAG",
    stack: ["React", "Next.js", "TypeScript", "WordPress", "Figma MCP"],
  },
  {
    year: "Sep 2023 – Mar 2026",
    title: "Senior UI Developer",
    company: "Techuz InfoWeb",
    highlight: "Mentored juniors",
    stack: ["React.js", "Next.js", "GSAP", "AOS"],
  },
  {
    year: "Aug 2021 – Aug 2023",
    title: "Senior UI Developer",
    company: "Nyusoft Solutions",
    highlight: "PageSpeed optimization",
    stack: ["HTML5", "CSS3", "WordPress", "REST APIs"],
  },
  {
    year: "Feb 2018 – Aug 2021",
    title: "Junior UI Developer",
    company: "Citrusbug Technolabs",
    highlight: "50+ websites shipped",
    stack: ["HTML5", "CSS3", "Bootstrap", "Elementor"],
  },
];

export const V2AboutExperience = () => {
  return (
    <section
      id="v2-about"
      aria-labelledby="v2-about-heading"
      className="bg-[#f6f3ec] text-[#161513] py-20 md:py-28 px-5 md:px-10"
    >
      <div className="w-full max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Portrait & Story Bento Card */}
        <div className="lg:col-span-5 rounded-[28px] border border-[#e5dfd0] bg-[#fbf9f4] p-7 sm:p-9 flex flex-col justify-between gap-8">
          <div>
            <p className="v2-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#6f685c] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d9481c]" aria-hidden="true" />
              <span>About Hasmat</span>
            </p>
            <h2
              id="v2-about-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] leading-[1.05] text-[#161513]"
            >
              Hand-crafted code since{" "}
              <em className="v2-serif italic font-normal text-[#d9481c]">2018</em>.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4d483f] leading-relaxed">
              Senior Frontend Developer based in Ahmedabad with 8+ years shipping
              responsive React.js, Next.js, and custom WordPress interfaces. I pair
              modern AI/MCP tooling with strict human ownership over architecture,
              accessibility, and final polish.
            </p>
          </div>

          <div className="flex items-center gap-5 pt-6 border-t border-[#e5dfd0]">
            <div className="relative w-20 h-20 rounded-[18px] overflow-hidden bg-[#efeadd] border border-[#e5dfd0] shrink-0">
              <Image
                src="/images/home/about-me/about-portrait-smile.webp"
                alt="Hasmat Patel portrait"
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="text-lg font-bold text-[#161513]">Hasmat B. Patel</p>
              <p className="v2-mono text-[11px] uppercase tracking-[0.08em] text-[#bd3a10]">
                4 Agencies · 50+ Sites
              </p>
              <p className="text-xs text-[#6f685c] mt-0.5">
                Diploma in Computer Engineering (GTU)
              </p>
            </div>
          </div>
        </div>

        {/* Right: Career Timeline Bento */}
        <div className="lg:col-span-7 rounded-[28px] border border-[#e5dfd0] bg-[#fbf9f4] p-7 sm:p-9">
          <div className="flex items-center justify-between gap-4 pb-5 mb-2 border-b border-[#e5dfd0]">
            <span className="v2-mono text-[11px] uppercase tracking-[0.14em] text-[#6f685c]">
              Career Timeline
            </span>
            <span className="v2-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#bd3a10]">
              2018 – Present
            </span>
          </div>

          <div className="divide-y divide-[#e5dfd0]">
            {ROLES.map((role) => (
              <div
                key={role.company}
                className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div>
                  <span className="v2-mono text-[10px] uppercase tracking-[0.1em] text-[#6f685c]">
                    {role.year}
                  </span>
                  <h3 className="mt-0.5 text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#161513]">
                    {role.title}
                  </h3>
                  <p className="text-sm font-medium text-[#4d483f]">{role.company}</p>
                </div>

                <div className="flex flex-col sm:items-end gap-2">
                  <span className="inline-block rounded-full bg-[#efeadd] px-3 py-1 v2-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#bd3a10]">
                    {role.highlight}
                  </span>
                  <div className="flex flex-wrap sm:justify-end gap-1">
                    {role.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#e5dfd0] bg-[#f6f3ec] px-2.5 py-0.5 text-[10px] font-medium text-[#4d483f]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import React from "react";

const ExperienceSec = () => {
  const experiences = [
    {
      year: "Sep 05, 2023 – Present",
      title: "Senior Frontend Developer",
      companyName: "Techuz InfoWeb Private Limited",
      company: "www.techuz.com",
      type: "Fulltime",
      description:
        "Built responsive React.js and Next.js interfaces, cutting frontend delivery time by 40%. Created AOS and GSAP animations, improved Core Web Vitals, built reusable UI component libraries, and mentored developers on accessibility and clean markup.",
    },
    {
      year: "Aug 23, 2021 – Aug 25, 2023",
      title: "Senior Web Designer",
      companyName: "Nyusoft Solutions LLP",
      company: "www.nyusoft.com",
      type: "Fulltime",
      description:
        "Worked as Senior UI and HTML Developer building fast, responsive websites with 90+ PageSpeed scores. Created custom layouts and GSAP animations, collaborated with backend teams, and mentored junior developers on CSS and responsive grids.",
    },
    {
      year: "Feb 06, 2018 – Aug 15, 2021",
      title: "Web Designer",
      companyName: "Citrusbug Technolabs",
      company: "www.citrusbug.com",
      type: "Fulltime",
      description:
        "Started in HTML5, CSS3, and UI/UX design. Built 50+ responsive Bootstrap websites, converted static templates into custom WordPress and Elementor themes, and improved page speed and technical SEO.",
    },
  ];

  return (
    <section id="experience" className="experience-section cv">
      <div className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-2 border-b border-black/25 pb-7 mb-9 md:mb-16">
            <h2>Experience</h2>
            <p className="text-base md:text-xl text-blue-500">( 04 )</p>
          </div>

          <div className="space-y-7 md:space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.companyName}
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative"
              >
                <div>
                  <h3 className="font-bold mb-1 lg:mb-2 text-black">{exp.year}</h3>
                  <h4 className="text-sm lg:text-lg font-normal">{exp.title}</h4>
                </div>

                <div className="relative">
                  <div
                    className={`absolute max-md:hidden left-0 top-3 w-px ${
                      index < experiences.length - 1 ? "h-50" : "h-45"
                    } bg-softGray`}
                  />

                  <div className="no-print max-md:hidden absolute left-0 top-2 transform -translate-x-1/2">
                    <div
                      className={`no-print w-3.5 h-3.5 rounded-full border-1 flex items-center justify-center ${
                        index === 0
                          ? "border-primary bg-primary"
                          : "border-black/25 bg-white"
                      }`}
                    >
                      {index === 0 && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </div>
                  </div>

                  <div className="pl-0 md:pl-4 lg:pl-7 max-md:pb-1">
                    <div className="flex flex-col gap-0.5 mb-1">
                      <span className="text-base lg:text-xl text-black font-semibold">
                        {exp.companyName}
                      </span>
                      <a
                        href={`https://${exp.company}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs lg:text-sm text-blue-600 hover:underline w-fit"
                      >
                        {exp.company}
                      </a>
                    </div>
                    <p className="text-sm lg:text-base font-normal">{exp.type}</p>
                  </div>
                </div>

                <div className="pl-0">
                  <p className="leading-relaxed text-sm lg:text-base">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSec;

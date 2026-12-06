import AboutMe from "./components/home/about-me"
import AiCanvas from "./components/home/ai-canvas"
import EducationSkills from "./components/home/education-skills"
import ExperienceSec from "./components/home/experience-sec"
import HeroSection from "./components/home/hero-section"
import LatestWork from "./components/home/latest-work"
import ProcessSec from "./components/home/process"

const page = () => {
  return (
    <>
      <HeroSection />
      <LatestWork />
      <AboutMe />
      <ProcessSec />
      <AiCanvas />
      <ExperienceSec />
      <EducationSkills />
    </>
  )
}

export default page
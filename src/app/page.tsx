import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import ProjectShowcase from "@/components/ProjectShowcase";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import SectionDivider from "@/components/SectionDivider";
import MarqueeBanner from "@/components/MarqueeBanner";
import ScrollOrb from "@/components/ScrollOrb";

export default function Home() {
  return (
    <>
      <ScrollOrb />
      <Hero />
      <MarqueeBanner />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <ProjectShowcase />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Process />
      <SectionDivider />
      <Contact />
    </>
  );
}

import Navbar from "@/components/Navbar";
import Education from "@/components/Education";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import FunSection from "@/components/FunSection";
import BeyondCode from "@/components/BeyondCode";
import Divider from "@/components/Divider";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FunSection />
      <About />
      <Education />
      <Experience />
      <Projects />
      <Divider />
      <Skills />
      <Achievements />
      <BeyondCode />
      <Contact />
    </main>
  );
}
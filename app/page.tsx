import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Interests } from "@/components/sections/Interests";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { getPortraitUrl, getResumeUrl } from "@/lib/assets";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero portraitUrl={getPortraitUrl()} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Interests />
        <Contact resumeUrl={getResumeUrl()} />
      </main>
      <Footer />
    </>
  );
}

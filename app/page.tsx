import Animations from "@/components/Animations";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { CaseStudy, Contact, Education, Footer, Profile, Projects, Skills, Stats, Timeline } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a
        href="#contenu"
        className="fixed -top-15 left-4 z-[100] rounded-[10px] bg-accent px-4 py-2.5 font-semibold text-on-accent transition-[top] focus:top-4"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <Stats />
        <Profile />
        <Skills />
        <Timeline />
        <Projects />
        <CaseStudy />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Animations />
    </>
  );
}

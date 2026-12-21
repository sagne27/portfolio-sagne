import Animations from "@/components/Animations";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Contact, Education, Footer, Profile, Projects, Skills, Stats, Timeline, Tools } from "@/components/Sections";
import type { Content } from "@/lib/content";

/** Page d'accueil, identique dans les deux langues : seul le contenu change. */
export default function Home({ c }: { c: Content }) {
  return (
    <>
      <a
        href="#contenu"
        className="fixed -top-15 left-4 z-[100] rounded-[10px] bg-accent px-4 py-2.5 font-semibold text-on-accent transition-[top] focus:top-4"
      >
        {c.ui.skip}
      </a>
      <Header nav={c.nav} ui={c.ui} initials={c.person.initials} shortName={c.person.shortName} />
      <main id="contenu">
        <Hero c={c} />
        <Stats c={c} />
        <Profile c={c} />
        <Skills c={c} />
        <Timeline c={c} />
        <Projects c={c} />
        <Tools c={c} />
        <Education c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} />
      <Animations />
    </>
  );
}

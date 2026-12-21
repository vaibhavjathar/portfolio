import { PROJECTS, EXPERIENCE, BATTLE_LOG } from "@/lib/data";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experience";
import BattleLog from "@/components/BattleLog";
import Stats from "@/components/Stats";
import Contact from "@/components/Contact";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <About />
      <Experience />
      <BattleLog />
      <Stats
        projects={PROJECTS.length}
        internships={EXPERIENCE.length}
        certifications={BATTLE_LOG.certifications.length}
      />
      <Contact />
      <footer className="pb-24 text-center">
        © {new Date().getFullYear()} Vaibhav Jathar
      </footer>
    </main>
  );
}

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
      <Experience />
      <About />
      <BattleLog />
      <Stats />
      <Contact />
      <footer className="pb-24 text-center">
        © {new Date().getFullYear()} Vaibhav Jathar
      </footer>
    </main>
  );
}

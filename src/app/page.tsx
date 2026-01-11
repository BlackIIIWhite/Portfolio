import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Skills from "@/components/home/Skills";
import TechStack from "@/components/home/TechStack";
import Experience from "@/components/home/Experience";
import Projects from "@/components/home/Projects";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Hero />
      <About />
      <Skills />
      <TechStack />
      <Experience />
      <Projects />
      <Footer />
    </main>
  );
}

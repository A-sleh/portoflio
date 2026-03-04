import Hero from "../features/Hero";
import Skills from "../features/Skills";
import About from "../features/About";

export default function Home() {
  return (
    <main className="mb-10">
      <Hero />
      <Skills />
      <About />
    </main>
  );
}

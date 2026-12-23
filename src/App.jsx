import { About } from "./components/About";
import { BeyondCode } from "./components/BeyondCode";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { useScrollReveal } from "./hooks/useScrollReveal";

export function App() {
  useScrollReveal();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <BeyondCode />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

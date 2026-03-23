import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import NavDots from "@/components/ui/NavDots";
import ClientEffects from "@/components/effects/ClientEffects";
import FullpageController from "@/components/ui/FullpageController";

export default function Home() {
  return (
    <>
      <ClientEffects />
      <ScrollProgress />
      <Navbar />
      <NavDots />
      <div className="noise-overlay" aria-hidden="true" />

      <main id="main">
        <FullpageController>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Testimonials />
          <Blog />
          <CTA />
          <Contact />
          <Footer />
        </FullpageController>
      </main>
    </>
  );
}

import { useEffect } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import Navigation from "@/components/portfolio/Navigation";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Education from "@/components/portfolio/Education";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Certifications from "@/components/portfolio/Certifications";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

export default function Portfolio() {
  useEffect(() => {
    // Page load animation - sequential fade-in
    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach((section, index) => {
      setTimeout(() => {
        section.classList.add('fade-in-up');
      }, index * 200);
    });
  }, []);

  return (
    <div className="min-h-screen bg-background dark:bg-cyber-dark text-foreground dark:text-white transition-all duration-500 font-roboto">
      <ParticleBackground />
      <Navigation />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}

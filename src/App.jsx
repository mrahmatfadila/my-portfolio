import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Experience from "./components/Experience";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";
import VideoModal from "./components/VideoModal";
import ProjectModal from "./components/ProjectModal";
import "./App.css";

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedService, setSelectedService] = useState("Network & SysAdmin");

  const handleSelectService = (service) => {
    if (service && service.title) {
      setSelectedService(service.title);
    }
    setIsContactOpen(true);
  };

  return (
    <div className="portfolio-app">
      {/* Top Navigation */}
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Main Sections */}
      <main>
        <Hero
          onOpenVideo={() => setIsVideoOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
        />
        <About />
        <Services onSelectService={handleSelectService} />
        <Projects onSelectProject={(project) => setSelectedProject(project)} />
        <Experience />
        <Certifications />
        <CtaBanner onOpenContact={() => setIsContactOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialService={selectedService}
      />

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

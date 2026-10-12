import React from "react";
import { portfolioData } from "../data/portfolioData";
import { IconLinkedin, IconInstagram, IconWhatsApp, IconMail } from "./SocialIcons";

export default function Footer() {
  const { personal, socials } = portfolioData;

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer-wrapper">
      <div className="container footer-container">
        {/* Left Column: Brand */}
        <div className="footer-brand-col">
          <a href="#home" className="footer-logo" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
            {personal.brandName}
          </a>
          <p className="footer-tagline">Designing & Maintaining Resilient IT Infrastructure.</p>
        </div>

        {/* Center Navigation */}
        <nav className="footer-nav">
          <button onClick={() => scrollTo("home")} className="footer-nav-link">Home</button>
          <button onClick={() => scrollTo("about")} className="footer-nav-link">About</button>
          <button onClick={() => scrollTo("services")} className="footer-nav-link">Services</button>
          <button onClick={() => scrollTo("work")} className="footer-nav-link">Projects</button>
          <button onClick={() => scrollTo("experience")} className="footer-nav-link">Experience</button>
          <button onClick={() => scrollTo("certifications")} className="footer-nav-link">Certifications</button>
          <button onClick={() => scrollTo("contact")} className="footer-nav-link">Contact</button>
        </nav>

        {/* Right Column: Socials & Copyright */}
        <div className="footer-right-col">
          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/muhamad-rahmat-fadila"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="footer-social-btn footer-social-linkedin"
              title="LinkedIn Profile"
            >
              <IconLinkedin size={16} />
            </a>
            <a
              href={personal.instagram || "https://www.instagram.com/mrahmatfadila"}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="footer-social-btn footer-social-instagram"
              title="Instagram Profile"
            >
              <IconInstagram size={16} />
            </a>
            <a
              href={personal.whatsappUrl || `https://wa.me/${personal.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="footer-social-btn footer-social-whatsapp"
              title="WhatsApp Chat"
            >
              <IconWhatsApp size={16} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="footer-social-btn footer-social-email"
              title={`Email ${personal.email}`}
            >
              <IconMail size={16} />
            </a>
          </div>
          <div className="footer-copyright">
            © 2026 {personal.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

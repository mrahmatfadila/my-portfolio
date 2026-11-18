import React, { useState, useEffect } from "react";
import { Send, Menu, X } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { IconLinkedin, IconInstagram, IconWhatsApp, IconMail } from "./SocialIcons";

export default function Navbar({ onOpenContact }) {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 58;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="container navbar-container">
        {/* Logo */}
        <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
          Rahmat<span className="logo-dot">.</span>
        </a>

        {/* Center Pill Menu (Desktop) */}
        <nav className="navbar-pill-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`nav-pill-item ${activeSection === item.id ? "active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="navbar-actions">
          <button onClick={onOpenContact} className="btn-primary nav-talk-btn">
            <Send size={13} style={{ transform: "rotate(45deg)" }} />
            <span>Let's Talk</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <div className="mobile-nav-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`mobile-nav-item ${activeSection === item.id ? "active" : ""}`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="btn-primary mobile-talk-btn"
            >
              <Send size={15} />
              <span>Let's Talk</span>
            </button>

            {/* Mobile Socials */}
            <div className="mobile-social-row" style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
              <a href={portfolioData.socials[0].url} target="_blank" rel="noreferrer" className="social-icon-btn social-linkedin" aria-label="LinkedIn" title="LinkedIn">
                <IconLinkedin size={17} />
              </a>
              <a href={portfolioData.personal.instagram || "https://www.instagram.com/mrahmatfadila"} target="_blank" rel="noreferrer" className="social-icon-btn social-instagram" aria-label="Instagram" title="Instagram">
                <IconInstagram size={17} />
              </a>
              <a href={portfolioData.personal.whatsappUrl || `https://wa.me/${portfolioData.personal.whatsappNumber}`} target="_blank" rel="noreferrer" className="social-icon-btn social-whatsapp" aria-label="WhatsApp" title="WhatsApp">
                <IconWhatsApp size={17} />
              </a>
              <a href={`mailto:${portfolioData.personal.email}`} className="social-icon-btn social-email" aria-label="Email" title="Email">
                <IconMail size={17} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

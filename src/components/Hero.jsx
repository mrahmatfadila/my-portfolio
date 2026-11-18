import React from "react";
import { ArrowRight, Play, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { IconLinkedin, IconInstagram, IconWhatsApp, IconMail, IconGithub } from "./SocialIcons";

export default function Hero({ onOpenVideo, onOpenContact }) {
  const { personal } = portfolioData;

  const scrollToWork = () => {
    const el = document.getElementById("gallery") || document.getElementById("services");
    if (el) {
      const navOffset = 58;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Left Column - Intro & Bio */}
        <div className="hero-left">
          {/* Badge */}
          <div className="pill-badge hero-badge">
            <span>HELLO, I'M</span>
            <span className="dash"></span>
          </div>

          {/* Heading */}
          <h1 className="hero-title">
            {personal.name}
          </h1>

          {/* Competency Badges & Workplace */}
          <div className="hero-competencies-wrap">
            <div className="hero-competencies-row">
              <span className="hero-comp-pill comp-mint">IT Infrastructure & MIS Support</span>
              <span className="hero-comp-pill comp-sand">Technical Support IPTV</span>
            </div>
            <div className="hero-competencies-row">
              <span className="hero-comp-pill comp-peach">Web Development</span>
              <span className="hero-comp-pill comp-cyan">UI/UX Design</span>
            </div>
            <p className="hero-workplace-line">
              <span className="workplace-dot"></span>
              <span>IT Support & MIS at PT Dewata Agung Wibawa</span>
              <span className="workplace-sep">•</span>
              <span className="workplace-airport">Bandara Soekarno-Hatta T2 & T3</span>
            </p>
          </div>

          {/* Paragraph */}
          <p className="hero-description">
            {personal.bio}
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <button onClick={scrollToWork} className="btn-primary hero-btn-work">
              <span>View Projects</span>
              <ArrowRight size={17} />
            </button>

            <button onClick={onOpenContact} className="btn-secondary hero-btn-intro">
              <span className="play-icon-wrap" style={{ background: "#D96A43" }}>
                <ExternalLink size={12} fill="currentColor" />
              </span>
              <span>Get In Touch</span>
            </button>
          </div>

          {/* Socials & Status */}
          <div className="hero-meta">
            <div className="hero-social-links">
              <a
                href={personal.linkedin || "https://www.linkedin.com/in/muhamad-rahmat-fadila-25ba411b2"}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social-icon-btn social-linkedin"
                title="Connect on LinkedIn"
              >
                <IconLinkedin size={18} />
              </a>
              <a
                href={personal.github || "https://github.com/mrahmatfadila"}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="social-icon-btn social-github"
                title="Explore GitHub Profile"
              >
                <IconGithub size={18} />
              </a>
              <a
                href={personal.whatsappUrl || `https://wa.me/${personal.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="social-icon-btn social-whatsapp"
                title="Chat via WhatsApp"
              >
                <IconWhatsApp size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="social-icon-btn social-email"
                title={`Send Email to ${personal.email}`}
              >
                <IconMail size={18} />
              </a>
            </div>

            <div className="hero-status-pill">
              <span className="status-dot"></span>
              <span className="status-text">{personal.status}</span>
            </div>
          </div>
        </div>

        {/* Right Column - Hero Visual */}
        <div className="hero-right">
          <div className="hero-image-wrapper">
            {/* Background Organic Shape */}
            <div className="hero-bg-blob"></div>

            {/* Floating Badge Top Right */}
            <div className="floating-badge badge-top-right">
              <div className="badge-value-row">
                <span className="badge-value-dot dot-mint"></span>
                <span className="badge-number">19</span>
              </div>
              <div className="badge-label">Airport Stores<br />Terminal 2 & 3</div>
            </div>

            {/* Main Portrait Frame */}
            <div className="hero-portrait-frame">
              <img
                src={personal.heroImage}
                alt={personal.name}
                className="hero-portrait-img"
                loading="eager"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";
                }}
              />
            </div>

            {/* Floating Badge Bottom Left */}
            <div className="floating-badge badge-bottom-left">
              <div className="badge-value-row">
                <span className="badge-value-dot dot-peach"></span>
                <span className="badge-number">3.58</span>
              </div>
              <div className="badge-label">GPA / 4.00<br />S1 Teknik Informatika</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

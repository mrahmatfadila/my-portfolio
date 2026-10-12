import React from "react";
import { ArrowRight, Play, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { IconLinkedin, IconInstagram, IconWhatsApp, IconMail } from "./SocialIcons";

export default function Hero({ onOpenVideo, onOpenContact }) {
  const { personal } = portfolioData;

  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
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
          <h1 className="hero-title" style={{ fontSize: "clamp(2.3rem, 5.2vw, 3.6rem)" }}>
            {personal.name}
          </h1>

          {/* Subheading */}
          <h2 className="hero-subhead">
            <span className="hero-role-primary">Full Stack Web Developer</span>
            <span className="hero-role-divider"> | </span>
            <span className="hero-role-ai">AI-Assisted Web & Mobile Developer</span>
            <span className="hero-role-divider"> | </span>
            <span className="hero-role-device">Desktop & Android TV Developer</span>
            <span className="hero-role-divider"> | </span>
            <span className="hero-role-infra">IT Support & Network Specialist</span>
            <br />
            Who Builds & Keeps{" "}
            <span className="hero-highlight">
              {personal.highlightWord}
            </span>{" "}
            Running 24/7.
          </h2>

          {/* Paragraph */}
          <p className="hero-description">
            {personal.bio}
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <button onClick={scrollToWork} className="btn-primary hero-btn-work">
              <span>View Key Projects</span>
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
                href={portfolioData.socials[0].url}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social-icon-btn social-linkedin"
                title="Connect on LinkedIn"
              >
                <IconLinkedin size={18} />
              </a>
              <a
                href={personal.instagram || "https://www.instagram.com/mrahmatfadila"}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="social-icon-btn social-instagram"
                title="Follow on Instagram"
              >
                <IconInstagram size={18} />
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

            {/* Handwritten script annotation top */}
            <div className="doodle-script doodle-top">
              <span>Reliable</span> <br />
              <span>Network</span> <br />
              <span className="doodle-italic">Brighter</span> <br />
              <span>Tomorrow</span>
              <svg className="sparkle-svg" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L14 9L21 12L14 15L12 22L10 15L3 12L10 9L12 2Z" fill="#D96A43" />
              </svg>
            </div>

            {/* Floating Badge Top Right */}
            <div className="floating-badge badge-top-right">
              <div className="badge-doodle-sparkle">
                <svg width="24" height="14" viewBox="0 0 28 16" fill="none">
                  <path d="M4 12C7 6 11 4 15 8" stroke="#121316" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M16 10C19 5 23 4 26 8" stroke="#121316" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <div className="badge-number">{personal.certificationsCount}</div>
              <div className="badge-label">Certifications<br />& Licenses</div>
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
              <div className="badge-number">{personal.experienceYears}</div>
              <div className="badge-label">Years of<br />Field Experience</div>
            </div>

            {/* Handwritten script annotation bottom right */}
            <div className="doodle-script doodle-bottom">
              <span>Deploy</span> <br />
              <span>Maintain</span> <br />
              <span className="doodle-italic">Optimize</span> <br />
              <span>Repeat ♡</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

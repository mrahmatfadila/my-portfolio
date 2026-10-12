import React, { useState } from "react";
import { Download, Network, Award, GraduationCap, Check } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function About() {
  const { personal } = portfolioData;
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadFeedback = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <section id="about" className="section-wrapper about-section">
      <div className="container about-container">
        {/* Left: Portrait with soft artistic frame */}
        <div className="about-left">
          <div className="about-photo-wrapper">
            {/* Subtle doodle rays */}
            <div className="doodle-rays rays-left">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M4 14H10M6 6L11 11M6 22L11 17" stroke="#141416" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div className="doodle-rays rays-right">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M18 11L23 6M18 17L23 22" stroke="#141416" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>

            <div className="about-card-frame">
              <img
                src={personal.aboutImage}
                alt={personal.name}
                className="about-portrait-img"
                loading="lazy"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80";
                }}
              />
            </div>
          </div>
        </div>

        {/* Center: Main Description */}
        <div className="about-center">
          <div className="pill-badge">
            <span>ABOUT ME</span>
            <span className="dash"></span>
          </div>

          <h2 className="section-title about-title">
            Empowering Businesses Through <br />
            Robust IT Infrastructure
          </h2>

          <p className="about-bio-text">
            {personal.aboutText}
          </p>

          <a
            href={personal.resumeUrl || "/CV-MUHAMAD-RAHMAT-FADILA.pdf"}
            download="CV-MUHAMAD_RAHMAT_FADILA.pdf"
            onClick={handleDownloadFeedback}
            className="btn-primary about-resume-btn"
            style={{ textDecoration: "none" }}
          >
            {downloaded ? (
              <>
                <Check size={16} />
                <span>CV Berhasil Diunduh!</span>
              </>
            ) : (
              <>
                <Download size={16} />
                <span>Download CV (PDF)</span>
              </>
            )}
          </a>
        </div>

        {/* Right: Stacked Stat Cards */}
        <div className="about-right">
          <div className="stats-stack">
            {/* Card 1: 100+ Deployments */}
            <div className="stat-card card-mint">
              <div className="stat-icon-box">
                <Network size={20} className="stat-icon" />
              </div>
              <div className="stat-text-box">
                <div className="stat-number">100+</div>
                <div className="stat-label">Hardware & Network Deployments</div>
              </div>
            </div>

            {/* Card 2: 14+ Certifications */}
            <div className="stat-card card-peach">
              <div className="stat-icon-box">
                <Award size={20} className="stat-icon" />
              </div>
              <div className="stat-text-box">
                <div className="stat-number">14+</div>
                <div className="stat-label">Professional Certifications</div>
              </div>
            </div>

            {/* Card 3: 3.58 GPA */}
            <div className="stat-card card-sand">
              <div className="stat-icon-box">
                <GraduationCap size={20} className="stat-icon" />
              </div>
              <div className="stat-text-box">
                <div className="stat-number">3.58</div>
                <div className="stat-label">GPA Informatics (Unpam)</div>
              </div>
            </div>
          </div>

          {/* Handwritten script annotation under stats */}
          <div className="doodle-script about-doodle-quote">
            <span className="quote-text">Reliability In Every Connection</span>
            <svg className="arrow-curved" width="36" height="24" viewBox="0 0 36 24" fill="none">
              <path d="M6 4C14 16 28 16 32 8M32 8L26 8M32 8L30 14" stroke="#D96A43" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

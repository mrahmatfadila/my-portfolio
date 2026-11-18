import React, { useState } from "react";
import { Download, Network, Award, GraduationCap, Briefcase, Check } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function About() {
  const { personal } = portfolioData;
  const [downloadedEn, setDownloadedEn] = useState(false);
  const [downloadedId, setDownloadedId] = useState(false);

  const handleDownloadEn = () => {
    setDownloadedEn(true);
    setTimeout(() => setDownloadedEn(false), 3000);
  };

  const handleDownloadId = () => {
    setDownloadedId(true);
    setTimeout(() => setDownloadedId(false), 3000);
  };

  const getStatIcon = (iconName) => {
    switch (iconName) {
      case "award":
        return <Award size={20} className="stat-icon" />;
      case "graduation":
        return <GraduationCap size={20} className="stat-icon" />;
      case "briefcase":
        return <Briefcase size={20} className="stat-icon" />;
      case "network":
      default:
        return <Network size={20} className="stat-icon" />;
    }
  };

  return (
    <section id="about" className="section-wrapper about-section">
      <div className="container about-container">
        {/* Left: Portrait with soft artistic frame & Dual CV Download */}
        <div className="about-left">
          <div className="about-photo-wrapper">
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
            
            {/* Dual Download Buttons - Side by Side & Aligned */}
            <div className="about-resume-btns-row">
              <a
                href={personal.resumeEnUrl || "/CV-MUHAMAD-RAHMAT-FADILA-EN.pdf"}
                download="CV-MUHAMAD_RAHMAT_FADILA-EN.pdf"
                onClick={handleDownloadEn}
                className="btn-resume-dual btn-resume-en"
                title="Download CV English Version"
              >
                {downloadedEn ? (
                  <>
                    <Check size={13} />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download size={13} />
                    <span>CV (English)</span>
                  </>
                )}
              </a>

              <a
                href={personal.resumeIdUrl || "/CV-MUHAMAD-RAHMAT-FADILA-ID.pdf"}
                download="CV-MUHAMAD_RAHMAT_FADILA-INDONESIA.pdf"
                onClick={handleDownloadId}
                className="btn-resume-dual btn-resume-id"
                title="Unduh CV Bahasa Indonesia"
              >
                {downloadedId ? (
                  <>
                    <Check size={13} />
                    <span>Terunduh!</span>
                  </>
                ) : (
                  <>
                    <Download size={13} />
                    <span>CV (Indonesia)</span>
                  </>
                )}
              </a>
            </div>
          </div>
        </div>

        {/* Center: Main Description */}
        <div className="about-center">
          <div className="pill-badge about-badge">
            <span>PROFILE SUMMARY</span>
            <span className="dash"></span>
          </div>

          <h2 className="section-title about-title">
            IT Infrastructure, Network Systems & Digital Solutions
          </h2>

          <div className="about-bio-wrap">
            {(personal.aboutParagraphs || [personal.aboutText]).map((para, idx) => (
              <p key={idx} className="about-bio-text">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Right: Stacked Stat Cards */}
        <div className="about-right">
          <div className="stats-stack">
            {personal.stats.map((stat) => (
              <div key={stat.id} className={`stat-card ${stat.colorClass}`}>
                <div className="stat-icon-box">
                  {getStatIcon(stat.icon)}
                </div>
                <div className="stat-text-box">
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

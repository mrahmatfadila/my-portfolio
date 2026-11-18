import React from "react";
import { Award, Globe } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Certifications() {
  const { certifications, languages = [] } = portfolioData;

  return (
    <section id="certifications" className="section-wrapper certifications-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-center">
          <div className="pill-badge">
            <span>ADDITIONAL INFORMATION</span>
          </div>

          <h2 className="section-title">
            Certifications & Languages
          </h2>
          <p className="cert-section-subtitle">
            Professional certifications and language proficiencies from the curriculum vitae
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="cert-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="cert-card">
              <div className="cert-top">
                <div className="cert-icon-wrap">
                  <Award size={20} />
                </div>
                <span className="cert-category-badge">{cert.category}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              {cert.titleEn && (
                <p className="cert-title-en">
                  {cert.titleEn}
                </p>
              )}
              <p className="cert-issuer">{cert.issuer}</p>
            </div>
          ))}
        </div>

        {/* Languages Banner */}
        {languages.length > 0 && (
          <div className="languages-banner-wrap">
            <div className="languages-pill-banner">
              <div className="languages-label-wrap">
                <Globe size={18} color="#D96A43" />
                <span>Languages:</span>
              </div>
              <div className="languages-items-wrap">
                {languages.map((lang, lIdx) => (
                  <span key={lIdx} className="language-badge-item">
                    • {lang.name} <span className="language-level-text">({lang.level})</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

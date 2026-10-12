import React from "react";
import { Award, CheckCircle, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="section-wrapper certifications-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-center">
          <div className="pill-badge">
            <span>CREDENTIALS</span>
          </div>

          <h2 className="section-title">
            Licenses & Certifications
            <span className="title-doodles">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 12C6 9 8 7 11 8M8 17C10 14 12 13 15 14" stroke="#D96A43" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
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
              <p className="cert-issuer">{cert.issuer}</p>

              <div className="cert-meta-row">
                <div className="cert-id-tag">
                  <span className="cert-id-label">ID:</span>
                  <span className="cert-id-val">{cert.credentialId}</span>
                </div>
                <span className="cert-validity">{cert.validity}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

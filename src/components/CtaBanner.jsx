import React from "react";
import { ArrowRight, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function CtaBanner({ onOpenContact }) {
  const { personal } = portfolioData;

  return (
    <section id="contact" className="section-wrapper cta-section">
      <div className="container">
        <div className="cta-banner-card">
          {/* Content */}
          <div className="cta-content-col">
            <div className="pill-badge cta-badge">
              <span>GET IN TOUCH</span>
              <span className="dash"></span>
            </div>

            <h2 className="section-title cta-title">
              Interested in Potential Collaboration or Opportunities?
            </h2>

            <p className="cta-description">
              Reach out directly regarding IT Support & MIS operations, web systems development, network infrastructure, or professional career opportunities.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="cta-actions-col">
            <button onClick={onOpenContact} className="btn-primary cta-btn">
              <span>Contact Form</span>
              <ArrowRight size={16} />
            </button>

            <a
              href={`mailto:${personal.email}`}
              className="btn-secondary cta-email-btn"
            >
              <Mail size={16} color="#D96A43" />
              <span>Email: {personal.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

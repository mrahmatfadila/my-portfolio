import React from "react";
import { ArrowRight } from "lucide-react";

export default function CtaBanner({ onOpenContact }) {
  return (
    <section id="contact" className="section-wrapper cta-section">
      <div className="container">
        <div className="cta-banner-card">
          {/* Left Plant Accent */}
          <div className="cta-plant-accent">
            <img
              src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80"
              alt="Decorative potted plant"
              className="cta-plant-img"
              loading="lazy"
            />
          </div>

          {/* Center Content */}
          <div className="cta-content-col">
            <div className="pill-badge cta-badge">
              <span>LET'S WORK TOGETHER</span>
              <span className="dash"></span>
            </div>

            <h2 className="section-title cta-title">
              Have an IT Project in Mind?
            </h2>

            <p className="cta-description">
              Looking for a dedicated IT Support Specialist, Network Engineer, or Tech Consultant? I am open to discussing new roles, infrastructure setups, and collaborative projects.
            </p>

            <button onClick={onOpenContact} className="btn-primary cta-btn">
              <span>Get In Touch</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Right Script Annotation */}
          <div className="cta-script-col">
            <div className="cta-doodle-sparks">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M4 14H10M6 6L11 11M6 22L11 17" stroke="#141416" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div className="doodle-script cta-handwritten">
              <span>Great</span> <br />
              <span>Solutions Start</span> <br />
              <span className="doodle-italic">with a</span> <br />
              <span>Conversation ♡</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

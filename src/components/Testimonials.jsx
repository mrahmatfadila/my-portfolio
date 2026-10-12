import React from "react";
import { Star } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Testimonials() {
  const { testimonials } = portfolioData;

  return (
    <section id="testimonials" className="section-wrapper testimonials-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-center">
          <div className="pill-badge">
            <span>ENDORSEMENTS</span>
          </div>

          <h2 className="section-title">
            Professional Endorsements
            <span className="title-doodles">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 12C6 9 8 7 11 8M8 17C10 14 12 13 15 14" stroke="#D96A43" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <div key={item.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="client-avatar-frame">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="client-avatar-img"
                    loading="lazy"
                  />
                </div>
                <div className="testimonial-stars">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#F5A623" color="#F5A623" />
                  ))}
                </div>
              </div>

              <p className="testimonial-quote">
                "{item.quote}"
              </p>

              <div className="testimonial-author">
                <div className="client-name">{item.name}</div>
                <div className="client-role">{item.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

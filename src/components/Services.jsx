import React from "react";
import { Network, Monitor, Cloud, Code, ArrowRight, Tv } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Services({ onSelectService }) {
  const { services } = portfolioData;

  const getIcon = (type) => {
    switch (type) {
      case "network":
        return <Network size={22} />;
      case "monitor":
        return <Monitor size={22} />;
      case "cloud":
        return <Cloud size={22} />;
      case "code":
        return <Code size={22} />;
      case "tv":
        return <Tv size={22} />;
      default:
        return <Network size={22} />;
    }
  };

  return (
    <section id="services" className="section-wrapper services-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-center">
          <div className="pill-badge">
            <span>WHAT I DO</span>
          </div>

          <h2 className="section-title services-main-title">
            Skills & Expertise
            <span className="title-doodles">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4 12C6 9 8 7 11 8M8 17C10 14 12 13 15 14" stroke="#D96A43" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="services-grid">
          {services.map((item) => (
            <div
              key={item.id}
              className={`service-card ${item.colorClass}`}
              onClick={() => onSelectService(item)}
            >
              <div className="service-icon-bubble">
                {getIcon(item.icon)}
              </div>

              <h3 className="service-title">{item.title}</h3>
              <p className="service-desc">{item.description}</p>

              <div className="service-action-row">
                <button
                  className="circle-action-btn"
                  aria-label={`Learn more about ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(item);
                  }}
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

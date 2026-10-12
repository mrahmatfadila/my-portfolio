import React from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { getDynamicPresentPeriod } from "../utils/dateHelper";

export default function Experience() {
  const { experience } = portfolioData;

  const getCompanyColor = (index) => {
    switch (index) {
      case 0:
        return "card-mint";
      case 1:
        return "card-cyan";
      case 2:
        return "card-peach";
      default:
        return "card-sand";
    }
  };

  const getDisplayPeriod = (item) => {
    if (item.isCurrent) {
      return getDynamicPresentPeriod(item.startYear, item.startMonth, item.startLabel);
    }
    return item.period;
  };

  return (
    <section id="experience" className="section-wrapper experience-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-center">
          <div className="pill-badge">
            <span>CAREER JOURNEY</span>
          </div>

          <h2 className="section-title">
            Work Experience
            <span className="title-doodles">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 12C6 9 8 7 11 8M8 17C10 14 12 13 15 14" stroke="#D96A43" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="experience-subtitle">
            Rekam jejak profesional & detail tanggung jawab di 3 perusahaan
          </p>
        </div>

        {/* 3 Companies Experience Grid */}
        <div className="experience-grid">
          {experience.map((item, index) => (
            <div key={index} className={`experience-card ${getCompanyColor(index)}`}>
              <div className="experience-top-row">
                <div className="experience-icon-box">
                  <Briefcase size={20} />
                </div>
                <div className="experience-period-badge">
                  <Calendar size={13} />
                  <span>{getDisplayPeriod(item)}</span>
                </div>
              </div>

              <div className="experience-info-header">
                <h3 className="experience-role">{item.role}</h3>
                
                <div className="experience-company-wrap">
                  {item.companyUrl ? (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="experience-company-link"
                      title="View on LinkedIn"
                    >
                      <span>{item.company}</span>
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <div className="experience-company-name">{item.company}</div>
                  )}
                </div>

                <div className="experience-location-row">
                  <MapPin size={13} />
                  <span>{item.location}</span>
                </div>
              </div>

              <ul className="experience-highlights-list">
                {item.highlights.map((point, pIdx) => (
                  <li key={pIdx} className="experience-highlight-item">
                    <CheckCircle2 size={15} className="highlight-bullet-icon" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

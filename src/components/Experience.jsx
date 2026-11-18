import React, { useState } from "react";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { getDynamicPresentPeriod } from "../utils/dateHelper";

export default function Experience() {
  const { experience, education = [] } = portfolioData;
  const [activeTab, setActiveTab] = useState("all"); // "all" | "work" | "education"
  const [expandedJobs, setExpandedJobs] = useState({});

  const toggleJob = (index) => {
    setExpandedJobs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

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

  const showWork = activeTab === "all" || activeTab === "work";
  const showEducation = activeTab === "all" || activeTab === "education";

  return (
    <section id="experience" className="section-wrapper experience-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-center">
          <div className="pill-badge">
            <span>WORK EXPERIENCE & EDUCATION</span>
          </div>

          <h2 className="section-title">
            Work Experience & Education
          </h2>
          <p className="experience-subtitle">
            Professional track record and educational background strictly adhering to the curriculum vitae
          </p>

          {/* Filter Tabs */}
          <div className="experience-tabs-row">
            <button
              type="button"
              className={`experience-tab-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              <Sparkles size={14} />
              <span>All Overview ({experience.length + education.length})</span>
            </button>
            <button
              type="button"
              className={`experience-tab-btn ${activeTab === "work" ? "active" : ""}`}
              onClick={() => setActiveTab("work")}
            >
              <Briefcase size={14} />
              <span>Work Experience ({experience.length})</span>
            </button>
            <button
              type="button"
              className={`experience-tab-btn ${activeTab === "education" ? "active" : ""}`}
              onClick={() => setActiveTab("education")}
            >
              <GraduationCap size={14} />
              <span>Education & Thesis ({education.length})</span>
            </button>
          </div>
        </div>

        {/* Work Experience Section */}
        {showWork && (
          <div className="experience-block">
            {activeTab === "all" && (
              <div className="experience-subblock-divider">
                <span className="experience-subblock-title">Work Experience</span>
                <span className="experience-subblock-line"></span>
              </div>
            )}

            <div className="experience-grid">
              {experience.map((item, index) => {
                const points = item.highlightsEn || item.highlights;
                const isExpanded = !!expandedJobs[index];
                const visiblePoints = isExpanded ? points : points.slice(0, 3);
                const remaining = points.length - 3;

                return (
                  <div key={index} className={`experience-card ${getCompanyColor(index)}`}>
                    <div className="experience-card-top">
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
                          <MapPin size={13} className="experience-location-icon" />
                          <span className="experience-location-text">{item.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="experience-card-bottom">
                      <div className="experience-divider"></div>

                      <ul className="experience-highlights-list">
                        {visiblePoints.map((point, pIdx) => (
                          <li key={pIdx} className="experience-highlight-item">
                            <CheckCircle2 size={15} className="highlight-bullet-icon" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {remaining > 0 && (
                        <div className="experience-more-wrap">
                          <button
                            type="button"
                            className="experience-toggle-btn"
                            onClick={() => toggleJob(index)}
                          >
                            {isExpanded ? (
                              <>
                                <span>Show less</span>
                                <ChevronUp size={12} />
                              </>
                            ) : (
                              <>
                                <span>+{remaining} more responsibilities</span>
                                <ChevronDown size={12} />
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Education & Academic Thesis Section */}
        {showEducation && (
          <div className="education-block">
            {activeTab === "all" && (
              <div className="experience-subblock-divider">
                <span className="experience-subblock-title">Education & Academic Thesis</span>
                <span className="experience-subblock-line"></span>
              </div>
            )}

            <div className="education-grid">
              {education.map((item, eIdx) => (
                <div key={item.id || eIdx} className={`education-card ${item.colorClass || "card-mint"}`}>
                  <div className="education-card-top">
                    <div className="experience-top-row">
                      <div className="experience-icon-box">
                        <GraduationCap size={20} />
                      </div>
                      <div className="experience-period-badge">
                        <Calendar size={13} />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <div className="education-info-header">
                      <h3 className="education-degree">{item.degree}</h3>
                      <div className="education-school-row">
                        <span className="education-school-name">{item.school}</span>
                        <span className="education-grade-badge">
                          <Award size={12} />
                          <span>{item.grade}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {item.thesisTitle && (
                    <div className="education-card-bottom">
                      <div className="experience-divider"></div>
                      <div className="education-thesis-box">
                        <div className="education-thesis-label-row">
                          <BookOpen size={13} />
                          <span>{item.thesisLabel || "Undergraduate Thesis (Grade A)"}</span>
                        </div>
                        <div className="education-thesis-title">
                          "{item.thesisTitleEn || item.thesisTitle}"
                        </div>
                        {item.thesisTitleEn && (
                          <div className="education-thesis-sub">
                            ID: "{item.thesisTitle}"
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

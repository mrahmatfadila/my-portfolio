import React, { useState } from "react";
import {
  Network,
  Monitor,
  Cloud,
  Code,
  ArrowRight,
  Tv,
  Database,
  Shield,
  Layers,
  Grid,
  Sparkles,
  ExternalLink,
  MapPin,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Services({ onSelectService, onSelectProject }) {
  const { technicalSkills, skillGallery } = portfolioData;
  const [activeTab, setActiveTab] = useState("all");
  const [expandedSkillId, setExpandedSkillId] = useState(null);

  const getIcon = (type) => {
    switch (type) {
      case "network":
        return <Network size={20} />;
      case "monitor":
        return <Monitor size={20} />;
      case "cloud":
        return <Shield size={20} />;
      case "code":
        return <Code size={20} />;
      case "tv":
        return <Tv size={20} />;
      case "database":
        return <Database size={20} />;
      default:
        return <Network size={20} />;
    }
  };

  const toggleExpand = (e, id) => {
    e.stopPropagation();
    setExpandedSkillId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="section-wrapper services-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-center">
          <div className="pill-badge">
            <span>TECHNICAL SKILLS & COMPETENCIES</span>
          </div>

          <h2 className="section-title services-main-title">
            Technical Skills & Competencies
          </h2>
          <p
            className="services-subtitle-text"
            style={{
              maxWidth: "680px",
              margin: "10px auto 0",
              color: "#555860",
              fontSize: "0.93rem",
              lineHeight: 1.55,
            }}
          >
            Core competency domains directly from CV: IT Infrastructure, Operational Hardware & Databases, UI/UX, Web Development, Mobile Tools, and Cyber Security.
          </p>

          {/* Interactive Filter Tabs */}
          <div className="services-tabs-row">
            <button
              className={`services-tab-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
              aria-label="View All Competencies and Deployment Gallery"
            >
              <Sparkles size={14} />
              <span>All Overview</span>
            </button>
            <button
              className={`services-tab-btn ${activeTab === "skills" ? "active" : ""}`}
              onClick={() => setActiveTab("skills")}
              aria-label="Filter by Technical Competencies"
            >
              <Layers size={14} />
              <span>Competencies ({technicalSkills.length})</span>
            </button>
            <button
              className={`services-tab-btn ${activeTab === "gallery" ? "active" : ""}`}
              onClick={() => setActiveTab("gallery")}
              aria-label="Filter by Deployment Gallery"
            >
              <Grid size={14} />
              <span>Deployment Gallery ({skillGallery.length})</span>
            </button>
          </div>
        </div>

        {/* 1. Competency Cards Grid (Compact & Perfectly Aligned) */}
        {(activeTab === "all" || activeTab === "skills") && (
          <div className="services-competencies-block">
            {activeTab === "all" && (
              <div className="services-subblock-header">
                <span className="services-subblock-title">Core Skill Domains</span>
                <span className="services-subblock-note">6 Verified Competency Categories</span>
              </div>
            )}

            <div className="services-grid">
              {technicalSkills.map((item) => {
                const isExpanded = expandedSkillId === item.id;
                const visibleSkills = isExpanded ? item.skills : item.skills.slice(0, 4);
                const remainingCount = item.skills.length - 4;

                return (
                  <div
                    key={item.id}
                    className={`service-card ${item.colorClass}`}
                    onClick={() => onSelectService({ title: item.category })}
                  >
                    <div className="service-card-top">
                      <div className="service-icon-bubble">
                        {getIcon(item.icon)}
                      </div>
                      <h3 className="service-title">{item.category}</h3>
                      <p className="service-desc">{item.subtitle}</p>
                    </div>

                    <div className="service-card-bottom">
                      <div className="service-tags-row">
                        {visibleSkills.map((skill, sIdx) => (
                          <span key={sIdx} className="service-tag-pill">
                            {skill}
                          </span>
                        ))}

                        {remainingCount > 0 && (
                          <button
                            type="button"
                            className="service-tag-more-btn"
                            onClick={(e) => toggleExpand(e, item.id)}
                            title={isExpanded ? "Show less" : `View ${remainingCount} more skills`}
                          >
                            {isExpanded ? (
                              <>
                                <span>Less</span>
                                <ChevronUp size={11} />
                              </>
                            ) : (
                              <>
                                <span>+{remainingCount} more</span>
                                <ChevronDown size={11} />
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      <div className="service-action-row">
                        <button
                          className="circle-action-btn"
                          aria-label={`Inquire about ${item.category}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectService({ title: item.category });
                          }}
                        >
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Visual Deployment Gallery (Skill In Action / Hasil Skill) */}
        {(activeTab === "all" || activeTab === "gallery") && (
          <div id="gallery" className="services-gallery-block">
            <div className="services-subblock-header">
              <div>
                <span className="services-subblock-title">Field Deployments & Skill Results</span>
                <p className="services-subblock-desc">
                  Documented real-world implementations across airport retail, IPTV hospitality, databases, and web systems
                </p>
              </div>
              <span className="gallery-count-badge">{skillGallery.length} Real Deployments</span>
            </div>

            <div className="gallery-grid">
              {skillGallery.map((item) => (
                <div
                  key={item.id}
                  className="gallery-card"
                  onClick={() => onSelectProject ? onSelectProject(item) : onSelectService({ title: item.title })}
                >
                  <div className="gallery-img-box">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="gallery-img"
                      loading="lazy"
                    />
                    <div className="gallery-overlay">
                      <span className="gallery-overlay-badge">
                        <ExternalLink size={13} />
                        <span>View Details</span>
                      </span>
                    </div>
                    {item.badge && (
                      <span className={`gallery-top-badge ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="gallery-card-content">
                    <div className="gallery-workplace-row">
                      <MapPin size={12} className="gallery-pin-icon" />
                      <span className="gallery-workplace-text">{item.workplace}</span>
                    </div>

                    <h4 className="gallery-card-title">{item.title}</h4>
                    <p className="gallery-card-desc">{item.description}</p>

                    <div className="gallery-tags-row">
                      {item.tags.slice(0, 4).map((tag, tIdx) => (
                        <span key={tIdx} className="gallery-tag-pill">
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 4 && (
                        <span className="gallery-tag-pill pill-muted">
                          +{item.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

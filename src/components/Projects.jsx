import React from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Projects({ onSelectProject }) {
  const { projects } = portfolioData;

  return (
    <section id="work" className="section-wrapper projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="projects-header-row">
          <div className="projects-title-col">
            <div className="pill-badge">
              <span>FEATURED WORK</span>
            </div>

            <h2 className="section-title">
              Selected Projects
              <span className="title-doodles">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M4 12C6 9 8 7 11 8M8 17C10 14 12 13 15 14" stroke="#D96A43" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
          </div>

          <div className="projects-all-link-col">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(projects[0]);
              }}
              className="view-all-link"
            >
              <span>View All Projects</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* 3 Project Cards Grid */}
        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => onSelectProject(project)}
            >
              <div className="project-image-box">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                  loading="lazy"
                />
                <div className="project-hover-overlay">
                  <span className="project-view-badge">
                    <ExternalLink size={14} />
                    <span>View Case Study</span>
                  </span>
                </div>
              </div>

              <div className="project-info-row">
                <div className="project-text">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-category">{project.category}</p>
                </div>

                <button
                  className="circle-action-btn project-action-btn"
                  aria-label={`Open ${project.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(project);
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

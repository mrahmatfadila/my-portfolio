import React from "react";
import { X, ExternalLink, Tag } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content modal-project-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close project details">
          <X size={20} />
        </button>

        <div className="project-modal-image">
          <img src={project.image} alt={project.title} />
        </div>

        <div className="project-modal-body">
          <div className="pill-badge">
            <span>{project.category}</span>
          </div>

          <h3 className="modal-title font-serif">{project.title}</h3>
          <p className="modal-desc">{project.description}</p>

          <div className="project-tags-list">
            {project.tags?.map((tag, idx) => (
              <span key={idx} className="project-tag-pill">
                <Tag size={12} />
                <span>{tag}</span>
              </span>
            ))}
          </div>

          <div className="project-modal-actions">
            <a
              href="#contact"
              onClick={onClose}
              className="btn-primary"
            >
              <span>Discuss Similar Project</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

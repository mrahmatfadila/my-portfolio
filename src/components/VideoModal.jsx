import React from "react";
import { X, Play } from "lucide-react";

export default function VideoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content modal-video-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close video">
          <X size={20} />
        </button>

        <div className="pill-badge">
          <span>INTRO SHOWREEL</span>
        </div>
        <h3 className="modal-title font-serif">A Glimpse into the Process</h3>
        <p className="modal-desc">
          Crafting human-centered digital interfaces with speed and precision.
        </p>

        <div className="video-player-frame">
          <iframe
            width="100%"
            height="260"
            src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=0"
            title="Introduction video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ borderRadius: "14px" }}
          ></iframe>
        </div>
      </div>
    </div>
  );
}

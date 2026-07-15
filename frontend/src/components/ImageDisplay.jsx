import { useState } from "react";
import "./ImageDisplay.css";

function ImageDisplay({ imageUrl, prompt, error }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  /* ── Error State ── */
  if (error) {
    return (
      <section className="image-section image-section--enter">
        <div className="image-glass image-glass--error">
          <div className="error-icon">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <p className="error-title">Generation Failed</p>
          <p className="error-message">{error}</p>
        </div>
      </section>
    );
  }

  /* ── Empty State ── */
  if (!imageUrl) return null;

  return (
    <section key={imageUrl} className="image-section image-section--enter">
      <div className="image-glass">
        {/* Image frame */}
        <div className="image-frame">
          {!imgLoaded && (
            <div className="image-skeleton">
              <div className="skeleton-shimmer" />
            </div>
          )}
          <img
            src={imageUrl}
            alt={prompt}
            className={`generated-image ${imgLoaded ? "generated-image--loaded" : ""}`}
            onLoad={() => setImgLoaded(true)}
          />
        </div>

        {/* Info bar */}
        <div className="image-info">
          <p className="image-prompt">
            <span className="prompt-label">Prompt</span>
            <span className="prompt-text">{prompt}</span>
          </p>

          <a
            href={imageUrl}
            download
            className="download-btn"
            title="Download image"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default ImageDisplay;

import { useState, useRef } from "react";
import "./PromptForm.css";

const PLACEHOLDERS = [
  "A serene Japanese garden at sunset with cherry blossoms…",
  "A futuristic city floating in the clouds at dawn…",
  "An enchanted forest with bioluminescent mushrooms…",
  "A cozy mountain cabin during a gentle snowfall…",
  "A majestic dragon perched on a crystal cliff…",
  "An underwater kingdom glowing with coral light…",
];

function PromptForm({ onGenerate, isLoading }) {
  const [prompt, setPrompt] = useState("");
  const placeholderRef = useRef(
    PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (trimmed && !isLoading) {
      onGenerate(trimmed);
    }
  };

  return (
    <section className="prompt-section">
      <div className={`prompt-glass ${isLoading ? "prompt-glass--loading" : ""}`}>
        <form onSubmit={handleSubmit} className="prompt-form">
          <div className="input-wrapper">
            {/* Bolt icon */}
            <div className="input-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <input
              id="prompt-input"
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={placeholderRef.current}
              className="prompt-input"
              disabled={isLoading}
              autoComplete="off"
            />
          </div>

          <button
            id="generate-btn"
            type="submit"
            className={`generate-btn ${isLoading ? "generate-btn--loading" : ""}`}
            disabled={!prompt.trim() || isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner" />
                <span>Generating…</span>
              </>
            ) : (
              <>
                {/* Sparkle icon */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />
                </svg>
                <span>Generate</span>
              </>
            )}
          </button>
        </form>

        {isLoading && (
          <div className="loading-bar-track">
            <div className="loading-bar" />
          </div>
        )}
      </div>
    </section>
  );
}

export default PromptForm;

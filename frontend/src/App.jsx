import { useState, useCallback } from "react";
import Header from "./components/Header";
import PromptForm from "./components/PromptForm";
import ImageDisplay from "./components/ImageDisplay";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = useCallback(async (prompt) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image");
      }

      setResult({ imageUrl: data.image_url, prompt: data.prompt });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="app">
      {/* Animated background orbs for depth */}
      <div className="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb--violet" />
        <div className="bg-orb bg-orb--blue" />
        <div className="bg-orb bg-orb--pink" />
        <div className="bg-orb bg-orb--teal" />
      </div>

      <main className="app-content">
        <Header />
        <PromptForm onGenerate={handleGenerate} isLoading={isLoading} />
        <ImageDisplay
          imageUrl={result?.imageUrl}
          prompt={result?.prompt}
          error={error}
        />
      </main>

      <footer className="app-footer">
        <p>
          Built with <span className="heart">♥</span> &mdash; Powered by
          Pollinations AI
        </p>
      </footer>
    </div>
  );
}

export default App;

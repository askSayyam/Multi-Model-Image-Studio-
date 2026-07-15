import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-glass">
        <span className="header-badge">✨ Powered by AI</span>

        <h1 className="header-title">AI Image Studio</h1>

        <p className="header-subtitle">
          Transform your imagination into stunning visuals with the power of
          artificial intelligence
        </p>
      </div>
    </header>
  );
}

export default Header;

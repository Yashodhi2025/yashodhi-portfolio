function Hero({ onNavigate }) {
  const handleNavigation = (event, path) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section id="home" className="hero">
      {/* Background Glow */}
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      {/* Organic Background Shapes */}
      <div className="hero-bg-shapes" aria-hidden="true">
        {/* Left-edge curved swoosh + concentric loop */}
        <svg
          className="hero-shape-left"
          viewBox="0 0 180 340"
          fill="none"
        >
          <path
            className="hero-shape-left-fill"
            d="M0,18 C75,62 118,125 96,192 C78,248 35,276 0,295 L0,210 C22,195 38,165 32,130 C27,98 14,76 0,62 Z"
          />
          <path
            className="hero-shape-left-stroke"
            d="M0,115 C68,142 108,198 86,258 C70,302 32,324 0,334"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* Bottom-right sharp pointed leaf/wave swoosh */}
        <svg
          className="hero-shape-fin"
          viewBox="0 0 220 220"
          fill="none"
        >
          <path
            className="hero-shape-fin-primary"
            d="M220,20 C175,92 105,148 18,198 C98,176 168,146 220,106 Z"
          />
          <path
            className="hero-shape-fin-secondary"
            d="M220,62 C185,112 135,152 68,186 C132,172 184,150 220,124 Z"
          />
        </svg>
      </div>

      <div className="hero-content">

        {/* Left Side - Text */}
        <div className="hero-text">
          <p className="hero-greeting">
            Hello, I&apos;m <span>Kaushallya</span>
          </p>

          <h1>
            I&apos;m a <span>Full Stack Developer</span>
          </h1>

          <p className="hero-description">
            Passionate about building practical, scalable, and user-focused
            software solutions with modern web technologies.
          </p>

          {/* Buttons */}
          <div className="hero-buttons">
            <a href="/projects" className="btn primary-btn" onClick={(event) => handleNavigation(event, '/projects')}>
              View My Projects <span>→</span>
            </a>

            <a
              href="/KaushallyaCV.pdf"
              download="Yashodhi-Kaushallya-CV.pdf"
              className="btn secondary-btn"
            >
              Download CV ↓
            </a>
          </div>

          {/* Find Me On */}
          <div className="hero-socials">
            <span className="hero-socials-label">Find me on</span>

            <div className="hero-social-links">
              <a
                href="https://github.com/Yashodhi2025"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/yashodhi-kaushallya-352173316/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/yash_kaushallyaa?gwpx=bDM0eTJ5dm5iOTMw"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Right Side - Developer Girl */}
        <div className="hero-image-wrapper">

          {/* Soft Glow */}
          <div className="hero-image-glow"></div>

          {/* Image Circle */}
          <div className="hero-image-circle">
            <img
              src="/hiro-girl.jpg"
              alt="Cute developer girl illustration"
              className="hero-image"
            />
          </div>

          {/* Floating Code Decoration */}
          <div className="floating-code floating-code-one">
            &lt;/&gt;
          </div>

          <div className="floating-code floating-code-two">
            {"{ }"}
          </div>

          {/* Floating Dots */}
          <div className="floating-dot floating-dot-one"></div>
          <div className="floating-dot floating-dot-two"></div>

        </div>
      </div>

    
    </section>
  );
}

export default Hero;

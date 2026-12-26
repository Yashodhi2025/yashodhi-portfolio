function Footer() {
  return (
    <footer className="footer">
      {/* Top Organic Wave */}
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            className="footer-wave-back"
            d="M0,76 C240,28 500,66 840,86 C1130,104 1320,60 1440,12 L1440,120 L0,120 Z"
          />
          <path
            className="footer-wave-front"
            d="M0,60 C240,12 500,60 860,84 C1140,102 1325,82 1440,52 L1440,120 L0,120 Z"
          />
          <path
            className="footer-wave-rim"
            d="M0,60 C240,12 500,60 860,84 C1140,102 1325,82 1440,52"
            fill="none"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Bottom-Right Layered Corner Ribbons */}
      <svg
        className="footer-corner-ribbon"
        viewBox="0 0 420 180"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="footer-ribbon-back"
          d="M420,10 C340,30 305,82 250,118 C195,154 125,170 45,180 L420,180 Z"
        />
        <path
          className="footer-ribbon-front"
          d="M420,62 C355,78 320,114 268,144 C225,168 175,176 125,180 L420,180 Z"
        />
      </svg>

      <div className="footer-container">
        <div className="footer-signature">
          <span className="footer-logo-text">kaushallya.</span>
          <svg
            className="footer-logo-heart"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20.5s-6.5-4.35-8.5-8.2C1.9 9.2 3.6 5.5 7 5.5c2 0 3.5 1.2 5 3 1.5-1.8 3-3 5-3 3.4 0 5.1 3.7 3.5 6.8-2 3.85-8.5 8.2-8.5 8.2z" />
          </svg>
        </div>

        <p>© 2026 Yasodhi Kaushallya. All rights reserved.</p>

        <div className="footer-links">
          <a
            href="https://github.com/Yashodhi2025"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/yashodhi-kaushallya-352173316/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

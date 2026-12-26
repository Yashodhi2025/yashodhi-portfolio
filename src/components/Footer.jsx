function Footer() {
  return (
    <footer className="footer">
      {/* Top Organic Wave */}
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            className="footer-wave-back"
            d="M0,74 C220,24 480,68 820,90 C1120,108 1310,64 1440,8 L1440,120 L0,120 Z"
          />
          <path
            className="footer-wave-front"
            d="M0,56 C220,4 480,58 840,86 C1130,108 1320,86 1440,54 L1440,120 L0,120 Z"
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
          d="M420,10 C340,30 305,82 250,118 C195,154 125,170 45,180 L420,180 Z"
          fill="rgba(184, 169, 217, 0.16)"
        />
        <path
          d="M420,62 C355,78 320,114 268,144 C225,168 175,176 125,180 L420,180 Z"
          fill="rgba(184, 169, 217, 0.28)"
        />
      </svg>

      <div className="footer-container">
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

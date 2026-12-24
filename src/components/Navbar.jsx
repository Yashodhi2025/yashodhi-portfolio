import { useState } from 'react';

function Navbar({ onNavigate, currentPath }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Projects', path: '/projects' },
    { label: 'Education', path: '/education' },
  ];

  const handleNavigation = (event, path) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a
          href="/"
          className="logo"
          onClick={(event) => handleNavigation(event, '/')}
          aria-label="kaushallya - Home"
        >
          <span className="logo-text">kaushallya.</span>
          <svg
            className="logo-heart"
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
        </a>

        <nav
          className={`nav-links${menuOpen ? ' open' : ''}`}
          aria-label="Main navigation"
        >
          {links.map(({ label, path }) => (
            <a
              key={path}
              href={path}
              className={currentPath === path ? 'active' : ''}
              aria-current={currentPath === path ? 'page' : undefined}
              onClick={(event) => handleNavigation(event, path)}
            >
              {label}
            </a>
          ))}

          <a
            href="/contact"
            className={`nav-cta nav-cta-mobile${currentPath === '/contact' ? ' active' : ''}`}
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            onClick={(event) => handleNavigation(event, '/contact')}
          >
            <span>Let&apos;s Connect</span>
            <svg
              className="nav-cta-arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </nav>

        <div className="navbar-actions">
          <a
            href="/contact"
            className={`nav-cta${currentPath === '/contact' ? ' active' : ''}`}
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            onClick={(event) => handleNavigation(event, '/contact')}
          >
            <span>Let&apos;s Connect</span>
            <svg
              className="nav-cta-arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>

          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

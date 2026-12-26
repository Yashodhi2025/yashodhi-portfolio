import { useState } from 'react';

function Navbar({ onNavigate, currentPath, theme, onToggleTheme }) {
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
          aria-label="YK - Home"
        >
          YK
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
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" />
                <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11z" />
              </svg>
            )}
          </button>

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

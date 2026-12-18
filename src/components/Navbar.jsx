
import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'dark'
  );

  const headerRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => current === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const headerHeight = barRef.current ? barRef.current.offsetHeight : 70;
      const scrollPosition = window.scrollY + headerHeight + 32;

      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(NAV_ITEMS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) setIsMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();
    setActiveSection(sectionId);
    setIsMenuOpen(false);

    const target = document.getElementById(sectionId);

    if (target) {
      const headerHeight = barRef.current ? barRef.current.offsetHeight : 70;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const themeButton = (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
      <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
    </button>
  );

  return (
    <header
      ref={headerRef}
      className={`navbar${isScrolled ? ' navbar--scrolled' : ''}`}
    >
      <div ref={barRef} className="navbar__container">
        <a
          href="#home"
          className="navbar__brand"
          aria-label="BS - Navigate to Home section"
          onClick={(event) => scrollToSection(event, 'home')}
        >
          <span className="navbar__brand-mark" aria-hidden="true">BS</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id} className="navbar__item">
                  <a
                    href={`#${item.id}`}
                    className={`navbar__link${isActive ? ' navbar__link--active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => scrollToSection(event, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          {themeButton}

          <button
            type="button"
            className={`navbar__toggle${isMenuOpen ? ' navbar__toggle--open' : ''}`}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="navbar__toggle-line" aria-hidden="true" />
            <span className="navbar__toggle-line" aria-hidden="true" />
            <span className="navbar__toggle-line" aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`navbar__mobile-menu${isMenuOpen ? ' navbar__mobile-menu--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
      >
        <ul className="navbar__mobile-list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <li key={item.id} className="navbar__mobile-item">
                <a
                  href={`#${item.id}`}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className={`navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => scrollToSection(event, item.id)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
          <li className="navbar__mobile-item navbar__mobile-theme">
            {themeButton}
          </li>
        </ul>
      </nav>
    </header>
  );
}

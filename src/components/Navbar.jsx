import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useScrollEffects } from '../hooks/useAnimations';

// Logo is the home link, so the menu leads with the work.
const links = [
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { scrolled, progress } = useScrollEffects();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  // Close on navigation
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock scroll and listen for Esc while the menu is open
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const solid = scrolled || !isHome;

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className={`navbar${solid ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="nav-logo" aria-label="Jay Studios home">
            <img src={`${import.meta.env.BASE_URL}logo-96.webp`} alt="" width="40" height="40" />
          </Link>
          <nav id="site-menu" className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                {label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary nav-cta">Start a project</Link>
          </nav>
          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' active' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}

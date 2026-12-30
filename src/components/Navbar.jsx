import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const PRIMARY = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

const MENU = [
  ...PRIMARY.slice(0, 3),
  { label: 'Tech Stack', href: '/techstack' },
  ...PRIMARY.slice(3),
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    navigate(href);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <>
      <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-nav-inner">
          <Link to="/" className="site-brand" onClick={(e) => go(e, '/')}>
            <span className="site-brand-mark">Nagarajan M</span>
            <span className="site-brand-sub">mj devx</span>
          </Link>

          <nav className="site-nav-links" aria-label="Primary">
            {PRIMARY.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(e) => go(e, link.href)}
                className={`site-nav-link${location.pathname === link.href ? ' is-active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="site-nav-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      {open && (
        <div className="site-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="site-menu-top">
            <span className="site-brand-mark">Nagarajan M</span>
            <button type="button" className="site-menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          {MENU.map((link, i) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={(e) => go(e, link.href)}
              className="site-menu-link"
            >
              <span className="site-menu-num">{String(i + 1).padStart(2, '0')}</span>
              {link.label}
            </Link>
          ))}
          <div className="site-menu-foot">
            <a href="https://github.com/nagaraj4647" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.instagram.com/mj.devx/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="mailto:nagaraj1212005@gmail.com">Email</a>
          </div>
        </div>
      )}
    </>
  );
}

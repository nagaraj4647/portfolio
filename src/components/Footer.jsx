import { ArrowUpRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Mail } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Tech Stack', href: '/techstack' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
  { label: 'Admin Portal', href: '/admin' },
];

const socialLinks = [
  { icon: <GithubIcon size={16} />, href: 'https://github.com/nagaraj4647', label: 'GitHub' },
  { icon: <LinkedinIcon size={16} />, href: 'https://www.linkedin.com/in/nagarajan-m-9a4115333', label: 'LinkedIn' },
  { icon: <Mail size={16} />, href: 'mailto:nagaraj1212005@gmail.com', label: 'Email' },
];

export default function Footer() {
  const navigate = useNavigate();

  const goHome = (e) => {
    e.preventDefault();
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-grid">
          <div>
            <a href="/" className="site-footer-brand" onClick={goHome}>mj devx</a>
            <p className="site-footer-tag">
              Full Stack Developer building modern web apps and AI-powered automation solutions.
            </p>
            <div className="ds-socials">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  className="ds-social"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="site-footer-h">Navigation</p>
            <div className="site-footer-links">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="site-footer-h">Let&rsquo;s work</p>
            <p className="site-footer-tag">
              Open to freelance projects and full-time opportunities.
            </p>
            <a className="site-footer-cta" href="mailto:nagaraj1212005@gmail.com">
              Hire me <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="site-footer-bar">
          <span>&copy; 2026 Nagarajan M. Built with React &amp; Vite</span>
          <span>Full Stack Developer &amp; Prompt Engineer</span>
        </div>
      </div>
    </footer>
  );
}

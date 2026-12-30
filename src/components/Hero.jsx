import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import PortraitMesh from './PortraitMesh';
import HomeLocal from './HomeLocal';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero() {
  return (
    <>
      <section id="home" className="ds-hero">
        <div className="ds-hero-vignette" aria-hidden="true" />

        <div className="ds-hero-portrait">
          <PortraitMesh />
        </div>

        <div className="container ds-hero-inner">
          <p className="ds-eyebrow">mj devx &middot; Rameswaram, Tamil Nadu</p>
          <div className="ds-display">Portfolio</div>

          <div className="ds-hero-row">
            <div className="ds-hero-copy">
              <p className="ds-role">Nagarajan M &mdash; Full Stack Developer</p>
              <p className="ds-lede">
                Passionate developer building modern web apps, AI-powered automation
                workflows, and scalable solutions &mdash; with clean design and real-world impact.
              </p>
              <div className="ds-hero-ctas">
                <Link to="/projects" className="ds-pill ds-pill--solid">
                  View work <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <a
                  href="https://wa.me/916379835744"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-pill"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="ds-hero-aside">
              <Link to="/contact" className="ds-pill">Contact</Link>
              <div className="ds-socials">
                <a
                  className="ds-social"
                  href="https://github.com/nagaraj4647"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  className="ds-social"
                  href="https://www.linkedin.com/in/nagarajan-m-9a4115333"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={17} />
                </a>
                <a className="ds-social" href="mailto:nagaraj1212005@gmail.com" aria-label="Email">
                  <Mail size={17} />
                </a>
              </div>
              <p className="ds-meta">Rameswaram<br />Ramanathapuram</p>
            </div>
          </div>
        </div>

        <div className="ds-scrollcue" aria-hidden="true" />
      </section>

      <HomeLocal />
    </>
  );
}

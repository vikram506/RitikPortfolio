import { LINKS } from '../data/portfolio';
import { ArchitectureScene } from './ArchitectureScene';
import {
  ArrowDown,
  ArrowUpRight,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
} from './Icons';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="hero__topline hero-enter" style={{ animationDelay: '40ms' }}>
            <span className="status-pill">
              <i className="live-dot" aria-hidden="true" />
              Open to opportunities
            </span>
            <span className="hero__coords">PUNE, IN · 18.52°N / 73.85°E</span>
          </div>

          <div className="hero__identity hero-enter" style={{ animationDelay: '110ms' }}>
            <p className="hero__name">Ritik Bohra</p>
            <p className="hero__role">
              Backend Developer <span aria-hidden="true">/</span> Software Engineer Specialist
            </p>
          </div>

          <h1 className="hero__title hero-enter" id="hero-title" style={{ animationDelay: '180ms' }}>
            <span className="hero__title-line">Engineering</span>
            <span className="hero__title-line">systems that</span>
            <span className="hero__title-line">
              perform<span className="hero__title-dot">.</span>
            </span>
            <span className="hero__title-sub">
              Building software that <span>scales.</span>
            </span>
          </h1>

          <p className="hero__lede hero-enter" style={{ animationDelay: '250ms' }}>
            I build reliable backend systems, optimize complex data-intensive applications, and
            explore intelligent engineering automation.
          </p>

          <div className="hero__actions hero-enter" style={{ animationDelay: '320ms' }}>
            <a className="btn btn--primary" href="#work">
              Explore my work
              <ArrowDown width={17} height={17} />
            </a>
            <a className="btn btn--outline" href={LINKS.resume} download={LINKS.resumeFilename}>
              <DownloadIcon width={17} height={17} />
              Download resume
            </a>
          </div>

          <div className="hero__links hero-enter" style={{ animationDelay: '390ms' }}>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon width={16} height={16} />
              LinkedIn
              <ArrowUpRight width={13} height={13} />
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon width={16} height={16} />
              GitHub
              <ArrowUpRight width={13} height={13} />
            </a>
            <span className="hero__links-sep" aria-hidden="true" />
            <span className="hero__now">
              Currently at <strong>Dassault Systèmes</strong>
            </span>
          </div>
        </div>

        <div className="hero__visual hero-enter" style={{ animationDelay: '260ms' }}>
          <ArchitectureScene />
        </div>
      </div>

      <div className="container hero__strip">
        <span className="hero__strip-item">
          <i className="live-dot" aria-hidden="true" />
          Software Engineer Specialist @ Dassault Systèmes
        </span>
        <span className="hero__strip-item hero__strip-item--hide">2+ years · Backend systems</span>
        <span className="hero__strip-item hero__strip-item--hide">Pune, Maharashtra · India</span>
        <a className="hero__scroll" href="#impact">
          Scroll to explore
          <ArrowDown width={13} height={13} />
        </a>
      </div>
    </section>
  );
}

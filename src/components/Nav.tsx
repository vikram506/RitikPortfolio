import { useEffect, useState } from 'react';
import { LINKS, NAV_ITEMS } from '../data/portfolio';
import {
  ArrowUpRight,
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
} from './Icons';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (section): section is HTMLElement => section !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-menu-open' : ''}`}>
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label="Ritik Bohra — back to top" onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">
            RB<span>.</span>
          </span>
          <span className="brand__text">
            <strong>Ritik Bohra</strong>
            <small>Engineering Lab</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeSection === item.id ? 'is-active' : undefined}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a
            className="btn btn--small btn--outline header-resume"
            href={LINKS.resume}
            download={LINKS.resumeFilename}
          >
            Resume
            <DownloadIcon width={15} height={15} />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href} onClick={closeMenu}>
              <span className="mobile-menu__index">{item.index}</span>
              <span className="mobile-menu__label">{item.label}</span>
              <ArrowUpRight width={18} height={18} />
            </a>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <a className="btn btn--primary btn--full" href={LINKS.resume} download={LINKS.resumeFilename} onClick={closeMenu}>
            <DownloadIcon />
            Download resume
          </a>
          <div className="mobile-menu__links">
            <a href={`mailto:${LINKS.email}`} onClick={closeMenu}>
              <MailIcon width={16} height={16} /> Email
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              <LinkedInIcon width={16} height={16} /> LinkedIn
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              <GitHubIcon width={16} height={16} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

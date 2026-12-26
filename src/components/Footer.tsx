import { useEffect, useState } from 'react';
import { LINKS, NAV_ITEMS } from '../data/portfolio';
import { ArrowUp, DownloadIcon } from './Icons';

function formatPuneTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

function PuneClock() {
  const [time, setTime] = useState(formatPuneTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatPuneTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  return <span>PUNE / {time} IST</span>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <a className="brand" href="#top" aria-label="Ritik Bohra — back to top">
            <span className="brand__mark" aria-hidden="true">
              RB<span>.</span>
            </span>
            <span className="brand__text">
              <strong>Ritik Bohra</strong>
              <small>Backend Developer · Pune, India</small>
            </span>
          </a>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-footer__meta">
          <span>© 2026 Ritik Bohra</span>
          <PuneClock />
          <a className="site-footer__top" href="#top">
            Back to top <ArrowUp width={14} height={14} />
          </a>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>
          Conceptual system visuals are illustrative and not to scale. Professional details trace to
          Ritik&apos;s resume and verified public profiles.
        </p>
        <div className="site-footer__links">
          <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          <a href={LINKS.resume} download={LINKS.resumeFilename}>
            Resume PDF <DownloadIcon width={13} height={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../data/portfolio';
import { Reveal } from './Reveal';
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from './Icons';

type CopyStatus = 'idle' | 'copied' | 'error';

function legacyCopy(text: string) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  if (!copied) throw new Error('Legacy copy failed');
}

function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const scheduleReset = () => {
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setStatus('idle'), 2600);
  };

  const handleCopy = async () => {
    let nextStatus: CopyStatus = 'idle';

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(LINKS.email);
        nextStatus = 'copied';
      } else {
        legacyCopy(LINKS.email);
        nextStatus = 'copied';
      }
    } catch {
      try {
        legacyCopy(LINKS.email);
        nextStatus = 'copied';
      } catch {
        nextStatus = 'error';
      }
    }

    setStatus(nextStatus);
    scheduleReset();
  };

  return (
    <>
      <button
        type="button"
        className={`btn btn--outline copy-btn ${status === 'copied' ? 'is-copied' : ''} ${
          status === 'error' ? 'is-error' : ''
        }`}
        onClick={handleCopy}
      >
        {status === 'copied' ? (
          <>
            <CheckIcon width={17} height={17} />
            Email copied
          </>
        ) : status === 'error' ? (
          <>
            <CopyIcon width={17} height={17} />
            Copy failed — use email link
          </>
        ) : (
          <>
            <CopyIcon width={17} height={17} />
            Copy email
          </>
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === 'copied'
          ? 'Email address copied to clipboard.'
          : status === 'error'
            ? 'Copy failed. Use the email link to contact Ritik.'
            : ''}
      </span>
    </>
  );
}

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__panel">
          <div className="contact__meta">
            <span className="section-intro__index">06</span>
            <span className="eyebrow">Contact / Start a conversation</span>
            <span className="section-intro__rule" aria-hidden="true" />
          </div>

          <div className="contact__main">
            <h2 id="contact-title">
              Have an interesting <span className="text-blue">engineering challenge?</span>
            </h2>
            <p className="contact__lede">
              Tell me what you are building, what is slowing it down, or where you want the system
              to go. Email is the fastest way to reach me.
            </p>
          </div>

          <div className="contact__actions">
            <a className="btn btn--primary" href={`mailto:${LINKS.email}`}>
              <MailIcon width={17} height={17} />
              Email me
            </a>
            <a
              className="btn btn--outline"
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon width={17} height={17} />
              Connect on LinkedIn
            </a>
            <CopyEmailButton />
            <a className="btn btn--ghost" href={LINKS.resume} download={LINKS.resumeFilename}>
              <DownloadIcon width={17} height={17} />
              Download resume
            </a>
          </div>

          <div className="contact__details">
            <div className="contact-detail">
              <span className="contact-detail__key">
                <MailIcon width={14} height={14} /> EMAIL
              </span>
              <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            </div>
            <div className="contact-detail">
              <span className="contact-detail__key">
                <PhoneIcon width={14} height={14} /> PHONE
              </span>
              <a href={LINKS.phoneHref}>{LINKS.phoneDisplay}</a>
            </div>
            <div className="contact-detail">
              <span className="contact-detail__key">
                <LinkedInIcon width={14} height={14} /> LINKEDIN
              </span>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                {LINKS.linkedinDisplay}
                <ArrowUpRight width={13} height={13} />
              </a>
            </div>
            <div className="contact-detail">
              <span className="contact-detail__key">
                <GitHubIcon width={14} height={14} /> GITHUB
              </span>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                {LINKS.githubDisplay}
                <ArrowUpRight width={13} height={13} />
              </a>
            </div>
          </div>

          <div className="contact__foot">
            <span>
              <i className="live-dot" aria-hidden="true" /> Pune, Maharashtra, India · IST
            </span>
            <span>Open to opportunities</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionIntroProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
}

export function SectionIntro({ index, eyebrow, title, lede }: SectionIntroProps) {
  return (
    <Reveal className="section-intro">
      <div className="section-intro__meta">
        <span className="section-intro__index">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
        <span className="section-intro__rule" aria-hidden="true" />
        <span className="section-intro__code" aria-hidden="true">
          LAB / RB
        </span>
      </div>
      <div className="section-intro__main">
        <h2>{title}</h2>
        {lede ? <p className="section-intro__lede">{lede}</p> : null}
      </div>
    </Reveal>
  );
}

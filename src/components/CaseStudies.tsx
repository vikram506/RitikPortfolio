import type { ComponentType } from 'react';
import { CASE_STUDIES } from '../data/portfolio';
import {
  AgentsVisual,
  MigrationVisual,
  MonitoringVisual,
  OperationsVisual,
  PerformanceVisual,
} from './CaseVisuals';
import { Reveal } from './Reveal';
import { SectionIntro } from './SectionIntro';

const VISUALS: Record<string, ComponentType> = {
  'api-performance': PerformanceVisual,
  'monitoring-platform': MonitoringVisual,
  'service-view': MigrationVisual,
  'ai-automation': AgentsVisual,
  'operations-workflow': OperationsVisual,
};

export function CaseStudies() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionIntro
          index="02"
          eyebrow="Selected work / Five case studies"
          title={
            <span id="work-title">
              Deep work, <span className="text-blue">not just deliverables.</span>
            </span>
          }
          lede="Five engineering problems, each laid out the same way: context, challenge, contribution, approach and outcome. Every visual is an original conceptual illustration."
        />

        <Reveal className="case-index-wrap" delay={80}>
          <div className="case-index">
            <span className="case-index__label">FIELD INDEX / 05 SYSTEMS</span>
            <nav className="case-index__nav" aria-label="Case study index">
              {CASE_STUDIES.map((study) => (
                <a key={study.id} href={`#case-${study.number}`}>
                  <span>{study.number}</span>
                  {study.kicker}
                </a>
              ))}
            </nav>
          </div>
        </Reveal>

        <div className="cases">
          {CASE_STUDIES.map((study) => {
            const Visual = VISUALS[study.id];
            const blocks = [
              { label: 'Problem / Context', text: study.context },
              { label: 'Engineering Challenge', text: study.challenge },
              { label: "Ritik's Contribution", text: study.contribution },
              { label: 'Technical Approach', text: study.approach },
            ];

            return (
              <Reveal key={study.id} className="case-wrap">
                <article
                  className="case"
                  id={`case-${study.number}`}
                  aria-labelledby={`case-title-${study.number}`}
                >
                  <header className="case__header">
                    <div className="case__heading">
                      <div className="case__meta">
                        <span className="case__number">CASE STUDY {study.number}</span>
                        <span className="case__kicker">{study.kicker}</span>
                      </div>
                      <h3 className="case__title" id={`case-title-${study.number}`}>
                        {study.title}
                      </h3>
                    </div>

                    <div className="case__aside">
                      <div className="case__scope">
                        <span>{study.scope}</span>
                        <span>{study.period}</span>
                      </div>
                      <p className="case__abstract">{study.abstract}</p>
                    </div>
                  </header>

                  {Visual ? (
                    <div className="case__visual">
                      <Visual />
                    </div>
                  ) : null}

                  <p className="case__caption">
                    <span>FIG. {study.number}</span>
                    {study.visualCaption}
                  </p>

                  <div className="case__details">
                    <div className="case__grid">
                      {blocks.map((block, index) => (
                        <div className="case-block" key={block.label}>
                          <span className="case-block__label">
                            <i aria-hidden="true">{`0${index + 1}`}</i>
                            {block.label}
                          </span>
                          <p>{block.text}</p>
                        </div>
                      ))}
                    </div>

                    {study.collaboration ? (
                      <div className="case-collab">
                        <div>
                          <span className="case-collab__label">COLLABORATION</span>
                          <p>{study.collaboration.team}</p>
                        </div>
                        <div>
                          <span className="case-collab__label">RITIK&apos;S SCOPE</span>
                          <p>{study.collaboration.individual}</p>
                        </div>
                      </div>
                    ) : null}

                    <div className="case__strip">
                      <div className="case-stack">
                        <span className="case-block__label">
                          <i aria-hidden="true">ST</i>
                          Technology stack
                        </span>
                        <ul className="tag-list" aria-label="Technology stack">
                          {study.stack.map((tech) => (
                            <li key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="case-outcome">
                        <span className="case-block__label">
                          <i aria-hidden="true">05</i>
                          Outcome / Impact
                        </span>
                        <p>{study.outcome}</p>
                        <p className="case-outcome__note">{study.outcomeNote}</p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

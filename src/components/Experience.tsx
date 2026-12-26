import type { ExperienceEntry } from '../data/portfolio';
import { EXPERIENCE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { Reveal, revealDelay } from './Reveal';
import { SectionIntro } from './SectionIntro';

function TimelineItem({ entry, index }: { entry: ExperienceEntry; index: number }) {
  const { ref, inView } = useInView<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className={`timeline__item reveal ${inView ? 'is-inview' : ''}`}
      style={revealDelay(index * 55)}
    >
      <span className="timeline__marker" aria-hidden="true">
        <span />
      </span>
      <div className="timeline__content">
        <div className="timeline__meta">
          <span className="timeline__id">{entry.id}</span>
          <span className="timeline__phase">{entry.phase}</span>
        </div>
        <h3>{entry.title}</h3>
        <p>{entry.summary}</p>
        <div className="timeline__foot">
          <ul className="tag-list" aria-label="Technologies">
            {entry.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <span className="timeline__signal">{entry.signal}</span>
        </div>
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionIntro
          index="03"
          eyebrow="Experience"
          title={
            <span id="experience-title">
              2+ years of <span className="text-blue">shipping systems.</span>
            </span>
          }
          lede="At Dassault Systèmes, Ritik works across performance, event-driven services, security, full-stack delivery and AI-assisted engineering."
        />

        <div className="experience__layout">
          <Reveal className="role-card-wrap">
            <aside className="role-card" aria-label="Current role">
              <div className="role-card__top">
                <span className="mono">CURRENT ROLE</span>
                <span className="status-pill status-pill--small">
                  <i className="live-dot" aria-hidden="true" /> Present
                </span>
              </div>

              <div className="role-card__monogram" aria-hidden="true">
                DS
              </div>

              <h3>
                Dassault Systèmes <span>Pvt. Ltd.</span>
              </h3>
              <p className="role-card__role">Software Engineer Specialist</p>

              <dl className="role-card__meta">
                <div>
                  <dt>Location</dt>
                  <dd>Pune, Maharashtra</dd>
                </div>
                <div>
                  <dt>Tenure</dt>
                  <dd>January 2024 – Present</dd>
                </div>
                <div>
                  <dt>Experience</dt>
                  <dd>2+ years</dd>
                </div>
              </dl>

              <div className="role-card__tags" aria-label="Core technologies">
                <span>Java 17</span>
                <span>Spring Boot</span>
                <span>Apache Kafka</span>
                <span>Oracle SQL</span>
              </div>
            </aside>
          </Reveal>

          <ol className="timeline">
            {EXPERIENCE.map((entry, index) => (
              <TimelineItem key={entry.id} entry={entry} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

import { useInView } from '../hooks/useInView';
import { Reveal } from './Reveal';
import { SectionIntro } from './SectionIntro';

function EducationCard() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div
      ref={ref}
      className={`recognition-card education-card reveal ${inView ? 'is-inview' : ''}`}
    >
      <div className="recognition-card__head">
        <span className="mono">B / EDUCATION</span>
        <span className="recognition-card__tag">2020 — 2024</span>
      </div>

      <div className="education__body">
        <div className="education__copy">
          <p className="education__uni">MIT ADT University, Pune</p>
          <h3>B.Tech in Computer Science and Engineering</h3>
          <p className="education__spec">
            Specialization <strong>Artificial Intelligence</strong>
          </p>
          <div className="education__meta">
            <span>PUNE, MAHARASHTRA</span>
            <span>2020 — 2024</span>
          </div>
        </div>

        <div className="cgpa-gauge" role="img" aria-label="CGPA 8.53 out of 10">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="cgpa-gauge__track" cx="60" cy="60" r="50" pathLength="100" />
            <circle
              className="cgpa-gauge__value"
              cx="60"
              cy="60"
              r="50"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={inView ? 14.7 : 100}
            />
          </svg>
          <div className="cgpa-gauge__center">
            <strong>8.53</strong>
            <span>/ 10</span>
            <small>CGPA</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Recognition() {
  return (
    <section className="section recognition" id="recognition" aria-labelledby="recognition-title">
      <div className="container">
        <SectionIntro
          index="05"
          eyebrow="Recognition & Education"
          title={
            <span id="recognition-title">
              Recognised for impact. <span className="text-blue">Trained for depth.</span>
            </span>
          }
          lede="Two quarters of recognition at Dassault Systèmes, and a Computer Science foundation with an Artificial Intelligence specialization."
        />

        <div className="recognition__grid">
          <Reveal className="award-card-wrap">
            <div className="recognition-card award-card">
              <div className="recognition-card__head">
                <span className="mono">A / RECOGNITION</span>
                <span className="recognition-card__tag recognition-card__tag--accent">
                  RECEIVED 2×
                </span>
              </div>

              <div className="award__body">
                <p className="award__org">Dassault Systèmes</p>
                <h3>Outstanding Contributor Award</h3>
                <p className="award__desc">
                  Recognised twice for outstanding contribution at Dassault Systèmes.
                </p>

                <div className="award__plates">
                  <div className="award-plate">
                    <span>RECOGNITION 01</span>
                    <strong>
                      Q3 <small>2024</small>
                    </strong>
                    <i aria-hidden="true" />
                  </div>
                  <div className="award__times" aria-hidden="true">
                    ×2
                  </div>
                  <div className="award-plate">
                    <span>RECOGNITION 02</span>
                    <strong>
                      Q1 <small>2026</small>
                    </strong>
                    <i aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="award__watermark" aria-hidden="true">
                2×
              </div>
            </div>
          </Reveal>

          <EducationCard />
        </div>
      </div>
    </section>
  );
}

import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';
import { Reveal } from './Reveal';
import { SectionIntro } from './SectionIntro';

export function Metrics() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2, rootMargin: '0px 0px -8% 0px' });

  const records = useCountUp(1.5, inView, { duration: 1600, decimals: 1 });
  const beforeA = useCountUp(60, inView, { duration: 1500 });
  const beforeB = useCountUp(120, inView, { duration: 1500 });
  const after = useCountUp(2, inView, { duration: 900, delay: 700 });
  const filtering = useCountUp(93, inView, { duration: 1700 });
  const automation = useCountUp(80, inView, { duration: 1700 });
  const agents = useCountUp(7, inView, { duration: 1300 });

  return (
    <section className="section metrics" id="impact" aria-labelledby="impact-title">
      <div className="container">
        <SectionIntro
          index="01"
          eyebrow="Measured impact"
          title={
            <span id="impact-title">
              Work that moved the <span className="text-blue">numbers.</span>
            </span>
          }
          lede="Five verified signals from Ritik's engineering work. Each metric keeps the scope stated in the resume."
        />

        <div ref={ref} className="metrics__grid">
          <Reveal className="metric-card metric-card--records">
            <div className="metric-card__top">
              <span className="metric-card__index">M.01 / SCALE</span>
              <div className="metric-viz metric-viz--records" aria-hidden="true">
                {Array.from({ length: 40 }, (_, index) => (
                  <i
                    key={index}
                    className={index % 9 === 0 || index % 14 === 0 ? 'is-hot' : undefined}
                  />
                ))}
              </div>
            </div>
            <div className="metric-card__value" aria-label="1.5 million records">
              <span aria-hidden="true">
                {records}
                <span className="metric-card__unit">M</span>
              </span>
            </div>
            <div className="metric-card__label">Records</div>
            <p className="metric-card__desc">The scale of data involved in the API optimization work.</p>
          </Reveal>

          <Reveal className="metric-card metric-card--latency" delay={70}>
            <div className="metric-card__top">
              <span className="metric-card__index">M.02 / LATENCY</span>
              <div className="metric-viz metric-viz--latency" aria-hidden="true">
                <i />
                <i />
              </div>
            </div>
            <div
              className="metric-card__value metric-card__value--latency"
              aria-label="API response time improved from 60 to 120 seconds to under 2 seconds"
            >
              <span className="metric-latency__before" aria-hidden="true">
                {beforeA}–{beforeB}s
              </span>
              <span className="metric-latency__arrow" aria-hidden="true">
                →
              </span>
              <span className="metric-latency__after" aria-hidden="true">
                Under {after}s
              </span>
            </div>
            <div className="metric-card__label">API response time</div>
            <p className="metric-card__desc">
              In-memory scanning replaced with indexed Oracle queries and batch processing.
            </p>
          </Reveal>

          <Reveal className="metric-card metric-card--filtering" delay={110}>
            <div className="metric-card__top">
              <span className="metric-card__index">M.03 / FILTERING</span>
              <div className="metric-viz metric-viz--bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="metric-card__value" aria-label="93 percent latency reduction through dynamic filtering">
              <span aria-hidden="true">
                {filtering}
                <span className="metric-card__unit">%</span>
              </span>
            </div>
            <div className="metric-card__label">Latency reduction</div>
            <p className="metric-card__desc">
              Through dynamic filtering built with Spring Data JPA Specifications.
            </p>
          </Reveal>

          <Reveal className="metric-card metric-card--automation" delay={150}>
            <div className="metric-card__top">
              <span className="metric-card__index">M.04 / AUTOMATION</span>
              <div className="metric-viz metric-viz--merge" aria-hidden="true">
                {Array.from({ length: 10 }, (_, index) => (
                  <i key={index} className={index < 8 ? 'is-hot' : undefined} />
                ))}
              </div>
            </div>
            <div
              className="metric-card__value"
              aria-label="Approximately 80 percent of merge requests merged without rework"
            >
              <span aria-hidden="true">
                <span className="metric-card__prefix">~</span>
                {automation}
                <span className="metric-card__unit">%</span>
              </span>
            </div>
            <div className="metric-card__label">Merge requests merged without rework</div>
            <p className="metric-card__desc">
              In the AI automation workflow, across four microservice repositories.
            </p>
          </Reveal>

          <Reveal className="metric-card metric-card--agents" delay={190}>
            <div className="metric-card__top">
              <span className="metric-card__index">M.05 / AGENTS</span>
              <div className="metric-viz metric-viz--agents" aria-hidden="true">
                {Array.from({ length: 7 }, (_, index) => (
                  <i key={index} />
                ))}
              </div>
            </div>
            <div
              className="metric-card__value"
              aria-label="7 AI agents in a co-developed software engineering automation framework"
            >
              <span aria-hidden="true">{agents}</span>
            </div>
            <div className="metric-card__label">AI Agents</div>
            <p className="metric-card__desc">Co-developed software engineering automation framework.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

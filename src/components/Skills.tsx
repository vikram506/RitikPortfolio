import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionIntro } from './SectionIntro';
import { SkillsScene } from './SkillsScene';

export function Skills() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = SKILL_GROUPS.length;
    let next: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % total;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + total) % total;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = total - 1;

    if (next !== null) {
      event.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  const group = SKILL_GROUPS[active];

  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionIntro
          index="04"
          eyebrow="Technical stack / Interactive map"
          title={
            <span id="skills-title">
              The toolkit behind <span className="text-cyan">the systems.</span>
            </span>
          }
          lede="Seven capability clusters. Select a cluster to filter the list and light up its orbit in the 3D map."
        />

        <div className="skills__layout">
          <Reveal className="skills__visual">
            <SkillsScene active={active} onSelect={setActive} />
          </Reveal>

          <Reveal className="skills__panel" delay={100}>
            <div className="skill-tabs" role="tablist" aria-label="Skill clusters">
              {SKILL_GROUPS.map((item, index) => (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`skill-tab-${item.id}`}
                  aria-selected={index === active}
                  aria-controls="skill-panel"
                  tabIndex={index === active ? 0 : -1}
                  className={`skill-tab ${index === active ? 'is-active' : ''}`}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span className="skill-tab__code">{item.code}</span>
                  <span className="skill-tab__label">{item.label}</span>
                  <span className="skill-tab__count">{item.skills.length}</span>
                </button>
              ))}
            </div>

            <div
              id="skill-panel"
              role="tabpanel"
              aria-labelledby={`skill-tab-${group.id}`}
              className="skill-detail"
              key={group.id}
            >
              <div className="skill-detail__head">
                <span className="mono">CLUSTER {group.code} / 07</span>
                <h3>{group.label}</h3>
                <p>{group.tagline}</p>
              </div>

              <ul className="skill-chips" aria-label={`${group.label} skills`}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>

              <div className="skill-detail__foot">
                <span>{group.skills.length} CAPABILITIES</span>
                <span>EVIDENCE OVER PERCENTAGES</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

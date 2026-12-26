import { useEffect, useRef, useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { createSkillsEngine, type SkillsEngine } from '../three/skillsScene';

interface SkillsSceneProps {
  active: number;
  onSelect: (index: number) => void;
}

export function SkillsScene({ active, onSelect }: SkillsSceneProps) {
  const [failed, setFailed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<SkillsEngine | null>(null);
  const activeRef = useRef(active);
  const onSelectRef = useRef(onSelect);
  const reducedMotion = useReducedMotion();

  activeRef.current = active;
  onSelectRef.current = onSelect;

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    engineRef.current = null;
    setFailed(false);
    let engine: SkillsEngine | null = null;

    try {
      engine = createSkillsEngine({
        container,
        groups: SKILL_GROUPS,
        initialActive: activeRef.current,
        reducedMotion,
        onSelect: (index) => onSelectRef.current(index),
      });
      engineRef.current = engine;
    } catch (error) {
      console.error('Unable to start the 3D skills map.', error);
      setFailed(true);
    }

    return () => {
      engine?.dispose();
      engineRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    engineRef.current?.setActive(active);
  }, [active]);

  const group = SKILL_GROUPS[active];
  const totalSkills = SKILL_GROUPS.reduce((total, item) => total + item.skills.length, 0);

  return (
    <div ref={stageRef} className={`skills-stage ${failed ? 'is-fallback' : ''}`}>
      {!failed ? (
        <>
          <div className="skills-canvas-host" aria-hidden="true" />

          <div className="skills-stage__top">
            <span>
              <i className="live-dot" aria-hidden="true" /> CAPABILITY CORE
            </span>
            <span>
              {totalSkills} NODES / 07 ORBITS
            </span>
          </div>

          <div className="skills-stage__hint">HOVER OR CLICK A NODE TO SWITCH CLUSTER</div>

          <div className="skills-stage__active">
            <span>ACTIVE CLUSTER</span>
            <strong>
              {group.code} / {group.label}
            </strong>
          </div>
        </>
      ) : (
        <div
          className="skills-fallback"
          role="img"
          aria-label={`Capability map with seven skill clusters. Active cluster: ${group.label}.`}
        >
          <div className="skills-stage__top">
            <span>
              <i className="live-dot" aria-hidden="true" /> CAPABILITY CORE
            </span>
            <span>STATIC VIEW</span>
          </div>

          <svg className="skills-fallback__svg" viewBox="0 0 400 400" aria-hidden="true">
            {SKILL_GROUPS.map((item, index) => (
              <ellipse
                key={item.id}
                cx="200"
                cy="200"
                rx={68 + index * 17}
                ry={28 + index * 12}
                transform={`rotate(${index * 24 + 8} 200 200)`}
                fill="none"
                stroke={item.color}
                strokeOpacity={index === active ? 0.85 : 0.18}
                strokeWidth={index === active ? 1.6 : 1}
                strokeDasharray="4 7"
              />
            ))}
            {SKILL_GROUPS.map((item, index) => {
              const angle = (index / SKILL_GROUPS.length) * Math.PI * 2 - Math.PI / 2;
              const radius = 108 + (index % 3) * 18;
              return (
                <circle
                  key={item.id}
                  cx={200 + Math.cos(angle) * radius}
                  cy={200 + Math.sin(angle) * radius}
                  r={index === active ? 8 : 5}
                  fill={item.color}
                  fillOpacity={index === active ? 1 : 0.32}
                />
              );
            })}
            <circle cx="200" cy="200" r="42" fill="#0b1522" stroke="#4d8dff" strokeOpacity="0.55" />
          </svg>

          <div className="skills-fallback__core" aria-hidden="true">
            <strong>{totalSkills}</strong>
            <span>NODES</span>
          </div>
          <p className="skills-fallback__note">
            The interactive 3D map needs WebGL. Use the cluster tabs to explore all {totalSkills}{' '}
            capabilities.
          </p>
        </div>
      )}
    </div>
  );
}

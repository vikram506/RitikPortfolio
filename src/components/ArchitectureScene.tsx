import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ARCH_NODES } from '../data/architecture';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { createArchitectureEngine, type ArchitectureEngine } from '../three/architectureScene';

export function ArchitectureScene() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ArchitectureEngine | null>(null);
  const activeRef = useRef(active);
  const reducedMotion = useReducedMotion();

  activeRef.current = active;

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    engineRef.current = null;
    setFailed(false);
    let engine: ArchitectureEngine | null = null;

    try {
      engine = createArchitectureEngine({
        container,
        nodes: ARCH_NODES,
        initialActive: activeRef.current,
        reducedMotion,
        onHover: (index) => setHovered(index),
        onSelect: (index) => setActive(index),
      });
      engineRef.current = engine;
    } catch (error) {
      console.error('Unable to start the 3D architecture view.', error);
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

  useEffect(() => {
    engineRef.current?.setHovered(hovered);
  }, [hovered]);

  const focusNodeButton = (index: number) => {
    const buttons = stageRef.current?.querySelectorAll<HTMLButtonElement>('[data-node-label]');
    buttons?.[index]?.focus();
  };

  const handleLabelKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = ARCH_NODES.length;
    let next: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % total;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + total) % total;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = total - 1;

    if (next !== null) {
      event.preventDefault();
      setActive(next);
      setHovered(next);
      focusNodeButton(next);
    }
  };

  const activeNode = ARCH_NODES[active];

  return (
    <figure className="arch-figure">
      <p className="sr-only">
        Conceptual backend flow: Java, then Spring Boot, REST APIs, Kafka, Database and Cloud
        Infrastructure. This is an illustrative technology map, not a Dassault Systèmes architecture.
      </p>

      <div ref={stageRef} className={`arch-stage ${failed ? 'is-fallback' : ''}`}>
        {!failed ? (
          <>
            <div className="arch-canvas-host" aria-hidden="true" />

            <div className="arch-topline">
              <span className="arch-topline__tag">
                <i className="live-dot" aria-hidden="true" /> SYSTEM MAP / REQUEST PATH
              </span>
              <span className="arch-topline__hint">DRAG TO ORBIT</span>
            </div>

            <div className="arch-labels" role="group" aria-label="Technology path nodes">
              {ARCH_NODES.map((node, index) => (
                <button
                  key={node.id}
                  type="button"
                  data-node-label
                  className={`node-label ${active === index ? 'is-active' : ''} ${
                    hovered === index ? 'is-hover' : ''
                  }`}
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  onPointerEnter={() => setHovered(index)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(index)}
                  onBlur={() => setHovered(null)}
                  onKeyDown={(event) => handleLabelKeyDown(event, index)}
                >
                  <span className="node-label__idx">{node.index}</span>
                  <span className="node-label__name">{node.name}</span>
                </button>
              ))}
            </div>

            <div className="arch-panel">
              <div className="arch-panel__head">
                <span>
                  <i className="live-dot" aria-hidden="true" /> ACTIVE NODE
                </span>
                <span>STATUS / NOMINAL</span>
              </div>
              <div className="arch-panel__body">
                <div>
                  <span className="arch-panel__key">NODE</span>
                  <strong>
                    {activeNode.index} / {activeNode.name}
                  </strong>
                </div>
                <div>
                  <span className="arch-panel__key">ROLE</span>
                  <strong>{activeNode.role}</strong>
                </div>
                <div className="arch-panel__note">
                  <span className="arch-panel__key">NOTE</span>
                  <span className="arch-panel__detail">{activeNode.detail}</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div
            className="arch-fallback"
            role="img"
            aria-label="Illustrative backend path: Java, Spring Boot, REST APIs, Kafka, Database, Cloud Infrastructure"
          >
            <div className="arch-topline">
              <span className="arch-topline__tag">
                <i className="live-dot" aria-hidden="true" /> SYSTEM MAP / REQUEST PATH
              </span>
              <span className="arch-topline__hint">STATIC VIEW</span>
            </div>
            <ol className="arch-fallback__flow">
              {ARCH_NODES.map((node) => (
                <li key={node.id}>
                  <span>{node.index}</span>
                  <strong>{node.name}</strong>
                  <small>{node.role}</small>
                </li>
              ))}
            </ol>
            <p className="arch-fallback__note">
              The interactive 3D view needs WebGL. This static map shows the same technology flow.
            </p>
          </div>
        )}
      </div>

      <figcaption className="arch-caption">
        <span>FIG. 01 — Illustrative technology map.</span>
        <span>Not a Dassault Systèmes architecture. Not to scale.</span>
      </figcaption>
    </figure>
  );
}

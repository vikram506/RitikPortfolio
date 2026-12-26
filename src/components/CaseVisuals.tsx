import { Fragment, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PauseIcon, PlayIcon, ReplayIcon } from './Icons';

/* -------------------------------------------------------------------------- */
/* 01 — API performance                                                       */
/* -------------------------------------------------------------------------- */

export function PerformanceVisual() {
  const [runId, setRunId] = useState(0);
  const [running, setRunning] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.25 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    setRunning(false);
    const timer = window.setTimeout(() => setRunning(true), reducedMotion ? 0 : 90);
    return () => window.clearTimeout(timer);
  }, [inView, reducedMotion, runId]);

  const active = reducedMotion ? inView : running;

  return (
    <div ref={ref} className={`viz-card perf-visual ${active ? 'is-running' : ''}`}>
      <div className="viz-head">
        <div className="viz-head__title">
          <i className="viz-dot" aria-hidden="true" />
          <span>LATENCY PROFILE / API</span>
        </div>
        <button type="button" className="viz-btn" onClick={() => setRunId((value) => value + 1)}>
          <ReplayIcon width={14} height={14} />
          Replay trace
        </button>
      </div>

      <div className="perf-compare">
        <div className="perf-row perf-row--before">
          <div className="perf-row__top">
            <span className="perf-row__tag">Before</span>
            <strong>60–120s</strong>
          </div>
          <div className="perf-row__track" aria-hidden="true">
            <div className="perf-row__bar" />
          </div>
          <p className="perf-row__caption">In-memory scanning across 1.5M records</p>
        </div>

        <div className="perf-row perf-row--after">
          <div className="perf-row__top">
            <span className="perf-row__tag">After</span>
            <strong>Under 2s</strong>
          </div>
          <div className="perf-row__track" aria-hidden="true">
            <div className="perf-row__bar" />
          </div>
          <p className="perf-row__caption">Indexed Oracle queries + batch processing</p>
        </div>
      </div>

      <div className="perf-pipeline">
        <div className="perf-lane">
          <div className="perf-lane__title">
            <span>PATH 01</span> In-memory scan
          </div>
          <div className="perf-flow">
            <span className="perf-node">1.5M records</span>
            <span className="perf-link" aria-hidden="true">
              <i />
            </span>
            <span className="perf-node">In-memory scan</span>
            <span className="perf-link" aria-hidden="true">
              <i />
            </span>
            <span className="perf-node perf-node--slow">Response 60–120s</span>
          </div>
        </div>

        <div className="perf-lane perf-lane--after">
          <div className="perf-lane__title">
            <span>PATH 02</span> Indexed + batched
          </div>
          <div className="perf-flow">
            <span className="perf-node">1.5M records</span>
            <span className="perf-link" aria-hidden="true">
              <i />
            </span>
            <span className="perf-node">Indexed Oracle query</span>
            <span className="perf-link" aria-hidden="true">
              <i />
            </span>
            <span className="perf-node">Batch processing</span>
            <span className="perf-link" aria-hidden="true">
              <i />
            </span>
            <span className="perf-node perf-node--fast">Response &lt;2s</span>
          </div>
        </div>
      </div>

      <div className="viz-foot">
        <span>DATASET / 1.5M RECORDS</span>
        <span>RELATED WIN / 93% LATENCY REDUCTION</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02 — Event-driven monitoring                                               */
/* -------------------------------------------------------------------------- */

const FLOW_STAGES = [
  {
    id: '01',
    label: 'Monitoring sources',
    sub: 'Events raised',
    trace: 'Event raised at a monitoring source.',
  },
  {
    id: '02',
    label: 'Apache Kafka',
    sub: 'Event pipeline',
    trace: 'Event enters the Kafka pipeline.',
  },
  {
    id: '03',
    label: 'Alert service',
    sub: 'Java 17 · Spring Boot',
    trace: 'Spring Boot alert service picks up the event.',
  },
  {
    id: '04',
    label: 'Alert processing',
    sub: 'Real-time handling',
    trace: 'Alert is processed in real time.',
  },
  {
    id: '05',
    label: 'Alert output',
    sub: 'Actionable alert',
    trace: 'Alert output is produced.',
  },
];

export function MonitoringVisual() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(true);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setStage(FLOW_STAGES.length - 1);
      return;
    }
    if (!inView || !playing) return;

    const timer = window.setInterval(() => {
      setStage((value) => (value >= FLOW_STAGES.length - 1 ? 0 : value + 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [inView, playing, reducedMotion]);

  return (
    <div ref={ref} className="viz-card flow-visual">
      <div className="viz-head">
        <div className="viz-head__title">
          <i className="viz-dot" aria-hidden="true" />
          <span>EVENT FLOW / ALERT PIPELINE</span>
        </div>
        {!reducedMotion ? (
          <button type="button" className="viz-btn" onClick={() => setPlaying((value) => !value)}>
            {playing ? (
              <>
                <PauseIcon width={14} height={14} />
                Pause flow
              </>
            ) : (
              <>
                <PlayIcon width={14} height={14} />
                Resume flow
              </>
            )}
          </button>
        ) : (
          <span className="viz-static-tag">STATIC TRACE</span>
        )}
      </div>

      <div className="flow-track">
        {FLOW_STAGES.map((item, index) => (
          <Fragment key={item.id}>
            <div
              className={`flow-node ${index === stage ? 'is-active' : ''} ${
                index < stage ? 'is-done' : ''
              }`}
            >
              <div className="flow-node__top">
                <span className="flow-node__tag">{item.id}</span>
                <i className="flow-node__led" aria-hidden="true" />
              </div>
              <strong>{item.label}</strong>
              <small>{item.sub}</small>
            </div>
            {index < FLOW_STAGES.length - 1 ? (
              <div
                className={`flow-link ${index === stage ? 'is-flowing' : ''} ${
                  index < stage ? 'is-done' : ''
                }`}
                aria-hidden="true"
              >
                <span />
              </div>
            ) : null}
          </Fragment>
        ))}
      </div>

      <div className="flow-console">
        <div className="flow-console__dots" aria-hidden="true">
          {FLOW_STAGES.map((item, index) => (
            <i
              key={item.id}
              className={index === stage ? 'is-active' : index < stage ? 'is-done' : undefined}
            />
          ))}
        </div>
        <p>
          <span>TRACE</span>
          {FLOW_STAGES[stage].trace}
        </p>
        <span className="flow-console__count">
          0{stage + 1} / 0{FLOW_STAGES.length}
        </span>
      </div>

      <div className="viz-foot">
        <span>ILLUSTRATIVE EVENT FLOW</span>
        <span>NOT A PRODUCTION ARCHITECTURE</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03 — Service View migration                                                */
/* -------------------------------------------------------------------------- */

const MIGRATION_STAGES = [
  {
    id: '00',
    short: 'Legacy app',
    tag: 'BEFORE',
    title: 'Legacy TypeScript React app',
    description:
      'Cluttered codebase, built over 3–4 months, with no common components.',
  },
  {
    id: '01',
    short: 'Architecture',
    tag: 'DESIGN',
    title: 'Architecture refactoring',
    description: 'A clean target architecture for the new JavaScript React codebase.',
  },
  {
    id: '02',
    short: 'Components',
    tag: 'BUILD',
    title: 'Reusable components',
    description: 'Common building blocks designed around the new architecture.',
  },
  {
    id: '03',
    short: 'Clean codebase',
    tag: 'DELIVERED',
    title: 'Clean JavaScript React codebase',
    description:
      'Coding standards and AI guardrails in place. Migration completed in one week.',
  },
];

export function MigrationVisual() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || !playing || reducedMotion) return;

    const timer = window.setTimeout(() => {
      setActive((value) => (value + 1) % MIGRATION_STAGES.length);
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [active, inView, playing, reducedMotion]);

  const stage = MIGRATION_STAGES[active];
  const railStyle = {
    '--progress': `${(active / (MIGRATION_STAGES.length - 1)) * 100}%`,
  } as CSSProperties;

  return (
    <div ref={ref} className="viz-card migration-visual">
      <div className="viz-head">
        <div className="viz-head__title">
          <i className="viz-dot" aria-hidden="true" />
          <span>REBUILD SEQUENCE / SERVICE VIEW</span>
        </div>
        {!reducedMotion ? (
          <button type="button" className="viz-btn" onClick={() => setPlaying((value) => !value)}>
            {playing ? (
              <>
                <PauseIcon width={14} height={14} />
                Pause tour
              </>
            ) : (
              <>
                <PlayIcon width={14} height={14} />
                Play tour
              </>
            )}
          </button>
        ) : (
          <span className="viz-static-tag">STATIC TRACE</span>
        )}
      </div>

      <div className="migration-facts">
        <div className="migration-fact">
          <span className="migration-fact__label">ORIGINAL BUILD</span>
          <strong>
            3–4 <small>months</small>
          </strong>
          <p>TypeScript React · no common components</p>
        </div>
        <div className="migration-fact__arrow" aria-hidden="true">
          →
        </div>
        <div className="migration-fact migration-fact--accent">
          <span className="migration-fact__label">SINGLE-HANDED MIGRATION</span>
          <strong>
            1 <small>week</small>
          </strong>
          <p>Clean JavaScript React codebase</p>
        </div>
      </div>

      <div className="migration-rail" style={railStyle}>
        {MIGRATION_STAGES.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`migration-step ${index === active ? 'is-active' : ''} ${
              index < active ? 'is-done' : ''
            }`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            <span className="migration-step__dot">{item.id}</span>
            <strong>{item.short}</strong>
          </button>
        ))}
      </div>

      <div className="migration-detail">
        <span className="migration-detail__tag">{stage.tag}</span>
        <h4>{stage.title}</h4>
        <p>{stage.description}</p>
      </div>

      <div className="viz-foot">
        <span>MIGRATION / ONE WEEK</span>
        <span>OWNERSHIP / ARCHITECTURE → GUARDRAILS</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04 — Multi-agent workflow                                                  */
/* -------------------------------------------------------------------------- */

const AGENT_STAGES = [
  { id: 'A1', label: 'Requirements analysis' },
  { id: 'A2', label: 'Implementation' },
  { id: 'A3', label: 'Code review' },
  { id: 'A4', label: 'Unit testing' },
  { id: 'A5', label: 'Bug fixes' },
  { id: 'A6', label: 'Root cause analysis' },
  { id: 'A7', label: 'Test reporting' },
];

export function AgentsVisual() {
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);
  const reducedMotion = useReducedMotion();

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current = [];
    },
    [],
  );

  const runWorkflow = () => {
    clearTimers();

    if (reducedMotion) {
      setStep(8);
      setRunning(false);
      return;
    }

    setStep(-1);
    setRunning(true);

    for (let nextStep = 0; nextStep <= 8; nextStep += 1) {
      const timer = window.setTimeout(() => {
        setStep(nextStep);
        if (nextStep === 8) setRunning(false);
      }, 500 * (nextStep + 1));
      timers.current.push(timer);
    }
  };

  let status = 'Idle — run the workflow to trace the seven-agent loop.';
  if (running) {
    if (step < 0) status = 'Starting illustrative workflow…';
    else if (step < AGENT_STAGES.length) {
      status = `Agent ${AGENT_STAGES[step].id} — ${AGENT_STAGES[step].label}.`;
    } else {
      status = 'Human-in-the-loop approval gate.';
    }
  } else if (step === 8) {
    status = 'Illustrative run complete. Approved changes would flow to GitLab and Jenkins.';
  }

  return (
    <div className="viz-card agents-visual">
      <div className="viz-head">
        <div className="viz-head__title">
          <i className="viz-dot" aria-hidden="true" />
          <span>AGENT LOOP / ILLUSTRATIVE RUN</span>
        </div>
        <button
          type="button"
          className="viz-btn viz-btn--primary"
          onClick={runWorkflow}
          disabled={running}
          aria-busy={running}
        >
          {running ? (
            'Running…'
          ) : (
            <>
              <PlayIcon width={13} height={13} />
              {step === 8 ? 'Run again' : 'Run workflow'}
            </>
          )}
        </button>
      </div>

      <div className="agent-grid" aria-label="Seven automation capabilities">
        {AGENT_STAGES.map((agent, index) => (
          <div
            key={agent.id}
            className={`agent-node ${step === index ? 'is-active' : ''} ${
              step > index ? 'is-done' : ''
            }`}
          >
            <div className="agent-node__top">
              <span>{agent.id}</span>
              <i aria-hidden="true" />
            </div>
            <strong>{agent.label}</strong>
            <small>
              {step > index ? 'Complete' : step === index ? 'Active' : step === -1 ? 'Standby' : 'Queued'}
            </small>
          </div>
        ))}
      </div>

      <div className="agent-status">
        <span className="agent-status__key">RUN STATUS</span>
        <p>{status}</p>
      </div>

      <div className="agent-bottom">
        <div className="agent-integrations">
          <div className="integration-chip">
            <span>MCP</span>
            <strong>GitLab</strong>
          </div>
          <div className="integration-chip">
            <span>MCP</span>
            <strong>Jenkins</strong>
          </div>
        </div>

        <div
          className={`agent-gate ${step >= 7 ? 'is-active' : ''} ${step === 8 ? 'is-done' : ''}`}
        >
          <span className="agent-gate__icon" aria-hidden="true">
            H
          </span>
          <div>
            <strong>Human-in-the-loop approval</strong>
            <small>
              {step === 8
                ? 'Approval checked in this illustrative run'
                : step === 7
                  ? 'Awaiting approval before merge'
                  : 'Approval controls changes before merge'}
            </small>
          </div>
        </div>

        <div className={`agent-result ${step === 8 ? 'is-active' : ''}`}>
          <span className="agent-result__label">VERIFIED OUTCOME</span>
          <strong>~80%</strong>
          <small>of merge requests merged without rework</small>
        </div>
      </div>

      <p className="viz-note">
        Illustrative mapping of seven automation capabilities named in the resume. Agent boundaries
        and exact stage order are not specified in the source.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05 — Operations Workflow Engine                                            */
/* -------------------------------------------------------------------------- */

export function OperationsVisual() {
  return (
    <div className="viz-card ops-visual">
      <div className="viz-head">
        <div className="viz-head__title">
          <i className="viz-dot" aria-hidden="true" />
          <span>DEPLOYMENT BLUEPRINT / OPERATIONS WORKFLOW ENGINE</span>
        </div>
        <span className="viz-static-tag">AUG — NOV 2025</span>
      </div>

      <div
        className="ops-blueprint"
        role="img"
        aria-label="Conceptual deployment blueprint: Spring Boot REST APIs protected by JWT authentication and role-based access control, with PostgreSQL, packaged in Docker and deployed on DigitalOcean."
      >
        <span className="ops-coordinate ops-coordinate--tl" aria-hidden="true">
          X:08.25
        </span>
        <span className="ops-coordinate ops-coordinate--tr" aria-hidden="true">
          Y:11.25
        </span>

        <div className="ops-docker">
          <span className="ops-docker__tag">DOCKER CONTAINER</span>

          <div className="ops-node ops-node--api">
            <span className="ops-node__label">API LAYER</span>
            <strong>Spring Boot REST APIs</strong>
            <small>Operations workflow endpoints</small>
          </div>

          <div className="ops-branch" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="ops-pair">
            <div className="ops-node">
              <span className="ops-node__label">ACCESS CONTROL</span>
              <strong>JWT Auth + RBAC</strong>
              <small>Authentication · role-based access</small>
            </div>
            <div className="ops-node">
              <span className="ops-node__label">DATA LAYER</span>
              <strong>PostgreSQL</strong>
              <small>Relational persistence</small>
            </div>
          </div>
        </div>

        <div className="ops-deploy-link" aria-hidden="true">
          <span>CONTAINER DEPLOYMENT</span>
          <i />
        </div>

        <div className="ops-host">
          <div>
            <span className="ops-node__label">HOSTING</span>
            <strong>DigitalOcean</strong>
            <small>Application deployed on DigitalOcean</small>
          </div>
          <span className="ops-host__badge">
            <i className="live-dot" aria-hidden="true" /> DEPLOYED
          </span>
        </div>
      </div>

      <div className="viz-foot">
        <span>STANDALONE PROJECT</span>
        <span>JAVA · SPRING BOOT · POSTGRESQL · DOCKER</span>
      </div>
    </div>
  );
}

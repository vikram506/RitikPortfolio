export interface ArchNode {
  id: string;
  index: string;
  name: string;
  role: string;
  detail: string;
  color: string;
  /** World-space position in the illustrative 3D system map. */
  position: [number, number, number];
}

/**
 * Illustrative technology flow only. It is not a diagram of any employer system.
 */
export const ARCH_NODES: ArchNode[] = [
  {
    id: 'java',
    index: '01',
    name: 'Java',
    role: 'Runtime',
    detail: 'Core language runtime for backend services.',
    color: '#6ea8ff',
    position: [-2.2, 1.52, 0.15],
  },
  {
    id: 'spring',
    index: '02',
    name: 'Spring Boot',
    role: 'Service layer',
    detail: 'Framework for APIs and microservices.',
    color: '#62f2d0',
    position: [-1.02, 0.68, 0.75],
  },
  {
    id: 'rest',
    index: '03',
    name: 'REST APIs',
    role: 'Interface',
    detail: 'Service interfaces exposed over HTTP.',
    color: '#78b7ff',
    position: [0.22, 1.42, -0.35],
  },
  {
    id: 'kafka',
    index: '04',
    name: 'Kafka',
    role: 'Event stream',
    detail: 'Event streaming backbone for real-time flow.',
    color: '#62f2d0',
    position: [1.42, 0.52, 0.65],
  },
  {
    id: 'database',
    index: '05',
    name: 'Database',
    role: 'Persistence',
    detail: 'Persistent storage for application data.',
    color: '#6ea8ff',
    position: [2.18, -0.86, -0.1],
  },
  {
    id: 'cloud',
    index: '06',
    name: 'Cloud Infrastructure',
    role: 'Deployment',
    detail: 'Where services and data are hosted.',
    color: '#7fccff',
    position: [0.48, -1.62, 0.42],
  },
];

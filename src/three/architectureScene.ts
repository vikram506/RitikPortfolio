import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { ArchNode } from '../data/architecture';
import { clamp, createGlowTexture } from './glow';

export interface ArchitectureEngineOptions {
  container: HTMLElement;
  nodes: ArchNode[];
  initialActive?: number;
  reducedMotion: boolean;
  onHover?: (index: number | null) => void;
  onSelect?: (index: number) => void;
}

export interface ArchitectureEngine {
  setActive: (index: number) => void;
  setHovered: (index: number | null) => void;
  dispose: () => void;
}

interface NodeRuntime {
  def: ArchNode;
  group: THREE.Group;
  bodyMat: THREE.MeshStandardMaterial;
  plateMat: THREE.MeshStandardMaterial;
  edgeMat: THREE.LineBasicMaterial;
  glyphMats: THREE.Material[];
  glyphBaseOpacity: number[];
  glowMat: THREE.SpriteMaterial;
  pulseMat: THREE.MeshBasicMaterial;
  pulse: THREE.Mesh;
  phase: number;
  level: number;
  target: number;
}

interface Packet {
  curveIndex: number;
  t: number;
  speed: number;
}

function createGlyph(type: string, color: string) {
  const group = new THREE.Group();
  const lineMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95 });
  const fillMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 });

  const addLine = (points: [number, number][]) => {
    const geometry = new THREE.BufferGeometry().setFromPoints(
      points.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    );
    group.add(new THREE.Line(geometry, lineMat));
  };

  const addLoop = (cx: number, cy: number, radius: number) => {
    const curve = new THREE.EllipseCurve(cx, cy, radius, radius, 0, Math.PI * 2, false, 0);
    const geometry = new THREE.BufferGeometry().setFromPoints(
      curve.getPoints(24).map((point) => new THREE.Vector3(point.x, point.y, 0)),
    );
    group.add(new THREE.LineLoop(geometry, lineMat));
  };

  switch (type) {
    case 'java': {
      addLine([
        [-0.16, 0.1],
        [-0.12, -0.11],
        [0.09, -0.11],
        [0.15, 0.1],
        [-0.16, 0.1],
      ]);
      addLoop(0.18, 0.0, 0.06);
      addLine([
        [-0.07, 0.16],
        [-0.04, 0.23],
      ]);
      addLine([
        [0.02, 0.16],
        [0.05, 0.23],
      ]);
      break;
    }
    case 'spring': {
      const torus = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.028, 8, 28), fillMat);
      group.add(torus);
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), fillMat);
      group.add(dot);
      addLine([
        [-0.14, -0.18],
        [0.14, 0.18],
      ]);
      break;
    }
    case 'rest': {
      addLine([
        [-0.1, 0.17],
        [-0.19, 0.17],
        [-0.19, 0.04],
        [-0.25, 0],
        [-0.19, -0.04],
        [-0.19, -0.17],
        [-0.1, -0.17],
      ]);
      addLine([
        [0.1, 0.17],
        [0.19, 0.17],
        [0.19, 0.04],
        [0.25, 0],
        [0.19, -0.04],
        [0.19, -0.17],
        [0.1, -0.17],
      ]);
      addLine([
        [-0.02, 0.15],
        [0.02, -0.15],
      ]);
      break;
    }
    case 'kafka': {
      addLine([
        [-0.22, 0.12],
        [0.22, 0.12],
      ]);
      addLine([
        [-0.22, 0],
        [0.22, 0],
      ]);
      addLine([
        [-0.22, -0.12],
        [0.22, -0.12],
      ]);
      addLoop(-0.09, 0.12, 0.036);
      addLoop(0.06, 0, 0.036);
      addLoop(-0.03, -0.12, 0.036);
      break;
    }
    case 'database': {
      const geometry = new THREE.CylinderGeometry(0.15, 0.15, 0.055, 24);
      [-0.1, 0, 0.1].forEach((y) => {
        const disc = new THREE.Mesh(geometry, fillMat);
        disc.position.y = y;
        group.add(disc);
      });
      break;
    }
    case 'cloud': {
      addLoop(-0.09, 0.01, 0.085);
      addLoop(0.02, 0.07, 0.105);
      addLoop(0.12, 0, 0.075);
      addLine([
        [-0.17, -0.075],
        [0.19, -0.075],
      ]);
      break;
    }
    default:
      break;
  }

  return group;
}

function createEllipseLine(
  rx: number,
  ry: number,
  plane: 'xy' | 'xz',
  material: THREE.LineBasicMaterial | THREE.LineDashedMaterial,
) {
  const curve = new THREE.EllipseCurve(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
  const points = curve.getPoints(160).map((point) =>
    plane === 'xy'
      ? new THREE.Vector3(point.x, point.y, 0)
      : new THREE.Vector3(point.x, 0, point.y),
  );
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const loop = new THREE.LineLoop(geometry, material);
  if (material instanceof THREE.LineDashedMaterial) loop.computeLineDistances();
  return loop;
}

export function createArchitectureEngine({
  container,
  nodes,
  initialActive = 0,
  reducedMotion,
  onHover,
  onSelect,
}: ArchitectureEngineOptions): ArchitectureEngine {
  const host = container.querySelector<HTMLElement>('.arch-canvas-host') ?? container;
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.cursor = 'grab';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.12, 11.9);

  const glowTexture = createGlowTexture();
  const lite = window.innerWidth < 720;
  const rig = new THREE.Group();
  scene.add(rig);

  // ---- Lighting -----------------------------------------------------------
  scene.add(new THREE.AmbientLight(0x9bb7ff, 0.9));
  const keyLight = new THREE.DirectionalLight(0xdce9ff, 2.2);
  keyLight.position.set(3, 5, 7);
  scene.add(keyLight);
  const blueLight = new THREE.PointLight(0x4d8dff, 28, 16, 2);
  blueLight.position.set(-4, 2.5, 4);
  scene.add(blueLight);
  const cyanLight = new THREE.PointLight(0x62f2d0, 22, 16, 2);
  cyanLight.position.set(4, -2.5, 3.5);
  scene.add(cyanLight);

  // ---- Instrument rings and background dust -------------------------------
  const decor = new THREE.Group();
  rig.add(decor);

  const ringA = createEllipseLine(
    3.3,
    3.3,
    'xy',
    new THREE.LineBasicMaterial({
      color: 0x3e6da8,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ringA.position.set(0, -0.05, -1.8);
  decor.add(ringA);

  const ringB = createEllipseLine(
    3.7,
    3.7,
    'xy',
    new THREE.LineDashedMaterial({
      color: 0x38609b,
      transparent: true,
      opacity: 0.2,
      dashSize: 0.07,
      gapSize: 0.11,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ringB.position.set(0, -0.05, -2.2);
  decor.add(ringB);

  const ringC = createEllipseLine(
    3.45,
    2.2,
    'xz',
    new THREE.LineDashedMaterial({
      color: 0x4b7fbd,
      transparent: true,
      opacity: 0.24,
      dashSize: 0.09,
      gapSize: 0.1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ringC.position.set(0, -2.28, -0.35);
  decor.add(ringC);

  const ringD = createEllipseLine(
    1.75,
    1.75,
    'xy',
    new THREE.LineDashedMaterial({
      color: 0x62f2d0,
      transparent: true,
      opacity: 0.16,
      dashSize: 0.04,
      gapSize: 0.08,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ringD.position.set(0, -0.08, -1.35);
  decor.add(ringD);

  const tickPositions: number[] = [];
  const tickCount = 48;
  for (let i = 0; i < tickCount; i += 1) {
    const angle = (i / tickCount) * Math.PI * 2;
    const inner = i % 4 === 0 ? 3.3 : 3.36;
    const outer = i % 4 === 0 ? 3.48 : 3.42;
    tickPositions.push(
      Math.cos(angle) * inner,
      Math.sin(angle) * inner,
      -1.7,
      Math.cos(angle) * outer,
      Math.sin(angle) * outer,
      -1.7,
    );
  }
  const tickGeometry = new THREE.BufferGeometry();
  tickGeometry.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
  const tickGroup = new THREE.Group();
  const ticks = new THREE.LineSegments(
    tickGeometry,
    new THREE.LineBasicMaterial({
      color: 0x5487ca,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  tickGroup.position.set(0, -0.05, 0);
  tickGroup.add(ticks);
  decor.add(tickGroup);

  // ---- Central engine core ------------------------------------------------
  const core = new THREE.Group();
  core.position.set(0.02, -0.08, -1.05);
  rig.add(core);
  const coreWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.74, 1),
    new THREE.MeshBasicMaterial({
      color: 0x4d8dff,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  core.add(coreWire);
  const coreInner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.2, 0),
    new THREE.MeshStandardMaterial({
      color: 0x0c1a2b,
      metalness: 0.6,
      roughness: 0.3,
      emissive: 0x62f2d0,
      emissiveIntensity: 0.7,
    }),
  );
  core.add(coreInner);
  const coreGlowMat = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0x4d8dff,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const coreGlow = new THREE.Sprite(coreGlowMat);
  coreGlow.scale.set(2.8, 2.8, 1);
  core.add(coreGlow);

  // ---- Data path curves ---------------------------------------------------
  const curves: THREE.QuadraticBezierCurve3[] = [];
  const pathObjects: THREE.Object3D[] = [];
  for (let i = 0; i < nodes.length - 1; i += 1) {
    const start = new THREE.Vector3(...nodes[i].position);
    const end = new THREE.Vector3(...nodes[i + 1].position);
    const control = start.clone().add(end).multiplyScalar(0.5);
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    control.x += -dy * 0.08;
    control.y += dx * 0.1;
    control.z += 0.72 + (i % 2) * 0.3;

    const curve = new THREE.QuadraticBezierCurve3(start, control, end);
    curves.push(curve);

    const outerTube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 44, 0.013, 5, false),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x4d8dff : 0x48c9c0,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    rig.add(outerTube);
    pathObjects.push(outerTube);

    const coreTube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 44, 0.004, 4, false),
      new THREE.MeshBasicMaterial({
        color: 0xb6e6ff,
        transparent: true,
        opacity: 0.58,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    rig.add(coreTube);
    pathObjects.push(coreTube);
  }

  // ---- Moving packets -----------------------------------------------------
  const packetsPerCurve = lite ? 3 : 6;
  const packets: Packet[] = [];
  const packetPositions = new Float32Array(curves.length * packetsPerCurve * 3);
  const packetColors = new Float32Array(curves.length * packetsPerCurve * 3);
  const bluePacket = new THREE.Color(0x5fa8ff);
  const cyanPacket = new THREE.Color(0x83f7de);

  curves.forEach((_, curveIndex) => {
    for (let k = 0; k < packetsPerCurve; k += 1) {
      packets.push({
        curveIndex,
        t: (k + 0.4) / packetsPerCurve,
        speed: 0.15 + (k % 3) * 0.035,
      });
      const color = (curveIndex + k) % 2 === 0 ? bluePacket : cyanPacket;
      const offset = (curveIndex * packetsPerCurve + k) * 3;
      packetColors[offset] = color.r;
      packetColors[offset + 1] = color.g;
      packetColors[offset + 2] = color.b;
    }
  });

  const packetGeometry = new THREE.BufferGeometry();
  packetGeometry.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3));
  packetGeometry.setAttribute('color', new THREE.BufferAttribute(packetColors, 3));
  const packetMaterial = new THREE.PointsMaterial({
    map: glowTexture,
    size: lite ? 0.22 : 0.24,
    transparent: true,
    opacity: 0.95,
    vertexColors: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const packetPoints = new THREE.Points(packetGeometry, packetMaterial);
  packetPoints.frustumCulled = false;
  rig.add(packetPoints);

  const dustCount = lite ? 85 : 160;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    const radius = 3.2 + Math.random() * 4.2;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    dustPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.75;
    dustPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.6 - 1.2;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    map: glowTexture,
    color: 0x7ca8e8,
    size: lite ? 0.07 : 0.085,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(dust);

  // ---- Service nodes ------------------------------------------------------
  const bodyGeometry = new RoundedBoxGeometry(1.18, 0.82, 0.25, 4, 0.15);
  const plateGeometry = new RoundedBoxGeometry(0.97, 0.62, 0.05, 3, 0.09);
  const edgeGeometry = new THREE.EdgesGeometry(bodyGeometry, 28);
  const pulseGeometry = new THREE.TorusGeometry(0.73, 0.011, 6, 64);
  const hitGeometry = new THREE.SphereGeometry(0.72, 12, 8);
  const hitMaterial = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
    colorWrite: false,
  });

  const runtime: NodeRuntime[] = [];
  const hitMeshes: THREE.Mesh[] = [];

  nodes.forEach((def, index) => {
    const color = new THREE.Color(def.color);
    const group = new THREE.Group();
    group.position.set(...def.position);
    group.rotation.z = index % 2 === 0 ? -0.035 : 0.035;
    group.rotation.y = def.position[2] * -0.35;

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0b1522,
      metalness: 0.78,
      roughness: 0.3,
      emissive: color,
      emissiveIntensity: 0.1,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMat);
    group.add(body);

    const plateMat = new THREE.MeshStandardMaterial({
      color: 0x101d2d,
      metalness: 0.62,
      roughness: 0.42,
      emissive: color,
      emissiveIntensity: 0.04,
    });
    const plate = new THREE.Mesh(plateGeometry, plateMat);
    plate.position.z = 0.135;
    group.add(plate);

    const edgeMat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.55,
    });
    const edges = new THREE.LineSegments(edgeGeometry, edgeMat);
    group.add(edges);

    const glyph = createGlyph(def.id, def.color);
    glyph.position.z = 0.19;
    glyph.scale.setScalar(1.04);
    group.add(glyph);

    const glyphMats: THREE.Material[] = [];
    const glyphBaseOpacity: number[] = [];
    glyph.traverse((child) => {
      const material = (child as THREE.Mesh).material as THREE.Material | undefined;
      if (material && !glyphMats.includes(material)) {
        glyphMats.push(material);
        glyphBaseOpacity.push(material.opacity);
      }
    });

    const glowMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.set(3.05, 3.05, 1);
    glow.position.set(0, 0, -0.42);
    group.add(glow);

    const pulseMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulse = new THREE.Mesh(pulseGeometry, pulseMat);
    pulse.position.z = -0.02;
    group.add(pulse);

    const hit = new THREE.Mesh(hitGeometry, hitMaterial);
    hit.userData.nodeIndex = index;
    group.add(hit);
    hitMeshes.push(hit);

    rig.add(group);

    runtime.push({
      def,
      group,
      bodyMat,
      plateMat,
      edgeMat,
      glyphMats,
      glyphBaseOpacity,
      glowMat,
      pulseMat,
      pulse,
      phase: index * 1.17 + 0.4,
      level: index === initialActive ? 1 : 0.16,
      target: index === initialActive ? 1 : 0.16,
    });
  });

  // ---- Interaction state --------------------------------------------------
  const labelEls = Array.from(container.querySelectorAll<HTMLElement>('[data-node-label]'));
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const worldVec = new THREE.Vector3();
  const tempVec = new THREE.Vector3();

  let activeIndex = clamp(initialActive, 0, nodes.length - 1);
  let hoveredIndex: number | null = null;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let dragging = false;
  let dragMoved = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let targetDragRotX = 0;
  let targetDragRotY = 0;
  let visible = true;
  let sizeW = 1;
  let sizeH = 1;
  let elapsed = 0;
  let running = false;
  let raf = 0;
  let lastFrame = performance.now();

  const updatePacketPositions = () => {
    packets.forEach((packet, index) => {
      curves[packet.curveIndex].getPointAt(packet.t, tempVec);
      packetPositions[index * 3] = tempVec.x;
      packetPositions[index * 3 + 1] = tempVec.y;
      packetPositions[index * 3 + 2] = tempVec.z;
    });
    packetGeometry.attributes.position.needsUpdate = true;
  };

  const updateLabels = () => {
    runtime.forEach((node, index) => {
      const element = labelEls[index];
      if (!element) return;
      node.group.getWorldPosition(worldVec);
      worldVec.project(camera);
      const halfLabel = Math.min((element.offsetWidth || 84) / 2 + 8, sizeW / 2);
      const rawX = (worldVec.x * 0.5 + 0.5) * sizeW;
      const x = clamp(rawX, halfLabel, Math.max(halfLabel, sizeW - halfLabel));
      const rawY = (-worldVec.y * 0.5 + 0.5) * sizeH - (sizeW < 520 ? 42 : 52);
      const y = clamp(rawY, 44, Math.max(44, sizeH - 64));
      element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      element.style.visibility = worldVec.z < 1 ? 'visible' : 'hidden';
    });
  };

  const update = (dt: number) => {
    const time = reducedMotion ? 0 : elapsed;
    const smooth = reducedMotion ? 1 : 1 - Math.exp(-dt * 5.2);

    targetPointerX = clamp(targetPointerX, -1, 1);
    targetPointerY = clamp(targetPointerY, -1, 1);

    rig.rotation.y += (targetPointerX * 0.17 + targetDragRotY - rig.rotation.y) * smooth;
    rig.rotation.x += (-targetPointerY * 0.075 + targetDragRotX - rig.rotation.x) * smooth;

    core.rotation.y = time * 0.22;
    core.rotation.x = Math.sin(time * 0.28) * 0.22;
    coreWire.scale.setScalar(1 + Math.sin(time * 1.25) * 0.025);
    coreGlowMat.opacity = 0.34 + Math.sin(time * 1.4) * 0.06;

    dust.rotation.y = time * 0.018;
    tickGroup.rotation.z = time * 0.035;
    ringD.rotation.z = -time * 0.055;

    runtime.forEach((node, index) => {
      node.target = index === activeIndex ? 1 : index === hoveredIndex ? 0.72 : 0.16;
      node.level += (node.target - node.level) * (reducedMotion ? 1 : 1 - Math.exp(-dt * 7));

      const bob = reducedMotion ? 0 : Math.sin(time * 0.86 + node.phase) * 0.055;
      node.group.position.y = node.def.position[1] + bob;
      node.group.position.z = node.def.position[2] + (reducedMotion ? 0 : Math.sin(time * 0.6 + node.phase) * 0.028);

      const scale = 0.985 + node.level * 0.07;
      node.group.scale.setScalar(scale);

      node.bodyMat.emissiveIntensity = 0.08 + node.level * 0.46;
      node.plateMat.emissiveIntensity = 0.03 + node.level * 0.24;
      node.edgeMat.opacity = 0.35 + node.level * 0.6;
      node.glowMat.opacity = 0.2 + node.level * 0.4;

      const pulseWave = 0.72 + 0.28 * Math.sin(time * 2.1 + node.phase);
      node.pulseMat.opacity = 0.08 + node.level * 0.34 * pulseWave;
      node.pulse.scale.setScalar(0.94 + node.level * 0.2 + Math.sin(time * 1.7 + node.phase) * 0.025);
      node.pulse.rotation.z = time * 0.16 + node.phase;

      node.glyphMats.forEach((material, materialIndex) => {
        material.opacity = Math.min(1, node.glyphBaseOpacity[materialIndex] * (0.45 + node.level * 0.6));
      });
    });

    if (!reducedMotion) {
      packets.forEach((packet) => {
        packet.t = (packet.t + dt * packet.speed) % 1;
      });
    }
    updatePacketPositions();

    rig.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    updateLabels();
    renderer.render(scene, camera);
  };

  const frame = (now: number) => {
    if (!running) return;
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    elapsed += dt;
    update(dt);
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (running || reducedMotion || !visible) return;
    running = true;
    lastFrame = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const renderStatic = () => {
    if (reducedMotion) update(0);
  };

  const pickNode = (clientX: number, clientY: number) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    return hits.length > 0 ? (hits[0].object.userData.nodeIndex as number) : null;
  };

  const handleContainerPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    targetPointerX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    targetPointerY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);

    if (dragging) {
      const dx = event.clientX - lastDragX;
      const dy = event.clientY - lastDragY;
      if (Math.abs(dx) + Math.abs(dy) > 2) dragMoved = true;
      targetDragRotY = clamp(targetDragRotY + dx * 0.0052, -0.8, 0.8);
      targetDragRotX = clamp(targetDragRotX + dy * 0.0035, -0.36, 0.36);
      lastDragX = event.clientX;
      lastDragY = event.clientY;
      renderStatic();
      return;
    }

    if (event.target === renderer.domElement) {
      const next = pickNode(event.clientX, event.clientY);
      if (next !== hoveredIndex) {
        hoveredIndex = next;
        renderer.domElement.style.cursor = next !== null ? 'pointer' : 'grab';
        onHover?.(next);
        renderStatic();
      }
    }

    renderStatic();
  };

  const handlePointerDown = (event: PointerEvent) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    dragging = true;
    dragMoved = false;
    lastDragX = event.clientX;
    lastDragY = event.clientY;
    renderer.domElement.style.cursor = 'grabbing';
    try {
      renderer.domElement.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture can fail on some touch browsers; dragging still works.
    }
  };

  const endDrag = (event: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    renderer.domElement.style.cursor = hoveredIndex !== null ? 'pointer' : 'grab';
    try {
      if (renderer.domElement.hasPointerCapture(event.pointerId)) {
        renderer.domElement.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore pointer-capture errors on release.
    }
    renderStatic();
  };

  const handleClick = (event: MouseEvent) => {
    if (dragMoved || event.target !== renderer.domElement) return;
    const picked = pickNode(event.clientX, event.clientY);
    if (picked !== null) {
      activeIndex = picked;
      onSelect?.(picked);
      renderStatic();
    }
  };

  const handlePointerLeave = () => {
    if (dragging) return;
    targetPointerX = 0;
    targetPointerY = 0;
    if (hoveredIndex !== null) {
      hoveredIndex = null;
      renderer.domElement.style.cursor = 'grab';
      onHover?.(null);
    }
    renderStatic();
  };

  container.addEventListener('pointermove', handleContainerPointerMove);
  container.addEventListener('pointerleave', handlePointerLeave);
  renderer.domElement.addEventListener('pointerdown', handlePointerDown);
  renderer.domElement.addEventListener('pointerup', endDrag);
  renderer.domElement.addEventListener('pointercancel', endDrag);
  renderer.domElement.addEventListener('click', handleClick);

  // ---- Sizing -------------------------------------------------------------
  const resize = () => {
    sizeW = Math.max(1, container.clientWidth);
    sizeH = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 1.75));
    renderer.setSize(sizeW, sizeH, false);
    const aspect = sizeW / sizeH;
    camera.aspect = aspect;
    camera.position.z = Math.min(14.2, 11.9 + Math.max(0, 1 - aspect) * 2.6);
    camera.updateProjectionMatrix();
    camera.lookAt(0, -0.04, 0);
    renderStatic();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  // ---- Visibility ---------------------------------------------------------
  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (reducedMotion) update(0);
        else start();
      } else {
        stop();
      }
    },
    { threshold: 0.02 },
  );
  intersectionObserver.observe(container);

  // First paint is static so labels land in place before the loop starts.
  resize();
  elapsed = 0;
  update(0);
  if (!reducedMotion) start();

  return {
    setActive(index: number) {
      activeIndex = clamp(index, 0, nodes.length - 1);
      renderStatic();
    },
    setHovered(index: number | null) {
      hoveredIndex = index;
      renderer.domElement.style.cursor = index !== null ? 'pointer' : 'grab';
      renderStatic();
    },
    dispose() {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handleContainerPointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', endDrag);
      renderer.domElement.removeEventListener('pointercancel', endDrag);
      renderer.domElement.removeEventListener('click', handleClick);

      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((item) => item.dispose());
        else if (material) material.dispose();
      });
      glowTexture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}

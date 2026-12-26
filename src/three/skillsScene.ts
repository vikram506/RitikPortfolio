import * as THREE from 'three';
import type { SkillGroup } from '../data/portfolio';
import { clamp, createGlowTexture } from './glow';

export interface SkillsEngineOptions {
  container: HTMLElement;
  groups: SkillGroup[];
  initialActive?: number;
  reducedMotion: boolean;
  onSelect?: (index: number) => void;
}

export interface SkillsEngine {
  setActive: (index: number) => void;
  dispose: () => void;
}

interface OrbitRuntime {
  index: number;
  orbit: THREE.Group;
  spinner: THREE.Group;
  ringMat: THREE.LineBasicMaterial;
  spokeMat: THREE.LineBasicMaterial;
  nodeMats: THREE.MeshStandardMaterial[];
  nodeMeshes: THREE.Mesh[];
  glowMats: THREE.SpriteMaterial[];
  intensity: number;
  baseAngle: number;
  direction: number;
}

function createCircleLine(radius: number, segments: number, material: THREE.LineBasicMaterial) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  return new THREE.LineLoop(geometry, material);
}

export function createSkillsEngine({
  container,
  groups,
  initialActive = 0,
  reducedMotion,
  onSelect,
}: SkillsEngineOptions): SkillsEngine {
  const host = container.querySelector<HTMLElement>('.skills-canvas-host') ?? container;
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
  renderer.domElement.style.cursor = 'default';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0.25, 11.2);
  camera.lookAt(0, 0, 0);

  const glowTexture = createGlowTexture();
  const lite = window.innerWidth < 720;
  const root = new THREE.Group();
  scene.add(root);

  scene.add(new THREE.AmbientLight(0x9bb7ff, 0.95));
  const keyLight = new THREE.DirectionalLight(0xe2edff, 2.3);
  keyLight.position.set(4, 5, 7);
  scene.add(keyLight);
  const blueLight = new THREE.PointLight(0x4d8dff, 34, 18, 2);
  blueLight.position.set(-4, 2, 4);
  scene.add(blueLight);
  const cyanLight = new THREE.PointLight(0x62f2d0, 24, 18, 2);
  cyanLight.position.set(4, -3, 3);
  scene.add(cyanLight);

  // ---- Star field ---------------------------------------------------------
  const starCount = lite ? 70 : 130;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const radius = 4 + Math.random() * 4.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.75;
    starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.55 - 1.5;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      map: glowTexture,
      color: 0x7ea8e8,
      size: lite ? 0.075 : 0.09,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    }),
  );
  scene.add(stars);

  // ---- Core ---------------------------------------------------------------
  const core = new THREE.Group();
  root.add(core);

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x5a94ff,
    wireframe: true,
    transparent: true,
    opacity: 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const coreWire = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82, 1), wireMat);
  core.add(coreWire);

  const coreSolid = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.34, 1),
    new THREE.MeshStandardMaterial({
      color: 0x0b1726,
      metalness: 0.72,
      roughness: 0.26,
      emissive: 0x4d8dff,
      emissiveIntensity: 0.75,
    }),
  );
  core.add(coreSolid);

  const coreGlowMat = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0x4d8dff,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const coreGlow = new THREE.Sprite(coreGlowMat);
  coreGlow.scale.set(3.1, 3.1, 1);
  core.add(coreGlow);

  // ---- Skill orbits -------------------------------------------------------
  const nodeGeometry = new THREE.OctahedronGeometry(0.105, 0);
  const hitGeometry = new THREE.SphereGeometry(0.22, 8, 6);
  const hitMaterial = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
    colorWrite: false,
  });

  const orbits: OrbitRuntime[] = [];
  const hitMeshes: THREE.Mesh[] = [];

  groups.forEach((group, index) => {
    const color = new THREE.Color(group.color);
    const radius = 1.5 + index * 0.24;
    const orbit = new THREE.Group();
    orbit.rotation.set(
      0.74 + (index % 3) * 0.16 + (index % 2 === 0 ? 0.07 : -0.07),
      index * 0.38,
      (index - 3) * 0.125,
    );
    root.add(orbit);

    const spinner = new THREE.Group();
    spinner.rotation.z = index * 0.52;
    orbit.add(spinner);

    const ringMat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = createCircleLine(radius, lite ? 72 : 128, ringMat);
    spinner.add(ring);

    const nodeMats: THREE.MeshStandardMaterial[] = [];
    const nodeMeshes: THREE.Mesh[] = [];
    const glowMats: THREE.SpriteMaterial[] = [];
    const spokePositions: number[] = [];

    group.skills.forEach((_, skillIndex) => {
      const count = group.skills.length;
      const angle = (skillIndex / count) * Math.PI * 2 + index * 0.7;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0x0b1624,
        metalness: 0.65,
        roughness: 0.28,
        emissive: color,
        emissiveIntensity: 0.16,
      });
      const node = new THREE.Mesh(nodeGeometry, nodeMat);
      node.position.set(x, y, 0.01);
      node.scale.setScalar(0.86);
      spinner.add(node);
      nodeMats.push(nodeMat);
      nodeMeshes.push(node);

      const glowMat = new THREE.SpriteMaterial({
        map: glowTexture,
        color,
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const glow = new THREE.Sprite(glowMat);
      glow.position.set(x, y, -0.02);
      glow.scale.set(0.64, 0.64, 1);
      spinner.add(glow);
      glowMats.push(glowMat);

      const hit = new THREE.Mesh(hitGeometry, hitMaterial);
      hit.position.set(x, y, 0.01);
      hit.userData.groupIndex = index;
      spinner.add(hit);
      hitMeshes.push(hit);

      spokePositions.push(0, 0, 0, x, y, 0);
    });

    const spokeGeometry = new THREE.BufferGeometry();
    spokeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(spokePositions, 3));
    const spokeMat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.035,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const spokes = new THREE.LineSegments(spokeGeometry, spokeMat);
    spinner.add(spokes);

    orbits.push({
      index,
      orbit,
      spinner,
      ringMat,
      spokeMat,
      nodeMats,
      nodeMeshes,
      glowMats,
      intensity: index === initialActive ? 1 : 0.08,
      baseAngle: index * 0.52,
      direction: index % 2 === 0 ? 1 : -1,
    });
  });

  // ---- Interaction state --------------------------------------------------
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let activeIndex = clamp(initialActive, 0, groups.length - 1);
  let hoveredIndex: number | null = null;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let sizeW = 1;
  let sizeH = 1;
  let visible = true;
  let elapsed = 0;
  let running = false;
  let raf = 0;
  let lastFrame = performance.now();

  const update = (dt: number) => {
    const time = reducedMotion ? 0 : elapsed;

    root.rotation.y += (time * 0.085 + targetPointerX * 0.28 - root.rotation.y) * (reducedMotion ? 1 : 1 - Math.exp(-dt * 3.5));
    root.rotation.x += ((reducedMotion ? 0 : Math.sin(time * 0.14) * 0.09) + targetPointerY * 0.14 - root.rotation.x) * (reducedMotion ? 1 : 1 - Math.exp(-dt * 3.5));

    core.rotation.y = time * 0.26;
    core.rotation.x = time * 0.16;
    coreGlowMat.opacity = 0.48 + Math.sin(time * 1.5) * 0.08;

    stars.rotation.y = time * 0.014;

    orbits.forEach((orbit) => {
      const target =
        orbit.index === activeIndex ? 1 : orbit.index === hoveredIndex ? 0.46 : 0.08;
      orbit.intensity += (target - orbit.intensity) * (reducedMotion ? 1 : 1 - Math.exp(-dt * 5.5));

      const intensity = orbit.intensity;
      orbit.spinner.rotation.z =
        orbit.baseAngle + orbit.direction * time * (0.055 + intensity * 0.22);

      orbit.ringMat.opacity = 0.1 + intensity * 0.58;
      orbit.spokeMat.opacity = 0.025 + intensity * 0.18;
      orbit.nodeMats.forEach((material) => {
        material.emissiveIntensity = 0.1 + intensity * 1.05;
      });
      orbit.glowMats.forEach((material) => {
        material.opacity = 0.06 + intensity * 0.58;
      });
      orbit.nodeMeshes.forEach((mesh) => {
        mesh.scale.setScalar(0.82 + intensity * 0.4);
      });
    });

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

  const pickGroup = (clientX: number, clientY: number) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    return hits.length > 0 ? (hits[0].object.userData.groupIndex as number) : null;
  };

  const handlePointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    targetPointerX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    targetPointerY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);

    if (event.target === renderer.domElement) {
      const next = pickGroup(event.clientX, event.clientY);
      if (next !== hoveredIndex) {
        hoveredIndex = next;
        renderer.domElement.style.cursor = next !== null ? 'pointer' : 'default';
      }
    }
    renderStatic();
  };

  const handlePointerLeave = () => {
    targetPointerX = 0;
    targetPointerY = 0;
    if (hoveredIndex !== null) {
      hoveredIndex = null;
      renderer.domElement.style.cursor = 'default';
    }
    renderStatic();
  };

  const handleClick = (event: MouseEvent) => {
    if (event.target !== renderer.domElement) return;
    const picked = pickGroup(event.clientX, event.clientY);
    if (picked !== null) {
      activeIndex = picked;
      onSelect?.(picked);
      renderStatic();
    }
  };

  container.addEventListener('pointermove', handlePointerMove);
  container.addEventListener('pointerleave', handlePointerLeave);
  renderer.domElement.addEventListener('click', handleClick);

  const resize = () => {
    sizeW = Math.max(1, container.clientWidth);
    sizeH = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 1.75));
    renderer.setSize(sizeW, sizeH, false);
    const aspect = sizeW / sizeH;
    camera.aspect = aspect;
    camera.position.z =
      aspect < 0.95 ? Math.min(13.8, 11.9 + (0.95 - aspect) * 2.6) : 11.0;
    camera.updateProjectionMatrix();
    camera.lookAt(0, 0, 0);
    renderStatic();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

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

  resize();
  elapsed = 0;
  update(0);
  if (!reducedMotion) start();

  return {
    setActive(index: number) {
      activeIndex = clamp(index, 0, groups.length - 1);
      renderStatic();
    },
    dispose() {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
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

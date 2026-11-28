/**
 * 3D Project Conveyor
 * A gold-lit ring of six production screenshots, rotated by scroll.
 * Three.js loaded as an ES module; the page remains fully usable without it.
 */
import * as THREE from 'three';

const projects = [
  {
    title: 'Sentinel Shield AI',
    status: 'Flagship cyber-safety',
    desc: 'Instant phishing-link heuristics, on-device password entropy analysis, and an offline-first security advisor powered by in-browser NLP.',
    tags: ['Heuristic scanner', 'WebCrypto', 'Local NLP', 'Zero telemetry'],
    href: './demos/sentinel-shield.html',
    demo: true,
    cta: 'Launch live workspace',
    image: './assets/img/projects/sentinel-shield.png',
    accent: '#10b981'
  },
  {
    title: 'FocusForge',
    status: 'Live on Vercel',
    desc: 'A high-performance deep-work command center for sustained focus, task prioritization, binaural audio routing, and distraction mitigation.',
    tags: ['Flow state engine', 'Binaural audio', 'Task prioritization', 'Vercel edge'],
    href: 'https://focusforge-lake.vercel.app/',
    demo: false,
    cta: 'Launch FocusForge',
    image: './assets/img/projects/focusforge.png',
    accent: '#d9b77e'
  },
  {
    title: 'CivilAssist AI',
    status: 'Live enterprise platform',
    desc: 'An enterprise intelligence dashboard for civil engineers — compliance verification, structural load formulas, and real-time site analytics.',
    tags: ['Structural ML', 'Compliance checks', 'Real-time analytics', 'FastAPI'],
    href: 'https://civilassist-ai.vercel.app/#/dashboard',
    demo: false,
    cta: 'Open command dashboard',
    image: './assets/img/projects/civilassist.png',
    accent: '#4167b8'
  },
  {
    title: 'JARVIS v7 / v8',
    status: 'OpenGL 3D architecture',
    desc: 'A futuristic autonomous intelligence system: 3D OpenGL particle holograms, low-latency MediaPipe gesture control, and offline voice synthesis.',
    tags: ['MediaPipe', 'PyOpenGL', 'Python 3', 'Voice synthesis'],
    href: './demos/jarvis-viewer.html?version=v8',
    demo: true,
    cta: 'Inspect code & architecture',
    image: './assets/img/projects/jarvis-viewer.png',
    accent: '#38bdf8'
  },
  {
    title: 'Younglancers',
    status: "The crew's own platform",
    desc: 'A curated collective of high-aptitude young developers, designers, and creators delivering production-ready products with zero bureaucracy.',
    tags: ['Next.js', 'TypeScript', 'Brand strategy', 'Client architecture'],
    href: 'https://krushuchudasama03.github.io/Younglancers/',
    demo: false,
    cta: 'Visit Younglancers',
    image: './assets/img/projects/younglancers.png',
    accent: '#bba5ee'
  },
  {
    title: 'Cyber Shield Deck',
    status: '10-slide interactive presentation',
    desc: 'A full-screen executive deck covering the threat modeling, cryptography vectors, and zero-trust engineering behind the security suite.',
    tags: ['Threat modeling', 'Zero-trust', 'WebCrypto', 'Interactive deck'],
    href: './demos/cyber-shield-deck.html',
    demo: true,
    cta: 'Launch executive deck',
    image: './assets/img/projects/cyber-shield-deck.png',
    accent: '#8fd6c1'
  }
];

const section = document.getElementById('conveyor');
const canvas = document.getElementById('ring-canvas');
const fallback = document.getElementById('conveyor-fallback');
const metaBody = document.querySelector('.meta-body');
const numEl = document.getElementById('meta-num');
const statusEl = document.getElementById('meta-status');
const titleEl = document.getElementById('meta-title');
const descEl = document.getElementById('meta-desc');
const tagsEl = document.getElementById('meta-tags');
const ctaEl = document.getElementById('meta-cta');
const ctaLabelEl = document.getElementById('meta-cta-label');
const dotsEl = document.getElementById('conveyor-dots');
const progressBar = document.getElementById('conveyor-progress-bar');
const percentEl = document.getElementById('conveyor-percent');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const total = projects.length;

/* ------------------------------------------------------------------ */
/* DOM chrome                                                          */
/* ------------------------------------------------------------------ */
const dotButtons = projects.map((project, index) => {
  const button = document.createElement('button');
  button.className = 'c-dot';
  button.type = 'button';
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-label', project.title);
  button.setAttribute('aria-selected', 'false');
  button.addEventListener('click', () => {
    const span = section.offsetHeight - window.innerHeight;
    const target = section.offsetTop + (span * index) / (total - 1);
    window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
  if (dotsEl) dotsEl.appendChild(button);
  return button;
});

let activeIndex = -1;

function setActiveProject(index) {
  if (index === activeIndex) return;
  activeIndex = index;
  const project = projects[index];
  if (!project) return;

  if (numEl) numEl.textContent = String(index + 1).padStart(2, '0');
  if (statusEl) statusEl.textContent = project.status;
  if (titleEl) titleEl.textContent = project.title;
  if (descEl) descEl.textContent = project.desc;

  if (tagsEl) {
    tagsEl.innerHTML = '';
    project.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.textContent = tag;
      tagsEl.appendChild(li);
    });
  }

  if (ctaEl) {
    ctaEl.href = project.href;
    if (project.demo) {
      ctaEl.setAttribute('data-demo-url', project.href);
      ctaEl.setAttribute('data-demo-title', project.title + ' — Shipped Build');
    } else {
      ctaEl.removeAttribute('data-demo-url');
      ctaEl.removeAttribute('data-demo-title');
      ctaEl.setAttribute('target', '_blank');
      ctaEl.setAttribute('rel', 'noopener noreferrer');
    }
  }
  if (ctaLabelEl) ctaLabelEl.textContent = project.cta;

  dotButtons.forEach((dot, dotIndex) => {
    const isActive = dotIndex === index;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-selected', String(isActive));
  });

  if (metaBody && !reduceMotion) {
    metaBody.classList.remove('is-swapping');
    void metaBody.offsetWidth;
    metaBody.classList.add('is-swapping');
  }
}

/* ------------------------------------------------------------------ */
/* Scroll progress for the sticky stage                                */
/* ------------------------------------------------------------------ */
let targetProgress = 0;
let smoothProgress = 0;

function readProgress() {
  if (!section) return 0;
  const rect = section.getBoundingClientRect();
  const scrollable = rect.height - window.innerHeight;
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, -rect.top / scrollable));
}

/* ------------------------------------------------------------------ */
/* WebGL scene                                                         */
/* ------------------------------------------------------------------ */
let renderer;
let camera;
let scene;
let ring;
let pointer = { x: 0, y: 0 };
let pointerTarget = { x: 0, y: 0 };

function makeShadowTexture() {
  const size = 128;
  const cv = document.createElement('canvas');
  cv.width = size;
  cv.height = size;
  const ctx = cv.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(18, 24, 38, 0.5)');
  gradient.addColorStop(0.55, 'rgba(18, 24, 38, 0.18)');
  gradient.addColorStop(1, 'rgba(18, 24, 38, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(cv);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function coverTexture(texture, cardAspect) {
  const image = texture.image;
  if (!image || !image.width || !image.height) return;
  const imageAspect = image.width / image.height;
  if (imageAspect > cardAspect) {
    const repeat = cardAspect / imageAspect;
    texture.repeat.set(repeat, 1);
    texture.offset.set((1 - repeat) / 2, 0);
  } else {
    const repeat = imageAspect / cardAspect;
    texture.repeat.set(1, repeat);
    texture.offset.set(0, (1 - repeat) / 2);
  }
}

function buildRing() {
  const cardW = 4.35;
  const cardH = 2.72;
  const radius = 5.75;
  const loader = new THREE.TextureLoader();
  const shadowTexture = makeShadowTexture();
  const gold = new THREE.Color(0xb5893a);
  const group = new THREE.Group();

  projects.forEach((project, index) => {
    const angle = (index / total) * Math.PI * 2;
    const card = new THREE.Group();
    card.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
    card.rotation.y = angle;

    // soft contact shadow
    const shadow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.55
    }));
    shadow.scale.set(cardW * 1.6, cardH * 1.9, 1);
    shadow.position.set(0, -0.35, -0.12);
    card.add(shadow);

    // white matte
    const matte = new THREE.Mesh(
      new THREE.PlaneGeometry(cardW + 0.16, cardH + 0.16),
      new THREE.MeshBasicMaterial({ color: 0xfffdf8 })
    );
    matte.position.z = -0.02;
    card.add(matte);

    // screenshot
    const material = new THREE.MeshBasicMaterial({ color: 0xe8e2d4 });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(cardW, cardH), material);
    plane.position.z = 0.01;
    card.add(plane);

    loader.load(
      project.image,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 4;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        coverTexture(texture, cardW / cardH);
        material.map = texture;
        material.color.set(0xffffff);
        material.needsUpdate = true;
      },
      undefined,
      () => { material.color.set(0xdcd4c2); }
    );

    // gold hairline frame
    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.PlaneGeometry(cardW + 0.16, cardH + 0.16)),
      new THREE.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.5 })
    );
    edge.position.z = 0.02;
    card.add(edge);

    // accent tick under each card
    const tick = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.018),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(project.accent), transparent: true, opacity: 0.85 })
    );
    tick.position.set(0, -cardH / 2 - 0.2, 0.02);
    card.add(tick);

    group.add(card);
  });

  // the conveyor rail
  const rail = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.006, 8, 220),
    new THREE.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.32 })
  );
  rail.rotation.x = Math.PI / 2;
  rail.position.y = -cardH / 2 - 0.62;
  group.add(rail);

  group.position.y = 0.85;
  return group;
}

function buildDust() {
  const count = window.innerWidth < 700 ? 320 : 720;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 26;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0x9c7c47,
    size: 0.035,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    sizeAttenuation: true
  });
  return new THREE.Points(geometry, material);
}

let dust;

function buildMonogram() {
  const size = 512;
  const cv = document.createElement('canvas');
  cv.width = size;
  cv.height = size;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = 'rgba(138, 100, 29, 0.34)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 226, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 246, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(138, 100, 29, 0.5)';
  ctx.font = '600 150px Cinzel, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KR', size / 2, size / 2 - 6);
  ctx.font = '500 20px Georgia, serif';
  ctx.letterSpacing = '10px';
  ctx.fillText('SORATH', size / 2, size / 2 + 104);

  const texture = new THREE.CanvasTexture(cv);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 9),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 0.28, depthWrite: false })
  );
  mesh.position.set(0, 1.4, -9);
  return mesh;
}

function resize() {
  if (!renderer || !camera) return;
  const width = canvas.clientWidth || window.innerWidth;
  const height = canvas.clientHeight || window.innerHeight;
  renderer.setSize(width, height, false);
  const aspect = width / Math.max(1, height);
  camera.aspect = aspect;
  camera.position.z = aspect < 0.85 ? 18.6 : aspect < 1.25 ? 15 : 13.8;
  ring.position.y = aspect < 0.85 ? 1.9 : 1.3;
  camera.updateProjectionMatrix();
}

function initScene() {
  renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: window.devicePixelRatio < 2,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearAlpha(0);

  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf3ecdf, 17, 34);

  camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  camera.position.set(0, 0.55, 13.8);

  ring = buildRing();
  scene.add(ring);

  scene.add(buildMonogram());

  dust = buildDust();
  scene.add(dust);

  resize();
  window.addEventListener('resize', resize);
}

/* ------------------------------------------------------------------ */
/* Animation loop                                                      */
/* ------------------------------------------------------------------ */
const clock = new THREE.Clock();
const stepAngle = (Math.PI * 2) / total;

function render() {
  if (!renderer || !scene || !camera) return;

  const rect = section.getBoundingClientRect();
  const inView = rect.bottom > -120 && rect.top < window.innerHeight + 120;

  if (inView) {
    targetProgress = readProgress();
    const targetRotation = -targetProgress * stepAngle * (total - 1);
    const easing = reduceMotion ? 1 : 0.085;
    ring.rotation.y += (targetRotation - ring.rotation.y) * easing;

    pointer.x += (pointerTarget.x - pointer.x) * 0.05;
    pointer.y += (pointerTarget.y - pointer.y) * 0.05;
    ring.rotation.x = 0.035 + pointer.y * 0.035;
    camera.position.x = pointer.x * 0.55;
    camera.lookAt(0, 0.35, 0);

    if (dust) {
      dust.rotation.y += 0.00035;
      dust.position.y = Math.sin(clock.elapsedTime * 0.24) * 0.25;
    }

    renderer.render(scene, camera);

    const index = Math.min(total - 1, Math.max(0, Math.round(Math.abs(ring.rotation.y) / stepAngle)));
    setActiveProject(index);

    const shownProgress = Math.abs(ring.rotation.y) / (stepAngle * (total - 1));
    const pct = Math.round(shownProgress * 100);
    if (progressBar) progressBar.style.width = pct + '%';
    if (percentEl) percentEl.textContent = String(pct).padStart(2, '0');
  }

  window.requestAnimationFrame(render);
}

function start() {
  try {
    if (!canvas || !section) return;
    initScene();
    setActiveProject(0);
    render();
    window.__conveyorReady = true;
  } catch (error) {
    if (fallback) {
      fallback.hidden = false;
      if (canvas) canvas.style.display = 'none';
    }
    console.warn('3D conveyor unavailable, showing fallback grid.', error);
  }
}

if (window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', (event) => {
    pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
    pointerTarget.y = (event.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
}

start();

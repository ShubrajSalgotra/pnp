import * as THREE from 'three';

/**
 * A small scroll-driven chess scene. `progress` runs from 0 (hero) to 4 (last step);
 * piece positions and the camera are pure functions of it, so scrolling back rewinds.
 */

type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k';
type Side = 'w' | 'b';

interface Move {
  from: string;
  to: string;
  start: number;
  end: number;
}

// 1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6?? 4. Qxf7#
const MOVES: Move[] = [
  { from: 'e2', to: 'e4', start: 0.05, end: 0.55 },
  { from: 'e7', to: 'e5', start: 0.45, end: 0.95 },
  { from: 'f1', to: 'c4', start: 1.08, end: 1.58 },
  { from: 'b8', to: 'c6', start: 1.45, end: 1.95 },
  { from: 'd1', to: 'h5', start: 2.08, end: 2.58 },
  { from: 'g8', to: 'f6', start: 2.45, end: 2.95 },
  { from: 'h5', to: 'f7', start: 3.1, end: 3.85 }
];

const HIGHLIGHTS: { square: string; color: number; from: number; to: number }[] = [
  { square: 'e4', color: 0xe6ad20, from: 0.5, to: 1.2 },
  { square: 'f7', color: 0xe6ad20, from: 1.65, to: 3.4 },
  { square: 'f6', color: 0xd9534f, from: 2.9, to: 3.4 },
  { square: 'f7', color: 0x2c8a55, from: 3.75, to: 9 },
  { square: 'e8', color: 0xd9534f, from: 3.8, to: 9 }
];

// Height angle of the camera at the hero and at each story step.
const ELEVATION = [0.66, 0.84, 0.9, 0.9, 0.84];
const START_AZIMUTH = -0.38;
/** One full turn at a constant rate, from the section arriving until the last step. */
const TURN_PER_STEP = (Math.PI * 2) / (ELEVATION.length - 1);
/** Every direction the turning board is seen from, so it never gets cut off. */
const FULL_TURN = Array.from({ length: 24 }, (_, index) => (index / 24) * Math.PI * 2);
/** Stiffness of the spring that follows the scroll position. Higher is snappier. */
const FOLLOW = 7;

// Outline the camera keeps in frame: the board's corners and the tallest pieces on the back ranks.
const FRAME_POINTS: [number, number, number][] = [];
[-1, 1].forEach((sx) => {
  [-1, 1].forEach((sz) => {
    FRAME_POINTS.push([4.35 * sx, -0.42, 4.35 * sz], [4.35 * sx, -0.06, 4.35 * sz], [3.6 * sx, 1.05, 3.6 * sz]);
  });
  FRAME_POINTS.push([0.6, 1.6, 3.5 * sx]);
});

// Side profiles [radius, height] spun around the vertical axis.
const PROFILES: Record<PieceType, [number, number][]> = {
  p: [[0, 0], [0.32, 0], [0.32, 0.09], [0.22, 0.15], [0.13, 0.42], [0.2, 0.46], [0.12, 0.5], [0.18, 0.6], [0.17, 0.7], [0.1, 0.77], [0, 0.79]],
  r: [[0, 0], [0.35, 0], [0.35, 0.1], [0.25, 0.17], [0.2, 0.65], [0.28, 0.7], [0.28, 0.93], [0.19, 0.93], [0.19, 0.85], [0, 0.85]],
  n: [[0, 0], [0.35, 0], [0.35, 0.1], [0.24, 0.17], [0.2, 0.3], [0, 0.3]],
  b: [[0, 0], [0.34, 0], [0.34, 0.09], [0.22, 0.16], [0.11, 0.6], [0.2, 0.65], [0.11, 0.7], [0.18, 0.86], [0.12, 1.03], [0.03, 1.12], [0.07, 1.17], [0, 1.22]],
  q: [[0, 0], [0.38, 0], [0.38, 0.1], [0.27, 0.18], [0.13, 0.78], [0.23, 0.84], [0.14, 0.9], [0.27, 1.2], [0.14, 1.17], [0.06, 1.25], [0.09, 1.32], [0, 1.37]],
  k: [[0, 0], [0.39, 0], [0.39, 0.1], [0.28, 0.18], [0.15, 0.84], [0.25, 0.9], [0.16, 0.96], [0.24, 1.2], [0.1, 1.28], [0, 1.28]]
};

const BACK_RANK: PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];

const squareToWorld = (square: string) => ({
  x: square.charCodeAt(0) - 97 - 3.5,
  z: 3.5 - (Number(square[1]) - 1)
});

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Smooth curve through a list of keyframe values: no stop-and-start at each step. */
const spline = (values: number[], at: number) => {
  const last = values.length - 1;
  const index = Math.min(last - 1, Math.max(0, Math.floor(at)));
  const t = clamp01(at - index);
  const p0 = values[Math.max(0, index - 1)];
  const p1 = values[index];
  const p2 = values[index + 1];
  const p3 = values[Math.min(last, index + 2)];
  return p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0)));
};

interface Framing {
  distance: number;
  x: number;
  y: number;
  z: number;
}

/** Closest camera distance and look-at point at which the whole board fills the view. */
const frameBoard = (
  azimuths: number[],
  elevation: number,
  halfFov: number,
  aspect: number,
  spinning = false
): Framing => {
  const tanY = Math.tan(halfFov) * 0.96; // small breathing space around the board
  const tanX = tanY * aspect;
  const target = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();
  const up = new THREE.Vector3();
  const point = new THREE.Vector3();

  const lookFrom = (azimuth: number) => {
    forward.set(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.cos(azimuth) * Math.cos(elevation));
    right.set(Math.cos(azimuth), 0, -Math.sin(azimuth));
    up.crossVectors(forward, right);
  };

  const fitDistance = () => {
    let distance = 0;
    for (const azimuth of azimuths) {
      lookFrom(azimuth);
      for (const [px, py, pz] of FRAME_POINTS) {
        point.set(px, py, pz).sub(target);
        const toward = point.dot(forward);
        distance = Math.max(distance, toward + Math.abs(point.dot(right)) / tanX, toward + Math.abs(point.dot(up)) / tanY);
      }
    }
    return distance;
  };

  // Moves the look-at point to the middle of what the last (central) view shows.
  const recentre = (distance: number) => {
    const screen = FRAME_POINTS.map(([px, py, pz]) => {
      point.set(px, py, pz).sub(target);
      const depth = distance - point.dot(forward);
      return [point.dot(right) / depth, point.dot(up) / depth];
    });
    const middle = (axis: number) => {
      const values = screen.map((item) => item[axis]);
      return (Math.min(...values) + Math.max(...values)) / 2;
    };
    // A turning board must stay centred on its own axis, so only its height is adjusted.
    if (spinning) target.y += (middle(1) * distance) / Math.cos(elevation);
    else target.addScaledVector(right, middle(0) * distance).addScaledVector(up, middle(1) * distance);
  };

  // Fit, re-centre, and fit again.
  recentre(fitDistance());
  recentre(fitDistance());
  recentre(fitDistance());
  const distance = fitDistance();

  return { distance, x: target.x, y: target.y, z: target.z };
};

export function createChessScene(container: HTMLElement, getProgress: () => number) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; // refreshed only when a piece moves
  const canvas = renderer.domElement;
  canvas.style.display = 'block';
  canvas.setAttribute('aria-hidden', 'true');
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };
  const standard = (color: number, roughness = 0.55, metalness = 0.05) =>
    track(new THREE.MeshStandardMaterial({ color, roughness, metalness }));

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9fad9f, 1.5));
  const sun = new THREE.DirectionalLight(0xfff4e0, 1.7);
  sun.position.set(-5, 10, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -7;
  sun.shadow.camera.right = 7;
  sun.shadow.camera.top = 7;
  sun.shadow.camera.bottom = -7;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  const addMesh = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D = scene) => {
    const mesh = new THREE.Mesh(geometry, material);
    parent.add(mesh);
    return mesh;
  };

  // Board
  const frame = addMesh(track(new THREE.BoxGeometry(8.7, 0.36, 8.7)), standard(0x1d4a34, 0.5));
  frame.position.y = -0.24;
  const trim = addMesh(track(new THREE.BoxGeometry(8.16, 0.04, 8.16)), standard(0xc99012, 0.35, 0.5));
  trim.position.y = -0.065;

  const squareGeometry = track(new THREE.BoxGeometry(1, 0.1, 1));
  const lightSquare = standard(0xece7d8, 0.75);
  const darkSquare = standard(0x8aa893, 0.7);
  for (let file = 0; file < 8; file += 1) {
    for (let rank = 0; rank < 8; rank += 1) {
      const square = addMesh(squareGeometry, (file + rank) % 2 === 0 ? darkSquare : lightSquare);
      square.position.set(file - 3.5, -0.05, 3.5 - rank);
      square.receiveShadow = true;
    }
  }

  const highlightGeometry = track(new THREE.PlaneGeometry(0.96, 0.96));
  const highlights = HIGHLIGHTS.map((item) => {
    const material = track(new THREE.MeshBasicMaterial({ color: item.color, transparent: true, opacity: 0, depthWrite: false }));
    const mesh = addMesh(highlightGeometry, material);
    const { x, z } = squareToWorld(item.square);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.006, z);
    return { ...item, mesh, material };
  });

  // Pieces
  const lathe = {} as Record<PieceType, THREE.BufferGeometry>;
  (Object.keys(PROFILES) as PieceType[]).forEach((type) => {
    lathe[type] = track(new THREE.LatheGeometry(PROFILES[type].map(([r, y]) => new THREE.Vector2(r, y)), 28));
  });

  const horse = new THREE.Shape();
  horse.moveTo(-0.2, 0);
  horse.quadraticCurveTo(-0.3, 0.45, -0.08, 0.68);
  horse.lineTo(-0.06, 0.82);
  horse.lineTo(0.06, 0.7);
  horse.quadraticCurveTo(0.2, 0.64, 0.32, 0.4);
  horse.lineTo(0.25, 0.3);
  horse.quadraticCurveTo(0.12, 0.37, 0.04, 0.34);
  horse.quadraticCurveTo(0.2, 0.18, 0.18, 0);
  horse.closePath();
  const horseGeometry = track(
    new THREE.ExtrudeGeometry(horse, { depth: 0.16, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 2 })
  );
  horseGeometry.translate(0, 0, -0.08);
  const crossUpright = track(new THREE.BoxGeometry(0.07, 0.28, 0.07));
  const crossBar = track(new THREE.BoxGeometry(0.2, 0.07, 0.07));

  const materials: Record<Side, THREE.MeshStandardMaterial> = {
    w: standard(0xf2e2bd, 0.36),
    b: standard(0x24382d, 0.34, 0.15)
  };

  const pieces = new Map<string, THREE.Group>();
  const addPiece = (type: PieceType, side: Side, square: string) => {
    const group = new THREE.Group();
    const material = materials[side];
    addMesh(lathe[type], material, group);
    if (type === 'n') {
      const head = addMesh(horseGeometry, material, group);
      head.position.y = 0.28;
      head.rotation.y = side === 'w' ? Math.PI / 2 : -Math.PI / 2;
    }
    if (type === 'k') {
      addMesh(crossUpright, material, group).position.y = 1.4;
      addMesh(crossBar, material, group).position.y = 1.43;
    }
    group.traverse((child) => {
      child.castShadow = true;
      child.receiveShadow = true;
    });
    const { x, z } = squareToWorld(square);
    group.position.set(x, 0, z);
    scene.add(group);
    pieces.set(square, group);
  };

  'abcdefgh'.split('').forEach((file, index) => {
    addPiece(BACK_RANK[index], 'w', `${file}1`);
    addPiece('p', 'w', `${file}2`);
    addPiece('p', 'b', `${file}7`);
    addPiece(BACK_RANK[index], 'b', `${file}8`);
  });

  // Resolve which mesh each move drives, by replaying the game once.
  const occupancy = new Map(pieces);
  const animations: (Move & { piece: THREE.Group; captured?: THREE.Group })[] = [];
  MOVES.forEach((move) => {
    const piece = occupancy.get(move.from);
    if (!piece) return;
    animations.push({ ...move, piece, captured: occupancy.get(move.to) });
    occupancy.delete(move.from);
    occupancy.set(move.to, piece);
  });
  const home = new Map<THREE.Group, THREE.Vector3>();
  pieces.forEach((piece) => home.set(piece, piece.position.clone()));

  /** Places the pieces; the returned key changes only when one of them has moved. */
  const applyBoard = (progress: number) => {
    let pose = '';
    home.forEach((position, piece) => {
      piece.position.copy(position);
      piece.scale.setScalar(1);
      piece.visible = true;
    });
    animations.forEach((move) => {
      const t = ease(clamp01((progress - move.start) / (move.end - move.start)));
      pose += `${t.toFixed(3)},`;
      if (t <= 0) return;
      const from = squareToWorld(move.from);
      const to = squareToWorld(move.to);
      move.piece.position.set(lerp(from.x, to.x, t), Math.sin(Math.PI * t) * 0.9, lerp(from.z, to.z, t));
      if (move.captured) {
        const gone = clamp01((t - 0.55) / 0.45);
        move.captured.scale.setScalar(Math.max(0.001, 1 - gone));
        move.captured.visible = gone < 1;
      }
    });
    highlights.forEach((item) => {
      const fadeIn = clamp01((progress - item.from) / 0.2);
      const fadeOut = clamp01((item.to - progress) / 0.2);
      item.material.opacity = 0.6 * Math.min(fadeIn, fadeOut);
      item.mesh.visible = item.material.opacity > 0.01;
    });
    return pose;
  };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: 0, y: 0 };
  const smoothPointer = { x: 0, y: 0 };
  const onPointerMove = (event: PointerEvent) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    pointer.x = event.clientX / window.innerWidth - 0.5;
    pointer.y = event.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  let width = 0;
  let height = 0;
  let dirty = true;
  let framing: Framing[] = [];
  const resize = () => {
    width = container.clientWidth;
    height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    // The hero pose only sways, so it can be closer; the story poses allow a full turn.
    framing = ELEVATION.map((elevation, index) =>
      index === 0
        ? frameBoard([START_AZIMUTH - 0.2, START_AZIMUTH + 0.2, START_AZIMUTH], elevation, halfFov, camera.aspect)
        : frameBoard(FULL_TURN, elevation, halfFov, camera.aspect, true)
    );
    dirty = true;
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  let current = getProgress();
  let velocity = 0;
  let drawn = -1;
  let shadowPose = '';
  let last = performance.now();
  let frameId = 0;

  const render = (now: number) => {
    frameId = requestAnimationFrame(render);
    const delta = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!width || !height) return;

    const target = getProgress();
    // A critically damped spring: speed builds and fades gradually, so separate mouse wheel
    // clicks blend into one movement. Driven by the user's scrolling, so kept with reduced motion.
    velocity += (FOLLOW * FOLLOW * (target - current) - 2 * FOLLOW * velocity) * delta;
    current = Math.min(ELEVATION.length - 1, Math.max(0, current + velocity * delta));
    if (Math.abs(target - current) < 0.0005 && Math.abs(velocity) < 0.002) {
      current = target;
      velocity = 0;
    }

    const pointerShift = Math.abs(pointer.x - smoothPointer.x) + Math.abs(pointer.y - smoothPointer.y);
    smoothPointer.x += (pointer.x - smoothPointer.x) * (1 - Math.exp(-delta * 4));
    smoothPointer.y += (pointer.y - smoothPointer.y) * (1 - Math.exp(-delta * 4));

    // The board only sways in the hero; later on we redraw just when something changes.
    const idle = reducedMotion ? 0 : clamp01(1 - current * 2); // sway in the hero only
    const boardChanged = current !== drawn;
    if (!dirty && !boardChanged && idle === 0 && pointerShift < 0.001) return;

    if (boardChanged || dirty) {
      const pose = applyBoard(current);
      if (dirty || pose !== shadowPose) renderer.shadowMap.needsUpdate = true;
      shadowPose = pose;
      drawn = current;
    }
    dirty = false;

    const along = (values: number[]) => spline(values, current);
    const azimuth = START_AZIMUTH + current * TURN_PER_STEP + Math.sin(now / 3200) * 0.1 * idle + smoothPointer.x * 0.14;
    const elevation = along(ELEVATION) + smoothPointer.y * 0.07;
    const distance = along(framing.map((item) => item.distance));
    const x = along(framing.map((item) => item.x));
    const y = along(framing.map((item) => item.y));
    const z = along(framing.map((item) => item.z));

    camera.position.set(
      x + Math.sin(azimuth) * Math.cos(elevation) * distance,
      y + Math.sin(elevation) * distance,
      z + Math.cos(azimuth) * Math.cos(elevation) * distance
    );
    camera.lookAt(x, y, z);
    renderer.render(scene, camera);
  };

  const start = () => {
    if (frameId) return;
    last = performance.now();
    dirty = true;
    frameId = requestAnimationFrame(render);
  };
  const stop = () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
  };
  const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
  visibility.observe(container);

  return () => {
    stop();
    visibility.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    disposables.forEach((item) => item.dispose());
    sun.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}

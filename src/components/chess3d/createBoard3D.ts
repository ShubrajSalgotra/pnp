import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment';
import type { PieceKind } from '../chess/PawnsposesPiece';
import { createPieceParts } from './pieceModels';

export type BoardView = 'white' | 'black' | 'top';
type Side = 'w' | 'b';

export interface PlacedPiece {
  square: string;
  type: PieceKind;
  color: Side;
}

export interface BoardMarks {
  selected?: string | null;
  targets?: { to: string; isCapture: boolean }[];
  lastMove?: { from: string; to: string } | null;
  check?: string | null;
}

const FILES = 'abcdefgh';
const MOVE_MS = 320;

/** Camera height angle and the side it looks from, per preset. */
const VIEWS: Record<BoardView, { azimuth: number; polar: number }> = {
  white: { azimuth: 0, polar: 0.86 },
  black: { azimuth: Math.PI, polar: 0.86 },
  top: { azimuth: 0, polar: 0.001 },
};

const squareToWorld = (square: string) => ({
  x: FILES.indexOf(square[0]) - 3.5,
  z: 3.5 - (Number(square[1]) - 1),
});

const ease = (t: number) => t * t * (3 - 2 * t);

export function createBoard3D(container: HTMLElement, onSquare: (square: string) => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; // refreshed only when a piece moves
  const canvas = renderer.domElement;
  canvas.style.display = 'block';
  canvas.style.cursor = 'pointer';
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Soft studio reflections give the pieces their shape.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment(renderer);
  scene.environment = track(pmrem.fromScene(room, 0.04)).texture;
  pmrem.dispose();

  const material = (color: number, roughness: number, envMapIntensity = 0.35) =>
    track(new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, envMapIntensity }));

  scene.add(new THREE.HemisphereLight(0xffffff, 0x6d8575, 0.75));
  const sun = new THREE.DirectionalLight(0xfff6e6, 1.7);
  sun.position.set(-3, 12, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.015;
  sun.shadow.radius = 3;
  scene.add(sun);

  const addMesh = (
    geometry: THREE.BufferGeometry,
    surface: THREE.Material,
    parent: THREE.Object3D = scene
  ) => {
    const mesh = new THREE.Mesh(geometry, surface);
    parent.add(mesh);
    return mesh;
  };

  // Board
  const frame = addMesh(track(new THREE.BoxGeometry(8.9, 0.42, 8.9)), material(0x143524, 0.7, 0.1));
  frame.position.y = -0.275;
  frame.receiveShadow = true;

  const squareGeometry = track(new THREE.BoxGeometry(1, 0.1, 1));
  const lightSquare = material(0xecebdd, 0.8, 0.15);
  const darkSquare = material(0x3d7555, 0.75, 0.15);
  const squares: THREE.Mesh[] = [];
  for (let file = 0; file < 8; file += 1) {
    for (let rank = 1; rank <= 8; rank += 1) {
      const name = `${FILES[file]}${rank}`;
      const mesh = addMesh(squareGeometry, (file + rank) % 2 === 1 ? darkSquare : lightSquare);
      const { x, z } = squareToWorld(name);
      mesh.position.set(x, -0.05, z);
      mesh.receiveShadow = true;
      mesh.userData.square = name;
      squares.push(mesh);
    }
  }

  // Coordinates, printed on all four sides of the frame.
  const labelGeometry = track(new THREE.PlaneGeometry(0.34, 0.34));
  const addLabel = (text: string, x: number, z: number, turn: number) => {
    const surface = document.createElement('canvas');
    surface.width = surface.height = 96;
    const context = surface.getContext('2d')!;
    context.fillStyle = '#e4e2cf';
    context.font = '700 60px Georgia, serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, 48, 50);
    const map = track(new THREE.CanvasTexture(surface));
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const label = addMesh(
      labelGeometry,
      track(new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }))
    );
    label.rotation.set(-Math.PI / 2, 0, turn);
    label.position.set(x, -0.062, z);
  };
  for (let index = 0; index < 8; index += 1) {
    const offset = index - 3.5;
    addLabel(FILES[index], offset, 4.22, 0);
    addLabel(FILES[index], offset, -4.22, Math.PI);
    addLabel(String(index + 1), -4.22, -offset, 0);
    addLabel(String(index + 1), 4.22, -offset, Math.PI);
  }

  // Square marks
  const tile = track(new THREE.PlaneGeometry(1, 1));
  const dot = track(new THREE.CircleGeometry(0.15, 32));
  const ring = track(new THREE.RingGeometry(0.4, 0.48, 48));
  const flat = (color: number, opacity: number) =>
    track(new THREE.MeshBasicMaterial({ color, opacity, transparent: true, depthWrite: false }));
  const markStyle = {
    last: flat(0xe6c34a, 0.45),
    selected: flat(0xf2c230, 0.7),
    check: flat(0xe0483d, 0.75),
    target: flat(0x0b1f14, 0.38),
    capture: flat(0xf2c230, 0.95),
  };
  const marks = new THREE.Group();
  scene.add(marks);
  const addMark = (square: string, geometry: THREE.BufferGeometry, surface: THREE.Material, lift: number) => {
    const mesh = addMesh(geometry, surface, marks);
    const { x, z } = squareToWorld(square);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, lift, z);
  };

  // Pieces
  const surfaces = {
    w: { body: material(0xe4dcc2, 0.4, 0.25), detail: material(0x1f3329, 0.5) },
    b: { body: material(0x13241b, 0.3, 0.55), detail: material(0xf1eede, 0.5) },
  };
  const models = {} as Record<PieceKind, ReturnType<typeof createPieceParts>>;
  (['p', 'r', 'n', 'b', 'q', 'k'] as PieceKind[]).forEach((kind) => {
    models[kind] = createPieceParts(kind);
    models[kind].forEach((part) => track(part.geometry));
  });

  const pieces = new Map<string, THREE.Group>();
  const buildPiece = ({ square, type, color }: PlacedPiece) => {
    const group = new THREE.Group();
    models[type].forEach((part) => {
      const mesh = addMesh(part.geometry, surfaces[color][part.isDetail ? 'detail' : 'body'], group);
      mesh.castShadow = !part.isDetail;
      mesh.receiveShadow = true;
    });
    // Knights show their profile to both players, heads turned towards the centre.
    if (type === 'n') {
      const forward = color === 'w' ? 1 : -1;
      group.rotation.y = FILES.indexOf(square[0]) < 4 ? Math.PI + forward * 0.5 : -forward * 0.5;
    }
    const { x, z } = squareToWorld(square);
    group.position.set(x, 0, z);
    group.userData = { square, type, color };
    scene.add(group);
    return group;
  };

  let dirty = true;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glides: { piece: THREE.Group; from: THREE.Vector3; to: THREE.Vector3; start: number }[] = [];

  /**
   * Makes the board show `position`. Pieces that only changed square glide there;
   * captured pieces are removed and new ones (reset, undo, promotion) are created.
   */
  const setPosition = (position: PlacedPiece[]) => {
    const wanted = new Map(position.map((item) => [item.square, item]));
    const loose: THREE.Group[] = [];
    pieces.forEach((piece, square) => {
      const next = wanted.get(square);
      if (next && next.type === piece.userData.type && next.color === piece.userData.color) {
        wanted.delete(square);
      } else {
        pieces.delete(square);
        loose.push(piece);
      }
    });
    wanted.forEach((item) => {
      const index = loose.findIndex(
        (piece) => piece.userData.type === item.type && piece.userData.color === item.color
      );
      let piece: THREE.Group;
      if (index >= 0 && !reducedMotion) {
        piece = loose.splice(index, 1)[0];
        piece.userData.square = item.square;
        const { x, z } = squareToWorld(item.square);
        glides.push({
          piece,
          from: piece.position.clone(),
          to: new THREE.Vector3(x, 0, z),
          start: performance.now(),
        });
      } else {
        piece = buildPiece(item);
      }
      pieces.set(item.square, piece);
    });
    loose.forEach((piece) => scene.remove(piece));
    dirty = true;
  };

  const setMarks = ({ selected, targets = [], lastMove, check }: BoardMarks) => {
    marks.clear();
    if (lastMove) {
      addMark(lastMove.from, tile, markStyle.last, 0.003);
      addMark(lastMove.to, tile, markStyle.last, 0.003);
    }
    if (check) addMark(check, tile, markStyle.check, 0.004);
    if (selected) addMark(selected, tile, markStyle.selected, 0.005);
    targets.forEach(({ to, isCapture }) =>
      addMark(to, isCapture ? ring : dot, isCapture ? markStyle.capture : markStyle.target, 0.007)
    );
    dirty = true;
  };

  // Camera
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.rotateSpeed = 0.7;
  controls.maxPolarAngle = 1.25;

  let fitDistance = 18;
  let flight: { from: THREE.Spherical; to: THREE.Spherical; start: number } | null = null;
  const placeCamera = (spherical: THREE.Spherical) => {
    camera.position.setFromSpherical(spherical);
    camera.lookAt(controls.target);
  };
  const setView = (view: BoardView, animate = true) => {
    const { azimuth, polar } = VIEWS[view];
    const to = new THREE.Spherical(fitDistance, polar, azimuth);
    const from = new THREE.Spherical().setFromVector3(camera.position);
    // Turn the short way round.
    const turn = Math.atan2(Math.sin(to.theta - from.theta), Math.cos(to.theta - from.theta));
    to.theta = from.theta + turn;
    if (animate && !reducedMotion) {
      flight = { from, to, start: performance.now() };
    } else {
      placeCamera(to);
    }
    dirty = true;
  };

  let started = false;
  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Distance at which the whole board fits, in wide and tall containers alike.
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const halfWidthFov = Math.atan(Math.tan(halfFov) * camera.aspect);
    const previous = fitDistance;
    fitDistance = Math.max(4.65 / Math.tan(halfFov), 5.0 / Math.tan(halfWidthFov));
    controls.minDistance = fitDistance * 0.6;
    controls.maxDistance = fitDistance * 1.35;
    if (started) {
      camera.position.multiplyScalar(fitDistance / previous);
    } else {
      started = true;
      setView('white', false);
    }
    dirty = true;
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  // A click selects a square; a drag only rotates the board.
  const raycaster = new THREE.Raycaster();
  let press: { x: number; y: number } | null = null;
  const onPointerDown = (event: PointerEvent) => {
    flight = null;
    press = event.isPrimary && event.button === 0 ? { x: event.clientX, y: event.clientY } : null;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!press || Math.hypot(event.clientX - press.x, event.clientY - press.y) > 6) return;
    press = null;
    const bounds = canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1
    );
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects([...Array.from(pieces.values()), ...squares], true)[0];
    let target: THREE.Object3D | null = hit?.object ?? null;
    while (target && !target.userData.square) target = target.parent;
    if (target) onSquare(target.userData.square);
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  let frameId = 0;
  const render = () => {
    frameId = requestAnimationFrame(render);
    const now = performance.now();
    if (flight) {
      const t = ease(Math.min(1, (now - flight.start) / 700));
      const { from, to } = flight;
      placeCamera(
        new THREE.Spherical(
          THREE.MathUtils.lerp(from.radius, to.radius, t),
          THREE.MathUtils.lerp(from.phi, to.phi, t),
          THREE.MathUtils.lerp(from.theta, to.theta, t)
        )
      );
      if (t === 1) flight = null;
      dirty = true;
    }
    if (controls.update()) dirty = true;
    for (let index = glides.length - 1; index >= 0; index -= 1) {
      const { piece, from, to, start } = glides[index];
      const t = ease(Math.min(1, (now - start) / MOVE_MS));
      piece.position.lerpVectors(from, to, t);
      piece.position.y = Math.sin(Math.PI * t) * 0.6;
      if (t === 1) glides.splice(index, 1);
      renderer.shadowMap.needsUpdate = true;
      dirty = true;
    }
    if (!dirty) return;
    // Also refresh shadows after pieces were added or removed.
    renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    dirty = false;
  };
  render();

  const dispose = () => {
    cancelAnimationFrame(frameId);
    resizeObserver.disconnect();
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointerup', onPointerUp);
    controls.dispose();
    disposables.forEach((item) => item.dispose());
    sun.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };

  return { setPosition, setMarks, setView, dispose };
}

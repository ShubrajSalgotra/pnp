import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry';
import type { PieceKind } from '../chess/PawnsposesPiece';

/**
 * 3D version of the flat Pawnsposes set. One board square is 1 unit.
 * The signature is kept: every figure sits just above its base, joined by a recessed core.
 */

interface PiecePart {
  geometry: THREE.BufferGeometry;
  /** Contrast-coloured marks (knight eyes, bishop slit). */
  isDetail?: boolean;
}

const BASE_HEIGHT = 0.13;
const GAP = 0.055;
/** Height at which every figure starts. */
const FLOOR = BASE_HEIGHT + GAP;

const BASE_RADIUS: Record<PieceKind, number> = { p: 0.3, r: 0.35, n: 0.35, b: 0.34, q: 0.37, k: 0.38 };

const lathe = (path: THREE.Path) => new THREE.LatheGeometry(path.getPoints(14), 48);

/** A disc with softly rounded edges. */
const disc = (radius: number, bottom: number, height: number) => {
  const edge = Math.min(0.045, height / 2);
  const top = bottom + height;
  const path = new THREE.Path();
  path.moveTo(0, bottom);
  path.lineTo(radius - edge, bottom);
  path.quadraticCurveTo(radius, bottom, radius, bottom + edge);
  path.lineTo(radius, top - edge);
  path.quadraticCurveTo(radius, top, radius - edge, top);
  path.lineTo(0, top);
  return lathe(path);
};

/** Starts a figure profile at the shared floor with a rounded lower rim. */
const figure = (radius: number) => {
  const path = new THREE.Path();
  path.moveTo(0, FLOOR);
  path.lineTo(radius - 0.03, FLOOR);
  path.quadraticCurveTo(radius, FLOOR, radius, FLOOR + 0.035);
  return path;
};

const pawn = (): PiecePart[] => {
  const body = figure(0.25);
  body.bezierCurveTo(0.24, 0.38, 0.16, 0.46, 0.08, 0.5);
  body.lineTo(0, 0.5);
  const head = new THREE.SphereGeometry(0.165, 40, 28);
  head.translate(0, 0.62, 0);
  return [{ geometry: lathe(body) }, { geometry: head }];
};

const rook = (): PiecePart[] => {
  const body = figure(0.28);
  body.quadraticCurveTo(0.19, 0.46, 0.2, 0.68);
  body.lineTo(0.29, 0.76);
  body.lineTo(0.29, 0.86);
  body.quadraticCurveTo(0.29, 0.89, 0.26, 0.89);
  body.lineTo(0, 0.89);
  const parts: PiecePart[] = [{ geometry: lathe(body) }];

  // Four battlements: slices of a ring, extruded upwards.
  for (let index = 0; index < 4; index += 1) {
    const start = (index * Math.PI) / 2 + 0.24;
    const end = start + Math.PI / 2 - 0.48;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.275, start, end, false);
    shape.absarc(0, 0, 0.17, end, start, true);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelSize: 0.012,
      bevelThickness: 0.012,
      bevelSegments: 2,
      curveSegments: 16,
    });
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, 0.88, 0);
    parts.push({ geometry });
  }
  return parts;
};

/** The flat knight outline, extruded, so 2D and 3D share one silhouette. */
const knight = (): PiecePart[] => {
  const scale = 0.0138;
  const x = (value: number) => (value - 51) * scale;
  const y = (value: number) => (74 - value) * scale;
  const shape = new THREE.Shape();
  const curve = (a: number, b: number, c: number, d: number, e: number, f: number) =>
    shape.bezierCurveTo(x(a), y(b), x(c), y(d), x(e), y(f));
  shape.moveTo(x(32), y(74));
  curve(32, 61, 41, 56, 47, 47);
  curve(41, 50, 38, 55, 31, 55);
  curve(25, 55, 21, 50, 22.5, 44);
  shape.lineTo(x(38), y(22));
  shape.lineTo(x(40), y(10));
  shape.lineTo(x(51), y(18));
  curve(67, 20, 76, 34, 76, 51);
  curve(76, 60, 73, 67, 72, 74);
  shape.closePath();

  const depth = 0.12;
  const bevel = 0.055;
  const head = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.025,
    bevelOffset: -0.025,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 20,
  });
  head.translate(0, FLOOR, -depth / 2);

  const eyes = [1, -1].map((side): PiecePart => {
    const geometry = new THREE.SphereGeometry(0.034, 20, 14);
    geometry.scale(1, 1, 0.45);
    geometry.translate(x(43), FLOOR + y(31), side * (depth / 2 + bevel));
    return { geometry, isDetail: true };
  });
  return [{ geometry: head }, ...eyes];
};

const bishop = (): PiecePart[] => {
  const body = figure(0.24);
  body.quadraticCurveTo(0.12, 0.28, 0.11, 0.46);
  body.bezierCurveTo(0.27, 0.58, 0.31, 0.82, 0, 1.17);
  // A slit on each face, laid along the curve of the mitre.
  const slits = [1, -1].map((side): PiecePart => {
    const points = [-1, -0.5, 0, 0.5, 1].map((t) => {
      const height = 0.79 + t * 0.12;
      const radius = 0.222 - Math.max(0, t) * 0.062 - Math.max(0, -t) * 0.008;
      const across = t * 0.085 * side;
      return new THREE.Vector3(across, height, side * Math.sqrt(radius * radius - across * across));
    });
    const geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 24, 0.019, 10);
    return { geometry, isDetail: true };
  });
  return [{ geometry: lathe(body) }, ...slits];
};

const queen = (): PiecePart[] => {
  const body = figure(0.28);
  body.quadraticCurveTo(0.12, 0.42, 0.13, 0.7);
  body.lineTo(0.28, 1.14);
  body.quadraticCurveTo(0.29, 1.18, 0.24, 1.17);
  body.quadraticCurveTo(0.12, 1.1, 0, 1.15);
  const parts: PiecePart[] = [{ geometry: lathe(body) }];
  for (let index = 0; index < 6; index += 1) {
    const angle = (index * Math.PI) / 3;
    const pearl = new THREE.SphereGeometry(0.055, 24, 16);
    pearl.translate(Math.cos(angle) * 0.255, 1.22, Math.sin(angle) * 0.255);
    parts.push({ geometry: pearl });
  }
  const crown = new THREE.SphereGeometry(0.085, 28, 20);
  crown.translate(0, 1.26, 0);
  return [...parts, { geometry: crown }];
};

const king = (): PiecePart[] => {
  const body = figure(0.29);
  body.quadraticCurveTo(0.12, 0.42, 0.14, 0.7);
  body.bezierCurveTo(0.36, 0.86, 0.34, 1.17, 0.16, 1.18);
  body.quadraticCurveTo(0.07, 1.19, 0, 1.22);
  const upright = new RoundedBoxGeometry(0.095, 0.36, 0.095, 3, 0.022);
  upright.translate(0, 1.36, 0);
  const bar = new RoundedBoxGeometry(0.27, 0.095, 0.095, 3, 0.022);
  bar.translate(0, 1.4, 0);
  return [{ geometry: lathe(body) }, { geometry: upright }, { geometry: bar }];
};

const FIGURES: Record<PieceKind, () => PiecePart[]> = {
  p: pawn,
  r: rook,
  n: knight,
  b: bishop,
  q: queen,
  k: king,
};

export const createPieceParts = (kind: PieceKind): PiecePart[] => [
  { geometry: disc(BASE_RADIUS[kind], 0, BASE_HEIGHT) },
  { geometry: disc(BASE_RADIUS[kind] * 0.42, BASE_HEIGHT - 0.01, GAP + 0.02) },
  ...FIGURES[kind](),
];

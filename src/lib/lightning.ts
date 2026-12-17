import { random } from "./motion";

type Point = [x: number, y: number];
export type Line = { points: Point[]; width: number };
type Bolt = { lines: Line[]; born: number };

export const GREEN = "46,230,92";
const CORE = "226,255,233";
/** How long one bolt stays visible, in milliseconds. */
const LIFE = 680;

/** A jagged line: split it in half repeatedly, pushing each midpoint off to the side. */
export function jagged(x1: number, y1: number, x2: number, y2: number, roughness: number): Point[] {
  let points: Point[] = [
    [x1, y1],
    [x2, y2],
  ];
  const length = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / length;
  const uy = (y2 - y1) / length;

  for (let reach = length * roughness; reach > 5; reach *= 0.54) {
    points = points.flatMap((point, i): Point[] => {
      if (i === 0) return [point];
      const previous = points[i - 1];
      const across = random(-reach, reach);
      const along = random(-reach, reach) * 0.35;
      return [
        [(point[0] + previous[0]) / 2 - uy * across + ux * along, (point[1] + previous[1]) / 2 + ux * across + uy * along],
        point,
      ];
    });
  }
  return points;
}

/** A random point along the line, between two fractions of its length. */
export const pointAlong = (points: Point[], from: number, to: number) => points[Math.floor(points.length * random(from, to))];

type Stroke = (color: string, alpha: number) => string | CanvasGradient;

/** Keeps a set of fading bolts and redraws only while at least one is visible. */
export function createStorm(canvas: HTMLCanvasElement, onFrame: (ctx: CanvasRenderingContext2D, glow: number) => Stroke) {
  const ctx = canvas.getContext("2d");
  let bolts: Bolt[] = [];
  let frame = 0;

  const draw = (now: number) => {
    if (!ctx) return;
    bolts = bolts.filter((bolt) => now - bolt.born < LIFE);
    const glow = bolts.reduce((max, bolt) => Math.max(max, Math.min(1, 1 - (now - bolt.born) / LIFE) ** 2), 0);
    const stroke = onFrame(ctx, glow);

    ctx.lineJoin = "miter";
    ctx.lineCap = "round";
    for (const bolt of bolts) {
      const left = Math.min(1, 1 - (now - bolt.born) / LIFE);
      const alpha = Math.min(1, left * left * 1.7);
      const layers: [grow: number, color: string, alpha: number][] = [
        [5, GREEN, 0.2],
        [2.4, GREEN, 0.85],
        [1, CORE, 1],
      ];
      for (const [grow, color, strength] of layers) {
        ctx.strokeStyle = stroke(color, strength * alpha);
        for (const line of bolt.lines) {
          ctx.beginPath();
          line.points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.lineWidth = line.width * grow * (0.5 + 0.5 * left);
          ctx.stroke();
        }
      }
    }
    frame = bolts.length ? requestAnimationFrame(draw) : 0;
  };

  return {
    strike(lines: Line[]) {
      bolts.push({ lines, born: performance.now() });
      if (!frame) frame = requestAnimationFrame(draw);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      bolts = [];
    },
  };
}

/** Bolts look sharp enough at 1.5x, and stay smooth on large screens. */
export const boltDensity = () => Math.min(window.devicePixelRatio || 1, 1.5);

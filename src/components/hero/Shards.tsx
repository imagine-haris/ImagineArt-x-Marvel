"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, random } from "@/lib/motion";
import styles from "./Hero.module.css";

type Shard = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  angleX: number;
  angleY: number;
  spinX: number;
  spinY: number;
  color: number[];
  corners: [x: number, y: number][];
};

const COLORS = [
  [230, 36, 41],
  [138, 63, 252],
  [244, 239, 230],
  [244, 178, 35],
  [43, 108, 196],
  [28, 20, 26],
];
const FOCAL_LENGTH = 620;
const MAX_SHARDS = 220;

function createShard(power: number): Shard {
  const direction = random(0, Math.PI * 2);
  const speed = random(0.15, 1) * power;
  const sides = 3 + Math.floor(Math.random() * 3);
  const size = random(8, 34);
  return {
    x: 0,
    y: 0,
    z: random(900, 1300),
    vx: Math.cos(direction) * speed * 330,
    vy: Math.sin(direction) * speed * 210 + 60,
    vz: -random(260, 620) * power,
    angleX: random(0, 6),
    angleY: random(0, 6),
    spinX: random(-3, 3),
    spinY: random(-3, 3),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    corners: Array.from({ length: sides }, (_, i) => {
      const angle = (i / sides) * Math.PI * 2 + random(-0.35, 0.35);
      const reach = size * random(0.5, 1);
      return [Math.cos(angle) * reach, Math.sin(angle) * reach];
    }),
  };
}

/** Tumbling 3D plates thrown out of the poster and past the camera. Also tilts the poster towards the pointer. */
export function Shards() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const hero = canvas?.parentElement;
    const poster = hero?.querySelector<HTMLElement>('[data-hero="poster"]');
    if (!canvas || !ctx || !hero || !poster || prefersReducedMotion()) return;

    let shards: Shard[] = [];
    let width = 0;
    let height = 0;
    let density = 1;
    let last = performance.now();
    let frame = 0;

    const resize = () => {
      density = Math.min(window.devicePixelRatio || 1, 2);
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = width * density;
      canvas.height = height * density;
    };
    const blast = (count: number, power: number) => {
      for (let i = 0; i < count; i++) shards.push(createShard(power));
      shards = shards.slice(-MAX_SHARDS);
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const seconds = Math.min(Math.max(0, now - last) / 1000, 0.05);
      last = now;
      if (Math.random() < seconds * 9) blast(1, 0.8);

      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const posterBox = poster.getBoundingClientRect();
      const heroBox = hero.getBoundingClientRect();
      const originX = posterBox.left - heroBox.left + posterBox.width * 0.5;
      const originY = posterBox.top - heroBox.top + posterBox.height * 0.585;

      shards = shards.filter((shard) => shard.z > 60).sort((a, b) => b.z - a.z);
      for (const shard of shards) {
        shard.x += shard.vx * seconds;
        shard.y += shard.vy * seconds;
        shard.z += shard.vz * seconds;
        shard.angleX += shard.spinX * seconds;
        shard.angleY += shard.spinY * seconds;
        const cosX = Math.cos(shard.angleX);
        const sinX = Math.sin(shard.angleX);
        const cosY = Math.cos(shard.angleY);
        const sinY = Math.sin(shard.angleY);

        ctx.beginPath();
        shard.corners.forEach(([cornerX, cornerY], i) => {
          const depth = cornerY * sinX;
          const x = cornerX * cosY + depth * sinY;
          const y = cornerY * cosX;
          const z = shard.z - cornerX * sinY + depth * cosY;
          const scale = FOCAL_LENGTH / Math.max(z, 40);
          const screen = [originX + (shard.x + x) * scale, originY + (shard.y + y) * scale] as const;
          if (i) ctx.lineTo(...screen);
          else ctx.moveTo(...screen);
        });
        ctx.closePath();

        const light = 0.55 + 0.45 * Math.abs(cosX * cosY);
        const fade = Math.min(1, (shard.z - 60) / 160) * Math.max(0, Math.min(1, (1350 - shard.z) / 200));
        ctx.fillStyle = `rgba(${shard.color.map((value) => Math.floor(value * light))},${0.92 * fade})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(12,6,10,${fade})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const pause = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const tilt = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      hero.style.setProperty("--rx", (event.clientX / width - 0.5).toFixed(3));
      hero.style.setProperty("--ry", (event.clientY / height - 0.5).toFixed(3));
    };
    const burst = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest("a,button")) blast(60, 1.2);
    };

    resize();
    blast(110, 1.15);
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : pause()));
    observer.observe(hero);
    window.addEventListener("resize", resize);
    hero.addEventListener("pointermove", tilt);
    hero.addEventListener("pointerdown", burst);

    return () => {
      pause();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      hero.removeEventListener("pointermove", tilt);
      hero.removeEventListener("pointerdown", burst);
    };
  }, []);

  return <canvas ref={ref} className={styles.shards} aria-hidden="true" />;
}

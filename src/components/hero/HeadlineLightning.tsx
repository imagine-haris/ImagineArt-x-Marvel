"use client";

import { useEffect, useRef } from "react";
import { boltDensity, createStorm, GREEN, jagged, pointAlong, type Line } from "@/lib/lightning";
import { prefersReducedMotion, random } from "@/lib/motion";
import styles from "./Hero.module.css";

/** Sideways lightning across "Doomsday": twice as the page opens, then every few seconds while the word is on screen. */
export function HeadlineLightning() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const word = hero?.querySelector<HTMLElement>('[data-hero="word"]');
      if (!canvas || !hero || !word || prefersReducedMotion()) return;

    let onScreen = true;
    let start = 0;
    let end = 0;
    let stopped = false;
    const timers = new Set<number>();
    const later = (run: () => void, delay: number) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        run();
      }, delay);
      timers.add(timer);
    };

    const storm = createStorm(canvas, (ctx, glow) => {
      const density = canvas.width / canvas.clientWidth;
      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      word.style.textShadow = glow > 0.01 ? `0 0 ${0.28 * glow}em rgba(${GREEN},${0.9 * glow})` : "";
      // Both tips fade out, so the bolt thins into the air instead of ending bluntly.
      return (color, alpha) => {
        const stroke = ctx.createLinearGradient(start, 0, end, 0);
        stroke.addColorStop(0, `rgba(${color},0)`);
        stroke.addColorStop(0.07, `rgba(${color},${alpha})`);
        stroke.addColorStop(0.86, `rgba(${color},${alpha})`);
        stroke.addColorStop(1, `rgba(${color},0)`);
        return stroke;
      };
    });

    const strike = () => {
      const heroBox = hero.getBoundingClientRect();
      const wordBox = word.getBoundingClientRect();
      const width = heroBox.width;
      const height = Math.round(wordBox.height * 2.6);
      const density = boltDensity();
      canvas.style.top = `${Math.round(wordBox.top - heroBox.top - wordBox.height * 0.8)}px`;
      canvas.style.height = `${height}px`;
      canvas.width = width * density;
      canvas.height = height * density;

      // The bolt spans the word and stops just past its last letter, so it never reaches the poster.
      start = wordBox.left - heroBox.left - wordBox.height * 0.15;
      end = wordBox.right - heroBox.left + wordBox.height * 0.2;
      const middle = wordBox.height * 1.3;
      const scale = Math.max(0.62, Math.min(1.4, wordBox.height / 130));
      const main = jagged(
        start,
        middle + random(-0.25, 0.25) * wordBox.height,
        end,
        middle + random(-0.25, 0.25) * wordBox.height,
        0.055,
      );
      const forks = Array.from({ length: 8 }, (): Line => {
        const [x, y] = pointAlong(main, 0.04, 0.85);
        const length = wordBox.height * random(0.35, 0.8);
        const side = Math.random() < 0.5 ? -1 : 1;
        const tip = Math.min(end, x + length * random(0.7, 1.5));
        return { points: jagged(x, y, tip, y + side * length * 0.7, 0.2), width: 2.3 * scale };
      });
      storm.strike([{ points: main, width: 5.5 * scale }, ...forks]);
    };

    const repeat = () =>
      later(() => {
        if (onScreen && !document.hidden && !document.querySelector("dialog[open]")) strike();
        repeat();
      }, random(3800, 6200));

    const observer = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting), { threshold: 0.5 });
    observer.observe(word);

    document.fonts.ready.then(() => {
      if (stopped) return;
      later(strike, 1000);
      later(strike, 1750);
      repeat();
    });

    return () => {
      stopped = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      observer.disconnect();
      storm.stop();
      word.style.textShadow = "";
    };
  }, []);

  return <canvas ref={ref} className={styles.lightning} aria-hidden="true" />;
}

"use client";

import { useEffect, useRef } from "react";
import { boltDensity, createStorm, GREEN, jagged, pointAlong, type Line } from "@/lib/lightning";
import { prefersReducedMotion, random } from "@/lib/motion";
import styles from "./Entry.module.css";

/** The canvas starts this far above the section, so the light fades in from the section before. Matches Entry.module.css. */
const OVERLAP = 90;

/**
 * Green lightning that hits the mask, then runs on down behind the ticket text to its last line.
 * Three strikes as the section scrolls in, one as the text arrives, then one now and then while scrolling down.
 * Strikes are spaced so there are never more than two flashes in a second.
 */
export function EntryLightning() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    const view = section?.querySelector<HTMLElement>('[data-entry="view"]');
    const mask = section?.querySelector<HTMLElement>('[data-entry="mask"]');
    const rules = section?.querySelector<HTMLElement>('[data-entry="rules"]');
    if (!canvas || !section || !view || !mask || !rules || prefersReducedMotion()) return;

    let width = 0;
    let height = 0;
    let density = 0;
    let seen = false;
    let reading = false;
    let lastStrike = -Infinity;
    let lastScroll = window.scrollY;
    const timers: number[] = [];

    const boxOf = (element: HTMLElement) => {
      const box = element.getBoundingClientRect();
      const origin = canvas.getBoundingClientRect();
      return { x: box.left - origin.left, y: box.top - origin.top, width: box.width, height: box.height };
    };

    /** The canvas always ends at the last line of the ticket text. */
    const fit = () => {
      const text = boxOf(rules);
      const next = { width: section.clientWidth, height: Math.ceil(text.y + text.height + 12), density: boltDensity() };
      if (next.width === width && next.height === height && next.density === density) return;
      ({ width, height, density } = next);
      canvas.style.height = `${height}px`;
      canvas.width = width * density;
      canvas.height = height * density;
    };

    const storm = createStorm(canvas, (ctx, glow) => {
      fit();
      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, `rgba(${GREEN},${0.2 * glow})`);
      sky.addColorStop(0.6, `rgba(${GREEN},${0.11 * glow})`);
      sky.addColorStop(1, `rgba(${GREEN},0)`);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      mask.style.filter = glow > 0.01 ? `brightness(${1 + glow * 0.75}) contrast(${1 + glow * 0.12})` : "";
      mask.style.transform = glow > 0.25 ? `translate(${random(-3, 3) * glow}px,${random(-3, 3) * glow}px)` : "";

      // Full strength over the mask, softer behind the words so they stay readable.
      const textStart = Math.min(0.94, (view.offsetHeight + OVERLAP) / height);
      return (color, alpha) => {
        const stroke = ctx.createLinearGradient(0, 0, 0, height);
        stroke.addColorStop(0, `rgba(${color},${alpha})`);
        stroke.addColorStop(textStart, `rgba(${color},${alpha})`);
        stroke.addColorStop(textStart + 0.06, `rgba(${color},${alpha * 0.55})`);
        stroke.addColorStop(1, `rgba(${color},${alpha * 0.55})`);
        return stroke;
      };
    });

    /** `from`: start across the mask's width. `hit`: the point it strikes on the mask. `end`: where it lands across the text. */
    const strike = (from: number, hit: [x: number, y: number], end: number) => {
      fit();
      const face = boxOf(mask);
      const text = boxOf(rules);
      const hitX = face.x + face.width * hit[0];
      const hitY = face.y + face.height * hit[1];
      const scale = Math.max(0.62, Math.min(1.5, face.width / 720));
      const main = [
        ...jagged(face.x + face.width * from, -10, hitX, hitY, 0.18),
        ...jagged(hitX, hitY, text.x + text.width * end, text.y + text.height, 0.13).slice(1),
      ];
      const forks = Array.from({ length: 10 }, (): Line => {
        const [x, y] = pointAlong(main, 0.1, 0.92);
        const side = Math.random() < 0.5 ? -1 : 1;
        const length = face.width * random(0.07, 0.2);
        return { points: jagged(x, y, x + side * length, y + length * random(0.5, 1.1), 0.22), width: 2.6 * scale };
      });
      lastStrike = performance.now();
      storm.strike([{ points: main, width: 6.5 * scale }, ...forks]);
    };

    const left = () => strike(random(0.18, 0.36), [random(0.27, 0.32), 0.7], random(0.1, 0.35));
    const right = () => strike(random(0.64, 0.82), [random(0.66, 0.71), 0.7], random(0.8, 1));
    const middle = () => strike(random(0.42, 0.58), [0.49, 0.38], random(0.4, 0.7));
    const since = () => performance.now() - lastStrike;

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4 && !seen) {
          seen = true;
          left();
          timers.push(window.setTimeout(right, 560), window.setTimeout(middle, 1500));
        } else if (!entry.isIntersecting) {
          seen = false; // strikes again the next time it scrolls in
        }
      },
      { threshold: [0, 0.4] },
    );
    const textObserver = new IntersectionObserver(
      ([entry]) => {
        reading = entry.isIntersecting;
        if (reading && since() > 1000) left();
      },
      { threshold: 0.3 },
    );
    const onScroll = () => {
      const down = window.scrollY > lastScroll;
      lastScroll = window.scrollY;
      if ((seen || reading) && down && since() > 1900) [left, right, middle][Math.floor(Math.random() * 3)]();
    };

    viewObserver.observe(view);
    textObserver.observe(rules);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      viewObserver.disconnect();
      textObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      storm.stop();
      mask.style.filter = "";
      mask.style.transform = "";
    };
  }, []);

  return <canvas ref={ref} className={styles.lightning} aria-hidden="true" />;
}

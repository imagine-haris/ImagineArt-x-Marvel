export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Random number between a and b. */
export const random = (a: number, b: number) => a + Math.random() * (b - a);

/** Runs once the page has fully loaded, so extras never slow down the first screen. Returns a cancel function. */
export function afterLoad(run: () => void) {
  if (document.readyState === "complete") {
    run();
    return () => {};
  }
  window.addEventListener("load", run, { once: true });
  return () => window.removeEventListener("load", run);
}

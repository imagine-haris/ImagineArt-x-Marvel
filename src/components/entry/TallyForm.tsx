"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import styles from "./Entry.module.css";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

/** The Tally entry form. It loads when the visitor gets close to it, and Tally's script keeps its height right. */
export function TallyForm({ formId }: { formId: string }) {
  const holder = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [near, setNear] = useState(false);
  const src = `https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

  useEffect(() => {
    if (!holder.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "1200px" });
    observer.observe(holder.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holder} className={styles.tally}>
      {near && (
        <>
          <iframe ref={frame} data-tally-src={src} title="Entry form" />
          <Script
            src="https://tally.so/widgets/embed.js"
            onReady={() => window.Tally?.loadEmbeds()}
            onError={() => {
              if (frame.current) frame.current.src = src;
            }}
          />
        </>
      )}
    </div>
  );
}

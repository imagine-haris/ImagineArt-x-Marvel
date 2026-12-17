"use client";

import { useEffect, useState } from "react";
import { Picture } from "@/components/ui/Picture";
import { afterLoad, prefersReducedMotion } from "@/lib/motion";
import styles from "./Hero.module.css";

const EMPTY_IMAGE = "data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=";
const PHONE = "(max-width:680px)";

/** The comic blast behind the poster. It starts as a still and moves once the page has loaded. Phones download neither. */
export function Backdrop() {
  const [moving, setMoving] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia(PHONE);
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (prefersReducedMotion() || connection?.saveData) return;

    const start = () => {
      if (!phone.matches) setMoving(true);
    };
    const cancel = afterLoad(start);
    phone.addEventListener("change", start);
    return () => {
      cancel();
      phone.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <Picture name="/assets/blast" alt="" width={1280} height={696}>
        <source media={PHONE} srcSet={EMPTY_IMAGE} />
      </Picture>
      {moving && (
        <video className={playing ? styles.playing : undefined} autoPlay loop muted playsInline onPlaying={() => setPlaying(true)}>
          <source src="/assets/blast-av1.mp4" type='video/mp4; codecs="av01.0.05M.08"' />
          <source src="/assets/blast.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useTrailer } from "@/components/trailer/TrailerProvider";
import { site } from "@/config/site";
import { createMusicPlayer, type MusicPlayer } from "@/lib/music";
import styles from "./SoundToggle.module.css";

/** Starts the music and lets visitors turn it off and on. The choice is remembered on their device. */
export function SoundToggle() {
  const { isOpen: trailerOpen } = useTrailer();
  const player = useRef<MusicPlayer>(null);
  const [playing, setPlaying] = useState(false);
  const [small, setSmall] = useState(false);
  const [overForm, setOverForm] = useState(false);

  useEffect(() => {
    if (!site.music) return;
    const music = createMusicPlayer(site.music, setPlaying);
    player.current = music;
    return () => {
      music.destroy();
      player.current = null;
    };
  }, []);

  useEffect(() => player.current?.hold(trailerOpen), [trailerOpen]);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const form = document.getElementById("entry-form");
    // Past the first screen it shrinks to its bars. On phones it steps aside completely for the form.
    const heroObserver = new IntersectionObserver(([entry]) => setSmall(!entry.isIntersecting), { rootMargin: "-45% 0px 0px" });
    const formObserver = new IntersectionObserver(([entry]) => setOverForm(entry.isIntersecting), { rootMargin: "-82% 0px 0px" });
    if (hero) heroObserver.observe(hero);
    if (form) formObserver.observe(form);
    return () => {
      heroObserver.disconnect();
      formObserver.disconnect();
    };
  }, []);

  if (!site.music) return null;

  const className = [styles.sound, playing && styles.on, small && styles.small, overForm && styles.away].filter(Boolean).join(" ");

  return (
    <button type="button" className={className} onClick={() => player.current?.toggle()} data-own-sound>
      <span className={styles.bars} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className={styles.label}>{playing ? "Sound on" : "Sound off"}</span>
    </button>
  );
}

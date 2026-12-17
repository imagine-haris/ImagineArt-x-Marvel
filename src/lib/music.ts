import { afterLoad } from "./motion";

/** A moment of silence. Playing it tells us straight away whether the browser allows sound yet. */
const SILENCE =
  "data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA";
const PREFERENCE = "music";

function readPreference() {
  try {
    return localStorage.getItem(PREFERENCE) !== "off";
  } catch {
    return true;
  }
}

function savePreference(wanted: boolean) {
  try {
    localStorage.setItem(PREFERENCE, wanted ? "on" : "off");
  } catch {
    // Private windows can block storage. The choice then lasts until the page closes.
  }
}

/** Fetched whole, so it plays whatever file type or partial loading the server supports. */
async function loadTrack(src: string) {
  try {
    const response = await fetch(src);
    if (!response.ok) return src;
    const type = /\.mp3$/i.test(src) ? "audio/mpeg" : "audio/mp4";
    return URL.createObjectURL(new Blob([await response.arrayBuffer()], { type }));
  } catch {
    return src;
  }
}

/**
 * Plays on arrival and loops. Where the browser blocks sound on arrival, it starts on the first click, tap or key press.
 * It pauses while held (the trailer is open) or while the tab is in the background.
 */
export function createMusicPlayer(src: string, onChange: (playing: boolean) => void) {
  const audio = new Audio(SILENCE);
  audio.loop = true;
  audio.volume = 0.55;

  let track = "";
  let trackLoaded = false;
  let allowed = false;
  let held = false;
  let stopped = false;
  let wanted = readPreference();

  const isPlaying = () => wanted && allowed && !audio.paused;
  const report = () => {
    if (!stopped) onChange(isPlaying());
  };
  const shouldBeQuiet = () => stopped || !wanted || held || document.hidden;

  const play = () => {
    if (shouldBeQuiet()) return;
    if (track && !trackLoaded) {
      trackLoaded = true;
      audio.src = track;
    }
    audio
      .play()
      .then(() => {
        allowed = true;
        if (shouldBeQuiet()) audio.pause();
        else if (track && !trackLoaded) play();
        report();
      })
      .catch(() => {
        // Blocked until the visitor clicks, taps or presses a key.
      });
  };
  const update = () => (shouldBeQuiet() ? audio.pause() : play());

  const onFirstGesture = (event: Event) => {
    const target = event.target;
    if (allowed || (target instanceof Element && target.closest("[data-own-sound]"))) return;
    play();
  };

  const gestures = ["click", "keydown", "touchend"] as const;
  gestures.forEach((name) => window.addEventListener(name, onFirstGesture));
  document.addEventListener("visibilitychange", update);
  audio.addEventListener("play", report);
  audio.addEventListener("pause", report);

  play();
  const cancelLoad = afterLoad(async () => {
    const url = await loadTrack(src);
    if (stopped) {
      if (url.startsWith("blob:")) URL.revokeObjectURL(url);
      return;
    }
    track = url;
    if (allowed) play();
  });

  return {
    toggle() {
      wanted = !isPlaying();
      savePreference(wanted);
      update();
      report();
    },
    /** Pause for something else that makes sound, then carry on afterwards. */
    hold(value: boolean) {
      held = value;
      update();
    },
    destroy() {
      stopped = true;
      cancelLoad();
      audio.pause();
      gestures.forEach((name) => window.removeEventListener(name, onFirstGesture));
      document.removeEventListener("visibilitychange", update);
      if (track.startsWith("blob:")) URL.revokeObjectURL(track);
    },
  };
}

export type MusicPlayer = ReturnType<typeof createMusicPlayer>;

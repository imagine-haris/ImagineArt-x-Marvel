"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { site } from "@/config/site";
import styles from "./Trailer.module.css";

type Trailer = { isOpen: boolean; open: () => void };

const TrailerContext = createContext<Trailer>({ isOpen: false, open: () => {} });

export const useTrailer = () => useContext(TrailerContext);

/** Holds the trailer window and tells the rest of the page when it is open, so the music can pause. */
export function TrailerProvider({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    dialog.current?.showModal();
    setIsOpen(true);
  }, []);
  const value = useMemo(() => ({ isOpen, open }), [isOpen, open]);

  return (
    <TrailerContext value={value}>
      {children}
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Avengers: Doomsday final trailer"
        onClose={() => setIsOpen(false)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <button type="button" onClick={() => dialog.current?.close()}>
          Close
        </button>
        {isOpen && (
          <iframe
            title="Avengers: Doomsday final trailer"
            src={`https://www.youtube-nocookie.com/embed/${site.trailerId}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
        <a href={`https://www.youtube.com/watch?v=${site.trailerId}`} target="_blank" rel="noopener">
          Watch on YouTube
        </a>
      </dialog>
    </TrailerContext>
  );
}

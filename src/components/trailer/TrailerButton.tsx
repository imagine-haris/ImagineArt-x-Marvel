"use client";

import { useTrailer } from "./TrailerProvider";

export function TrailerButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const { open } = useTrailer();
  return (
    <button type="button" className={className} onClick={open} data-own-sound>
      {children}
    </button>
  );
}

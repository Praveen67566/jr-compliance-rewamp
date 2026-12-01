"use client";

import { useEffect, useRef } from "react";

export function PrivacySectionLink({ anchor, label }: { anchor: string; label: string }) {
  const pendingScroll = useRef<number | null>(null);
  const cancelScroll = () => {
    if (pendingScroll.current !== null) window.clearTimeout(pendingScroll.current);
    pendingScroll.current = null;
  };

  useEffect(() => () => {
    if (pendingScroll.current !== null) window.clearTimeout(pendingScroll.current);
  }, []);

  return (
    <a href={`#${anchor}`}
      onPointerMove={(event) => {
        // Scrolling can move another link under a stationary pointer; only mouse movement starts a jump.
        if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        cancelScroll();
        pendingScroll.current = window.setTimeout(() => {
          pendingScroll.current = null;
          const reducedMotion = document.documentElement.dataset.reduceMotion === "true"
            || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          document.getElementById(anchor)?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
        }, 160);
      }}
      onPointerLeave={cancelScroll}
      onPointerCancel={cancelScroll}
      onClick={cancelScroll}
    >
      {label}
    </a>
  );
}

"use client";

import { useEffect, useRef } from "react";

/* A short silent clip of the real product, from public/clips (cut from the demo videos, LAND-89).
   It plays once when most of it is on screen and stops on its last frame, so a row does not keep moving.
   `replay` changes play it again (for example on hover). With "reduce motion" on, the still picture stays. */
export default function ProductClip({ name, className = "", replay = 0, paused = false, onEnded, width = 740, height = 600 }) {
  const video = useRef(null);
  const seen = useRef(false);
  const holding = useRef(paused);

  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = video.current;
    const watch = new IntersectionObserver(([entry]) => {
      seen.current = entry.isIntersecting;
      if (!entry.isIntersecting) el.pause();
      else if (!calm() && !holding.current && !el.ended) el.play().catch(() => {});
    }, { threshold: 0.6 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    holding.current = paused;
    const el = video.current;
    if (paused) el.pause();
    else if (seen.current && !calm() && !el.ended) el.play().catch(() => {});
  }, [paused]);

  useEffect(() => {
    if (!replay || calm()) return;
    const el = video.current;
    if (el.ended) el.currentTime = 0;
    el.play().catch(() => {});
  }, [replay]);

  return (
    <video
      ref={video}
      className={className}
      src={`/clips/${name}.mp4`}
      poster={`/clips/${name}.webp`}
      width={width}
      height={height}
      muted
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onEnded={onEnded}
    />
  );
}

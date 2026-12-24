"use client";

import { Children, useEffect, useRef, useState } from "react";
import styles from "./SlideRow.module.css";

/* Cards in one sideways row, so a long list takes one screen (LAND-62). All cards are in the HTML.
   - Mouse wheel: slides the row only when the visitor has pointed at it since the page last moved,
     so a row passing under a resting cursor never catches the page. At either end the page scrolls on.
   - Also: arrows, swipe, and the arrow keys once the row has focus.
   - fit: the cards share the full width on a desktop and only slide on small screens. */
export default function SlideRow({ label, children, fit = false, size = "", unit = "cards", className = "", wrapClass = "" }) {
  const wrap = useRef(null);
  const track = useRef(null);
  const [edge, setEdge] = useState({ slides: false, start: true, end: false, part: 1, at: 0 });

  useEffect(() => {
    const el = track.current;
    const stop = new AbortController();
    const opts = { passive: true, signal: stop.signal };
    let pointed = false;
    let goal = null; // where the wheel is taking the row
    let frame = 0;

    // A row that fits is not a scroller at all (see .fit), so its cards' shadows are not cut off
    const room = () => (getComputedStyle(el).overflowX === "visible" ? 0 : el.scrollWidth - el.clientWidth);
    const measure = () => {
      const max = room();
      const next = {
        slides: max > 4,
        start: el.scrollLeft < 4,
        end: el.scrollLeft > max - 4,
        part: el.clientWidth / el.scrollWidth,
        at: max > 0 ? el.scrollLeft / max : 0,
      };
      wrap.current.style.setProperty("--at", next.at.toFixed(3)); // how far along, for the styles
      setEdge((was) => (Object.keys(next).every((k) => was[k] === next[k]) ? was : next));
    };
    const glide = () => {
      const left = goal - el.scrollLeft;
      if (Math.abs(left) < 2) {
        el.scrollLeft = goal;
        goal = null;
        frame = 0;
        el.removeAttribute("data-wheel");
        return;
      }
      el.scrollLeft += left * 0.22 + Math.sign(left);
      frame = requestAnimationFrame(glide);
    };

    // A browser also reports a pointer move when the page slides under a still cursor: movement is 0 then
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse" && (e.movementX || e.movementY)) pointed = true;
    }, opts);
    el.addEventListener("pointerleave", () => { pointed = false; }, opts);
    window.addEventListener("scroll", () => { pointed = false; }, opts);
    el.addEventListener("wheel", (e) => {
      if (!pointed || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const box = el.getBoundingClientRect();
      const shown = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0);
      if (shown < Math.min(box.height, window.innerHeight) * 0.8) return;
      const from = goal ?? el.scrollLeft;
      const to = Math.max(0, Math.min(room(), from + e.deltaY * (e.deltaMode === 1 ? 40 : 1) * 2.4));
      if (Math.abs(to - from) < 1) return; // at the end: the page scrolls on
      e.preventDefault();
      goal = to;
      el.setAttribute("data-wheel", "");
      frame ||= requestAnimationFrame(glide);
    }, { passive: false, signal: stop.signal });

    el.addEventListener("scroll", measure, opts);
    const sizes = new ResizeObserver(measure);
    sizes.observe(el);
    measure();
    return () => {
      stop.abort();
      sizes.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = (way) => {
    const el = track.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: way * el.clientWidth * 0.8, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div ref={wrap} className={`${styles.wrap} ${fit ? styles.fit : ""} ${styles[size] || ""} ${wrapClass}`} data-slides={edge.slides || undefined}>
      <div
        ref={track}
        className={`${styles.track} ${className}`}
        role="group"
        aria-label={label}
        tabIndex={edge.slides ? 0 : undefined}
        data-more-left={(edge.slides && !edge.start) || undefined}
        data-more-right={(edge.slides && !edge.end) || undefined}
      >
        {children}
      </div>
      {edge.slides && (
        <div className={styles.controls}>
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label={`Previous: ${label}`}>←</button>
          <span className={styles.rail} aria-hidden="true">
            <span style={{ width: `${edge.part * 100}%`, left: `${edge.at * (1 - edge.part) * 100}%` }} />
          </span>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label={`Next: ${label}`}>→</button>
          <span className={styles.count}>{Children.count(children)} {unit}</span>
        </div>
      )}
    </div>
  );
}

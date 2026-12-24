"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import page from "../page.module.css";
import hero from "./HeroSection/HeroSection.module.css";
import extra from "./HomeNewFeatures.module.css";
import "./siteMotion.css";

/* Motion for the whole site (LAND-60). It only sets data attributes and CSS variables on what the
   pages already render; siteMotion.css does the rest.
   - data-m="wait" | "in": arrives once, when first scrolled to, in the way data-as names. Only elements still below the
     screen are ever hidden, so without JavaScript everything is simply there.
   - data-live: set only while a block is on screen, so looping effects rest when nobody sees them.
   - data-near: the list line nearest the middle of the screen, so a list follows the reader.
   - One shared light follows the cursor over cards; buttons lean towards it; a tap makes a ripple.
   Pages meant for reading only get headings and the progress line; the docs only the line.
   Visitors who ask for less motion get none of it. */

const QUIET = /^\/(documentation|privacy|dpa|subprocessors|ai-transparency|blog\/.+)/;
const SKIP = "header, footer, nav, aside, dialog, [role=dialog], [class*=modal i], [class*=chat i]";
const CARD = "[class*=card i], [class*=tile i], [class*=fitCol], [class*=waysCol]";
const BUTTON = "a[class*=btn i], a[class*=button i], a[class*=cta i], button[class*=btn i], button[class*=button i], button[class*=cta i]";
const LINES = "[class*=waysCol] li, [class*=fitCol] li, [class*=rescueBody] li, main ol > li";

const cls = (name) => (name ? `.${name}` : null);
const pick = (...names) => names.map(cls).filter(Boolean).join(",");

/* How each component arrives: [selector, story]. The first match wins, and siteMotion.css tells the
   story, so a component moves the way its subject works. Anything not listed just fades up. */
const has = (name) => `[class*="${name}"]`;
const STORIES = [
  // Home: the horror story flickers more with every chapter, until the lights go out
  [has("page_horrorFinale"), "blackout"], [has("page_horrorCard"), "dread"],
  [has("page_rescueCard"), "rescue"],
  [has("page_fitColNo"), "no"], [has("page_fitCol"), "yes"],
  [has("page_waysColGood"), "approval"], // runs, waits for the manager, resumes
  [has("page_waysCol"), "pile"], // step after heavy step
  [has("page_codeCard"), "type"],
  [has("page_resumeCard"), "resume"], // the first half, a wait, then the second half
  [has("page_storyCardGood"), "snap"], // loose parts lock into one
  [`${has("page_proofSection")} ${has("page_storyCard")}`, "run"], // the steps of a run, in order
  [has("page_videoTile"), "screen"],
  [has("page_demoCard"), "launch"],
  // Shared and other pages
  [has("HomeNewFeatures_flow"), "chain"],
  [has("HomeNewFeatures_deployCard"), "deploy"], ["[class*=Updates_grid] > [class*=Updates_card]", "deploy"],
  [has("TrustBadges_card"), "stamp"], [has("Security_principleCard"), "lock"],
  [has("Security_complianceItem"), "stamp"], [has("Security_auditItem"), "check"],
  [has("HomeNewFeatures_chip"), "plug"], [has("Connectors_catalogCard"), "plug"],
  [has("Identity_card"), "scan"],
  [`${has("ServerTriggers_useCaseCard")}, ${has("ServerTriggers_guarantee_")}`, "signal"],
  [has("PricingPlansPage_cardRow"), "receipt"], [has("OnPremLicences_tier_"), "receipt"],
  [has("Billing_tupleRow"), "receipt"],
  [`${has("compare_matrix")} tbody tr, ${has("WhyRuntime_table")} tbody tr, ${has("Updates_table_")} tbody tr`, "check"],
  [has("AdminFeatures_architectureLayer_"), "stack"],
  [has("RestaurantOps_timelineItem"), "clock"], [has("RoadmapNextPage_timelineNode"), "clock"],
  [has("Updates_entry_"), "news"],
  [has("AiAgentWorkflowInfo_problemCard"), "solve"],
];
const STORY_BLOCKS = STORIES.map(([selector]) => selector).join(", ");

/* Looping effects: [selector, name], styled as [data-fx="name"]. */
const EFFECTS = [
  [cls(page.rescueShield), "shield"],
  [cls(page.demoCardIcon), "float"],
  [cls(page.finalCtaPrimary), "sheen"],
  [cls(extra.flowStep), "step"],
  [cls(extra.flowArrow), "arrow"],
  [`${cls(page.videoTile)}:not(:disabled) ${cls(page.videoTilePlay)}`, "ring"],
];
const LIVE = pick(page.rescueCard, page.demoCard, page.finalCtaRow, page.videoStrip, extra.flow);

const usable = (el) => el && !el.closest(SKIP);
/* The outermost card, so a card inside a card does not move twice. */
function cardOf(node) {
  let found = null;
  for (let el = node.closest?.(CARD); el; el = el.parentElement?.closest(CARD)) found = el;
  if (!usable(found)) return null;
  const { width, height } = found.getBoundingClientRect();
  return width < window.innerWidth * 0.98 && height < window.innerHeight * 1.5 ? found : null;
}

/* The price in a plan row counts up to its real value, which is what the page already holds. */
function countUp(row) {
  row.querySelectorAll('[class*="priceNumber"], [class*="amount"]').forEach((el) => {
    const text = el.firstChild;
    const full = text?.nodeType === Node.TEXT_NODE && el.childNodes.length === 1 ? text.nodeValue : "";
    const digits = full.match(/\d[\d,]*/)?.[0];
    const value = Number(digits?.replaceAll(",", ""));
    if (!value) return;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 900);
      const shown = Math.round(value * (1 - (1 - t) ** 3)).toLocaleString("en-IN");
      text.nodeValue = t < 1 ? full.replace(digits, shown) : full;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function setUpArrivals(quiet) {
  const all = (selector) => [...document.querySelectorAll(selector)].filter(usable);
  EFFECTS.forEach(([selector, name]) => all(selector).forEach((el) => {
    const same = [...el.parentElement.children].filter((c) => c.className === el.className);
    el.dataset.fx = name;
    el.style.setProperty("--i", Math.max(0, same.indexOf(el)));
  }));

  const reveal = new IntersectionObserver((entries) => {
    const order = new Map(); // cards that arrive together come in one after another
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      const n = order.get(target.parentElement) || 0;
      order.set(target.parentElement, n + 1);
      target.style.setProperty("--m-delay", `${Math.min(n, 6) * 80}ms`);
      target.dataset.m = "in";
      reveal.unobserve(target);
      if (target.dataset.as === "receipt") countUp(target);
      setTimeout(() => delete target.dataset.m, 7000);
    });
  }, { rootMargin: "0px 0px -14% 0px" });

  const homeBlocks = pick(page.storyBadge, page.storySubtitle, page.storyPivot, page.waysFoot,
    page.compareCta, page.finalCtaRow);
  const wanted = quiet ? "h2" : `h2, ${STORY_BLOCKS}, ${CARD}, ${homeBlocks}`;
  const waiting = all(wanted).filter((el) => !el.parentElement.closest(wanted))
    .filter((el) => { const r = el.getBoundingClientRect(); return r.height > 0 && r.top > window.innerHeight; });
  waiting.forEach((el) => {
    const story = !quiet && STORIES.find(([selector]) => el.matches(selector));
    if (story) el.dataset.as = story[1];
    el.style.setProperty("--n", [...el.parentElement.children].indexOf(el));
    // --k: the place of each line or part inside the component, for stories told in order
    const parts = story ? [...el.querySelectorAll("li"), ...el.children] : [];
    parts.forEach((part) => part.style.setProperty("--k", [...part.parentElement.children].indexOf(part)));
    el.dataset.m = "wait";
    reveal.observe(el);
  });

  const live = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    target.toggleAttribute("data-live", isIntersecting);
  }));
  all(LIVE).forEach((el) => live.observe(el));

  return () => {
    reveal.disconnect();
    live.disconnect();
    waiting.forEach((el) => { delete el.dataset.m; delete el.dataset.as; });
  };
}

/* Everything that answers the visitor: cursor, touch and scroll. One frame at a time. */
function setUpResponses(quiet) {
  const make = (name) => {
    const el = document.createElement("div");
    el.className = name;
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
    return el;
  };
  const bar = make("m-progress");
  const light = quiet ? null : make("m-light");
  const stop = new AbortController();
  const on = (type, fn) => window.addEventListener(type, fn, { passive: true, signal: stop.signal });

  let button = null;
  let pointer = null;
  let frame = 0;
  let scrolled = true;
  let scroller = null; // the docs scroll inside their own panel, not the window
  const lines = quiet ? [] : [...document.querySelectorAll(LINES)].filter(usable);
  const heroChat = hero.chatPart && document.querySelector(cls(hero.chatPart));
  let near = null;

  const placeLight = () => {
    const card = pointer && document.contains(pointer.target) ? cardOf(pointer.target) : null;
    light.toggleAttribute("data-on", !!card);
    if (!card) return;
    const r = card.getBoundingClientRect();
    light.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;`
      + `border-radius:${getComputedStyle(card).borderRadius};--x:${pointer.x - r.left}px;--y:${pointer.y - r.top}px`;
  };
  const leanButton = () => {
    const next = pointer?.target.closest?.(BUTTON);
    const now = usable(next) ? next : null;
    if (button && button !== now) button.style.translate = "";
    button = now;
    if (!button) return;
    const r = button.getBoundingClientRect();
    const lean = (at, start, size) => (((at - start) / size - 0.5) * 7).toFixed(1);
    button.dataset.lean = "";
    button.style.translate = `${lean(pointer.x, r.left, r.width)}px ${lean(pointer.y, r.top, r.height)}px`;
  };
  const followReader = () => {
    const box = scroller || document.documentElement;
    const room = box.scrollHeight - box.clientHeight;
    bar.style.transform = `scaleX(${room > 0 ? Math.min(1, box.scrollTop / room) : 0})`;
    const middle = window.innerHeight * 0.45;
    let best = null;
    let gap = window.innerHeight * 0.25;
    lines.forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - middle);
      if (d < gap) { gap = d; best = el; }
    });
    if (best !== near) {
      near?.removeAttribute("data-near");
      best?.setAttribute("data-near", "");
      near = best;
    }
  };
  const draw = () => {
    frame = 0;
    if (scrolled) followReader();
    scrolled = false;
    if (quiet) return;
    placeLight();
    leanButton();
    if (heroChat && pointer && window.scrollY < window.innerHeight) {
      heroChat.style.translate = `${((0.5 - pointer.x / window.innerWidth) * 14).toFixed(1)}px `
        + `${((0.5 - pointer.y / window.innerHeight) * 10).toFixed(1)}px`;
    }
  };
  const ask = () => { frame ||= requestAnimationFrame(draw); };

  window.addEventListener("scroll", ({ target }) => {
    const panel = target.nodeType === Node.ELEMENT_NODE;
    if (panel && (!quiet || target.clientHeight < window.innerHeight * 0.5 || target.closest("nav, aside"))) return;
    scroller = panel ? target : null;
    scrolled = true;
    ask();
  }, { passive: true, capture: true, signal: stop.signal });
  on("resize", () => { scrolled = true; ask(); });
  if (!quiet) {
    on("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      pointer = { x: e.clientX, y: e.clientY, target: e.target };
      ask();
    });
    document.documentElement.addEventListener("pointerleave", () => { pointer = null; ask(); }, { signal: stop.signal });
    on("pointerdown", (e) => {
      if (!e.target.closest || !(usable(e.target.closest(BUTTON)) || cardOf(e.target))) return;
      const ripple = make("m-ripple");
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  }
  ask();

  return () => {
    stop.abort();
    cancelAnimationFrame(frame);
    if (button) button.style.translate = "";
    near?.removeAttribute("data-near");
    document.querySelectorAll(".m-progress, .m-light, .m-ripple").forEach((el) => el.remove());
  };
}

export default function SiteMotion() {
  const path = usePathname() || "/";

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const quiet = QUIET.test(path);
    const undo = [setUpResponses(quiet)];
    if (!path.startsWith("/documentation")) undo.push(setUpArrivals(quiet)); // its sections open and close
    return () => undo.forEach((fn) => fn());
  }, [path]);

  return null;
}

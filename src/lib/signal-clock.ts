/**
 * SIGNAL CLOCK — one light, one timeline, across sections.
 *
 * Sections register their "light" paths as ordered segments (hero → explorer
 * trunk). A single requestAnimationFrame loop moves one bright dash through all
 * of them at a constant speed, so the light flows continuously from the hero
 * into the Intelligence Layer. Events fire when the light passes a point (e.g.
 * the core ripples, the Intelligence Layer lights up).
 * The loop runs only while at least one segment is on screen.
 */

type SignalEvent = { at: number; fire: () => void };

export type Segment = {
  key: string;
  order: number;
  paths: SVGPathElement[];
  length: number;
  events?: SignalEvent[];
  /** Length of the light on this segment (defaults to DASH) */
  dash?: number;
  /** Called each frame with the light's head position on this segment (null when it is elsewhere). */
  onMove?: (pt: DOMPoint | null) => void;
};

const SPEED_DESKTOP = 560; // px per second
const SPEED_PHONE = 300; // phones: shorter paths on a small screen read as faster, so slow down
const wide = typeof window !== "undefined" ? window.matchMedia("(min-width: 64rem)") : null; // same breakpoint as lg
const PAUSE = 1.3; // seconds of rest between runs
const DASH = 120; // length of the light in px

const segments = new Map<string, Segment>();
const visible = new Set<string>();
let raf = 0;
let start = 0;
let prevD = -1;

function prepare(seg: Segment) {
  const dash = seg.dash ?? DASH;
  for (const p of seg.paths) {
    p.style.strokeDasharray = `${dash} ${seg.length + DASH * 2}`;
    p.style.strokeDashoffset = String(dash); // hidden before its start
  }
}

function frame(now: number) {
  raf = requestAnimationFrame(frame);
  const ordered = [...segments.values()].sort((a, b) => a.order - b.order);
  const total = ordered.reduce((s, seg) => s + seg.length, 0);
  if (!total) return;
  if (!start) start = now;
  const speed = wide?.matches ? SPEED_DESKTOP : SPEED_PHONE;
  const cycle = (total + DASH) / speed + PAUSE;
  const d = (((now - start) / 1000) % cycle) * speed;
  if (d < prevD) prevD = -1; // new run

  let offset = 0;
  for (const seg of ordered) {
    const local = d - offset;
    const off = String((seg.dash ?? DASH) - local);
    for (const p of seg.paths) p.style.strokeDashoffset = off;
    if (seg.onMove) {
      const on = local >= 0 && local <= seg.length;
      seg.onMove(on ? seg.paths[0].getPointAtLength(local) : null);
    }
    for (const ev of seg.events ?? []) {
      const at = offset + ev.at;
      if (prevD < at && d >= at) ev.fire();
    }
    offset += seg.length;
  }
  prevD = d;
}

function sync() {
  const shouldRun = segments.size > 0 && [...visible].some((k) => segments.has(k));
  if (shouldRun && !raf) {
    start = 0;
    prevD = -1;
    raf = requestAnimationFrame(frame);
  } else if (!shouldRun && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}

export const signalClock = {
  set(seg: Segment) {
    segments.set(seg.key, seg);
    prepare(seg);
    sync();
  },
  remove(key: string) {
    segments.delete(key);
    visible.delete(key);
    sync();
  },
  setVisible(key: string, isVisible: boolean) {
    if (isVisible) visible.add(key);
    else visible.delete(key);
    sync();
  },
};

/** A one-off ripple/flash using the Web Animations API (transform + opacity only). */
export function flash(el: Element | null, keyframes: Keyframe[], duration = 900) {
  if (!el || typeof (el as HTMLElement).animate !== "function") return;
  (el as HTMLElement).animate(keyframes, { duration, easing: "cubic-bezier(0.25, 1, 0.5, 1)" });
}

/**
 * The headline acts out the signal journey: "Pulse" is always lime (the live signal), and "Mind" lights lime for a
 * moment whenever the running light reaches a core (the hero's signal core, the Intelligence Layer).
 */
export function lightMind() {
  flash(
    document.getElementById("hero-mind-word"),
    [
      { color: "var(--color-ink)" },
      { color: "var(--color-lime)", offset: 0.12 },
      { color: "var(--color-lime)", offset: 0.6 },
      { color: "var(--color-ink)" },
    ],
    1800,
  );
}

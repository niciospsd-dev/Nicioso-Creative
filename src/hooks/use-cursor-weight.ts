import { useEffect, type RefObject } from "react";

/** Letters marked with [data-c] inside ref grow bolder near the cursor, eased every frame. */
export function useCursorWeight(ref: RefObject<HTMLElement | null>, min = 200, max = 800, radius = 280) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window.matchMedia !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const current = new Map<HTMLElement, number>();
    let px = -9999, py = -9999, frame = 0, active = false;
    const rest = (min + max) / 2.5;
    const loop = () => {
      let moving = false;
      for (const c of el.querySelectorAll<HTMLElement>("[data-c]")) {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / radius);
        const target = active ? min + (max - min) * t * t * (3 - 2 * t) : rest;
        const prev = current.get(c) ?? rest;
        const next = prev + (target - prev) * 0.12;
        if (Math.abs(target - next) > 0.5) moving = true;
        current.set(c, next);
        c.style.fontVariationSettings = `"wght" ${next.toFixed(1)}`;
      }
      frame = moving ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(loop); };
    const onMove = (e: PointerEvent) => { if (e.pointerType === "touch") return; px = e.clientX; py = e.clientY; active = true; kick(); };
    const onLeave = () => { active = false; kick(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    kick();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", kick);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [ref, min, max, radius]);
}

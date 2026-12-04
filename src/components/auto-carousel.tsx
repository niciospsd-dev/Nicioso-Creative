import { useEffect, useRef, type ReactNode } from "react";

const SPEED = 42; // px per second

/** Continuous carousel that can be dragged/swiped both ways; pauses while hovered. */
export function AutoCarousel<T>({ items, render, label, basis = "basis-[85%] sm:basis-[48%] lg:basis-[32%]", minSlides = 8 }: {
  items: T[]; render: (item: T, index: number) => ReactNode; label: string; basis?: string; minSlides?: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const copies = items.length ? Math.max(1, Math.ceil(minSlides / items.length)) : 1;
  const widths = basis.includes("38%")
    ? "w-[85cqw] sm:w-[48cqw] lg:w-[38cqw]"
    : "w-[85cqw] sm:w-[48cqw] lg:w-[32cqw]";

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const sequence = track?.firstElementChild as HTMLElement | null;
    if (!root || !track || !sequence) return;
    track.querySelectorAll<HTMLElement>("[data-carousel-copy] a, [data-carousel-copy] button").forEach((el) => { el.tabIndex = -1; });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0, last = performance.now(), raf = 0, hovered = false;
    let dragging = false, startX = 0, startOffset = 0, moved = false, pointerId = -1;
    const wrap = () => {
      const w = sequence.getBoundingClientRect().width;
      if (w > 0) { x = ((x % w) - w) % w; }
    };
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000; last = now;
      if (!hovered && !dragging) x -= SPEED * dt;
      wrap();
      track.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true; moved = false; startX = e.clientX; startOffset = x; pointerId = e.pointerId;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; root.setPointerCapture(pointerId); root.classList.add("is-dragging"); }
      if (moved) { x = startOffset + dx; e.preventDefault(); }
    };
    const onUp = () => {
      dragging = false; root.classList.remove("is-dragging");
      if (pointerId >= 0 && root.hasPointerCapture(pointerId)) root.releasePointerCapture(pointerId);
      pointerId = -1;
    };
    const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; };
    const onDragStart = (e: Event) => e.preventDefault();

    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("click", onClick, true);
    root.addEventListener("mouseenter", onEnter);
    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("dragstart", onDragStart);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("click", onClick, true);
      root.removeEventListener("mouseenter", onEnter);
      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("dragstart", onDragStart);
    };
  }, [items, copies]);

  return (
    <div ref={rootRef} aria-label={label} aria-roledescription="carrossel" className="project-carousel group/c cursor-grab select-none overflow-hidden py-4 [container-type:inline-size] [touch-action:pan-y]">
      <div ref={trackRef} className="project-carousel-track flex w-max">
        {[0, 1].map((sequence) => (
          <div key={sequence} className="flex w-max shrink-0 gap-6 pr-6" aria-hidden={sequence > 0 || undefined} data-carousel-copy={sequence > 0 || undefined}>
            {Array.from({ length: copies }).flatMap((_, copy) => items.map((item, i) => (
              <div key={`${copy}-${i}`} aria-hidden={copy > 0 || undefined} data-carousel-copy={copy > 0 || undefined}
                className={`project-carousel-item min-w-0 shrink-0 transition duration-500 ease-out group-hover/c:opacity-45 hover:!opacity-100 hover:-translate-y-1 hover:scale-[1.03] ${widths}`}>
                {render(item, i)}
              </div>
            )))}
          </div>
        ))}
      </div>
    </div>
  );
}

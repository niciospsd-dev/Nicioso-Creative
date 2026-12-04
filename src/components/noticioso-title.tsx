import { useEffect, useRef, useState } from "react";
import { useCursorWeight } from "@/hooks/use-cursor-weight";

const STEPS = [
  { letters: "ot", delay: 2400 },
  { letters: "o", delay: 180 },
  { letters: "", delay: 2000 },
  { letters: "o", delay: 220 },
] as const;

export function NoticiosoTitle() {
  const [step, setStep] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useCursorWeight(titleRef, 450, 800, 320);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let current = 0;

    const advance = () => {
      const state = STEPS[current];
      if (!state || motion.matches) return;
      timer = setTimeout(() => {
        current = (current + 1) % STEPS.length;
        setStep(current);
        advance();
      }, state.delay);
    };

    const restart = () => {
      clearTimeout(timer);
      current = 0;
      setStep(0);
      advance();
    };

    restart();
    motion.addEventListener("change", restart);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", restart);
    };
  }, []);

  return (
    <h1 ref={titleRef} className="noticioso-title font-display text-5xl font-black leading-[1.1] sm:text-7xl md:text-[112px] lg:text-[144px]">
      <span className="sr-only">Noticioso — Nicioso</span>
      <span aria-hidden="true" className="relative inline-block whitespace-nowrap">
        <span className="invisible">Noticioso<span className="noticioso-caret" /></span>
        <span className="absolute inset-0 flex items-baseline justify-center">
          <span data-c>N</span>
          <span className="font-serif font-normal italic text-primary">{STEPS[step]?.letters ?? "ot"}</span>
          <span className="noticioso-caret" />
          <span>{Array.from("icioso").map((letter, index) => <span data-c key={index}>{letter}</span>)}</span>
        </span>
      </span>
    </h1>
  );
}
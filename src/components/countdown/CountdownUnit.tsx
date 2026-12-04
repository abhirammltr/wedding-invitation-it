import { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "../../utils/gsapSetup";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface CountdownUnitProps {
  value: number;
  label: string;
  pad?: number;
}

export function CountdownUnit({ value, label, pad = 2 }: CountdownUnitProps) {
  const textRef = useRef<HTMLSpanElement | null>(null);
  const previousValue = useRef(value);
  const reducedMotion = useReducedMotion();

  const formatted = String(value).padStart(pad, "0");

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    if (previousValue.current === value) {
      el.textContent = formatted;
      return;
    }
    previousValue.current = value;

    if (reducedMotion) {
      el.textContent = formatted;
      return;
    }

    ensureGsapRegistered();
    const tl = gsap.timeline();
    tl.to(el, {
      y: -14,
      opacity: 0,
      duration: 0.22,
      ease: "power1.in",
      onComplete: () => {
        el.textContent = formatted;
      },
    }).fromTo(el, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" });

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded border border-cyan/30 bg-panel sm:h-24 sm:w-24">
        <span ref={textRef} className="font-mono text-3xl font-medium text-cyan sm:text-4xl" style={{ display: "inline-block" }}>
          {formatted}
        </span>
      </div>
      <span className="font-mono text-[10px] lowercase tracking-[0.25em] text-ink-dim">{label}</span>
    </div>
  );
}

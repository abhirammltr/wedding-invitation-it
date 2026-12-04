import { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "../../utils/gsapSetup";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { cn } from "../../utils/cn";

interface MonogramProps {
  initials: string;
  size?: "md" | "lg";
  className?: string;
}

export function Monogram({ initials, size = "lg", className }: MonogramProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    ensureGsapRegistered();
    gsap.fromTo(el, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" });
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center justify-center rounded-2xl border border-cyan/50 bg-panel shadow-[0_0_24px_-6px_rgba(34,211,238,0.35)]",
        size === "lg" ? "h-24 w-24 md:h-28 md:w-28" : "h-16 w-16",
        className
      )}
    >
      <span className={cn("whitespace-nowrap font-mono font-medium text-cyan", size === "lg" ? "text-base md:text-lg" : "text-xs")}>
        &lt;{initials}/&gt;
      </span>
    </div>
  );
}

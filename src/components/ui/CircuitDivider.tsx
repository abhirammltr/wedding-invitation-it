import { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "../../utils/gsapSetup";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { cn } from "../../utils/cn";

interface CircuitDividerProps {
  className?: string;
  node?: boolean;
}

/** Animated circuit-trace divider: a fine line that progressively draws itself in. */
export function CircuitDivider({ className, node = true }: CircuitDividerProps) {
  const lineRef = useRef<SVGPolylineElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const line = lineRef.current;
    const svg = svgRef.current;
    if (!line || !svg) return;

    if (reducedMotion) {
      line.style.strokeDashoffset = "0";
      return;
    }

    ensureGsapRegistered();
    const length = line.getTotalLength();
    line.style.strokeDasharray = `${length}`;
    line.style.strokeDashoffset = `${length}`;

    const tween = gsap.to(line, {
      strokeDashoffset: 0,
      duration: 1.1,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: svg,
        start: "top 90%",
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reducedMotion]);

  return (
    <svg ref={svgRef} viewBox="0 0 160 16" className={cn("mx-auto h-4 w-40 overflow-visible", className)} aria-hidden="true">
      <polyline ref={lineRef} points="0,8 60,8 68,2 92,14 100,8 160,8" fill="none" stroke="#22D3EE" strokeWidth="1" />
      {node && <circle cx="80" cy="8" r="2.5" fill="#22D3EE" />}
    </svg>
  );
}

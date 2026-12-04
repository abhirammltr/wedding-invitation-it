import { Rocket } from "lucide-react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * Persistent scroll motif: a small rocket rides a dashed flight path across
 * the top of the viewport, advancing with scroll progress — the IT-theme
 * equivalent of the biplane that flies across on every scroll.
 */
export function RocketTrail() {
  const progress = useScrollProgress();
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[52px] z-40 h-6 overflow-visible">
      <div className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-cyan/25 md:inset-x-10" />
      <div
        className="absolute top-1/2 -translate-y-1/2"
        style={{
          left: `calc(1rem + ${progress} * (100% - 2rem - 20px))`,
          transition: reducedMotion ? "none" : "left 120ms linear",
        }}
      >
        <Rocket className="h-5 w-5 rotate-90 text-cyan drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]" strokeWidth={1.75} />
      </div>
    </div>
  );
}

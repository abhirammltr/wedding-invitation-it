import { ImageOff } from "lucide-react";
import { cn } from "../../utils/cn";

interface PhotoPlaceholderProps {
  label?: string;
  className?: string;
}

/**
 * Stand-in for a real couple photograph. Swap in an actual <img> (see
 * src/data/gallery.ts) once photography is available.
 */
export function PhotoPlaceholder({ label, className }: PhotoPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center gap-3 bg-panel-light bg-grid",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 border border-cyan/10" />
      <ImageOff className="h-6 w-6 text-cyan/40" strokeWidth={1.25} />
      <span className="px-4 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-ink-dim">
        {label ?? "couple photograph placeholder"}
      </span>
    </div>
  );
}

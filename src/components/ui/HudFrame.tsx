import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface HudFrameProps {
  children: ReactNode;
  label?: string;
  className?: string;
}

const CUT = "16px";
const clipPath = `polygon(${CUT} 0, calc(100% - ${CUT}) 0, 100% ${CUT}, 100% calc(100% - ${CUT}), calc(100% - ${CUT}) 100%, ${CUT} 100%, 0 calc(100% - ${CUT}), 0 ${CUT})`;

/** Modern sci-fi HUD-style frame: angular cut corners, bracket accents, index tag. */
export function HudFrame({ children, label, className }: HudFrameProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="h-full w-full bg-cyan/40 p-px" style={{ clipPath }}>
        <div className="h-full w-full bg-void" style={{ clipPath }}>
          {children}
        </div>
      </div>

      <span className="pointer-events-none absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-cyan" />
      <span className="pointer-events-none absolute -right-1 -top-1 h-4 w-4 border-r-2 border-t-2 border-cyan" />
      <span className="pointer-events-none absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-cyan" />
      <span className="pointer-events-none absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-cyan" />

      {label && (
        <span className="pointer-events-none absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan/80">
          {label}
        </span>
      )}
    </div>
  );
}

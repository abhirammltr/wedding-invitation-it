import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface TerminalWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

/** Reusable macOS-style window chrome used to frame cards, photos, and forms. */
export function TerminalWindow({ title, children, className, bodyClassName }: TerminalWindowProps) {
  return (
    <div className={cn("overflow-hidden rounded-md border border-line bg-panel", className)}>
      <div className="flex items-center gap-2 border-b border-line bg-panel-light px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        {title && (
          <span className="ml-2 truncate font-mono text-[11px] tracking-wide text-ink-dim">{title}</span>
        )}
      </div>
      <div className={cn(bodyClassName)}>{children}</div>
    </div>
  );
}

import { useProgress } from "../../hooks/useProgress";

interface ProgressLoaderProps {
  startISO: string;
  endISO: string;
  startLabel: string;
  endLabel: string;
}

export function ProgressLoader({ startISO, endISO, startLabel, endLabel }: ProgressLoaderProps) {
  const percent = useProgress(startISO, endISO);
  const displayPercent = Math.round(percent);

  return (
    <div className="mx-auto mt-14 max-w-md">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-ink-dim">
        <span>{startLabel}</span>
        <span className="text-cyan">{displayPercent}%</span>
        <span>{endLabel}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full border border-cyan/30 bg-panel-light">
        <div
          className="h-full rounded-full bg-cyan shadow-[0_0_10px_1px_rgba(34,211,238,0.6)] transition-[width] duration-700 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-3 font-mono text-[11px] text-ink-dim">
        <span className="text-green">$</span> build progress: {displayPercent}% complete
      </p>
    </div>
  );
}

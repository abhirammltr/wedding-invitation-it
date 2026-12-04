import { useEffect, useState } from "react";

function computeProgress(startISO: string, endISO: string): number {
  const start = new Date(startISO).getTime();
  const end = new Date(endISO).getTime();
  const now = Date.now();

  if (now <= start) return 0;
  if (now >= end) return 100;

  return ((now - start) / (end - start)) * 100;
}

/** Percentage (0-100) of elapsed time between two dates, live-updating. */
export function useProgress(startISO: string, endISO: string): number {
  const [percent, setPercent] = useState(() => computeProgress(startISO, endISO));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPercent(computeProgress(startISO, endISO));
    }, 30_000);
    return () => window.clearInterval(interval);
  }, [startISO, endISO]);

  return percent;
}

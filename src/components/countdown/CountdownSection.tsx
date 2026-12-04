import { SectionHeading } from "../ui/SectionHeading";
import { CircuitDivider } from "../ui/CircuitDivider";
import { CountdownUnit } from "./CountdownUnit";
import { ProgressLoader } from "./ProgressLoader";
import { useCountdown } from "../../hooks/useCountdown";
import { weddingConfig } from "../../data/weddingConfig";

export function CountdownSection() {
  const { days, hours, minutes, seconds, isComplete } = useCountdown(weddingConfig.weddingDateISO);

  return (
    <section id="countdown" className="relative bg-void px-6 py-24 text-center md:py-32">
      <SectionHeading eyebrow="// building" title="Deploying marriage.exe" />

      {isComplete ? (
        <p className="mt-12 font-mono text-xl text-green">build complete — deployed to production ❤</p>
      ) : (
        <div className="mt-14 flex items-center justify-center gap-4 sm:gap-8">
          <CountdownUnit value={days} label="days" pad={1} />
          <CircuitDivider node={false} className="hidden w-6 sm:block" />
          <CountdownUnit value={hours} label="hrs" />
          <CircuitDivider node={false} className="hidden w-6 sm:block" />
          <CountdownUnit value={minutes} label="min" />
          <CircuitDivider node={false} className="hidden w-6 sm:block" />
          <CountdownUnit value={seconds} label="sec" />
        </div>
      )}

      <ProgressLoader
        startISO={weddingConfig.timelineStartISO}
        endISO={weddingConfig.weddingDateISO}
        startLabel="engaged · 25 oct 2026"
        endLabel={`married · ${weddingConfig.weddingDateDisplay.toLowerCase()}`}
      />
    </section>
  );
}

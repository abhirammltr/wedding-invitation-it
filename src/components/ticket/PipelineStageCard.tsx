import { CircleCheck } from "lucide-react";
import { TerminalWindow } from "../ui/TerminalWindow";
import type { PipelineStage } from "../../data/pipeline";

export function PipelineStageCard({ stage }: { stage: PipelineStage }) {
  return (
    <TerminalWindow title={`${stage.id}.yml`} className="h-full w-full">
      <div className="px-6 py-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
          <CircleCheck size={14} className="text-green" />
          {stage.stageLabel}
        </div>
        <h3 className="mt-3 font-serif text-2xl text-ink">{stage.title}</h3>

        <dl className="mt-5 space-y-2 font-mono text-sm text-ink-dim">
          <div className="flex justify-between gap-4">
            <dt>date</dt>
            <dd className="text-ink">{stage.date}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>time</dt>
            <dd className="text-ink">{stage.time}</dd>
          </div>
          <div className="flex justify-between gap-4 text-right">
            <dt>venue</dt>
            <dd className="text-ink">{stage.venue}</dd>
          </div>
        </dl>

        <p className="mt-5 border-t border-line pt-4 text-sm italic text-ink-dim">{stage.description}</p>
      </div>
    </TerminalWindow>
  );
}

import { SectionHeading } from "../ui/SectionHeading";
import { TicketCard } from "./TicketCard";
import { PipelineStageCard } from "./PipelineStageCard";
import { pipelineStages } from "../../data/pipeline";

export function TicketSection() {
  return (
    <section id="ticket" className="relative bg-panel px-6 py-24 md:py-32">
      <SectionHeading eyebrow="// access granted" title="Your Deployment Ticket" />

      <div className="mt-14">
        <TicketCard />
      </div>

      <div className="mx-auto mt-20 max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">// pipeline</p>
        <h3 className="mt-3 font-jarvis text-xl tracking-wide text-ink md:text-2xl">Our Wedding Events</h3>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-2">
        {pipelineStages.map((stage) => (
          <PipelineStageCard key={stage.id} stage={stage} />
        ))}
      </div>
    </section>
  );
}

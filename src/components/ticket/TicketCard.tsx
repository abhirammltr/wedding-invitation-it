import { TerminalWindow } from "../ui/TerminalWindow";
import { weddingConfig } from "../../data/weddingConfig";

export function TicketCard() {
  return (
    <TerminalWindow title="deploy_ticket.log" className="mx-auto max-w-md">
      <div className="flex items-center justify-between border-b border-dashed border-line px-6 py-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
          deployment ticket {weddingConfig.ticket.id}
        </span>
        <span className="whitespace-nowrap rounded-full border border-amber/40 bg-amber/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-amber">
          {weddingConfig.ticket.status}
        </span>
      </div>

      <div className="space-y-5 px-6 py-6 font-mono text-sm">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-ink-dim">user</p>
          <p className="mt-1 text-base text-ink">
            {weddingConfig.bride.name} <span className="text-cyan">&amp;&amp;</span> {weddingConfig.groom.name}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-dim">release</p>
            <p className="mt-1 text-ink">{weddingConfig.ticket.release}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-dim">date</p>
            <p className="mt-1 text-ink">{weddingConfig.weddingDateShort}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-dim">time</p>
            <p className="mt-1 text-ink">{weddingConfig.ceremony.time}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-dim">host</p>
            <p className="mt-1 text-ink">{weddingConfig.venue.name}</p>
          </div>
        </div>

        <div className="border-t border-dashed border-line pt-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-ink-dim">location</p>
          <p className="mt-1 text-ink">{weddingConfig.venue.address}</p>
        </div>
      </div>

      <div className="border-t border-dashed border-line px-6 py-4 text-center font-mono text-[11px] italic text-ink-dim">
        {weddingConfig.families.heading.replace(/^\/\/\s*/, "")}
      </div>
    </TerminalWindow>
  );
}

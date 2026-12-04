import { TypewriterReveal } from "../animations/TypewriterReveal";
import { NeonText } from "../ui/NeonText";
import { CircuitDivider } from "../ui/CircuitDivider";
import { TerminalWindow } from "../ui/TerminalWindow";
import { weddingConfig } from "../../data/weddingConfig";

export function InvitationSection() {
  return (
    <section id="invitation" className="relative bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs text-ink-dim">{weddingConfig.families.heading}</p>
      </div>

      <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-3 px-4 sm:flex-row sm:justify-center sm:gap-5">
        <h2 className="whitespace-nowrap font-jarvis text-2xl tracking-wide text-ink md:text-3xl lg:text-4xl">
          {weddingConfig.bride.name}
        </h2>
        <CircuitDivider node={false} className="w-10 shrink-0 rotate-90 sm:rotate-0" />
        <h2 className="whitespace-nowrap font-jarvis text-2xl tracking-wide text-ink md:text-3xl lg:text-4xl">
          {weddingConfig.groom.name}
        </h2>
      </div>

      <div className="mx-auto max-w-2xl text-center">
        <TypewriterReveal
          as="p"
          by="line"
          className="mx-auto mt-10 max-w-lg font-jarvis text-sm leading-relaxed tracking-wide text-ink-dim md:text-base"
        >
          {weddingConfig.invitationMessage}
        </TypewriterReveal>

        <CircuitDivider className="mt-10" />

        <NeonText as="p" className="mt-6 font-jarvis text-lg tracking-wide md:text-2xl">
          {weddingConfig.weddingDateDisplay}
        </NeonText>

        <TerminalWindow title="event.config" className="mt-10 text-left">
          <div className="grid gap-6 p-6 font-mono text-sm sm:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-cyan">ceremony</p>
              <p className="mt-2 text-ink/90">{weddingConfig.ceremony.time}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-cyan">venue</p>
              <p className="mt-2 text-ink/90">{weddingConfig.venue.name}</p>
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
}

import { TypewriterReveal } from "../animations/TypewriterReveal";
import { Monogram } from "../ui/Monogram";
import { NeonText } from "../ui/NeonText";
import { CircuitDivider } from "../ui/CircuitDivider";
import { weddingConfig } from "../../data/weddingConfig";

export function ClosingSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center gap-10 bg-void bg-grid px-6 py-24 text-center">
      <TypewriterReveal as="p" by="line" className="max-w-md font-serif text-xl italic text-ink/90 md:text-2xl">
        {weddingConfig.closingMessage}
      </TypewriterReveal>

      <CircuitDivider />

      <NeonText as="h2" className="max-w-sm font-jarvis text-xl tracking-wide md:max-w-none md:text-3xl">
        {weddingConfig.bride.name} &amp;&amp; {weddingConfig.groom.name}
      </NeonText>

      <p className="font-mono text-sm uppercase tracking-[0.3em] text-ink-dim">{weddingConfig.weddingDateDisplay}</p>

      <Monogram initials={weddingConfig.monogram} size="md" />
    </section>
  );
}

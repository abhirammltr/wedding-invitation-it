import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { Monogram } from "../ui/Monogram";
import { NeonText } from "../ui/NeonText";
import { CircuitDivider } from "../ui/CircuitDivider";
import { weddingConfig } from "../../data/weddingConfig";
import { ensureGsapRegistered, gsap } from "../../utils/gsapSetup";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export function OpeningSection() {
  const bootRef = useRef<HTMLParagraphElement | null>(null);
  const namesRef = useRef<HTMLDivElement | null>(null);
  const dateRef = useRef<HTMLParagraphElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const tl = gsap.timeline({ delay: 0.3 });
    const nameEls = namesRef.current?.querySelectorAll("[data-name]") ?? [];

    tl.fromTo(bootRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" })
      .fromTo(nameEls, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.18 }, "+=0.3")
      .fromTo(dateRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "+=0.1")
      .fromTo(scrollCueRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8 }, "+=0.2");

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  const scrollToInvitation = () => {
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="opening"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-void bg-grid px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-6 border border-cyan/10 md:inset-10" />

      <p ref={bootRef} className="mb-6 font-mono text-xs text-ink-dim">
        <span className="text-green">$</span> initializing love.exe<span className="caret-blink text-cyan">_</span>
      </p>

      <Monogram initials={weddingConfig.monogram} size="lg" />

      <div ref={namesRef} className="mt-10">
        <h1 className="flex flex-col items-center gap-2 font-jarvis text-2xl font-medium tracking-wide text-ink sm:flex-row sm:flex-wrap sm:justify-center sm:gap-5 sm:text-3xl md:text-4xl lg:text-5xl">
          <NeonText as="span" data-name className="whitespace-nowrap">
            {weddingConfig.bride.name}
          </NeonText>
          <span data-name className="font-mono text-xl text-cyan/60 sm:text-2xl">
            &amp;&amp;
          </span>
          <NeonText as="span" data-name className="whitespace-nowrap">
            {weddingConfig.groom.name}
          </NeonText>
        </h1>
      </div>

      <CircuitDivider className="mt-8" />

      <p ref={dateRef} className="mt-6 font-mono text-sm uppercase tracking-[0.3em] text-ink-dim md:text-base">
        {weddingConfig.weddingDateDisplay}
      </p>

      <div ref={scrollCueRef} className="absolute bottom-10 flex flex-col items-center gap-2 text-ink-dim">
        <button
          onClick={scrollToInvitation}
          aria-label="Scroll to explore the invitation"
          className="flex flex-col items-center gap-2 transition-colors hover:text-cyan"
        >
          <span className="font-mono text-[10px] lowercase tracking-[0.2em]">./scroll</span>
          <ChevronDown size={18} className="gentle-float" />
        </button>
      </div>
    </section>
  );
}

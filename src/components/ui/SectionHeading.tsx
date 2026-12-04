import { TypewriterReveal } from "../animations/TypewriterReveal";
import { CircuitDivider } from "./CircuitDivider";
import { cn } from "../../utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({ eyebrow, title, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      {eyebrow && (
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan">{eyebrow}</p>
      )}
      <TypewriterReveal as="h2" className="font-jarvis text-2xl font-medium tracking-wide text-ink md:text-4xl">
        {title}
      </TypewriterReveal>
      <CircuitDivider className={cn(align === "center" ? "mx-auto" : "ml-0", "mt-6")} />
    </div>
  );
}

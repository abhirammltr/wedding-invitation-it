import { useEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";
import { ensureGsapRegistered, gsap } from "../../utils/gsapSetup";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface TypewriterRevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  by?: "word" | "line";
  trigger?: "scroll" | "mount";
  delay?: number;
  stagger?: number;
  showCaret?: boolean;
}

/** Editorial-style stagger reveal with a trailing blinking terminal caret. */
export function TypewriterReveal({
  children,
  as: Tag = "div",
  className,
  by = "word",
  trigger = "scroll",
  delay = 0,
  stagger = 0.045,
  showCaret = false,
}: TypewriterRevealProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const containerRef = useRef<any>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (reducedMotion) {
      el.style.opacity = "1";
      return;
    }

    ensureGsapRegistered();

    const text = el.textContent ?? "";
    const parts: string[] = by === "word" ? text.split(/(\s+)/) : [text];

    el.innerHTML = "";
    const spans: HTMLSpanElement[] = [];

    parts.forEach((part: string) => {
      if (part.trim() === "") {
        el.appendChild(document.createTextNode(part));
        return;
      }
      const span = document.createElement("span");
      span.textContent = part;
      span.style.display = "inline-block";
      span.style.willChange = "transform, opacity";
      el.appendChild(span);
      spans.push(span);
    });

    let caret: HTMLSpanElement | null = null;
    if (showCaret) {
      caret = document.createElement("span");
      caret.textContent = "_";
      caret.className = "caret-blink";
      caret.style.color = "var(--color-cyan)";
      caret.style.marginLeft = "0.15em";
      caret.style.opacity = "0";
      el.appendChild(caret);
    }

    const tween = gsap.fromTo(
      spans,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger,
        delay,
        scrollTrigger:
          trigger === "scroll"
            ? {
                trigger: el,
                start: "top 85%",
                once: true,
              }
            : undefined,
        onComplete: () => {
          if (caret) caret.style.opacity = "1";
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Tag ref={containerRef} className={className}>
      {children}
    </Tag>
  );
}

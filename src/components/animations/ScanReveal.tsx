import { useEffect, useRef } from "react";
import { PhotoPlaceholder } from "../ui/PhotoPlaceholder";
import { ensureGsapRegistered, gsap } from "../../utils/gsapSetup";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { cn } from "../../utils/cn";
import type { GalleryPhoto } from "../../data/gallery";

type UnmaskDirection = "horizontal" | "vertical" | "diagonal";

interface ScanRevealProps {
  photo: GalleryPhoto;
  className?: string;
  direction?: UnmaskDirection;
  onClick?: () => void;
}

const clipFrom: Record<UnmaskDirection, string> = {
  horizontal: "inset(0 100% 0 0)",
  vertical: "inset(100% 0 0 0)",
  diagonal: "polygon(0 0, 0 0, 0 100%, 0 100%)",
};

const clipTo: Record<UnmaskDirection, string> = {
  horizontal: "inset(0 0% 0 0)",
  vertical: "inset(0 0 0 0)",
  diagonal: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
};

/** Cinematic image unmasking, reskinned as a scanning terminal reveal. */
export function ScanReveal({ photo, className, direction = "horizontal", onClick }: ScanRevealProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scanRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = wrapperRef.current;
    const scan = scanRef.current;
    if (!el) return;

    if (reducedMotion) {
      el.style.clipPath = clipTo[direction];
      if (scan) scan.style.opacity = "0";
      return;
    }

    ensureGsapRegistered();
    el.style.clipPath = clipFrom[direction];
    const isVertical = direction === "vertical";

    const tween = gsap.to(el, {
      clipPath: clipTo[direction],
      duration: 1.1,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
      onStart: () => {
        if (!scan) return;
        gsap.fromTo(
          scan,
          isVertical ? { top: "0%", opacity: 1 } : { left: "0%", opacity: 1 },
          {
            [isVertical ? "top" : "left"]: "100%",
            opacity: 0,
            duration: 1.1,
            ease: "power3.inOut",
          }
        );
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [direction]);

  return (
    <div
      ref={wrapperRef}
      onClick={onClick}
      className={cn("group relative overflow-hidden", onClick && "cursor-pointer", className)}
    >
      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
        {photo.src ? (
          <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <PhotoPlaceholder />
        )}
      </div>
      <div
        ref={scanRef}
        className={cn(
          "pointer-events-none absolute bg-cyan/70 opacity-0",
          direction === "vertical" ? "inset-x-0 h-0.5" : "inset-y-0 w-0.5"
        )}
        style={{ boxShadow: "0 0 12px 2px rgba(34,211,238,0.8)" }}
      />
    </div>
  );
}

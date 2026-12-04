import { SectionHeading } from "../ui/SectionHeading";
import { HudFrame } from "../ui/HudFrame";
import { ScanReveal } from "../animations/ScanReveal";
import { coupleMomentsPhotos } from "../../data/gallery";

const directions = ["horizontal", "vertical", "diagonal", "horizontal"] as const;

export function CoupleMomentsSection() {
  return (
    <section id="moments" className="relative bg-void px-6 py-24 md:py-32">
      <SectionHeading eyebrow="// a glimpse" title="Artifacts" />

      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12">
        {coupleMomentsPhotos.map((photo, i) => (
          <HudFrame key={photo.id} label={`FRAME_0${i + 1}`} className="aspect-[4/3]">
            <ScanReveal photo={photo} direction={directions[i % directions.length]} className="h-full w-full" />
          </HudFrame>
        ))}
      </div>
    </section>
  );
}

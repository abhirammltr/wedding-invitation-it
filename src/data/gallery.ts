/**
 * Couple's Moments photo manifest.
 *
 * Placeholder entries render an elegant placeholder tile (no external image
 * is fetched) until real photographs are added.
 *
 * To use real photographs:
 * 1. Drop image files into `src/assets/images/` (create the folder).
 * 2. Import them, e.g. `import photo1 from "../assets/images/photo-1.jpg"`.
 * 3. Set `src` on the relevant entry below to the imported image.
 *
 * Only use photographs that feature the couple together.
 */
export type PhotoOrientation = "landscape" | "portrait" | "square";

export interface GalleryPhoto {
  id: string;
  src?: string;
  alt: string;
  orientation: PhotoOrientation;
  size: "lg" | "md" | "sm";
}

export const coupleMomentsPhotos: GalleryPhoto[] = [
  { id: "moment-1", alt: "The couple together — placeholder, replace with a real photograph", orientation: "landscape", size: "lg" },
  { id: "moment-2", alt: "The couple together — placeholder, replace with a real photograph", orientation: "portrait", size: "md" },
  { id: "moment-3", alt: "The couple together — placeholder, replace with a real photograph", orientation: "square", size: "sm" },
  { id: "moment-4", alt: "The couple together — placeholder, replace with a real photograph", orientation: "portrait", size: "sm" },
];

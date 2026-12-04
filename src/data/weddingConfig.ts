/**
 * Single source of truth for wedding content.
 * Replace placeholder values here — nothing else in the codebase should
 * hardcode names, dates, venue, or timing.
 */
export const weddingConfig = {
  bride: {
    name: "Bhavya Krishna",
    initial: "B",
  },
  groom: {
    name: "Abhiram V V",
    initial: "A",
  },
  monogram: "B & A",
  weddingDateISO: "2027-04-12T11:15:00", // 12 April 2027, 11:15 AM — ceremony start
  weddingDateDisplay: "12 April 2027",
  weddingDateShort: "2027-04-12",
  timelineStartISO: "2026-10-25T00:00:00", // engagement — start of the build timeline
  families: {
    heading: "// with the blessings of our families",
  },
  invitationMessage:
    "Two independent processes are merging into one. No conflicts, no rollbacks, just a lifetime release, and we'd love for you to be there at launch.",
  ceremony: {
    time: "11:15 AM – 12:15 PM",
  },
  venue: {
    name: "Karthika Kalyana Mandapam",
    address: "Attukal, Thiruvananthapuram",
    mapUrl: "",
  },
  closingMessage: "Thank you for being part of our story. We cannot wait to celebrate this day with you.",
  ticket: {
    id: "#0001",
    status: "READY TO DEPLOY",
    release: "v1.0.0",
  },
} as const;

export type WeddingConfig = typeof weddingConfig;

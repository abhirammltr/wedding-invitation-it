/**
 * Wedding "pipeline" stages — the IT-themed equivalent of an event itinerary.
 * Only includes events that have been confirmed; add more stages here as
 * additional functions (mehendi, sangeet, reception, etc.) are finalised.
 */
import { weddingConfig } from "./weddingConfig";

export interface PipelineStage {
  id: string;
  stageLabel: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
}

export const pipelineStages: PipelineStage[] = [
  {
    id: "sprint-1",
    stageLabel: "SPRINT 1 · MARRIAGE",
    title: "Wedding Ceremony",
    date: weddingConfig.weddingDateDisplay,
    time: weddingConfig.ceremony.time,
    venue: `${weddingConfig.venue.name}, ${weddingConfig.venue.address}`,
    description: "The main event — vows exchanged, rings committed, no rollbacks.",
  },
  {
    id: "sprint-2",
    stageLabel: "SPRINT 2 · RECEPTION",
    title: "Reception",
    date: "14 April 2027",
    time: "5:00 PM – 9:00 PM",
    venue: "Sumangali Auditorium, Melattur, Malappuram",
    description: "An evening of feasting, music, and celebration with everyone we love.",
  },
];

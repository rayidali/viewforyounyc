import type { GuideInfo } from "@/components/guide";

/** Long-form guide pages. The sitemap, footer and each page read from this. */

export const CHECKLIST_GUIDE: GuideInfo = {
  path: "/nyc-apartment-viewing-checklist",
  title: "NYC Apartment Viewing Checklist: What to Check Before You Sign",
  shortTitle: "NYC apartment viewing checklist",
  description:
    "A plain checklist for viewing an apartment in NYC: the building, every room, water pressure, noise, smell, the block, questions for the agent, and scam red flags. Free to use.",
  keywords: [
    "NYC apartment viewing checklist",
    "what to check when viewing an apartment NYC",
    "apartment tour checklist New York",
    "what to look for in an NYC apartment",
    "NYC apartment walkthrough checklist",
    "questions to ask at apartment viewing NYC",
  ],
  published: "2026-12-08",
  updated: "2026-12-08",
};

export const OUT_OF_STATE_GUIDE: GuideInfo = {
  path: "/rent-nyc-apartment-from-out-of-state",
  title: "How to Rent an NYC Apartment From Out of State (Without Seeing It)",
  shortTitle: "Renting in NYC from out of state",
  description:
    "Step by step: how to rent an apartment in New York City when you can't visit in person. Paperwork, real costs, how to get eyes on the place, and how to avoid rental scams.",
  keywords: [
    "rent NYC apartment from out of state",
    "how to rent an apartment in NYC without seeing it",
    "renting NYC apartment sight unseen",
    "moving to NYC from out of state apartment",
    "tour NYC apartment remotely",
    "NYC apartment hunting from another state",
    "international student NYC apartment",
  ],
  published: "2026-12-08",
  updated: "2026-12-08",
};

export const GUIDES: GuideInfo[] = [CHECKLIST_GUIDE, OUT_OF_STATE_GUIDE];

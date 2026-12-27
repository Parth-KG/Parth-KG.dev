/**
 * Home page copy. Numbers come from the capsules; nothing here is new.
 */
export const HOME_TAGLINE = "I check whether the number is real.";

export const HOME_INTRO =
  "Final-year B.Tech IT student at MSIT, GGSIPU, working on machine learning evaluation: distribution shift, calibration, and whether a reported number survives an honest test. Research intern at SSPL, DRDO in summer 2026 and first author of a flood-damage paper presented at PAUL 2026. Aiming at a master's in machine learning in Japan, October 2027.";

export type Door = {
  href: "/research" | "/engineering";
  title: string;
  body: string;
  proof: string[];
  audience: string;
};

export const DOORS: Door[] = [
  {
    href: "/research",
    title: "Research",
    body: "The DRDO brain-MRI audit, a flood-damage paper presented at PAUL 2026, and a study of vector compression across six languages. Charts, tables, citations.",
    proof: ["neuroscan-ood", "PAUL 2026", "ORCID"],
    audience: "For supervisors and reviewers",
  },
  {
    href: "/engineering",
    title: "Engineering",
    body: "Sarkari-Sahayak, Placement Copilot, Tota and a neural network written by hand. Architecture, screens, test counts, what runs where.",
    proof: ["Python", "FastAPI", "ML systems"],
    audience: "For recruiters and hiring managers",
  },
];

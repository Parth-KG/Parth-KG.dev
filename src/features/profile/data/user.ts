import type { User } from "../types/user";

/**
 * Identity and copy. Every number on the site comes from here or from
 * `numbers.ts`; do not type a figure anywhere else.
 */
export const USER: User = {
  firstName: "Parth",
  lastName: "Goswami",
  displayName: "Parth Krishan Goswami",
  username: "Parth-KG",
  gender: "male",
  pronouns: "he/him",
  bio: "I check whether the number is real. Final-year B.Tech IT (Minor in AI/ML) at MSIT, GGSIPU. Research intern at SSPL, DRDO, summer 2026. First author of a flood-damage paper presented at PAUL 2026.",
  flipSentences: [
    "I check whether the number is real.",
    "First author: flood-damage prediction in Japan, presented at PAUL 2026.",
    "Audited a 95% brain-MRI benchmark at SSPL, DRDO. 5.8 points were leakage.",
    "Final year, B.Tech IT at MSIT. Aiming at a Japan master's, October 2027.",
  ],
  address: "Delhi, India",
  phoneNumber: "",
  email: "cGFydGhrcmlzaGFuZ29zd2FtaUBnbWFpbC5jb20=",
  website: "https://parthkg.hashnode.dev",
  jobTitle: "Research Intern",
  jobs: [
    {
      title: "Research Intern, summer 2026",
      company: "SSPL, DRDO",
      website:
        "https://www.drdo.gov.in/drdo/labs-and-establishments/solid-state-physics-laboratory-sspl",
    },
  ],
  about: `Most of what I build starts as a doubt about a number.

A brain-tumour MRI classifier of mine reported 95.19%. I spent a summer at DRDO's Solid State Physics Laboratory finding out how much of that was real. Patient-level leakage was worth about 5.8 points on its own. Roughly 85% of the images in the second dataset that gets used for "external validation" turned out to be duplicates of the first. Under scanner-style corruption the same model fell to 38.5% while staying confident.

The habit carries into what I ship. In a phone agent over 3,356 government welfare schemes, the model answers by calling retrieval tools and never from memory, so it cannot invent an eligibility rule for someone who is counting on the money.

Aiming at a master's in machine learning in Japan, October 2027.`,
  avatar: "/avatar.jpg",
  ogImage: "/og.png",
  /** Set to "/audio/name.mp3" once the recording is in public/audio. Empty uses the browser's speech voice. */
  namePronunciationUrl: "/audio/name.mp3",
  keywords: [
    "Parth Krishan Goswami",
    "machine learning",
    "distribution shift",
    "calibration",
    "evaluation",
    "medical imaging",
    "flood damage prediction",
    "MSIT",
    "GGSIPU",
    "Delhi",
  ],
  dateCreated: "2026-10-11",
};

/** What I am looking for right now. Shown on the home page and at the top of Engineering. Update when it changes. */
export const AVAILABILITY =
  "Final-year IT student looking for an AI or data internship in Delhi NCR. Free full time from 31 December 2026.";

export const ORCID = "0009-0004-8674-6002";
export const EDUCATION_LINE = "B.Tech IT, Minor in AI/ML, at MSIT, GGSIPU · Class of 2027";

/** The engineering page's variant of the intro, aimed at recruiters. */
export const ENGINEERING_INTRO = {
  flipSentences: [
    "I ship the systems around the numbers.",
    "Sarkari-Sahayak: 3,356 welfare schemes by phone in nine languages, Top 4 at Agent{a}thon 2026.",
    "Placement Copilot: 98% field accuracy on 10 real notices, 90 tests in CI.",
    "Tota: one engine, three chat platforms, text or voice.",
  ],
  hatchNote: "one engine · three adapters · six retrieval tools",
  roleLine:
    "Ships Python and ML systems · open to applied ML, research engineering and systems roles, Delhi NCR or remote",
};

export const RESEARCH_INTRO = {
  hatchNote: "split: patient · seeds: 10 · p < 0.001",
};

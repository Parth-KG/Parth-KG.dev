import type { Certification } from "../types/certifications";

/**
 * Dates and IDs are read off the certificates themselves. The first three
 * show by default; the one-day items sit behind "Show more". The UI hides
 * the date when it is empty (CS50x only states the year).
 */
export const CERTIFICATIONS: Certification[] = [
  {
    title: "Advanced Learning Algorithms",
    issuer: "DeepLearning.AI and Stanford Online, via Coursera",
    issuerIconName: "coursera",
    issueDate: "2026-08-21",
    credentialID: "TI08CU6WEASZ",
    credentialURL: "https://coursera.org/verify/TI08CU6WEASZ",
  },
  {
    title: "CS50x: ten problem sets and a final project",
    issuer: "Harvard University, 2024",
    issueDate: "",
    credentialID: "7fe6506c-caf0-41cb-85e2-6d80d7fcef4d",
    credentialURL: "https://cs50.harvard.edu/certificates/7fe6506c-caf0-41cb-85e2-6d80d7fcef4d",
  },
  {
    title: "Energy Literacy Training, 12 modules",
    issuer: "Energy Swaraj Foundation",
    issueDate: "2026-02-24",
    credentialID: "7F58-052A-9442-380F",
    credentialURL: "/certificates/energy-literacy-training-2026.jpg",
  },
  {
    title: "HackHazards 2024, Round 1",
    issuer: "nameSpace, BPIT",
    issueDate: "",
    credentialID: "nameSpace/23-24/C/HACKHAZARDS/383",
    credentialURL: "/certificates/hackhazards-2024-round-1.jpg",
  },
  {
    title: "One-day workshop: IoT",
    issuer: "DUCAT, at MSIT",
    issueDate: "2025-04-04",
    credentialID: "",
    credentialURL: "/certificates/ducat-iot-workshop-2025.jpg",
  },
  {
    title: "One-day workshop: Generative AI",
    issuer: "DUCAT, at MSIT",
    issueDate: "2025-02-11",
    credentialID: "",
    credentialURL: "/certificates/ducat-generative-ai-workshop-2025.jpg",
  },
  {
    title: "One-day industrial visit: Data Analytics",
    issuer: "DUCAT, at MSIT",
    issueDate: "2024-10-21",
    credentialID: "",
    credentialURL: "/certificates/ducat-data-analytics-visit-2024.jpg",
  },
];

export const LANGUAGES =
  "English, medium of instruction · Hindi, native · Japanese, NAT-Test 5Q held, working toward N4";

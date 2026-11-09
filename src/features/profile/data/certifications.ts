import type { Certification } from "../types/certifications";

/**
 * Course-level certificates and the language test. Dates and IDs are read off the
 * certificates; the UI hides the date when it is empty. The specialization
 * certificate covers Supervised ML, Advanced Learning Algorithms, and
 * Unsupervised Learning, Recommenders, Reinforcement Learning.
 */
export const CERTIFICATIONS: Certification[] = [
  {
    title: "Machine Learning Specialization, three courses",
    issuer: "DeepLearning.AI and Stanford Online, via Coursera · taught by Andrew Ng",
    issuerIconName: "coursera",
    issueDate: "2026-11-09",
    credentialID: "3Z4TLGBHW4WV",
    credentialURL: "https://coursera.org/verify/specialization/3Z4TLGBHW4WV",
  },
  {
    title: "CS50x: ten problem sets and a final project",
    issuer: "Harvard University, 2024",
    issueDate: "",
    credentialID: "7fe6506c-caf0-41cb-85e2-6d80d7fcef4d",
    credentialURL: "https://cs50.harvard.edu/certificates/7fe6506c-caf0-41cb-85e2-6d80d7fcef4d",
  },
  {
    title: "Japanese Language NAT-TEST, Level 5Q (N5 equivalent)",
    issuer: "NAT-TEST Steering Committee, New Delhi",
    issueDate: "2026-04-15",
    credentialID: "26040048050173",
    credentialURL: "/certificates/nat-test-5q-2026.jpg",
  },
];

export const LANGUAGES =
  "English, medium of instruction · Hindi, native · Japanese, NAT-Test 5Q (N5 equivalent) passed April 2026, working toward N4";

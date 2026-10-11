import type { Certification } from "../types/certifications";

/**
 * Only course-level certificates. Dates and IDs are read off the
 * certificates; the UI hides the date when it is empty.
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
    // Certificate not yet supplied; add issueDate and the coursera.org/verify link when it is.
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI and Stanford Online, via Coursera",
    issuerIconName: "coursera",
    issueDate: "",
    credentialID: "",
    credentialURL: "",
  },
  {
    title: "CS50x: ten problem sets and a final project",
    issuer: "Harvard University, 2024",
    issueDate: "",
    credentialID: "7fe6506c-caf0-41cb-85e2-6d80d7fcef4d",
    credentialURL: "https://cs50.harvard.edu/certificates/7fe6506c-caf0-41cb-85e2-6d80d7fcef4d",
  },
];

export const LANGUAGES =
  "English, medium of instruction · Hindi, native · Japanese, NAT-Test 5Q held, working toward N4";

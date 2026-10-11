import type { Certification } from "../types/certifications";

/** Issue dates are not recorded in the capsules; the UI hides the date when it is empty. */
export const CERTIFICATIONS: Certification[] = [
  {
    title: "Supervised Machine Learning · Advanced Learning Algorithms",
    issuer: "Stanford / DeepLearning.AI on Coursera",
    issuerIconName: "coursera",
    issueDate: "",
    credentialID: "",
    credentialURL: "",
  },
  {
    title: "CS50: C, memory, data structures",
    issuer: "Harvard",
    issueDate: "",
    credentialID: "",
    credentialURL: "",
  },
];

export const LANGUAGES =
  "English, medium of instruction · Hindi, native · Japanese, NAT-Test 5Q held, working toward N4";

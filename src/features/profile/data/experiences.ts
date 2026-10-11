import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "sspl",
    companyName: "Solid State Physics Laboratory (SSPL), DRDO",
    positions: [
      {
        id: "sspl-intern",
        title: "Research Intern, IT Department",
        employmentPeriod: { start: "06.2026", end: "08.2026" },
        employmentType: "Internship",
        icon: "code",
        description:
          "Selected by competitive interview. Proposed and ran the evaluation audit of a brain-MRI classifier: leakage, dataset independence, corruption robustness, calibration and label-free mitigation. Result: the `neuroscan-ood` package (v1.0.0, MIT, 24 unit tests, CI with ruff, mypy and pytest, DOI 10.5281/zenodo.22009395) and a recommendation letter from the supervising scientist. [Training certificate](/certificates/sspl-drdo-internship-completion-2026.jpg)",
        skills: ["PyTorch", "timm", "pytest", "GitHub Actions", "HDF5"],
        isExpanded: true,
      },
    ],
  },
  {
    id: "satf",
    companyName: "South Asia Travel Factory Pvt. Ltd.",
    positions: [
      {
        id: "satf-intern",
        title: "Software Development Intern",
        employmentPeriod: { start: "06.2025", end: "07.2025" },
        employmentType: "Internship",
        icon: "code",
        description:
          "A Python and BeautifulSoup scraper for competitor hotel and flight prices that ran daily with retry and failure handling, removing 15+ hours a week of manual data entry. Pandas analysis of seasonal pricing and a Streamlit dashboard the marketing team opened every day. [Completion letter](/certificates/satf-internship-completion-2025.jpg)",
        skills: ["Python", "BeautifulSoup", "Pandas", "Streamlit"],
      },
    ],
  },
  {
    id: "msit",
    companyName: "Maharaja Surajmal Institute of Technology, GGSIPU",
    isCurrentEmployer: true,
    positions: [
      {
        id: "msit-btech",
        title: "B.Tech, Information Technology (Minor in AI/ML)",
        employmentPeriod: { start: "08.2023" },
        employmentType: "Full-time",
        icon: "education",
        description:
          "CGPA 7.94/10 after six semesters (6th-semester SGPA 9.15). Coursework: DSA, OOP, DBMS, Operating Systems, Computer Networks, Software Engineering, Theory of Computation, Artificial Intelligence, IoT. Event Coordinator, Genesis 2K26. Next: a master's in machine learning in Japan, October 2027 intake.",
      },
    ],
  },
];

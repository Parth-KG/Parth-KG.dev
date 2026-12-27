export type ResearchItem = {
  id: string;
  title: string;
  meta: string[];
  link?: string;
  description: string;
  skills: string[];
  isExpanded?: boolean;
  /** Shows the citation panel with the copy button. */
  citation?: { text: string; bibtex: string; preprintDoi: string };
};

export const RESEARCH: ResearchItem[] = [
  {
    id: "sspl",
    title: "How much of a 95% brain-MRI benchmark survives an honest evaluation",
    meta: ["SSPL, DRDO", "Jun 2026 – Aug 2026", "neuroscan-ood"],
    link: "https://github.com/Parth-KG/neuroscan-ood",
    description:
      "Selected by competitive interview; I proposed the project myself. Figshare brain-tumour set, 3,064 slices from 233 patients, EfficientNet-B0 in timm and PyTorch.\n\nLeakage (10 seeds): random split 96.0% vs patient-grouped 90.2%, a 5.8-point gap [3.9, 7.7], p < 0.001, positive in every seed. The planned external test set duplicated the first: 2,335 near-identical images, about 85% of its tumour images. Under corruption at severity 5: mean 66.4%, Gaussian noise 38.5%, ECE 0.08 to 0.61. AdaBN recovered 79.0% to 88.9% with no labels. Temperature scaling cut ECE from 0.154 to 0.044; referring the least-confident 20% raised accuracy on the rest from 79.3% to 87.7%.\n\nShipped as `neuroscan-ood` v1.0.0: MIT, 24 unit tests, CI with ruff, mypy and pytest, DOI 10.5281/zenodo.22009395. Caveat: R2 to R5 used one seed and one architecture, and the corruptions are synthetic.",
    skills: ["PyTorch", "timm", "grouped splits", "calibration", "selective prediction", "AdaBN", "GitHub Actions"],
    isExpanded: true,
  },
  {
    id: "flood",
    title:
      "A Head-to-Head Study of Ensemble and Deep Learning Algorithms for Flood Damage Prediction in Japan",
    meta: ["First author", "Presented at PAUL 2026", "Flood-Prediction"],
    link: "https://github.com/Parth-KG/Flood-Prediction",
    description:
      "P. K. Goswami, J. Arora and Indu. 5,704 Kanto-region flood events across 75 water systems, 1993 to 2020, under a chronological holdout plus five rolling-origin windows. Target: log10 flood damage per resident.\n\nBest holdout: XGBoost, RMSE 0.805, MAE 0.634, R² 0.368 (Random Forest 0.807, 0.633, 0.364). On rolling origin the two are 0.001 apart against a window-to-window spread of 0.077, and a Diebold-Mariano test can't separate them (p = 0.45), so the paper reports a tie. Both tree ensembles beat the DNN in every window. On unseen water systems XGBoost keeps R² 0.39. Population and catchment area outrank raw rainfall; part of population's lead is mechanical, since the target divides damage by population.\n\nPresented online at PAUL 2026 (Poornima University, Jaipur) on 5 December 2026. [Certificate of presentation](/certificates/paul-2026-presentation.jpg)",
    skills: ["XGBoost", "Random Forest", "rolling-origin validation", "Diebold-Mariano", "scikit-learn", "Keras"],
    citation: {
      text: 'P. K. Goswami, J. Arora and Indu, "A Head-to-Head Study of Ensemble and Deep Learning Algorithms for Flood Damage Prediction in Japan." Presented at PAUL 2026. Earlier preprint: doi:10.5281/zenodo.20084689.',
      bibtex: `@misc{goswami2026flood,
  author = {Goswami, Parth Krishan and Arora, Jyoti and Indu},
  title  = {A Head-to-Head Study of Ensemble and Deep Learning Algorithms for Flood Damage Prediction in Japan},
  note   = {Presented at the 9th International Conference on Pattern Analysis, Understanding and Learning (PAUL 2026), December 2026. Earlier preprint: doi:10.5281/zenodo.20084689},
  year   = {2026}
}`,
      preprintDoi: "10.5281/zenodo.20084689",
    },
  },
  {
    id: "langgap",
    title: "langgap: does vector compression treat all languages equally?",
    meta: ["Manuscript in preparation", "With Jagrit Goel", "langgap"],
    link: "https://github.com/Parth-KG/langgap",
    description:
      "A controlled study of whether compressing a vector index costs Indian languages more retrieval quality than English. 950,627 parallel passages per language in English, Hindi, Bengali, Tamil, Telugu and Urdu (MSMARCO-XI), four encoders, and 33 FAISS index and codec settings, each compared with exact search query by query. 2,000 test queries: half for tuning, half held out for reporting.\n\nWith BGE-M3 at 950,627 passages on the held-out half, binary codes dropped a findable answer for 13.1% of Indian-language queries against 4.6% in English, a gap of 8.5 points [6.6, 10.5]; 64-byte product quantization 18.6% against 8.2%. The passages are machine-translated, and translation quality accounts for part of the gap. Averaged nDCG@10 hides the gap, because Indian-language queries have fewer answers to lose. FP16, 8-bit scalar quantization and RaBitQ with re-ranking stay within one nDCG@10 point of exact search in every language. The tuning half replicates every row.\n\nAll 104 result tables rebuild byte for byte from the released result files, with 70 tests. A small app at [langgap.streamlit.app](https://langgap.streamlit.app) picks the cheapest safe setting for a memory budget. Not submitted anywhere yet.",
    skills: ["FAISS", "BGE-M3", "paired bootstrap", "Holm correction", "nDCG@10", "RaBitQ"],
  },
];

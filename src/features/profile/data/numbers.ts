/**
 * Locked figures, from the Resume Capsule v1.4 and the MeraPaisa capsule
 * (10 Oct 2026). Charts and copy import from here; never re-type a number.
 */
export const SSPL = {
  slices: 3064,
  patients: 233,
  seeds: 10,
  leakyAcc: 96.0,
  groupedAcc: 90.2,
  gapPts: 5.8,
  gapCI: [3.9, 7.7] as const,
  pairedT: 6.78,
  sdLeaky: 0.6,
  sdGrouped: 2.9,
  nearDuplicates: 2335,
  duplicateShare: "~85%",
  cleanAcc: 89.6,
  corruptMeanAcc: 66.4,
  /** Accuracy at severity 5 by corruption family, ordered as drawn. */
  families: [
    { key: "bias", label: "Bias field", acc: 89.3, note: "Probe AUC 0.738" },
    { key: "down", label: "Downsample", acc: 82.9, note: "" },
    { key: "contrast", label: "Contrast", acc: 71.5, note: "Probe AUC 1.00" },
    { key: "blur", label: "Blur", acc: 68.2, note: "" },
    {
      key: "bright",
      label: "Brightness",
      acc: 47.8,
      note: "Probe AUC 1.00; AdaBN at severity 3: 69 → 90%",
    },
    {
      key: "noise",
      label: "Noise",
      acc: 38.5,
      note: "ECE 0.61; AdaBN at severity 3: 53 → 86%",
    },
  ],
  eceClean: 0.08,
  eceNoise: 0.61,
  probeAUC: 0.92,
  adabnFrom: 79.0,
  adabnTo: 88.9,
  histEq: 32.8,
  tsEceFrom: 0.154,
  tsEceTo: 0.044,
  temperature: 5.0,
  referFrom: 79.3,
  referTo: 87.7,
  referShare: "20%",
  unitTests: 24,
  doi: "10.5281/zenodo.22009395",
  repo: "https://github.com/Parth-KG/neuroscan-ood",
} as const;

export const FLOOD = {
  events: 5704,
  waterSystems: 75,
  years: "1993 to 2020",
  /** Holdout 2013 to 2020 and rolling-origin mean ± sd, PAUL manuscript. */
  models: [
    { key: "xgb", label: "XGBoost", rmse: 0.805, mae: 0.634, r2: 0.368, roll: 0.728, rollSd: 0.076 },
    { key: "rf", label: "Random Forest", rmse: 0.807, mae: 0.633, r2: 0.364, roll: 0.729, rollSd: 0.077 },
    { key: "dnn", label: "DNN", rmse: 0.838, mae: 0.655, r2: 0.315, roll: 0.753, rollSd: 0.067 },
    { key: "svr", label: "SVR", rmse: 0.85, mae: 0.67, r2: 0.295, roll: 0.795, rollSd: 0.057 },
    { key: "lin", label: "Linear", rmse: 0.93, mae: 0.741, r2: 0.156, roll: 0.864, rollSd: 0.063 },
  ],
  dmP: 0.45,
  rollingGap: 0.001,
  windowSd: 0.077,
  unseenR2: 0.39,
  unseenRmse: "0.627 ± 0.064",
  preprintDoi: "10.5281/zenodo.20084689",
  repo: "https://github.com/Parth-KG/Flood-Prediction",
  citation:
    'P. K. Goswami, J. Arora and Indu, "A Head-to-Head Study of Ensemble and Deep Learning Algorithms for Flood Damage Prediction in Japan." Presented at the 9th International Conference on Pattern Analysis, Understanding and Learning (PAUL 2026), Poornima University, Jaipur, 3 to 5 December 2026. Earlier preprint: doi:10.5281/zenodo.20084689.',
  bibtex: `@inproceedings{goswami2026flood,
  author    = {Goswami, Parth Krishan and Arora, Jyoti and Indu},
  title     = {A Head-to-Head Study of Ensemble and Deep Learning Algorithms for Flood Damage Prediction in Japan},
  booktitle = {9th International Conference on Pattern Analysis, Understanding and Learning (PAUL 2026)},
  address   = {Jaipur, India},
  month     = dec,
  year      = {2026},
  note      = {Earlier preprint: doi:10.5281/zenodo.20084689}
}`,
} as const;

export const MERAPAISA = {
  version: "v3.3.0",
  releaseDate: "10 Oct 2026",
  firstRelease: "v1.0.0, May 2026",
  jvmTests: 444,
  deviceTests: 192,
  schemaVersions: 10,
  themes: 10,
  apkSizeMb: 2.7,
  repo: "https://github.com/Parth-KG/MeraPaisa",
} as const;

export const SARKARI = {
  schemes: 3397,
  fields: 39,
  repo: "https://github.com/Parth-KG/Sarkari-Sahayak",
  live: "https://sarkari-sahayak-seven.vercel.app",
} as const;

export const MNIST = { acc: 97.26, epochsFrom: 2000, epochsTo: 30 } as const;
export const VIT = { acc: 98.85, heldOut: 435, tau: 0.33 } as const;
export const NEUROSCAN = {
  acc: 95.19,
  heldOut: 1600,
  baseline: 93.06,
  gliomaRecall: 0.83,
  params: "4.01M",
  sizeMb: 16.35,
  msPerImage: 14.96,
} as const;

export const BLOG = { posts: 18, host: "parthkg.hashnode.dev" } as const;
export const GITHUB = { repos: 12 } as const;

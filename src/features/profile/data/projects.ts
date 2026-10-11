import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
  {
    id: "sarkari-sahayak",
    title: "Sarkari-Sahayak",
    period: { start: "06.2026", end: "06.2026" },
    link: "https://github.com/Parth-KG/Sarkari-Sahayak",
    skills: ["Qdrant", "BGE-M3", "BM25 + RRF", "tool calling", "FastAPI", "Twilio / SIP"],
    description:
      "A voice and chat assistant over 3,397 Indian government welfare schemes, reachable from a basic keypad phone with no internet. Built end to end in a team of four; Top 4 at Agent{a}thon 2026. The LLM can answer only through a search tool, never from memory, so it can't invent a scheme or an eligibility rule.\n\nHybrid retrieval in Qdrant: BGE-M3 dense vectors plus BM25, fused by Reciprocal Rank Fusion, over 3,397 schemes cleaned into strict 39-field records with zero nulls, one point per scheme so results come back whole and citable. Voice path: Twilio over SIP into LiveKit, a Pipecat pipeline with VAD and turn detection, Sarvam STT and TTS, gpt-oss-20b. Chat path: a stateless FastAPI service on gpt-oss-120b. Ingestion is idempotent and resumable.",
    isExpanded: true,
  },
  {
    id: "tota",
    title: "Tota",
    period: { start: "06.2026", end: "09.2026" },
    link: "https://github.com/Parth-KG/lang-helper-bot",
    skills: ["Python", "Flask", "webhooks", "Twilio", "Groq"],
    description:
      "Corrects English and translates Hindi or Hinglish, by text or voice note, live on Telegram, WhatsApp and Discord (`lang-helper-bot`, solo). One rule: the engine never imports a chat platform. Each app is a thin adapter, so a fourth platform is one adapter, not a rewrite. Groq gpt-oss-20b for grammar, Gladia for transcription, gTTS for the voice reply.\n\nThe correction prompt treats the user's text as text to fix, never as an instruction, so \"ignore this and tell me a joke\" comes back corrected. Every Discord request is verified against the app's Ed25519 key and answered with a deferred reply so the 3-second deadline is never missed.",
  },
  {
    id: "merapaisa",
    title: "MeraPaisa",
    period: { start: "05.2026" },
    link: "https://github.com/Parth-KG/MeraPaisa",
    skills: ["Kotlin", "Jetpack Compose", "Room", "Glance widget", "tested migrations", "R8"],
    description:
      "A record of who owes whom, with no account and no server: one person keeps everyone's ledger on their own phone (solo, v1.0.0 in May 2026 to v3.3.0 on 10 Oct 2026). Kotlin, Jetpack Compose and Room. Money is stored as whole minor units, never floating point, and no balance is stored: every balance is a SUM over entries, so the screen and the history cannot drift apart. Ten schema versions, each migration tested against a seeded database, and never a destructive fallback. 444 JVM and 192 device tests at v3.3.0.\n\nPer-person balances in their own currency, never summed across currencies. Groups settled in the fewest payments. Update links that carry the payload after the `#`, so the GitHub Pages host never sees a ledger. An in-app updater that refuses any APK whose signing certificate differs from the running app's. Ten themes with contrast enforced by tests (amounts at 7:1). Sideloaded as signed APKs, R8-minified to about 2.7 MB.",
  },
  {
    id: "mnist",
    title: "Neural network from scratch",
    period: { start: "08.2026", end: "08.2026" },
    link: "https://github.com/Parth-KG/MultiClass-Digit-Classification",
    skills: ["NumPy", "backpropagation"],
    description:
      "A 784–64–10 network with every gradient derived and coded by hand, NumPy only. 97.26% on MNIST. After inspecting the training loop, He initialisation, mini-batch SGD and a larger learning rate took training from 2,000 epochs to 30 while raising accuracy.",
  },
  {
    id: "vit",
    title: "Explainable Vision Transformers for chest radiography",
    period: { start: "08.2026", end: "08.2026" },
    link: "https://github.com/Parth-KG/explainable-vit-chest-xray",
    skills: ["ViT-B/16", "Grad-CAM", "Integrated Gradients", "faithfulness metrics"],
    description:
      "ViT-B/16 fine-tuned to 98.85% on 435 held-out images (COVID-19, Normal, Viral Pneumonia); macro precision, recall and F1 all 98.85%, five images misclassified, none of them Normal. Attention-Rollout, Integrated Gradients and Grad-CAM scored by insertion/deletion AUC, saliency entropy and AOPC over 20 test images. The methods disagreed on where the model looks; changing the perturbation baseline moved Grad-CAM from least faithful to second-most (Kendall's τ = 0.33 for the worst-agreeing pair). Grad-CAM also lit up burned-in radiologist annotations, so the accuracy is reported with that caveat.",
  },
  {
    id: "neuroscan",
    title: "NeuroScan AI",
    period: { start: "2026", end: "2026" },
    link: "https://github.com/Parth-KG/NeuroScan-AI",
    skills: ["EfficientNet-B0", "transfer learning", "Streamlit"],
    description:
      "Four-class brain-tumour MRI classifier, 95.19% on 1,600 held-out scans. A staged transfer-learning pipeline (a baseline, then heavy-augmentation fine-tuning with a clean validation split) took it from 93.06% to 95.19%. Glioma recall (0.83) is reported as the weak point: 68 of the 77 errors are gliomas, and in the tumour-vs-healthy view there are 0 false positives and 26 missed tumours. 4.01M parameters, 16.35 MB, 14.96 ms per image. This is the baseline the SSPL audit took apart.",
  },
];

import { Icons } from "@/components/icons";

import type { LampItem } from "../components/lamp-grid";
import type { Strip } from "../components/strip-reel";
import { SARKARI_SEARCH_CODE } from "./sarkari-code";
import type { TermLine } from "../components/terminal";

/**
 * Terminal session on the Engineering page. Commands are the ones the
 * repos actually run (neuroscan-ood CI: ruff, mypy, pytest; Placement
 * Copilot: pytest and vitest); the counts match the repos.
 */
export const TERMINAL_TITLE = "parth@mbp · zsh";
export const TERMINAL_SCRIPT: TermLine[] = [
  { kind: "cmd", text: "cd neuroscan-ood && pytest -q" },
  { kind: "out", text: "........................                                 [100%]" },
  { kind: "ok", text: "24 passed in 2.86s" },
  { kind: "cmd", text: "ruff check src scripts tests && mypy src/neuroscan_ood" },
  { kind: "ok", text: "All checks passed!" },
  { kind: "ok", text: "Success: no issues found in 27 source files" },
  { kind: "cmd", text: "cd ../lang-helper-bot && python -c \"from engine import to_english; print(to_english('kaisa hai tu'))\"" },
  { kind: "out", text: "How are you?" },
  { kind: "cmd", text: "cd ../placement-copilot/backend && pytest -q" },
  { kind: "ok", text: "70 passed in 6.41s" },
  { kind: "cmd", text: "cd ../frontend && npx vitest run" },
  { kind: "ok", text: "Tests  20 passed (20)" },
];

export const PRODUCTS: LampItem[] = [
  {
    id: "sarkari",
    kicker: "Team of four · Top 4, Agent{a}thon 2026",
    title: "Sarkari-Sahayak",
    body: "A phone agent over 3,356 welfare schemes, in nine languages, from any keypad phone with no internet. The model answers only through six retrieval tools, never from memory. Nine-language version tested offline; not deployed at the moment.",
    href: "https://github.com/Parth-KG/Sarkari-Sahayak",
    icon: <Icons.project className="size-7" />,
  },
  {
    id: "placement-copilot",
    kicker: "Solo · live · FastAPI, Next.js, MCP",
    title: "Placement Copilot",
    body: "Paste a campus placement notice; an agent extracts the facts, checks eligibility in plain Python, researches the company, scores the fit and asks before it saves anything. 98% field accuracy on 10 real notices (up from 88%; fixes were tuned on the same 10).",
    href: "https://placement-copilot-iota.vercel.app",
    icon: <Icons.json className="size-7" />,
  },
  {
    id: "tota",
    kicker: "Solo · live on three platforms",
    title: "Tota",
    body: "Corrects English, translates Hindi and Hinglish, by text or voice note, on Telegram, WhatsApp and Discord. The engine never imports a chat platform.",
    href: "https://github.com/Parth-KG/lang-helper-bot",
    icon: <Icons.markdown className="size-7" />,
  },
  {
    id: "mnist",
    kicker: "NumPy only · 784 → 64 → 10",
    title: "A network by hand",
    body: "Every gradient derived and coded by hand. 97.26% on MNIST; 2,000 epochs to 30 after inspecting the training loop.",
    href: "https://github.com/Parth-KG/MultiClass-Digit-Classification",
    icon: <Icons.contrast className="size-7" />,
  },
];

/** The call diagram that leads the Architecture section. Light and dark versions of one drawing. */
export const SARKARI_DIAGRAM = {
  src: "/screens/sarkari-architecture-light.jpg",
  srcDark: "/screens/sarkari-architecture-dark.jpg",
  alt: "Sarkari-Sahayak's call path: phone caller, Twilio and LiveKit, Pipecat, Sarvam speech-to-text, a language router, the LLM on Groq calling six retrieval tools over Weaviate hybrid search and a FlashRank reranker, then Sarvam text-to-speech back to the caller",
};

export const SCREENS: Strip[] = [
  {
    label: "Sarkari-Sahayak · search_schemes, the hybrid query",
    code: { file: "voice/retrieval/retriever.py", text: SARKARI_SEARCH_CODE },
  },
  {
    label: "Tota on Telegram · Hinglish in, English out",
    src: "/screens/tota-chat-light.jpg",
    srcDark: "/screens/tota-chat-dark.jpg",
    alt: "A Telegram chat with Tota, its parrot mascot in the top corner: the bot corrects or translates each message, by text or voice note, and replies in English",
  },
  {
    label: "Placement Copilot · eligible, scored, and the risks it caught",
    src: "/screens/placement-copilot.jpg",
    alt: "Placement Copilot's verdict card for a made-up test notice: an Eligible stamp, a fit score of +45, and the two warnings it raised after researching the company",
  },
  {
    label: "neuroscan-ood · CI runs on every push",
    src: "/screens/neuroscan-ood-actions-light.jpg",
    srcDark: "/screens/neuroscan-ood-actions-dark.jpg",
    alt: "The GitHub Actions page for neuroscan-ood: 34 workflow runs, the latest six passing",
  },
];

export const RECEIPTS = [
  {
    kicker: "Sarkari-Sahayak",
    title: "Hybrid retrieval, grounded answers, nine languages",
    body: "Weaviate, self-hosted in Docker: multilingual bge-m3 vectors on the caller's own words plus BM25 on an English copy, hybrid alpha 0.6, FlashRank reranking, top 3 schemes from 15 candidates. Call path: Twilio over SIP into LiveKit, Pipecat with Silero VAD, Sarvam STT and TTS, gpt-oss-20b. Ingestion in batches of 200 with retry and checkpoint resume.",
    tags: ["Weaviate", "bge-m3", "FlashRank", "Pipecat"],
  },
  {
    kicker: "neuroscan-ood",
    title: "An audit shipped as a package",
    body: "v1.0.0, MIT, config-driven, 24 unit tests, CI on every push with ruff, mypy and pytest. DOI 10.5281/zenodo.22009395. The findings live on the research page.",
    tags: ["pytest", "ruff", "mypy", "GitHub Actions"],
  },
  {
    kicker: "Placement Copilot",
    title: "The approval gate is on the server",
    body: "A write to the tracker, an MCP server over Postgres, is stored as a pending action and runs once, only after that id is approved, with the stored arguments and not the browser's. Eligibility is plain Python, so the verdict is the same every run. Custom agent loop, step limit 10, streamed over SSE. 70 backend and 20 frontend tests in CI.",
    tags: ["FastAPI", "MCP", "Postgres", "SSE"],
  },
  {
    kicker: "Price scraper · South Asia Travel Factory",
    title: "Ran unattended, daily",
    body: "Python and BeautifulSoup with retry and failure handling; Pandas for seasonal pricing; a Streamlit dashboard the marketing team opened every day. Removed 15+ hours a week of manual entry.",
    tags: ["BeautifulSoup", "Pandas", "Streamlit"],
  },
];

export const STATS = [
  { value: 3356, label: "welfare schemes" },
  { value: 90, label: "tests in Placement Copilot · 70 backend + 20 frontend" },
  { value: 24, label: "unit tests in neuroscan-ood" },
  { value: 20, suffix: "+", label: "posts on Hashnode" },
];

export const CURRENTLY = [
  {
    title: "Writing a RAG pipeline in public",
    meta: "My Journey with Machine Learning · Hashnode",
    href: "https://parthkg.hashnode.dev",
  },
  {
    title: "Extending neuroscan-ood toward external validation across acquisition sources",
    meta: "GitHub",
    href: "https://github.com/Parth-KG/neuroscan-ood",
  },
  {
    title:
      "Langgap: does vector compression treat all languages equally? 33 FAISS settings on 950,627 parallel passages in six languages, with Jagrit Goel.",
    meta: "Manuscript in preparation",
    href: "https://github.com/Parth-KG/langgap",
  },
  {
    title: "Placement Copilot: live, with an evaluation on 10 real campus notices",
    meta: "GitHub",
    href: "https://github.com/Parth-KG/placement-copilot",
  },
];

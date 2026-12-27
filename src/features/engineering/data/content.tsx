import { Icons } from "@/components/icons";

import type { LampItem } from "../components/lamp-grid";
import type { Strip } from "../components/strip-reel";
import type { TermLine } from "../components/terminal";

/**
 * Terminal session on the Engineering page. Commands are the ones the
 * repos actually run (neuroscan-ood CI: ruff, mypy, pytest; MeraPaisa:
 * Gradle unit and connected tests); the counts match the repos.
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
  { kind: "cmd", text: "cd ../MeraPaisa && ./gradlew testDebugUnitTest connectedDebugAndroidTest" },
  { kind: "dim", text: "> Task :app:testDebugUnitTest" },
  { kind: "dim", text: "> Task :app:connectedDebugAndroidTest" },
  { kind: "out", text: "Starting 192 tests on RMX3785 - 15" },
  { kind: "ok", text: "BUILD SUCCESSFUL in 4m 12s" },
  { kind: "cmd", text: "git describe --tags" },
  { kind: "out", text: "v3.3.0" },
];

export const PRODUCTS: LampItem[] = [
  {
    id: "sarkari",
    kicker: "Team of four · Top 4, Agent{a}thon 2026",
    title: "Sarkari-Sahayak",
    body: "A phone agent over 3,356 welfare schemes, in nine languages, from any keypad phone with no internet. The model answers only through six retrieval tools, never from memory.",
    href: "https://github.com/Parth-KG/Sarkari-Sahayak",
    icon: <Icons.project className="size-7" />,
  },
  {
    id: "placement-copilot",
    kicker: "Solo · live · FastAPI, Next.js, MCP",
    title: "Placement Copilot",
    body: "Paste a campus placement notice; an agent extracts the facts, checks eligibility in plain Python, researches the company, scores the fit and asks before it saves anything. 98% field accuracy on 10 real notices.",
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
    id: "merapaisa",
    kicker: "Solo · Kotlin · v1.0.0 to v3.3.0",
    title: "MeraPaisa",
    body: "Who owes whom, with no account and no server. Money as whole minor units, every balance a SUM, ten schema versions with tested migrations, 444 JVM and 192 device tests, ten themes.",
    href: "https://github.com/Parth-KG/MeraPaisa",
    icon: <Icons.contrast className="size-7" />,
  },
];

/** Add `src: "/screens/<file>.png"` to each once the screenshots exist. */
/** Strips without `src` show a labelled placeholder until the screenshot arrives. */
export const SCREENS: Strip[] = [
  { label: "Sarkari-Sahayak · a call in progress" },
  {
    label: "Tota · Telegram, WhatsApp, Discord",
    src: "/screens/tota-mascot.jpg",
    alt: "Tota's mascot, a parrot with headphones, from the project's README",
  },
  {
    label: "MeraPaisa · adjusting a split",
    src: "/screens/merapaisa-split.jpg",
    alt: "MeraPaisa's split sheet: four people, locked shares, the total adding up",
  },
  {
    label: "MeraPaisa · balances",
    src: "/screens/merapaisa-balances.jpg",
    alt: "MeraPaisa's balances tab: who owes whom across active groups",
  },
  { label: "neuroscan-ood · CI green, 24 tests" },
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
    kicker: "MeraPaisa",
    title: "No floats in money, no stored balance, no server",
    body: "Whole minor units; every balance a SUM over entries. Ten schema versions, every migration tested against a seeded database, never a destructive fallback. The updater refuses an APK signed by a different key. Update links keep the ledger after the #, so the host never sees it. v3.3.0 on 10 Oct 2026; 444 JVM and 192 device tests.",
    tags: ["Kotlin", "Compose", "Room", "R8 · 2.7 MB"],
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
  { value: 636, label: "tests in MeraPaisa · 444 JVM + 192 device" },
  { value: 24, label: "unit tests in neuroscan-ood" },
  { value: 20, suffix: "+", label: "posts on Hashnode" },
];

export const CURRENTLY = [
  {
    title: "Writing a RAG pipeline in public: Days 15 to 19, next up agentic RAG",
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
      "Measuring what quantised, approximate retrieval costs: FP32, FP16 and INT8 by Flat, HNSW and IVF-PQ, 27 runs on 16,795 chunks, with Jagrit Goel",
    meta: "minor project, Oct to Dec 2026 · no results yet",
    href: "/research#studies",
  },
  {
    title:
      "MeraPaisa v3.3.0 shipped 10 Oct: clearer buttons and a safer lock. Next: photos in backups, then a rework of update links",
    meta: "GitHub releases",
    href: "https://github.com/Parth-KG/MeraPaisa/releases/latest",
  },
];

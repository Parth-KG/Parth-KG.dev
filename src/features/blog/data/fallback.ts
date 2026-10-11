import type { HashnodePostSummary } from "./hashnode-latest";

/** Shown when the Hashnode API is unreachable at build time. Checked 11 Oct 2026. */
export const BLOG_FALLBACK: HashnodePostSummary[] = [
  {
    id: "day-19",
    title: "Day 19: app.py, from notebook to src/, and the index that went stale",
    brief: "I added the RAG paper to my RAG pipeline, and it told me it couldn't find anything about RAG.",
    publishedAt: "2026-09-21T13:44:40.967Z",
    url: "https://parthkg.hashnode.dev/day-19-app-py-from-notebook-to-src-and-the-index-that-went-stale",
  },
  {
    id: "day-18",
    title: "Day 18: pdf_loader.ipynb, adding Groq, and teaching RAG to say no",
    brief: "My RAG pipeline answered a question none of my PDFs could. That turned out to be a bug.",
    publishedAt: "2026-09-20T00:00:00.000Z",
    url: "https://parthkg.hashnode.dev/day-18-pdf-loader-ipynb-adding-groq-and-teaching-rag-to-say-no",
  },
  {
    id: "day-17",
    title: "Day 17: pdf_loader.ipynb, ChromaDB, a retriever, and a lying score",
    brief: "My retriever said nothing matched. The right chunk was in the database the whole time.",
    publishedAt: "2026-09-19T00:00:00.000Z",
    url: "https://parthkg.hashnode.dev/day-17-pdf-loader-ipynb-chromadb-a-retriever-and-a-lying-score",
  },
  {
    id: "day-16",
    title: "Day 16: pdf_loader.ipynb, 64 pages, 359 chunks, 384 dimensions",
    brief: "My chunks were 1,000 characters long. The embedding model only reads the first 256 tokens.",
    publishedAt: "2026-09-17T00:00:00.000Z",
    url: "https://parthkg.hashnode.dev/day-16-pdf-loader-ipynb-64-pages-359-chunks-384-dimensions",
  },
  {
    id: "day-15",
    title: "Day 15: document.ipynb, what RAG fixes and LangChain's Document",
    brief: "Fine-tuning makes the model memorize the textbook. RAG lets it bring the textbook into the exam.",
    publishedAt: "2026-09-16T00:00:00.000Z",
    url: "https://parthkg.hashnode.dev/day-15-document-ipynb-what-rag-fixes-and-langchain-s-document",
  },
];

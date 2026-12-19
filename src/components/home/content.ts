export const resumePdf = "/Prathamesh_Mungekar_Resume.pdf";
export const github = "https://github.com/prathamsm7";
export const linkedin = "https://www.linkedin.com/in/prathamesh-mungekar/";
export const email = "mungekarp8@gmail.com";

export type PipelineNode = { step: string; detail: string };

export type Project = {
  id: string;
  index: string;
  title: string;
  badge: string;
  domain: string;
  category: "agents" | "rag";
  summary: string;
  pipeline: PipelineNode[];
  problem: string;
  decision: string;
  tradeoff: string;
  lesson: string;
  tags: string[];
  live: string;
  github: string;
};

export const projects: Project[] = [
  {
    id: "smart-resume",
    index: "01 / 04",
    title: "Smart-Match",
    badge: "LIVE PRODUCT",
    domain: "AI Recruitment · Voice Interviews",
    category: "rag",
    summary:
      "An AI recruitment product that parses resumes, scores semantic role fit, and runs Deepgram voice-agent-based interviews—hardened with safety guardrails and evaluated with DeepEval & RAGAS.",
    pipeline: [
      { step: "Resume", detail: "Raw PDF/document upload from candidate." },
      { step: "01 Extract", detail: "LlamaCloud Extract turns unstructured layout text into raw structured fields." },
      { step: "02 Normalize", detail: "Gemini + Zod schemas guarantee one reliable resume JSON shape." },
      { step: "03 Match", detail: "Qdrant vector search scores semantic role fit and flags ATS gaps." },
      { step: "04 Voice Interview", detail: "Deepgram voice-agent runs live, natural candidate interviews with real-time turns." },
      { step: "05 Guard & Eval", detail: "Guardrails enforce safe, grounded questioning; DeepEval & RAGAS score output quality." },
      { step: "Role fit", detail: "ATS feedback, cover letters, and evaluated interview scorecard." }
    ],
    problem:
      "A resume is unstructured text, job listings rarely explain why it fits, and unguarded AI interviews can drift off-topic or score unfairly.",
    decision:
      "Extracts a structured profile, matches it in a vector index, runs a Deepgram voice-agent-based interview, and wraps the flow in guardrails and automated evals.",
    tradeoff:
      "Used LlamaCloud Extract, Gemini, and Zod schemas for reliable JSON, plus Guardrails, DeepEval, and RAGAS to keep matching and interview feedback grounded.",
    lesson:
      "A recommendation and voice interview are only trustworthy when backed by structured profiles, explicit guardrails, and repeatable evals.",
    tags: ["Next.js", "TypeScript", "Gemini", "OpenAI", "LlamaCloud Extract", "Deepgram", "Qdrant", "Upstash Redis", "Prisma", "Guardrails", "DeepEval", "RAGAS"],
    live: "https://smart-match-weld.vercel.app/",
    github: "https://github.com/prathamsm7/smart-match"
  },
  {
    id: "safar-ai",
    index: "02 / 04",
    title: "Safar AI",
    badge: "LIVE PRODUCT",
    domain: "Trip Planner",
    category: "agents",
    summary:
      "A chat trip planner that keeps the brief and fills in research, travel, stays, and a day plan. Streamed chat over flights, trains, hotels, weather, and a day plan, with Postgres trip memory, safety checks, and a DeepEval suite.",
    pipeline: [
      { step: "Trip brief", detail: "Persistent origin, dates, travellers, budget, and notes stored in Postgres." },
      { step: "01 Clarify", detail: "LangGraph supervisor asks clarifying questions whenever a required fact is missing." },
      { step: "02 Search", detail: "Calls one focused tool per source: SerpAPI, Tavily, and RailCore." },
      { step: "03 Select", detail: "Filters live flights, trains, hotels, and weather against trip constraints." },
      { step: "04 Plan", detail: "Builds a coherent day-by-day itinerary with streamed chat responses." },
      { step: "05 Guard", detail: "Safety checks and DeepEval suite evaluate truthfulness and tool grounding." },
      { step: "Day plan", detail: "Complete, honest itinerary reflecting live availability." }
    ],
    problem:
      "Planning a trip splits intent across flight lists, train times, hotels, weather, and an itinerary that goes stale the moment one fact changes.",
    decision:
      "Keeps origin, dates, travellers, budget, and notes on a trip brief. A LangGraph supervisor asks when a required fact is missing, then calls one tool per search.",
    tradeoff: "Pulled flights and hotels from SerpAPI, weather and open facts from Tavily, and trains from RailCore.",
    lesson: "A planner stays honest when the trip state is explicit and a missing result is allowed to stay missing.",
    tags: ["Next.js", "FastAPI", "LangGraph", "OpenAI", "SerpAPI", "Tavily", "Postgres"],
    live: "https://trip-planner-jet-mu.vercel.app/",
    github: "https://github.com/prathamsm7/trip-planner"
  },
  {
    id: "salon-agent",
    index: "03 / 04",
    title: "Salon Agent",
    badge: "LIVE PRODUCT",
    domain: "Voice Agent",
    category: "agents",
    summary:
      "A voice receptionist that searches services, checks the book, and confirms the appointment. Reception desk with a live mic, vector catalog search, Postgres bookings, Google Calendar, and Langfuse traces on each session.",
    pipeline: [
      { step: "Caller", detail: "Real-time voice or text interaction over a WebSocket." },
      { step: "01 Listen", detail: "Deepgram handles low-latency listen, think, and speak pipeline." },
      { step: "02 Search", detail: "FastAPI queries Upstash Vector to match natural caller intent to salon services." },
      { step: "03 Book", detail: "Checks live slot availability and persists booking state in PostgreSQL." },
      { step: "04 Confirm", detail: "Writes confirmed appointments directly to Google Calendar." },
      { step: "05 Trace", detail: "Langfuse records per-session traces showing exactly which tool ran." },
      { step: "Appointment", detail: "Real schedule updated end-to-end from a voice turn." }
    ],
    problem:
      "Salon booking still waits on someone to answer, look up a service, find a free slot, and write it down before the caller hangs up.",
    decision:
      "Tara takes voice or text over a WebSocket. Deepgram handles listen, think, and speak, while FastAPI tools search the catalog, check availability, and book.",
    tradeoff: "Wrote confirmed appointments through Google Calendar so a voice turn changes the real schedule.",
    lesson: "A voice agent is only finished when the tool it calls changes the booking, and the trace shows which tool ran.",
    tags: ["Next.js", "FastAPI", "Deepgram", "Upstash Vector", "PostgreSQL", "Google Calendar", "Langfuse"],
    live: "https://salon-agent-gules.vercel.app/",
    github: "https://github.com/prathamsm7/salon-agent"
  },
  {
    id: "docuvision",
    index: "04 / 04",
    title: "DocuVision",
    badge: "EVALUATION-READY",
    domain: "Multimodal RAG",
    category: "rag",
    summary:
      "A multimodal RAG product for grounded conversations with PDFs and YouTube videos. Separate LangGraph ingest and query pipelines, Jina reranking, streaming answers, and RAGAS & DeepEval evaluation with guardrails.",
    pipeline: [
      { step: "Video / PDF", detail: "Accepts YouTube URLs or uploaded PDF documents." },
      { step: "01 Parse", detail: "Dedicated ingest LangGraph pipeline extracts text via Unstructured." },
      { step: "02 Chunk", detail: "Splits long documents and transcripts into retrievable chunks." },
      { step: "03 Embed", detail: "Indexes embeddings inside Qdrant alongside Postgres metadata." },
      { step: "04 Rerank", detail: "Jina AI reranking surfaces the highest-signal passages." },
      { step: "05 Ground", detail: "Separate query pipeline streams cited answers with guardrails, DeepEval & RAGAS evals." },
      { step: "Cited answer", detail: "Grounded answer while keeping the original source in view." }
    ],
    problem:
      "Long videos and PDFs are hard to navigate, and a chat answer is hard to trust when it cannot point back to the source.",
    decision:
      "Ingests a YouTube URL or a PDF, builds a retrieval layer, and streams an answer with citations while the source is still in view.",
    tradeoff: "Split ingest and query into separate LangGraph pipelines, with PDF parsing through Unstructured.",
    lesson: "A RAG product earns trust with citations, a visible ingest state, and an eval job that can fail in the open.",
    tags: ["Next.js", "LangGraph", "OpenAI", "PostgreSQL", "Qdrant", "Jina AI", "Guardrails", "DeepEval", "RAGAS"],
    live: "https://youtube-video-notes-orpin.vercel.app/",
    github: "https://github.com/prathamsm7/youtube-video-notes"
  }
];

export const capabilities = [
  {
    id: "genai",
    title: "Generative AI",
    tagline: "Designing the model-facing system, not only calling an API.",
    accent: "teal",
    items: ["Google Gemini", "OpenAI", "LangGraph", "LangChain", "RAG", "Prompt engineering", "AI agents", "Voice agents", "Tool calling", "LLM evaluation"]
  },
  {
    id: "infra",
    title: "AI Infrastructure",
    tagline: "Connecting retrieval, storage, and evaluation to production runtimes.",
    accent: "indigo",
    items: ["Qdrant", "Upstash Vector", "PostgreSQL", "Prisma", "Redis", "DeepEval", "RAGAS", "Guardrails", "LangSmith", "Langfuse", "OpenEvals", "LlamaCloud Extract", "Jina AI", "Deepgram"]
  },
  {
    id: "frontend",
    title: "Frontend",
    tagline: "Making complex intelligence feel clear, fast, and trustworthy.",
    accent: "cyan",
    items: ["JavaScript", "TypeScript", "React.js", "Next.js", "React Native", "HTML5", "CSS3", "Tailwind CSS"]
  },
  {
    id: "backend",
    title: "Backend",
    tagline: "Building the APIs and services that keep AI features durable.",
    accent: "emerald",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Webhooks"]
  }
] as const;

export const journey = [
  { label: "Foundation", role: "Software engineering", desc: "Started with computer science fundamentals (BCA at Patkar Varde College) and intensive full-stack web development training at Masai School." },
  { label: "Craft", role: "Product-grade frontend", desc: "Shipped reusable React.js systems and automated communication workflows (Twilio, Google Calendar) at CarveNiche Technologies." },
  { label: "Systems", role: "Full-stack products", desc: "Scaled consumer platforms at Mosaic Wellness: ₹26M+ referral workflows, fraud cut from 50% to 27%, and wearable analytics." },
  { label: "Discovery", role: "Language models", desc: "Built conversational web/mobile interfaces for AI-assisted pediatric consultation and shifted focus toward grounded RAG, agents, and LLM evaluation." },
  { label: "Now", role: "Production AI systems", desc: "Shipping end-to-end LLM products—Smart-Match, Safar AI, Salon Agent, and DocuVision—with RAG, LangGraph, Deepgram voice agents, guardrails, tracing, DeepEval, and RAGAS." }
];

export type Answer = {
  text: string;
  cite: { label: string; id?: string; href?: string };
};

export function answerPortfolioQuery(query: string): Answer {
  const q = query.toLowerCase();
  if (q.includes("safar") || q.includes("trip") || q.includes("langgraph") || q.includes("travel")) {
    return {
      text: "Safar AI uses a LangGraph supervisor backed by a persistent PostgreSQL trip brief (origin, dates, travellers, budget, notes). If a required fact is missing, it asks before searching. It calls one tool per source—SerpAPI (flights/hotels), Tavily (weather/open facts), and RailCore (trains)—with safety checks and a DeepEval suite.",
      cite: { label: "Safar AI", id: "safar-ai" }
    };
  }
  if (q.includes("salon") || q.includes("voice") || q.includes("deepgram") || q.includes("tara") || q.includes("langfuse")) {
    return {
      text: 'Salon Agent ("Tara") handles live voice or text over a WebSocket. Deepgram powers listen, think, and speak, while FastAPI tools run vector catalog search on Upstash Vector, check availability in PostgreSQL, and write confirmed bookings directly to Google Calendar—with Langfuse traces on every session.',
      cite: { label: "Salon Agent", id: "salon-agent" }
    };
  }
  if (q.includes("smart") || q.includes("resume") || q.includes("ats") || q.includes("llamacloud") || q.includes("zod")) {
    return {
      text: "Smart-Match extracts unstructured PDF resumes with LlamaCloud Extract, normalizes them via Gemini + Zod schemas, indexes them in Qdrant for semantic job matching, and runs Deepgram voice-agent-based interviews protected by guardrails and evaluated with DeepEval & RAGAS.",
      cite: { label: "Smart-Match", id: "smart-resume" }
    };
  }
  if (q.includes("docuvision") || q.includes("pdf") || q.includes("youtube") || q.includes("jina") || q.includes("rerank")) {
    return {
      text: "DocuVision is a multimodal RAG product for PDFs and YouTube videos. It splits ingest (Unstructured parsing, chunking, Qdrant indexing) and query (Jina AI reranking + streaming cited answers) into separate LangGraph pipelines, with guardrails plus DeepEval and RAGAS evaluation.",
      cite: { label: "DocuVision", id: "docuvision" }
    };
  }
  if (q.includes("vector") || q.includes("qdrant") || q.includes("upstash") || q.includes("compare")) {
    return {
      text: "Prathamesh uses Qdrant for heavier semantic retrieval pipelines (Smart-Match semantic matching and DocuVision multimodal RAG with Jina reranking), and Upstash Vector for fast, low-latency catalog lookup in Salon Agent—paired with PostgreSQL for durable booking/trip state.",
      cite: { label: "Smart-Match", id: "smart-resume" }
    };
  }
  if (q.includes("impact") || q.includes("mosaic") || q.includes("revenue") || q.includes("fraud") || q.includes("metric") || q.includes("experience")) {
    return {
      text: "At Mosaic Wellness (Sep 2023 – Aug 2025), Prathamesh built referral workflows for Man Matters & Little Joys driving 160+ daily orders and ₹26M+ referral revenue, cut referral fraud from 50% to 27%, shipped WHO-standard BMI dashboards (+8.5% monthly retention), and built AI-assisted pediatric consultation UIs.",
      cite: { label: "Experience", href: "#experience" }
    };
  }
  if (q.includes("education") || q.includes("degree") || q.includes("cert") || q.includes("masai") || q.includes("college")) {
    return {
      text: "Education includes Full Stack Web Development at Masai School (Bangalore) and a Bachelor of Computer Applications from S.S. & L.S. Patkar Varde College (Mumbai), plus the Complete ReactJS Developer Bootcamp certification from Nagarro Bootcamp.",
      cite: { label: "Education", href: "#experience" }
    };
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("role") || q.includes("linkedin")) {
    return {
      text: "Prathamesh is based in Mumbai and open to Generative AI engineering roles. Reach out directly at mungekarp8@gmail.com, on LinkedIn (in/prathamesh-mungekar), or explore his code at github.com/prathamsm7.",
      cite: { label: "Contact", href: "#contact" }
    };
  }
  return {
    text: "Prathamesh Mungekar is a Generative AI Engineer with 3+ years of experience (Mosaic Wellness, CarveNiche) and 4 production AI products: Smart-Match (Deepgram voice + Guardrails + DeepEval/RAGAS), Safar AI (LangGraph trip planner), Salon Agent (Deepgram voice + Langfuse), and DocuVision (multimodal RAG + Jina reranking). Try asking about any project or impact metric!",
    cite: { label: "Explore Work", href: "#work" }
  };
}

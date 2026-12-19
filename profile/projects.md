# Projects

Prathamesh Mungekar has four production AI products. Smart-Match, Safar AI, and Salon Agent are live. DocuVision is evaluation-ready. PersonaAI is a smaller experiment.

## Smart-Match

Live AI recruitment product. It parses resumes, scores semantic role fit, and runs Deepgram voice-agent interviews. Guardrails constrain questioning. DeepEval and RAGAS score output quality.

Pipeline: resume upload, LlamaCloud Extract, Zod schema normalization into one JSON shape, Qdrant semantic matching and ATS gap detection, Deepgram voice interview. ATS friendly resume, cover letters, and an evaluated interview scorecard. Hot reads are cached in Upstash Redis. The app is serverless Next.js with Prisma.

- Live: https://smart-match-weld.vercel.app/
- Code: https://github.com/prathamsm7/smart-match
- Stack: Next.js, TypeScript, Gemini, OpenAI, LlamaCloud Extract, Deepgram, Qdrant, Upstash Redis, Prisma, DeepEval,

## Safar AI

Safar AI is a full-stack conversational travel planning application that creates personalized itineraries through an agentic AI workflow. It combines trip details, destination research, weather, flights, trains, hotels, and day-wise planning in one interactive interface. Users can compare travel options, select preferences, and generate a complete trip package with an estimated cost.

The system uses a FastAPI backend with a LangGraph supervisor agent that interprets user requests and calls specialized tools when required. The React-based interface receives real-time updates through Server-Sent Events, while Postgres or LangGraph memory preserves trip conversations and selections.

The LangGraph supervisor:

Maintains conversation and trip state using thread-based checkpoints
Decides which tools are needed for each request
Uses OpenAI for reasoning and tool selection
Shares a typed trip brief across all planning tools
Supports context summarization, tool-call limits, PII handling, and safety guardrails
Streams progress and results to the frontend through Server-Sent Events
The specialized tools include trip updates, destination research, weather lookup, flight search, railway station lookup, train search, hotel search, option selection, trip Q&A, web search, and itinerary generation.



- Live: https://trip-planner-jet-mu.vercel.app/
- Code: https://github.com/prathamsm7/trip-planner
- Stack: Next.js, FastAPI, Langchain, LangGraph, OpenAI, SerpAPI, Tavily, Postgres, Pydantic, Langsmith, Deepevals, safety guardrails

## Salon Agent

Live voice receptionist, also called Tara. It searches services, checks the book, and confirms the appointment.

Tara takes voice or text over a WebSocket. Deepgram handles listen, think, and speak. FastAPI tools search the catalog in Upstash Vector, check availability in PostgreSQL, and write confirmed appointments to Google Calendar. Langfuse records which tool ran on each session.

- Live: https://salon-agent-gules.vercel.app/
- Code: https://github.com/prathamsm7/salon-agent
- Stack: Next.js, FastAPI, Deepgram, Upstash Vector, PostgreSQL, Google Calendar, Langfuse

## DocuVision

Evaluation-ready multimodal RAG product for grounded conversations with PDFs and YouTube videos.

Ingest and query are separate LangGraph pipelines. Ingest parses sources with Unstructured, chunks them, and stores embeddings in Qdrant with metadata in PostgreSQL. The query pipeline reranks with Jina AI and streams cited answers while the source stays in view. Guardrails, DeepEval, and RAGAS evaluate the system.

- Live: https://youtube-video-notes-orpin.vercel.app/
- Code: https://github.com/prathamsm7/youtube-video-notes
- Stack: Next.js, LangGraph, OpenAI, PostgreSQL, Qdrant, Jina AI, Guardrails, DeepEval, RAGAS

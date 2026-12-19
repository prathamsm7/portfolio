"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Copy,
  CornerDownLeft,
  Cpu,
  FileText,
  GraduationCap,
  Info,
  MapPin,
  Menu,
  Sparkles,
  Terminal,
  X
} from "lucide-react";
import { AnswerMarkdown } from "@/components/home/answer-markdown";
import { streamProfileChat, type ChatTurn } from "@/lib/profile-chat";
import {
  answerPortfolioQuery,
  capabilities,
  email,
  github,
  journey,
  linkedin,
  projects,
  resumePdf,
  type Answer,
  type Project
} from "./content";

const filters = [
  { id: "all", label: "All (4)" },
  { id: "agents", label: "Agents & Voice (2)" },
  { id: "rag", label: "RAG & Search (2)" }
] as const;

const capTabs = [
  { id: "all", label: "All" },
  { id: "genai", label: "Generative AI" },
  { id: "infra", label: "AI Infra" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" }
] as const;

const prompts = [
  { label: "Safar AI architecture", query: "Explain Safar AI architecture" },
  { label: "Production impact", query: "Summarize production impact" },
  { label: "About Prathamesh", query: "Tell me about prathamesh." },
  { label: "Voice agent flow", query: "How does Salon Agent voice work?" }
];

const pillStyles: Record<(typeof capabilities)[number]["accent"], string> = {
  teal: "border-teal-300/20 bg-teal-300/[0.06] text-teal-100",
  indigo: "border-indigo-300/20 bg-indigo-300/[0.06] text-indigo-100",
  cyan: "border-cyan-300/20 bg-cyan-300/[0.06] text-cyan-100",
  emerald: "border-emerald-300/20 bg-emerald-300/[0.06] text-emerald-100"
};

type ChatItem =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "assistant"; text: string; pending: boolean; cite?: Answer["cite"] };

type ProfileReply = { text: string; pending: boolean; cite?: Answer["cite"] };

const glass =
  "bg-gradient-to-b from-[rgba(16,21,31,0.78)] to-[rgba(9,12,18,0.86)] backdrop-blur-[18px] border border-white/[0.08] transition duration-200 hover:border-[rgba(94,234,212,0.28)] hover:shadow-[0_20px_55px_-24px_rgba(34,211,238,0.18)]";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [cap, setCap] = useState<(typeof capTabs)[number]["id"]>("all");
  const [stage, setStage] = useState(4);
  const [nodes, setNodes] = useState<Record<string, number>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [paletteAnswer, setPaletteAnswer] = useState<(ProfileReply & { query: string }) | null>(null);
  const [chat, setChat] = useState<ChatItem[]>([]);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const streamRef = useRef<HTMLDivElement>(null);
  const paletteInput = useRef<HTMLInputElement>(null);
  const chatAbort = useRef<AbortController | null>(null);
  const idRef = useRef(1);

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );
  const visibleCaps = cap === "all" ? capabilities : capabilities.filter((item) => item.id === cap);
  const activeProject = projects.find((project) => project.id === openId) ?? null;

  useEffect(() => {
    return () => chatAbort.current?.abort();
  }, []);

  useEffect(() => {
    streamRef.current?.scrollTo({ top: streamRef.current.scrollHeight });
  }, [chat]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    document.body.style.overflow = openId || paletteOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openId, paletteOpen]);

  useEffect(() => {
    if (paletteOpen) paletteInput.current?.focus();
  }, [paletteOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      } else if (event.key === "Escape") {
        setPaletteOpen(false);
        setOpenId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function retrieveProfile(query: string, onReply: (reply: ProfileReply) => void, history: ChatTurn[] = []) {
    chatAbort.current?.abort();
    const controller = new AbortController();
    chatAbort.current = controller;
    let text = "";
    onReply({ text: "", pending: true });

    try {
      await streamProfileChat(
        query,
        (event) => {
          if (event.type === "text" && event.text) {
            text += event.text;
            onReply({ text, pending: true });
          }
        },
        controller.signal,
        history
      );
      if (controller.signal.aborted) return;
      if (!text) {
        const fallback = answerPortfolioQuery(query);
        onReply({ text: fallback.text, cite: fallback.cite, pending: false });
        return;
      }
      onReply({ text, cite: citeForQuery(query), pending: false });
    } catch {
      if (controller.signal.aborted) return;
      const fallback = answerPortfolioQuery(query);
      onReply({ text: fallback.text, cite: fallback.cite, pending: false });
    }
  }

  function ask(query: string) {
    const trimmed = query.trim();
    if (!trimmed) return;
    const history = chat
      .filter((item): item is ChatItem & { role: "user" | "assistant" } => item.role === "user" || (item.role === "assistant" && !item.pending && item.text.trim().length > 0))
      .slice(-6)
      .map((item) => ({ role: item.role, text: item.text }));
    const userId = idRef.current++;
    const botId = idRef.current++;
    setChat((current) => [
      ...current.map((item) => (item.role === "assistant" && item.pending ? { ...item, pending: false } : item)),
      { id: userId, role: "user", text: trimmed },
      { id: botId, role: "assistant", text: "", pending: true }
    ]);
    void retrieveProfile(
      trimmed,
      (reply) => {
        setChat((current) =>
          current.map((item) => (item.id === botId && item.role === "assistant" ? { ...item, ...reply } : item))
        );
      },
      history
    );
  }

  function copyEmail() {
    const done = () => {
      setToast(`Copied ${email}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(done).catch(done);
    } else {
      done();
    }
  }

  function submitPalette(event: FormEvent) {
    event.preventDefault();
    const query = paletteQuery.trim();
    if (!query) return;
    setPaletteAnswer({ query, text: "", pending: true });
    void retrieveProfile(query, (reply) => setPaletteAnswer({ query, ...reply }));
  }

  return (
    <div className="min-h-screen bg-[#040508] text-[#eef1f6] selection:bg-teal-300/25 selection:text-teal-100">
      <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#040508]" />
        <div className="home-grid absolute inset-0" />
        <div className="absolute -left-32 -top-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16)_0%,rgba(99,102,241,0.06)_45%,transparent_70%)] blur-3xl" />
        <div className="absolute -right-40 top-[22%] h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.14)_0%,rgba(52,211,153,0.05)_45%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16)_0%,rgba(99,102,241,0.06)_45%,transparent_70%)] opacity-60 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#040508]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="group flex shrink-0 items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-300/35 bg-gradient-to-br from-teal-300/25 via-cyan-400/20 to-indigo-400/25 font-mono text-xs font-semibold text-teal-200 transition group-hover:border-teal-300/70">
              PM
            </span>
            <span className="whitespace-nowrap font-[family-name:var(--font-space)] text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
              Prathamesh Mungekar
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex" aria-label="Primary">
            {[
              ["#work", "Work"],
              ["#experience", "Experience"],
              ["#capabilities", "Capabilities"],
              ["#journey", "Journey"],
              ["#contact", "Contact"]
            ].map(([href, label]) => (
              <a key={href} href={href} className="whitespace-nowrap transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-slate-300 transition hover:bg-white/[0.09] sm:px-3"
            >
              <Sparkles className="h-3.5 w-3.5 text-teal-300" />
              <span className="hidden sm:inline">Ask AI</span>
              <kbd className="hidden rounded border border-white/10 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 lg:inline">
                ⌘K
              </kbd>
            </button>
            <a
              href={resumePdf}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-teal-300/35 bg-teal-300/15 px-3 py-1.5 text-xs font-medium text-teal-100 transition hover:bg-teal-300/25 sm:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              className="rounded-lg border border-white/10 bg-white/[0.05] p-1.5 text-slate-200 md:hidden"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="space-y-2 border-t border-white/[0.06] bg-[#040508]/95 px-4 py-4 backdrop-blur-xl md:hidden">
            {[
              ["#work", "Work"],
              ["#experience", "Experience"],
              ["#capabilities", "Capabilities"],
              ["#journey", "Journey"],
              ["#contact", "Contact"]
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/[0.05] hover:text-teal-200"
              >
                {label}
              </a>
            ))}
            <a
              href={resumePdf}
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg border border-teal-300/25 bg-teal-300/10 px-3 py-2 text-sm text-teal-200"
            >
              Download Resume ↗
            </a>
          </div>
        )}
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="pb-12 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-200">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Available · Open to GenAI Roles
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-400">
                  <MapPin className="h-3 w-3 text-teal-300" />
                  Mumbai, India
                </span>
              </div>
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300/90 sm:text-sm">
                  Software Engineer <span className="mx-1 text-slate-600">→</span> Generative AI Engineer
                </p>
                <h1 className="home-gradient-text font-[family-name:var(--font-space)] text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl xl:text-6xl">
                  Beyond wrappers. I ship evaluated AI products with safety guardrails.
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                  3+ years in software engineering, now focused on end-to-end LLM systems—LangGraph orchestration, vector search, real-time voice agents, safety guardrails, and automated evals with DeepEval, RAGAS, and Langfuse.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href="#work" className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-400/20 transition hover:bg-teal-200">
                  Explore AI Systems
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/10"
                >
                  <Terminal className="h-4 w-4 text-indigo-300" />
                  Ask My Portfolio
                </button>
                <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/[0.05]">
                  <BrandIcon name="github" className="h-4 w-4" />
                  @prathamsm7
                </a>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
                {[
                  ["3+", "Years Experience", "text-white"],
                  ["4", "Prod AI Products", "text-teal-200"],
                  ["₹26M+", "Referral Revenue", "text-indigo-200"],
                  ["50→27%", "Fraud Reduced", "text-emerald-200"]
                ].map(([value, label, color]) => (
                  <div key={label} className={`${glass} rounded-xl p-3.5`}>
                    <div className={`font-[family-name:var(--font-space)] text-2xl font-bold ${color}`}>{value}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className={`${glass} home-beam overflow-hidden rounded-2xl shadow-2xl shadow-cyan-950/30`}>
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-black/30 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    <span className="ml-2 font-mono text-[11px] text-slate-300">Prathamesh-Mungekar.Profile</span>
                  </div>
                </div>
                <div ref={streamRef} className="h-[420px] space-y-4 overflow-y-auto p-5 text-sm leading-relaxed sm:h-[520px] sm:text-base">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-teal-300/30 bg-gradient-to-br from-teal-300/25 to-indigo-400/25">
                      <Cpu className="h-3.5 w-3.5 text-teal-200" />
                    </span>
                    <div className="leading-relaxed text-slate-300">
                      <p className="font-mono text-[11px] text-slate-500">Pick a prompt below or ask anything:</p>
                    </div>
                  </div>
                  {chat.map((item) =>
                    item.role === "user" ? (
                      <div key={item.id} className="flex justify-end">
                        <div className="max-w-[85%] rounded-xl border border-teal-300/25 bg-teal-300/15 px-3.5 py-2.5 text-sm leading-relaxed text-teal-50 sm:text-base">
                          {item.text}
                        </div>
                      </div>
                    ) : (
                      <div key={item.id} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-teal-300/30 bg-gradient-to-br from-teal-300/25 to-indigo-400/25">
                          <Cpu className="h-3.5 w-3.5 text-teal-200" />
                        </span>
                        <div className="min-w-0 flex-1 space-y-2 leading-relaxed text-slate-300">
                          {item.pending && !item.text ? (
                            <p>Searching the profile…</p>
                          ) : (
                            <AnswerMarkdown text={item.text} />
                          )}
                          {!item.pending && item.cite && (
                            item.cite.id ? (
                              <button type="button" onClick={() => setOpenId(item.cite?.id ?? null)} className="inline-flex items-center gap-1 rounded border border-indigo-400/30 bg-indigo-400/15 px-2 py-0.5 font-mono text-[10px] text-indigo-200 transition hover:bg-indigo-400/25">
                                Source: {item.cite.label} ↗
                              </button>
                            ) : (
                              <a href={item.cite.href} className="inline-flex items-center gap-1 rounded border border-indigo-400/30 bg-indigo-400/15 px-2 py-0.5 font-mono text-[10px] text-indigo-200 transition hover:bg-indigo-400/25">
                                Jump to: {item.cite.label} →
                              </a>
                            )
                          )}
                        </div>
                      </div>
                    )
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5 px-4 pb-2.5">
                  {prompts.map((prompt) => (
                    <button
                      key={prompt.query}
                      type="button"
                      onClick={() => ask(prompt.query)}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-teal-300/40 hover:bg-teal-300/15 hover:text-teal-100"
                    >
                      {prompt.label}
                    </button>
                  ))}
                </div>
                <form
                  className="flex items-center gap-2 border-t border-white/[0.07] bg-black/35 p-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    ask(draft);
                    setDraft("");
                  }}
                >
                  <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Ask about projects, LangGraph, RAG, or experience..."
                    className="flex-1 bg-transparent px-1.5 py-1 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none sm:text-base"
                  />
                  <button type="submit" className="flex shrink-0 items-center gap-1 rounded-lg border border-teal-300/35 bg-teal-300/20 px-3 py-1.5 font-mono text-xs font-medium text-teal-100 transition hover:bg-teal-300/30">
                    Run
                    <CornerDownLeft className="h-3 w-3" />
                  </button>
                </form>
              </div>
              <p className="mt-2.5 text-center font-mono text-[10px] text-slate-500">
                Interactive portfolio RAG simulator · Grounded strictly in verified repo data
              </p>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-20 space-y-8 py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300">Selected Systems · 01 — 04</p>
              <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Production AI Products
              </h2>
              <p className="max-w-xl text-sm text-slate-400">
                Click any node inside a system map to inspect how that stage works—or open a full case study for decisions, tradeoffs, and lessons carried forward.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    filter === item.id
                      ? "border-teal-300/40 bg-teal-300/15 text-teal-100"
                      : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                selected={nodes[project.id] ?? 1}
                onSelect={(index) => setNodes((current) => ({ ...current, [project.id]: index }))}
                onOpen={() => setOpenId(project.id)}
              />
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-20 space-y-10 border-t border-white/[0.06] py-16">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">Track Record</p>
            <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Experience & Background
            </h2>
          </div>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <article className={`${glass} space-y-4 rounded-2xl p-6`}>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">Software Development Engineer-I</h3>
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-200">FULL-TIME</span>
                    </div>
                    <p className="mt-0.5 text-sm text-teal-200/90">Mosaic Wellness Pvt. Ltd. · Mumbai, India</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-slate-400">SEP 2023 — AUG 2025</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  Developed scalable consumer applications across wellness platforms—focused on user experience, new features, and production-grade delivery.
                </p>
                <ul className="space-y-2 text-sm text-slate-400">
                  {[
                    "Built referral workflows for Man Matters & Little Joys supporting 160+ daily orders and contributing to ₹26M+ referral revenue.",
                    "Reduced referral fraud from 50% to 27% through client-side validation, contact sync, and optimized journeys.",
                    "Shipped WHO-standard BMI and growth tracking dashboards with Chart.js, improving monthly retention by 8.5%.",
                    "Integrated ROOK APIs for near real-time wearable dashboards covering activity, sleep, milestones, and wellness insights.",
                    "Built conversational web and React Native interfaces for an AI-assisted pediatric consultation platform with expert handoff.",
                    "Integrated Mixpanel, CleverTap, and webhook-driven analytics to improve referral acquisition and engagement."
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Tags items={["React.js", "Next.js", "React Native", "TypeScript", "Chart.js", "Mixpanel", "CleverTap", "ROOK APIs"]} />
              </article>
              <article className={`${glass} space-y-4 rounded-2xl p-6`}>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">Associate Software Developer</h3>
                      <span className="rounded-full border border-white/12 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-300">FULL-TIME</span>
                    </div>
                    <p className="mt-0.5 text-sm text-indigo-200/90">CarveNiche Technologies Pvt. Ltd. · Mumbai, India</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-slate-400">JUL 2022 — AUG 2023</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-400">
                  {[
                    "Built responsive web apps and reusable React.js components to improve maintainability and development speed.",
                    "Integrated Twilio APIs and Google Calendar scheduling to automate communication and booking workflows.",
                    "Collaborated with cross-functional teams to ship production-ready responsive web applications."
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Tags items={["React.js", "JavaScript", "Twilio API", "Google Calendar API", "REST APIs"]} />
              </article>
            </div>
            <aside className="space-y-5 lg:col-span-4">
              <div className={`${glass} space-y-4 rounded-2xl p-6`}>
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-[family-name:var(--font-space)] text-base font-semibold text-white">
                    <GraduationCap className="h-4 w-4 text-teal-300" />
                    Education
                  </h3>
                  <span className="font-mono text-[10px] uppercase text-teal-300/80">Surfaced</span>
                </div>
                <div className="space-y-4 text-sm">
                  <div className="border-l-2 border-teal-300/40 pl-3.5">
                    <div className="font-medium text-slate-100">Full Stack Web Development</div>
                    <div className="mt-0.5 text-xs text-slate-400">Masai School · Bangalore</div>
                  </div>
                  <div className="border-l-2 border-indigo-300/40 pl-3.5">
                    <div className="font-medium text-slate-100">Bachelor of Computer Applications</div>
                    <div className="mt-0.5 text-xs text-slate-400">S.S. & L.S. Patkar Varde College · Mumbai</div>
                  </div>
                </div>
              </div>
              <div className={`${glass} space-y-3 rounded-2xl p-6`}>
                <h3 className="flex items-center gap-2 font-[family-name:var(--font-space)] text-base font-semibold text-white">
                  <Award className="h-4 w-4 text-amber-300" />
                  Certifications
                </h3>
                <div className="border-l-2 border-amber-300/40 pl-3.5">
                  <div className="text-sm font-medium text-slate-100">Complete ReactJS Developer Bootcamp</div>
                  <div className="mt-0.5 text-xs text-slate-400">Nagarro Bootcamp</div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-20 space-y-8 border-t border-white/[0.06] py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300">Stack & Layers</p>
              <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">Capabilities</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {capTabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCap(item.id)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    cap === item.id
                      ? "border-indigo-400/40 bg-indigo-400/15 text-indigo-100"
                      : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleCaps.map((group) => (
              <div key={group.id} className={`${glass} space-y-4 rounded-2xl p-6`}>
                <div className="space-y-1">
                  <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">{group.title}</h3>
                  <p className="text-xs text-slate-400">{group.tagline}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${pillStyles[group.accent]}`}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="journey" className="scroll-mt-20 space-y-8 border-t border-white/[0.06] py-16">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">The Evolution</p>
            <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From interfaces to autonomous systems
            </h2>
          </div>
          <div className={`${glass} space-y-6 rounded-2xl p-6`}>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {journey.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setStage(index)}
                  className={`rounded-xl border p-3 text-left transition ${
                    stage === index
                      ? "border-teal-300/50 bg-teal-300/15 text-white"
                      : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200"
                  }`}
                >
                  <div className={`font-mono text-[10px] ${stage === index ? "text-teal-300" : "text-slate-500"}`}>0{index + 1}</div>
                  <div className="mt-0.5 font-[family-name:var(--font-space)] text-sm font-semibold">{item.label}</div>
                  <div className="mt-0.5 truncate text-[11px] text-slate-400">{item.role}</div>
                </button>
              ))}
            </div>
            <div className="space-y-2 rounded-xl border border-white/[0.07] bg-black/35 p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-teal-300">
                <span>Stage 0{stage + 1}</span>
                <span className="text-slate-600">/</span>
                <span>
                  {journey[stage].label} — {journey[stage].role}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">{journey[stage].desc}</p>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-white/[0.06] py-16 lg:py-24">
          <div className={`${glass} home-beam relative overflow-hidden rounded-3xl p-8 text-center sm:p-12`}>
            <div className="pointer-events-none absolute -top-24 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16)_0%,transparent_70%)] blur-3xl" />
            <div className="relative space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal-300">Let&apos;s build together</p>
              <h2 className="home-gradient-text font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight sm:text-5xl">
                Ready to ship production AI?
              </h2>
              <p className="mx-auto max-w-xl text-sm text-slate-400 sm:text-base">
                Open to Generative AI engineering roles—building reliable RAG pipelines, LangGraph agents, voice workflows, and crisp AI-native product interfaces.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-400/20 transition hover:bg-teal-200">
                  <Copy className="h-4 w-4" />
                  {copied ? "Copied!" : email}
                </button>
                <a href={linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/10">
                  <BrandIcon name="linkedin" className="h-4 w-4 text-sky-300" />
                  LinkedIn
                </a>
                <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/10">
                  <BrandIcon name="github" className="h-4 w-4" />
                  GitHub
                </a>
                <a href={resumePdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-2.5 text-sm text-slate-300 transition hover:bg-white/[0.06]">
                  <FileText className="h-4 w-4 text-teal-300" />
                  Resume PDF
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Prathamesh Mungekar — Designed and engineered with intention.</p>
          <a href="https://github.com/prathamsm7/portfolio" target="_blank" rel="noreferrer" className="font-mono transition hover:text-teal-300">
            Source Repo
          </a>
        </div>
      </footer>

      {activeProject && (
        <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button type="button" className="absolute inset-0 bg-black/75 backdrop-blur-sm" aria-label="Close" onClick={() => setOpenId(null)} />
          <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
            <div className={`${glass} home-beam max-h-[88vh] w-full max-w-2xl space-y-6 overflow-y-auto rounded-2xl p-6 sm:p-8`}>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                    {activeProject.index} · {activeProject.badge} · {activeProject.domain}
                  </div>
                  <h3 id="modal-title" className="font-[family-name:var(--font-space)] text-2xl font-bold text-white sm:text-3xl">
                    {activeProject.title}
                  </h3>
                </div>
                <button type="button" onClick={() => setOpenId(null)} className="rounded-lg border border-white/[0.08] bg-white/[0.05] p-2 text-slate-300 hover:bg-white/10" aria-label="Close modal">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">{activeProject.summary}</p>
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">System Pipeline</p>
                <div className="flex flex-wrap items-center gap-2">
                  {activeProject.pipeline.map((node, index) => (
                    <span key={node.step} className="contents">
                      <span className="rounded-lg border border-teal-300/25 bg-teal-300/10 px-2.5 py-1 font-mono text-[11px] text-teal-100">{node.step}</span>
                      {index < activeProject.pipeline.length - 1 && <span className="text-xs text-slate-600">→</span>}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {[
                  ["Problem", activeProject.problem, "text-rose-300"],
                  ["Product Decision", activeProject.decision, "text-teal-300"],
                  ["Key Tradeoff", activeProject.tradeoff, "text-amber-300"],
                  ["Lesson Carried Forward", activeProject.lesson, "text-indigo-300"]
                ].map(([label, body, color]) => (
                  <div key={label} className="space-y-1 rounded-xl border border-white/[0.06] bg-black/35 p-4">
                    <div className={`font-mono text-[10px] uppercase tracking-wider ${color}`}>{label}</div>
                    <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">{body}</p>
                  </div>
                ))}
              </div>
              <Tags items={activeProject.tags} />
              <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-2">
                <a href={activeProject.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-teal-300 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-teal-200">
                  Open Live Product <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a href={activeProject.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10">
                  <BrandIcon name="github" className="h-3.5 w-3.5" /> View Source on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {paletteOpen && (
        <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="AI Command Palette">
          <button type="button" className="absolute inset-0 bg-black/75 backdrop-blur-sm" aria-label="Close" onClick={() => setPaletteOpen(false)} />
          <div className="relative z-10 flex items-start justify-center px-4 pt-16 sm:pt-24">
            <div className={`${glass} home-beam w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl`}>
              <form onSubmit={submitPalette} className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
                <Sparkles className="h-4 w-4 shrink-0 text-teal-300" />
                <input
                  ref={paletteInput}
                  value={paletteQuery}
                  onChange={(event) => setPaletteQuery(event.target.value)}
                  placeholder="Ask Prathamesh's portfolio or jump to a section..."
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button type="button" onClick={() => setPaletteOpen(false)} className="rounded border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  ESC
                </button>
              </form>
              <div className="max-h-[480px] space-y-2.5 overflow-y-auto p-5 text-sm sm:text-base">
                {paletteAnswer ? (
                  <div className="space-y-2.5">
                    <div className="space-y-2.5 rounded-xl border border-teal-300/25 bg-teal-300/[0.07] p-3.5">
                      <div className="font-mono text-[10px] uppercase text-teal-300">Query: {paletteAnswer.query}</div>
                      {paletteAnswer.pending && !paletteAnswer.text ? (
                        <p className="text-xs leading-relaxed text-slate-100 sm:text-sm">Searching the profile…</p>
                      ) : (
                        <AnswerMarkdown text={paletteAnswer.text} />
                      )}
                      {!paletteAnswer.pending && paletteAnswer.cite && (
                        paletteAnswer.cite.id ? (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenId(paletteAnswer.cite?.id ?? null);
                              setPaletteOpen(false);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-indigo-400/35 bg-indigo-400/20 px-2.5 py-1 font-mono text-[11px] text-indigo-100 hover:bg-indigo-400/30"
                          >
                            Open {paletteAnswer.cite.label} case study ↗
                          </button>
                        ) : (
                          <a href={paletteAnswer.cite.href} onClick={() => setPaletteOpen(false)} className="inline-flex items-center gap-1 rounded-lg border border-indigo-400/35 bg-indigo-400/20 px-2.5 py-1 font-mono text-[11px] text-indigo-100 hover:bg-indigo-400/30">
                            Go to {paletteAnswer.cite.label} →
                          </a>
                        )
                      )}
                    </div>
                    <button type="button" onClick={() => setPaletteAnswer(null)} className="px-2 pt-1 font-mono text-xs text-slate-400 hover:text-white">
                      ← Back to quick actions
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="px-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">Quick Actions & Prompts</p>
                    {prompts.slice(0, 3).map((prompt) => (
                      <button
                        key={prompt.query}
                        type="button"
                        onClick={() => {
                          setPaletteQuery(prompt.query);
                          setPaletteAnswer({ query: prompt.query, text: "", pending: true });
                          void retrieveProfile(prompt.query, (reply) => setPaletteAnswer({ query: prompt.query, ...reply }));
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs text-slate-200 hover:bg-white/[0.06]"
                      >
                        <span>Ask: {prompt.query}</span>
                        <span className="font-mono text-[10px] text-teal-300">RAG</span>
                      </button>
                    ))}
                    <div className="my-2 border-t border-white/[0.07]" />
                    {[
                      ["#work", "Jump → Production AI Products"],
                      ["#experience", "Jump → Experience & Education"],
                      ["#capabilities", "Jump → Capabilities Matrix"],
                      ["#contact", "Jump → Contact & Resume"]
                    ].map(([href, label]) => (
                      <a key={href} href={href} onClick={() => setPaletteOpen(false)} className="block rounded-lg px-3 py-2 text-xs text-slate-300 hover:bg-white/[0.06]">
                        {label}
                      </a>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-[110] flex items-center gap-2 rounded-xl border border-teal-300/40 bg-slate-900/95 px-4 py-2.5 font-mono text-xs text-teal-100 shadow-xl backdrop-blur-lg">
          <CheckCircle2 className="h-4 w-4 text-teal-300" />
          {toast}
        </div>
      )}
    </div>
  );
}

function citeForQuery(query: string): Answer["cite"] {
  const q = query.toLowerCase();
  if (q.includes("safar") || q.includes("trip")) return { label: "Safar AI", id: "safar-ai" };
  if (q.includes("salon") || q.includes("voice") || q.includes("tara")) return { label: "Salon Agent", id: "salon-agent" };
  if (q.includes("smart") || q.includes("resume") || q.includes("ats")) return { label: "Smart-Match", id: "smart-resume" };
  if (q.includes("docu") || q.includes("youtube") || q.includes("pdf")) return { label: "DocuVision", id: "docuvision" };
  if (q.includes("educat") || q.includes("college") || q.includes("degree") || q.includes("masai")) {
    return { label: "Education", href: "#experience" };
  }
  if (q.includes("work") || q.includes("job") || q.includes("mosaic") || q.includes("experience") || q.includes("carveniche")) {
    return { label: "Experience", href: "#experience" };
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("qdrant")) return { label: "Capabilities", href: "#capabilities" };
  if (q.includes("email") || q.includes("contact") || q.includes("hire") || q.includes("linkedin")) {
    return { label: "Contact", href: "#contact" };
  }
  return { label: "Profile", href: "#work" };
}

function BrandIcon({ name, className }: { name: "github" | "linkedin"; className?: string }) {
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
        <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.1c.5-1 1.8-2.1 3.8-2.1 4.1 0 4.8 2.7 4.8 6.2V24h-4v-7.7c0-1.8 0-4.1-2.5-4.1s-2.9 2-2.9 4V24h-4V8.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  );
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5 pt-2">
      {items.map((item) => (
        <span key={item} className="rounded border border-white/[0.07] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300">
          {item}
        </span>
      ))}
    </div>
  );
}

function ProjectCard({
  project,
  selected,
  onSelect,
  onOpen
}: {
  project: Project;
  selected: number;
  onSelect: (index: number) => void;
  onOpen: () => void;
}) {
  const node = project.pipeline[selected] ?? project.pipeline[0];
  const badge =
    project.badge === "LIVE PRODUCT"
      ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"
      : "border-indigo-400/30 bg-indigo-400/10 text-indigo-200";

  return (
    <article className={`${glass} space-y-5 rounded-2xl p-5 sm:p-7`}>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-slate-500">{project.index}</span>
            <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${badge}`}>{project.badge}</span>
            <span className="font-mono text-[11px] text-slate-400">· {project.domain}</span>
          </div>
          <h3 className="font-[family-name:var(--font-space)] text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-teal-300/30 bg-teal-300/15 px-3 py-1.5 font-mono text-xs text-teal-100 transition hover:bg-teal-300/25">
            Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:bg-white/[0.09]">
            <BrandIcon name="github" className="h-3.5 w-3.5" /> Code
          </a>
        </div>
      </div>
      <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">{project.summary}</p>
      <div className="space-y-3 rounded-xl border border-white/[0.06] bg-black/40 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Interactive System Map · click a stage</span>
          <span className="font-mono text-[10px] text-teal-300/80">responsive wrap · zero clipping</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {project.pipeline.map((item, index) => (
            <span key={item.step} className="contents">
              <button
                type="button"
                onClick={() => onSelect(index)}
                className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
                  selected === index
                    ? "border-teal-300/65 bg-teal-300/15 text-teal-50 shadow-[0_0_18px_-4px_rgba(94,234,212,0.45)]"
                    : "border-white/[0.09] bg-white/[0.03] text-slate-300 hover:border-teal-300/40"
                }`}
              >
                {item.step}
              </button>
              {index < project.pipeline.length - 1 && <span className="select-none text-xs text-slate-600">→</span>}
            </span>
          ))}
        </div>
        <div className="flex items-start gap-2 border-t border-white/[0.05] pt-1 text-xs text-teal-100/90">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-300" />
          <span>
            <strong className="font-mono text-teal-200">{node.step}:</strong> {node.detail}
          </span>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
        <Tags items={project.tags} />
        <button type="button" onClick={onOpen} className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-teal-300 transition hover:text-teal-200">
          Inspect case study
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}

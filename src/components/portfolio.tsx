"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  CircleDot,
  Code2,
  Download,
  GitBranch,
  Contact,
  MapPin,
  Menu,
  Network,
  Sparkles,
  X
} from "lucide-react";
import data from "@/data/portfolio.json";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Project = (typeof data.projects)[number];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

function Reveal({
  children,
  className,
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={reveal}
      transition={{
        duration: reducedMotion ? 0 : 0.7,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  kicker,
  title,
  description,
  align = "left"
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      <p className="eyebrow">{kicker}</p>
      <h2 className="mt-5 text-balance text-[clamp(2.4rem,5vw,3.75rem)] font-semibold tracking-[-0.045em] text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-zinc-400 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}


const NETWORKS = {
  corner: {
    viewBox: "0 0 520 420",
    nodes: [
      [40, 60], [120, 40], [200, 70], [90, 140], [180, 150], [260, 120],
      [70, 230], [160, 250], [250, 220], [340, 180], [300, 280], [390, 260],
      [200, 340], [320, 350], [420, 340]
    ],
    edges: [
      [0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5],
      [3, 6], [4, 7], [5, 8], [6, 7], [7, 8], [5, 9], [8, 10],
      [9, 11], [7, 12], [10, 13], [11, 14], [12, 13], [13, 14]
    ]
  },
  side: {
    viewBox: "0 0 380 640",
    nodes: [
      [60, 40], [160, 70], [280, 50], [40, 160], [150, 180], [270, 150],
      [80, 280], [190, 300], [300, 270], [50, 400], [170, 420], [290, 390],
      [100, 520], [220, 540], [320, 500]
    ],
    edges: [
      [0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5],
      [3, 6], [4, 7], [5, 8], [6, 7], [7, 8], [6, 9], [7, 10],
      [8, 11], [9, 10], [10, 11], [9, 12], [10, 13], [11, 14], [12, 13], [13, 14]
    ]
  },
  band: {
    viewBox: "0 0 1200 180",
    nodes: [
      [40, 90], [120, 40], [120, 140], [220, 70], [220, 120], [340, 50],
      [340, 130], [460, 90], [580, 40], [580, 140], [700, 70], [700, 120],
      [820, 50], [820, 130], [940, 90], [1060, 45], [1060, 135], [1160, 90]
    ],
    edges: [
      [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [3, 7], [4, 7],
      [5, 7], [6, 7], [7, 8], [7, 9], [8, 10], [9, 11], [10, 12], [11, 13],
      [10, 14], [11, 14], [12, 14], [13, 14], [14, 15], [14, 16], [15, 17], [16, 17]
    ]
  },
  constellation: {
    viewBox: "0 0 900 700",
    nodes: [
      [80, 120], [180, 80], [280, 140], [120, 240], [230, 220], [340, 200],
      [160, 360], [280, 340], [400, 320], [500, 180], [560, 280], [640, 220],
      [480, 420], [600, 400], [720, 360], [680, 500], [800, 460], [760, 160],
      [420, 100], [540, 80]
    ],
    edges: [
      [0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [3, 6],
      [4, 7], [5, 8], [6, 7], [7, 8], [5, 9], [8, 10], [9, 10], [9, 11],
      [10, 12], [10, 13], [11, 14], [12, 13], [13, 14], [13, 15], [14, 16],
      [11, 17], [9, 18], [18, 19], [19, 11]
    ]
  }
} as const;

function NeuralMesh({
  variant = "corner",
  className,
  animate = true
}: {
  variant?: keyof typeof NETWORKS;
  className?: string;
  animate?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const network = NETWORKS[variant];
  const shouldAnimate = animate && !reducedMotion;
  const gradientId = useId().replace(/:/g, "");

  return (
    <div aria-hidden="true" className={cn("neural-mesh", className)}>
      <svg
        className="h-full w-full"
        viewBox={network.viewBox}
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#5eead4" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        {network.edges.map(([a, b], index) => {
          const start = network.nodes[a] as readonly [number, number];
          const end = network.nodes[b] as readonly [number, number];
          const [x1, y1] = start;
          const [x2, y2] = end;
          return (
            <motion.path
              key={`${variant}-e-${index}`}
              d={`M${x1} ${y1} L${x2} ${y2}`}
              stroke={`url(#${gradientId})`}
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: shouldAnimate ? 1.05 : 0,
                delay: shouldAnimate ? index * 0.025 : 0,
                ease: [0.22, 1, 0.36, 1]
              }}
            />
          );
        })}
        {network.nodes.map(([x, y], index) => (
          <motion.circle
            key={`${variant}-n-${index}`}
            cx={x}
            cy={y}
            r={index % 4 === 0 ? 2.8 : 1.7}
            fill={index % 3 === 0 ? "#7dd3fc" : "#5eead4"}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={
              shouldAnimate
                ? { opacity: [0.35, 0.95, 0.4], scale: [0.9, 1.18, 0.9] }
                : { opacity: 0.7, scale: 1 }
            }
            viewport={{ once: true, margin: "-40px" }}
            transition={
              shouldAnimate
                ? {
                    duration: 3.4 + (index % 4) * 0.35,
                    delay: 0.35 + index * 0.04,
                    repeat: Infinity
                  }
                : { duration: 0.4, delay: index * 0.02 }
            }
          />
        ))}
      </svg>
    </div>
  );
}

function NeuralDivider() {
  return (
    <div aria-hidden="true" className="neural-divider">
      <NeuralMesh variant="band" className="h-full w-full opacity-70" />
    </div>
  );
}

function HeroBackdrop() {
  const reducedMotion = useReducedMotion();

  const nodes = [
    [1048, 168], [1160, 132], [1272, 168],
    [1008, 268], [1160, 248], [1312, 268],
    [1048, 368], [1160, 388], [1272, 368],
    [1160, 468]
  ] as const;

  const links = [
    [0, 1], [1, 2], [0, 3], [1, 4], [2, 5],
    [3, 4], [4, 5], [3, 6], [4, 7], [5, 8],
    [6, 7], [7, 8], [7, 9]
  ] as const;

  const packets = [
    { points: [[760, 250], [900, 238], [1040, 250], [1120, 255]], delay: 0 },
    { points: [[770, 300], [920, 300], [1060, 295], [1145, 288]], delay: 1.15 },
    { points: [[780, 350], [930, 360], [1050, 345], [1130, 320]], delay: 2.3 }
  ];

  const stages = [
    { label: "Prompt", x: 780, y: 520 },
    { label: "Retrieve", x: 930, y: 520 },
    { label: "Reason", x: 1080, y: 520 },
    { label: "Generate", x: 1230, y: 520 }
  ];

  const floatCards = [
    { label: "context window", value: "128k", top: "15%", right: "7%", delay: 0.2 },
    { label: "retrieval hit", value: "0.94", top: "33%", right: "21%", delay: 0.45 },
    { label: "latency", value: "312ms", top: "57%", right: "5%", delay: 0.7 }
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-wash absolute inset-0" />
      <div className="hero-aurora absolute inset-0" />
      <div className="hero-matrix absolute inset-0" />
      <div className="hero-grid absolute inset-0" />

      <motion.div
        className="hero-orb hero-orb-a absolute -right-[8%] top-[2%] h-[58vmin] w-[58vmin] rounded-full"
        animate={
          reducedMotion
            ? undefined
            : { x: [0, -20, 0], y: [0, 14, 0], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="hero-orb hero-orb-b absolute left-[48%] top-[18%] h-[32vmin] w-[32vmin] rounded-full"
        animate={
          reducedMotion
            ? undefined
            : { opacity: [0.3, 0.65, 0.3], scale: [0.94, 1.1, 0.94] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 hidden lg:block">
        {floatCards.map((card) => (
          <motion.div
            key={card.label}
            className="hero-chip absolute"
            style={{ top: card.top, right: card.right }}
            initial={{ opacity: 0, y: 12 }}
            animate={
              reducedMotion
                ? { opacity: 0.75, y: 0 }
                : { opacity: 0.9, y: [0, -8, 0] }
            }
            transition={{
              opacity: { duration: 0.8, delay: card.delay },
              y: {
                duration: 5.5 + card.delay,
                delay: card.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <span className="hero-chip-label">{card.label}</span>
            <span className="hero-chip-value">{card.value}</span>
          </motion.div>
        ))}
      </div>

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="hero-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0" />
            <stop offset="40%" stopColor="#5eead4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="attn" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#5eead4" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="pipe" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#5eead4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.7" />
            <stop offset="45%" stopColor="#5eead4" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
          </radialGradient>
          <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform="translate(1160 280)">
          {[90, 150, 210, 280].map((r, index) => (
            <circle
              key={r}
              r={r}
              stroke="rgba(94,234,212,0.11)"
              strokeWidth="0.75"
              strokeDasharray={index % 2 === 0 ? "3 9" : "1 7"}
            />
          ))}
          <motion.g
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          >
            <path
              d="M0 0 L0 -280"
              stroke="url(#hero-beam)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M0 0 L52 -270"
              stroke="rgba(94,234,212,0.07)"
              strokeWidth="40"
              strokeLinecap="round"
            />
          </motion.g>
        </g>

        {links.map(([a, b], index) => {
          const [x1, y1] = nodes[a];
          const [x2, y2] = nodes[b];
          const mx = (x1 + x2) / 2 + (index % 2 === 0 ? 14 : -14);
          const my = (y1 + y2) / 2 - 16;
          return (
            <motion.path
              key={`${a}-${b}`}
              d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`}
              stroke="url(#attn)"
              strokeWidth="1.1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0.2, 0.75, 0.28] }}
              transition={{
                pathLength: { duration: 1.2, delay: 0.25 + index * 0.05 },
                opacity: {
                  duration: 3 + (index % 3),
                  delay: 0.8 + index * 0.1,
                  repeat: Infinity
                }
              }}
            />
          );
        })}

        {packets.map((packet, index) => {
          const xs = packet.points.map((p) => p[0]);
          const ys = packet.points.map((p) => p[1]);
          return (
            <g key={index}>
              <path
                d={`M${packet.points.map((p, i) => `${i === 0 ? "" : "L"}${p[0]} ${p[1]}`).join(" ")}`}
                stroke="url(#hero-beam)"
                strokeWidth="1"
                opacity="0.3"
              />
              <motion.circle
                r="3.4"
                fill="#5eead4"
                filter="url(#soft-glow)"
                cx={xs[0]}
                cy={ys[0]}
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        cx: xs,
                        cy: ys,
                        opacity: [0, 1, 1, 0]
                      }
                }
                transition={{
                  duration: 3.5,
                  delay: packet.delay,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </g>
          );
        })}

        {nodes.map(([cx, cy], index) => (
          <g key={`${cx}-${cy}`}>
            <motion.circle
              cx={cx}
              cy={cy}
              r={index === 4 ? 18 : 10}
              fill="rgba(94,234,212,0.04)"
              stroke="rgba(94,234,212,0.18)"
              strokeWidth="0.8"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.35 + index * 0.05 }}
            />
            <motion.circle
              cx={cx}
              cy={cy}
              r={index === 4 ? 3.6 : 2}
              fill={index % 3 === 0 ? "#7dd3fc" : "#5eead4"}
              filter="url(#soft-glow)"
              animate={
                reducedMotion
                  ? undefined
                  : {
                      opacity: [0.45, 1, 0.45],
                      scale: [0.9, 1.2, 0.9]
                    }
              }
              transition={{
                duration: 2.8 + (index % 4) * 0.35,
                delay: index * 0.08,
                repeat: Infinity
              }}
            />
          </g>
        ))}

        <circle cx="1160" cy="280" r="42" fill="url(#core)" />
        <motion.circle
          cx="1160"
          cy="280"
          r="6"
          fill="#ecfeff"
          filter="url(#soft-glow)"
          animate={
            reducedMotion
              ? undefined
              : { opacity: [0.55, 1, 0.55], scale: [1, 1.35, 1] }
          }
          transition={{ duration: 2.2, repeat: Infinity }}
        />
        <motion.circle
          cx="1160"
          cy="280"
          r="22"
          stroke="rgba(94,234,212,0.35)"
          strokeWidth="1"
          animate={
            reducedMotion
              ? undefined
              : { scale: [1, 1.7, 1], opacity: [0.45, 0, 0.45] }
          }
          transition={{ duration: 3.2, repeat: Infinity }}
          style={{ transformOrigin: "1160px 280px" }}
        />

        <motion.rect
          x="698"
          y="292"
          width="2.5"
          height="16"
          rx="1"
          fill="#5eead4"
          animate={reducedMotion ? undefined : { opacity: [1, 0.12, 1] }}
          transition={{ duration: 1.05, repeat: Infinity }}
        />
        <text
          x="708"
          y="305"
          fill="rgba(94,234,212,0.38)"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          letterSpacing="1.5"
        >
          prompt →
        </text>

        <motion.path
          d="M780 520 H1230"
          stroke="url(#pipe)"
          strokeWidth="1.25"
          strokeDasharray="5 8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: 1,
            opacity: 1,
            strokeDashoffset: reducedMotion ? 0 : [0, -52]
          }}
          transition={{
            pathLength: { duration: 1.4, delay: 0.5 },
            opacity: { duration: 0.8, delay: 0.5 },
            strokeDashoffset: {
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }
          }}
        />
        {stages.map((stage, index) => (
          <g key={stage.label}>
            <motion.circle
              cx={stage.x}
              cy={stage.y}
              r="5"
              fill="#07080a"
              stroke="#5eead4"
              strokeWidth="1.4"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.12, duration: 0.45 }}
            />
            <motion.circle
              cx={stage.x}
              cy={stage.y}
              r="5"
              stroke="#5eead4"
              strokeWidth="1"
              animate={
                reducedMotion
                  ? undefined
                  : { scale: [1, 2.2, 1], opacity: [0.5, 0, 0.5] }
              }
              transition={{
                duration: 2.6,
                delay: index * 0.55,
                repeat: Infinity
              }}
              style={{ transformOrigin: `${stage.x}px ${stage.y}px` }}
            />
            <text
              x={stage.x}
              y={stage.y + 24}
              textAnchor="middle"
              fill="rgba(94,234,212,0.48)"
              fontFamily="ui-monospace, monospace"
              fontSize="10"
              letterSpacing="1.8"
            >
              {stage.label.toUpperCase()}
            </text>
          </g>
        ))}
      </svg>

      <div className="absolute inset-y-[14%] right-0 hidden w-[46%] overflow-hidden xl:block">
        {[
          { t: "⟨system⟩ ground answers in retrieved context", top: "12%", d: 0 },
          { t: "⟨tool⟩ search_vector_store(query)", top: "28%", d: 1.6 },
          { t: "⟨agent⟩ plan → act → observe → revise", top: "44%", d: 3.1 },
          { t: "⟨eval⟩ faithfulness 0.91 · relevance 0.88", top: "60%", d: 4.4 },
          { t: "⟨stream⟩ token · token · token", top: "76%", d: 2.2 }
        ].map((row) => (
          <motion.span
            key={row.t}
            className="hero-token absolute font-mono text-[10px] tracking-[0.08em]"
            style={{ top: row.top }}
            initial={{ x: "20%", opacity: 0 }}
            animate={
              reducedMotion
                ? { x: "30%", opacity: 0.28 }
                : { x: ["105%", "-55%"], opacity: [0, 0.55, 0.55, 0] }
            }
            transition={{
              duration: reducedMotion ? 0 : 18,
              delay: row.d,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {row.t}
          </motion.span>
        ))}
      </div>

      <div className="hero-vignette absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#07080a] via-[#07080a]/85 to-transparent" />
    </div>
  );
}

const accentBorder: Record<Project["accent"], string> = {
  cyan: "rgba(94,234,212,.45)",
  violet: "rgba(165,180,252,.45)",
  amber: "rgba(251,191,36,.42)",
  rose: "rgba(251,113,133,.45)"
};

const accentText: Record<Project["accent"], string> = {
  cyan: "text-teal-300",
  violet: "text-sky-300",
  amber: "text-amber-300",
  rose: "text-rose-300"
};

const accentGlow: Record<Project["accent"], string> = {
  cyan: "bg-teal-400/10",
  violet: "bg-sky-400/10",
  amber: "bg-amber-400/10",
  rose: "bg-rose-400/10"
};

function ArchitectureFlow({
  project,
  compact = false
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "architecture-grid relative overflow-hidden rounded-2xl border border-white/10 bg-black/40",
        compact ? "p-5" : "p-6 sm:p-8"
      )}
    >
      <div className="relative z-10 flex min-w-max items-center gap-2 sm:gap-3">
        <div className="flow-node">
          <CircleDot className="size-3.5" />
          <span>{project.architecture.input}</span>
        </div>
        <ArrowRight className="size-4 shrink-0 text-zinc-700" />
        {project.architecture.stages.map((stage, index) => (
          <div className="contents" key={stage}>
            <motion.div
              className={cn("flow-node", `flow-node-${project.accent}`)}
              initial={{ borderColor: "rgba(255,255,255,.09)" }}
              whileInView={{
                borderColor: accentBorder[project.accent]
              }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="font-mono text-[9px] text-zinc-600">
                0{index + 1}
              </span>
              <span>{stage}</span>
            </motion.div>
            <ArrowRight className="size-4 shrink-0 text-zinc-700" />
          </div>
        ))}
        <div className="flow-node border-white/20 bg-white/[0.07] text-white">
          <Check className="size-3.5" />
          <span>{project.architecture.output}</span>
        </div>
      </div>
      <motion.div
        className={cn(
          "absolute inset-y-0 w-24 blur-2xl",
          accentGlow[project.accent]
        )}
        animate={{ x: ["-120%", "850%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

function SpotlightCard({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const moveSpotlight = (event: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || !ref.current) return;
    ref.current.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={moveSpotlight}
      className={cn("spotlight-card", className)}
    >
      {children}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal>
      <article
        id={project.id}
        className="scroll-mt-24 overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0c0e12]"
      >
        <div className="grid gap-0 lg:grid-cols-[.84fr_1.16fr]">
          <div className="flex flex-col p-6 sm:p-9 lg:p-11">
            <div className="flex items-center justify-between gap-3">
              <span className="shrink-0 whitespace-nowrap font-mono text-xs text-zinc-600">
                {project.number} / 0{data.projects.length}
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                {project.status}
              </span>
            </div>
            <div className="mt-12">
              <p
                className={cn(
                  "font-mono text-xs uppercase tracking-[0.18em]",
                  accentText[project.accent]
                )}
              >
                {project.category}
              </p>
              <h3 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                {project.name}
              </h3>
              <p className="mt-5 text-pretty text-lg leading-8 text-zinc-300">
                {project.tagline}
              </p>
              <p className="mt-7 text-sm leading-7 text-zinc-500">
                {project.outcome}
              </p>
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <Button asChild size="lg">
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live product <ArrowUpRight className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <GitBranch className="size-4" /> Source
                </a>
              </Button>
            </div>
          </div>
          <div className="border-t border-white/[0.08] bg-[#090b0f] p-5 sm:p-8 lg:border-l lg:border-t-0">
            <div
              className={cn(
                "project-visual relative flex min-h-[410px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] p-5 sm:p-7",
                `project-visual-${project.accent}`
              )}
            >
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                  <Network className="size-3.5" /> System map
                </div>
                <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,.8)]" />
              </div>
              <div className="relative z-10 my-10 overflow-x-auto pb-2">
                <ArchitectureFlow project={project} compact />
              </div>
              <div className="relative z-10 flex flex-wrap gap-2">
                {project.ai.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.09] bg-black/30 px-2.5 py-1.5 font-mono text-[10px] text-zinc-400 backdrop-blur"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(255,255,255,.06),transparent_30%)]" />
            </div>
          </div>
        </div>
        <div className="grid border-t border-white/[0.08] md:grid-cols-2 xl:grid-cols-4">
          <div className="project-detail">
            <p className="detail-label">Problem</p>
            <p>{project.problem}</p>
          </div>
          <div className="project-detail">
            <p className="detail-label">Product decision</p>
            <p>{project.solution}</p>
          </div>
          <div className="project-detail">
            <p className="detail-label">Key tradeoff</p>
            <p>{project.tradeoffs[index % project.tradeoffs.length]}</p>
          </div>
          <div className="project-detail">
            <p className="detail-label">Lesson carried forward</p>
            <p>{project.lessons}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-white/[0.08] px-6 py-5 sm:px-9">
          {project.stack.map((item) => (
            <span key={item} className="tech-chip">
              {item}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled && "border-b border-white/[0.07] bg-[#07080a]/78 backdrop-blur-xl"
      )}
    >
      <div className="page-shell flex h-18 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-3 text-sm font-semibold tracking-tight text-white"
          aria-label={`${data.brand.name} home`}
        >
          <span className="grid size-8 place-items-center rounded-lg border border-teal-300/25 bg-teal-300/10 font-mono text-[11px] text-teal-200">
            {data.brand.mark}
          </span>
          <span className="hidden sm:inline">{data.brand.name}</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {data.navigation.map((item) => (
            <a
              key={item.href}
              className="text-sm text-zinc-500 transition-colors hover:text-white"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <span className="mr-2 flex items-center gap-2 text-xs text-zinc-500">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.7)]" />
            Available
          </span>
          <Button asChild variant="outline">
            <a href={data.links.contact}>
              Let&apos;s talk <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>
        <button
          className="grid size-10 place-items-center rounded-full border border-white/10 text-zinc-300 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>
      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/[0.07] bg-[#07080a] px-5 py-5 md:hidden"
        >
          {data.navigation.map((item) => (
            <a
              key={item.href}
              className="block border-b border-white/[0.07] py-4 text-zinc-300"
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </motion.nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-white/[0.07] pt-24"
    >
      <HeroBackdrop />
      <div className="page-shell relative z-10 py-24 sm:py-32">
        <div className="max-w-3xl lg:max-w-[54%]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-teal-300/80"
        >
          {data.brand.name}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-[clamp(2.8rem,6.4vw,5.8rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-white"
        >
          {data.brand.headlinePrefix}{" "}
          <span className="text-gradient">{data.brand.headlineHighlight}</span>{" "}
          {data.brand.headlineSuffix}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18 }}
          className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-zinc-400 sm:text-xl"
        >
          {data.brand.subheadline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Button asChild size="lg">
            <a href="#work">
              Explore the work <ArrowDown className="size-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#experience">
              Experience <ArrowRight className="size-4" />
            </a>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <a href={data.links.resumePdf} download>
              <Download className="size-4" /> Resume
            </a>
          </Button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-3.5 text-teal-300/70" />
            {data.brand.location}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            {data.brand.availability}
          </span>
        </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-gradient-to-r from-teal-300 via-sky-300 to-indigo-300"
        style={{ scaleX }}
      />
      <Header />
      <main className="relative">
        <div className="neural-page-field pointer-events-none absolute inset-0" />
        <Hero />

        <section className="relative border-b border-white/[0.07]">
          <div className="page-shell grid grid-cols-2 divide-x divide-y divide-white/[0.07] sm:grid-cols-4 sm:divide-y-0">
            {data.proofPoints.map((point) => (
              <div className="px-4 py-10 sm:px-7" key={point.label}>
                <p className="text-2xl font-semibold tracking-tight text-white">
                  {point.value}
                </p>
                <p className="mt-2 text-xs leading-5 text-zinc-600">{point.label}</p>
              </div>
            ))}
          </div>
        </section>

        <NeuralDivider />

        <section id="work" className="relative section-space scroll-mt-12 overflow-hidden border-b border-white/[0.07] bg-[#0a0c10]">
          <NeuralMesh variant="corner" className="pointer-events-none absolute -right-8 top-10 h-[420px] w-[520px] opacity-40 sm:opacity-50" />
          <div className="page-shell relative z-10">
            <SectionHeading
              kicker={data.sectionCopy.work.kicker}
              title={data.sectionCopy.work.title}
              description={data.sectionCopy.work.description}
            />
            <div className="mt-16 space-y-8">
              {data.projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.id} />
              ))}
            </div>
            <Reveal className="mt-8">
              <SpotlightCard className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="eyebrow">{data.lab.kicker}</p>
                  <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                    {data.lab.name}
                  </h3>
                  <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
                    {data.lab.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {data.lab.stack.map((item) => (
                      <span className="tech-chip" key={item}>{item}</span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button asChild variant="outline">
                    <a href={data.lab.github} target="_blank" rel="noreferrer">
                      Source <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <Button asChild>
                    <a href={data.lab.demo} target="_blank" rel="noreferrer">
                      Demo <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>

        <section id="experience" className="relative section-space scroll-mt-16 overflow-hidden">
          <NeuralMesh variant="side" className="pointer-events-none absolute -left-10 top-24 hidden h-[640px] w-[380px] opacity-35 lg:block" />
          <div className="page-shell relative z-10">
            <SectionHeading
              kicker={data.experience.kicker}
              title={data.experience.title}
              description={data.experience.description}
            />
            <div className="relative mt-16">
              <div className="experience-rail absolute bottom-4 left-[11px] top-3 w-px sm:left-[15px]" />
              <div className="space-y-6">
                {data.experience.roles.map((role, index) => (
                  <Reveal key={role.company} delay={index * 0.08}>
                    <article className="relative grid gap-6 pl-10 sm:grid-cols-[200px_1fr] sm:gap-10 sm:pl-14 lg:grid-cols-[240px_1fr]">
                      <span
                        className={cn(
                          "absolute left-0 top-2 size-[23px] rounded-full border-2 bg-[#07080a] sm:left-1 sm:size-[26px]",
                          index === 0
                            ? "border-teal-300 shadow-[0_0_20px_rgba(94,234,212,.35)]"
                            : "border-white/20"
                        )}
                      >
                        <span
                          className={cn(
                            "absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full",
                            index === 0 ? "bg-teal-300" : "bg-zinc-600"
                          )}
                        />
                      </span>
                      <div className="pt-1">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-300/80">
                          {role.period}
                        </p>
                        <p className="mt-3 text-sm text-zinc-500">{role.location}</p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
                          {role.type}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/[0.08] bg-[#0c0e12] p-6 sm:p-8">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                            {role.role}
                          </h3>
                          <span className="text-zinc-500">at</span>
                          <span className="text-xl font-medium text-zinc-300 sm:text-2xl">
                            {role.company}
                          </span>
                        </div>
                        <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                          {role.summary}
                        </p>
                        <ul className="mt-7 space-y-3">
                          {role.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex gap-3 text-sm leading-6 text-zinc-500"
                            >
                              <Check className="mt-1 size-3.5 shrink-0 text-teal-300/70" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-6">
                          {role.stack.map((item) => (
                            <span key={item} className="tech-chip">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" className="relative section-space scroll-mt-12 overflow-hidden border-y border-white/[0.07] bg-[#0a0c10]">
          <div className="neural-dot-field absolute inset-0 opacity-40" />
          <NeuralMesh variant="constellation" className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[700px] w-full max-w-5xl opacity-30" />
          <div className="page-shell relative z-10">
            <SectionHeading
              kicker={data.sectionCopy.capabilities.kicker}
              title={data.sectionCopy.capabilities.title}
              description={data.sectionCopy.capabilities.description}
            />
            <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
              {data.capabilities.map((group, index) => (
                <Reveal key={group.title} delay={index * 0.05}>
                  <div className="h-full bg-[#0a0c10] p-7 sm:p-9">
                    <div className="flex items-start justify-between">
                      <div className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300">
                        {index === 0 ? (
                          <Sparkles className="size-4" />
                        ) : index === 1 ? (
                          <Braces className="size-4" />
                        ) : index === 2 ? (
                          <Code2 className="size-4" />
                        ) : (
                          <Network className="size-4" />
                        )}
                      </div>
                      <span className="font-mono text-[10px] text-zinc-700">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-8 text-2xl font-semibold tracking-tight text-white">
                      {group.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-500">
                      {group.description}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span key={skill} className="tech-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-20 grid gap-6 md:grid-cols-3">
              {data.principles.map((principle, index) => (
                <Reveal key={principle.title} delay={index * 0.07}>
                  <div className="border-t border-white/15 pt-6">
                    <span className="font-mono text-[10px] text-teal-300/70">
                      PRINCIPLE 0{index + 1}
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-500">
                      {principle.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="relative section-space scroll-mt-16 overflow-hidden">
          <NeuralMesh variant="corner" className="pointer-events-none absolute -right-16 bottom-0 h-[420px] w-[520px] rotate-180 opacity-30" />
          <div className="page-shell relative z-10">
            <SectionHeading
              kicker={data.story.kicker}
              title={data.story.title}
              description={data.story.intro}
            />
            <div className="relative mt-20 lg:ml-[12%]">
              <div className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-teal-300/60 via-sky-400/25 to-transparent" />
              {data.story.steps.map((step, index) => (
                <Reveal
                  key={step.title}
                  delay={index * 0.04}
                  className="relative grid gap-3 pb-12 pl-10 sm:grid-cols-[140px_1fr] sm:gap-8"
                >
                  <span className="absolute left-0 top-1.5 size-[15px] rounded-full border border-teal-300/60 bg-[#07080a] shadow-[0_0_18px_rgba(94,234,212,.16)]" />
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-600">
                    {step.year}
                  </p>
                  <div className="max-w-2xl">
                    <h3 className="text-2xl font-semibold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 leading-7 text-zinc-500">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <NeuralDivider />
        <section id="architecture" className="relative section-space scroll-mt-12 overflow-hidden border-y border-white/[0.07] bg-[#0a0c10]">
          <NeuralMesh variant="side" className="pointer-events-none absolute -right-8 top-16 h-[640px] w-[380px] opacity-30" />
          <div className="page-shell relative z-10">
            <SectionHeading
              kicker={data.sectionCopy.architecture.kicker}
              title={data.sectionCopy.architecture.title}
              description={data.sectionCopy.architecture.description}
            />
            <div className="mt-16 space-y-5">
              {data.projects.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.06}>
                  <div className="rounded-3xl border border-white/[0.08] bg-[#08090c] p-5 sm:p-7">
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                          System 0{index + 1}
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">
                          {project.name}
                        </h3>
                      </div>
                      <p className="max-w-md text-sm leading-6 text-zinc-500">
                        {project.solution}
                      </p>
                    </div>
                    <div className="overflow-x-auto pb-2">
                      <ArchitectureFlow project={project} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="page-shell">
            <SectionHeading
              kicker={data.github.kicker}
              title={data.github.title}
              description={data.github.description}
            />
            <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
              <Reveal>
                <SpotlightCard className="h-full p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <GitBranch className="size-5 text-zinc-300" />
                    <a
                      href={data.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-white"
                    >
                      @prathamsm7 <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                  <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
                    {data.github.stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="text-xl font-semibold text-white">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs text-zinc-600">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-12">
                    <div className="mb-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-700">
                      <span>Contribution rhythm</span>
                      <span>Build → learn → refine</span>
                    </div>
                    <div className="contribution-grid">
                      {Array.from({ length: 112 }, (_, index) => (
                        <span
                          key={index}
                          className={cn(
                            index % 11 === 0 || index % 17 === 0
                              ? "bg-teal-300/60"
                              : index % 5 === 0 || index % 7 === 0
                                ? "bg-teal-300/25"
                                : "bg-white/[0.04]"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
              <Reveal delay={0.08}>
                <SpotlightCard className="h-full p-7 sm:p-9">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                    Working language mix
                  </p>
                  <div className="mt-8 space-y-6">
                    {data.github.languages.map((language) => (
                      <div key={language.name}>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="text-zinc-300">{language.name}</span>
                          <span className="font-mono text-xs text-zinc-600">
                            {language.share}%
                          </span>
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-white/[0.05]">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-teal-300/80 to-sky-400/70"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${language.share}%` }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-10 text-xs leading-5 text-zinc-700">
                    {data.github.note}
                  </p>
                </SpotlightCard>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section-space border-y border-white/[0.07] bg-[#0a0c10]">
          <div className="page-shell">
            <SectionHeading
              kicker={data.approach.kicker}
              title={data.approach.title}
            />
            <div className="mt-16 grid gap-4 lg:grid-cols-3">
              {data.approach.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.07}>
                  <div className="h-full border-t border-teal-300/25 pt-7">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal-300/70">
                      {item.focus}
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-5 text-sm leading-7 text-zinc-500">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="page-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <SectionHeading
              kicker={data.writing.kicker}
              title={data.writing.title}
              description={data.writing.description}
            />
            <Reveal className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {data.writing.topics.map((topic, index) => (
                <div
                  className="group flex items-center justify-between gap-6 py-5"
                  key={topic}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] text-zinc-700">
                      0{index + 1}
                    </span>
                    <span className="text-zinc-400 transition-colors group-hover:text-white">
                      {topic}
                    </span>
                  </div>
                  <span className="rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-zinc-600">
                    Soon
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-white/[0.07] py-28 sm:py-36">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(94,234,212,.12),transparent_48%)]" />
          <NeuralMesh variant="constellation" className="pointer-events-none absolute inset-0 mx-auto h-full w-full max-w-6xl opacity-35" />
          <div className="page-shell relative z-10">
            <SectionHeading
              kicker={data.contact.kicker}
              title={data.contact.title}
              description={data.contact.description}
              align="center"
            />
            <Reveal className="mt-10 flex flex-wrap justify-center gap-3" delay={0.1}>
              <Button asChild size="lg">
                <a href={data.links.contact} target="_blank" rel="noreferrer">
                  <Contact className="size-4" /> {data.contact.primaryCta}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={data.links.github} target="_blank" rel="noreferrer">
                  <GitBranch className="size-4" /> {data.contact.secondaryCta}
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href={data.links.resumePdf} download>
                  <Download className="size-4" /> Resume
                </a>
              </Button>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/[0.07] py-7">
        <div className="page-shell flex flex-col gap-4 text-xs text-zinc-700 sm:flex-row sm:items-center sm:justify-between">
          <p>{data.footer.copyright}</p>
          <p>{data.footer.note}</p>
          <div className="flex gap-4">
            <a className="hover:text-white" href={data.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="hover:text-white" href={data.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

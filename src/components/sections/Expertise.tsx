import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Shield, Eye, Network, Bot } from "lucide-react";

interface ExpertiseStep {
  num: string;
  label: string;
  sublabel: string;
  title: string;
  tagline: string;
  desc: string;
  icon: typeof Shield;
  bullets?: string[];
  callout?: { badge: string; text: string };
}

const STEPS: ExpertiseStep[] = [
  {
    num: "01",
    label: "Zero-Trust",
    sublabel: "Identity-first core",
    title: "Zero-trust architectures",
    tagline: "Continuous verification",
    desc: "Verify every identity, device, and request before access is granted across on-premise, hybrid, and cloud workloads.",
    icon: Shield,
    bullets: [
      "Per-session identity verification",
      "Device posture & compliance checks",
      "Micro-segmented workload zones",
      "Least-privilege policy enforcement",
    ],
  },
  {
    num: "02",
    label: "Telemetry",
    sublabel: "24×7 SOC & NOC",
    title: "Real-time threat detection",
    tagline: "Every second · Continuous monitoring",
    desc: "From day one, all security telemetry streams live. We correlate anomalies in real time, triage alerts early, and contain threats before impact.",
    icon: Eye,
    callout: {
      badge: "Day 1",
      text: "From day one, full visibility across endpoints, cloud workloads, and identity logs.",
    },
  },
  {
    num: "03",
    label: "Network",
    sublabel: "Resilient edge fabric",
    title: "SD-WAN & firewall design",
    tagline: "Multi-site · Always resilient",
    desc: "Connect branches, data centers, and cloud regions with encrypted high-availability SD-WAN tunnels and next-gen firewall policies.",
    icon: Network,
    bullets: ["99.99% multi-WAN uptime SLA", "Automated sub-second failover"],
  },
  {
    num: "04",
    label: "Analytics",
    sublabel: "Autonomous response",
    title: "AI-driven analytics",
    tagline: "Predictive · Automated runbooks",
    desc: "Turn high-volume security and IT operations signals into automated decisions, faster root-cause analysis, and measurable resilience.",
    icon: Bot,
    callout: {
      badge: "Auto",
      text: "Automated correlation routes verified incidents straight to remediation workflows.",
    },
  },
];

function ActiveStageAnimation({ index }: { index: number }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-full w-full flex-col justify-center"
      >
        {/* 01 — Hub & Spoke Zero-Trust Flow (inspired by screen recording frame 01) */}
        {index === 0 && (
          <div className="relative mx-auto w-full max-w-[380px] py-4">
            <svg
              viewBox="0 0 360 210"
              className="w-full h-auto overflow-visible"
              aria-hidden="true"
            >
              {/* Source connector lines */}
              {[36, 82, 128, 174].map((y, idx) => {
                const pathD = `M 78 ${y} L 138 ${y} Q 152 ${y} 152 105 L 182 105`;
                return (
                  <g key={y}>
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke="#38bdf8"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, delay: idx * 0.08, ease: "easeOut" }}
                    />
                    <motion.circle
                      r="3"
                      fill="#7dd3fc"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0], cx: [78, 138, 182], cy: [y, y, 105] }}
                      transition={{
                        duration: 2.1,
                        delay: idx * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </g>
                );
              })}

              {/* Center hub to output line */}
              <motion.path
                d="M 226 105 L 300 105"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="1.75"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.35 }}
              />

              {/* Left source labels */}
              {[
                { label: "Identity", y: 36 },
                { label: "Endpoint", y: 82 },
                { label: "Cloud", y: 128 },
                { label: "Apps", y: 174 },
              ].map((node, idx) => (
                <motion.g
                  key={node.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                >
                  <rect
                    x="8"
                    y={node.y - 13}
                    width="68"
                    height="26"
                    rx="7"
                    fill="rgba(14, 34, 88, 0.9)"
                    stroke="rgba(125, 211, 252, 0.38)"
                    strokeWidth="1"
                  />
                  <text
                    x="42"
                    y={node.y + 4}
                    textAnchor="middle"
                    fill="#e0f2fe"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    {node.label}
                  </text>
                </motion.g>
              ))}

              {/* Central circular Trust Engine hub */}
              <motion.g
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                style={{ transformOrigin: "200px 105px" }}
              >
                <motion.circle
                  cx="200"
                  cy="105"
                  r="34"
                  fill="rgba(56, 189, 248, 0.14)"
                  stroke="rgba(56, 189, 248, 0.4)"
                  strokeDasharray="4 4"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "200px 105px" }}
                />
                <circle
                  cx="200"
                  cy="105"
                  r="24"
                  fill="#0b1f52"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                />
                <text
                  x="200"
                  y="102"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                >
                  VERIFY
                </text>
                <text
                  x="200"
                  y="113"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="8.5"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                >
                  POLICY
                </text>
              </motion.g>

              {/* Right output target */}
              <motion.g
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.45 }}
              >
                <rect
                  x="292"
                  y="89"
                  width="62"
                  height="32"
                  rx="16"
                  fill="rgba(34, 211, 238, 0.15)"
                  stroke="#22d3ee"
                  strokeWidth="1.2"
                />
                <circle cx="305" cy="105" r="3.5" fill="#4ade80" />
                <text
                  x="330"
                  y="109"
                  textAnchor="middle"
                  fill="#ecfeff"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  ALLOW
                </text>
              </motion.g>
            </svg>
          </div>
        )}

        {/* 02 — Live Telemetry Trend Chart + Signals Legend (inspired by screen recording frame 02) */}
        {index === 1 && (
          <div className="relative mx-auto w-full max-w-[380px] py-2">
            {/* Top-right floating legend */}
            <div className="mb-3 flex justify-end">
              <div className="space-y-1.5 rounded-xl border border-cyan-300/20 bg-[#0b1f52]/75 px-3.5 py-2.5 text-[11px] font-mono text-sky-100/90">
                {[
                  { name: "SIEM Alerts", val: "0.02s", color: "bg-cyan-400" },
                  { name: "Endpoint EDR", val: "100%", color: "bg-sky-300" },
                  { name: "Containment", val: "< 4m", color: "bg-emerald-400" },
                ].map((row, idx) => (
                  <motion.div
                    key={row.name}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + idx * 0.08 }}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="flex items-center gap-1.5 text-sky-200/80">
                      <span className={`size-1.5 rounded-full ${row.color}`} />
                      {row.name}
                    </span>
                    <span className="text-white font-semibold">{row.val}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <svg
              viewBox="0 0 360 155"
              className="w-full h-auto overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="telemetryArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Horizontal baseline */}
              <line
                x1="16"
                y1="128"
                x2="344"
                y2="128"
                stroke="rgba(148, 163, 184, 0.25)"
                strokeWidth="1"
              />
              <line
                x1="16"
                y1="88"
                x2="344"
                y2="88"
                stroke="rgba(148, 163, 184, 0.12)"
                strokeDasharray="3 4"
                strokeWidth="1"
              />
              <line
                x1="16"
                y1="48"
                x2="344"
                y2="48"
                stroke="rgba(148, 163, 184, 0.12)"
                strokeDasharray="3 4"
                strokeWidth="1"
              />

              {/* Subtle filled area */}
              <motion.path
                d="M 20 122 L 72 106 L 128 96 L 184 74 L 242 54 L 296 36 L 340 20 L 340 128 L 20 128 Z"
                fill="url(#telemetryArea)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />

              {/* Animated telemetry curve */}
              <motion.path
                d="M 20 122 L 72 106 L 128 96 L 184 74 L 242 54 L 296 36 L 340 20"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Terminal live beacon */}
              <motion.g
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.78 }}
                style={{ transformOrigin: "340px 20px" }}
              >
                <circle cx="340" cy="20" r="9" fill="rgba(56, 189, 248, 0.25)" />
                <circle cx="340" cy="20" r="4" fill="#7dd3fc" />
              </motion.g>

              <text
                x="20"
                y="146"
                fill="rgba(186, 230, 253, 0.7)"
                fontSize="10"
                fontFamily="var(--font-mono)"
              >
                Day 1
              </text>
              <text
                x="340"
                y="146"
                textAnchor="end"
                fill="rgba(186, 230, 253, 0.7)"
                fontSize="10"
                fontFamily="var(--font-mono)"
              >
                24×7 Live
              </text>
            </svg>
          </div>
        )}

        {/* 03 — Staggered Rising Mesh / SD-WAN Bars (inspired by screen recording frame 03) */}
        {index === 2 && (
          <div className="relative mx-auto w-full max-w-[380px] py-2">
            <div className="mb-5 flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-2 text-sky-100">
                <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#4ade80]" />
                Encrypted Mesh Active
              </span>
              <span className="text-sky-300/80">Uptime 99.99%</span>
            </div>

            <div className="flex h-44 items-end justify-between gap-4 border-b border-white/15 px-3 pb-2">
              {[
                { label: "Core", h: "28%", color: "from-sky-500 to-cyan-300" },
                { label: "Edge", h: "46%", color: "from-sky-500 to-cyan-300" },
                { label: "Branch", h: "64%", color: "from-blue-500 to-sky-300" },
                { label: "Cloud", h: "80%", color: "from-blue-500 to-cyan-300" },
                { label: "HQ", h: "96%", color: "from-cyan-400 to-sky-200" },
              ].map((bar, idx) => (
                <div
                  key={bar.label}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <motion.div
                    initial={{ height: "0%" }}
                    animate={{ height: bar.h }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`w-full max-w-[34px] rounded-t-md bg-gradient-to-t ${bar.color} shadow-[0_0_18px_rgba(56,189,248,0.28)]`}
                  />
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex justify-between px-3 text-[10px] font-mono text-sky-200/75">
              {["Core", "Edge", "Branch", "Cloud", "HQ"].map((lbl) => (
                <span key={lbl} className="flex-1 text-center">
                  {lbl}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 04 — Horizontal Milestone Bars to Decision Node (inspired by screen recording frame 04) */}
        {index === 3 && (
          <div className="relative mx-auto w-full max-w-[380px] py-2">
            <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-sky-200/75">
              <span>Telemetry Pipeline</span>
              <span className="text-cyan-300">KPI Match</span>
            </div>

            <div className="relative space-y-5 pr-6">
              {/* Vertical collector spine on right */}
              <div className="pointer-events-none absolute right-2 top-3 bottom-7 w-px bg-cyan-300/35" />

              {[
                { label: "Signal Ingest", pct: "84%", dotColor: "bg-cyan-300" },
                { label: "Threat Scoring", pct: "68%", dotColor: "bg-sky-300" },
                { label: "Auto-Response", pct: "94%", dotColor: "bg-emerald-400" },
              ].map((track, idx) => (
                <div key={track.label} className="relative flex items-center gap-3">
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between text-[11px] font-mono text-sky-100/90">
                      <span>{track.label}</span>
                      <span className="text-sky-300/80">{track.pct}</span>
                    </div>
                    <div className="h-5 w-full overflow-hidden rounded-md bg-[#0b1f52]/80 border border-sky-300/20 p-0.5">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: track.pct }}
                        transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-sm bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300"
                      />
                    </div>
                  </div>
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + idx * 0.12 }}
                    className={`relative z-10 size-2.5 shrink-0 rounded-full ${track.dotColor} shadow-[0_0_10px_rgba(125,211,252,0.9)]`}
                  />
                </div>
              ))}
            </div>

            {/* Final automated outcome pill */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-5 flex items-center justify-end pr-2"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/15 px-4 py-1.5 text-xs font-mono text-white shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)]">
                Decision · Action Ready
                <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80]" />
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const activeStep = STEPS[activeIndex];

  useEffect(() => {
    const updateActive = () => {
      const targetLine = window.innerHeight * 0.45;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.4;
        const dist = Math.abs(center - targetLine);
        if (dist < bestDistance) {
          bestDistance = dist;
          bestIndex = idx;
        }
      });

      setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const scrollToStep = (idx: number) => {
    setActiveIndex(idx);
    const el = itemRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="relative py-24 md:py-32 overflow-x-clip">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Sticky Interactive Visual Panel (mirrors screen recording left frame) */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="relative flex min-h-[430px] sm:min-h-[480px] flex-col justify-between overflow-hidden rounded-3xl border border-sky-300/25 bg-[#0a1842]/80 p-6 sm:p-8 backdrop-blur-xl shadow-[0_28px_80px_-24px_rgba(3,10,36,0.9),0_0_50px_-24px_rgba(56,189,248,0.45)]"
            >
              {/* Subtle radial & grid accents */}
              <div className="pointer-events-none absolute inset-0 grid-bg opacity-35" />
              <div
                className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full blur-3xl opacity-30"
                style={{ background: "radial-gradient(circle, #38bdf8, transparent 70%)" }}
              />

              {/* Top Counter + Phase Title Row (01 / 04  +  Zero-Trust / subtitle) */}
              <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-baseline gap-1.5 font-display">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeStep.num}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="text-4xl sm:text-5xl font-semibold tracking-tight text-white tabular-nums"
                    >
                      {activeStep.num}
                    </motion.span>
                  </AnimatePresence>
                  <span className="font-mono text-sm text-sky-200/60">/ 0{STEPS.length}</span>
                </div>

                <div className="text-right">
                  <div className="text-sm font-semibold text-white">{activeStep.label}</div>
                  <div className="text-xs font-mono text-sky-200/70">{activeStep.sublabel}</div>
                </div>
              </div>

              {/* Center Step Animation Stage */}
              <div className="relative z-10 my-auto flex flex-1 items-center justify-center py-6">
                <ActiveStageAnimation index={activeIndex} />
              </div>

              {/* Bottom Horizontal Progress Scrubber */}
              <div className="relative z-10 pt-3">
                <div className="relative h-5 flex items-center">
                  {/* Track */}
                  <div className="h-[2px] w-full rounded-full bg-white/15" />

                  {/* Animated active fill */}
                  <motion.div
                    className="absolute left-0 h-[2px] rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-300"
                    animate={{ width: `${((activeIndex + 0.5) / STEPS.length) * 100}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />

                  {/* Moving glowing thumb dot */}
                  <motion.div
                    className="pointer-events-none absolute -ml-2 size-4 rounded-full border-2 border-[#08153b] bg-cyan-300 shadow-[0_0_16px_rgba(56,189,248,0.95)]"
                    animate={{ left: `${((activeIndex + 0.5) / STEPS.length) * 100}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />

                  {/* Clickable step stops */}
                  <div className="absolute inset-0 flex">
                    {STEPS.map((step, idx) => (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => scrollToStep(idx)}
                        aria-label={`Jump to step ${step.num}: ${step.title}`}
                        className="flex-1 cursor-pointer focus:outline-none"
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-sky-200/60">
                  {STEPS.map((step, idx) => (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      className={`transition-colors cursor-pointer ${
                        idx === activeIndex ? "text-cyan-300 font-semibold" : "hover:text-white"
                      }`}
                    >
                      {step.num} · {step.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Editorial Scrolling Narrative Blocks */}
          <div className="lg:col-span-6">
            <div className="mb-12 border-b border-white/10 pb-10">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300"
              >
                Cybersecurity Expertise
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl"
              >
                Expert <span className="text-gradient">cybersecurity</span> & IT outsourcing.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                Cyberjeet helps organizations leverage technology securely and efficiently —
                cybersecurity, cloud, SD-WAN, firewalls, AI-driven analytics, and enterprise
                automation.
              </motion.p>
            </div>

            <div className="space-y-6">
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = activeIndex === idx;
                return (
                  <article
                    key={step.num}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative cursor-pointer border-b border-white/10 py-14 md:py-20 transition-all duration-500 last:border-b-0 ${
                      isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
                    }`}
                  >
                    {/* Subtle left accent line when active */}
                    <span
                      className={`pointer-events-none absolute -left-4 top-14 bottom-14 w-[2px] rounded-full bg-gradient-to-b from-cyan-300 to-blue-500 transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <div className="flex items-center gap-3 font-mono text-xs text-cyan-300/80">
                      <span>{step.num}</span>
                      <span className="inline-flex size-7 items-center justify-center rounded-lg border border-sky-300/25 bg-sky-400/10">
                        <Icon className="size-3.5 text-cyan-300" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      {step.title}
                    </h3>

                    <div className="mt-3 flex items-center gap-2 text-xs font-mono text-sky-200/80">
                      <span
                        className={`size-2 rounded-full transition-colors ${
                          isActive ? "bg-emerald-400 shadow-[0_0_10px_#4ade80]" : "bg-sky-300/50"
                        }`}
                      />
                      <span>{step.tagline}</span>
                    </div>

                    <p className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>

                    {step.bullets && (
                      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-sky-100/85">
                        {step.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-center gap-2">
                            <span className="size-1.5 shrink-0 rounded-full bg-cyan-300" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {step.callout && (
                      <div className="mt-7 flex items-center gap-5 rounded-2xl border border-sky-300/15 bg-sky-400/[0.05] px-5 py-4">
                        <span className="font-display text-3xl font-semibold text-gradient shrink-0">
                          {step.callout.badge}
                        </span>
                        <p className="text-xs sm:text-sm leading-relaxed text-sky-100/80">
                          {step.callout.text}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import {
  Activity,
  Bug,
  Cloud,
  Code2,
  Globe,
  Network,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";

const LEFT_PATHS = [
  "M 64 58 C 142 58, 134 148, 224 148",
  "M 64 118 C 138 118, 146 148, 224 148",
  "M 64 178 C 138 178, 146 148, 224 148",
  "M 64 238 C 142 238, 134 148, 224 148",
];

const RIGHT_PATHS = [
  "M 256 148 C 314 148, 304 92, 356 92",
  "M 256 148 C 314 148, 304 204, 356 204",
];

interface FlowConfig {
  headers: [string, string, string];
  sources: { icon: LucideIcon; label: string; topClass: string; color: string }[];
  centerIcon: LucideIcon;
  centerLabel: string;
  topOutcomeIcon: LucideIcon;
  topOutcomeLabel: string;
  bottomOutcomeIcon: LucideIcon;
  bottomOutcomeLabel: string;
}

const FLOW_CONFIGS: Record<"soc-noc" | "vapt", FlowConfig> = {
  "soc-noc": {
    headers: ["Telemetry", "24×7 Live", "Defense"],
    sources: [
      { icon: ShieldAlert, label: "SIEM", topClass: "top-[34px]", color: "#1668e3" },
      { icon: Server, label: "Hosts", topClass: "top-[94px]", color: "#0ea5e9" },
      { icon: Network, label: "Network", topClass: "top-[154px]", color: "#1668e3" },
      { icon: Cloud, label: "Cloud", topClass: "top-[214px]", color: "#0284c7" },
    ],
    centerIcon: ShieldCheck,
    centerLabel: "SOC & NOC Core",
    topOutcomeIcon: Activity,
    topOutcomeLabel: "Detection",
    bottomOutcomeIcon: Zap,
    bottomOutcomeLabel: "Response",
  },
  vapt: {
    headers: ["Targets", "Pen-Testing", "Hardening"],
    sources: [
      { icon: Globe, label: "Web Apps", topClass: "top-[34px]", color: "#1668e3" },
      { icon: Code2, label: "APIs", topClass: "top-[94px]", color: "#0ea5e9" },
      { icon: Cloud, label: "Cloud", topClass: "top-[154px]", color: "#1668e3" },
      { icon: Network, label: "Network", topClass: "top-[214px]", color: "#0284c7" },
    ],
    centerIcon: Bug,
    centerLabel: "VAPT Engine",
    topOutcomeIcon: Search,
    topOutcomeLabel: "Risk Audit",
    bottomOutcomeIcon: ShieldCheck,
    bottomOutcomeLabel: "Patched",
  },
};

/**
 * Tailored Cyberjeet telemetry/VAPT pipeline animation preserving
 * the clean three-stage light-card aesthetic.
 */
export function SocNocFlowAnimation({ variant = "soc-noc" }: { variant?: "soc-noc" | "vapt" }) {
  const cfg = FLOW_CONFIGS[variant];
  const CenterIcon = cfg.centerIcon;
  const TopOutcomeIcon = cfg.topOutcomeIcon;
  const BottomOutcomeIcon = cfg.bottomOutcomeIcon;

  return (
    <div className="relative mx-auto w-full max-w-[520px] select-none overflow-hidden rounded-[28px] border border-sky-200/80 bg-gradient-to-br from-[#f8fbff] via-[#f1f6fe] to-[#e6f0fc] p-5 sm:p-6 shadow-[0_30px_80px_-24px_rgba(3,10,36,0.75)]">
      {/* Subtle top-right cool cyan ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-sky-300/20 blur-2xl"
      />

      {/* Column headers */}
      <div className="relative z-10 mb-2 grid grid-cols-12 items-center px-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
        <span className="col-span-4 pl-1">{cfg.headers[0]}</span>
        <span className="col-span-4 text-center text-sky-600/80">{cfg.headers[1]}</span>
        <span className="col-span-4 text-center">{cfg.headers[2]}</span>
      </div>

      {/* Main fixed-height pipeline stage (SVG vertical units map 1:1 to px) */}
      <div className="relative h-[284px] w-full">
        {/* Flowing dashed SVG connectors + cyan/cobalt signal packets */}
        <svg
          viewBox="0 0 480 284"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
          fill="none"
          aria-hidden="true"
        >
          {LEFT_PATHS.map((d, idx) => (
            <g key={`left-${idx}`}>
              <path
                d={d}
                stroke="#94a3b8"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle r="3.5" fill={cfg.sources[idx].color}>
                <animateMotion
                  path={d}
                  dur="2.3s"
                  begin={`${idx * 0.45}s`}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          ))}

          {RIGHT_PATHS.map((d, idx) => (
            <g key={`right-${idx}`}>
              <path
                d={d}
                stroke="#94a3b8"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle r="3.8" fill={idx === 0 ? "#0284c7" : "#1668e3"}>
                <animateMotion
                  path={d}
                  dur="1.9s"
                  begin={`${0.35 + idx * 0.6}s`}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          ))}
        </svg>

        {/* Left column: 4 stacked source tiles */}
        {cfg.sources.map((node, idx) => {
          const Icon = node.icon;
          return (
            <div
              key={node.label}
              title={node.label}
              className={`absolute left-[10%] -translate-x-1/2 ${node.topClass} z-10 flex size-12 flex-col items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-600 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.14)]`}
            >
              <span
                className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-sky-400"
                style={{ opacity: idx % 2 === 0 ? 0.9 : 0.45 }}
              />
              <Icon className="size-4 text-[#1668e3]" strokeWidth={1.8} />
              <span className="mt-0.5 text-[7.5px] font-semibold tracking-wide text-slate-500 uppercase">
                {node.label}
              </span>
            </div>
          );
        })}

        {/* Center: Expanding dual rings + Hub */}
        <div className="absolute left-1/2 top-[148px] z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div className="relative flex size-[78px] items-center justify-center">
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.5], opacity: [0.38, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-[24px] border border-sky-500/45"
            />
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.76], opacity: [0.26, 0] }}
              transition={{ duration: 2.5, delay: 0.65, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-[26px] border border-cyan-400/35"
            />

            <div className="relative flex size-[78px] items-center justify-center rounded-[22px] bg-gradient-to-br from-[#0ea5e9] via-[#1d6ff2] to-[#0f48c8] text-white shadow-[0_14px_34px_-8px_rgba(22,104,227,0.65)]">
              <CenterIcon className="size-8" strokeWidth={1.85} />
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-0.5 shadow-sm border border-slate-200/80">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="whitespace-nowrap text-[11px] font-semibold text-slate-700">
              {cfg.centerLabel}
            </span>
          </div>
        </div>

        {/* Right column: Top Outcome Card */}
        <div className="absolute right-[3%] top-[40px] z-10 flex w-[32%] min-w-[120px] flex-col items-center rounded-2xl border border-slate-200/85 bg-white px-3 py-3 shadow-[0_10px_28px_-10px_rgba(15,23,42,0.14)]">
          <div className="flex h-10 items-end gap-1.5">
            {[
              { height: "38%", bg: "bg-[#cfe2fb]", delay: 0 },
              { height: "62%", bg: "bg-[#93bff9]", delay: 0.14 },
              { height: "48%", bg: "bg-[#65a4f7]", delay: 0.28 },
              { height: "86%", bg: "bg-[#2574f4]", delay: 0.42 },
              { height: "100%", bg: "bg-[#0ea5e9]", delay: 0.56 },
            ].map((bar, idx) => (
              <motion.span
                key={idx}
                animate={{ scaleY: [0.75, 1.05, 0.85] }}
                transition={{
                  duration: 2.1,
                  delay: bar.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ height: bar.height, transformOrigin: "bottom" }}
                className={`w-2 rounded-t-[3px] ${bar.bg}`}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1">
            <TopOutcomeIcon className="size-3 text-sky-600" strokeWidth={2.2} />
            <span className="text-xs font-semibold text-slate-700">{cfg.topOutcomeLabel}</span>
          </div>
        </div>

        {/* Right column: Bottom Outcome Card */}
        <div className="absolute right-[3%] top-[156px] z-10 flex w-[32%] min-w-[120px] flex-col items-center rounded-2xl border border-slate-200/85 bg-white px-3 py-3.5 shadow-[0_10px_28px_-10px_rgba(15,23,42,0.14)]">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-[#0284c7]">
              <BottomOutcomeIcon className="size-4" strokeWidth={2} />
            </div>
            <div className="flex items-center gap-1 rounded-full bg-[#e6f1fe] px-2.5 py-2">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.2, 0.85] }}
                  transition={{
                    duration: 1.35,
                    delay: dot * 0.22,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="size-1.5 rounded-full bg-[#1d6ff2]"
                />
              ))}
            </div>
          </div>
          <span className="mt-2.5 text-xs font-semibold text-slate-700">
            {cfg.bottomOutcomeLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

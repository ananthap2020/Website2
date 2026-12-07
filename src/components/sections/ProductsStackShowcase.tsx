import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

interface ProductCardItem {
  id: string;
  indexLabel: string;
  tabLabel: string;
  title: string;
  acronym: string;
  tagline: string;
  desc: string;
  link: string;
  icon: LucideIcon;
  accentGradient: string;
  glowColor: string;
  badgeColor: string;
  image?: string;
  imageAlt?: string;
  statusTag: string;
  pipelineTitle: string;
  pipelineSteps: { label: string; meta: string }[];
  highlights: string[];
  metrics: { label: string; value: string }[];
}

const PRODUCT_CARDS: ProductCardItem[] = [
  {
    id: "patch-management",
    indexLabel: "01",
    tabLabel: "Patch Management",
    title: "Patch Management",
    acronym: "PMT",
    tagline: "Automated Endpoint & Server Patching",
    desc: "Centralized platform for automated software patching across enterprise networks — keeping servers, endpoints, and applications continuously scanned, updated, and compliant.",
    link: "/products/patch-management",
    icon: Layers,
    accentGradient: "from-cyan-400 via-sky-500 to-blue-600",
    glowColor: "rgba(0, 209, 255, 0.28)",
    badgeColor: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10",
    image: "./patch.png",
    imageAlt: "Cyberjeet Patch Management Tool Dashboard",
    statusTag: "93 Total Patches · 82 Deployed",
    pipelineTitle: "Automated Rollout Pipeline",
    pipelineSteps: [
      { label: "CVE & Missing Patch Scan", meta: "Continuous" },
      { label: "Cross-Platform Staging", meta: "Win · Linux · macOS" },
      { label: "Zero-Downtime Deployment", meta: "Scheduled" },
      { label: "Compliance Audit Report", meta: "ISO · HIPAA · GDPR" },
    ],
    highlights: [
      "Fixes vulnerabilities before exploitation",
      "Cross-platform OS & 3rd-party coverage",
      "Real-time deployment & failure telemetry",
      "Continuous regulatory compliance reporting",
    ],
    metrics: [
      { label: "Compliance", value: "99.4%" },
      { label: "OS Targets", value: "Win / Lin / Mac" },
      { label: "Rollouts", value: "Automated" },
    ],
  },
  {
    id: "asset-management",
    indexLabel: "02",
    tabLabel: "Asset Management",
    title: "Asset Management",
    acronym: "CAMS",
    tagline: "Unified Hardware, Software & License Control",
    desc: "Track, maintain and optimize enterprise assets with real-time visibility from acquisition to retirement — eliminating redundancies and detecting rogue devices instantly.",
    link: "/products/asset-management",
    icon: Server,
    accentGradient: "from-blue-400 via-indigo-500 to-violet-500",
    glowColor: "rgba(99, 102, 241, 0.28)",
    badgeColor: "text-blue-300 border-blue-400/30 bg-blue-500/10",
    image: "./asset.png",
    imageAlt: "Cyberjeet Asset Management Suite Dashboard",
    statusTag: "Live Inventory · Full Lifecycle",
    pipelineTitle: "Lifecycle & Discovery Flow",
    pipelineSteps: [
      { label: "Automated Asset Discovery", meta: "Hardware & Cloud" },
      { label: "Assignment & Ownership", meta: "Role Tracked" },
      { label: "License & Audit Check", meta: "Cost Optimized" },
      { label: "Rogue Device Detection", meta: "Instant Alert" },
    ],
    highlights: [
      "Real-time hardware, software & cloud inventory",
      "Optimize license usage & cut redundant spend",
      "Seamless sync with ITSM & Patch Management",
      "End-to-end lifecycle & audit readiness",
    ],
    metrics: [
      { label: "Visibility", value: "Real-Time" },
      { label: "Tracking", value: "Full Lifecycle" },
      { label: "Security", value: "Rogue Guard" },
    ],
  },
  {
    id: "itsm",
    indexLabel: "03",
    tabLabel: "ITSM",
    title: "ITSM",
    acronym: "Service Desk",
    tagline: "Workflow-Driven IT Service Management",
    desc: "Streamline operations, automate service workflows, and deliver consistent IT outcomes with rule-based ticket routing, built-in SLA tracking, and knowledge-driven resolution.",
    link: "/products/itsm",
    icon: Lock,
    accentGradient: "from-sky-400 via-blue-500 to-purple-500",
    glowColor: "rgba(123, 97, 255, 0.28)",
    badgeColor: "text-indigo-300 border-indigo-400/30 bg-indigo-500/10",
    statusTag: "SLA Engine Active · Auto-Routing",
    pipelineTitle: "Service Automation Engine",
    pipelineSteps: [
      { label: "Incident & Request Intake", meta: "Omnichannel" },
      { label: "Rule-Based Auto-Assign", meta: "Zero Manual Triage" },
      { label: "SLA Timer & Escalation", meta: "Risk Alerts" },
      { label: "Knowledge Base Resolution", meta: "Audit-Ready" },
    ],
    highlights: [
      "Centralized ticketing & request fulfillment",
      "Automated routing, approvals & SLA triggers",
      "Searchable knowledge base cuts repeat tickets",
      "Traceable audit logs across every change",
    ],
    metrics: [
      { label: "Routing", value: "Rule-Driven" },
      { label: "SLA Alerts", value: "Built-In" },
      { label: "Workflows", value: "ITIL Aligned" },
    ],
  },
  {
    id: "nms",
    indexLabel: "04",
    tabLabel: "NMS",
    title: "NMS",
    acronym: "Network Monitoring",
    tagline: "Real-Time Network & NOC Intelligence",
    desc: "Monitor network health, manage performance, and ensure reliable connectivity across routers, switches, firewalls, and servers with dynamic topology maps and root-cause intelligence.",
    link: "/products/nms",
    icon: Network,
    accentGradient: "from-blue-500 via-cyan-400 to-teal-400",
    glowColor: "rgba(34, 211, 238, 0.28)",
    badgeColor: "text-sky-300 border-sky-400/30 bg-sky-500/10",
    image: "./nms.png",
    imageAlt: "Cyberjeet Network Management System Dashboard",
    statusTag: "643 Devices · Live Topology",
    pipelineTitle: "NOC Telemetry & Fault Engine",
    pipelineSteps: [
      { label: "Dynamic Topology Mapping", meta: "Auto-Discovered" },
      { label: "NetFlow & sFlow Analysis", meta: "Bandwidth Insights" },
      { label: "Root-Cause Correlation", meta: "Noise Filtered" },
      { label: "Config Backup & Audit", meta: "Versioned" },
    ],
    highlights: [
      "Unified monitoring for routers, switches & servers",
      "Proactive fault detection before downtime hits",
      "Interactive live topology & utilization heatmaps",
      "Automated config backups & historical SLA logs",
    ],
    metrics: [
      { label: "Polling", value: "Low Overhead" },
      { label: "Flows", value: "NetFlow / sFlow" },
      { label: "Scale", value: "Global NOC" },
    ],
  },
];

function ItsmVisualPreview() {
  const tickets = [
    { id: "INC-4082", title: "Core Firewall Policy Sync", sla: "12m left", state: "Auto-Assigned" },
    { id: "REQ-1934", title: "Zero-Trust VPN Provisioning", sla: "On Track", state: "Approved" },
    { id: "CHG-0718", title: "Production Patch Window", sla: "Verified", state: "Scheduled" },
  ];

  return (
    <div className="relative h-full min-h-[195px] rounded-2xl border border-indigo-400/20 bg-[#050a1e]/95 p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-rose-400/80" />
          <span className="size-2 rounded-full bg-amber-400/80" />
          <span className="size-2 rounded-full bg-emerald-400/80" />
          <span className="ml-1.5 font-mono text-[10px] tracking-wider text-blue-200/70 uppercase">
            ITSM · Live Queue
          </span>
        </div>
        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
          99.2% SLA
        </span>
      </div>

      <div className="my-2.5 space-y-2">
        {tickets.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-cyan-300">{t.id}</span>
                <span className="truncate text-xs font-medium text-white/90">{t.title}</span>
              </div>
            </div>
            <span className="shrink-0 rounded-md bg-blue-500/15 border border-blue-400/25 px-2 py-0.5 text-[10px] text-blue-200">
              {t.state}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-blue-200/70 pt-1 border-t border-white/8">
        <span className="inline-flex items-center gap-1.5">
          <Workflow className="size-3.5 text-cyan-400" />
          Rule-Based Triage
        </span>
        <span className="font-mono text-cyan-300">MTTR -42%</span>
      </div>
    </div>
  );
}

interface StackedCardProps {
  product: ProductCardItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StackedProductCard({ product, index, total, progress }: StackedCardProps) {
  const Icon = product.icon;

  // As subsequent cards scroll over this card, gently scale down & dim this card for tactile deck depth
  const start = index / total;
  const end = Math.min((index + 1.15) / total, 1);
  const isLast = index === total - 1;

  const scale = useTransform(progress, [start, end], isLast ? [1, 1] : [1, 0.93]);
  const brightnessOpacity = useTransform(progress, [start, end], isLast ? [0, 0] : [0, 0.42]);

  // Cascading sticky top on desktop so covered cards peek slightly at the top edge like a deck
  const stickyTopDesktop = 148 + index * 14;

  return (
    <div
      data-stack-card
      className="lg:sticky"
      style={{
        top: `${stickyTopDesktop}px`,
        zIndex: 10 + index * 10,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className="relative overflow-hidden rounded-3xl border border-blue-400/25 bg-[#08102b]/95 backdrop-blur-2xl shadow-[0_28px_80px_-15px_rgba(0,0,0,0.9),0_0_50px_-18px_rgba(37,99,235,0.45)] transition-colors"
      >
        {/* Subtle dim overlay when covered by the next stacked card */}
        <motion.div
          style={{ opacity: brightnessOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#030714]"
          aria-hidden="true"
        />

        {/* Top gradient hairline & ambient corner glow */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${product.accentGradient}`}
        />
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl opacity-50"
          style={{ background: product.glowColor }}
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 md:p-8 lg:p-9">
          {/* Card Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-white/10">
            <div className="flex items-start gap-4 max-w-2xl">
              <div
                className={`shrink-0 inline-flex size-12 md:size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accentGradient} p-0.5 shadow-lg shadow-blue-500/25`}
              >
                <div className="flex size-full items-center justify-center rounded-[14px] bg-[#060d24]/85">
                  <Icon className="size-6 md:size-7 text-white" />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider uppercase ${product.badgeColor}`}
                  >
                    {product.indexLabel} · {product.acronym}
                  </span>
                  <span className="text-xs text-blue-200/70 hidden sm:inline">
                    {product.tagline}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                  {product.title}
                </h2>
                <p className="mt-1.5 text-sm md:text-[15px] text-blue-100/75 leading-relaxed">
                  {product.desc}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to={product.link}
                className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${product.accentGradient} px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.03] hover:shadow-cyan-500/35`}
              >
                Explore {product.title}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 3-Column Visual Sub-Cards Grid (inspired by the sample recording) */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-stretch">
            {/* Sub-card 1: Real Console Preview / Live Visual */}
            <div className="lg:col-span-5 flex flex-col">
              {product.image ? (
                <Link
                  to={product.link}
                  className="group relative flex-1 min-h-[205px] overflow-hidden rounded-2xl border border-blue-400/20 bg-[#04091b] block"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt || product.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a1e]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060d24]/85 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-cyan-300">
                      <span className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      {product.statusTag}
                    </span>
                    <span className="rounded-full bg-white/10 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white group-hover:bg-blue-500/30 transition-colors">
                      Live UI
                    </span>
                  </div>
                </Link>
              ) : (
                <ItsmVisualPreview />
              )}
            </div>

            {/* Sub-card 2: Workflow / Pipeline Visual Card */}
            <div className="lg:col-span-4 rounded-2xl border border-blue-400/20 bg-[#0b1538]/75 p-4 md:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-200/90">
                  <Sparkles className="size-3.5 text-cyan-400" />
                  {product.pipelineTitle}
                </span>
                <Cpu className="size-4 text-blue-300/60" />
              </div>

              <div className="space-y-2">
                {product.pipelineSteps.map((step, stepIdx) => (
                  <div
                    key={step.label}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#070e26]/80 px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-blue-500/20 font-mono text-[10px] font-bold text-cyan-300">
                        {stepIdx + 1}
                      </span>
                      <span className="truncate font-medium text-white/90">{step.label}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-blue-300/75">
                      {step.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sub-card 3: Key Enterprise Highlights + Metrics */}
            <div className="lg:col-span-3 rounded-2xl border border-blue-400/20 bg-[#0b1538]/75 p-4 md:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-200/90 mb-3">
                  <ShieldCheck className="size-3.5 text-cyan-400" />
                  Key Capabilities
                </div>
                <ul className="space-y-2.5">
                  {product.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-xs text-blue-100/80 leading-snug"
                    >
                      <Check
                        className="size-3.5 shrink-0 text-cyan-400 mt-0.5"
                        strokeWidth={2.75}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-1.5 text-center">
                {product.metrics.map((m) => (
                  <div key={m.label} className="rounded-lg bg-white/[0.04] px-1.5 py-2">
                    <div className="text-[11px] font-semibold text-cyan-300 truncate">
                      {m.value}
                    </div>
                    <div className="text-[10px] text-blue-200/60 truncate mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * Sticky horizontal product sub-nav + scroll-stacking deck of Cyberjeet's 4 core products.
 */
export function ProductsStackShowcase() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 180px", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", () => {
    const container = stackRef.current;
    if (!container) return;
    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-stack-card]"));
    if (cards.length === 0) return;

    const styles = window.getComputedStyle(container);
    const gap = parseFloat(styles.rowGap || styles.gap || "0") || 0;
    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const scrollY = window.scrollY;

    let accTop = containerTop;
    let current = 0;

    for (let i = 0; i < cards.length; i++) {
      const stickyOffset = 148 + i * 14;
      const triggerY = accTop - stickyOffset - 120;
      if (scrollY >= triggerY) {
        current = i;
      }
      accTop += cards[i].offsetHeight + gap;
    }

    setActiveIndex((prev) => (prev !== current ? current : prev));
  });

  // Compute exact un-stuck scroll target for each card so clicking any tab works down or up
  const scrollToProduct = useCallback((index: number) => {
    const container = stackRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-stack-card]"));
    const styles = window.getComputedStyle(container);
    const gap = parseFloat(styles.rowGap || styles.gap || "0") || 0;
    const containerTop = container.getBoundingClientRect().top + window.scrollY;

    let accTop = containerTop;
    for (let i = 0; i < index && i < cards.length; i++) {
      accTop += cards[i].offsetHeight + gap;
    }

    const stickyOffset = window.innerWidth >= 1024 ? 148 + index * 14 : 140;
    const targetY = Math.max(0, accTop - stickyOffset);

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
    setActiveIndex(index);
  }, []);

  // Keep active indicator responsive if user jumps directly via hash or reload
  useEffect(() => {
    const onResize = () => {
      // triggers Framer Motion scroll recalculation naturally
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section id="products-showcase" className="relative pb-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Sticky Razorpay-style Horizontal Navigation Bar */}
        <div className="sticky top-[74px] md:top-[84px] z-40 mb-8 md:mb-10">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-blue-400/25 bg-[#070f2b]/88 px-3 py-2 md:px-4 md:py-2.5 backdrop-blur-xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.75)]">
            <nav
              aria-label="Product suite navigation"
              className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-0.5"
            >
              {PRODUCT_CARDS.map((card, i) => {
                const active = activeIndex === i;
                const TabIcon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => scrollToProduct(i)}
                    className={`relative shrink-0 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active ? "text-white" : "text-blue-200/70 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="products-stack-active-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/80 to-cyan-500/70 border border-cyan-300/35 shadow-[0_0_20px_-4px_rgba(0,209,255,0.5)]"
                      />
                    )}
                    <TabIcon className="relative z-10 size-3.5 sm:size-4" />
                    <span className="relative z-10 whitespace-nowrap">{card.tabLabel}</span>
                  </button>
                );
              })}
            </nav>

            <Link
              to="/contact"
              className="hidden md:inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-4 py-2 text-xs lg:text-sm font-semibold text-white shadow-md shadow-blue-600/30 transition-transform hover:scale-[1.03]"
            >
              Get Started Now
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Section Intro Banner above the Deck */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 px-1">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-cyan-300 mb-3">
              <Activity className="size-3.5" />
              Enterprise Product Suite
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Four core platforms,{" "}
              <span className="text-gradient">one unified security fabric</span>
            </h2>
          </div>
          <p className="text-sm text-blue-100/70 max-w-md flex items-center gap-2">
            <CheckCircle2 className="size-4 text-cyan-400 shrink-0" />
            Scroll to step through each platform card, or jump directly using the bar above.
          </p>
        </div>

        {/* Sticky Stacking Card Deck */}
        <div ref={stackRef} className="relative flex flex-col gap-16 md:gap-24 pb-20">
          {PRODUCT_CARDS.map((product, index) => (
            <StackedProductCard
              key={product.id}
              product={product}
              index={index}
              total={PRODUCT_CARDS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bug,
  Check,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  FileCheck,
  Briefcase,
  LifeBuoy,
  Play,
  Shield,
  Sparkles,
  Terminal,
  Users,
  type LucideIcon,
} from "lucide-react";

interface ServiceSectionMeta {
  id: string;
  num: number;
  eyebrow: string;
  railLabel: string;
  title: string;
  headline: string;
  desc: string;
  link: string;
  icon: LucideIcon;
  accent: string;
  bullets: string[];
  layout: "split-left" | "centered" | "split-right";
}

const SERVICE_SECTIONS: ServiceSectionMeta[] = [
  {
    id: "soc-noc",
    num: 1,
    eyebrow: "24×7 SOC & NOC",
    railLabel: "SOC & NOC",
    title: "24×7 SOC & NOC",
    headline: "Neutralize threats and infrastructure disruptions the instant they appear.",
    desc: "Round-the-clock security monitoring, SIEM/SOAR correlation, proactive threat hunting, and continuous network & server operations staffed by L1–L3 analysts.",
    link: "/services/soc-noc",
    icon: Shield,
    accent: "#00F0FF",
    bullets: [
      "Real-time threat detection & SIEM/SOAR response",
      "Continuous network, server & cloud uptime monitoring",
      "Reduced MTTD & MTTR under strict enterprise SLAs",
    ],
    layout: "split-left",
  },
  {
    id: "vapt",
    num: 2,
    eyebrow: "VAPT",
    railLabel: "VAPT",
    title: "VAPT Services",
    headline: "Identify vulnerabilities and validate real attack paths before attackers do.",
    desc: "CEH, OSCP, CISSP, and ISO 27001-certified security specialists combine automated scanning with manual penetration testing and retest verification.",
    link: "/services/vapt",
    icon: Bug,
    accent: "#7B61FF",
    bullets: [
      "Scope, discover, exploit-simulate & verify remediation",
      "Aligned with ISO 27001, PCI-DSS, HIPAA & GDPR",
      "Actionable risk findings with prioritized fixes",
    ],
    layout: "centered",
  },
  {
    id: "software-development",
    num: 3,
    eyebrow: "SOFTWARE, WEB & MOBILE",
    railLabel: "DEV & APPS",
    title: "Software, Web & Mobile",
    headline: "Turn complex enterprise ideas into scalable, security-first digital products.",
    desc: "Full-stack custom software, high-speed web portals, and cross-platform iOS & Android apps engineered with Agile DevOps and cloud-native resilience.",
    link: "/services/software-development",
    icon: Code2,
    accent: "#34D399",
    bullets: [
      "Enterprise SaaS platforms, portals & workflow automation",
      "Cross-platform iOS & Android mobile engineering",
      "Security-first SDLC with 24×7 maintenance",
    ],
    layout: "split-right",
  },
  {
    id: "cloud-hosting",
    num: 4,
    eyebrow: "CLOUD HOSTING & MIGRATION",
    railLabel: "CLOUD",
    title: "Cloud Hosting & Migration",
    headline: "Move, optimize, and govern workloads across AWS, Azure, GCP, and private cloud.",
    desc: "Zero-disruption cloud migration, hyper-converged private infrastructure, disaster recovery, and Cloud Security Posture Management (CSPM).",
    link: "/services/cloud-hosting",
    icon: Cloud,
    accent: "#38BDF8",
    bullets: [
      "Zero-disruption migration & application modernization",
      "Public, private & hybrid multi-cloud architectures",
      "Right-sized FinOps cost optimization & 24×7 SOC",
    ],
    layout: "centered",
  },
  {
    id: "iso-certifications",
    num: 5,
    eyebrow: "ISO CERTIFICATIONS & AUDITS",
    railLabel: "ISO & AUDITS",
    title: "ISO Certifications & Audits",
    headline: "Simplify global compliance frameworks and walk into every audit ready.",
    desc: "End-to-end readiness, ISMS documentation, and gap remediation for ISO 27001, SOC 2, ISO 22301, ISO 20000, PCI-DSS, HIPAA, and DPDP Act.",
    link: "/services/iso-certifications",
    icon: FileCheck,
    accent: "#FB7185",
    bullets: [
      "ISO 27001, 22301, 20000, 9001 & SOC 2 readiness",
      "Regulatory IT audits for RBI, SEBI, HIPAA & GDPR",
      "Complete policies, SOPs & audit evidence prep",
    ],
    layout: "split-left",
  },
  {
    id: "managed-it",
    num: 6,
    eyebrow: "MANAGED IT & REMOTE SUPPORT",
    railLabel: "MANAGED IT",
    title: "Managed IT & Remote Support",
    headline: "Keep your endpoints, servers, and remote teams running smoothly 24×7.",
    desc: "An extension of your internal IT department covering 24×7 helpdesk, Microsoft 365, endpoint patching, backup & disaster recovery.",
    link: "/services/managed-it",
    icon: LifeBuoy,
    accent: "#60A5FA",
    bullets: [
      "24×7 remote helpdesk by MCP, CCNA & ITIL engineers",
      "Proactive endpoint, server & M365 administration",
      "Preventive maintenance & SOC-integrated protection",
    ],
    layout: "split-right",
  },
  {
    id: "consulting",
    num: 7,
    eyebrow: "CONSULTING & IMPLEMENTATION",
    railLabel: "CONSULTING",
    title: "Consulting & Implementation",
    headline: "Bridge technology strategy and hands-on enterprise execution without friction.",
    desc: "Digital maturity roadmaps, M365 & ITSM rollouts, security architecture reviews, and PMP/PRINCE2-governed project delivery.",
    link: "/services/consulting",
    icon: Briefcase,
    accent: "#A3E635",
    bullets: [
      "Digital transformation roadmaps & cloud readiness",
      "ERP, CRM, ITSM & Microsoft 365 deployments",
      "PMP & PRINCE2 certified delivery governance",
    ],
    layout: "centered",
  },
  {
    id: "crm-erp",
    num: 8,
    eyebrow: "SALESFORCE, ERP, SAP & CRM",
    railLabel: "CRM & ERP",
    title: "Salesforce, ERP, SAP & CRM",
    headline: "Unify sales, finance, and supply chain operations on connected platforms.",
    desc: "Certified Salesforce implementation, SAP S/4HANA migration, ERP optimization, and automated Customer 360° analytics pipelines.",
    link: "/services/crm-erp",
    icon: Database,
    accent: "#E879F9",
    bullets: [
      "Salesforce Sales, Service & Marketing Cloud rollouts",
      "SAP S/4HANA migration & ERP process automation",
      "Real-time Customer 360° KPIs & third-party sync",
    ],
    layout: "split-left",
  },
  {
    id: "resource-manpower",
    num: 9,
    eyebrow: "RESOURCE & MANPOWER",
    railLabel: "MANPOWER",
    title: "Resource & Manpower",
    headline: "Scale certified cybersecurity, cloud, and engineering talent on demand.",
    desc: "Vetted SOC analysts, network engineers, full-stack developers, and L1/L2 support specialists ready for short-term, long-term, or hybrid deployment.",
    link: "/services/resource-manpower",
    icon: Users,
    accent: "#2DD4BF",
    bullets: [
      "CEH, CISSP, CCNA, PMP & ISO Lead Auditor talent",
      "Flexible on-site, remote, or hybrid team models",
      "Zero recruitment overhead with full Cyberjeet support",
    ],
    layout: "split-right",
  },
];

/* ───────── Section 1 Widget: Live 24x7 SOC & NOC Console ───────── */
function SocNocAnimation() {
  const events = [
    {
      tag: "SOC · SIEM",
      msg: "Anomalous SSH burst blocked on Edge-GW",
      stat: "0.4s",
      level: "Mitigated",
    },
    {
      tag: "NOC · CORE",
      msg: "Mumbai DC primary fiber link failover check",
      stat: "99.99%",
      level: "Healthy",
    },
    {
      tag: "SOC · UEBA",
      msg: "Privilege escalation token quarantined",
      stat: "L3 Hunt",
      level: "Resolved",
    },
  ];
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % events.length), 2400);
    return () => clearInterval(id);
  }, [events.length]);

  return (
    <div className="rounded-2xl border border-cyan-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
            <span className="relative inline-flex size-2.5 rounded-full bg-cyan-400" />
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-200">
            SOC & NOC Command Feed
          </span>
        </div>
        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          24×7 ACTIVE
        </span>
      </div>

      <div className="space-y-2.5">
        {events.map((ev, i) => {
          const active = i === tick;
          return (
            <motion.div
              key={ev.msg}
              animate={{
                scale: active ? 1.02 : 1,
                borderColor: active ? "rgba(0, 240, 255, 0.55)" : "rgba(255, 255, 255, 0.08)",
                backgroundColor: active ? "rgba(0, 209, 255, 0.1)" : "rgba(255, 255, 255, 0.02)",
              }}
              transition={{ duration: 0.35 }}
              className="rounded-xl border px-3.5 py-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-cyan-300 mb-0.5">{ev.tag}</div>
                <div className="text-xs sm:text-sm font-medium text-white/90 truncate">
                  {ev.msg}
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-mono text-xs font-semibold text-white">{ev.stat}</div>
                <div className="text-[10px] text-emerald-300">{ev.level}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
        {[
          { k: "MTTD", v: "< 2 min" },
          { k: "Uptime SLA", v: "99.99%" },
          { k: "Analysts", v: "L1 · L2 · L3" },
        ].map((m) => (
          <div key={m.k} className="rounded-lg bg-white/[0.03] py-2 px-1">
            <div className="text-xs font-semibold text-cyan-300">{m.v}</div>
            <div className="text-[10px] text-blue-200/60 mt-0.5">{m.k}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────── Section 2 Widget: Live VAPT Pipeline Board (like Recording's Kanban) ───────── */
function VaptKanbanAnimation() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStage((s) => (s + 1) % 3), 2300);
    return () => clearInterval(id);
  }, []);

  const columns = [
    { title: "To Assess", dot: "bg-amber-400", items: ["API Gateway Auth", "Payment Webhook"] },
    {
      title: "Pen-Test Active",
      dot: "bg-violet-400",
      items: ["SSO SAML Flow", "Admin Portal RBAC"],
    },
    {
      title: "Verified Secure",
      dot: "bg-emerald-400",
      items: ["SQLi Retest Passed", "TLS 1.3 Cipher"],
    },
  ];

  const dynamicCard = { title: "Cloud IAM Policy", tag: "OSCP Manual Check" };

  return (
    <div className="rounded-2xl border border-indigo-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
        <span className="font-mono text-xs uppercase tracking-wider text-indigo-200">
          VAPT Verification Pipeline
        </span>
        <div className="flex items-center gap-1.5">
          {["CEH", "OSCP", "CISSP", "ISO 27001"].map((cert) => (
            <span
              key={cert}
              className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] text-indigo-200"
            >
              {cert}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {columns.map((col, colIdx) => (
          <div
            key={col.title}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-3 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-white/90 pb-1 border-b border-white/10">
              <span className={`size-2 rounded-full ${col.dot}`} />
              {col.title}
            </div>
            {stage === colIdx && (
              <motion.div
                layoutId="vapt-moving-finding"
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="rounded-lg border border-cyan-400/45 bg-cyan-500/15 p-2.5"
              >
                <div className="text-xs font-semibold text-white">{dynamicCard.title}</div>
                <div className="font-mono text-[10px] text-cyan-200 mt-0.5">{dynamicCard.tag}</div>
              </motion.div>
            )}
            {col.items.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/8 bg-[#091230]/80 p-2.5 text-xs text-blue-100/80"
              >
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────── Section 3 Widget: Software, Web & Mobile Build Studio ───────── */
function SoftwareDevAnimation() {
  const tabs = [
    { name: "Enterprise Web", badge: "React · TypeScript", metric: "99 Lighthouse" },
    { name: "Mobile Apps", badge: "iOS & Android", metric: "60fps Native" },
    { name: "Workflow APIs", badge: "Microservices", metric: "14ms Latency" },
  ];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % tabs.length), 2400);
    return () => clearInterval(id);
  }, [tabs.length]);

  return (
    <div className="rounded-2xl border border-emerald-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60">
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <Terminal className="size-4 text-emerald-400" />
          <span className="font-mono text-xs text-emerald-200 uppercase tracking-wider">
            Full-Stack Build Studio
          </span>
        </div>
        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          CI/CD · DEPLOYED
        </span>
      </div>

      <div className="flex gap-1.5 mb-4">
        {tabs.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setActive(i)}
            className={`relative flex-1 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              active === i ? "text-white" : "text-blue-200/60 hover:text-white"
            }`}
          >
            {active === i && (
              <motion.span
                layoutId="dev-studio-tab"
                className="absolute inset-0 rounded-lg bg-emerald-500/20 border border-emerald-400/40"
              />
            )}
            <span className="relative z-10">{t.name}</span>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#04091a] p-4 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-emerald-300">
          <span>target: {tabs[active].badge}</span>
          <span>{tabs[active].metric}</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <motion.div
            key={active}
            initial={{ width: "15%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
          />
        </div>
        <div className="text-[11px] text-blue-100/70 pt-1">
          ✓ SAST security scan passed · ✓ Zero-downtime rollout complete
        </div>
      </div>
    </div>
  );
}

/* ───────── Section 4 Widget: Cloud Hosting & Multi-Cloud Sync ───────── */
function CloudMigrationAnimation() {
  const clouds = [
    { name: "AWS Production", load: "99.99%", tag: "Auto-Scaled" },
    { name: "Azure Hybrid", load: "42ms", tag: "CSPM Protected" },
    { name: "GCP Analytics", load: "-31% Cost", tag: "Right-Sized" },
    { name: "Private HCI", load: "ISO 27001", tag: "Data Sovereign" },
  ];
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulse((p) => (p + 1) % clouds.length), 2000);
    return () => clearInterval(id);
  }, [clouds.length]);

  return (
    <div className="rounded-2xl border border-sky-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {clouds.map((c, idx) => {
          const active = idx === pulse;
          return (
            <motion.div
              key={c.name}
              animate={{
                y: active ? -4 : 0,
                borderColor: active ? "rgba(56, 189, 248, 0.65)" : "rgba(255, 255, 255, 0.1)",
              }}
              transition={{ duration: 0.35 }}
              className="rounded-xl border bg-[#091232]/85 p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <Cloud className="size-5 text-sky-400" />
                <span className="font-mono text-[10px] text-cyan-300">{c.load}</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{c.name}</div>
                <div className="text-[11px] text-blue-200/70 mt-0.5">{c.tag}</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── Section 5 Widget: Auto-Checking ISO & Audit Readiness ───────── */
function IsoAuditAnimation() {
  const controls = [
    "ISO/IEC 27001 ISMS Controls",
    "SOC 2 Type II Evidence Pack",
    "ISO 22301 Business Continuity",
    "DPDP / GDPR Privacy Audit",
  ];
  const [checkedCount, setCheckedCount] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setCheckedCount((c) => (c >= controls.length ? 1 : c + 1));
    }, 1300);
    return () => clearInterval(id);
  }, [controls.length]);

  const pct = Math.round((checkedCount / controls.length) * 100);

  return (
    <div className="rounded-2xl border border-rose-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
        <span className="font-mono text-xs uppercase tracking-wider text-rose-200">
          Compliance Readiness Engine
        </span>
        <span className="font-mono text-xs font-bold text-cyan-300">{pct}% Ready</span>
      </div>

      <div className="space-y-2.5">
        {controls.map((item, idx) => {
          const done = idx < checkedCount;
          return (
            <div
              key={item}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs transition-colors ${
                done
                  ? "border-emerald-400/35 bg-emerald-500/10 text-white"
                  : "border-white/8 bg-white/[0.02] text-blue-200/60"
              }`}
            >
              <span className="font-medium">{item}</span>
              <span
                className={`inline-flex size-5 items-center justify-center rounded-full ${
                  done ? "bg-emerald-400 text-slate-950" : "border border-white/20"
                }`}
              >
                {done && <Check className="size-3.5" strokeWidth={3} />}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── Section 6 Widget: Managed IT Remote Helpdesk ───────── */
function ManagedItAnimation() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 2200);
    return () => clearInterval(id);
  }, []);

  const statuses = [
    "Connecting Remote Session…",
    "Applying Endpoint Policy & Patch…",
    "Ticket Resolved · SLA Met",
  ];

  return (
    <div className="rounded-2xl border border-sky-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60">
      <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
        <div className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 font-bold text-white text-sm">
          CJ
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-white">Cyberjeet L2 Remote Desk</div>
          <div className="text-xs text-blue-200/70">M365 · Endpoints · Backup DR</div>
        </div>
        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
          Online
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-3 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-white">{statuses[step]}</span>
        <Activity className="size-4 text-cyan-300 animate-pulse shrink-0" />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-blue-200/60 text-[10px]">Avg Response</div>
          <div className="text-white font-semibold mt-0.5">&lt; 5 Minutes</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-blue-200/60 text-[10px]">Certified Desk</div>
          <div className="text-white font-semibold mt-0.5">ITIL · CCNA · Azure</div>
        </div>
      </div>
    </div>
  );
}

/* ───────── Section 7 Widget: Consulting & Implementation Roadmap ───────── */
function ConsultingRoadmapAnimation() {
  const milestones = [
    { step: "01", label: "Digital Maturity Audit", owner: "Strategy" },
    { step: "02", label: "Target Architecture", owner: "Security & Cloud" },
    { step: "03", label: "Platform Rollout", owner: "PMP Delivery" },
    { step: "04", label: "Team Enablement", owner: "Handover" },
  ];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % milestones.length), 1800);
    return () => clearInterval(id);
  }, [milestones.length]);

  return (
    <div className="rounded-2xl border border-lime-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {milestones.map((m, idx) => {
          const isCurrent = idx === active;
          return (
            <motion.div
              key={m.step}
              animate={{
                scale: isCurrent ? 1.03 : 1,
                borderColor: isCurrent ? "rgba(163, 230, 53, 0.6)" : "rgba(255, 255, 255, 0.1)",
              }}
              className="rounded-xl border bg-[#091230]/85 p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-lime-300">{m.step}</span>
                <span className="text-[10px] text-blue-200/70">{m.owner}</span>
              </div>
              <div className="text-sm font-semibold text-white">{m.label}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── Section 8 Widget: CRM / ERP / SAP Live Form + Pipeline Sync (directly inspired by recording!) ───────── */
function CrmErpSyncAnimation() {
  const records = [
    { name: "Apollo Power Systems", system: "SAP S/4HANA", stage: 0 },
    { name: "FinTrust Holdings", system: "Salesforce Cloud", stage: 1 },
    { name: "Meridian Logistics", system: "ERP Procurement", stage: 2 },
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % records.length), 2200);
    return () => clearInterval(id);
  }, [records.length]);

  const current = records[idx];

  return (
    <div className="rounded-2xl border border-fuchsia-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-stretch">
        {/* Left live input preview */}
        <div className="sm:col-span-2 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fuchsia-300">
            Live Connector
          </div>
          <div className="rounded-lg border border-white/10 bg-[#04091a] px-2.5 py-2 text-xs text-white truncate">
            {current.name}
          </div>
          <div className="rounded-lg border border-white/10 bg-[#04091a] px-2.5 py-2 text-xs text-cyan-300 truncate">
            {current.system}
          </div>
          <div className="rounded-lg bg-gradient-to-r from-fuchsia-500/80 to-blue-600/80 py-1.5 text-center text-[11px] font-semibold text-white">
            Syncing Workflow…
          </div>
        </div>

        {/* Right 3 pipeline columns */}
        <div className="sm:col-span-3 grid grid-cols-3 gap-2">
          {["Captured", "ERP Synced", "Customer 360°"].map((col, colIdx) => (
            <div key={col} className="rounded-xl border border-white/10 bg-white/[0.02] p-2.5">
              <div className="text-[10px] font-semibold text-blue-100/80 pb-1.5 border-b border-white/10 mb-2 truncate">
                {col}
              </div>
              {current.stage === colIdx ? (
                <motion.div
                  layoutId="crm-sync-card"
                  className="rounded-lg border border-fuchsia-400/50 bg-fuchsia-500/15 p-2 text-[11px] text-white font-medium"
                >
                  {current.name}
                </motion.div>
              ) : (
                <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2 text-[10px] text-blue-200/45">
                  Automated
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── Section 9 Widget: Resource & Manpower Talent Roster ───────── */
function ManpowerRosterAnimation() {
  const roles = [
    { role: "L3 SOC Analyst", certs: "CISSP · CEH", status: "Deployed" },
    { role: "Cloud Architect", certs: "AWS · Azure", status: "Ready 48h" },
    { role: "Full-Stack Lead", certs: "React · DevOps", status: "Active" },
  ];
  const [highlight, setHighlight] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setHighlight((h) => (h + 1) % roles.length), 2000);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <div className="rounded-2xl border border-teal-400/25 bg-[#060c22]/95 p-5 shadow-2xl shadow-blue-950/60 space-y-2.5">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-1">
        <span className="font-mono text-xs uppercase tracking-wider text-teal-200">
          Verified Talent Bench
        </span>
        <span className="font-mono text-[10px] text-teal-300">On-Site · Remote · Hybrid</span>
      </div>
      {roles.map((r, i) => (
        <motion.div
          key={r.role}
          animate={{
            borderColor: i === highlight ? "rgba(45, 212, 191, 0.6)" : "rgba(255, 255, 255, 0.08)",
            backgroundColor:
              i === highlight ? "rgba(45, 212, 191, 0.1)" : "rgba(255, 255, 255, 0.02)",
          }}
          className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
        >
          <div>
            <div className="text-xs sm:text-sm font-semibold text-white">{r.role}</div>
            <div className="font-mono text-[10px] text-blue-200/70">{r.certs}</div>
          </div>
          <span className="rounded-full bg-teal-500/15 border border-teal-400/30 px-2.5 py-0.5 text-[10px] font-medium text-teal-300">
            {r.status}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function ServiceVisualWidget({ id }: { id: string }) {
  switch (id) {
    case "soc-noc":
      return <SocNocAnimation />;
    case "vapt":
      return <VaptKanbanAnimation />;
    case "software-development":
      return <SoftwareDevAnimation />;
    case "cloud-hosting":
      return <CloudMigrationAnimation />;
    case "iso-certifications":
      return <IsoAuditAnimation />;
    case "managed-it":
      return <ManagedItAnimation />;
    case "consulting":
      return <ConsultingRoadmapAnimation />;
    case "crm-erp":
      return <CrmErpSyncAnimation />;
    case "resource-manpower":
      return <ManpowerRosterAnimation />;
    default:
      return null;
  }
}

/**
 * Prolibu-inspired vertical numbered service list with left sticky index rail
 * and scroll-animated interactive showcase cards for all 9 Cyberjeet services.
 */
export function ServicesListShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const updateActive = () => {
      const triggerY = window.innerHeight * 0.36;
      let current = 0;

      for (let i = 0; i < sectionRefs.current.length; i++) {
        const el = sectionRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = i;
        }
      }
      setActiveIndex((prev) => (prev !== current ? current : prev));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const scrollToService = useCallback((index: number) => {
    const target = sectionRefs.current[index];
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 118;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, []);
  const activeService = SERVICE_SECTIONS[activeIndex];
  const ActiveIcon = activeService.icon;
  const cardStoryLayout = false;

  return cardStoryLayout ? (
    <section id="services-showcase" className="relative pb-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">Our expertise</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">One technology partner. Every critical capability.</h2>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div className="space-y-5 pb-[18vh]">
            {SERVICE_SECTIONS.map((service, idx) => {
              const Icon = service.icon;
              const isActive = idx === activeIndex;
              return (
                <motion.article
                  key={service.id}
                  ref={(el) => { sectionRefs.current[idx] = el; }}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => { setActiveIndex(idx); scrollToService(idx); }}
                  className={`group relative min-h-[210px] cursor-pointer overflow-hidden rounded-2xl border p-6 transition-all duration-500 sm:min-h-[230px] ${isActive ? "border-cyan-300/70 bg-[#0b1c42] shadow-[0_18px_55px_-28px_rgba(34,211,238,0.9)]" : "border-blue-400/20 bg-[#070e28]/70 hover:border-blue-300/45 hover:bg-[#0b1634]"}`}
                >
                  <div className="absolute -right-8 -top-10 size-36 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40" style={{ background: service.accent }} />
                  <div className="relative flex items-start justify-between">
                    <span className={`font-mono text-xs ${isActive ? "text-cyan-300" : "text-blue-200/50"}`}>0{service.num}</span>
                    <span className="rounded-xl border border-white/10 bg-white/[0.04] p-2" style={{ color: service.accent }}><Icon className="size-5" /></span>
                  </div>
                  <div className="relative mt-8">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-200/70">{service.eyebrow}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{service.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-blue-100/65">{service.headline}</p>
                  </div>
                  {isActive && <motion.span layoutId="active-service-card" className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-cyan-300" />}
                </motion.article>
              );
            })}
          </div>

          <aside className="lg:sticky lg:top-28">
            <motion.div key={activeService.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }} className="overflow-hidden rounded-3xl border border-cyan-300/25 bg-[#070e28]/90 shadow-[0_30px_80px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <div className="relative overflow-hidden border-b border-white/10 p-6 sm:p-8">
                <div className="absolute -right-16 -top-24 size-64 rounded-full blur-3xl opacity-30" style={{ background: activeService.accent }} />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06]" style={{ color: activeService.accent }}><ActiveIcon className="size-5" /></span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">0{activeService.num} · {activeService.eyebrow}</span>
                  </div>
                  <h3 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl">{activeService.headline}</h3>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100/75 sm:text-base">{activeService.desc}</p>
                </div>
              </div>
              <div className="p-5 sm:p-7"><ServiceVisualWidget id={activeService.id} /></div>
              <div className="flex flex-col gap-5 border-t border-white/10 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                <ul className="space-y-2">{activeService.bullets.map((bullet) => <li key={bullet} className="flex gap-2 text-xs text-blue-100/80"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-cyan-300" />{bullet}</li>)}</ul>
                <Link to={activeService.link} className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20">Explore service <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  ) : (
    <section id="services-showcase" className="relative pb-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Mobile sticky compact index strip */}
        <div className="lg:hidden sticky top-[72px] z-30 mb-8">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-2xl border border-blue-400/25 bg-[#070f2b]/90 p-2 backdrop-blur-xl shadow-lg">
            {SERVICE_SECTIONS.map((s, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToService(idx)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                      : "text-blue-200/70 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-80">{s.num}</span>
                  <span className="whitespace-nowrap">{s.railLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex gap-8 xl:gap-12 items-start">
          {/* Prolibu-style Left Sticky Numbered Rail */}
          <aside className="hidden lg:block sticky top-32 w-44 xl:w-48 shrink-0 pt-2">
            <div className="relative pl-3 border-l border-blue-400/20 space-y-2.5">
              {SERVICE_SECTIONS.map((s, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollToService(idx)}
                    className="group relative flex w-full items-center gap-3 py-1.5 text-left cursor-pointer"
                  >
                    {active && (
                      <motion.span
                        layoutId="services-rail-indicator"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute -left-[13px] top-1 bottom-1 w-[2px] rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.85)]"
                      />
                    )}
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        active
                          ? "font-bold text-cyan-300"
                          : "text-blue-200/45 group-hover:text-white/80"
                      }`}
                    >
                      {s.num}
                    </span>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider transition-all duration-300 truncate ${
                        active
                          ? "opacity-100 translate-x-0 font-semibold text-white"
                          : "opacity-0 -translate-x-2 group-hover:opacity-75 group-hover:translate-x-0 text-blue-100/75"
                      }`}
                    >
                      {s.railLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main 9 Service Showcase Sections */}
          <div className="flex-1 min-w-0 space-y-24 md:space-y-32">
            {SERVICE_SECTIONS.map((service, idx) => {
              const Icon = service.icon;
              const isCentered = service.layout === "centered";
              const isVisualLeft = service.layout === "split-left";

              return (
                <motion.section
                  key={service.id}
                  id={service.id}
                  ref={(el) => {
                    sectionRefs.current[idx] = el;
                  }}
                  initial={{ opacity: 0, y: 44 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-3xl border border-blue-400/20 bg-[#070e28]/80 backdrop-blur-xl p-6 sm:p-8 lg:p-11 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.75)] overflow-hidden"
                >
                  {/* Subtle top accent glow */}
                  <div
                    className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full blur-3xl opacity-20"
                    style={{ background: service.accent }}
                    aria-hidden="true"
                  />

                  {isCentered ? (
                    <div className="relative z-10 space-y-8">
                      <div className="mx-auto max-w-2xl text-center">
                        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300 mb-3">
                          <Play className="size-2.5 fill-current" />
                          {service.eyebrow}
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                          {service.headline}
                        </h2>
                        <p className="mt-4 text-sm sm:text-base text-blue-100/75 leading-relaxed">
                          {service.desc}
                        </p>
                      </div>

                      <ServiceVisualWidget id={service.id} />

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/10">
                        <div className="flex flex-wrap gap-x-5 gap-y-2">
                          {service.bullets.map((b) => (
                            <span
                              key={b}
                              className="inline-flex items-center gap-1.5 text-xs text-blue-100/80"
                            >
                              <CheckCircle2 className="size-3.5 text-cyan-400 shrink-0" />
                              {b}
                            </span>
                          ))}
                        </div>
                        <Link
                          to={service.link}
                          className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-transform hover:scale-[1.03]"
                        >
                          Explore {service.title}
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      {/* Visual Widget Column */}
                      <div
                        className={`lg:col-span-6 ${isVisualLeft ? "lg:order-1" : "lg:order-2"}`}
                      >
                        <ServiceVisualWidget id={service.id} />
                      </div>

                      {/* Editorial Text Column */}
                      <div
                        className={`lg:col-span-6 ${isVisualLeft ? "lg:order-2" : "lg:order-1"}`}
                      >
                        <div className="flex items-center gap-2.5 mb-3">
                          <span
                            className="inline-flex size-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04]"
                            style={{ color: service.accent }}
                          >
                            <Icon className="size-4" />
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                            <Play className="size-2.5 fill-current" />
                            {service.eyebrow}
                          </span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.15]">
                          {service.headline}
                        </h2>

                        <p className="mt-4 text-sm sm:text-base text-blue-100/75 leading-relaxed">
                          {service.desc}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {service.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-xs sm:text-sm text-blue-100/85"
                            >
                              <Sparkles className="size-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <Link
                            to={service.link}
                            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-transform hover:scale-[1.03]"
                          >
                            Explore {service.title}
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.section>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Award,
  Briefcase,
  Bug,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCheck,
  GitBranch,
  Globe,
  Layers,
  LifeBuoy,
  LockKeyhole,
  Monitor,
  Network,
  Radar,
  RefreshCw,
  Search,
  Server,
  Settings,
  Shield,
  ShieldCheck,
  Smartphone,
  Terminal,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceDetail } from "@/data/services-data";

interface PanelTag {
  label: string;
  icon: LucideIcon;
}

interface ServiceVisualProfile {
  summary: string;
  stackNodes: [string, string, string, string];
  promptText: string;
  centerBadge: string;
  cloudBadge: string;
  panels: {
    tabIcon: LucideIcon;
    tags: PanelTag[];
    ctaLabel: string;
  }[];
}

const SERVICE_PROFILES: Record<string, ServiceVisualProfile> = {
  "soc-noc": {
    summary:
      "Unify 24×7 security monitoring, proactive threat hunting, and always-on infrastructure operations under one roof.",
    stackNodes: ["SIEM Core", "24×7 SOC Hub", "NOC Mesh", "SOAR Engine"],
    promptText: "Correlating SOC alerts & NOC telemetry live...",
    centerBadge: "24×7 SOC",
    cloudBadge: "SIEM · SOAR · UEBA · NOC",
    panels: [
      {
        tabIcon: Award,
        tags: [
          { label: "10+ Years Experience", icon: Award },
          { label: "Multi-Industry", icon: Building2 },
          { label: "Proven Playbooks", icon: FileCheck },
          { label: "L1–L3 Analysts", icon: Users },
        ],
        ctaLabel: "Speak With SOC Lead",
      },
      {
        tabIcon: Eye,
        tags: [
          { label: "Real-Time SIEM", icon: Activity },
          { label: "Threat Hunting", icon: Radar },
          { label: "Sub-Minute Triage", icon: Zap },
          { label: "Always-On NOC", icon: Server },
        ],
        ctaLabel: "Explore 24×7 Monitoring",
      },
      {
        tabIcon: Settings,
        tags: [
          { label: "On-Premises", icon: Server },
          { label: "Hybrid Cloud", icon: Cloud },
          { label: "Fully Managed", icon: ShieldCheck },
          { label: "SLA Driven", icon: CheckCircle2 },
        ],
        ctaLabel: "View Engagement Models",
      },
      {
        tabIcon: ShieldCheck,
        tags: [
          { label: "ISO 27001", icon: FileCheck },
          { label: "Audit Ready", icon: LockKeyhole },
          { label: "Proprietary Tools", icon: Cpu },
          { label: "Zero Trust", icon: Shield },
        ],
        ctaLabel: "Request Compliance Brief",
      },
    ],
  },

  vapt: {
    summary:
      "Identify vulnerabilities, simulate real-world attack vectors, and harden critical systems before attackers exploit them.",
    stackNodes: ["Web & API", "Red Team VAPT", "Cloud Audit", "Network Scan"],
    promptText: "Running authenticated penetration suite & exploit checks...",
    centerBadge: "OSCP · CEH",
    cloudBadge: "OWASP · CVSS · ISO · PCI",
    panels: [
      {
        tabIcon: Shield,
        tags: [
          { label: "BFSI & FinTech", icon: Building2 },
          { label: "Healthcare", icon: ShieldCheck },
          { label: "Enterprise SaaS", icon: Cloud },
          { label: "10+ Years", icon: Award },
        ],
        ctaLabel: "Scope Assessment",
      },
      {
        tabIcon: Bug,
        tags: [
          { label: "CEH & OSCP", icon: ShieldCheck },
          { label: "CISSP & CISA", icon: Award },
          { label: "ISO Auditors", icon: FileCheck },
          { label: "Manual + Auto", icon: Search },
        ],
        ctaLabel: "Meet Security Team",
      },
      {
        tabIcon: FileCheck,
        tags: [
          { label: "Tailored Scope", icon: Compass },
          { label: "PoC Exploits", icon: Terminal },
          { label: "Fix Verification", icon: CheckCircle2 },
          { label: "Exec Reports", icon: FileCheck },
        ],
        ctaLabel: "Book VAPT Audit",
      },
    ],
  },

  "software-development": {
    summary:
      "Simplify, accelerate, and engineer resilient software, web, and mobile products with one dedicated partner.",
    stackNodes: ["Web App", "Full-Stack Core", "Mobile App", "API Layer"],
    promptText: "Shipping web, mobile & API builds...",
    centerBadge: "DEVOPS",
    cloudBadge: "AWS · Azure · GCP · Private Cloud",
    panels: [
      {
        tabIcon: Layers,
        tags: [
          { label: "React & Next.js", icon: Code2 },
          { label: "Enterprise APIs", icon: Server },
          { label: "iOS & Android", icon: Smartphone },
          { label: "SaaS Portals", icon: Globe },
        ],
        ctaLabel: "Discuss Architecture",
      },
      {
        tabIcon: GitBranch,
        tags: [
          { label: "CI/CD Pipelines", icon: RefreshCw },
          { label: "Automated QA", icon: Zap },
          { label: "Rapid Sprints", icon: Terminal },
          { label: "Zero Downtime", icon: Cloud },
        ],
        ctaLabel: "Explore Delivery",
      },
      {
        tabIcon: ShieldCheck,
        tags: [
          { label: "OWASP Hardened", icon: LockKeyhole },
          { label: "SAST & VAPT", icon: ShieldCheck },
          { label: "ISO & SOC 2", icon: FileCheck },
          { label: "Zero Trust APIs", icon: Cpu },
        ],
        ctaLabel: "Start Secure Build",
      },
      {
        tabIcon: Cloud,
        tags: [
          { label: "AWS & Azure", icon: Cloud },
          { label: "Kubernetes", icon: Layers },
          { label: "GCP & Private", icon: Server },
          { label: "Auto-Scaling", icon: Zap },
        ],
        ctaLabel: "Plan Cloud Setup",
      },
    ],
  },

  "cloud-hosting": {
    summary:
      "Architect, migrate, and operate secure public, private, and hybrid cloud environments with zero business disruption.",
    stackNodes: ["AWS & Azure", "Cloud Fabric", "Private Node", "DR Cluster"],
    promptText: "Validating zero-downtime workload cutover...",
    centerBadge: "CLOUD OPS",
    cloudBadge: "AWS · Azure · GCP · Sovereign Cloud",
    panels: [
      {
        tabIcon: Compass,
        tags: [
          { label: "Cloud Strategy", icon: Compass },
          { label: "IaC Blueprints", icon: Code2 },
          { label: "Migration Waves", icon: RefreshCw },
          { label: "24×7 FinOps", icon: Zap },
        ],
        ctaLabel: "Plan Cloud Strategy",
      },
      {
        tabIcon: Cloud,
        tags: [
          { label: "Public Cloud", icon: Globe },
          { label: "Private Cloud", icon: LockKeyhole },
          { label: "Multi-Cloud", icon: Layers },
          { label: "Hybrid Edge", icon: Network },
        ],
        ctaLabel: "Compare Architectures",
      },
      {
        tabIcon: RefreshCw,
        tags: [
          { label: "Live Sync", icon: RefreshCw },
          { label: "Zero Downtime", icon: CheckCircle2 },
          { label: "Data Integrity", icon: Database },
          { label: "Cutover QA", icon: Activity },
        ],
        ctaLabel: "Schedule Migration",
      },
      {
        tabIcon: ShieldCheck,
        tags: [
          { label: "24×7 SOC & NOC", icon: Eye },
          { label: "Cloud Firewall", icon: Shield },
          { label: "IAM Hardening", icon: LockKeyhole },
          { label: "Compliance Guard", icon: FileCheck },
        ],
        ctaLabel: "Review Cloud Security",
      },
      {
        tabIcon: Zap,
        tags: [
          { label: "Right-Sizing", icon: Cpu },
          { label: "Auto-Scaling", icon: Activity },
          { label: "Cost Governance", icon: Settings },
          { label: "SLA Tuning", icon: Zap },
        ],
        ctaLabel: "Optimize Cloud Spend",
      },
      {
        tabIcon: Award,
        tags: [
          { label: "BFSI & Health", icon: Building2 },
          { label: "Manufacturing", icon: Server },
          { label: "10+ Years", icon: Award },
          { label: "Enterprise SLA", icon: ShieldCheck },
        ],
        ctaLabel: "Talk to Cloud Architects",
      },
    ],
  },

  "iso-certifications": {
    summary:
      "Streamline ISO certifications, IT audits, and regulatory compliance with practitioner-led governance frameworks.",
    stackNodes: ["ISO 27001", "Audit Core", "SOC 2", "DPDP / GDPR"],
    promptText: "Mapping controls & evidence for audit readiness...",
    centerBadge: "ISO · SOC 2",
    cloudBadge: "ISO 27001 · SOC 2 · GDPR · HIPAA",
    panels: [
      {
        tabIcon: Award,
        tags: [
          { label: "10+ Years", icon: Award },
          { label: "Enterprise IT", icon: Building2 },
          { label: "IT Governance", icon: ShieldCheck },
          { label: "Risk Controls", icon: LockKeyhole },
        ],
        ctaLabel: "Start Compliance Audit",
      },
      {
        tabIcon: FileCheck,
        tags: [
          { label: "Gap Assessment", icon: Search },
          { label: "Policy Drafting", icon: FileCheck },
          { label: "Staff Training", icon: Users },
          { label: "Remediation", icon: CheckCircle2 },
        ],
        ctaLabel: "Request Gap Analysis",
      },
      {
        tabIcon: Globe,
        tags: [
          { label: "Big 4 Audits", icon: Award },
          { label: "ISO 27001 / 9001", icon: Shield },
          { label: "SOC 2 & HIPAA", icon: LockKeyhole },
          { label: "PCI-DSS / DPDP", icon: FileCheck },
        ],
        ctaLabel: "Explore Frameworks",
      },
      {
        tabIcon: Compass,
        tags: [
          { label: "Custom Controls", icon: Settings },
          { label: "Zero Templates", icon: Compass },
          { label: "Clear Roadmaps", icon: Layers },
          { label: "Audit Sign-Off", icon: CheckCircle2 },
        ],
        ctaLabel: "Book Consultation",
      },
    ],
  },

  "managed-it": {
    summary:
      "Keep endpoints, servers, cloud infrastructure, and remote workforces performing reliably round the clock.",
    stackNodes: ["Endpoints", "Managed Core", "Patching", "Remote Desk"],
    promptText: "Monitoring endpoints, patching & SLA tickets...",
    centerBadge: "24×7 IT",
    cloudBadge: "ITIL · Azure · Endpoints · SLA",
    panels: [
      {
        tabIcon: Building2,
        tags: [
          { label: "BFSI & Gov", icon: Building2 },
          { label: "Healthcare", icon: ShieldCheck },
          { label: "Manufacturing", icon: Server },
          { label: "10+ Years", icon: Award },
        ],
        ctaLabel: "See Industry Coverage",
      },
      {
        tabIcon: Users,
        tags: [
          { label: "CCNA & CCNP", icon: Network },
          { label: "CISM & ITIL", icon: Shield },
          { label: "Azure & MCP", icon: Cloud },
          { label: "CompTIA", icon: Award },
        ],
        ctaLabel: "Meet Support Engineers",
      },
      {
        tabIcon: Layers,
        tags: [
          { label: "Endpoints", icon: Monitor },
          { label: "Servers & LAN", icon: Server },
          { label: "Cloud Apps", icon: Cloud },
          { label: "Patch Mgmt", icon: RefreshCw },
        ],
        ctaLabel: "Explore Managed Stack",
      },
      {
        tabIcon: Activity,
        tags: [
          { label: "Health Checks", icon: Activity },
          { label: "Auto-Alerts", icon: Zap },
          { label: "Zero Downtime", icon: CheckCircle2 },
          { label: "Capacity Plan", icon: Layers },
        ],
        ctaLabel: "Review Preventive Ops",
      },
      {
        tabIcon: LifeBuoy,
        tags: [
          { label: "Remote Helpdesk", icon: LifeBuoy },
          { label: "Instant Triage", icon: Zap },
          { label: "Global Hours", icon: Globe },
          { label: "L1–L3 Escalation", icon: Users },
        ],
        ctaLabel: "Activate Remote Support",
      },
    ],
  },

  consulting: {
    summary:
      "Translate digital transformation strategy into secure, scalable technology implementations with measurable ROI.",
    stackNodes: ["IT Strategy", "Advisory Core", "Cloud Arch", "SecOps"],
    promptText: "Aligning architecture roadmap & transformation KPIs...",
    centerBadge: "STRATEGY",
    cloudBadge: "PMP · ITIL · CISSP · Enterprise",
    panels: [
      {
        tabIcon: Compass,
        tags: [
          { label: "BFSI & Retail", icon: Building2 },
          { label: "Healthcare", icon: ShieldCheck },
          { label: "IT & SaaS", icon: Cloud },
          { label: "10+ Years", icon: Award },
        ],
        ctaLabel: "Speak With Advisors",
      },
      {
        tabIcon: Award,
        tags: [
          { label: "PMP Certified", icon: Briefcase },
          { label: "CISSP Security", icon: Shield },
          { label: "ITIL Delivery", icon: Settings },
          { label: "Platform Pros", icon: Layers },
        ],
        ctaLabel: "Meet Consultants",
      },
      {
        tabIcon: RefreshCw,
        tags: [
          { label: "IT Roadmaps", icon: Compass },
          { label: "Implementation", icon: Code2 },
          { label: "Risk Controls", icon: LockKeyhole },
          { label: "Managed Ops", icon: Server },
        ],
        ctaLabel: "See Delivery Model",
      },
      {
        tabIcon: Building2,
        tags: [
          { label: "Tailored Scope", icon: Settings },
          { label: "Goal Aligned", icon: CheckCircle2 },
          { label: "Agile Change", icon: Zap },
          { label: "Measurable ROI", icon: Activity },
        ],
        ctaLabel: "Book Strategy Call",
      },
    ],
  },

  "crm-erp": {
    summary:
      "Implement, customize, and integrate Salesforce, SAP, and ERP platforms tailored to real enterprise workflows.",
    stackNodes: ["Salesforce", "ERP & SAP Hub", "CRM Core", "API Sync"],
    promptText: "Syncing Salesforce pipelines & SAP ledger workflows...",
    centerBadge: "SAP · CRM",
    cloudBadge: "Salesforce · SAP · ERP · Integrations",
    panels: [
      {
        tabIcon: Award,
        tags: [
          { label: "Banking & Retail", icon: Building2 },
          { label: "Manufacturing", icon: Server },
          { label: "Healthcare", icon: ShieldCheck },
          { label: "10+ Years", icon: Award },
        ],
        ctaLabel: "Explore Case Fit",
      },
      {
        tabIcon: Database,
        tags: [
          { label: "Salesforce Pros", icon: Cloud },
          { label: "SAP Associates", icon: Layers },
          { label: "ERP Architects", icon: Settings },
          { label: "Data Migration", icon: Database },
        ],
        ctaLabel: "Meet Platform Team",
      },
      {
        tabIcon: Compass,
        tags: [
          { label: "Custom Workflows", icon: GitBranch },
          { label: "Role Dashboards", icon: Monitor },
          { label: "ERP Automation", icon: Zap },
          { label: "BI Reporting", icon: Activity },
        ],
        ctaLabel: "Design Your CRM/ERP",
      },
      {
        tabIcon: RefreshCw,
        tags: [
          { label: "Deployment", icon: Cloud },
          { label: "API Bridges", icon: Network },
          { label: "Tuning & SLA", icon: Settings },
          { label: "Managed Support", icon: LifeBuoy },
        ],
        ctaLabel: "Request Implementation",
      },
    ],
  },

  "resource-manpower": {
    summary:
      "Scale verified cybersecurity, cloud, network, and full-stack engineering talent on demand across flexible models.",
    stackNodes: ["SOC Talent", "Talent Engine", "Cloud Arch", "Dev Engineers"],
    promptText: "Matching vetted security & engineering specialists...",
    centerBadge: "TALENT",
    cloudBadge: "On-Site · Remote · Hybrid · Global",
    panels: [
      {
        tabIcon: Award,
        tags: [
          { label: "10+ Years", icon: Award },
          { label: "Cybersecurity", icon: Shield },
          { label: "Cloud & Net", icon: Cloud },
          { label: "Enterprise Apps", icon: Code2 },
        ],
        ctaLabel: "Discuss Talent Needs",
      },
      {
        tabIcon: Compass,
        tags: [
          { label: "Role Tailored", icon: Users },
          { label: "Domain Match", icon: Building2 },
          { label: "Fast Ramp-Up", icon: Zap },
          { label: "Compliance Fit", icon: FileCheck },
        ],
        ctaLabel: "Request Profiles",
      },
      {
        tabIcon: ShieldCheck,
        tags: [
          { label: "Pre-Vetted", icon: CheckCircle2 },
          { label: "Certified Pros", icon: Award },
          { label: "SOC & NOC", icon: Eye },
          { label: "Full-Stack", icon: Layers },
        ],
        ctaLabel: "View Skill Matrix",
      },
      {
        tabIcon: Globe,
        tags: [
          { label: "On-Site", icon: Building2 },
          { label: "Remote Teams", icon: Globe },
          { label: "Hybrid Pods", icon: Users },
          { label: "Flexible Terms", icon: RefreshCw },
        ],
        ctaLabel: "Explore Engagement",
      },
      {
        tabIcon: Briefcase,
        tags: [
          { label: "Managed IT", icon: Server },
          { label: "24×7 SOC/NOC", icon: ShieldCheck },
          { label: "ISO Audits", icon: FileCheck },
          { label: "Custom Builds", icon: Code2 },
        ],
        ctaLabel: "Partner With Cyberjeet",
      },
    ],
  },
};

const DEFAULT_PROFILE = SERVICE_PROFILES["software-development"];

function CardVisual({
  index,
  accent,
  profile,
}: {
  index: number;
  accent: string;
  profile: ServiceVisualProfile;
}) {
  const variant = index % 4;
  const [n0, n1, n2, n3] = profile.stackNodes;

  // Variant 0: Floating stacked modules + live status bar (Cosmoq card 1)
  if (variant === 0) {
    return (
      <div className="relative flex h-full min-h-[235px] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-white/[0.03] to-transparent p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full blur-3xl opacity-25"
          style={{ background: accent }}
        />

        <div className="space-y-2.5 pt-1">
          <div className="flex items-center gap-2.5">
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#0b1022]/90 px-3 py-2 text-xs text-white/65"
            >
              <Globe className="size-3.5 shrink-0 text-sky-400" />
              <span className="truncate">{n0}</span>
            </motion.div>
            <motion.div
              animate={{ x: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-1 items-center gap-2 rounded-xl border bg-[#0e192b] px-3 py-2 text-xs font-medium text-white"
              style={{
                borderColor: `${accent}55`,
                boxShadow: `0 0 20px -6px ${accent}55`,
              }}
            >
              <Cpu className="size-3.5 shrink-0" style={{ color: accent }} />
              <span className="truncate">{n1}</span>
            </motion.div>
          </div>

          <div className="flex items-center gap-2.5 pl-4">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#0b1022]/85 px-3 py-2 text-xs text-white/65">
              <Server className="size-3.5 shrink-0 text-cyan-300" />
              <span className="truncate">{n2}</span>
            </div>
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#0b1022]/85 px-3 py-2 text-xs text-white/65">
              <ShieldCheck className="size-3.5 shrink-0 text-blue-300" />
              <span className="truncate">{n3}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#080d1d]/95 px-3.5 py-2.5 font-mono text-[11px] text-white/80">
          <span
            className="size-2 shrink-0 rounded-full animate-pulse"
            style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
          />
          <span className="truncate">{profile.promptText}</span>
        </div>
      </div>
    );
  }

  // Variant 1: Concentric glowing radar orb emblem (Cosmoq card 2)
  if (variant === 1) {
    return (
      <div
        className="relative flex h-full min-h-[235px] items-center justify-center overflow-hidden rounded-xl"
        style={{
          background: `radial-gradient(circle at 70% 50%, ${accent}26, rgba(14,165,233,0.1) 42%, transparent 72%)`,
        }}
      >
        <motion.div
          animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute size-52 rounded-full border border-white/10"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute size-40 rounded-full border border-dashed"
          style={{ borderColor: `${accent}55` }}
        />
        <div
          className="relative flex size-24 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#0b1736] to-[#060b1d]"
          style={{ boxShadow: `0 0 45px -8px ${accent}80` }}
        >
          <span className="px-2 text-center font-display text-[11px] font-bold tracking-[0.16em] text-white">
            {profile.centerBadge}
          </span>
        </div>
      </div>
    );
  }

  // Variant 2: Floating top badges + luminous sphere on crosshairs (Cosmoq card 3)
  if (variant === 2) {
    return (
      <div className="relative flex h-full min-h-[235px] flex-col items-center justify-between overflow-hidden rounded-xl p-4">
        <div className="relative z-10 flex items-center gap-2.5">
          {[LockKeyhole, ShieldCheck, FileCheck, Cpu].map((Icon, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.6, delay: i * 0.25, repeat: Infinity, ease: "easeInOut" }}
              className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-[#0c1430]/90 shadow-sm"
              style={{ color: accent }}
            >
              <Icon className="size-3.5" />
            </motion.span>
          ))}
        </div>

        <div className="relative flex flex-1 w-full items-center justify-center">
          <div className="pointer-events-none absolute inset-x-4 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent" />
          <div
            className="pointer-events-none absolute inset-y-2 w-px"
            style={{
              background: `linear-gradient(to bottom, transparent, ${accent}55, transparent)`,
            }}
          />

          <motion.div
            animate={{ scale: [0.96, 1.05, 0.96] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            className="relative size-28 rounded-full shadow-[0_0_55px_-8px_rgba(56,189,248,0.5)]"
            style={{
              background: `radial-gradient(circle at 32% 30%, #bae6fd 0%, #2563eb 42%, #0b1330 78%, ${accent} 118%)`,
            }}
          />
        </div>
      </div>
    );
  }

  // Variant 3: Orbital cluster node
  return (
    <div
      className="relative flex h-full min-h-[235px] flex-col items-center justify-center overflow-hidden rounded-xl p-4"
      style={{
        background: `radial-gradient(circle at 60% 50%, ${accent}22, transparent 68%)`,
      }}
    >
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex size-36 items-center justify-center rounded-full border border-dashed border-sky-300/30"
        >
          <span
            className="absolute -top-1.5 size-3 rounded-full"
            style={{ background: accent, boxShadow: `0 0 12px ${accent}` }}
          />
          <span className="absolute -bottom-1.5 size-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
        </motion.div>
        <div
          className="absolute flex size-16 items-center justify-center rounded-2xl border bg-[#0b1636]/95"
          style={{
            borderColor: `${accent}45`,
            color: accent,
            boxShadow: `0 0 30px ${accent}40`,
          }}
        >
          <Layers className="size-7" strokeWidth={1.6} />
        </div>
      </div>

      <div
        className="mt-5 flex items-center gap-2 rounded-full border border-white/10 bg-[#080e24]/90 px-3 py-1 font-mono text-[10px]"
        style={{ color: accent }}
      >
        <span className="size-1.5 rounded-full animate-pulse" style={{ background: accent }} />
        {profile.cloudBadge}
      </div>
    </div>
  );
}

export function SoftwareWhyChooseShowcase({ data }: { data: ServiceDetail }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const profile = SERVICE_PROFILES[data.slug] ?? DEFAULT_PROFILE;

  useEffect(() => {
    const updateActive = () => {
      const targetY = window.innerHeight * 0.45;
      let best = 0;
      let bestDist = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          best = idx;
        }
      });

      setActiveIndex((prev) => (prev === best ? prev : best));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const jumpToCard = (idx: number) => {
    setActiveIndex(idx);
    cardRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative py-24 overflow-x-clip">
      <div className="container mx-auto max-w-7xl px-6">
        {/* Top Feature Header Row */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/65">
              <span className="size-2 rounded-[2px]" style={{ background: data.accent }} />
              Why Choose
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Why Choose <span style={{ color: data.accent }}>Cyberjeet</span>?
            </h2>
          </div>

          <p className="max-w-sm text-sm md:text-base leading-relaxed text-white/70">
            {profile.summary}
          </p>
        </div>

        {/* Sticky Split Grid (Left index tabs + Right dark feature showcase cards) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky tab list */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-2">
            {data.whyChoose.map((item, idx) => {
              const panel = profile.panels[idx % profile.panels.length];
              const TabIcon = panel.tabIcon;
              const isActive = activeIndex === idx;

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => jumpToCard(idx)}
                  className={`group relative flex w-full cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3.5 text-left transition-all duration-300 ${
                    isActive
                      ? "bg-white/[0.06] text-white"
                      : "text-white/45 hover:bg-white/[0.03] hover:text-white/80"
                  }`}
                >
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors"
                    style={
                      isActive
                        ? {
                            borderColor: `${data.accent}70`,
                            backgroundColor: `${data.accent}20`,
                            color: data.accent,
                          }
                        : {
                            borderColor: "rgba(255,255,255,0.1)",
                            backgroundColor: "rgba(255,255,255,0.04)",
                            color: "rgba(255,255,255,0.5)",
                          }
                    }
                  >
                    <TabIcon className="size-4" strokeWidth={1.8} />
                  </span>
                  <span className="font-medium text-sm sm:text-base">{item.title}</span>

                  {/* Active bottom subtle progress line */}
                  <span
                    className={`pointer-events-none absolute inset-x-4 bottom-0 h-px transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background: `linear-gradient(90deg, ${data.accent}, rgba(56,189,248,0.2), transparent)`,
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right stacked obsidian feature cards */}
          <div className="lg:col-span-8 space-y-6">
            {data.whyChoose.map((item, idx) => {
              const panel = profile.panels[idx % profile.panels.length];
              const isActive = activeIndex === idx;

              return (
                <motion.div
                  key={item.title}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`relative overflow-hidden rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
                    isActive ? "bg-[#050918]/95" : "border-white/10 bg-[#050918]/80"
                  }`}
                  style={
                    isActive
                      ? {
                          borderColor: `${data.accent}55`,
                          boxShadow: `0 24px 70px -20px rgba(3,10,36,0.9), 0 0 40px -22px ${data.accent}66`,
                        }
                      : undefined
                  }
                >
                  <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                    {/* Left content side of card */}
                    <div className="md:col-span-7 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-white/70 max-w-md">
                          {item.desc}
                        </p>

                        {/* 2x2 capability badge chips */}
                        <div className="mt-5 grid grid-cols-2 gap-2.5 max-w-md">
                          {panel.tags.map((tag) => {
                            const TagIcon = tag.icon;
                            return (
                              <div
                                key={tag.label}
                                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/80"
                              >
                                <TagIcon
                                  className="size-3.5 shrink-0"
                                  style={{ color: data.accent }}
                                />
                                <span className="truncate">{tag.label}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-6">
                        <Link
                          to="/contact"
                          className="group/btn inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.1]"
                        >
                          <span>{panel.ctaLabel}</span>
                          <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Right live animated illustration pane */}
                    <div className="md:col-span-5">
                      <CardVisual index={idx} accent={data.accent} profile={profile} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

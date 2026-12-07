import { motion } from "framer-motion";
import type { ServiceDetail } from "@/data/services-data";
import { GridBackground } from "@/components/fx/GridBackground";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { DeveloperDeskAnimation } from "@/components/fx/DeveloperDeskAnimation";
import { SocNocFlowAnimation } from "@/components/fx/SocNocFlowAnimation";
import { ScrollTypeIntro } from "@/components/fx/ScrollTypeIntro";
import { SoftwareWhyChooseShowcase } from "@/components/fx/SoftwareWhyChooseShowcase";
import { CTA } from "@/components/sections/CTA";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Briefcase,
  Bug,
  Building2,
  Check,
  Cloud,
  Code2,
  Compass,
  FileCheck,
  Globe,
  Layers,
  LifeBuoy,
  LockKeyhole,
  Monitor,
  Network,
  RefreshCw,
  Search,
  Server,
  Settings,
  Shield,
  ShieldCheck,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";

const OFFERING_ICONS: Record<string, LucideIcon[]> = {
  "soc-noc": [Shield, Globe],
  vapt: [ShieldCheck, Search, Bug],
  "software-development": [Code2, Globe, Smartphone],
  "cloud-hosting": [Cloud, LockKeyhole, RefreshCw, ShieldCheck, Server],
  "iso-certifications": [FileCheck, Search],
  "managed-it": [Monitor, Cloud, ShieldCheck],
  consulting: [Compass, Settings, Shield, Layers],
  "crm-erp": [Cloud, Settings, Building2, Users, RefreshCw],
  "resource-manpower": [Network, ShieldCheck, Code2, LifeBuoy, Briefcase, Users],
};

function SecureCloudDataFlow({ accent }: { accent: string }) {
  const records = ["Leads", "Orders", "Finance", "Support"];

  return (
    <div className="pointer-events-none relative mx-auto h-[320px] w-full max-w-[440px] select-none overflow-hidden rounded-3xl bg-white shadow-[0_28px_75px_-22px_rgba(3,10,36,0.6)]">
      {/* Soft borderless ambient glow on white background */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-55"
        style={{
          background: `radial-gradient(circle, ${accent}33 0%, rgba(14,165,233,0.16) 55%, transparent 75%)`,
        }}
      />

      {records.map((record, index) => {
        const positions = [
          "left-3 top-6",
          "right-3 top-12",
          "left-5 bottom-12",
          "right-5 bottom-5",
        ];
        return (
          <motion.div
            key={record}
            className={`absolute ${positions[index]} z-10 rounded-lg bg-white/95 px-3 py-2 font-mono text-[10px] font-medium text-slate-800 shadow-[0_10px_24px_-6px_rgba(15,23,42,0.16)]`}
            animate={{
              x: [0, index % 2 === 0 ? 74 : -70, 0],
              y: [0, index < 2 ? 54 : -50, 0],
              opacity: [0.75, 1, 0.75],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{
              duration: 3.8,
              delay: index * 0.55,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="mr-1.5 inline-block size-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.65)]" />
            {record}
          </motion.div>
        );
      })}

      <motion.div
        animate={{ scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 flex size-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-100/90 via-purple-50 to-cyan-100/90 shadow-[0_18px_50px_-10px_rgba(217,70,239,0.28)]"
      >
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-2 size-[calc(100%-1rem)] animate-[spin_14s_linear_infinite]"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#06b6d4"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
        </svg>
        <Cloud className="size-20 text-fuchsia-600" strokeWidth={1.35} />
        <motion.div
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="absolute -bottom-3 flex size-11 items-center justify-center rounded-xl bg-white text-amber-500 shadow-[0_10px_25px_-6px_rgba(245,158,11,0.38)]"
        >
          <LockKeyhole className="size-5" />
        </motion.div>
      </motion.div>

      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="absolute left-1/2 top-1/2 size-2 rounded-full bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.7)]"
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{
            x: [0, dot === 0 ? -112 : dot === 1 ? 112 : -94, 0],
            y: [0, dot === 0 ? -66 : dot === 1 ? 32 : 84, 0],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 2.7, delay: dot * 0.85, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ── Hero Section ── */
function Hero({ data }: { data: ServiceDetail }) {
  const Icon = data.icon;
  const showDeveloperScene = data.slug === "software-development";
  const showCloudDataScene = data.slug === "cloud-hosting";
  const showSocNocScene = data.slug === "soc-noc" || data.slug === "vapt";
  const hasRightScene = showDeveloperScene || showCloudDataScene || showSocNocScene;

  return (
    <section className="relative pt-48 pb-16">
      <GridBackground />
      <div
        className={`container mx-auto px-6 relative ${hasRightScene ? "max-w-7xl" : "max-w-5xl"}`}
      >
        {/* back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors mb-8"
          >
            <ArrowLeft className="size-4" />
            All Services
          </Link>
        </motion.div>

        <div
          className={
            hasRightScene ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center" : ""
          }
        >
          <div className={hasRightScene ? "lg:col-span-7" : ""}>
            <div className="flex items-start gap-6 mb-6">
              {/* icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                className="shrink-0 flex items-center justify-center size-16 md:size-20 rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, ${data.accent}20, ${data.accent}08)`,
                  border: `1px solid ${data.accent}30`,
                }}
              >
                <Icon
                  className="size-8 md:size-10"
                  style={{ color: data.accent }}
                  strokeWidth={1.5}
                />
              </motion.div>

              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="text-4xl md:text-5xl font-bold tracking-tight"
                >
                  {data.title}
                </motion.h1>
                {data.subtitle && (
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                    className="mt-3 text-lg md:text-xl font-semibold"
                    style={{ color: data.accent }}
                  >
                    {data.subtitle}
                  </motion.p>
                )}
              </div>
            </div>

            {/* accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 h-px origin-left max-w-2xl"
              style={{
                background: `linear-gradient(to right, ${data.accent}60, ${data.accent}10, transparent)`,
              }}
            />
          </div>

          {showDeveloperScene && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="lg:col-span-5"
            >
              <DeveloperDeskAnimation accent={data.accent} />
            </motion.div>
          )}
          {showCloudDataScene && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="lg:col-span-5"
            >
              <SecureCloudDataFlow accent={data.accent} />
            </motion.div>
          )}
          {showSocNocScene && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="lg:col-span-5"
            >
              <SocNocFlowAnimation variant={data.slug === "vapt" ? "vapt" : "soc-noc"} />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── Offerings Section ── */
function Offerings({ data }: { data: ServiceDetail }) {
  const rowIcons = OFFERING_ICONS[data.slug] ?? [];
  const leadText =
    data.slug === "soc-noc"
      ? "Continuous 24×7 security operations and infrastructure management working as one coordinated defense layer."
      : data.subtitle
        ? `${data.subtitle}. Specialized enterprise capabilities delivered end to end.`
        : `Specialized ${data.title} capabilities tailored for security, reliability, and scale.`;

  return (
    <section className="relative py-24 overflow-x-clip">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight"
            >
              What We <span style={{ color: data.accent }}>Offer</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-4 max-w-md text-base leading-relaxed text-white/70"
            >
              {leadText}
            </motion.p>
          </div>

          {/* Right vertical connected icon-ring list */}
          <div className="relative lg:col-span-7">
            {/* Vertical connector line through circle centers */}
            {data.offerings.length > 1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-6 top-8 bottom-12 w-px bg-gradient-to-b from-cyan-400/60 via-sky-400/35 to-white/10"
              />
            )}

            <div className="space-y-0">
              {data.offerings.map((offering, i) => {
                const RowIcon = rowIcons[i] ?? data.icon;
                const cleanTitle = offering.title.replace(/^[^\p{L}\p{N}]+/u, "");

                return (
                  <motion.div
                    key={offering.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="group relative flex items-start gap-6 sm:gap-8 border-b border-white/10 py-10 first:pt-2 last:border-b-0 last:pb-2"
                  >
                    {/* Circular glowing blue node */}
                    <div className="relative z-10 mt-0.5 shrink-0">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-2 rounded-full bg-sky-400/20 opacity-75 transition-transform duration-300 group-hover:scale-115"
                      />
                      <div className="relative flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#0ea5e9] via-[#1d6ff2] to-[#0f48c8] text-white shadow-[0_0_24px_rgba(14,165,233,0.45)] ring-4 ring-[#091536]">
                        <RowIcon className="size-5" strokeWidth={1.9} />
                      </div>
                    </div>

                    {/* Right editorial content */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                        {cleanTitle}
                      </h3>
                      <p className="mt-3 text-sm md:text-base leading-relaxed text-white/75 max-w-2xl">
                        {offering.desc}
                      </p>

                      {offering.bullets && offering.bullets.length > 0 && (
                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                          {offering.bullets.map((bullet, j) => (
                            <li key={j} className="flex items-start gap-2.5 text-sm text-white/75">
                              <Check
                                className="size-4 shrink-0 mt-0.5"
                                style={{ color: data.accent }}
                                strokeWidth={2.4}
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Benefits Section ── */
function Benefits({ data }: { data: ServiceDetail }) {
  return (
    <section className="relative py-20">
      <div className="container mx-auto max-w-5xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold tracking-tight mb-12"
        >
          Key <span style={{ color: data.accent }}>Benefits</span>
        </motion.h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group"
            >
              {/* accent dot + title */}
              <div className="flex items-center gap-3 mb-2">
                <div className="size-2 rounded-full shrink-0" style={{ background: data.accent }} />
                <h3 className="text-lg font-bold">{benefit.title}</h3>
              </div>
              <p className="text-sm md:text-base text-white/70 leading-relaxed pl-5">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Why Choose Section ── */
function WhyChoose({ data }: { data: ServiceDetail }) {
  return <SoftwareWhyChooseShowcase data={data} />;
}

/* ── Process Section ── */
function Process({ data }: { data: ServiceDetail }) {
  if (!data.process || data.process.length === 0) return null;

  return (
    <section className="relative py-20">
      <div className="container mx-auto max-w-5xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold tracking-tight mb-12"
        >
          Our <span style={{ color: data.accent }}>Process</span>
        </motion.h2>

        <div className="relative">
          {/* vertical connector line */}
          <div
            className="absolute left-4 md:left-[18px] top-6 bottom-6 w-px"
            style={{
              background: `linear-gradient(to bottom, ${data.accent}40, ${data.accent}10)`,
            }}
          />

          <div className="space-y-8">
            {data.process.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-6 relative"
              >
                {/* step number circle */}
                <div
                  className="shrink-0 flex items-center justify-center size-9 md:size-10 rounded-full text-sm font-mono font-bold z-10"
                  style={{
                    background: `${data.accent}15`,
                    border: `1px solid ${data.accent}40`,
                    color: data.accent,
                  }}
                >
                  {step.step}
                </div>

                <div>
                  <h3 className="text-lg md:text-xl font-bold mb-1">{step.title}</h3>
                  <p className="text-sm md:text-base text-white/70 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Main Page Component ── */
export function ServiceDetailPage({ data }: { data: ServiceDetail }) {
  return (
    <>
      <ProlibuSquaresBg />
      <Hero data={data} />
      <ScrollTypeIntro intro={data.intro} accent={data.accent} />
      <Offerings data={data} />
      <Benefits data={data} />
      <WhyChoose data={data} />
      <Process data={data} />
      <CTA />
    </>
  );
}

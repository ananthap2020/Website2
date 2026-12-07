import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { GridBackground } from "@/components/fx/GridBackground";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { ArrowLeft, Check, Network } from "lucide-react";

export const Route = createFileRoute("/products_/nms")({
  head: () => ({
    meta: [
      { title: "Network Management System (NMS) — Cyberjeet" },
      {
        name: "description",
        content:
          "Cyberjeet Network Management System (NMS) provides intelligent, real-time monitoring of network health, device performance, and reliable enterprise connectivity.",
      },
    ],
    links: [{ rel: "canonical", href: "/products/nms" }],
  }),
  component: NMSPage,
});

const BENEFITS = [
  {
    title: "Complete Network Visibility",
    desc: "Monitor all routers, switches, firewalls, servers, and virtualized environments from a single console.",
  },
  {
    title: "Proactive Fault Detection",
    desc: "Get real-time alerts on network health anomalies and link failures before they impact business operations.",
  },
  {
    title: "Traffic & Bandwidth Analysis",
    desc: "Analyze flow data (NetFlow, sFlow) to identify bandwidth hogs, optimize performance, and plan capacity.",
  },
  {
    title: "Dynamic Topology Mapping",
    desc: "Automatically discover network devices and generate live, interactive topology maps for easy troubleshooting.",
  },
  {
    title: "Configuration Management",
    desc: "Automate configuration backups, trace historical changes, and audit compliance across network hardware.",
  },
];

const WHY_CHOOSE = [
  {
    title: "Enterprise-Grade Scalability",
    desc: "Architected to scale from a single local office to complex, distributed global infrastructures.",
  },
  {
    title: "Low Overhead Monitoring",
    desc: "Uses efficient, secure polling protocols that deliver high precision without degrading network performance.",
  },
  {
    title: "Root-Cause Intelligence",
    desc: "Automatically groups related alarms and pinpoints the exact origin of network outages.",
  },
  {
    title: "Role-Based Custom Dashboards",
    desc: "Customizable, real-time dashboards tailored for NOC engineers, sysadmins, and management.",
  },
  {
    title: "Compliance & Audit Readiness",
    desc: "Maintain historical uptime, configuration logs, and SLA compliance data for operational audits.",
  },
];

function NMSPage() {
  return (
    <div className="relative">
      <ProlibuSquaresBg />
      {/* Hero Section */}
      <section className="relative pt-48 pb-16">
        <GridBackground />
        <div className="container mx-auto max-w-6xl px-6 relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors mb-8"
            >
              <ArrowLeft className="size-4" />
              All Products
            </Link>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                className="mb-6 inline-flex items-center justify-center size-16 md:size-20 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(34, 211, 238, 0.08))",
                  border: "1px solid rgba(59, 130, 246, 0.3)",
                }}
              >
                <Network className="size-8 md:size-10 text-blue-400" strokeWidth={1.5} />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
              >
                Cyberjeet <span className="text-gradient">NMS</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className="text-base md:text-lg text-white/80 leading-relaxed mb-6">
                  Cyberjeet Network Management System (NMS) is an intelligent, real-time monitoring
                  and management solution designed to keep enterprise networks performing at their
                  best. From server health and switch configurations to traffic routing and latency
                  monitoring, NMS provides the tools you need to avoid downtime and secure your
                  connections.
                </p>
                <p className="text-base md:text-lg text-white/80 leading-relaxed">
                  With interactive map visualization and customizable alerts, NOC teams can identify
                  anomalies instantly, streamline troubleshooting, and guarantee continuous service
                  delivery across all locations.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex-1 w-full"
            >
              <div className="relative rounded-2xl overflow-hidden glass border-gradient shadow-2xl shadow-blue-500/20">
                <img
                  src="/nms.png"
                  alt="Cyberjeet Network Management System Dashboard"
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-12"
          >
            Key <span className="text-blue-400">Benefits</span>
          </motion.h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group glass border-gradient rounded-2xl p-6 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center size-8 rounded-full bg-blue-400/10 shrink-0">
                    <Check className="size-4 text-blue-400" strokeWidth={3} />
                  </div>
                  <h3 className="text-lg font-bold">{benefit.title}</h3>
                </div>
                <p className="text-sm md:text-base text-white/70 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="relative py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-12 text-center"
          >
            Why Choose <span className="text-blue-400">Cyberjeet NMS</span>?
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {WHY_CHOOSE.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-start gap-4 md:gap-6 p-6 glass rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors"
              >
                <div className="mt-1 flex items-center justify-center size-10 rounded-xl bg-blue-400/10 border border-blue-400/20 shrink-0">
                  <span className="text-blue-400 font-mono text-sm font-bold">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm md:text-base text-white/70">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom CTA */}
      <section className="relative py-24 overflow-hidden border-t border-border/50">
        <div className="absolute inset-0 bg-blue-900/10"></div>
        <div className="container mx-auto max-w-4xl px-6 relative text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-bold mb-6"
          >
            Ready to Gain Real-Time Network Clarity?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-muted-foreground mb-10 max-w-3xl mx-auto"
          >
            With Cyberjeet's Network Management System, you ensure maximum uptime, optimal bandwidth
            allocation, and secure connectivity across your entire organizational footprint.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

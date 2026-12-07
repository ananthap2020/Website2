import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { GridBackground } from "@/components/fx/GridBackground";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { ArrowLeft, Check, Server } from "lucide-react";

export const Route = createFileRoute("/products_/asset-management")({
  head: () => ({
    meta: [
      { title: "Asset Management Suite — Cyberjeet" },
      {
        name: "description",
        content:
          "Cyberjeet Asset Management Suite (CAMS) is an intelligent, all-in-one solution designed to help organizations gain complete visibility and control over their IT assets.",
      },
    ],
    links: [{ rel: "canonical", href: "/products/asset-management" }],
  }),
  component: AssetManagementPage,
});

const BENEFITS = [
  {
    title: "Complete Visibility",
    desc: "Real-time tracking of hardware, software, and cloud-based assets.",
  },
  {
    title: "Cost Optimization",
    desc: "Identify underutilized assets, eliminate redundancies, and optimize license usage.",
  },
  {
    title: "Compliance Assurance",
    desc: "Stay compliant with software licensing, audits, and regulatory requirements.",
  },
  {
    title: "Improved Decision Making",
    desc: "Data-driven insights for better procurement and resource allocation.",
  },
  {
    title: "Lifecycle Management",
    desc: "Track assets from acquisition to retirement, ensuring maximum value.",
  },
];

const WHY_CHOOSE = [
  {
    title: "Unified Platform",
    desc: "Manage IT assets, licenses, and configurations from a single interface.",
  },
  {
    title: "Automation & Alerts",
    desc: "Automated discovery, updates, and notifications for asset changes.",
  },
  {
    title: "Scalability",
    desc: "Designed for businesses of all sizes—from startups to large enterprises.",
  },
  {
    title: "Seamless Integration",
    desc: "Works smoothly with ITSM, patch management, and other security tools.",
  },
  {
    title: "Enhanced Security",
    desc: "Detect unauthorized or rogue assets in your network instantly.",
  },
];

function AssetManagementPage() {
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
                    "linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(59, 130, 246, 0.08))",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                }}
              >
                <Server className="size-8 md:size-10 text-purple-400" strokeWidth={1.5} />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
              >
                Cyberjeet <span className="text-gradient">Asset Management Suite</span> (CAMS)
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className="text-base md:text-lg text-white/80 leading-relaxed mb-6">
                  Cyberjeet Asset Management Suite (CAMS) is an intelligent, all-in-one solution
                  designed to help organizations gain complete visibility and control over their IT
                  assets. From hardware and software inventory to license compliance and lifecycle
                  tracking, CAMS simplifies the way enterprises manage their resources.
                </p>
                <p className="text-base md:text-lg text-white/80 leading-relaxed">
                  With a centralized dashboard and automated reporting, businesses can ensure
                  accurate asset records, reduce costs, and maximize ROI from their technology
                  investments.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex-1 w-full"
            >
              <div className="relative rounded-2xl overflow-hidden glass border-gradient shadow-2xl shadow-purple-500/20">
                <img
                  src="/asset.png"
                  alt="Cyberjeet Asset Management Suite"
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
            Key <span className="text-purple-400">Benefits</span>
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
                  <div className="flex items-center justify-center size-8 rounded-full bg-purple-400/10 shrink-0">
                    <Check className="size-4 text-purple-400" strokeWidth={3} />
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
            Why Choose <span className="text-purple-400">Cyberjeet CAMS</span>?
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {WHY_CHOOSE.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-start gap-4 md:gap-6 p-6 glass rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors"
              >
                <div className="mt-1 flex items-center justify-center size-10 rounded-xl bg-purple-400/10 border border-purple-400/20 shrink-0">
                  <span className="text-purple-400 font-mono text-sm font-bold">{i + 1}</span>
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
        <div className="absolute inset-0 bg-purple-900/10"></div>
        <div className="container mx-auto max-w-4xl px-6 relative text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-bold mb-6"
          >
            Ready to Secure and Optimize Your Business 24x7?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-muted-foreground mb-10 max-w-3xl mx-auto"
          >
            With Cyberjeet's Asset Management Tool, you gain complete visibility, control, and
            optimization of your IT assets—ensuring your resources are efficiently tracked, secure,
            and always audit-ready.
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

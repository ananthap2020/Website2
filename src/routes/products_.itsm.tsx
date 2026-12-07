import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { GridBackground } from "@/components/fx/GridBackground";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { ArrowLeft, Check, HelpCircle, Workflow } from "lucide-react";

export const Route = createFileRoute("/products_/itsm")({
  head: () => ({
    meta: [
      { title: "ITSM Tool — Cyberjeet" },
      {
        name: "description",
        content:
          "Cyberjeet ITSM (IT Service Management) tool that streamlines operations, automates workflows, and helps deliver better IT services.",
      },
    ],
    links: [{ rel: "canonical", href: "/products/itsm" }],
  }),
  component: ITSMPage,
});

const BENEFITS = [
  {
    title: "Streamlined Service Operations",
    desc: "Centralize ticketing, request fulfillment, and service workflows in one place.",
  },
  {
    title: "Automation & Faster Resolution",
    desc: "Reduce manual effort using rule-based routing, auto-assignments, and SLA triggers.",
  },
  {
    title: "Improved Visibility & Reporting",
    desc: "Get clear dashboards for ticket status, backlog, SLA compliance, and performance trends.",
  },
  {
    title: "Consistent IT Service Delivery",
    desc: "Standardize incident, problem, and change processes for reliable outcomes.",
  },
  {
    title: "Seamless Collaboration",
    desc: "Enable communication between teams with shared context and unified ownership.",
  },
];

const WHY_CHOOSE = [
  {
    title: "Workflow-Driven by Design",
    desc: "Model real operational processes with flexible automation and approval flows.",
  },
  {
    title: "SLA Compliance Built-In",
    desc: "Track response/resolution targets and get alerts when SLAs are at risk.",
  },
  {
    title: "Knowledge Management",
    desc: "Capture solutions and reduce repeat incidents through searchable knowledge bases.",
  },
  {
    title: "Integration Ready",
    desc: "Connect with existing tools and processes for smoother service management.",
  },
  {
    title: "Audit-Friendly Operations",
    desc: "Maintain consistent, traceable records for operational reviews and compliance.",
  },
];

function ITSMPage() {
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
                    "linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.08))",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                }}
              >
                <Workflow className="size-8 md:size-10 text-purple-400" strokeWidth={1.5} />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
              >
                Cyberjeet <span className="text-gradient from-purple-400 to-pink-500">ITSM</span>{" "}
                Tool
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className="text-base md:text-lg text-white/80 leading-relaxed mb-6">
                  Cyberjeet ITSM streamlines operations, automates service workflows, and helps
                  teams deliver consistent IT services. From incident handling to request
                  fulfillment, it provides the structure and visibility needed for reliable
                  outcomes.
                </p>
                <p className="text-base md:text-lg text-white/80 leading-relaxed">
                  With configurable workflows, SLA insights, and knowledge-driven resolution, ITSM
                  improves customer experience and reduces operational overhead.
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
                <img src="/asset.png" alt="Cyberjeet ITSM" className="w-full h-auto object-cover" />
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
            Why Choose <span className="text-purple-400">Cyberjeet ITSM</span>?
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
            Ready to deliver IT services the right way?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-muted-foreground mb-10 max-w-3xl mx-auto"
          >
            With Cyberjeet's ITSM tool, you get automated workflows, SLA visibility, and
            knowledge-driven resolution—so your service teams move faster and customers stay
            happier.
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

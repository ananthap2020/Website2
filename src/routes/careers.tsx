import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { SectionHeading } from "@/components/fx/SectionHeading";
import { Sparkles, Users, Rocket, HeartHandshake } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Cyberjeet" },
      {
        name: "description",
        content:
          "Join the future of innovation. Build secure systems at enterprise scale with Cyberjeet.",
      },
      { property: "og:title", content: "Careers at Cyberjeet" },
      {
        property: "og:description",
        content: "Innovation, collaboration and ideapreneurship culture.",
      },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

const VALUES = [
  { icon: Sparkles, t: "Ideapreneurship", d: "Every engineer is an entrepreneur of their ideas." },
  { icon: Users, t: "Collaboration", d: "Pair-driven, document-everything, no silos." },
  { icon: Rocket, t: "Ship fast", d: "We measure outcomes, not hours." },
  { icon: HeartHandshake, t: "Care", d: "We invest in your growth and your wellbeing." },
];

function CareersPage() {
  return (
    <div className="relative">
      <ProlibuSquaresBg />
      <section className="relative pt-48 pb-16">
        <div className="container mx-auto max-w-5xl px-6 text-center relative">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-semibold tracking-tight"
          >
            Join the future of <span className="text-gradient">innovation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
          >
            Cyberjeet empowers employees through innovation, collaboration and an ideapreneurship
            culture. We're hiring across security, cloud, AI and product engineering.
          </motion.p>
          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-full bg-gradient-cyber px-6 py-3 text-sm font-medium text-primary-foreground glow-cyan"
          >
            Explore Careers
          </Link>
        </div>
      </section>

      <section className="relative py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Culture"
            title={
              <>
                What we <span className="text-gradient">stand for</span>.
              </>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.t}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass border-gradient rounded-2xl p-6"
                >
                  <Icon className="size-6 text-primary mb-3" />
                  <h3 className="font-semibold">{v.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Counter } from "@/components/fx/Counter";
import { SectionHeading } from "@/components/fx/SectionHeading";

const KPIS = [
  { n: 5, s: "+", l: "Years building secure systems" },
  { n: 250, s: "+", l: "Enterprise engagements" },
  { n: 24, s: "×7", l: "SOC & NOC coverage" },
  { n: 15, s: "+", l: "Countries served" },
];

export function AboutPreview() {
  return (
    <section className="relative py-28">
      <div className="container mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Cyberjeet"
          title={
            <>
              Built for the <span className="text-gradient">enterprise era</span>.
            </>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {KPIS.map((k, i) => (
            <motion.div
              key={k.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass border-gradient rounded-2xl p-6"
            >
              <div className="font-display text-4xl md:text-5xl font-semibold text-gradient">
                <Counter to={k.n} suffix={k.s} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{k.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { WHY } from "@/data/site";
import { SectionHeading } from "@/components/fx/SectionHeading";

export function WhyBento() {
  return (
    <section className="relative py-28">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Why Cyberjeet"
          title={
            <>
              Engineered for <span className="text-gradient">trust at scale</span>.
            </>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(180px,auto)]">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                whileHover={{ scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl glass border-gradient p-6 transition-shadow hover:glow-cyan"
              >
                <div className="absolute -right-16 -top-16 size-48 rounded-full bg-accent/15 blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
                <Icon className="size-6 text-primary mb-4" />
                <h3 className="text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

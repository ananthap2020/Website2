import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/site";
import { SectionHeading } from "@/components/fx/SectionHeading";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function MockPanel({ index }: { index: number }) {
  const bars = [70, 92, 48, 81, 64];
  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-background/60 p-4 font-mono text-[10px] text-muted-foreground">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-red-500/70" />
        <span className="size-2 rounded-full bg-yellow-500/70" />
        <span className="size-2 rounded-full bg-green-500/70" />
        <span className="ml-2 text-[10px] uppercase tracking-widest text-muted-foreground">
          cyberjeet.io / panel
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {["Healthy", "Risks", "Patched"].map((t, i) => (
          <div key={t} className="rounded-md border border-white/10 bg-white/[0.02] p-2">
            <div className="text-foreground/90">{t}</div>
            <div className="mt-1 text-base text-primary">{[1284, 37, 982][i]}</div>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-1.5 h-16">
        {bars.map((b, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${b}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 + i * 0.06 }}
            className="flex-1 rounded-t bg-gradient-to-t from-primary/80 to-accent/80"
          />
        ))}
      </div>
    </div>
  );
}

export function Products() {
  return (
    <section className="relative py-28">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Products"
          title={
            <>
              Enterprise solutions <span className="text-gradient">built to simplify </span>IT
              operations
            </>
          }
          sub="Battle-tested enterprise products engineered in-house to automate patching, asset visibility, and compliance."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => {
            const Icon = p.icon;
            const CardContent = (
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition-colors group-hover:bg-white/10 flex flex-col items-start text-left">
                <div
                  className={`mb-6 inline-flex rounded-2xl bg-gradient-to-br p-3 shadow-lg ${p.color} bg-opacity-20`}
                >
                  <Icon className="size-8 text-white" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.desc}</p>

                {p.link && (
                  <div className="mt-6 inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors mt-auto pt-4">
                    Learn more <ArrowRight className="ml-2 size-4" />
                  </div>
                )}
                <MockPanel index={i} />
              </div>
            );

            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group h-full"
              >
                {p.link ? (
                  <Link to={p.link} className="block h-full">
                    {CardContent}
                  </Link>
                ) : (
                  CardContent
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

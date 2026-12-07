import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";
import { SectionHeading } from "@/components/fx/SectionHeading";

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(id);
  }, []);
  const t = TESTIMONIALS[i];
  return (
    <section className="relative py-28">
      <div className="container mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              What <span className="text-gradient">enterprise leaders</span> say.
            </>
          }
        />
        <div className="relative rounded-3xl glass border-gradient p-10 md:p-14 min-h-[280px] overflow-hidden">
          <Quote className="absolute -left-2 -top-2 size-24 text-primary/15" />
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <blockquote className="relative text-lg md:text-2xl leading-relaxed text-foreground/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <div className="size-12 rounded-full bg-gradient-cyber" />
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-primary" : "w-4 bg-white/15 hover:bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { MagneticButton } from "@/components/fx/MagneticButton";

export function CTA() {
  return (
    <section className="relative py-28">
      <div className="container mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl glass border-gradient p-10 md:p-16 text-center"
        >
          <div className="pointer-events-none absolute inset-0 radial-fade" />
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
          <ShieldCheck className="relative mx-auto mb-5 size-10 text-primary" />
          <h2 className="relative text-3xl md:text-5xl font-semibold">
            Build a Stronger, More <span className="text-gradient">Resilient Enterprise</span>
          </h2>
          <p className="relative mt-4 text-muted-foreground max-w-xl mx-auto">
            Talk to a Cyberjeet architect. We'll map your risk surface, model the ROI, and design a
            path forward — in days, not quarters.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <MagneticButton to="/contact">
              Request Free Demo <ArrowRight className="size-4" />
            </MagneticButton>
            <MagneticButton to="/services" variant="ghost">
              Explore Services
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

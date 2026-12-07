import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { GridBackground } from "@/components/fx/GridBackground";
import { Globe } from "./Globe";

// const floats = [
//   { icon: ShieldCheck, label: "5+ Years Experience", x: "-left-6 top-8", d: 0 },
//   { icon: Activity, label: "24×7 SOC & NOC", x: "-right-6 top-8", d: 0.15 },
//   { icon: Globe2, label: "Global Enterprise", x: "-left-6 bottom-20", d: 0.3 },
//   { icon: Sparkles, label: "AI-Driven Security", x: "-right-6 bottom-20", d: 0.45 },
// ];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      <GridBackground />

      {/* Globe canvas — no animation, renders centered immediately */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 translate-y-6 md:translate-y-8"
        style={{ opacity: 0.92 }}
      >
        <Globe />
      </div>

      <div className="container mx-auto max-w-6xl px-6 text-center relative">
        {/* Badge pill — appears after globe is painted */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1, ease: "easeOut" }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-primary"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-primary/60 pulse-ring" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Enterprise Cybersecurity · Development · Cloud · AI
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-semibold tracking-tight leading-[1.02]"
        >
          <>
            Secure. <span className="text-gradient">Scale. Transform.</span>
          </>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.4, ease: "easeOut" }}
          className="mx-auto mt-7 max-w-2xl text-base md:text-lg text-muted-foreground"
        >
          Cyberjeet is your trusted partner for end-to-end IT, Cybersecurity, Cloud, and Digital
          Transformation — helping enterprises stay secure, resilient and future-ready.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.55, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton to="/contact">
            Request Free Demo <ArrowRight className="size-4" />
          </MagneticButton>
          <MagneticButton to="/services" variant="ghost">
            <Play className="size-4" /> Explore Services
          </MagneticButton>
        </motion.div>

        {/* floating stat chips */}
        {/* <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto hidden h-full max-w-5xl md:block">
          {floats.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 + f.d }}
                className={`absolute ${f.x} animate-float`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <div className="glass border-gradient flex items-center gap-2 rounded-2xl px-4 py-2 text-xs text-foreground">
                  <Icon className="size-4 text-primary" />
                  {f.label}
                </div>
              </motion.div>
            );
          })}
        </div> */}
      </div>

      {/* bottom subtle fade preserving 3D squares behind Hero */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#0a1638]/20" />
    </section>
  );
}

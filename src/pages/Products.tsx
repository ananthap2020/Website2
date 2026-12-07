import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { ProductsStackShowcase } from "@/components/sections/ProductsStackShowcase";
import { CTA } from "@/components/sections/CTA";

export function ProductsPage() {
  const scrollToShowcase = () => {
    const el = document.getElementById("products-showcase");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative">
      <ProlibuSquaresBg />

      {/* Prolibu-inspired Cobalt 3D Squares Hero */}
      <section className="relative min-h-[84vh] md:min-h-[88vh] flex flex-col items-center justify-center pt-32 pb-16 px-6 text-center">
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-500/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.26em] text-cyan-200 backdrop-blur-md"
          >
            <span className="size-1.5 rounded-full bg-cyan-300 animate-pulse" />
            Our Products · Enterprise Suite
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.06] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
          >
            Enterprise solutions <span className="text-gradient">built to simplify</span> IT
            operations.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-blue-100/80 leading-relaxed"
          >
            Battle-tested software platforms engineered in-house to automate patching, asset
            visibility, service workflows, and real-time network intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={scrollToShowcase}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-blue-950/50 transition-transform hover:scale-[1.03] cursor-pointer"
            >
              Explore Platforms
              <ArrowDown className="size-4" />
            </button>
            <MagneticButton to="/contact" variant="ghost">
              Request Free Demo <ArrowRight className="size-4" />
            </MagneticButton>
          </motion.div>

          {/* Prolibu-style Animated Scroll Mouse Indicator */}
          <motion.button
            type="button"
            onClick={scrollToShowcase}
            aria-label="Scroll to product cards"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-14 mx-auto flex h-11 w-7 items-start justify-center rounded-full border-2 border-white/55 bg-blue-950/30 p-1.5 backdrop-blur-sm transition-colors hover:border-cyan-300 cursor-pointer"
          >
            <motion.span
              animate={{ y: [0, 14, 0], opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="block h-2 w-1 rounded-full bg-white"
            />
          </motion.button>
        </div>
      </section>

      <ProductsStackShowcase />
      <CTA />
    </div>
  );
}

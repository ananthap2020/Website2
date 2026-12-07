import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICES } from "@/data/site";
import { SERVICE_DETAILS } from "@/data/services-data";

const ACCENTS = [
  "#00F0FF",
  "#38BDF8",
  "#60A5FA",
  "#818CF8",
  "#22D3EE",
  "#38BDF8",
  "#7B61FF",
  "#00D1FF",
  "#34D399",
];

/**
 * Sticky Left 3D Isometric Stacked Deck inspired by the reference screen recording:
 * the currently scrolled service card rises to the top of the tilted isometric stack
 * with its label illuminated in ice-blue/cyan, while earlier cards layer cleanly below.
 */
function IsometricServiceDeck({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const activeService = SERVICES[activeIndex] ?? SERVICES[0];
  const ActiveIcon = activeService.icon;
  const activeAccent = ACCENTS[activeIndex % ACCENTS.length];

  return (
    <div className="flex flex-col items-center">
      {/* 3D Isometric Tilted Card Stack */}
      <div
        className="relative w-full max-w-[340px] h-[340px] sm:h-[370px] flex items-center justify-center select-none"
        style={{ perspective: "1100px" }}
      >
        <div
          className="relative w-[240px] sm:w-[270px] h-[165px] sm:h-[185px]"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(52deg) rotateZ(-36deg)",
          }}
        >
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            const accent = ACCENTS[i % ACCENTS.length];
            const isActive = i === activeIndex;
            const offset = i - activeIndex;
            // Keep cards cleanly stacked vertically in Z/Y isometric order;
            // active card floats highest with crisp ice-blue face
            const translateZ = isActive ? 36 : -Math.abs(offset) * 14 - (i < activeIndex ? 12 : 0);
            const translateY = offset * 10;
            const numLabel = String(i + 1).padStart(2, "0");

            return (
              <motion.button
                key={service.title}
                type="button"
                onClick={() => onSelect(i)}
                aria-label={`Jump to ${service.title}`}
                initial={false}
                animate={{
                  transform: `translate3d(0px, ${translateY}px, ${translateZ}px) scale(${
                    isActive ? 1.03 : 0.96
                  })`,
                  opacity: isActive ? 1 : Math.max(0.24, 0.72 - Math.abs(offset) * 0.14),
                }}
                transition={{ type: "spring", stiffness: 210, damping: 24 }}
                className="absolute inset-0 w-full h-full rounded-xl border text-left cursor-pointer overflow-hidden"
                style={{
                  zIndex: isActive ? 30 : 20 - Math.abs(offset),
                  borderColor: isActive ? accent : "rgba(148, 163, 184, 0.32)",
                  background: isActive
                    ? "linear-gradient(145deg, rgba(224, 244, 255, 0.96) 0%, rgba(196, 232, 255, 0.92) 55%, rgba(147, 213, 255, 0.88) 100%)"
                    : "linear-gradient(145deg, rgba(11, 20, 52, 0.82) 0%, rgba(7, 13, 36, 0.88) 100%)",
                  boxShadow: isActive
                    ? `0 22px 45px -12px rgba(0, 0, 0, 0.75), 0 0 28px ${accent}55`
                    : "0 10px 25px -10px rgba(0, 0, 0, 0.65)",
                }}
              >
                {/* Faint isometric card grid texture on active face */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(14,116,144,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(14,116,144,0.22) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                )}

                <div className="relative z-10 flex h-full flex-col justify-between p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
                        isActive ? "text-slate-900" : "text-cyan-300/60"
                      }`}
                    >
                      {numLabel} / {service.title}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <span
                      className={`inline-flex size-8 items-center justify-center rounded-lg border ${
                        isActive
                          ? "border-sky-600/35 bg-white/80 text-sky-700 shadow-xs"
                          : "border-white/15 bg-white/5 text-white/55"
                      }`}
                    >
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>

                    <span
                      className={`font-mono text-[9px] uppercase tracking-widest ${
                        isActive ? "text-sky-900/75 font-semibold" : "text-white/35"
                      }`}
                    >
                      Cyberjeet
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Active Card Readout & Quick Jump Stepper Below Isometric Stack */}
      <div className="mt-2 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-[#080f28]/85 px-3.5 py-1.5 text-xs">
          <ActiveIcon className="size-3.5" style={{ color: activeAccent }} />
          <span className="font-mono text-[11px] font-semibold text-white">
            {String(activeIndex + 1).padStart(2, "0")} · {activeService.title}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
          {SERVICES.map((s, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => onSelect(idx)}
                aria-label={`Scroll to ${s.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  active ? "w-6 bg-cyan-400" : "w-1.5 bg-blue-300/30 hover:bg-blue-300/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── main section ── */
export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Update the left sticky card dynamically as user scrolls through right-hand service blocks
  useEffect(() => {
    const updateActive = () => {
      const triggerY = window.innerHeight * 0.42;
      let current = 0;

      for (let i = 0; i < itemRefs.current.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = i;
        }
      }

      setActiveIndex((prev) => (prev !== current ? current : prev));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const scrollToService = useCallback((idx: number) => {
    const target = itemRefs.current[idx];
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    setActiveIndex(idx);
  }, []);

  return (
    <section className="relative py-24 md:py-32 overflow-x-clip border-t border-blue-400/15">
      {/* Subtle cyber-blue ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[700px] h-[500px] rounded-full bg-cyan-500/[0.04] blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[650px] h-[480px] rounded-full bg-blue-600/[0.05] blur-[150px]" />
      </div>

      <div className="container mx-auto max-w-6xl px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-16">
          <div className="mb-4 inline-flex items-center border border-blue-400/25 bg-[#080f28]/80 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="border-r border-blue-400/25 px-2.5 py-1 text-cyan-300 font-semibold">
              Services
            </span>
            <span className="px-3 py-1 text-blue-100/85">9 Practice Areas</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
            End-to-end <span className="text-gradient">technology services</span>.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            A single accountable partner across cybersecurity, cloud, software and managed
            operations — engineered for enterprise scale.
          </p>
        </div>

        {/* Two-Column Split Layout: Sticky Isometric Card Deck (Left) + Scrollable Content (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-blue-400/20">
          {/* Left Sticky Isometric Card Stage (Desktop) */}
          <aside className="hidden lg:block lg:col-span-5 pr-8">
            <div className="sticky top-28 py-12 flex flex-col items-center justify-center">
              <IsometricServiceDeck activeIndex={activeIndex} onSelect={scrollToService} />
            </div>
          </aside>

          {/* Right Vertical Stack of All 9 Service Content Blocks */}
          <div className="lg:col-span-7 lg:border-l border-blue-400/20 divide-y divide-blue-400/15">
            {SERVICES.map((service, idx) => {
              const slug = service.link.replace("/services/", "");
              const detail = SERVICE_DETAILS[slug];
              const Icon = service.icon;
              const accent = ACCENTS[idx % ACCENTS.length];
              const numLabel = String(idx + 1).padStart(2, "0");
              const isActive = idx === activeIndex;
              const highlights = detail?.benefits.slice(0, 3) ?? [];

              return (
                <div
                  key={service.title}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="py-12 md:py-16 lg:pl-10 transition-colors"
                >
                  {/* Reference-style Two-Cell Index Header Box */}
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div
                      className={`inline-flex items-center border font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                        isActive
                          ? "border-cyan-400/50 bg-cyan-500/10"
                          : "border-blue-400/25 bg-[#080f28]/70"
                      }`}
                    >
                      <span
                        className={`border-r px-2.5 py-1 font-semibold ${
                          isActive
                            ? "border-cyan-400/40 text-cyan-300"
                            : "border-blue-400/25 text-blue-200/75"
                        }`}
                      >
                        {numLabel}
                      </span>
                      <span className="px-3 py-1 text-white/90">{service.title}</span>
                    </div>

                    <span
                      className="inline-flex size-9 items-center justify-center rounded-lg border border-blue-400/25 bg-[#080f28]/80 lg:hidden"
                      style={{ color: accent }}
                    >
                      <Icon className="size-4" />
                    </span>
                  </div>

                  {/* Service Content Block */}
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>

                  {detail?.subtitle && (
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-cyan-300/85">
                      {detail.subtitle}
                    </p>
                  )}

                  <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>

                  {/* Hairline-Bordered Highlights Cards Row */}
                  {highlights.length > 0 && (
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 border border-blue-400/20 rounded-xl overflow-hidden bg-[#060b1f]/75 divide-y sm:divide-y-0 sm:divide-x divide-blue-400/15">
                      {highlights.map((b) => (
                        <div key={b.title} className="p-4">
                          <div className="text-xs font-semibold text-white">{b.title}</div>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-blue-100/65">
                            {b.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-7">
                    <Link
                      to={service.link || "/services"}
                      className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-5 py-2.5 text-xs sm:text-sm font-medium text-cyan-200 hover:bg-gradient-cyber hover:text-slate-950 hover:border-transparent transition-all"
                    >
                      Explore {service.title}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

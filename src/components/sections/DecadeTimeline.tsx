import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface TimelineMilestone {
  y: string;
  t: string;
  d: string;
}

const TIMELINE: TimelineMilestone[] = [
  {
    y: "2020",
    t: "Founded in Bangalore",
    d: "Cyberjeet opens its doors with a focus on enterprise IT services.",
  },
  {
    y: "2021",
    t: "SOC & NOC launch",
    d: "24×7 security and network operations centers go live.",
  },
  {
    y: "2022",
    t: "Cloud practice scales",
    d: "AWS, Azure and GCP migrations for regulated industries.",
  },
  {
    y: "2023",
    t: "Product platforms",
    d: "Patch Management, Asset Management and ITSM and GRC products released.",
  },
  {
    y: "2025",
    t: "Global expansion",
    d: "Engagements across 15+ countries with US presence.",
  },
  {
    y: "Today",
    t: "AI-driven security",
    d: "ML-based detection, automation-first delivery, ideapreneurship culture.",
  },
];

/**
 * Scroll-synced split timeline for "A decade of scale & trust."
 * Years scroll up on the left while the section heading and active milestone
 * detail panel stay pinned on the right and crossfade to match the aligned year.
 */
export function DecadeTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const yearRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const updateActiveYear = () => {
      const anchorY = dotRef.current
        ? dotRef.current.getBoundingClientRect().top + dotRef.current.offsetHeight / 2
        : window.innerHeight * 0.44;

      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < yearRefs.current.length; i++) {
        const el = yearRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - anchorY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      }

      setActiveIndex((prev) => (prev !== closestIdx ? closestIdx : prev));
    };

    updateActiveYear();
    window.addEventListener("scroll", updateActiveYear, { passive: true });
    window.addEventListener("resize", updateActiveYear, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveYear);
      window.removeEventListener("resize", updateActiveYear);
    };
  }, []);

  const scrollToYear = useCallback((index: number) => {
    const el = yearRefs.current[index];
    if (!el) return;
    const anchorY = dotRef.current
      ? dotRef.current.getBoundingClientRect().top + dotRef.current.offsetHeight / 2
      : window.innerHeight * 0.44;
    const rect = el.getBoundingClientRect();
    const currentCenter = rect.top + rect.height / 2;
    const targetY = Math.max(0, window.scrollY + (currentCenter - anchorY));
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  const active = TIMELINE[activeIndex] ?? TIMELINE[0];

  return (
    <section
      className="relative py-24 md:py-32 text-white overflow-x-clip backdrop-blur-sm border-y border-white/10"
      style={{
        background:
          "linear-gradient(135deg, rgba(5,8,22,0.78) 0%, rgba(7,14,40,0.82) 52%, rgba(10,23,61,0.8) 100%)",
      }}
    >
      {/* Subtle architectural background highlights */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-cyan-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 size-96 rounded-full bg-blue-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container mx-auto max-w-6xl px-6 relative">
        {/* Desktop Split Scroll-Synced Timeline */}
        <div className="hidden md:grid md:grid-cols-12 items-start">
          {/* Left Column: Scrolling Big Years */}
          <div className="md:col-span-5 border-r border-white/25 pr-10 lg:pr-14 pt-[190px] pb-[130px] flex flex-col items-end space-y-28 lg:space-y-36">
            {TIMELINE.map((item, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={item.y}
                  ref={(el) => {
                    yearRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => scrollToYear(i)}
                  className={`group text-right font-display font-bold tracking-tight transition-all duration-300 cursor-pointer select-none ${
                    item.y === "Today" ? "text-4xl lg:text-5xl" : "text-5xl lg:text-6xl"
                  } ${
                    isActive
                      ? "text-white scale-105 drop-shadow-[0_0_24px_rgba(0,209,255,0.45)]"
                      : "text-white/30 hover:text-white/65"
                  }`}
                >
                  {item.y}
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Heading + Active Year Narrative */}
          <div className="md:col-span-7 sticky top-32 pl-10 lg:pl-14 pt-4 pb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-200 mb-4">
              <span className="size-1.5 rounded-full bg-cyan-300" />
              Our Journey
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-white">
              A decade of <span className="text-cyan-300">scale &amp; trust</span>.
            </h2>

            <p className="mt-5 text-base lg:text-lg text-blue-100/80 leading-relaxed max-w-xl">
              For over a decade, Cyberjeet has engineered secure, resilient IT, cybersecurity, and
              cloud ecosystems for enterprises across 15+ countries.
            </p>

            {/* Active Milestone Slot aligned with center vertical divider */}
            <div className="relative mt-12 min-h-[140px]">
              {/* Glowing anchor dot sitting directly on the vertical divider line */}
              <span
                ref={dotRef}
                className="absolute -left-[46px] lg:-left-[62px] top-2.5 size-3 rounded-full bg-cyan-300 ring-4 ring-cyan-300/25 shadow-[0_0_16px_rgba(0,240,255,0.85)]"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.y}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-xl"
                >
                  <div className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-200 mb-1.5">
                    {active.y}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-semibold text-white">{active.t}</h3>
                  <p className="mt-2.5 text-sm lg:text-base text-blue-100/85 leading-relaxed">
                    {active.d}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Clean Stacked Timeline */}
        <div className="md:hidden">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-200 mb-4">
              <span className="size-1.5 rounded-full bg-cyan-300" />
              Our Journey
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              A decade of <span className="text-cyan-300">scale &amp; trust</span>.
            </h2>
            <p className="mt-3 text-sm text-blue-100/80 leading-relaxed">
              For over a decade, Cyberjeet has engineered secure, resilient IT, cybersecurity, and
              cloud ecosystems for enterprises across 15+ countries.
            </p>
          </div>

          <ol className="relative border-l border-white/25 ml-3 space-y-8">
            {TIMELINE.map((it, i) => (
              <motion.li
                key={it.y}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="ml-6"
              >
                <span className="absolute -left-[6px] mt-1.5 size-3 rounded-full bg-cyan-300 ring-4 ring-blue-900" />
                <div className="font-display text-2xl font-bold text-cyan-200">{it.y}</div>
                <h3 className="mt-1 text-lg font-semibold text-white">{it.t}</h3>
                <p className="mt-1 text-sm text-blue-100/80">{it.d}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

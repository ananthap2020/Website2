import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { INDUSTRIES } from "@/data/site";

interface IndustryDetail {
  tag: string;
  desc: string;
  staggerClass: string;
  image: string;
}

const INDUSTRY_DETAILS: Record<string, IndustryDetail> = {
  "Banking & Financial Services": {
    tag: "BFSI · PCI-DSS",
    desc: "Zero-trust perimeter defense, RBI/PCI-DSS audit readiness, and 24×7 SOC monitoring for high-stakes financial systems.",
    staggerClass: "md:mt-0",
    image: "./industries/banking.jpg",
  },
  Healthcare: {
    tag: "HIPAA · CLINICAL",
    desc: "End-to-end patient data encryption, endpoint patch automation, and compliant cloud hosting for healthcare networks.",
    staggerClass: "md:mt-16",
    image: "./industries/healthcare.jpg",
  },
  Manufacturing: {
    tag: "OT · INDUSTRIAL",
    desc: "Continuous visibility across plant networks, ERP/SAP workflow integration, and proactive fault detection.",
    staggerClass: "md:-mt-4",
    image: "./industries/manufacturing.jpg",
  },
  "Retail & eCommerce": {
    tag: "COMMERCE · SCALE",
    desc: "High-availability cloud architectures, VAPT-hardened storefronts, and automated fraud-surface protection.",
    staggerClass: "md:mt-20",
    image: "./industries/retail.jpg",
  },
  Government: {
    tag: "PUBLIC SECTOR",
    desc: "Sovereign private-cloud hosting, ISO 27001 governance, and resilient critical infrastructure operations.",
    staggerClass: "md:mt-2",
    image: "./industries/government.jpg",
  },
  Education: {
    tag: "EDTECH · CAMPUS",
    desc: "Centralized asset tracking, automated endpoint patching, and secure digital portals for modern institutions.",
    staggerClass: "md:mt-14",
    image: "./industries/education.jpg",
  },
  "Enterprise SaaS": {
    tag: "SOC 2 · CLOUD",
    desc: "DevSecOps pipelines, automated compliance readiness, and 24×7 cloud reliability engineered for global SaaS teams.",
    staggerClass: "md:-mt-2",
    image: "./industries/saas.jpg",
  },
};

function IndustryArtwork({
  image,
  title,
  Icon,
}: {
  image: string;
  title: string;
  Icon: LucideIcon;
}) {
  return (
    <div className="relative h-44 sm:h-48 w-full overflow-hidden rounded-xl border border-blue-400/25 bg-[#070e28] select-none">
      <img
        src={image}
        alt={`${title} cybersecurity infrastructure illustration`}
        loading="lazy"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="pointer-events-none h-full w-full select-none [-webkit-user-drag:none] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070d24]/80 via-[#070d24]/10 to-transparent" />
      <div className="pointer-events-none absolute bottom-3 left-3 inline-flex size-9 items-center justify-center rounded-lg border border-cyan-300/35 bg-[#071130]/85 backdrop-blur-md shadow-[0_0_18px_rgba(0,209,255,0.28)]">
        <Icon className="size-4 text-cyan-300" strokeWidth={1.8} />
      </div>
    </div>
  );
}

/**
 * Scroll-scrubbed horizontal staggered-card showcase for Cyberjeet's 7 regulated industries,
 * inspired by Canton8's horizontal suite carousel.
 */
export function Industries() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(1100);

  useEffect(() => {
    const measure = () => {
      const containerEl = trackRef.current?.parentElement;
      if (!containerEl || !trackRef.current) return;
      const overflow = trackRef.current.scrollWidth - containerEl.clientWidth;
      setMaxTranslate(Math.max(0, overflow + 24));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current?.parentElement) ro.observe(trackRef.current.parentElement);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  return (
    <section className="relative">
      {/* Desktop: Tall scroll-pinned horizontal glide */}
      <div ref={sectionRef} className="hidden md:block relative h-[280vh]">
        <div
          ref={stageRef}
          className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center pt-20 pb-8"
        >
          <div className="container mx-auto max-w-7xl px-6 mb-8 flex items-end justify-between gap-6">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.18em] text-primary">
                <span className="size-1.5 rounded-full bg-primary glow-cyan" />
                Industries
              </div>
              <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
                Trusted across <span className="text-gradient">regulated industries</span>.
              </h2>
            </div>

            <Link
              to="/contact"
              className="group shrink-0 inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-300 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-600 hover:text-slate-950 hover:border-transparent transition-colors"
            >
              Discuss Your Industry
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="container mx-auto max-w-7xl px-6">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex items-start gap-6 will-change-transform"
            >
              {INDUSTRIES.map((it) => {
                const Icon = it.icon;
                const detail = INDUSTRY_DETAILS[it.title] ?? {
                  tag: "ENTERPRISE",
                  desc: "Mission-critical cybersecurity and technology modernization tailored for regulated operations.",
                  staggerClass: "md:mt-0",
                  image: "./industries/saas.jpg",
                };

                return (
                  <article
                    key={it.title}
                    className={`group shrink-0 w-[330px] lg:w-[360px] rounded-2xl border border-blue-400/25 bg-[#070d24]/90 backdrop-blur-xl p-5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] transition-all duration-300 hover:border-cyan-400/60 hover:-translate-y-1.5 ${detail.staggerClass}`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">
                        {detail.tag}
                      </span>
                      <Link
                        to="/services"
                        aria-label={`Explore services for ${it.title}`}
                        className="inline-flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/75 group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-400 transition-colors"
                      >
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </div>

                    <IndustryArtwork image={detail.image} title={it.title} Icon={Icon} />

                    <div className="mt-5">
                      <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        {it.title}
                      </h3>
                      <p className="mt-2 text-xs lg:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {detail.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile: Clean horizontal swipeable / stacked cards */}
      <div className="md:hidden py-20 px-6">
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.18em] text-primary">
            <span className="size-1.5 rounded-full bg-primary glow-cyan" />
            Industries
          </div>
          <h2 className="text-3xl font-semibold tracking-tight">
            Trusted across <span className="text-gradient">regulated industries</span>.
          </h2>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory">
          {INDUSTRIES.map((it) => {
            const Icon = it.icon;
            const detail = INDUSTRY_DETAILS[it.title] ?? {
              tag: "ENTERPRISE",
              desc: "Mission-critical cybersecurity and technology modernization tailored for regulated operations.",
              staggerClass: "",
              image: "./industries/saas.jpg",
            };

            return (
              <article
                key={it.title}
                className="group shrink-0 w-[290px] snap-start rounded-2xl border border-blue-400/25 bg-[#070d24]/90 p-5"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">
                    {detail.tag}
                  </span>
                  <Link
                    to="/services"
                    aria-label={`Explore services for ${it.title}`}
                    className="inline-flex size-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/75"
                  >
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                <IndustryArtwork image={detail.image} title={it.title} Icon={Icon} />

                <h3 className="mt-4 text-base font-semibold text-white">{it.title}</h3>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  {detail.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

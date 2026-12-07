import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Eye, HeartHandshake, MoveUpLeft, RotateCcw, Shield, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/fx/SectionHeading";

interface PillarCardData {
  id: string;
  eyebrow: string;
  title: string;
  tagline: string;
  body: string;
  icon: LucideIcon;
  accentGradient: string;
}

const PILLARS: PillarCardData[] = [
  {
    id: "mission",
    eyebrow: "01 · Purpose",
    title: "Our Mission",
    tagline: "Securing & empowering modern enterprises.",
    body: "To secure, transform, and empower businesses through innovative IT, Cybersecurity, Cloud, and Enterprise Technology solutions. We help organizations strengthen security, achieve compliance, accelerate digital transformation, and drive sustainable growth.",
    icon: Shield,
    accentGradient: "from-cyan-400 to-blue-600",
  },
  {
    id: "vision",
    eyebrow: "02 · Direction",
    title: "Our Vision",
    tagline: "Trusted global leadership in cyber resilience.",
    body: "To be recognized globally as a trusted leader in Cybersecurity, Cloud, and Enterprise Technology Services, delivering innovative solutions that enable organizations to operate securely, transform confidently, and grow intelligently.",
    icon: Eye,
    accentGradient: "from-blue-400 to-indigo-600",
  },
  {
    id: "values",
    eyebrow: "03 · Principles",
    title: "Our Values",
    tagline: "Integrity, innovation & customer success.",
    body: "At Cyberjeet, our values are rooted in Integrity, Innovation, Customer Success, and Excellence. Through a culture of collaboration and continuous improvement, we empower our teams to deliver meaningful outcomes, build lasting partnerships, and create technology solutions that help clients thrive in an ever-evolving digital world.",
    icon: HeartHandshake,
    accentGradient: "from-sky-400 to-violet-600",
  },
];

interface Point {
  x: number;
  y: number;
}

/**
 * Clips a convex polygon against half-plane `keepSide(p) >= 0` using Sutherland-Hodgman.
 */
function clipPolygon(poly: Point[], evalFn: (p: Point) => number): Point[] {
  if (poly.length === 0) return [];
  const out: Point[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const fa = evalFn(a);
    const fb = evalFn(b);
    const aIn = fa >= 0;
    const bIn = fb >= 0;

    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = fa / (fa - fb);
      out.push({ x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) });
    } else if (!aIn && bIn) {
      const t = fa / (fa - fb);
      out.push({ x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) });
      out.push(b);
    }
  }
  return out;
}

interface PeelGeometry {
  coverClipPath: string;
  flapPoints: string;
  flapShadowLine: { x1: number; y1: number; x2: number; y2: number };
  gradVec: { x1: number; y1: number; x2: number; y2: number };
  peelRatio: number;
}

function computePeelGeometry(w: number, h: number, handleX: number, handleY: number): PeelGeometry {
  // Clamp handle away from exact corner to prevent degenerate normal vector
  const px = Math.min(handleX, w - 2);
  const py = Math.min(handleY, h - 2);

  const cx = w;
  const cy = h;
  const mx = (px + cx) / 2;
  const my = (py + cy) / 2;
  const dx = cx - px;
  const dy = cy - py;
  const lenSq = Math.max(dx * dx + dy * dy, 1);

  // f(p) > 0 is the peeled region (near bottom-right corner), f(p) <= 0 is the unpeeled front cover
  const f = (p: Point) => (p.x - mx) * dx + (p.y - my) * dy;

  const rect: Point[] = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h },
  ];

  const unpeeled = clipPolygon(rect, (p) => -f(p));
  const peeled = clipPolygon(rect, (p) => f(p));

  const coverClipPath =
    unpeeled.length >= 3
      ? `polygon(${unpeeled.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(", ")})`
      : "polygon(0px 0px, 0px 0px, 0px 0px)";

  // Reflect peeled polygon across crease line L: f(p) = 0 to form physical curled underside
  const reflected = peeled.map((p) => {
    const dist = f(p);
    return {
      x: p.x - ((2 * dist) / lenSq) * dx,
      y: p.y - ((2 * dist) / lenSq) * dy,
    };
  });

  const flapPoints =
    reflected.length >= 3
      ? reflected.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")
      : "";

  // Find crease endpoints along the rectangle boundary for the cast shadow
  const len = Math.sqrt(lenSq);
  const nx = dx / len;
  const ny = dy / len;
  const tx = -ny;
  const ty = nx;
  const span = Math.max(w, h) * 1.5;

  const diag = Math.hypot(w, h);
  const pulledDist = Math.hypot(cx - px, cy - py);
  const peelRatio = Math.min(1, pulledDist / (diag * 1.35));

  return {
    coverClipPath,
    flapPoints,
    flapShadowLine: {
      x1: mx - tx * span,
      y1: my - ty * span,
      x2: mx + tx * span,
      y2: my + ty * span,
    },
    gradVec: {
      x1: mx,
      y1: my,
      x2: px,
      y2: py,
    },
    peelRatio,
  };
}

function PeelCard({ card }: { card: PillarCardData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 360, h: 400 });
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);

  // Target & animated handle coordinates in card-local pixels
  const animFromRef = useRef<Point>({ x: 308, y: 368 });
  const animToRef = useRef<Point>({ x: 308, y: 368 });
  const animStartRef = useRef<number>(0);
  const animDurationRef = useRef<number>(1250);
  const currentHandle = useRef<Point>({ x: 308, y: 368 });
  const [renderHandle, setRenderHandle] = useState<Point>({ x: 308, y: 368 });
  const initializedRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number; moved: boolean }>({
    x: 0,
    y: 0,
    moved: false,
  });

  // Measure card dimensions without resetting active animation state
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const syncSize = () => {
      const w = el.clientWidth || 360;
      const h = el.clientHeight || 420;
      setSize({ w, h });
      if (!initializedRef.current) {
        initializedRef.current = true;
        const initial = { x: w - 52, y: h - 52 };
        animFromRef.current = initial;
        animToRef.current = initial;
        currentHandle.current = initial;
        setRenderHandle(initial);
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Trigger slow paper-like peel animation whenever hover or pinned state changes
  useEffect(() => {
    if (isDragging || !initializedRef.current) return;
    const isOpen = isHovered || isPinnedOpen;
    const nextTarget = isOpen
      ? { x: -size.w * 0.78, y: -size.h * 0.78 }
      : { x: size.w - 52, y: size.h - 52 };

    animFromRef.current = { ...currentHandle.current };
    animToRef.current = nextTarget;
    animStartRef.current = performance.now();
    // Slow, weighted paper-turn timing: ~1.3s to open gracefully, ~1.05s to fold back
    animDurationRef.current = isOpen ? 1300 : 1050;
  }, [isDragging, isHovered, isPinnedOpen, size.w, size.h]);

  // Smooth ease-in-out animation loop (never sudden at start)
  useEffect(() => {
    if (isDragging) return;
    let raf = 0;

    // Gentle ease-in-out quintic/cubic blend for realistic paper inertia
    const easePaper = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const elapsed = now - animStartRef.current;
      const rawT = Math.min(1, Math.max(0, elapsed / animDurationRef.current));
      const eased = easePaper(rawT);

      // Subtle paper arc offset during mid-turn so the crease sweeps naturally
      const arc = Math.sin(rawT * Math.PI) * 18;
      const nx =
        animFromRef.current.x + (animToRef.current.x - animFromRef.current.x) * eased - arc;
      const ny =
        animFromRef.current.y + (animToRef.current.y - animFromRef.current.y) * eased + arc * 0.35;

      if (
        Math.abs(nx - currentHandle.current.x) > 0.05 ||
        Math.abs(ny - currentHandle.current.y) > 0.05
      ) {
        currentHandle.current = { x: nx, y: ny };
        setRenderHandle({ x: nx, y: ny });
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isDragging, isHovered, isPinnedOpen, size.w, size.h]);

  const updateHandleFromEvent = useCallback((clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const next = {
      x: Math.min(rect.width - 12, Math.max(-rect.width * 0.85, localX)),
      y: Math.min(rect.height - 12, Math.max(-rect.height * 0.85, localY)),
    };
    currentHandle.current = next;
    animFromRef.current = next;
    animToRef.current = next;
    setRenderHandle(next);
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button[data-reset-cover]")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setIsDragging(true);
    updateHandleFromEvent(e.clientX, e.clientY);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const distMoved = Math.hypot(
      e.clientX - dragStartRef.current.x,
      e.clientY - dragStartRef.current.y,
    );
    if (distMoved > 6) {
      dragStartRef.current.moved = true;
    }
    updateHandleFromEvent(e.clientX, e.clientY);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);

    if (!dragStartRef.current.moved) {
      // Quick tap/click toggles open or closed
      setIsPinnedOpen((prev) => !prev);
      return;
    }

    // If pulled past ~40% across the card, keep it open so user can read comfortably; otherwise fold back
    const diag = Math.hypot(size.w, size.h);
    const pulled = Math.hypot(size.w - currentHandle.current.x, size.h - currentHandle.current.y);
    setIsPinnedOpen(pulled / (diag * 1.35) > 0.42);
  };

  const Icon = card.icon;
  const geom = computePeelGeometry(size.w, size.h, renderHandle.x, renderHandle.y);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="button"
      tabIndex={0}
      aria-label={`${card.title} — pull bottom corner or click to reveal`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsPinnedOpen((p) => !p);
        }
      }}
      className={`relative h-[420px] sm:h-[430px] rounded-2xl overflow-hidden select-none touch-none border border-white/15 bg-[#080d22] shadow-2xl ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* ─── Underneath Revealed Layer (Crisp White Paper & Subtle Blueprint Grid) ─── */}
      <div
        className="absolute inset-0 z-0 p-6 sm:p-7 flex flex-col justify-between text-slate-900"
        style={{
          background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 58%, #eef4ff 100%)",
        }}
      >
        {/* Subtle blueprint grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-600/20 bg-blue-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-700">
              <Icon className="size-3.5" />
              {card.title}
            </span>
            {isPinnedOpen && (
              <button
                type="button"
                data-reset-cover
                onClick={() => setIsPinnedOpen(false)}
                className="inline-flex items-center gap-1 rounded-full border border-slate-900/15 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="size-3" />
                Close
              </button>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-950 mb-2.5">
            {card.title}
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed font-normal">{card.body}</p>
        </div>

        <div className="relative z-10 pt-3 border-t border-slate-200 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
          <span className="truncate">{card.eyebrow}</span>
          <span className="shrink-0">{isPinnedOpen ? "Click Close" : "Hover to read"}</span>
        </div>
      </div>

      {/* ─── Front Cover Layer (Opaque z-10 clipped cleanly along the diagonal crease) ─── */}
      <div
        className="absolute inset-0 z-10 p-6 sm:p-7 flex flex-col justify-between bg-[#080d22] pointer-events-none"
        style={{
          clipPath: geom.coverClipPath,
          WebkitClipPath: geom.coverClipPath,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse at 20% 0%, rgba(0, 209, 255, 0.14), transparent 60%), radial-gradient(ellipse at 85% 90%, rgba(123, 97, 255, 0.14), transparent 60%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-45" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300/80">
              {card.eyebrow}
            </span>
            <div
              className={`inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br ${card.accentGradient} p-0.5 shadow-lg shadow-blue-950/50`}
            >
              <div className="flex size-full items-center justify-center rounded-[10px] bg-[#070c1f]">
                <Icon className="size-5 text-white" />
              </div>
            </div>
          </div>

          <h3 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-gradient">
            {card.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {card.tagline}
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs font-mono text-blue-200/75 pr-20">
          <MoveUpLeft className="size-3.5 text-cyan-400 shrink-0" />
          <span className="whitespace-nowrap">Hover or pull corner</span>
        </div>
      </div>

      {/* ─── Physical Folded Flap & Crease Drop Shadow SVG Overlay ─── */}
      {geom.flapPoints && (
        <svg
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="pointer-events-none absolute inset-0 z-20"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`flap-grad-${card.id}`}
              gradientUnits="userSpaceOnUse"
              x1={geom.gradVec.x1}
              y1={geom.gradVec.y1}
              x2={geom.gradVec.x2}
              y2={geom.gradVec.y2}
            >
              <stop offset="0%" stopColor="#0f1422" />
              <stop offset="35%" stopColor="#262c3d" />
              <stop offset="75%" stopColor="#1e2333" />
              <stop offset="100%" stopColor="#141824" />
            </linearGradient>
            <filter id={`flap-shadow-${card.id}`} x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow
                dx="-4"
                dy="-4"
                stdDeviation="8"
                floodColor="#000000"
                floodOpacity="0.6"
              />
            </filter>
          </defs>

          {/* Subtle shadow along the crease line */}
          <line
            x1={geom.flapShadowLine.x1}
            y1={geom.flapShadowLine.y1}
            x2={geom.flapShadowLine.x2}
            y2={geom.flapShadowLine.y2}
            stroke="rgba(0,0,0,0.45)"
            strokeWidth="8"
            style={{ filter: "blur(5px)" }}
          />

          {/* Underside of the peeled cover */}
          <polygon
            points={geom.flapPoints}
            fill={`url(#flap-grad-${card.id})`}
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
            filter={`url(#flap-shadow-${card.id})`}
          />
        </svg>
      )}
    </div>
  );
}

/**
 * Interactive "Mission, Vision & Values" section featuring corner-peel cards:
 * pulling the bottom-right corner peels back the cover to reveal the underlying pillar content.
 */
export function MissionVisionValues() {
  return (
    <section className="relative py-20">
      <div className="container mx-auto max-w-6xl px-6">
        <SectionHeading
          title={
            <>
              Mission, Vision &amp; <span className="text-gradient">Values</span>
            </>
          }
          sub="Hover over any card (or pull its corner) to gently peel open the cover."
        />
        <div className="grid gap-6 md:grid-cols-3 mt-12">
          {PILLARS.map((card) => (
            <PeelCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

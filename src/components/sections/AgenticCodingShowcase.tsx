import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileCode2,
  GitMerge,
  GitPullRequest,
  LayoutGrid,
  Loader2,
  MousePointer2,
  Rocket,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

type TargetKey =
  | "start"
  | "fix"
  | "changes"
  | "submitReview"
  | "merge"
  | "openDeploy"
  | "darkTheme";

interface PhaseConfig {
  durationMs: number;
  stage: 0 | 1 | 2 | 3 | 4;
  target: TargetKey;
  clicking: boolean;
  hint?: string;
}

const PHASES: PhaseConfig[] = [
  // 0: Initial overview before moving cursor
  { durationMs: 750, stage: 0, target: "start", clicking: false },
  // 1: Cursor glides onto "Fix" button
  { durationMs: 800, stage: 0, target: "fix", clicking: false, hint: "Fix with Cyberjeet Agent" },
  // 2: Cursor clicks "Fix" button
  { durationMs: 520, stage: 0, target: "fix", clicking: true, hint: "Fix with Cyberjeet Agent" },
  // 3: Agent pane streams code edits & tests while CI checks pass
  { durationMs: 3400, stage: 1, target: "fix", clicking: false },
  // 4: Cursor glides onto "Overview / Changes" button in top PR bar
  { durationMs: 750, stage: 1, target: "changes", clicking: false, hint: "Inspect changes" },
  // 5: Cursor clicks "Changes" tab
  { durationMs: 480, stage: 1, target: "changes", clicking: true },
  // 6: Diff + Review card shown; cursor glides onto "Submit review"
  { durationMs: 1100, stage: 2, target: "submitReview", clicking: false, hint: "Approve changes" },
  // 7: Cursor clicks "Submit review"
  { durationMs: 550, stage: 2, target: "submitReview", clicking: true },
  // 8: Merge card shown; cursor glides onto "Merge pull request"
  { durationMs: 950, stage: 3, target: "merge", clicking: false, hint: "Merge pull request" },
  // 9: Cursor clicks "Merge pull request"
  { durationMs: 650, stage: 3, target: "merge", clicking: true },
  // 10: Merged + Deployed banner shown; cursor moves to "Open deployment"
  { durationMs: 950, stage: 3, target: "openDeploy", clicking: false, hint: "Open deployment" },
  // 11: Cursor clicks "Open deployment"
  { durationMs: 520, stage: 3, target: "openDeploy", clicking: true },
  // 12: Live preview opens; cursor moves to "Dark default"
  { durationMs: 900, stage: 4, target: "darkTheme", clicking: false, hint: "Select Dark theme" },
  // 13: Cursor clicks "Dark default" -> final resting state
  { durationMs: 650, stage: 4, target: "darkTheme", clicking: true },
  // 14: Finished final resting phase (stays here once complete)
  { durationMs: 0, stage: 4, target: "darkTheme", clicking: false },
];

const AGENT_TRACE_STEPS = [
  { icon: "file", text: "View ThemeToggle.tsx" },
  { icon: "search", text: "Searched restores saved preference" },
  { icon: "edit", text: "Edit ThemeToggle.tsx +1 -1" },
  { icon: "edit", text: "Edit ThemeToggle.test.tsx +2" },
  { icon: "cmd", text: "npm test -- ThemeToggle.test.tsx" },
  { icon: "push", text: "Push branch & run CodeQL security scan" },
];

export function AgenticCodingShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const fixBtnRef = useRef<HTMLSpanElement>(null);
  const changesTabRef = useRef<HTMLSpanElement>(null);
  const submitReviewBtnRef = useRef<HTMLSpanElement>(null);
  const mergeBtnRef = useRef<HTMLSpanElement>(null);
  const openDeployBtnRef = useRef<HTMLSpanElement>(null);
  const darkCardRef = useRef<HTMLButtonElement>(null);

  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const headingInView = useInView(headingRef, { once: true, amount: 0.05 });

  const [phaseIdx, setPhaseIdx] = useState(0);
  const [traceStep, setTraceStep] = useState(0);
  const [checksDone, setChecksDone] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState<"light" | "dark">("light");
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 360, y: 120 });

  const currentPhase = PHASES[phaseIdx] ?? PHASES[PHASES.length - 1];
  const { stage, target, clicking, hint } = currentPhase;

  // Play cleanly ONCE from phase 0 to the final resting phase (PHASES.length - 1)
  useEffect(() => {
    if (!inView || phaseIdx >= PHASES.length - 1) return;

    const timer = window.setTimeout(() => {
      setPhaseIdx((p) => (p < PHASES.length - 1 ? p + 1 : p));
    }, currentPhase.durationMs);

    return () => window.clearTimeout(timer);
  }, [inView, phaseIdx, currentPhase.durationMs]);

  // Sub-step animations (streaming agent trace, CI checks, merge state, theme switch)
  useEffect(() => {
    if (!inView || stage === 0) {
      setTraceStep(0);
      setChecksDone(0);
      return;
    }

    if (stage === 1) {
      setTraceStep(1);
      setChecksDone(1);
      const timers: number[] = [];
      for (let i = 2; i <= AGENT_TRACE_STEPS.length; i++) {
        timers.push(window.setTimeout(() => setTraceStep(i), (i - 1) * 480));
      }
      timers.push(window.setTimeout(() => setChecksDone(2), 1150));
      timers.push(window.setTimeout(() => setChecksDone(3), 1950));
      timers.push(window.setTimeout(() => setChecksDone(4), 2700));
      return () => timers.forEach((id) => window.clearTimeout(id));
    }

    setTraceStep(AGENT_TRACE_STEPS.length);
    setChecksDone(4);
  }, [inView, stage]);

  // Flip Light -> Dark right when the cursor clicks the Dark card in Phase 13
  useEffect(() => {
    if (phaseIdx >= 13) {
      setSelectedTheme("dark");
    } else {
      setSelectedTheme("light");
    }
  }, [phaseIdx]);

  // Measure the real DOM element so the pointer always lands dead-on the target button/card
  const updateCursorPosition = useCallback(() => {
    const container = bodyRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    if (target === "start") {
      setCursorCoords({ x: cRect.width * 0.48, y: 110 });
      return;
    }

    const refMap: Record<Exclude<TargetKey, "start">, HTMLElement | null> = {
      fix: fixBtnRef.current,
      changes: changesTabRef.current,
      submitReview: submitReviewBtnRef.current,
      merge: mergeBtnRef.current,
      openDeploy: openDeployBtnRef.current,
      darkTheme: darkCardRef.current,
    };

    const el = refMap[target];
    if (!el) return;

    const eRect = el.getBoundingClientRect();
    setCursorCoords({
      x: eRect.left - cRect.left + eRect.width * 0.52,
      y: eRect.top - cRect.top + eRect.height * 0.56,
    });
  }, [target]);

  useLayoutEffect(() => {
    // Wait a single frame if DOM just mounted for the new stage so refs are laid out cleanly
    const raf = window.requestAnimationFrame(updateCursorPosition);
    window.addEventListener("resize", updateCursorPosition);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateCursorPosition);
    };
  }, [updateCursorPosition, phaseIdx]);

  const handleReplay = useCallback(() => {
    setPhaseIdx(0);
    setTraceStep(0);
    setChecksDone(0);
    setSelectedTheme("light");
  }, []);

  const showAgentPane = stage >= 1;
  const isMerged = stage === 4 || (stage === 3 && phaseIdx >= 9);
  const showMergedBanner = stage === 3 && phaseIdx >= 9;
  const cursorVisible = inView && phaseIdx < PHASES.length - 1;
  const isDarkUi = stage === 4 && selectedTheme === "dark";

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28 overflow-hidden">
      {/* Subtle Atmospheric Cyber Blue Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 45%, rgba(0, 209, 255, 0.12) 0%, rgba(37, 99, 235, 0.14) 38%, rgba(5, 8, 22, 0) 75%)",
        }}
      />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        {/* Kinetic Section Heading (word-by-word sweep & dot-matrix halo) */}
        <div
          ref={headingRef}
          className="relative mx-auto max-w-4xl text-center mb-12 md:mb-14 py-4"
        >
          {/* Subtle radial dot-grid texture behind title like the recording */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -inset-y-6 -z-10 opacity-45"
            style={{
              backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.4) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage: "radial-gradient(ellipse 68% 65% at 50% 50%, black 20%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 65% at 50% 50%, black 20%, transparent 80%)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1 text-xs uppercase tracking-[0.2em] text-primary"
          >
            <span className="size-1.5 rounded-full bg-primary glow-cyan" />
            DevSecOps &amp; Autonomous Engineering
          </motion.div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.12] text-white">
            <span className="block">
              {[
                { word: "From", muted: true },
                { word: "code", muted: true },
                { word: "review", muted: true },
                { word: "to", muted: true },
              ].map((item, idx) => (
                <span
                  key={item.word}
                  className="inline-block overflow-hidden align-bottom py-1 -my-1 mr-[0.24em] last:mr-0"
                >
                  <motion.span
                    className={`inline-block ${item.muted ? "text-white/60" : "text-white"}`}
                    initial={{ y: "105%", opacity: 0, filter: "blur(6px)" }}
                    animate={
                      headingInView
                        ? { y: "0%", opacity: 1, filter: "blur(0px)" }
                        : { y: "105%", opacity: 0, filter: "blur(6px)" }
                    }
                    transition={{
                      duration: 0.58,
                      delay: 0.06 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {item.word}
                  </motion.span>
                </span>
              ))}
            </span>

            <span className="block mt-1">
              {[
                { word: "verified", accent: false },
                { word: "deployment.", accent: true },
              ].map((item, idx) => (
                <span
                  key={item.word}
                  className="inline-block overflow-hidden align-bottom py-1 -my-1 mr-[0.24em] last:mr-0"
                >
                  <motion.span
                    className={`inline-block ${
                      item.accent
                        ? "text-gradient drop-shadow-[0_0_24px_rgba(0,209,255,0.28)]"
                        : "text-white"
                    }`}
                    initial={{ y: "105%", opacity: 0, filter: "blur(8px)" }}
                    animate={
                      headingInView
                        ? { y: "0%", opacity: 1, filter: "blur(0px)" }
                        : { y: "105%", opacity: 0, filter: "blur(8px)" }
                    }
                    transition={{
                      duration: 0.65,
                      delay: 0.42 + idx * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {item.word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-sm sm:text-base text-muted-foreground"
          >
            Watch how automated coding workflows catch bugs, patch tests, pass security scans, and
            ship production updates cleanly.
          </motion.p>
        </div>

        {/* Crisp White / Theme-Reactive Interactive Application Box Inside Glowing Cyber Frame */}
        <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-b from-cyan-400/45 via-blue-500/30 to-indigo-500/20 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85),0_0_65px_-20px_rgba(0,209,255,0.35)]">
          <div
            className={`relative rounded-[22px] overflow-hidden border transition-colors duration-500 ${
              isDarkUi
                ? "bg-[#0d1117] text-[#e6edf3] border-[#30363d]"
                : "bg-white text-[#1f2328] border-white/80"
            }`}
          >
            {/* Clean App Window Chrome Bar + Top Repeat Button */}
            <div
              className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 text-xs transition-colors duration-500 ${
                isDarkUi ? "border-[#30363d] bg-[#161b22]" : "border-[#d0d7de] bg-[#f6f8fa]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <div
                  className={`ml-2 hidden sm:flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] transition-colors duration-500 ${
                    isDarkUi
                      ? "border-[#30363d] bg-[#0d1117] text-[#e6edf3]"
                      : "border-[#d0d7de] bg-white text-[#1f2328]"
                  }`}
                >
                  <Code2 className={`size-3.5 ${isDarkUi ? "text-[#58a6ff]" : "text-[#0969da]"}`} />
                  cyberjeet / web-platform
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span
                  className={`hidden sm:inline font-mono text-[11px] transition-colors duration-500 ${
                    isDarkUi ? "text-[#8b949e]" : "text-[#656d76]"
                  }`}
                >
                  Pull requests · #184
                </span>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Repeat animation"
                  title="Repeat"
                  className={`inline-flex size-7 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                    isDarkUi
                      ? "border-[#30363d] bg-[#21262d] text-[#e6edf3] hover:bg-[#30363d]"
                      : "border-[#d0d7de] bg-white text-[#1f2328] hover:bg-[#eaeef2]"
                  }`}
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive Split Application Body */}
            <div
              ref={bodyRef}
              className={`relative flex flex-col lg:flex-row min-h-[470px] md:min-h-[500px] transition-colors duration-500 ${
                isDarkUi ? "bg-[#0d1117]" : "bg-white"
              }`}
            >
              {/* Precision Animated Cursor Overlay with Click Ripple */}
              {cursorVisible && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute top-0 left-0 z-40"
                  initial={{ x: cursorCoords.x, y: cursorCoords.y, opacity: 0 }}
                  animate={{ x: cursorCoords.x, y: cursorCoords.y, opacity: 1 }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Expanding click pulse ring when clicking */}
                  {clicking && (
                    <motion.span
                      key={`ring-${phaseIdx}`}
                      initial={{ scale: 0.3, opacity: 0.85 }}
                      animate={{ scale: 2.3, opacity: 0 }}
                      transition={{ duration: 0.48, ease: "easeOut" }}
                      className="absolute -left-2 -top-2 size-6 rounded-full border-2 border-[#0969da] bg-[#0969da]/25"
                    />
                  )}

                  <motion.div
                    animate={{ scale: clicking ? 0.8 : 1 }}
                    transition={{ duration: 0.14 }}
                    className="relative flex items-start gap-1.5 origin-top-left"
                  >
                    <MousePointer2
                      className={`size-5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)] ${
                        clicking ? "text-[#0969da] fill-[#0969da]" : "text-[#1f2328] fill-white"
                      }`}
                    />
                    {hint && (
                      <motion.span
                        key={hint}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 rounded-md bg-[#1f2328] px-2 py-0.5 text-[10px] font-medium text-white shadow-lg whitespace-nowrap"
                      >
                        {hint}
                      </motion.span>
                    )}
                  </motion.div>
                </motion.div>
              )}

              {/* Column 1: Left Workspace Sidebar */}
              <aside
                className={`hidden lg:flex lg:w-[190px] shrink-0 flex-col justify-between border-r p-3 text-xs transition-colors duration-500 ${
                  isDarkUi ? "border-[#30363d] bg-[#161b22]" : "border-[#d0d7de] bg-[#f6f8fa]"
                }`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between px-2 py-1.5 mb-2 font-semibold transition-colors duration-500 ${
                      isDarkUi ? "text-[#e6edf3]" : "text-[#1f2328]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <LayoutGrid
                        className={`size-3.5 ${isDarkUi ? "text-[#58a6ff]" : "text-[#0969da]"}`}
                      />
                      Workspace
                    </span>
                  </div>
                  <nav className="space-y-0.5">
                    {[
                      { label: "Repositories", icon: Code2, active: false },
                      { label: "Pull requests", icon: GitPullRequest, active: !showAgentPane },
                      { label: "Security", icon: ShieldCheck, active: false },
                      { label: "Actions", icon: Terminal, active: false },
                    ].map((item) => {
                      const NavIcon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] transition-colors ${
                            item.active
                              ? isDarkUi
                                ? "bg-[#1f6feb]/20 text-[#58a6ff] font-semibold border border-[#388bfd]/40"
                                : "bg-[#ddf4ff] text-[#0969da] font-semibold border border-[#54aeff]/40"
                              : isDarkUi
                                ? "text-[#8b949e]"
                                : "text-[#57606a]"
                          }`}
                        >
                          <NavIcon className="size-3.5 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </div>
                      );
                    })}
                  </nav>

                  <div
                    className={`mt-5 px-2 text-[10px] font-mono uppercase tracking-wider ${
                      isDarkUi ? "text-[#8b949e]" : "text-[#6e7781]"
                    }`}
                  >
                    Sessions
                  </div>
                  <div
                    className={`mt-1.5 flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] transition-all ${
                      showAgentPane
                        ? isDarkUi
                          ? "bg-[#21262d] border border-[#388bfd]/45 text-[#e6edf3] font-semibold"
                          : "bg-white border border-[#0969da]/35 text-[#1f2328] font-semibold shadow-xs"
                        : isDarkUi
                          ? "text-[#8b949e]"
                          : "text-[#57606a]"
                    }`}
                  >
                    <span className="truncate">Fix dark mode…</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isDarkUi ? "text-[#58a6ff]" : "text-[#0969da]"
                      }`}
                    >
                      T1
                    </span>
                  </div>
                </div>

                <div
                  className={`flex items-center gap-2 border-t pt-2.5 px-1.5 text-[11px] transition-colors duration-500 ${
                    isDarkUi ? "border-[#30363d] text-[#8b949e]" : "border-[#d0d7de] text-[#57606a]"
                  }`}
                >
                  <span className="flex size-5 items-center justify-center rounded-full bg-gradient-to-br from-[#0969da] to-[#00a8e8] text-[10px] font-bold text-white">
                    CJ
                  </span>
                  <span
                    className={`truncate font-medium ${
                      isDarkUi ? "text-[#e6edf3]" : "text-[#1f2328]"
                    }`}
                  >
                    Cyberjeet Dev
                  </span>
                </div>
              </aside>

              {/* Column 2: Animated Agent Coding Session Pane (Stages 1-4) */}
              {showAgentPane && (
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`lg:w-[320px] shrink-0 border-b lg:border-b-0 lg:border-r p-4 flex flex-col justify-between transition-colors duration-500 ${
                    isDarkUi ? "border-[#30363d] bg-[#0d1117]" : "border-[#d0d7de] bg-[#fbfcfd]"
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between gap-2 pb-3 border-b transition-colors duration-500 ${
                        isDarkUi ? "border-[#30363d]" : "border-[#d0d7de]"
                      }`}
                    >
                      <span
                        className={`font-semibold text-xs truncate ${
                          isDarkUi ? "text-[#e6edf3]" : "text-[#1f2328]"
                        }`}
                      >
                        Fix dark mode toggle
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] border font-medium ${
                          stage === 1
                            ? "border-[#54aeff] bg-[#ddf4ff] text-[#0969da]"
                            : isDarkUi
                              ? "border-[#2ea043]/50 bg-[#238636]/25 text-[#3fb950]"
                              : "border-[#2da44e]/40 bg-[#dafbe1] text-[#1a7f37]"
                        }`}
                      >
                        {stage === 1 ? "Coding…" : "Completed"}
                      </span>
                    </div>

                    <div className="mt-3 flex justify-end">
                      <span
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] transition-colors duration-500 ${
                          isDarkUi
                            ? "border-[#30363d] bg-[#161b22] text-[#58a6ff]"
                            : "border-[#d0d7de] bg-[#f6f8fa] text-[#0969da]"
                        }`}
                      >
                        pr-review-comment-18401
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        isDarkUi ? "text-[#c9d1d9]" : "text-[#24292f]"
                      }`}
                    >
                      I&apos;ll inspect the failing preference test and review feedback before
                      updating the code.
                    </p>

                    {/* Live Animated Coding Trace Steps */}
                    <div className="mt-3 space-y-1.5 font-mono text-[11px]">
                      {AGENT_TRACE_STEPS.map((step, i) => {
                        const visible = i < traceStep;
                        if (!visible) return null;
                        const isCmd = step.icon === "cmd";
                        const isEdit = step.icon === "edit";

                        return (
                          <motion.div
                            key={step.text}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.22 }}
                            className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 transition-colors duration-500 ${
                              isDarkUi
                                ? isCmd
                                  ? "border border-[#30363d] bg-[#161b22] text-[#58a6ff]"
                                  : "bg-[#161b22]/75 text-[#c9d1d9]"
                                : isCmd
                                  ? "border border-[#d0d7de] bg-[#f6f8fa] text-[#0969da]"
                                  : "bg-[#f6f8fa]/70 text-[#24292f]"
                            }`}
                          >
                            {isCmd ? (
                              <Terminal
                                className={`size-3.5 shrink-0 ${
                                  isDarkUi ? "text-[#58a6ff]" : "text-[#0969da]"
                                }`}
                              />
                            ) : isEdit ? (
                              <FileCode2
                                className={`size-3.5 shrink-0 ${
                                  isDarkUi ? "text-[#3fb950]" : "text-[#1a7f37]"
                                }`}
                              />
                            ) : step.icon === "search" ? (
                              <Search
                                className={`size-3.5 shrink-0 ${
                                  isDarkUi ? "text-[#8b949e]" : "text-[#57606a]"
                                }`}
                              />
                            ) : (
                              <CheckCircle2
                                className={`size-3.5 shrink-0 ${
                                  isDarkUi ? "text-[#3fb950]" : "text-[#1a7f37]"
                                }`}
                              />
                            )}
                            <span className="truncate">{step.text}</span>
                          </motion.div>
                        );
                      })}
                    </div>

                    {stage >= 2 && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`mt-3 text-[11px] font-medium leading-relaxed ${
                          isDarkUi ? "text-[#3fb950]" : "text-[#1a7f37]"
                        }`}
                      >
                        All tests pass and review feedback is resolved. Ready to merge.
                      </motion.p>
                    )}
                  </div>

                  {/* Bottom Agent Input Bar */}
                  <div
                    className={`mt-4 rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-[11px] shadow-xs transition-colors duration-500 ${
                      isDarkUi
                        ? "border-[#30363d] bg-[#161b22] text-[#8b949e]"
                        : "border-[#d0d7de] bg-white text-[#6e7781]"
                    }`}
                  >
                    <span className="truncate">Ask anything or refine changes…</span>
                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${
                        isDarkUi
                          ? "bg-[#1f6feb]/20 border-[#388bfd]/45 text-[#58a6ff]"
                          : "bg-[#ddf4ff] border-[#54aeff]/40 text-[#0969da]"
                      }`}
                    >
                      Agent · Auto
                    </span>
                  </div>
                </motion.div>
              )}

              {/* Column 3: Main PR / Code Diff / Merge / Deployed Preview Area */}
              <div
                className={`flex-1 min-w-0 p-4 sm:p-5 flex flex-col justify-between transition-colors duration-500 ${
                  isDarkUi ? "bg-[#0d1117]" : "bg-white"
                }`}
              >
                <div>
                  {/* PR Header Bar */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b transition-colors duration-500 ${
                      isDarkUi ? "border-[#30363d]" : "border-[#d0d7de]"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white transition-colors ${
                          isMerged ? "bg-[#8250df]" : "bg-[#1f883d]"
                        }`}
                      >
                        {isMerged ? (
                          <GitMerge className="size-3" />
                        ) : (
                          <GitPullRequest className="size-3" />
                        )}
                        {isMerged ? "Merged" : "Open"}
                      </span>
                      <h3
                        className={`text-sm sm:text-base font-semibold truncate transition-colors duration-500 ${
                          isDarkUi ? "text-[#e6edf3]" : "text-[#1f2328]"
                        }`}
                      >
                        Add dark mode toggle{" "}
                        <span
                          className={`font-mono text-xs ${
                            isDarkUi ? "text-[#8b949e]" : "text-[#656d76]"
                          }`}
                        >
                          #184
                        </span>
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span
                        ref={changesTabRef}
                        className={`inline-flex items-center rounded-md px-2 py-1 border font-medium transition-all ${
                          target === "changes" && clicking
                            ? "scale-95 border-[#0969da] bg-[#b6e3ff] text-[#0969da] ring-2 ring-[#0969da]/30"
                            : stage === 2 || target === "changes"
                              ? isDarkUi
                                ? "border-[#388bfd]/50 bg-[#1f6feb]/20 text-[#58a6ff]"
                                : "border-[#0969da]/45 bg-[#ddf4ff] text-[#0969da]"
                              : isDarkUi
                                ? "border-[#30363d] bg-[#161b22] text-[#8b949e]"
                                : "border-[#d0d7de] bg-[#f6f8fa] text-[#57606a]"
                        }`}
                      >
                        {stage === 2 ? "Changes +8 -2" : "Changes"}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#1f883d] px-2.5 py-1 font-medium text-white">
                        Review
                        <ChevronDown className="size-3" />
                      </span>
                    </div>
                  </div>

                  {/* STAGE 0 & 1: Validation Summary + Review Comment + Live Checks */}
                  {(stage === 0 || stage === 1) && (
                    <motion.div
                      key="overview-checks"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-4 space-y-3.5"
                    >
                      {/* Validation Summary Card */}
                      <div className="rounded-xl border border-[#d0d7de] bg-[#f6f8fa] p-3.5 text-xs space-y-1.5">
                        <div className="font-semibold text-[#1f2328]">Validation</div>
                        <div className="flex items-center gap-2 text-[#24292f]">
                          <Check className="size-3.5 text-[#1a7f37] shrink-0" />
                          <span>
                            Focused{" "}
                            <code className="rounded bg-[#eff1f3] px-1 py-0.5 text-[#0969da] font-mono">
                              ThemeToggle
                            </code>{" "}
                            tests restore persisted preference.
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[#24292f]">
                          <Check className="size-3.5 text-[#1a7f37] shrink-0" />
                          <span>Build, Cyberjeet review, and CodeQL security checks.</span>
                        </div>
                      </div>

                      {/* Review Comment Card with Clickable Fix Action */}
                      <div className="rounded-xl border border-[#d0d7de] bg-white p-3.5 text-xs shadow-xs">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="flex size-5 items-center justify-center rounded-full bg-[#ddf4ff] border border-[#54aeff]/40 text-[#0969da]">
                              <Sparkles className="size-3" />
                            </span>
                            <span className="font-semibold text-[#1f2328]">cyberjeet-reviewer</span>
                            <span className="text-[10px] text-[#656d76]">just now</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span
                              ref={fixBtnRef}
                              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium border transition-all ${
                                target === "fix" && clicking
                                  ? "scale-90 border-[#0969da] bg-[#0969da] text-white ring-4 ring-[#0969da]/25"
                                  : stage === 0
                                    ? "border-[#0969da]/55 bg-[#ddf4ff] text-[#0969da] shadow-xs"
                                    : "border-[#d0d7de] bg-[#f6f8fa] text-[#57606a]"
                              }`}
                            >
                              <Wrench className="size-3" />
                              Fix
                            </span>
                            <span className="rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-2.5 py-1 text-[11px] font-medium text-[#24292f]">
                              Resolve
                            </span>
                          </div>
                        </div>
                        <p className="text-[#24292f] leading-relaxed">
                          The toggle updates the page, but the preference is lost after reload.
                          Persist the selected theme when this handler runs.
                        </p>
                      </div>

                      {/* Live Running -> Passing CI Checks Panel */}
                      <div className="rounded-xl border border-[#d0d7de] bg-white p-3.5 text-xs">
                        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[#d0d7de]">
                          <span className="font-semibold text-[#1f2328]">
                            {checksDone >= 4 ? "All checks have passed" : "Checks are running…"}
                          </span>
                          <span className="font-mono text-[10px] font-medium text-[#0969da]">
                            {checksDone}/4 Successful
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {[
                            "Build · Production bundle",
                            "CodeQL security scan",
                            "Cyberjeet AI code review",
                            "ThemeToggle · restores preference",
                          ].map((checkName, i) => {
                            const passed = i < checksDone;
                            return (
                              <div
                                key={checkName}
                                className="flex items-center gap-2 rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-2.5 py-1.5 text-[11px]"
                              >
                                {passed ? (
                                  <CheckCircle2 className="size-3.5 text-[#1a7f37] shrink-0" />
                                ) : (
                                  <Loader2 className="size-3.5 text-[#0969da] animate-spin shrink-0" />
                                )}
                                <span className="truncate text-[#24292f]">{checkName}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 2: Code Diff + Review Approval Card */}
                  {stage === 2 && (
                    <motion.div
                      key="code-diff"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-4 space-y-3"
                    >
                      <div className="rounded-xl border border-[#d0d7de] bg-white overflow-hidden font-mono text-[11px]">
                        <div className="flex items-center justify-between bg-[#f6f8fa] px-3 py-2 border-b border-[#d0d7de] text-[#1f2328] font-medium">
                          <span>src/components/ThemeToggle.tsx</span>
                          <span className="text-[#1a7f37]">+1 -1</span>
                        </div>
                        <div className="p-2.5 space-y-1 bg-white">
                          <div className="text-[#656d76] px-2">
                            4 &nbsp;&nbsp;const applyTheme = (next: Theme) =&gt; {"{"}
                          </div>
                          <div className="bg-[#ffebe9] text-[#82071e] px-2 py-0.5 rounded">
                            - &nbsp;document.documentElement.dataset.theme = next;
                          </div>
                          <div className="bg-[#dafbe1] text-[#116329] px-2 py-0.5 rounded">
                            + &nbsp;document.documentElement.dataset.theme = next;
                          </div>
                          <div className="bg-[#dafbe1] text-[#116329] px-2 py-0.5 rounded">
                            + &nbsp;localStorage.setItem(&quot;cj-theme&quot;, next);
                          </div>
                          <div className="text-[#656d76] px-2">7 &nbsp;&nbsp;{"}"};</div>
                        </div>
                      </div>

                      {/* Review Approval Popover */}
                      <div className="rounded-xl border border-[#2da44e]/40 bg-white p-3.5 text-xs shadow-md">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-[#1f2328]">Submit Review</span>
                          <span className="rounded-full bg-[#dafbe1] border border-[#2da44e]/35 px-2 py-0.5 text-[10px] font-medium text-[#1a7f37]">
                            Approve
                          </span>
                        </div>
                        <p className="text-[#24292f] mb-3">
                          The focused fix and persistence regression coverage look clean.
                        </p>
                        <div className="flex justify-end">
                          <span
                            ref={submitReviewBtnRef}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold text-white transition-all ${
                              target === "submitReview" && clicking
                                ? "scale-90 bg-[#116329] ring-4 ring-[#2da44e]/35"
                                : "bg-[#1f883d]"
                            }`}
                          >
                            <Check className="size-3.5" strokeWidth={2.5} />
                            Submit review
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STAGE 3: Merge Pull Request & Deployed Banner */}
                  {stage === 3 && (
                    <motion.div
                      key="merge-stage"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-4 space-y-3.5"
                    >
                      <div className="rounded-xl border border-[#d0d7de] bg-white p-4 text-xs space-y-2.5 shadow-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-[#1f2328]">
                            {isMerged ? "Pull request merged" : "Merge pull request"}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
                              isMerged
                                ? "bg-[#fbefff] border-[#8250df]/45 text-[#8250df]"
                                : "bg-[#dafbe1] border-[#2da44e]/40 text-[#1a7f37]"
                            }`}
                          >
                            <GitMerge className="size-3" />
                            {isMerged ? "Merged to main" : "Ready to merge"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[#1a7f37] font-medium">
                          <CheckCircle2 className="size-4 shrink-0" />
                          <span>
                            All 4 required checks passed · Branch{" "}
                            <code className="rounded bg-[#eff1f3] px-1 py-0.5 font-mono text-[#0969da]">
                              main
                            </code>
                          </span>
                        </div>
                        {!showMergedBanner && (
                          <div className="pt-2 flex justify-end">
                            <span
                              ref={mergeBtnRef}
                              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-semibold text-white shadow-sm transition-all ${
                                target === "merge" && clicking
                                  ? "scale-90 bg-[#116329] ring-4 ring-[#2da44e]/35"
                                  : "bg-[#1f883d]"
                              }`}
                            >
                              <GitMerge className="size-3.5" />
                              Merge pull request
                            </span>
                          </div>
                        )}
                      </div>

                      {showMergedBanner && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                          className="rounded-xl border border-[#2da44e]/35 bg-[#dafbe1]/60 px-4 py-3 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 text-[#116329] font-medium">
                            <Rocket className="size-4 text-[#1a7f37]" />
                            Production build deployed cleanly
                          </div>
                          <span
                            ref={openDeployBtnRef}
                            className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-all ${
                              target === "openDeploy" && clicking
                                ? "scale-90 border-[#0969da] bg-[#0969da] text-white ring-4 ring-[#0969da]/25"
                                : "border-[#d0d7de] bg-white text-[#1f2328]"
                            }`}
                          >
                            Open deployment
                          </span>
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {/* STAGE 4: Live Deployed Preview (Light -> switches the whole window to Dark Theme when selected!) */}
                  {stage === 4 && (
                    <motion.div
                      key="deployed-preview"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`mt-4 rounded-xl border p-4 space-y-3 transition-colors duration-500 ${
                        isDarkUi ? "border-[#30363d] bg-[#161b22]" : "border-[#d0d7de] bg-[#f6f8fa]"
                      }`}
                    >
                      <div
                        className={`flex items-center justify-between border-b pb-2.5 text-xs transition-colors duration-500 ${
                          isDarkUi ? "border-[#30363d]" : "border-[#d0d7de]"
                        }`}
                      >
                        <div>
                          <div
                            className={`font-semibold transition-colors duration-500 ${
                              isDarkUi ? "text-[#e6edf3]" : "text-[#1f2328]"
                            }`}
                          >
                            Live Deployment · Theme Preferences
                          </div>
                          <div
                            className={`text-[11px] transition-colors duration-500 ${
                              isDarkUi ? "text-[#8b949e]" : "text-[#656d76]"
                            }`}
                          >
                            {isDarkUi
                              ? "Dark default active across all views"
                              : "Preference persisted cleanly across reloads"}
                          </div>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-colors duration-500 ${
                            isDarkUi
                              ? "bg-[#238636]/25 border-[#2ea043]/50 text-[#3fb950]"
                              : "bg-[#dafbe1] border-[#2da44e]/35 text-[#1a7f37]"
                          }`}
                        >
                          DEPLOYED
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedTheme("light")}
                          className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                            isDarkUi ? "bg-[#0d1117]" : "bg-white"
                          } ${
                            selectedTheme === "light"
                              ? "border-[#0969da] ring-2 ring-[#0969da]/25"
                              : isDarkUi
                                ? "border-[#30363d] hover:border-[#8b949e]"
                                : "border-[#d0d7de] hover:border-[#8c959f]"
                          }`}
                        >
                          <div className="h-16 rounded-lg bg-[#f6f8fa] border border-[#d0d7de] p-2 mb-2 flex flex-col justify-between">
                            <div className="h-1.5 w-10 rounded bg-[#afb8c1]" />
                            <div className="space-y-1">
                              <div className="h-1.5 w-full rounded bg-[#d0d7de]" />
                              <div className="h-1.5 w-2/3 rounded bg-[#d0d7de]" />
                            </div>
                          </div>
                          <div
                            className={`flex items-center justify-between text-xs font-semibold ${
                              isDarkUi ? "text-[#e6edf3]" : "text-[#1f2328]"
                            }`}
                          >
                            <span>Light default</span>
                            {selectedTheme === "light" && (
                              <CheckCircle2 className="size-3.5 text-[#0969da]" />
                            )}
                          </div>
                        </button>

                        <button
                          ref={darkCardRef}
                          type="button"
                          onClick={() => setSelectedTheme("dark")}
                          className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                            isDarkUi ? "bg-[#0d1117]" : "bg-white"
                          } ${
                            target === "darkTheme" && clicking
                              ? "scale-95 border-[#388bfd] ring-4 ring-[#388bfd]/35"
                              : selectedTheme === "dark"
                                ? "border-[#388bfd] ring-2 ring-[#388bfd]/30"
                                : isDarkUi
                                  ? "border-[#30363d] hover:border-[#8b949e]"
                                  : "border-[#d0d7de] hover:border-[#8c959f]"
                          }`}
                        >
                          <div className="h-16 rounded-lg bg-[#050816] border border-[#30363d] p-2 mb-2 flex flex-col justify-between">
                            <div className="h-1.5 w-10 rounded bg-cyan-400" />
                            <div className="space-y-1">
                              <div className="h-1.5 w-full rounded bg-blue-500/40" />
                              <div className="h-1.5 w-2/3 rounded bg-indigo-500/40" />
                            </div>
                          </div>
                          <div
                            className={`flex items-center justify-between text-xs font-semibold ${
                              isDarkUi ? "text-[#e6edf3]" : "text-[#1f2328]"
                            }`}
                          >
                            <span>Dark default</span>
                            {selectedTheme === "dark" && (
                              <CheckCircle2
                                className={`size-3.5 ${
                                  isDarkUi ? "text-[#58a6ff]" : "text-[#0969da]"
                                }`}
                              />
                            )}
                          </div>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

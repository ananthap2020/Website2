import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/fx/SectionHeading";
import {
  Blocks,
  Cpu,
  FileCode2,
  FileArchive,
  GitBranch,
  GitFork,
  Rocket,
  Search,
  Settings,
  Cloud,
  CheckCircle2,
  Monitor,
  Save,
  Server,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

const PIPELINE = [
  {
    icon: GitBranch,
    l: "Source",
    code: `import { repository } from "@cyberjeet/git";

const repo = repository("cyberjeet/core-app");

repo.on("push", async (commit) => {
  console.log(\`New commit \${commit.hash}\`);
  await runSecurityScan(commit);
  await runUnitTests(commit);
});

// › branch main · up to date
// › all checks passed`,
  },
  {
    icon: Cpu,
    l: "Build",
    code: `import { build } from "@cyberjeet/ci";

export const artifact = await build({
  entry: "./src/index.ts",
  target: "es2022",
  minify: true,
  sourcemap: false,
});

// › compiling src/index.ts...
// › resolving dependencies...
// › build complete · 0 vulns · 4.2s`,
  },
  {
    icon: Cloud,
    l: "Deploy",
    code: `import { secure, deploy } from "@cyberjeet/core";

export const app = await secure(workload)
  .with({ zeroTrust: true, mfa: "enforced" })
  .observability("real-time")
  .deploy({
    region: ["IN", "US", "EU"],
    sla: "99.99%",
  });

// › validating policy-as-code...
// › deploy started · routing traffic`,
  },
  {
    icon: Rocket,
    l: "Scale",
    code: `import { autoscale } from "@cyberjeet/ops";

await autoscale(app, {
  metrics: ["cpu", "memory", "latency"],
  thresholds: {
    cpu: "> 75%",
    latency: "> 200ms"
  },
  limits: { min: 4, max: 256 },
});

// › load spike detected (latency: 210ms)
// › scaling to 256 instances globally`,
  },
];

const CODE_TOKENS = /(\/\/[^\n]*|`[^`]*`|"[^"\n]*"|'[^'\n]*'|\b(?:import|from|const|export|await|async|true|false|new)\b|\b(?:build|repository|secure|deploy|autoscale|console|log)\b|\b\d+(?:\.\d+)?\b)/g;

function highlightedCode(code: string) {
  return code.split(CODE_TOKENS).filter(Boolean).map((token, index) => {
    let color = "text-slate-200";
    if (token.startsWith("//")) color = "text-slate-500 italic";
    else if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) color = "text-amber-300";
    else if (/^(import|from|const|export|await|async|true|false|new)$/.test(token)) color = "text-fuchsia-400";
    else if (/^(build|repository|secure|deploy|autoscale|console|log)$/.test(token)) color = "text-sky-300";
    else if (/^\d/.test(token)) color = "text-violet-300";
    return <span key={`${token}-${index}`} className={color}>{token}</span>;
  });
}

export function CodeShowcase() {
  const [active, setActive] = useState(2);
  const [typedLength, setTypedLength] = useState(0);
  const [animationStage, setAnimationStage] = useState<"typing" | "saved" | "sending" | "transfer" | "preview">("typing");
  const [previewSection, setPreviewSection] = useState<"about" | "capabilities">("about");
  const activePipeline = PIPELINE[active];

  useEffect(() => {
    const codeLength = activePipeline.code.length;
    setTypedLength(0);
    setAnimationStage("typing");
    setPreviewSection("about");
    const delayedActions: number[] = [];

    const typingTimer = window.setInterval(() => {
      setTypedLength((current) => {
        if (current >= codeLength) {
          window.clearInterval(typingTimer);
          if (active === 2) {
            delayedActions.push(window.setTimeout(() => setAnimationStage("saved"), 500));
            delayedActions.push(window.setTimeout(() => setAnimationStage("sending"), 1250));
            delayedActions.push(window.setTimeout(() => setAnimationStage("transfer"), 2200));
            delayedActions.push(window.setTimeout(() => setActive(3), 5600));
          }
          if (active === 3) {
            delayedActions.push(window.setTimeout(() => setAnimationStage("preview"), 700));
            delayedActions.push(window.setTimeout(() => setActive(0), 6000));
          }
          if (active === 0) delayedActions.push(window.setTimeout(() => setActive(1), 1200));
          if (active === 1) delayedActions.push(window.setTimeout(() => setActive(2), 1200));
          return current;
        }
        // Character-by-character keeps Source and Build intentionally calm and readable.
        return Math.min(current + 1, codeLength);
      });
    }, 28);

    return () => {
      window.clearInterval(typingTimer);
      delayedActions.forEach(window.clearTimeout);
    };
  }, [active, activePipeline.code]);

  const visibleCode = activePipeline.code.slice(0, typedLength);
  const lineNumbers = Array.from(
    { length: Math.max(11, visibleCode.split("\n").length) },
    (_, index) => index + 1,
  );

  return (
    <section className="relative py-28">
      <div className="container mx-auto max-w-[1440px] px-6">
        <SectionHeading
          eyebrow="Software Development"
          title={
            <>
              We know how to <span className="text-gradient">code</span>.
            </>
          }
          sub="Scalable software, AI, machine learning and enterprise-grade digital solutions — built to ship and built to last."
        />

        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex h-[420px] overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#0b1020]/95 shadow-[0_22px_60px_-28px_rgba(0,196,255,0.65)] md:h-[470px]"
          >
            <aside className="hidden w-11 shrink-0 flex-col items-center gap-5 border-r border-white/10 bg-[#090d19] py-4 text-slate-500 sm:flex">
              <FileCode2 className="size-5 text-cyan-300" />
              <Search className="size-4" />
              <GitFork className="size-4" />
              <Blocks className="size-4" />
              <Settings className="mt-auto size-4" />
            </aside>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex h-10 items-center border-b border-white/10 bg-[#111827] text-[10px] text-slate-400">
                <div className="hidden h-full w-32 items-center border-r border-white/10 px-3 font-medium uppercase tracking-[0.14em] text-slate-500 md:flex">
                  Explorer
                </div>
                <div className="flex h-full items-center gap-2 border-r border-white/10 border-t-2 border-t-cyan-400 bg-[#0b1020] px-3 font-mono text-slate-200">
                  <FileCode2 className="size-3.5 text-sky-400" />
                  {activePipeline.l.toLowerCase()}.ts
                  <span className="ml-2 text-slate-600">×</span>
                </div>
                <div className="ml-auto flex items-center gap-1.5 px-3">
                  <span className="size-2 rounded-full bg-red-400" />
                  <span className="size-2 rounded-full bg-amber-300" />
                  <span className="size-2 rounded-full bg-emerald-400" />
                </div>
              </div>
              <div className="flex min-h-0 flex-1 bg-[#0b1020]">
                <div className="hidden w-32 shrink-0 border-r border-white/10 bg-[#0d1324] px-3 pt-4 text-[10px] font-mono text-slate-500 md:block">
                  <p className="mb-3 uppercase tracking-[0.14em] text-slate-600">Cyberjeet</p>
                  <p className="flex items-center gap-2 text-slate-300"><span className="text-cyan-400">⌄</span> pipeline</p>
                  <p className="mt-2 flex items-center gap-2 pl-3 text-sky-300"><FileCode2 className="size-3" /> {activePipeline.l.toLowerCase()}.ts</p>
                </div>
                <div className="relative min-w-0 flex-1 overflow-hidden">
                  {animationStage !== "preview" && animationStage !== "transfer" ? (
                    <>
                      <div className="absolute inset-y-0 left-0 w-11 border-r border-white/[0.06] bg-[#0a0f1c] pt-4 text-right font-mono text-[10px] leading-6 text-slate-600">
                        {lineNumbers.map((line) => <div key={line} className="pr-3">{line}</div>)}
                      </div>
                      <AnimatePresence mode="wait">
                        <motion.pre
                          key={active}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="absolute inset-0 m-0 overflow-auto p-4 pb-16 pl-16 font-mono text-[11px] leading-6 text-slate-200 sm:text-xs"
                        >
                          <code>{highlightedCode(visibleCode)}<span className="ml-px inline-block h-4 w-1 animate-pulse bg-cyan-300 align-[-2px]" /></code>
                        </motion.pre>
                      </AnimatePresence>
                    </>
                  ) : animationStage === "transfer" ? (
                    <motion.div initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} className="absolute inset-0 overflow-hidden bg-[#0b1020] p-5 text-slate-100">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2 font-mono text-[10px] text-sky-200"><FileArchive className="size-4 text-sky-400" /> deploy.bundle <span className="text-slate-500">· 2.4 MB</span></div>
                        <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[9px] font-medium text-emerald-300">encrypted transfer</span>
                      </div>
                      <div className="relative mt-8 flex items-center justify-between gap-3">
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="z-10 flex w-24 flex-col items-center rounded-lg border border-sky-400/35 bg-sky-400/10 p-3 text-center">
                          <FileCode2 className="size-7 text-sky-300" /><span className="mt-2 font-mono text-[9px]">deploy.ts</span><span className="text-[8px] text-slate-500">saved file</span>
                        </motion.div>
                        <div className="relative h-px flex-1 bg-cyan-300/25">
                          {[0, 0.65, 1.3].map((delay) => <motion.span key={delay} initial={{ left: "0%", opacity: 0 }} animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.5, delay, repeat: Infinity, ease: "linear" }} className="absolute -top-1.5 size-3 rounded-sm border border-cyan-100 bg-cyan-400 shadow-[0_0_14px_#22d3ee]" />)}
                        </div>
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: [0.9, 1.04, 1] }} transition={{ duration: 1.2 }} className="z-10 flex w-24 flex-col items-center rounded-lg border border-emerald-400/35 bg-emerald-400/10 p-3 text-center">
                          <Server className="size-7 text-emerald-300" /><span className="mt-2 font-mono text-[9px]">cloud-01</span><span className="text-[8px] text-slate-500">secure server</span>
                        </motion.div>
                      </div>
                      <div className="mt-8 rounded-md border border-white/10 bg-black/20 p-3 font-mono text-[10px] leading-5 text-slate-400">
                        <p><span className="text-cyan-300">›</span> establishing TLS 1.3 tunnel <span className="text-emerald-300">complete</span></p>
                        <p><span className="text-cyan-300">›</span> streaming deployment bundle <span className="animate-pulse text-cyan-200">█████████░</span> 92%</p>
                        <p><span className="text-cyan-300">›</span> verifying signed artifact...</p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 overflow-hidden bg-[#f8fafc] p-3 text-slate-900">
                      <div className="flex items-center gap-2 rounded-md bg-slate-200 px-2 py-1.5 text-[9px] text-slate-500">
                        <Monitor className="size-3 text-cyan-700" /> <span className="rounded bg-white px-2 py-0.5 text-slate-700">https://app.cyberjeet.io</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between px-1">
                        <span className="text-[9px] font-bold tracking-[0.18em] text-slate-800">CYBERJEET</span>
                        <div className="flex gap-1">
                          {(["about", "capabilities"] as const).map((section) => <button key={section} onClick={() => setPreviewSection(section)} className={`rounded px-1.5 py-1 text-[8px] capitalize transition ${previewSection === section ? "bg-cyan-100 font-semibold text-cyan-800" : "text-slate-500 hover:bg-slate-200"}`}>{section}</button>)}
                        </div>
                      </div>
                      <AnimatePresence mode="wait">
                        {previewSection === "about" ? (
                          <motion.div key="about" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} className="mt-2 rounded-lg bg-gradient-to-br from-slate-950 via-[#123f6b] to-cyan-700 p-3 text-white shadow-lg">
                            <p className="text-[8px] uppercase tracking-[0.2em] text-cyan-200">About Cyberjeet</p>
                            <p className="mt-1 text-base font-semibold leading-tight">Engineering confidence at scale.</p>
                            <p className="mt-1 text-[8px] leading-relaxed text-slate-200">We build secure software, cloud platforms and intelligent systems for teams ready to move faster.</p>
                            <div className="mt-2 flex items-center gap-2 text-[8px] font-medium text-cyan-100"><UsersRound className="size-3" /> People-first delivery <span className="h-3 w-px bg-white/25" /> <ShieldCheck className="size-3" /> Security by design</div>
                          </motion.div>
                        ) : (
                          <motion.div key="capabilities" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} className="mt-2 grid grid-cols-2 gap-2">
                            {["Cloud engineering", "AI & automation", "Cybersecurity", "Managed operations"].map((item, index) => <motion.div whileHover={{ y: -2 }} key={item} className="rounded-lg border border-cyan-100 bg-white p-2 shadow-sm"><span className="text-[8px] text-cyan-700">0{index + 1}</span><p className="mt-1 text-[9px] font-semibold text-slate-700">{item}</p></motion.div>)}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <div className="mt-2 grid grid-cols-3 gap-2">{["Users", "Latency", "Regions"].map((label, index) => <div key={label} className="rounded-md border border-slate-200 bg-white p-1.5 shadow-sm"><p className="text-[7px] text-slate-400">{label}</p><p className="mt-0.5 text-[10px] font-semibold">{["18.4k", "84ms", "12"][index]}</p></div>)}</div>
                    </motion.div>
                  )}
                  <AnimatePresence>
                    {active === 2 && animationStage !== "typing" && animationStage !== "transfer" && (
                      <motion.div initial={{ y: 48, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 48, opacity: 0 }} className="absolute bottom-5 left-0 right-0 mx-3 rounded-md border border-cyan-400/25 bg-[#0a1528]/95 px-3 py-2 font-mono text-[10px] shadow-xl">
                        {animationStage === "saved" ? <span className="flex items-center gap-2 text-emerald-300"><Save className="size-3.5" /> deploy.ts saved successfully</span> : <span className="flex items-center gap-2 text-cyan-200"><Server className="size-3.5 animate-pulse" /> sending secure deployment to cyberjeet cloud <span className="ml-auto text-emerald-300">● connected</span></span>}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="absolute bottom-0 left-0 right-0 flex h-5 items-center justify-between bg-cyan-500/80 px-3 text-[9px] font-medium text-[#07101d]">
                    <span className="flex items-center gap-1">{(animationStage === "preview" || animationStage === "transfer") && <CheckCircle2 className="size-3" />} main</span><span>{animationStage === "preview" ? "Preview · Saved output" : animationStage === "transfer" ? "Deploy Transfer · Secure" : <>TypeScript&nbsp;&nbsp; UTF-8&nbsp;&nbsp; Ln {visibleCode.split("\n").length}, Col {visibleCode.split("\n").at(-1)?.length ?? 0}</>}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">A pipeline you can trust.</h3>
            <p className="text-muted-foreground mb-8">
              From commit to global rollout. Signed builds, policy-as-code, and continuous
              compliance baked in.
              <br />
              <br />
              <span className="text-sm text-primary/80">
                Select a step below to watch its code being written.
              </span>
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {PIPELINE.map((p, i) => {
                const Icon = p.icon;
                const isActive = active === i;
                return (
                  <motion.div
                    key={p.l}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`glass border-gradient rounded-2xl p-4 text-center cursor-pointer transition-all duration-300 ${
                      isActive
                        ? "bg-white/10 ring-2 ring-primary/50 scale-105"
                        : "hover:bg-white/5 hover:scale-105"
                    }`}
                  >
                    <Icon
                      className={`mx-auto mb-2 size-5 transition-colors duration-300 ${isActive ? "text-cyan-400" : "text-primary/70"}`}
                    />
                    <div
                      className={`text-xs font-medium transition-colors duration-300 ${isActive ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {p.l}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

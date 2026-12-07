import { useEffect, useMemo, useRef } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";

interface CharToken {
  char: string;
  italic: boolean;
  index: number;
}

interface WordGroup {
  chars: CharToken[];
  trailingSpace: boolean;
  spaceIndex?: number;
}

function buildWordGroups(intro: string): { words: WordGroup[]; totalChars: number } {
  const cleanText = intro.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();

  // Emphasize the closing clause / final words in italic (matching editorial cinema captions)
  const rawWords = cleanText.split(" ");
  const italicStartWord = Math.max(
    0,
    rawWords.length - Math.min(6, Math.max(3, Math.floor(rawWords.length * 0.16))),
  );

  const groups: WordGroup[] = [];
  let charIndex = 0;

  rawWords.forEach((word, wIdx) => {
    const isItalic = wIdx >= italicStartWord;
    const chars: CharToken[] = [];

    for (const ch of word) {
      chars.push({
        char: ch,
        italic: isItalic,
        index: charIndex++,
      });
    }

    const hasTrailing = wIdx < rawWords.length - 1;
    const spaceIdx = hasTrailing ? charIndex++ : undefined;

    groups.push({
      chars,
      trailingSpace: hasTrailing,
      spaceIndex: spaceIdx,
    });
  });

  return { words: groups, totalChars: charIndex };
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function ScrollTypeIntro({ intro, accent }: { intro: string; accent: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hintRef = useRef<HTMLDivElement>(null);

  const { words, totalChars } = useMemo(() => buildWordGroups(intro), [intro]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.88", "end 0.85"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const applyProgress = (progress: number) => {
    const feather = 7;
    const head = progress * (totalChars + feather);

    for (let i = 0; i < totalChars; i++) {
      const el = charRefs.current[i];
      if (!el) continue;

      const local = clamp01((head - i) / feather);
      if (local <= 0.005) {
        el.style.opacity = "0";
        el.style.filter = "blur(4px)";
        el.style.transform = "scale(0.82)";
      } else if (local >= 0.995) {
        el.style.opacity = "1";
        el.style.filter = "blur(0px)";
        el.style.transform = "scale(1)";
      } else {
        const blur = (1 - local) * 4;
        const scale = 0.82 + local * 0.18;
        el.style.opacity = local.toFixed(3);
        el.style.filter = `blur(${blur.toFixed(2)}px)`;
        el.style.transform = `scale(${scale.toFixed(3)})`;
      }
    }

    if (hintRef.current) {
      hintRef.current.style.opacity = progress >= 0.9 ? "0" : "0.55";
    }
  };

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      applyProgress(1);
      return;
    }
    applyProgress(smoothProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalChars]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      applyProgress(latest);
    }
  });

  charRefs.current.length = totalChars;

  return (
    <section
      ref={sectionRef}
      className="relative h-[155vh] border-y border-white/[0.06] bg-[#040713]/85 backdrop-blur-md"
    >
      <div className="sticky top-0 flex min-h-[78vh] flex-col items-center justify-center px-6 py-20">
        {/* Subtle atmospheric center vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            background: `radial-gradient(ellipse 65% 50% at 50% 50%, ${accent}14, transparent 70%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p
            className="text-2xl sm:text-3xl md:text-[2.15rem] lg:text-[2.45rem] font-normal leading-[1.36] tracking-[-0.015em] text-slate-100 select-none"
            style={{ fontFamily: '"Newsreader", Georgia, "Times New Roman", serif' }}
            aria-label={intro}
          >
            {words.map((group, wIdx) => (
              <span key={wIdx} className="inline">
                <span className="inline-block whitespace-nowrap">
                  {group.chars.map((token) => (
                    <span
                      key={token.index}
                      ref={(el) => {
                        charRefs.current[token.index] = el;
                      }}
                      className={`inline-block will-change-[opacity,transform,filter] ${
                        token.italic ? "italic text-white" : ""
                      }`}
                      style={{
                        opacity: 0,
                        filter: "blur(4px)",
                        transform: "scale(0.82)",
                        transformOrigin: "center bottom",
                      }}
                    >
                      {token.char}
                    </span>
                  ))}
                </span>
                {group.trailingSpace && group.spaceIndex !== undefined && (
                  <span
                    ref={(el) => {
                      charRefs.current[group.spaceIndex!] = el;
                    }}
                    className="inline"
                    style={{ opacity: 0 }}
                  >
                    {" "}
                  </span>
                )}
              </span>
            ))}
          </p>

          <div
            ref={hintRef}
            className="mt-10 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50 transition-opacity duration-300"
          >
            <span className="size-1.5 rounded-full animate-pulse" style={{ background: accent }} />
            <span>Scroll to read</span>
          </div>
        </div>
      </div>
    </section>
  );
}

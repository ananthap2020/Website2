import { useEffect, useRef } from "react";

const GRID_W = 112;
const GRID_H = 80;
const CYCLE_DURATION = 13.0;

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * Crisp pixel-art animation on an integer 112x80 logical canvas (`image-rendering: pixelated`):
 * a pixel developer walks in from the left, sits in an ergonomic pixel chair, and types
 * live code onto a pixel workstation monitor until a DEPLOYED badge pops up.
 */
export function DeveloperDeskAnimation({ accent = "#00D1FF" }: { accent?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTime = performance.now();
    let rafId = 0;

    // Integer pixel helper
    const px = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    const drawPixelSpriteWalking = (baseX: number, baseY: number, frame: number) => {
      // frame: 0, 1, 2, 3 (classic 4-step RPG walk cycle); baseY = feet bottom (69)
      const bob = frame === 1 || frame === 3 ? -1 : 0;
      const y = baseY - 23 + bob;
      const x = Math.round(baseX);

      // Head (hair + face + eye + headphones)
      px(x + 2, y, 6, 2, "#0f172a"); // top hair
      px(x + 1, y + 1, 2, 3, "#0f172a"); // back hair
      px(x + 3, y + 2, 5, 5, "#f1c7a1"); // face
      px(x + 7, y + 3, 1, 1, "#050816"); // eye
      px(x + 2, y + 2, 2, 3, "#475569"); // headphones earcup
      px(x + 3, y, 2, 1, "#64748b"); // headband

      // Neck & Cyber Blue Hoodie Torso
      px(x + 4, y + 7, 2, 1, "#e2b48b");
      px(x + 2, y + 8, 6, 7, "#0284c7");
      px(x + 3, y + 8, 4, 2, "#38bdf8"); // shoulder highlight
      px(x + 2, y + 13, 6, 2, "#0369a1"); // hem shadow

      // Arms & Legs per walk frame
      if (frame === 0) {
        // Back arm & front arm swing apart
        px(x + 1, y + 9, 2, 5, "#0369a1");
        px(x + 1, y + 14, 2, 1, "#e2b48b");
        px(x + 7, y + 9, 2, 5, "#38bdf8");
        px(x + 8, y + 14, 2, 1, "#f1c7a1");
        // Stride A
        px(x + 2, y + 15, 2, 6, "#1e293b");
        px(x + 1, y + 21, 3, 2, "#00d1ff"); // back shoe
        px(x + 6, y + 15, 2, 6, "#334155");
        px(x + 6, y + 21, 4, 2, "#38bdf8"); // front shoe
      } else if (frame === 2) {
        // Opposite swing
        px(x + 7, y + 9, 2, 5, "#0369a1");
        px(x + 8, y + 14, 2, 1, "#e2b48b");
        px(x + 2, y + 9, 2, 5, "#38bdf8");
        px(x + 1, y + 14, 2, 1, "#f1c7a1");
        // Stride B
        px(x + 6, y + 15, 2, 6, "#1e293b");
        px(x + 6, y + 21, 4, 2, "#00d1ff");
        px(x + 2, y + 15, 2, 6, "#334155");
        px(x + 1, y + 21, 3, 2, "#38bdf8");
      } else {
        // Contact / passing pose
        px(x + 4, y + 9, 2, 5, "#38bdf8");
        px(x + 4, y + 14, 2, 2, "#f1c7a1");
        px(x + 3, y + 15, 3, 6, "#334155");
        px(x + 3, y + 21, 4, 2, "#38bdf8");
      }
    };

    const drawPixelSpriteSeated = (
      x: number,
      yOffset: number,
      typingFrame: number,
      nod: number,
    ) => {
      // Seated on chair at x=50, yOffset=0..2 (lowering into seat)
      const y = 39 + yOffset;

      // Head
      px(x + 2, y + nod, 6, 2, "#0f172a");
      px(x + 1, y + 1 + nod, 2, 3, "#0f172a");
      px(x + 3, y + 2 + nod, 5, 5, "#f1c7a1");
      px(x + 7, y + 3 + nod, 1, 1, "#050816");
      px(x + 2, y + 2 + nod, 2, 3, "#475569");
      px(x + 3, y + nod, 2, 1, "#64748b");

      // Torso leaning slightly forward toward desk
      px(x + 4, y + 7, 2, 1, "#e2b48b");
      px(x + 2, y + 8, 6, 8, "#0284c7");
      px(x + 4, y + 8, 4, 3, "#38bdf8");
      px(x + 2, y + 14, 6, 2, "#0369a1");

      // Seated bent legs (thighs forward under desk, shins down to floor y=69)
      px(x + 3, y + 16, 10, 3, "#334155"); // thighs
      px(x + 11, y + 18, 3, 10 - yOffset, "#1e293b"); // shins
      px(x + 11, 67, 5, 2, "#38bdf8"); // shoes on floor

      // Back arm & Front arm reaching to pixel keyboard at x=62..68, y=46
      const tapL = typingFrame === 0 ? -1 : 0;
      const tapR = typingFrame === 1 ? -1 : 0;

      // Back arm (darker blue sleeve)
      px(x + 7, y + 9, 4, 2, "#0369a1");
      px(x + 10, y + 10 + tapR, 5, 2, "#0369a1");
      px(x + 15, y + 10 + tapR, 2, 2, "#e2b48b");

      // Front arm (brighter cyan-blue sleeve)
      px(x + 5, y + 9, 4, 2, "#38bdf8");
      px(x + 8, y + 9 + tapL, 5, 2, "#38bdf8");
      px(x + 13, y + 9 + tapL, 2, 2, "#f1c7a1");
    };

    const drawDeployBadge = (yOff: number) => {
      // Crisp 8-bit green pill above monitor (x=72..104, y=13..22)
      const bx = 73;
      const by = 14 + Math.round(yOff);
      px(bx + 1, by, 28, 8, "#10b981");
      px(bx, by + 1, 30, 6, "#10b981");
      px(bx + 1, by, 28, 1, "#6ee7b7"); // top pixel highlight

      // Tiny pixel checkmark + text blocks inside badge
      // Checkmark
      px(bx + 3, by + 4, 1, 1, "#050816");
      px(bx + 4, by + 5, 1, 1, "#050816");
      px(bx + 5, by + 4, 1, 1, "#050816");
      px(bx + 6, by + 3, 1, 1, "#050816");

      // Pixel "SHIPPED" glyph bars
      px(bx + 9, by + 3, 3, 2, "#050816");
      px(bx + 13, by + 3, 4, 2, "#050816");
      px(bx + 18, by + 3, 3, 2, "#050816");
      px(bx + 22, by + 3, 5, 2, "#050816");
    };

    const renderFrame = (t: number) => {
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, GRID_W, GRID_H);

      // Monitor ambient pixel glow halo
      const glowAlpha = t >= 3.8 && t < 12.3 ? 0.14 : 0.06;
      px(70, 22, 34, 24, `rgba(0, 209, 255, ${glowAlpha * 0.5})`);
      px(74, 24, 28, 20, `rgba(0, 209, 255, ${glowAlpha})`);

      // Floor line & pixel tiles
      px(4, 69, GRID_W - 8, 1, "#334155");
      px(4, 70, GRID_W - 8, 1, "#1e293b");

      // ─── Pixel Office Chair (x=46..58) ───
      const chairDip = t >= 3.4 && t < 4.2 ? 1 : t >= 3.7 ? 1 : 0;
      // Base & casters
      px(51, 58 + chairDip, 2, 8 - chairDip, "#475569");
      px(47, 66, 10, 1, "#64748b");
      px(47, 67, 2, 2, "#94a3b8");
      px(51, 67, 2, 2, "#94a3b8");
      px(55, 67, 2, 2, "#94a3b8");
      // Backrest & cushion
      px(46, 40 + chairDip, 3, 14, "#1e293b");
      px(46, 40 + chairDip, 1, 14, accent); // cyber blue trim pixel line
      px(47, 54 + chairDip, 11, 3, "#1e293b");
      px(47, 54 + chairDip, 11, 1, "#334155");

      // ─── Pixel Developer Animation Phases ───
      let charAlpha = 1;
      if (t > 12.3) {
        charAlpha = 1 - clamp01((t - 12.3) / 0.6);
      } else if (t < 0.3) {
        charAlpha = clamp01(t / 0.3);
      }

      ctx.save();
      ctx.globalAlpha = charAlpha;

      if (t < 3.0) {
        // Walking in from left (x=6 -> x=46)
        const walkX = lerp(6, 46, t / 3.0);
        const frame = Math.floor(t * 7) % 4;
        drawPixelSpriteWalking(walkX, 69, frame);
      } else if (t < 3.7) {
        // Lowering smoothly into chair
        const p = clamp01((t - 3.0) / 0.7);
        const dropY = p < 0.5 ? -3 : -1;
        drawPixelSpriteSeated(48, dropY, 0, 0);
      } else {
        // Seated & typing rapidly
        const isTyping = t < 11.2;
        const typeFrame = isTyping ? Math.floor((t - 3.7) * 11) % 2 : 0;
        const nod = t >= 11.2 && t < 12.1 && Math.floor((t - 11.2) * 6) % 2 === 0 ? 1 : 0;
        drawPixelSpriteSeated(48, 0, typeFrame, nod);
      }
      ctx.restore();

      // ─── Pixel Workstation Desk & Computer (Right Side, drawn cleanly in front of knees) ───
      // Desk legs
      px(60, 51, 2, 18, "#475569");
      px(100, 51, 2, 18, "#475569");
      // Desk tabletop
      px(58, 48, 46, 3, "#334155");
      px(58, 48, 46, 1, "#64748b");

      // Pixel Keyboard & Mouse
      px(62, 46, 9, 2, "#94a3b8");
      px(63, 46, 2, 1, "#e2e8f0");
      px(66, 46, 3, 1, "#cbd5e1");
      px(73, 47, 2, 1, "#64748b"); // mouse

      // Pixel Coffee Mug & Rising Steam
      px(98, 43, 4, 5, "#38bdf8");
      px(102, 44, 1, 3, "#38bdf8");
      const steamStep = Math.floor(t * 4) % 4;
      px(99, 41 - steamStep, 1, 1, "rgba(255,255,255,0.45)");
      px(100, 39 - ((steamStep + 2) % 4), 1, 1, "rgba(255,255,255,0.35)");

      // Monitor Stand & Widescreen Pixel Monitor
      px(87, 45, 3, 3, "#64748b");
      px(83, 47, 11, 1, "#94a3b8");
      // Bezel
      px(76, 25, 24, 20, "#0f172a");
      px(76, 25, 24, 1, accent); // crisp top trim
      px(76, 44, 24, 1, "rgba(0,209,255,0.45)");
      // Screen
      px(78, 27, 20, 16, "#050918");

      // Pixel Code Lines typing onto Monitor (3.7s -> 10.9s) with crisp 1px spacing
      const codeColors = ["#38bdf8", "#34d399", "#7b61ff", "#00f0ff", "#34d399"];
      const codeLens = [14, 16, 11, 15, 12];
      const codeProg = clamp01((t - 3.8) / 6.9);

      let curLine = 0;
      let curLen = 0;
      codeLens.forEach((maxL, idx) => {
        const start = idx / codeLens.length;
        const end = (idx + 1) / codeLens.length;
        const p = clamp01((codeProg - start) / (end - start));
        const w = Math.round(maxL * p);
        if (w > 0) {
          px(80, 29 + idx * 3, w, 2, codeColors[idx]);
          curLine = idx;
          curLen = w;
        }
      });

      // Blinking Pixel Cursor
      if (t >= 3.7 && t < 12.2 && Math.floor(t * 4) % 2 === 0) {
        px(80 + curLen + 1, 29 + curLine * 3, 1, 2, "#ffffff");
      }

      // Pixel "SHIPPED" popup & celebratory sparkles (10.7s -> 12.4s)
      if (t >= 10.7 && t < 12.4) {
        const popP = clamp01((t - 10.7) / 0.35);
        const yBounce = popP < 1 ? (1 - popP) * 4 : 0;
        drawDeployBadge(yBounce);
        if (Math.floor(t * 6) % 2 === 0) {
          px(70, 16, 1, 1, "#38bdf8");
          px(105, 19, 1, 1, "#34d399");
        }
      }
    };

    if (reduceMotion) {
      renderFrame(8.5);
      return;
    }

    const tick = (now: number) => {
      const elapsed = ((now - startTime) / 1000) % CYCLE_DURATION;
      renderFrame(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [accent]);

  return (
    <div className="overflow-hidden rounded-3xl bg-black p-4 sm:p-5 shadow-[0_28px_75px_-22px_rgba(0,0,0,0.85)] select-none pointer-events-none">
      <canvas
        ref={canvasRef}
        width={GRID_W}
        height={GRID_H}
        className="w-full h-auto block"
        style={{ imageRendering: "pixelated" }}
        aria-label="Pixel-art animation of a developer walking to a desk, sitting down, and typing code"
      />
    </div>
  );
}

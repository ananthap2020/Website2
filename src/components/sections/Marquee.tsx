const LOGOS = [
  "1.png",
  "2.png",
  "3.png",
  "4.png",
  "5.jpg",
  "6.png",
  "7.png",
  "8.jpg",
  "10.png",
  "13.png",
  "14.png",
  "16.png",
  "17.png",
  "18.png",
];

const TOP_LOGOS = ["01.png", "02.png", "04.png", "05.png", "06.png", "07.png", "08.jpg", "09.png"];

function getLogoClass(src: string, isTopRow: boolean): string {
  if (isTopRow && (src === "04.png" || src === "09.png")) {
    return "rounded-lg bg-white/95 p-2 opacity-100";
  }
  if (src === "8.jpg") {
    return "mix-blend-screen brightness-110 opacity-95";
  }
  if (src === "5.jpg") {
    return "rounded-md opacity-95";
  }
  if (src === "3.png" || src === "6.png" || src === "10.png") {
    return "brightness-125 contrast-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] opacity-95";
  }
  return "opacity-90";
}

function LogoTrack({
  logos,
  reverse = false,
  durationSeconds,
  isTopRow = false,
}: {
  logos: string[];
  reverse?: boolean;
  durationSeconds: number;
  isTopRow?: boolean;
}) {
  const repeated = [...logos, ...logos];

  return (
    <div className="group/track relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      <div
        className={`flex w-max items-center gap-16 group-hover/track:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        {repeated.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={`/${src}`}
            alt="Partner logo"
            loading="lazy"
            className={`h-10 md:h-12 w-auto max-w-[160px] object-contain transition-all duration-300 hover:scale-105 hover:opacity-100 ${getLogoClass(src, isTopRow)}`}
          />
        ))}
      </div>
    </div>
  );
}

export function Marquee({ singleLine = false }: { singleLine?: boolean }) {
  return (
    <section className="relative border-y border-border/60 bg-background/40 py-10 backdrop-blur-sm">
      <p className="mb-6 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Trusted by partners &amp; enterprises worldwide
      </p>

      {!singleLine && (
        <div className="mb-10">
          <LogoTrack logos={TOP_LOGOS} durationSeconds={TOP_LOGOS.length * 2.2} isTopRow />
        </div>
      )}

      <LogoTrack logos={LOGOS} reverse={singleLine} durationSeconds={LOGOS.length * 2.0} />
    </section>
  );
}

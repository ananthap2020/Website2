import { Link } from "react-router-dom";
import { useRef, type ReactNode, type MouseEvent } from "react";

type Props = {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
};

export function MagneticButton({
  to,
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.25;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const base =
    "group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300";
  const styles =
    variant === "primary"
      ? "bg-gradient-cyber text-primary-foreground glow-cyan hover:brightness-110"
      : "glass text-foreground hover:bg-white/5";

  const inner = (
    <span
      ref={ref}
      className="relative z-10 inline-flex items-center gap-2 transition-transform duration-300 ease-out"
    >
      {children}
    </span>
  );

  const wrap = `${base} ${styles} ${className}`;
  if (to)
    return (
      <Link to={to} onMouseMove={move} onMouseLeave={reset} onClick={onClick} className={wrap}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} onMouseMove={move} onMouseLeave={reset} onClick={onClick} className={wrap}>
        {inner}
      </a>
    );
  return (
    <button onMouseMove={move} onMouseLeave={reset} onClick={onClick} className={wrap}>
      {inner}
    </button>
  );
}

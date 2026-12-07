import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV, SERVICES, PRODUCTS } from "@/data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [blurAnim, setBlurAnim] = useState<"idle" | "in" | "out">("idle");
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileServicesOpen(false);
    setMobileProductsOpen(false);
  }, [loc.pathname]);

  const isActive = (to: string) =>
    to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(to);

  const activeLinkClass = "!text-white bg-white/10 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]";

  const handleMouseEnter = () => setBlurAnim("in");
  const handleMouseLeave = () =>
    setBlurAnim((prev) => (prev === "in" || prev === "idle" ? "out" : "out"));

  return (
    <div className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div className="w-full px-8 pt-2 pb-4 flex items-start justify-between">
        {/* Left Side: Logo */}
        <div className="flex-1 pointer-events-auto flex items-center justify-start">
          <Link
            to="/"
            className="group inline-flex items-center absolute top-2 left-2 md:top-1 md:left-4"
          >
            <img
              src="./cyberjeet.png"
              alt="Cyberjeet Logo"
              className="h-14 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-xl"
            />
          </Link>
        </div>

        {/* Center: Navigation Pill */}
        <header
          className="relative transition-all duration-300 rounded-full pointer-events-auto shrink-0 hidden lg:block lg:ml-24 xl:ml-32"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className={[
              "absolute inset-0 rounded-full -z-10 border shadow-xl",
              "transition-[background-color,border-color,box-shadow] duration-500 ease-in-out",
              scrolled
                ? "bg-background/95 border-white/10 shadow-black/40"
                : blurAnim === "in"
                  ? "bg-background/60 border-white/10 shadow-black/30"
                  : blurAnim === "out"
                    ? "bg-background/30 border-white/5 shadow-black/10"
                    : "bg-background/30 border-white/5 shadow-black/10",
              !scrolled && blurAnim === "in" ? "nav-blur-wave-in" : "",
              !scrolled && blurAnim === "out" ? "nav-blur-wave-out" : "",
              scrolled ? "[backdrop-filter:blur(14px)] [-webkit-backdrop-filter:blur(14px)]" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          />
          <div className="flex px-6 h-14 md:h-16 items-center">
            <nav className="flex items-center justify-center gap-2 xl:gap-4">
              {NAV.map((n) => {
                const Icon = n.icon;

                if (n.label === "Services") {
                  return (
                    <div key={n.to} className="relative group/services py-6">
                      <Link
                        to={n.to}
                        className={`group flex items-center gap-2 px-4 py-2 rounded-full text-[15px] font-medium text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white ${isActive(n.to) ? activeLinkClass : ""}`}
                      >
                        {Icon && (
                          <Icon className="size-4 opacity-70 transition-opacity group-hover:opacity-100" />
                        )}
                        {n.label}
                        <ChevronDown className="size-3.5 opacity-50 transition-transform duration-300 group-hover/services:rotate-180" />
                      </Link>

                      {/* Desktop Dropdown Mega Menu */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible translate-y-3 group-hover/services:opacity-100 group-hover/services:visible group-hover/services:translate-y-0 transition-all duration-300 w-[900px] z-50">
                        <div className="glass border-gradient rounded-2xl p-4 grid grid-cols-3 gap-2 shadow-2xl bg-background/95 backdrop-blur-xl">
                          {SERVICES.map((s) => {
                            const SIcon = s.icon;
                            return (
                              <Link
                                key={s.link}
                                to={s.link}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group/item"
                              >
                                <div className="mt-0.5 shrink-0 rounded-lg bg-primary/10 p-2 text-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-colors">
                                  <SIcon className="size-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-foreground group-hover/item:text-primary transition-colors">
                                    {s.title}
                                  </div>
                                  <div className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                                    {s.desc}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                }

                if (n.label === "Products") {
                  return (
                    <div key={n.to} className="relative group/products py-6">
                      <Link
                        to={n.to}
                        className={`group flex items-center gap-2 px-4 py-2 rounded-full text-[15px] font-medium text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white ${isActive(n.to) ? activeLinkClass : ""}`}
                      >
                        {Icon && (
                          <Icon className="size-4 opacity-70 transition-opacity group-hover:opacity-100" />
                        )}
                        {n.label}
                        <ChevronDown className="size-3.5 opacity-50 transition-transform duration-300 group-hover/products:rotate-180" />
                      </Link>

                      {/* Desktop Dropdown Mega Menu */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible translate-y-3 group-hover/products:opacity-100 group-hover/products:visible group-hover/products:translate-y-0 transition-all duration-300 w-[900px] z-50">
                        <div className="glass border-gradient rounded-2xl p-4 grid grid-cols-3 gap-2 shadow-2xl bg-background/95 backdrop-blur-xl">
                          {PRODUCTS.map((p) => {
                            const PIcon = p.icon;
                            return (
                              <Link
                                key={p.title}
                                to={p.link || "/products"}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group/item"
                              >
                                <div className="mt-0.5 shrink-0 rounded-lg bg-primary/10 p-2 text-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-colors">
                                  <PIcon className="size-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-foreground group-hover/item:text-primary transition-colors">
                                    {p.title}
                                  </div>
                                  <div className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                                    {p.desc}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    className={`group flex items-center gap-2 px-4 py-2 rounded-full text-[15px] font-medium text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white ${isActive(n.to) ? activeLinkClass : ""}`}
                  >
                    {Icon && (
                      <Icon className="size-4 opacity-70 transition-opacity group-hover:opacity-100" />
                    )}
                    {n.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>

        {/* Right Side: Mobile Menu Button */}
        <div className="flex-1 pointer-events-auto flex justify-end items-center">
          <div className="lg:hidden">
            <button
              aria-label="Toggle menu"
              className="inline-flex size-10 items-center justify-center rounded-full glass"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="absolute top-24 inset-x-4 lg:hidden rounded-3xl border border-border/60 bg-background/95 backdrop-blur-xl max-h-[calc(100vh-8rem)] overflow-y-auto pointer-events-auto shadow-2xl z-40">
          <nav className="flex flex-col px-6 py-4">
            {NAV.map((n) => {
              const Icon = n.icon;

              if (n.label === "Services") {
                return (
                  <div key={n.to} className="flex flex-col">
                    <div
                      className="flex items-center justify-between rounded-xl px-4 py-4 hover:bg-white/5 cursor-pointer"
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    >
                      <div className="flex items-center gap-3 text-base font-medium text-muted-foreground">
                        {Icon && <Icon className="size-5" />}
                        {n.label}
                      </div>
                      <ChevronDown
                        className={`size-5 text-muted-foreground transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? "max-h-[1000px] opacity-100 mt-2 mb-4" : "max-h-0 opacity-0"}`}
                    >
                      <div className="flex flex-col gap-1 pl-12 pr-4 border-l border-white/10 ml-6">
                        {SERVICES.map((s) => (
                          <Link
                            key={s.link}
                            to={s.link}
                            className="py-3 text-sm text-muted-foreground hover:text-white transition-colors"
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              if (n.label === "Products") {
                return (
                  <div key={n.to} className="flex flex-col">
                    <div
                      className="flex items-center justify-between rounded-xl px-4 py-4 hover:bg-white/5 cursor-pointer"
                      onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                    >
                      <div className="flex items-center gap-3 text-base font-medium text-muted-foreground">
                        {Icon && <Icon className="size-5" />}
                        {n.label}
                      </div>
                      <ChevronDown
                        className={`size-5 text-muted-foreground transition-transform duration-300 ${mobileProductsOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${mobileProductsOpen ? "max-h-[1000px] opacity-100 mt-2 mb-4" : "max-h-0 opacity-0"}`}
                    >
                      <div className="flex flex-col gap-1 pl-12 pr-4 border-l border-white/10 ml-6">
                        {PRODUCTS.map((p) => (
                          <Link
                            key={p.title}
                            to={p.link || "/products"}
                            className="py-3 text-sm text-muted-foreground hover:text-white transition-colors"
                          >
                            {p.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`flex items-center gap-3 rounded-xl px-4 py-4 text-base font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground ${isActive(n.to) ? "!text-foreground bg-white/5" : ""}`}
                >
                  {Icon && <Icon className="size-5" />}
                  {n.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}

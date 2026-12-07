import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail, Phone } from "lucide-react";
import { SITE } from "@/data/site";

const FOOTER_COLUMNS = [
  {
    heading: "Services",
    links: [
      { label: "24×7 SOC & NOC", to: "/services/soc-noc" },
      { label: "VAPT Services", to: "/services/vapt" },
      { label: "Software, Web & Mobile", to: "/services/software-development" },
      { label: "Cloud Hosting & Migration", to: "/services/cloud-hosting" },
      { label: "ISO Certifications & Audits", to: "/services/iso-certifications" },
      { label: "Managed IT & Remote Support", to: "/services/managed-it" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "Patch Management", to: "/products/patch-management" },
      { label: "Asset Management", to: "/products/asset-management" },
      { label: "ITSM", to: "/products/itsm" },
      { label: "NMS", to: "/products/nms" },
      { label: "All Products", to: "/products" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Banking & Financial", to: "/industries" },
      { label: "Healthcare", to: "/industries" },
      { label: "Manufacturing", to: "/industries" },
      { label: "Retail & eCommerce", to: "/industries" },
      { label: "Government", to: "/industries" },
      { label: "Enterprise SaaS", to: "/industries" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "All Services", to: "/services" },
      { label: "Careers", to: "/careers" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    label: "X · TWITTER",
    href: "https://x.com/CyberjeetP",
  },
  {
    label: "FACEBOOK",
    href: "https://www.facebook.com/p/Cyberjeet-Pvt-Ltd-100076178978212/",
  },
  {
    label: "INSTAGRAM",
    href: "https://www.instagram.com/cyberjeet_pvt.ltd",
  },
];

/**
 * Curtain-reveal royal-blue footer used on the Products and Services pages.
 * On tablet/desktop (`md+`), it stays fixed at the bottom inside a `clip-path: inset(0)`
 * container whose height tracks the footer, so scrolling down smoothly lifts the page
 * above it like a curtain to reveal the footer underneath.
 */
export function CurtainFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [footerHeight, setFooterHeight] = useState<number>(480);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const updateHeight = () => {
      const h = el.offsetHeight;
      if (h > 0) setFooterHeight(h);
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    window.addEventListener("resize", updateHeight, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div
      className="relative w-full"
      style={{
        clipPath: "inset(0)",
      }}
    >
      {/* Spacer reserves exact footer scroll height on md+ where footer is fixed */}
      <div
        className="hidden md:block pointer-events-none"
        style={{ height: `${footerHeight}px` }}
        aria-hidden="true"
      />

      <footer
        ref={footerRef}
        className="relative md:fixed md:bottom-0 md:inset-x-0 z-0 bg-background border-t border-border/60 text-foreground overflow-hidden"
      >
        {/* Original Cyberjeet footer background: grid + radial glow + top cyan hairline */}
        <div
          className="pointer-events-none absolute inset-0 grid-bg opacity-50"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 radial-fade opacity-70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
          aria-hidden="true"
        />

        <div className="container mx-auto max-w-7xl px-6 pt-14 pb-8 md:pt-16 md:pb-10 relative">
          {/* Top Grid: Brand + Newsletter on Left, 4 Navigation Columns on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Brand + Stay Connected Form */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <img
                  src="./cyberjeet.png"
                  alt="Cyberjeet Logo"
                  className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <div>
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground">
                  Stay Connected with <span className="text-gradient">Cyberjeet</span>.
                </h3>
                <p className="mt-2 text-xs md:text-sm text-muted-foreground max-w-sm leading-relaxed">
                  {SITE.legal} — {SITE.footerTagline}
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="max-w-xs space-y-2.5 pt-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your business email"
                  aria-label="Business email address"
                  className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none ring-2 ring-transparent focus:border-primary/60 focus:ring-primary/25 backdrop-blur-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-cyber px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-cyan-500/15 transition-opacity hover:opacity-90 cursor-pointer"
                >
                  {subscribed ? "Subscribed" : "Get Cyberjeet Updates"}
                </button>
                {subscribed && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-primary">
                    <CheckCircle2 className="size-3.5 shrink-0" />
                    Thanks! We&apos;ll keep you updated.
                  </p>
                )}
              </form>
            </div>

            {/* Right 4 Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <h4 className="text-sm font-semibold text-foreground mb-4 tracking-wide">
                    {col.heading}
                  </h4>
                  <ul className="space-y-2.5 text-xs md:text-[13px] text-muted-foreground">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.to}
                          className="hover:text-foreground hover:underline underline-offset-4 transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Social Strip spanning neatly under Company / across right side */}
              <div className="col-span-2 sm:col-span-4 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/60">
                <div className="flex flex-wrap items-center gap-5 text-[11px] font-mono tracking-widest text-muted-foreground">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="size-3.5 text-primary" />
                    {SITE.phones[0]}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="size-3.5 text-primary" />
                    {SITE.email}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal + Certifications Bar */}
          <div className="mt-10 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span>
                © {new Date().getFullYear()} {SITE.legal}. All rights reserved.
              </span>
              <Link to="/contact" className="hover:text-foreground transition-colors">
                Contact Support
              </Link>
              <Link to="/about" className="hover:text-foreground transition-colors">
                Security &amp; Compliance
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 bg-muted/10 border border-border/20 rounded-xl p-3 backdrop-blur-sm">
              <img
                src="./make_in_india_clean.png"
                alt="Make in India"
                className="h-18 w-auto object-contain pointer-events-none select-none dark:invert-0"
                draggable={false}
              />
              <div className="flex items-center gap-4 object-contain pointer-events-none select-none">
                <img
                  src="./image%20(10).png"
                  alt="CMMI Level 3"
                  className="h-14 w-auto object-contain pointer-events-none select-none"
                  draggable={false}
                />
                <img
                  src="./image%20(11).png"
                  alt="ISO 27001 Certified"
                  className="h-18 w-auto object-contain pointer-events-none select-none"
                  draggable={false}
                />
                <img
                  src="./iso9001_clean.png"
                  alt="ISO 9001 Certified"
                  className="h-14 w-auto object-contain pointer-events-none select-none"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

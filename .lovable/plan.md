# Cyberjeet Pvt Ltd — Enterprise Website Plan

A billion-dollar-feel cybersecurity site inspired by Stripe, Vercel, Palo Alto, and CrowdStrike. Dark theme, glowing gradients, 3D network globe, smooth scrolling storytelling, glassmorphism, and scroll-triggered reveals throughout.

Note on stack: this project runs on **TanStack Start + Vite + Tailwind v4** (not Next.js). The visual/animation goals are fully achievable on this stack — I'll use Framer Motion, GSAP + ScrollTrigger, Lenis smooth scroll, and Three.js (via react-three-fiber). No functionality is lost.

---

## Route architecture

Each major section becomes its own SEO-indexable route with unique `head()` metadata. The home page tells the story; deep pages give detail.

```
/                 Home (hero → trust → about preview → services preview → products → expertise → why → industries → testimonials → CTA)
/about            Full About + timeline + leadership story
/services         All 9 services with deep cards
/products         Patch Mgmt, Asset Mgmt, GRC — full product pages
/industries       7 industries grid + detail
/careers          Culture + open roles
/contact          Full contact form + map + details
```

Shared header (sticky, glassmorphism, magnetic nav) and footer rendered in `__root.tsx`.

---

## Design system (`src/styles.css`)

Replace defaults with the Cyberjeet palette as oklch tokens:

- `--background` Deep Black `#050816`
- `--foreground` Soft White `#F5F7FA`
- `--primary` Cyber Blue `#00D1FF`
- `--accent` Electric Purple `#7B61FF`
- `--ring/glow` Neon Cyan `#00F0FF`
- Custom: `--gradient-cyber`, `--gradient-mesh`, `--shadow-glow`, `--glass-bg`, `--glass-border`

Typography via Google Fonts: **Space Grotesk** (headings), **Inter** (body), **JetBrains Mono** (code blocks).

Default to dark theme (`<html class="dark">` in `__root.tsx`).

---

## Sections & components (home page storytelling)

1. **Hero** — Fullscreen. Three.js wireframe globe with orbiting particles + connecting lines (react-three-fiber). Parallax grid overlay. Headline "Powering Digital Confidence" with split-text reveal (GSAP). Mouse-reactive radial glow. Floating stat cards (10+ Years, 24x7 SOC, Global, AI-Driven). Two magnetic CTAs.
2. **Trust marquee** — Infinite logo strip (RSA, Imperva, Micro Focus, BeyondTrust, Trustbuilder, Edgenexus). Grayscale → color on hover with cyan glow.
3. **About preview** — Glass card + animated counters (years, clients, countries, engineers). Link to `/about`.
4. **Services preview** — Bento-style cards with 3D tilt + gradient border glow. Stagger reveal on scroll.
5. **Products** — Three holographic mock dashboard panels (Patch Mgmt, Asset Mgmt, GRC) with floating UI chips and animated chart bars.
6. **Cybersecurity expertise** — Storytelling scroll section: pinned cyber map with animated threat pings, SVG scan lines, AI network visualization.
7. **Software development** — Animated terminal + code block typing effect + DevOps pipeline diagram.
8. **Why Cyberjeet** — 8-item Bento grid with glowing borders, hover lift, animated icons.
9. **Industries** — Horizontal scrolling card rail with industry illustrations.
10. **Testimonials** — Glassmorphism carousel, featured Apollo Power Systems quote, auto-scroll.
11. **Final CTA** — Gradient mesh background, "Request Free Demo".
12. **Footer** — Cyber-grid animated background, nav columns, newsletter, socials, tagline.

---

## Animation infrastructure

- **Lenis** smooth scroll wired in `__root.tsx`.
- **Framer Motion** for component reveals, stagger, magnetic buttons, page transitions.
- **GSAP + ScrollTrigger** for pinned storytelling sections, split-text, parallax, horizontal scroll rails.
- **Three.js / @react-three/fiber + drei** for the hero globe and particle field (lazy-loaded, suspense fallback).
- **Custom cursor** component (dot + trailing ring with mix-blend) — disabled on touch devices.
- **Reduced-motion** guard: respect `prefers-reduced-motion` everywhere.

---

## Reusable components (`src/components/`)

- `Hero/Globe.tsx`, `Hero/StatCard.tsx`, `Hero/index.tsx`
- `nav/Header.tsx`, `nav/Footer.tsx`, `nav/MagneticLink.tsx`
- `ui-fx/CustomCursor.tsx`, `ui-fx/GridBackground.tsx`, `ui-fx/GradientMesh.tsx`, `ui-fx/GlowCard.tsx`, `ui-fx/SectionHeading.tsx`, `ui-fx/Counter.tsx`, `ui-fx/Marquee.tsx`
- `sections/Services.tsx`, `sections/Products.tsx`, `sections/Expertise.tsx`, `sections/CodeShowcase.tsx`, `sections/WhyBento.tsx`, `sections/Industries.tsx`, `sections/Testimonials.tsx`, `sections/CTA.tsx`
- `forms/ContactForm.tsx` (Zod-validated)
- `lib/useLenis.ts`, `lib/useMagnetic.ts`, `lib/useReducedMotion.ts`
- `data/services.ts`, `data/products.ts`, `data/industries.ts`, `data/testimonials.ts`, `data/clients.ts`

---

## SEO & accessibility

- Per-route `head()` with unique title, description, og:title, og:description, og:type, canonical (leaf only).
- JSON-LD `Organization` in `__root.tsx`; `Service` schema on `/services`; `ContactPage` on `/contact`.
- Single `<main>` per route, semantic landmarks, aria-labels on icon buttons, focus rings using `--ring`, contrast checked against dark bg, all animations honor `prefers-reduced-motion`.

---

## Dependencies to add

`framer-motion`, `gsap`, `lenis`, `three`, `@react-three/fiber`, `@react-three/drei`, `zod` (already standard), `react-hook-form`, `@hookform/resolvers`.

---

## Build order

1. Design tokens + fonts + dark default + Lenis + custom cursor.
2. Header/Footer in `__root.tsx`.
3. Home: Hero (with Three.js globe) → Trust marquee → About preview → Services preview → Products → Expertise → Code showcase → Why Bento → Industries → Testimonials → CTA.
4. Sub-routes: `/about`, `/services`, `/products`, `/industries`, `/careers`, `/contact`.
5. Pass for animations polish, accessibility, SEO meta, responsive QA.

---

## Out of scope (call out)

- Real backend / form submission (form will validate + show success state; wiring to email or Lovable Cloud can be added on request).
- Real auth, dashboards, analytics integrations.
- Real client logos (placeholder text-based logo chips with the listed brand names — replace with licensed SVGs later).

Ready to implement on approval.

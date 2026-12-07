import { createFileRoute } from "@tanstack/react-router";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { Industries } from "@/components/sections/Industries";
import { CTA } from "@/components/sections/CTA";

import { Marquee } from "@/components/sections/Marquee";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries — Cyberjeet" },
      {
        name: "description",
        content:
          "Cyberjeet serves banking, healthcare, manufacturing, retail, government, education and SaaS.",
      },
      { property: "og:title", content: "Industries — Cyberjeet" },
      {
        property: "og:description",
        content: "Regulated industries trust Cyberjeet for secure transformation.",
      },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <div className="relative">
      <ProlibuSquaresBg />
      <section className="relative pt-48 pb-10">
        <div className="container mx-auto max-w-5xl px-6 text-center relative">
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight">
            <span className="text-gradient">Industries</span> we serve
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Deep domain knowledge across the regulated industries that demand zero compromise on
            security.
          </p>
        </div>
      </section>
      <Marquee />
      <Industries />
      <CTA />
    </div>
  );
}

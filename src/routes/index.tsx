import { createFileRoute } from "@tanstack/react-router";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { Hero } from "@/components/hero/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { AgenticCodingShowcase } from "@/components/sections/AgenticCodingShowcase";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Services } from "@/components/sections/Services";
import { Products } from "@/components/sections/Products";
import { Expertise } from "@/components/sections/Expertise";
import { CodeShowcase } from "@/components/sections/CodeShowcase";
import { WhyBento } from "@/components/sections/WhyBento";
import { Industries } from "@/components/sections/Industries";
import { OfficePresence } from "@/components/sections/OfficePresence";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cyberjeet — Secure. Scale. Transform." },
      {
        name: "description",
        content:
          "Enterprise cybersecurity, 24×7 SOC & NOC, VAPT, cloud migration, software development and AI-driven security from Cyberjeet Pvt Ltd.",
      },
      { property: "og:title", content: "Cyberjeet — Secure. Scale. Transform." },
      {
        property: "og:description",
        content:
          "Enterprise cybersecurity, cloud and digital transformation for global organizations.",
      },
      { property: "og:url", content: "/" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative">
      <ProlibuSquaresBg />
      <Hero />
      <Marquee singleLine />
      <AgenticCodingShowcase />
      <AboutPreview />
      <Services />
      <Products />
      <OfficePresence />
      <Expertise />
      <CodeShowcase />
      <WhyBento />
      <Industries />

      {/* <Testimonials /> */}
      <CTA />
    </div>
  );
}

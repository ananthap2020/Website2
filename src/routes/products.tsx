import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/pages/Products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Cyberjeet" },
      {
        name: "description",
        content:
          "Patch Management, Asset Management, ITSM and NMS platforms engineered for the enterprise.",
      },
      { property: "og:title", content: "Cyberjeet Products" },
      { property: "og:description", content: "Battle-tested enterprise products from Cyberjeet." },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { SERVICE_DETAILS } from "@/data/services-data";

const data = SERVICE_DETAILS["resource-manpower"];

export const Route = createFileRoute("/services_/resource-manpower")({
  head: () => ({
    meta: [
      { title: `${data.title} — Cyberjeet` },
      { name: "description", content: data.intro.slice(0, 160) },
    ],
    links: [{ rel: "canonical", href: "/services/resource-manpower" }],
  }),
  component: () => <ServiceDetailPage data={data} />,
});

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Shield, Terminal, Globe, Award, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/fx/SectionHeading";
import { IndiaMap } from "./IndiaMap";

interface Office {
  id: string;
  city: string;
  stateId: string; // matches the SVG path id
  role: string;
  address: string;
  icon: LucideIcon;
  coordinates: { left: string; top: string };
}

const OFFICES: Office[] = [
  {
    id: "bangalore",
    city: "Bengaluru",
    stateId: "ka",
    role: "401, 1st Floor, Unit B2, Pentaken Tower, 28th Main Rd, HSR Layout, Bengaluru, Karnataka 560102",
    address: "Indiranagar, Bengaluru, Karnataka 560038",
    icon: MapPin,
    coordinates: { left: "31.9%", top: "78.7%" },
  },
  {
    id: "gurugram",
    city: "Gurugram",
    stateId: "hr",
    role: "FIRST FLOOR, Plot No. B&B1, Vanijya Nikunj, Udyog Vihar, Phase, Near Enkay Tower, Gurugram, Haryana - 122016",
    address: "DLF Cyber City, Gurugram, Haryana 122002",
    icon: MapPin,
    coordinates: { left: "30.0%", top: "30.2%" },
  },
  {
    id: "lucknow",
    city: "Lucknow",
    stateId: "up",
    role: "8TH FLOOR, UNIT NO. 806A, LEVANA CYBER HEIGHTS, VIBHUTI KHAND, GOMTI NAGAR, Lucknow, Uttar Pradesh - 226010",
    address: "Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010",
    icon: MapPin,
    coordinates: { left: "43.3%", top: "32.3%" },
  },
  {
    id: "delhi",
    city: "New Delhi",
    stateId: "dl",
    role: "New Delhi, Delhi - 110001",
    address: "Connaught Place, New Delhi, Delhi 110001",
    icon: MapPin,
    coordinates: { left: "30.8%", top: "29.6%" },
  },
];

export function OfficePresence() {
  const [hoveredOfficeId, setHoveredOfficeId] = useState<string | null>(null);
  const [hoveredMapStateId, setHoveredMapStateId] = useState<string | null>(null);

  // Determine which state to highlight on the map
  const activeOfficeStateIds = OFFICES.map((o) => o.stateId);
  const currentHighlightedStateId = hoveredOfficeId
    ? OFFICES.find((o) => o.id === hoveredOfficeId)?.stateId || null
    : hoveredMapStateId;

  // Handle map state hover -> highlight corresponding card if any
  const handleMapHover = (stateId: string | null) => {
    setHoveredMapStateId(stateId);
    if (stateId) {
      const office = OFFICES.find((o) => o.stateId === stateId);
      if (office) {
        setHoveredOfficeId(office.id);
      } else {
        setHoveredOfficeId(null);
      }
    } else {
      setHoveredOfficeId(null);
    }
  };

  return (
    <section className="relative py-28 border-t border-white/5 bg-background-light/20">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,209,255,0.03),transparent_40%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(123,97,255,0.03),transparent_40%)] pointer-events-none" />

      <div className="container mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Presence"
          title={
            <>
              Serving enterprises <span className="text-gradient">wherever they operate</span>.
            </>
          }
          sub="With strategic defense centers and delivery offices across India, we build and support secure systems globally."
        />

        <div className="grid gap-12 lg:grid-cols-12 items-center mt-8">
          {/* Map Column */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-full max-w-[450px] aspect-[612/696] p-4 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#030714]/95 via-[#050b21]/92 to-[#07112e]/95 backdrop-blur-xl shadow-[0_28px_75px_-18px_rgba(2,6,23,0.95)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_45%,rgba(0,209,255,0.08),transparent_65%)]"
              />
              <IndiaMap
                hoveredOfficeState={currentHighlightedStateId}
                onHoverState={handleMapHover}
                activeOfficeStates={activeOfficeStateIds}
              />

              {/* Locator Pins */}
              {OFFICES.map((office) => {
                const isHovered = hoveredOfficeId === office.id;
                const IconComponent = office.icon;

                return (
                  <div
                    key={office.id}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300"
                    style={{
                      left: office.coordinates.left,
                      top: office.coordinates.top,
                    }}
                    onMouseEnter={() => setHoveredOfficeId(office.id)}
                    onMouseLeave={() => setHoveredOfficeId(null)}
                  >
                    {/* Ring pulsing animation */}
                    <div className="relative flex items-center justify-center">
                      <span
                        className={`absolute size-8 rounded-full bg-primary/30 transition-all duration-300 ${
                          isHovered ? "scale-150 opacity-100" : "scale-100 opacity-60 animate-pulse"
                        }`}
                      />
                      <span
                        className={`absolute size-12 rounded-full border border-primary/20 transition-all duration-300 ${
                          isHovered ? "scale-150 opacity-100 pulse-ring" : "scale-0 opacity-0"
                        }`}
                      />
                      {/* Active Core Dot */}
                      <span className="relative flex size-3.5 rounded-full bg-primary glow-cyan" />
                    </div>

                    {/* Popover Callout */}
                    <div
                      className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none transition-all duration-300 ${
                        isHovered
                          ? "opacity-100 translate-y-0 scale-100"
                          : "opacity-0 translate-y-1 scale-95"
                      }`}
                    >
                      <div className="glass px-3 py-1.5 rounded-xl border border-primary/30 text-xs font-semibold whitespace-nowrap text-white flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,209,255,0.2)]">
                        <IconComponent className="size-3.5 text-primary" />
                        {office.city}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cards Column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {OFFICES.map((office) => {
              const isHighlighted = hoveredOfficeId === office.id;
              const IconComponent = office.icon;

              return (
                <motion.div
                  key={office.id}
                  className={`glass rounded-2xl p-6 transition-all duration-300 border ${
                    isHighlighted
                      ? "border-primary/40 shadow-[0_0_25px_rgba(0,209,255,0.05)] bg-primary/[0.02]"
                      : "border-white/5 bg-transparent"
                  }`}
                  onMouseEnter={() => setHoveredOfficeId(office.id)}
                  onMouseLeave={() => setHoveredOfficeId(null)}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex gap-4 items-start">
                    <div
                      className={`p-3 rounded-xl border transition-all duration-300 ${
                        isHighlighted
                          ? "bg-primary/10 border-primary/30 text-primary glow-cyan"
                          : "bg-white/5 border-white/5 text-muted-foreground"
                      }`}
                    >
                      <IconComponent className="size-6" />
                    </div>

                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <h3
                          className={`text-xl font-display font-semibold transition-colors duration-300 ${
                            isHighlighted ? "text-primary glow-text" : "text-white"
                          }`}
                        >
                          {office.city}
                        </h3>
                        <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                          <MapPin className="size-3 text-primary" />
                          {office.address.split(", ").slice(-2, -1)[0]}
                        </span>
                      </div>

                      <p className="text-xs font-medium text-primary tracking-wide uppercase font-mono">
                        {office.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

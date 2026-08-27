import { useState } from "react";

const elements = [
  {
    id: "light",
    name: "LIGHT",
    label: "01",
    description:
      "Natural and intentional lighting that shapes atmosphere. The way light moves through a space defines its mood at every hour of the day.",
    detail: "Natural light · Ambient design · Shadow play · Dusk to dawn",
  },
  {
    id: "material",
    name: "MATERIAL",
    label: "02",
    description:
      "Textures and materials selected to create depth and character. Stone, timber, fabric and metal each carry warmth, weight and meaning.",
    detail: "Natural stone · Warm timber · Soft fabrics · Architectural concrete",
  },
  {
    id: "proportion",
    name: "PROPORTION",
    label: "03",
    description:
      "Balanced spaces that feel natural and effortless. Proportion is the invisible hand that makes a room feel right without knowing why.",
    detail: "Spatial ratios · Ceiling heights · Scale relationships · Volume",
  },
  {
    id: "comfort",
    name: "COMFORT",
    label: "04",
    description:
      "Design that works beautifully for everyday life. Comfort is not an afterthought — it is the measure of a design's true success.",
    detail: "Ergonomics · Flow · Habitation · Everyday ease",
  },
  {
    id: "detail",
    name: "DETAIL",
    label: "05",
    description:
      "Small decisions that elevate the entire experience. The quality of a join, a profile, a handle — these are what separate the good from the exceptional.",
    detail: "Joinery · Edge profiles · Hardware · Surface finish",
  },
  {
    id: "nature",
    name: "NATURE",
    label: "06",
    description:
      "A connection between architecture, interiors and the surrounding environment. The best spaces never feel disconnected from the landscape that holds them.",
    detail: "Views · Planting · Natural ventilation · Landscape integration",
  },
];

export default function LuxuryElements() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      className="py-24 md:py-36"
      style={{ backgroundColor: "#EDE8E0" }}
    >
      <div className="px-8 md:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
                06 — Design Thinking
              </span>
              <div className="w-12 h-px" style={{ backgroundColor: "#D0C9BF" }} />
            </div>
            <h2
              className="fraunces"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3.5rem)",
                fontWeight: 300,
                letterSpacing: "-0.01em",
                color: "#191512",
              }}
            >
              What makes a space
              <br />
              <span style={{ fontStyle: "italic", color: "#B8956A" }}>feel luxurious?</span>
            </h2>
          </div>
          <div className="flex items-end">
            <p
              style={{ color: "#7A6E64", fontWeight: 300, fontSize: "0.9rem", lineHeight: 1.8, maxWidth: "28rem" }}
            >
              Luxury in a space is not a single quality. It is the sum of many deliberate choices
              — each one considered, each one purposeful.
            </p>
          </div>
        </div>

        {/* Elements grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: "#D0C9BF" }}>
          {elements.map((el) => {
            const isActive = active === el.id;
            return (
              <div
                key={el.id}
                className="relative cursor-pointer transition-all duration-400 group"
                style={{
                  backgroundColor: isActive ? "#191512" : "#EDE8E0",
                  padding: "2.5rem 2rem",
                  minHeight: "200px",
                }}
                onMouseEnter={() => setActive(el.id)}
                onMouseLeave={() => setActive(null)}
              >
                {/* Number */}
                <span
                  className="dm-mono text-xs mb-6 block transition-colors duration-300"
                  style={{ color: isActive ? "rgba(184,149,106,0.7)" : "#D0C9BF" }}
                >
                  {el.label}
                </span>

                {/* Name */}
                <h3
                  className="fraunces mb-4 transition-colors duration-300"
                  style={{
                    fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                    fontWeight: 300,
                    letterSpacing: "-0.01em",
                    color: isActive ? "white" : "#191512",
                  }}
                >
                  {el.name}
                </h3>

                {/* Divider */}
                <div
                  className="w-8 h-px mb-5 transition-colors duration-300"
                  style={{ backgroundColor: isActive ? "#B8956A" : "#D0C9BF" }}
                />

                {/* Description */}
                <p
                  className="text-sm leading-relaxed transition-colors duration-300"
                  style={{
                    color: isActive ? "rgba(255,255,255,0.55)" : "#9A8E84",
                    fontWeight: 300,
                    lineHeight: 1.75,
                  }}
                >
                  {el.description}
                </p>

                {/* Detail — shows on hover */}
                <p
                  className="text-xs mt-4 transition-all duration-300"
                  style={{
                    color: "#B8956A",
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "translateY(0)" : "translateY(8px)",
                    fontFamily: "'DM Mono', monospace",
                    letterSpacing: "0.1em",
                  }}
                >
                  {el.detail}
                </p>

                {/* Corner mark */}
                <div
                  className="absolute bottom-5 right-5 transition-opacity duration-300"
                  style={{ opacity: isActive ? 1 : 0 }}
                >
                  <div className="w-4 h-4 border-b border-r" style={{ borderColor: "#B8956A" }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const values = [
  {
    num: "01",
    title: "THOUGHTFUL DESIGN",
    description:
      "Every decision has a purpose. We resist decoration for its own sake and instead pursue solutions that are both beautiful and deeply considered.",
  },
  {
    num: "02",
    title: "PERSONAL APPROACH",
    description:
      "Every space should reflect the people who experience it. We take the time to understand you before we begin to design.",
  },
  {
    num: "03",
    title: "CROSS-DISCIPLINARY THINKING",
    description:
      "Architecture, interiors and landscape are considered as one connected experience — not separate services handed between different teams.",
  },
  {
    num: "04",
    title: "TIMELESS AESTHETICS",
    description:
      "Design that remains relevant beyond trends. We work with forms, materials and proportions that endure rather than expire.",
  },
  {
    num: "05",
    title: "DETAIL-DRIVEN",
    description:
      "From large spatial decisions to the smallest material detail, precision is the discipline that holds everything together.",
  },
];

export default function WhyVotnwerp() {
  return (
    <section
      className="py-24 md:py-36 overflow-hidden"
      style={{ backgroundColor: "#191512" }}
    >
      <div className="px-8 md:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
                10 — Why VOTNWERP
              </span>
              <div className="w-12 h-px" style={{ backgroundColor: "rgba(184,149,106,0.3)" }} />
            </div>
            <h2
              className="fraunces"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 4rem)",
                fontWeight: 300,
                letterSpacing: "-0.01em",
                color: "white",
                lineHeight: 1.2,
              }}
            >
              What we believe
              <br />
              <span style={{ fontStyle: "italic", color: "#B8956A" }}>in and stand for.</span>
            </h2>
          </div>
          <div className="flex items-end">
            <p style={{ color: "rgba(255,255,255,0.4)", fontWeight: 300, fontSize: "0.9rem", lineHeight: 1.8 }}>
              A studio is more than its portfolio. It is defined by how it thinks, how it
              listens, and what it refuses to compromise on.
            </p>
          </div>
        </div>

        {/* Values list */}
        <div className="divide-y" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.08)" }}>
          {values.map((value) => (
            <div
              key={value.num}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 group cursor-default"
            >
              {/* Number */}
              <div className="md:col-span-1">
                <span className="dm-mono text-xs" style={{ color: "rgba(184,149,106,0.5)" }}>
                  {value.num}
                </span>
              </div>

              {/* Title */}
              <div className="md:col-span-5">
                <h3
                  className="fraunces transition-colors duration-300"
                  style={{
                    fontSize: "clamp(1.3rem, 2.5vw, 2rem)",
                    fontWeight: 300,
                    color: "white",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {value.title}
                </h3>
              </div>

              {/* Description */}
              <div className="md:col-span-5 md:col-start-8 flex items-center">
                <p
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontWeight: 300,
                    fontSize: "0.9rem",
                    lineHeight: 1.8,
                  }}
                >
                  {value.description}
                </p>
              </div>

              {/* Gold tick */}
              <div className="md:col-span-1 hidden md:flex items-center justify-end">
                <div
                  className="w-5 h-5 border-b border-r transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  style={{ borderColor: "#B8956A" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

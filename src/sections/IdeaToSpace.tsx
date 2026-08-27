const stages = [
  { label: "IDEA", description: "A vision, a feeling, a need — the starting point." },
  { label: "CONCEPT", description: "Spatial ideas take shape through drawing and dialogue." },
  { label: "DESIGN", description: "Architecture, materials and details come together." },
  { label: "SPACE", description: "The final experience, built and ready to be lived in." },
];

export default function IdeaToSpace() {
  return (
    <section className="py-24 md:py-32 overflow-hidden" style={{ backgroundColor: "#F4EFE8" }}>
      <div className="px-8 md:px-16 max-w-7xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
            08 — From Idea to Space
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: "#D0C9BF" }} />
        </div>

        {/* Main statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-7">
            <h2
              className="fraunces leading-tight"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 4.5rem)",
                fontWeight: 300,
                color: "#191512",
                letterSpacing: "-0.01em",
              }}
            >
              We transform an initial
              <br />
              idea into a carefully
              <br />
              <span style={{ fontStyle: "italic", color: "#B8956A" }}>considered space.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p style={{ color: "#7A6E64", fontWeight: 300, fontSize: "0.9rem", lineHeight: 1.85 }}>
              Before a single material is chosen or a wall is drawn, we invest time in truly
              understanding what the space must become. This depth of thinking is what allows the
              final result to feel both resolved and personal.
            </p>
          </div>
        </div>

        {/* Journey */}
        <div className="relative">
          {/* Connecting line */}
          <div
            className="absolute hidden md:block"
            style={{
              top: "1.75rem",
              left: "2rem",
              right: "2rem",
              height: "1px",
              backgroundColor: "#D0C9BF",
              zIndex: 0,
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-0 relative z-10">
            {stages.map((stage, i) => (
              <div key={stage.label} className="flex flex-col md:items-center">
                {/* Node */}
                <div className="flex md:flex-col items-center md:items-center gap-4 md:gap-0 mb-4 md:mb-6">
                  <div
                    className="w-14 h-14 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "#F4EFE8", border: "1px solid #D0C9BF" }}
                  >
                    <span
                      className="dm-mono text-xs tracking-[0.2em]"
                      style={{ color: "#B8956A" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className="md:text-center md:px-4">
                  <h3
                    className="fraunces mb-3"
                    style={{
                      fontSize: "1.3rem",
                      fontWeight: 300,
                      color: "#191512",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {stage.label}
                  </h3>
                  <p
                    style={{
                      color: "#9A8E84",
                      fontWeight: 300,
                      fontSize: "0.85rem",
                      lineHeight: 1.7,
                    }}
                  >
                    {stage.description}
                  </p>
                </div>

                {/* Arrow (mobile) */}
                {i < stages.length - 1 && (
                  <div
                    className="md:hidden self-start ml-7 mt-2 text-xs"
                    style={{ color: "#D0C9BF" }}
                  >
                    ↓
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Decorative footer */}
        <div className="mt-20 pt-8 border-t flex items-center justify-between" style={{ borderColor: "#D0C9BF" }}>
          <p className="dm-mono text-xs tracking-[0.2em] uppercase" style={{ color: "#D0C9BF" }}>
            VOTNWERP — WHERE LUXURY MEETS COMFORT
          </p>
          <a
            href="#enquiry"
            className="text-xs tracking-[0.2em] uppercase flex items-center gap-2 group transition-colors duration-300"
            style={{ color: "#B8956A", fontWeight: 400 }}
          >
            Discuss your project
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

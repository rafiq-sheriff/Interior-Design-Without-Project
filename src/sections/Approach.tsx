const stages = [
  {
    num: "01",
    name: "UNDERSTAND",
    description:
      "We begin with you — your lifestyle, needs, aspirations and space. Before any concept is formed, we listen.",
  },
  {
    num: "02",
    name: "ENVISION",
    description:
      "We develop a design direction that gives your space a distinct identity — considered, purposeful and yours.",
  },
  {
    num: "03",
    name: "DESIGN",
    description:
      "We bring architecture, interiors, materials, lighting and landscape together into one cohesive vision.",
  },
  {
    num: "04",
    name: "REFINE",
    description:
      "Every proportion, texture and detail is carefully considered. Nothing is left to chance.",
  },
  {
    num: "05",
    name: "CREATE",
    description:
      "The final vision becomes a space designed to be lived in, experienced and remembered.",
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden py-24 md:py-36"
      style={{ backgroundColor: "#F4EFE8" }}
    >
      {/* Background large text */}
      <div
        className="absolute top-0 right-0 fraunces leading-none select-none pointer-events-none hidden lg:block"
        style={{
          fontSize: "22vw",
          fontWeight: 300,
          color: "rgba(25,21,18,0.025)",
          transform: "translateY(-10%)",
          letterSpacing: "-0.04em",
        }}
      >
        04
      </div>

      <div className="px-8 md:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
                04 — The Approach
              </span>
              <div className="w-12 h-px" style={{ backgroundColor: "#D0C9BF" }} />
            </div>
            <h2
              className="fraunces"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 4rem)",
                fontWeight: 300,
                letterSpacing: "-0.01em",
                color: "#191512",
              }}
            >
              How we turn
              <br />
              <span style={{ fontStyle: "italic", color: "#B8956A" }}>vision into space.</span>
            </h2>
          </div>
          <div className="flex items-end">
            <p
              className="max-w-sm leading-relaxed"
              style={{ color: "#7A6E64", fontWeight: 300, fontSize: "0.95rem", lineHeight: 1.8 }}
            >
              Every project follows a careful, iterative process designed to bring clarity at each
              stage — and to ensure the final result feels both inevitable and entirely original.
            </p>
          </div>
        </div>

        {/* Stages — desktop horizontal, mobile vertical */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
          {stages.map((stage, i) => (
            <div
              key={stage.num}
              className="relative border-t md:border-t-0 md:border-l first:border-t-0 md:first:border-l-0 group"
              style={{ borderColor: "#D0C9BF" }}
            >
              {/* Vertical connector line (desktop) */}
              {i < stages.length - 1 && (
                <div
                  className="hidden md:block absolute top-0 right-0 w-px h-full"
                  style={{ backgroundColor: "#D0C9BF" }}
                />
              )}

              <div className="pt-10 pb-12 md:px-6 pr-8 md:pr-0">
                {/* Number */}
                <div
                  className="fraunces leading-none mb-4"
                  style={{
                    fontSize: "clamp(3rem, 5vw, 5rem)",
                    fontWeight: 300,
                    color: "rgba(25,21,18,0.08)",
                  }}
                >
                  {stage.num}
                </div>

                {/* Stage name */}
                <h3
                  className="dm-mono mb-4 tracking-[0.2em]"
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 500,
                    color: "#B8956A",
                  }}
                >
                  {stage.name}
                </h3>

                <div className="w-8 h-px mb-5" style={{ backgroundColor: "#D0C9BF" }} />

                {/* Description */}
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#7A6E64", fontWeight: 300, lineHeight: 1.75 }}
                >
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA link */}
        <div className="mt-16 flex items-center gap-4">
          <div className="flex-1 h-px" style={{ backgroundColor: "#D0C9BF" }} />
          <a
            href="#enquiry"
            className="text-xs tracking-[0.2em] uppercase flex items-center gap-3 group"
            style={{ color: "#B8956A", fontWeight: 400 }}
          >
            Begin your project
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

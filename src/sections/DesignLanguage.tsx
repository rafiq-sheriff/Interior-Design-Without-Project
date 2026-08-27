const images = [
  {
    src: "https://images.unsplash.com/photo-1680773525468-eda783c5bfe7?w=700&h=850&fit=crop&auto=format",
    alt: "Warm living room with wooden floor — design direction",
    style: { gridColumn: "1 / 3", gridRow: "1 / 3" },
  },
  {
    src: "https://images.unsplash.com/photo-1565626424178-c699f6601afd?w=400&h=500&fit=crop&auto=format",
    alt: "Natural stone texture — material reference",
    style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
  },
  {
    src: "https://images.unsplash.com/photo-1569258592171-357ea26da4df?w=500&h=700&fit=crop&auto=format",
    alt: "Architectural concrete structure — design direction",
    style: { gridColumn: "3 / 4", gridRow: "2 / 4" },
  },
  {
    src: "https://images.unsplash.com/photo-1700474568247-2bf81611b293?w=700&h=450&fit=crop&auto=format",
    alt: "Contemporary living space — design direction",
    style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
  },
  {
    src: "https://images.unsplash.com/photo-1757924461488-ef9ad0670978?w=600&h=450&fit=crop&auto=format",
    alt: "Modern living room with large windows — design direction",
    style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
  },
];

export default function DesignLanguage() {
  return (
    <section
      className="py-24 md:py-36 overflow-hidden"
      style={{ backgroundColor: "#191512" }}
    >
      <div className="px-8 md:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
                07 — Visual Direction
              </span>
              <div className="w-12 h-px" style={{ backgroundColor: "rgba(184,149,106,0.3)" }} />
            </div>
            <h2
              className="fraunces"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3.5rem)",
                fontWeight: 300,
                letterSpacing: "-0.01em",
                color: "white",
                lineHeight: 1.2,
              }}
            >
              A language of
              <br />
              materials,
              <br />
              <span style={{ fontStyle: "italic", color: "#B8956A" }}>light & form.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <div
              className="inline-flex items-center gap-3 mb-5 px-4 py-2.5 self-start"
              style={{ border: "1px solid rgba(184,149,106,0.3)", backgroundColor: "rgba(184,149,106,0.07)" }}
            >
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#B8956A" }} />
              <span className="dm-mono text-xs tracking-[0.25em] uppercase" style={{ color: "#B8956A" }}>
                VOTNWERP DESIGN DIRECTION
              </span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontWeight: 300, fontSize: "0.9rem", lineHeight: 1.8 }}>
              These images represent our aesthetic direction and design language — the palette of
              materials, moods, and spatial qualities we work toward in every project.
            </p>
          </div>
        </div>

        {/* Collage grid */}
        <div
          className="hidden md:grid gap-3"
          style={{
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(3, 280px)",
          }}
        >
          {images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden group"
              style={{ ...img.style, backgroundColor: "#231F1B" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ opacity: 0.7 }}
              />
              <div
                className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                style={{ backgroundColor: "rgba(25,21,18,0.2)" }}
              />
            </div>
          ))}
        </div>

        {/* Mobile — simple 2 col grid */}
        <div className="grid md:hidden grid-cols-2 gap-3">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden"
              style={{ height: "220px", backgroundColor: "#231F1B" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: 0.7 }}
              />
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex items-center gap-4">
          <div className="h-px flex-1" style={{ backgroundColor: "rgba(255,255,255,0.07)" }} />
          <p
            className="dm-mono text-xs tracking-[0.2em] uppercase"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            DESIGN INSPIRATION — NOT COMPLETED PROJECTS
          </p>
          <div className="h-px flex-1" style={{ backgroundColor: "rgba(255,255,255,0.07)" }} />
        </div>
      </div>
    </section>
  );
}

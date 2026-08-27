export default function FinalCTA() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: "#0D0B08" }}>
      <img
        src="https://images.unsplash.com/photo-1724582586495-d050726cf354?w=1920&h=1080&fit=crop&auto=format"
        alt="Contemporary interior — visual inspiration"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.45 }}
      />

      {/* Overlays */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, rgba(13,11,8,0.5) 0%, rgba(13,11,8,0.2) 40%, rgba(13,11,8,0.7) 100%)" }}
      />

      {/* Content — centered with asymmetric offset */}
      <div className="relative px-8 md:px-16 w-full max-w-6xl mx-auto">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-px" style={{ backgroundColor: "#B8956A" }} />
            <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
              15 — VOTNWERP
            </span>
          </div>

          {/* Large headline */}
          <h2
            className="fraunces text-white leading-none mb-10"
            style={{
              fontSize: "clamp(3.5rem, 10vw, 10rem)",
              fontWeight: 300,
              letterSpacing: "-0.03em",
            }}
          >
            YOUR SPACE
            <br />
            <span style={{ fontStyle: "italic", color: "#B8956A" }}>DESERVES</span>
            <br />
            A POINT OF VIEW.
          </h2>

          <div className="w-20 h-px mb-10" style={{ backgroundColor: "#B8956A" }} />

          <p
            className="mb-12 max-w-lg"
            style={{
              color: "rgba(255,255,255,0.55)",
              fontWeight: 300,
              fontSize: "1rem",
              lineHeight: 1.85,
            }}
          >
            Let us create something meaningful together.
          </p>

          <a
            href="#enquiry"
            className="inline-block px-10 py-4 text-xs tracking-[0.25em] uppercase text-white transition-all duration-300"
            style={{ border: "1px solid #B8956A", fontWeight: 500 }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "#B8956A";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
            }}
          >
            Start Your Project →
          </a>
        </div>
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-8 left-8 md:left-16 right-8 flex items-center justify-between">
        <p className="dm-mono text-xs tracking-[0.25em] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>
          INTERIOR DESIGN · ARCHITECTURE · LANDSCAPE
        </p>
        <p className="dm-mono text-xs tracking-[0.25em] uppercase hidden md:block" style={{ color: "rgba(255,255,255,0.2)" }}>
          VOTNWERP — ANTWERP
        </p>
      </div>
    </section>
  );
}

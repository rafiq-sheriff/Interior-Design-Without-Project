export default function Consultation() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "#B8956A" }}
    >
      <div className="px-8 md:px-16 py-24 md:py-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left — text */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-px bg-white/50" />
              <span className="dm-mono text-xs tracking-[0.3em] uppercase text-white/60">
                11 — Design Consultation
              </span>
            </div>

            <h2
              className="fraunces text-white leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 5rem)",
                fontWeight: 300,
                letterSpacing: "-0.02em",
              }}
            >
              HAVE A SPACE
              <br />
              <span style={{ fontStyle: "italic" }}>IN MIND?</span>
            </h2>

            <p
              className="max-w-lg leading-relaxed mb-10"
              style={{
                color: "rgba(255,255,255,0.75)",
                fontWeight: 300,
                fontSize: "1rem",
                lineHeight: 1.85,
              }}
            >
              Whether you are building from the ground up, transforming an existing space or
              simply exploring an idea — let us start with a conversation.
            </p>

            <a
              href="#enquiry"
              className="inline-block px-8 py-4 text-xs tracking-[0.25em] uppercase transition-all duration-300"
              style={{
                backgroundColor: "#191512",
                color: "white",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#0D0B08")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#191512")}
            >
              Discuss Your Project →
            </a>
          </div>

          {/* Right — decorative panel */}
          <div className="lg:col-span-4 lg:col-start-9">
            <div
              className="p-8 md:p-10"
              style={{ backgroundColor: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <p className="dm-mono text-xs tracking-[0.25em] uppercase mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
                WE OFFER
              </p>
              {[
                "Initial consultation",
                "Design brief development",
                "Full project scope",
                "Integrated services",
                "Personal design approach",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 py-3"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <div className="w-4 h-px bg-white/40 flex-shrink-0" />
                  <span className="text-sm text-white/70" style={{ fontWeight: 300 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative large text */}
      <div
        className="absolute -bottom-8 -right-8 fraunces leading-none select-none pointer-events-none hidden xl:block"
        style={{
          fontSize: "20vw",
          fontWeight: 300,
          color: "rgba(255,255,255,0.06)",
          letterSpacing: "-0.04em",
        }}
      >
        ?
      </div>
    </section>
  );
}

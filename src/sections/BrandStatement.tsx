export default function BrandStatement() {
  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{ backgroundColor: "#191512" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen">

        {/* Left — editorial statement */}
        <div className="lg:col-span-7 flex flex-col justify-center px-8 md:px-16 py-24 lg:py-32">
          <div className="flex items-center gap-4 mb-12">
            <span
              className="dm-mono text-xs tracking-[0.3em] uppercase"
              style={{ color: "#B8956A" }}
            >
              02 — Studio
            </span>
            <div className="flex-1 h-px" style={{ backgroundColor: "rgba(184,149,106,0.25)" }} />
          </div>

          {/* Headline */}
          <h2
            className="fraunces leading-tight mb-12"
            style={{
              fontSize: "clamp(2.2rem, 5.5vw, 5rem)",
              fontWeight: 300,
              color: "white",
              letterSpacing: "-0.01em",
            }}
          >
            SPACES SHOULD
            <br />
            <span style={{ fontStyle: "italic", color: "#B8956A" }}>LOOK BEAUTIFUL.</span>
            <br />
            BUT MORE IMPORTANTLY,
            <br />
            THEY SHOULD
            <br />
            <span style={{ fontStyle: "italic", color: "#B8956A" }}>FEEL RIGHT.</span>
          </h2>

          {/* Divider */}
          <div className="w-16 h-px mb-10" style={{ backgroundColor: "#B8956A" }} />

          {/* Body copy */}
          <p
            className="max-w-xl leading-relaxed mb-12"
            style={{ color: "rgba(255,255,255,0.5)", fontWeight: 300, fontSize: "1rem", lineHeight: 1.85 }}
          >
            VOTNWERP is a design studio focused on creating refined, functional and deeply personal
            spaces. From interiors and architecture to landscapes, we approach every space as an
            opportunity to balance luxury with comfort.
          </p>

          {/* Visual marks */}
          <div className="flex gap-12 mt-4">
            {[
              { num: "01", label: "Interior Design" },
              { num: "02", label: "Architecture" },
              { num: "03", label: "Landscape" },
            ].map((item) => (
              <div key={item.num} className="flex flex-col gap-2">
                <span className="dm-mono text-xs" style={{ color: "#B8956A" }}>{item.num}</span>
                <span
                  className="text-xs tracking-[0.15em] uppercase"
                  style={{ color: "rgba(255,255,255,0.35)", fontWeight: 400 }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — image panel */}
        <div className="lg:col-span-5 relative min-h-[50vh] lg:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?w=800&h=1100&fit=crop&auto=format"
            alt="Warm contemporary interior — design direction"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.6 }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to right, #191512 0%, transparent 40%)" }}
          />

          {/* Floating label */}
          <div
            className="absolute bottom-10 left-8 right-8 p-5"
            style={{ backgroundColor: "rgba(25,21,18,0.8)", backdropFilter: "blur(8px)", border: "1px solid rgba(184,149,106,0.2)" }}
          >
            <p
              className="dm-mono text-xs tracking-[0.25em] uppercase mb-1"
              style={{ color: "#B8956A" }}
            >
              VOTNWERP DESIGN DIRECTION
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 300 }}>
              Visual direction — not a completed project
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

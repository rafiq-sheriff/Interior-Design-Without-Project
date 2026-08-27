export default function Philosophy() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "#191512", minHeight: "100vh" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen">

        {/* Left — text content */}
        <div className="lg:col-span-7 flex flex-col justify-center px-8 md:px-16 py-24 lg:py-32 relative z-10">
          <div className="flex items-center gap-4 mb-12">
            <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
              05 — Design Philosophy
            </span>
            <div className="w-12 h-px" style={{ backgroundColor: "rgba(184,149,106,0.3)" }} />
          </div>

          {/* Main quote */}
          <h2
            className="fraunces leading-tight mb-12"
            style={{
              fontSize: "clamp(2.5rem, 5.5vw, 5.5rem)",
              fontWeight: 300,
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            LUXURY IS NOT
            <br />
            ABOUT MORE.
            <br />
            <span style={{ fontStyle: "italic", color: "#B8956A" }}>IT IS ABOUT</span>
            <br />
            <span style={{ fontStyle: "italic", color: "#B8956A" }}>BETTER.</span>
          </h2>

          <div className="w-16 h-px mb-10" style={{ backgroundColor: "#B8956A" }} />

          <p
            className="max-w-md leading-relaxed"
            style={{
              color: "rgba(255,255,255,0.5)",
              fontWeight: 300,
              fontSize: "0.95rem",
              lineHeight: 1.9,
            }}
          >
            At VOTNWERP, luxury is found in thoughtful proportions, natural materials, meaningful
            details, comfortable spaces and timeless design. Not in excess. In precision.
          </p>

          {/* Quote attribution marks */}
          <div className="mt-16 flex items-center gap-6">
            <div
              className="fraunces text-6xl leading-none select-none"
              style={{ color: "rgba(184,149,106,0.2)", fontStyle: "italic" }}
            >
              &ldquo;
            </div>
            <p
              className="fraunces italic"
              style={{ color: "rgba(255,255,255,0.3)", fontSize: "1.1rem", fontWeight: 300 }}
            >
              Every proportion, texture and detail matters.
            </p>
          </div>
        </div>

        {/* Right — image with gradient bleed */}
        <div className="lg:col-span-5 relative min-h-[60vh] lg:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1601993957728-1e56ab70c5a8?w=900&h=1200&fit=crop&auto=format"
            alt="Minimalist staircase — architectural reference"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.65 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, #191512 0%, rgba(25,21,18,0.1) 50%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, #191512 0%, transparent 35%)",
            }}
          />

          {/* Floating text element */}
          <div
            className="absolute top-10 right-8 fraunces"
            style={{
              writingMode: "vertical-rl",
              fontSize: "0.7rem",
              letterSpacing: "0.3em",
              color: "rgba(184,149,106,0.4)",
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            Architecture as experience
          </div>
        </div>
      </div>

      {/* Decorative rule */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ backgroundColor: "rgba(184,149,106,0.15)" }}
      />
    </section>
  );
}

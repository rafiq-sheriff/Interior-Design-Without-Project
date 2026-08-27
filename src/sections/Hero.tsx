export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-neutral-900">
      <img
        src="https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=1920&h=1080&fit=crop&auto=format"
        alt="Editorial architectural interior — visual direction"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.85 }}
      />

      {/* Layered overlays */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(105deg, rgba(10,8,6,0.78) 0%, rgba(10,8,6,0.45) 55%, rgba(10,8,6,0.08) 100%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(10,8,6,0.65) 0%, transparent 45%)" }}
      />

      {/* Content — asymmetric bottom-left */}
      <div className="relative h-full flex flex-col justify-end px-8 md:px-16 pb-14 md:pb-20">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-px" style={{ backgroundColor: "#B8956A" }} />
            <span
              className="dm-mono text-xs tracking-[0.3em] uppercase"
              style={{ color: "#B8956A" }}
            >
              Interior Design · Architecture · Landscape
            </span>
          </div>

          {/* Brand name */}
          <h1
            className="fraunces text-white leading-none mb-5"
            style={{
              fontSize: "clamp(4.5rem, 11vw, 12rem)",
              fontWeight: 300,
              letterSpacing: "-0.02em",
            }}
          >
            VOTNWERP
          </h1>

          {/* Tagline */}
          <p
            className="fraunces mb-5"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.6rem)",
              fontStyle: "italic",
              fontWeight: 300,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            Where Luxury Meets Comfort
          </p>

          {/* Supporting statement */}
          <p
            className="mb-10 max-w-md"
            style={{
              fontSize: "clamp(0.875rem, 1.1vw, 1rem)",
              fontWeight: 300,
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.5)",
            }}
          >
            Thoughtfully designed spaces where architecture, interiors and nature come together.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#enquiry"
              className="inline-block px-7 py-3.5 text-xs tracking-[0.2em] uppercase text-white transition-all duration-300"
              style={{ backgroundColor: "#B8956A", fontWeight: 500 }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#A07C56")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#B8956A")}
            >
              Start Your Project →
            </a>
            <a
              href="#approach"
              className="inline-block px-7 py-3.5 text-xs tracking-[0.2em] uppercase text-white transition-all duration-300"
              style={{ border: "1px solid rgba(255,255,255,0.3)", fontWeight: 300 }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.65)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)")}
            >
              Explore Our Approach ↓
            </a>
          </div>
        </div>
      </div>

      {/* Vertical label — right edge */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <span
          className="dm-mono text-xs tracking-[0.3em] uppercase"
          style={{
            writingMode: "vertical-rl",
            color: "rgba(255,255,255,0.25)",
            fontSize: "0.65rem",
          }}
        >
          Est. 2026 — Antwerp
        </span>
        <div className="w-px h-16" style={{ backgroundColor: "rgba(255,255,255,0.15)" }} />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 md:right-16 hidden md:flex flex-col items-center gap-2">
        <div
          className="w-px h-14 relative overflow-hidden"
          style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: "rgba(255,255,255,0.5)",
              animation: "scrollLine 2s ease-in-out infinite",
            }}
          />
        </div>
        <span
          className="dm-mono"
          style={{ fontSize: "0.6rem", letterSpacing: "0.25em", color: "rgba(255,255,255,0.3)" }}
        >
          SCROLL
        </span>
      </div>
    </section>
  );
}

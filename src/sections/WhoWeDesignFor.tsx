const clients = [
  {
    num: "01",
    title: "HOMES",
    description:
      "For homeowners seeking thoughtful, comfortable and refined living spaces — designed to reflect how you live, not how spaces are expected to look.",
    cta: "Residential enquiry →",
  },
  {
    num: "02",
    title: "BUSINESSES",
    description:
      "For businesses that want environments which reflect their identity, support their people, and communicate their values through design.",
    cta: "Commercial enquiry →",
  },
  {
    num: "03",
    title: "DEVELOPERS",
    description:
      "For projects that require architectural and design thinking from concept to completion — ensuring quality, coherence and distinctive character at every scale.",
    cta: "Development enquiry →",
  },
  {
    num: "04",
    title: "HOSPITALITY",
    description:
      "For spaces designed to create memorable experiences. Hotels, restaurants, retreats and showrooms where design becomes inseparable from what the space offers.",
    cta: "Hospitality enquiry →",
  },
];

export default function WhoWeDesignFor() {
  return (
    <section className="py-24 md:py-36 overflow-hidden" style={{ backgroundColor: "#EDE8E0" }}>
      <div className="px-8 md:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
                09 — Who We Design For
              </span>
              <div className="w-12 h-px" style={{ backgroundColor: "#D0C9BF" }} />
            </div>
            <h2
              className="fraunces"
              style={{
                fontSize: "clamp(2rem, 5vw, 4.5rem)",
                fontWeight: 300,
                letterSpacing: "-0.01em",
                color: "#191512",
                lineHeight: 1.15,
              }}
            >
              DESIGNED AROUND
              <br />
              <span style={{ fontStyle: "italic", color: "#B8956A" }}>THE WAY YOU LIVE.</span>
            </h2>
          </div>
        </div>

        {/* Client types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ backgroundColor: "#D0C9BF" }}>
          {clients.map((client, i) => (
            <div
              key={client.num}
              className="relative group transition-colors duration-400"
              style={{ backgroundColor: "#EDE8E0", padding: "2.5rem 2.5rem" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#191512";
                (e.currentTarget as HTMLElement).querySelectorAll("[data-invert]").forEach((el) => {
                  (el as HTMLElement).style.color = "white";
                });
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#EDE8E0";
              }}
            >
              {/* Large background number */}
              <div
                className="fraunces leading-none absolute top-4 right-6 select-none pointer-events-none"
                style={{
                  fontSize: "8rem",
                  fontWeight: 300,
                  color: "rgba(25,21,18,0.04)",
                }}
              >
                {client.num}
              </div>

              <span
                className="dm-mono text-xs tracking-[0.3em] mb-5 block"
                style={{ color: "#B8956A" }}
              >
                {client.num}
              </span>

              <h3
                className="fraunces mb-5 transition-colors duration-300"
                style={{
                  fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                  fontWeight: 300,
                  letterSpacing: "-0.01em",
                  color: "#191512",
                }}
              >
                {client.title}
              </h3>

              <div className="w-8 h-px mb-5" style={{ backgroundColor: "#B8956A" }} />

              <p
                className="text-sm leading-relaxed mb-8 max-w-sm transition-colors duration-300"
                style={{ color: "#7A6E64", fontWeight: 300, lineHeight: 1.8 }}
              >
                {client.description}
              </p>

              <a
                href="#enquiry"
                className="text-xs tracking-[0.15em] uppercase transition-colors duration-300"
                style={{ color: "#B8956A", fontWeight: 400 }}
              >
                {client.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const articles = [
  {
    num: "001",
    title: "The Meaning of Quiet Luxury",
    excerpt:
      "In a world saturated with excess, quiet luxury is about restraint, quality and the confidence to let materials speak. We explore what this means for contemporary design.",
    tag: "Design Thinking",
    date: "August 2026",
    featured: true,
    image: "https://images.unsplash.com/photo-1680773525468-eda783c5bfe7?w=800&h=600&fit=crop&auto=format",
    imageAlt: "Warm contemporary interior — design direction",
  },
  {
    num: "002",
    title: "Designing Homes Around Natural Light",
    excerpt:
      "Light shapes how a space feels at every hour of the day. We explore why natural light should be the starting point of any interior design.",
    tag: "Interiors",
    date: "July 2026",
    featured: false,
    image: "https://images.unsplash.com/photo-1682184805271-11671b7ecf4c?w=600&h=450&fit=crop&auto=format",
    imageAlt: "Living room with large window — design direction",
  },
  {
    num: "003",
    title: "Why Material Selection Matters",
    excerpt:
      "The materials we choose define the texture of daily life. Stone, wood, fabric and concrete each carry weight, warmth and meaning.",
    tag: "Materials",
    date: "June 2026",
    featured: false,
    image: "https://images.unsplash.com/photo-1565626424178-c699f6601afd?w=600&h=450&fit=crop&auto=format",
    imageAlt: "Natural stone texture — material reference",
  },
  {
    num: "004",
    title: "Architecture & Interiors: Designing as One",
    excerpt:
      "The boundary between architecture and interior design is often artificial. Here is why we believe they should always be considered together.",
    tag: "Architecture",
    date: "May 2026",
    featured: false,
    image: "https://images.unsplash.com/photo-1717477660140-8709f24e2894?w=600&h=450&fit=crop&auto=format",
    imageAlt: "Contemporary architecture — design direction",
  },
  {
    num: "005",
    title: "Creating Comfort Through Spatial Planning",
    excerpt:
      "Comfort is not a byproduct of good design — it is the result of careful spatial decisions made long before anything is built.",
    tag: "Spatial Design",
    date: "April 2026",
    featured: false,
    image: "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?w=600&h=450&fit=crop&auto=format",
    imageAlt: "Warm interior — design direction",
  },
  {
    num: "006",
    title: "The Relationship Between Landscape & Architecture",
    excerpt:
      "The most compelling spaces do not end at the building edge. We explore how landscape design completes the architectural experience.",
    tag: "Landscape",
    date: "March 2026",
    featured: false,
    image: "https://images.unsplash.com/photo-1766802124827-0bd80273d7ac?w=600&h=450&fit=crop&auto=format",
    imageAlt: "Architecture with reflective pool — design direction",
  },
];

export default function Journal() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <section
      id="journal"
      className="py-24 md:py-36"
      style={{ backgroundColor: "#EDE8E0" }}
    >
      <div className="px-8 md:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
                13 — Insights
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
              The VOTNWERP
              <br />
              <span style={{ fontStyle: "italic", color: "#B8956A" }}>Journal.</span>
            </h2>
          </div>
          <p
            style={{
              color: "#9A8E84",
              fontWeight: 300,
              fontSize: "0.85rem",
              maxWidth: "22rem",
              lineHeight: 1.75,
            }}
          >
            Design thinking, material exploration and spatial ideas — written to share our perspective
            and demonstrate the depth behind what we create.
          </p>
        </div>

        {/* Featured article */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div
            className="relative overflow-hidden group"
            style={{ height: "420px", backgroundColor: "#1C1814" }}
          >
            <img
              src={featured.image}
              alt={featured.imageAlt}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ opacity: 0.65 }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(25,21,18,0.85) 0%, transparent 60%)" }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="dm-mono text-xs tracking-[0.25em] uppercase" style={{ color: "#B8956A" }}>
                  {featured.tag}
                </span>
                <div className="w-4 h-px bg-white/20" />
                <span className="dm-mono text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                  {featured.date}
                </span>
              </div>
              <h3
                className="fraunces text-white"
                style={{ fontSize: "1.6rem", fontWeight: 300, letterSpacing: "-0.01em" }}
              >
                {featured.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 lg:p-12" style={{ backgroundColor: "#F4EFE8" }}>
            <span className="dm-mono text-xs mb-4 block" style={{ color: "#D0C9BF" }}>
              {featured.num}
            </span>
            <p
              className="fraunces mb-6"
              style={{ fontSize: "1.05rem", fontStyle: "italic", color: "#9A8E84", fontWeight: 300 }}
            >
              {featured.tag}
            </p>
            <h3
              className="fraunces mb-5"
              style={{ fontSize: "1.8rem", fontWeight: 300, color: "#191512", letterSpacing: "-0.01em" }}
            >
              {featured.title}
            </h3>
            <p
              className="mb-8"
              style={{ color: "#7A6E64", fontWeight: 300, fontSize: "0.9rem", lineHeight: 1.85 }}
            >
              {featured.excerpt}
            </p>
            <a
              href="#"
              className="text-xs tracking-[0.2em] uppercase flex items-center gap-2 group/cta"
              style={{ color: "#B8956A", fontWeight: 400 }}
            >
              Read Article
              <span className="transition-transform duration-300 group-hover/cta:translate-x-1">→</span>
            </a>
          </div>
        </div>

        {/* Secondary articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: "#D0C9BF" }}>
          {rest.map((article) => (
            <article
              key={article.num}
              className="group transition-colors duration-300 cursor-pointer"
              style={{ backgroundColor: "#EDE8E0" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#F4EFE8")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#EDE8E0")}
            >
              <div
                className="relative overflow-hidden"
                style={{ height: "220px", backgroundColor: "#1C1814" }}
              >
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ opacity: 0.65 }}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="dm-mono text-xs tracking-[0.2em] uppercase" style={{ color: "#B8956A" }}>
                    {article.tag}
                  </span>
                  <div className="w-3 h-px" style={{ backgroundColor: "#D0C9BF" }} />
                  <span className="dm-mono text-xs" style={{ color: "#D0C9BF" }}>{article.date}</span>
                </div>
                <h3
                  className="fraunces mb-3"
                  style={{ fontSize: "1.15rem", fontWeight: 300, color: "#191512", letterSpacing: "-0.005em" }}
                >
                  {article.title}
                </h3>
                <p
                  className="text-sm mb-5"
                  style={{ color: "#9A8E84", fontWeight: 300, lineHeight: 1.75 }}
                >
                  {article.excerpt}
                </p>
                <span
                  className="text-xs tracking-[0.15em] uppercase flex items-center gap-2 group/link"
                  style={{ color: "#B8956A", fontWeight: 400 }}
                >
                  Read
                  <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    num: "01",
    title: "Interior Design",
    description:
      "Create interiors that balance aesthetics, functionality and personality. Every detail, from spatial layout to material selection, is chosen to serve both the eye and the life lived within.",
    items: [
      "Residential interiors",
      "Commercial interiors",
      "Space planning",
      "Material selection",
      "Furniture & styling",
      "Lighting concepts",
      "Custom detailing",
    ],
    image: "https://images.unsplash.com/photo-1682184805271-11671b7ecf4c?w=700&h=900&fit=crop&auto=format",
    imageAlt: "Warm contemporary interior — design direction",
    dark: false,
  },
  {
    num: "02",
    title: "Architecture",
    description:
      "Thoughtful architectural design shaped around context, functionality and contemporary living. We design buildings that respond to their environment as much as to the people inside them.",
    items: [
      "Residential architecture",
      "Building design",
      "Spatial planning",
      "Facade concepts",
      "Renovation & transformation",
      "Architectural detailing",
    ],
    image: "https://images.unsplash.com/photo-1717477660140-8709f24e2894?w=700&h=900&fit=crop&auto=format",
    imageAlt: "Contemporary architecture — design direction",
    dark: true,
  },
  {
    num: "03",
    title: "Landscape",
    description:
      "Outdoor environments designed to connect architecture with nature. We approach landscape as an extension of the built environment — shaped, considered, and designed with the same care.",
    items: [
      "Garden design",
      "Courtyards",
      "Outdoor living spaces",
      "Landscape planning",
      "Hardscape concepts",
      "Planting concepts",
    ],
    image: "https://images.unsplash.com/photo-1766802124827-0bd80273d7ac?w=700&h=900&fit=crop&auto=format",
    imageAlt: "Modern architecture with reflective pool — design direction",
    dark: false,
  },
];

export default function Services() {
  return (
    <section id="services" style={{ backgroundColor: "#F4EFE8" }}>
      {/* Section header */}
      <div className="px-8 md:px-16 pt-20 pb-12">
        <div className="flex items-center gap-4 mb-6">
          <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
            03 — What We Do
          </span>
          <div className="w-16 h-px" style={{ backgroundColor: "#D0C9BF" }} />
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
          Three disciplines.
          <br />
          <span style={{ fontStyle: "italic", color: "#B8956A" }}>One unified vision.</span>
        </h2>
      </div>

      {/* Services panels */}
      <div>
        {services.map((service, i) => (
          <div
            key={service.num}
            className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh]"
            style={{ backgroundColor: service.dark ? "#191512" : i === 2 ? "#EDE8E0" : "#F4EFE8" }}
          >
            {/* Text side — alternates position */}
            <div
              className={`flex flex-col justify-center px-8 md:px-16 py-16 lg:py-24 ${i === 1 ? "lg:order-2" : ""}`}
            >
              {/* Number */}
              <div
                className="fraunces leading-none mb-6 select-none"
                style={{
                  fontSize: "clamp(5rem, 12vw, 10rem)",
                  fontWeight: 300,
                  color: service.dark ? "rgba(255,255,255,0.06)" : "rgba(25,21,18,0.05)",
                  lineHeight: 0.85,
                }}
              >
                {service.num}
              </div>

              <div className="w-10 h-px mb-6" style={{ backgroundColor: "#B8956A" }} />

              <h3
                className="fraunces mb-5"
                style={{
                  fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                  fontWeight: 300,
                  letterSpacing: "-0.01em",
                  color: service.dark ? "white" : "#191512",
                }}
              >
                {service.title.toUpperCase()}
              </h3>

              <p
                className="mb-8 max-w-md leading-relaxed"
                style={{
                  color: service.dark ? "rgba(255,255,255,0.5)" : "#7A6E64",
                  fontWeight: 300,
                  fontSize: "0.95rem",
                  lineHeight: 1.8,
                }}
              >
                {service.description}
              </p>

              {/* Service items */}
              <ul className="space-y-2">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm"
                    style={{
                      color: service.dark ? "rgba(255,255,255,0.4)" : "#9A8E84",
                      fontWeight: 300,
                    }}
                  >
                    <div
                      className="w-4 h-px flex-shrink-0"
                      style={{ backgroundColor: "#B8956A" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Image side */}
            <div
              className={`relative min-h-[50vh] lg:min-h-full ${i === 1 ? "lg:order-1" : ""}`}
              style={{ backgroundColor: "#1C1814" }}
            >
              <img
                src={service.image}
                alt={service.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: 0.75 }}
              />

              {/* Image label overlay */}
              <div className="absolute top-6 left-6">
                <span
                  className="dm-mono text-xs tracking-[0.25em] uppercase px-3 py-1.5"
                  style={{
                    backgroundColor: "rgba(25,21,18,0.7)",
                    color: "#B8956A",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  DESIGN DIRECTION
                </span>
              </div>

              {/* Vertical service number */}
              <div
                className="absolute right-5 bottom-6 hidden md:flex items-center gap-2"
                style={{ writingMode: "vertical-rl" }}
              >
                <span
                  className="dm-mono text-xs tracking-widest"
                  style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.6rem" }}
                >
                  {service.title.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

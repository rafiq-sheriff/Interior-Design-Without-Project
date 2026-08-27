import { useState } from "react";

const faqs = [
  {
    q: "What types of projects do you take on?",
    a: "VOTNWERP takes on residential and commercial projects across interior design, architecture, and landscape design. Whether it is a private home, an office, a boutique hotel, or a multi-use development, we approach each project with the same depth of thinking.",
  },
  {
    q: "Do you work on residential and commercial spaces?",
    a: "Yes. We design for private homeowners, businesses, developers, and hospitality clients. Each space type requires a different approach, and we bring the right design thinking to each context.",
  },
  {
    q: "Can VOTNWERP handle architecture and interiors together?",
    a: "Absolutely — this is one of our core strengths. We believe architecture and interiors should be conceived as one unified experience, not separated into disconnected phases. Working across both disciplines allows us to create spaces with real coherence.",
  },
  {
    q: "Do you provide landscape design?",
    a: "Yes. Landscape is an integral part of the spaces we design. We approach outdoor environments as natural extensions of the architecture, not as afterthoughts. Gardens, courtyards, outdoor living spaces and landscape planning are all part of our offering.",
  },
  {
    q: "How does the design process begin?",
    a: "Every project begins with a conversation. We take time to understand your lifestyle, needs, aspirations and the qualities you want the space to have. From there we develop a design direction tailored specifically to you.",
  },
  {
    q: "Can I contact you before I have finalized my project?",
    a: "Absolutely. Many of our best conversations happen at the early idea stage, before anything is decided. Reach out whenever you feel ready — even if you just have a rough idea.",
  },
  {
    q: "Do you work with existing spaces and renovations?",
    a: "Yes. Renovation projects are a significant part of our practice. Transforming an existing space often requires as much creative thinking as designing from scratch — sometimes more.",
  },
  {
    q: "How do I start a project with VOTNWERP?",
    a: "Fill out our project enquiry form or send us an email. We will be in touch to arrange an initial consultation where we can discuss your project, answer your questions, and explore how we might work together.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-24 md:py-36"
      style={{ backgroundColor: "#F4EFE8" }}
    >
      <div className="px-8 md:px-16 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
            12 — FAQ
          </span>
          <div className="w-12 h-px" style={{ backgroundColor: "#D0C9BF" }} />
        </div>

        <h2
          className="fraunces mb-16"
          style={{
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 300,
            letterSpacing: "-0.01em",
            color: "#191512",
          }}
        >
          Common questions,
          <br />
          <span style={{ fontStyle: "italic", color: "#B8956A" }}>honest answers.</span>
        </h2>

        {/* Accordion */}
        <div>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="border-t"
                style={{ borderColor: "#D0C9BF" }}
              >
                <button
                  className="w-full flex items-start justify-between py-6 text-left group"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span
                    className="fraunces pr-8 transition-colors duration-300"
                    style={{
                      fontSize: "clamp(1rem, 1.8vw, 1.25rem)",
                      fontWeight: 300,
                      color: isOpen ? "#B8956A" : "#191512",
                      letterSpacing: "-0.005em",
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center transition-all duration-300"
                    style={{
                      border: "1px solid",
                      borderColor: isOpen ? "#B8956A" : "#D0C9BF",
                      color: isOpen ? "#B8956A" : "#9A8E84",
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    <span className="text-lg leading-none" style={{ marginTop: "-1px" }}>+</span>
                  </span>
                </button>

                <div
                  style={{
                    maxHeight: isOpen ? "400px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  <p
                    className="pb-8 max-w-2xl"
                    style={{
                      color: "#7A6E64",
                      fontWeight: 300,
                      fontSize: "0.95rem",
                      lineHeight: 1.85,
                    }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
          <div className="border-t" style={{ borderColor: "#D0C9BF" }} />
        </div>
      </div>
    </section>
  );
}

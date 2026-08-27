import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Approach", href: "#approach" },
    { label: "Journal", href: "#journal" },
    { label: "Contact", href: "#enquiry" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(244,239,232,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid #D0C9BF" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="flex items-center justify-between px-8 md:px-16 py-5">
        <a
          href="#home"
          className="dm-mono text-xs tracking-[0.3em] uppercase transition-colors duration-300"
          style={{ color: scrolled ? "#0D0B08" : "white" }}
        >
          VOTNWERP
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs tracking-[0.15em] uppercase transition-colors duration-300"
              style={{
                color: scrolled ? "#7A6E64" : "rgba(255,255,255,0.65)",
                fontWeight: 400,
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = scrolled ? "#0D0B08" : "white";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = scrolled ? "#7A6E64" : "rgba(255,255,255,0.65)";
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#enquiry"
            className="px-5 py-2 text-xs tracking-[0.15em] uppercase transition-all duration-300"
            style={{
              border: scrolled ? "1px solid #B8956A" : "1px solid rgba(255,255,255,0.35)",
              color: scrolled ? "#B8956A" : "white",
              fontWeight: 400,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.backgroundColor = "#B8956A";
              el.style.borderColor = "#B8956A";
              el.style.color = "white";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.backgroundColor = "transparent";
              el.style.borderColor = scrolled ? "#B8956A" : "rgba(255,255,255,0.35)";
              el.style.color = scrolled ? "#B8956A" : "white";
            }}
          >
            Start Your Project
          </a>
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{
              backgroundColor: scrolled ? "#0D0B08" : "white",
              transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
            }}
          />
          <span
            className="block w-4 h-px transition-all duration-300"
            style={{
              backgroundColor: scrolled ? "#0D0B08" : "white",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{
              backgroundColor: scrolled ? "#0D0B08" : "white",
              transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-500"
        style={{
          maxHeight: menuOpen ? "320px" : "0",
          backgroundColor: "rgba(244,239,232,0.98)",
          borderTop: menuOpen ? "1px solid #D0C9BF" : "none",
        }}
      >
        <div className="px-8 py-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm tracking-[0.15em] uppercase text-[#7A6E64] hover:text-[#0D0B08] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#enquiry"
            className="mt-2 inline-block px-6 py-3 text-xs tracking-[0.15em] uppercase border border-[#B8956A] text-[#B8956A] text-center"
            onClick={() => setMenuOpen(false)}
          >
            Start Your Project
          </a>
        </div>
      </div>
    </header>
  );
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Design Philosophy", href: "#" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#enquiry" },
];

const services = [
  { label: "Interior Design", href: "#services" },
  { label: "Architecture", href: "#services" },
  { label: "Landscape Design", href: "#services" },
  { label: "Design Consultation", href: "#enquiry" },
  { label: "Project Enquiry", href: "#enquiry" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0D0B08" }}>
      {/* Top section */}
      <div className="px-8 md:px-16 pt-20 pb-14 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <h3
              className="fraunces text-white mb-4"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 300,
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              VOTNWERP
            </h3>
            <p
              className="fraunces mb-6"
              style={{ fontStyle: "italic", color: "#B8956A", fontSize: "1rem", fontWeight: 300 }}
            >
              Where Luxury Meets Comfort
            </p>
            <p
              className="mb-8"
              style={{
                color: "rgba(255,255,255,0.35)",
                fontWeight: 300,
                fontSize: "0.85rem",
                lineHeight: 1.8,
                maxWidth: "22rem",
              }}
            >
              A design studio creating refined, functional and deeply personal spaces across
              interior design, architecture and landscape.
            </p>

            {/* Socials */}
            <div className="flex gap-4">
              {["Instagram", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="dm-mono text-xs tracking-[0.2em] uppercase transition-colors duration-300"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#B8956A")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.3)")}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 lg:col-start-6">
            <p className="dm-mono text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "#B8956A" }}>
              NAVIGATION
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-300"
                    style={{ color: "rgba(255,255,255,0.35)", fontWeight: 300 }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.35)")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <p className="dm-mono text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "#B8956A" }}>
              SERVICES
            </p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-sm transition-colors duration-300"
                    style={{ color: "rgba(255,255,255,0.35)", fontWeight: 300 }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.35)")}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <p className="dm-mono text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "#B8956A" }}>
              CONTACT
            </p>
            <div className="space-y-4">
              {[
                { label: "Email", value: "studio@votnwerp.com" },
                { label: "Phone", value: "+32 (0) 3 000 0000" },
                { label: "Location", value: "Antwerp, Belgium" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="dm-mono text-xs mb-1" style={{ color: "rgba(255,255,255,0.2)", letterSpacing: "0.15em" }}>
                    {item.label}
                  </p>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)", fontWeight: 300 }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-8 md:mx-16 h-px" style={{ backgroundColor: "rgba(255,255,255,0.07)" }} />

      {/* Bottom bar */}
      <div className="px-8 md:px-16 py-6 max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="dm-mono text-xs tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>
          © 2026 VOTNWERP. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-6">
          <a
            href="#"
            className="dm-mono text-xs tracking-[0.15em] uppercase transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.2)" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.2)")}
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="dm-mono text-xs tracking-[0.15em] uppercase transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.2)" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.2)")}
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}

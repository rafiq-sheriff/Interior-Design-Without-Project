import { useState } from "react";

const inputStyle = {
  backgroundColor: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(255,255,255,0.18)",
  color: "white",
  width: "100%",
  padding: "12px 0",
  fontSize: "0.9rem",
  fontFamily: "'DM Sans', system-ui, sans-serif",
  fontWeight: 300,
  outline: "none",
};

const labelStyle = {
  display: "block",
  fontSize: "0.65rem",
  letterSpacing: "0.25em",
  textTransform: "uppercase" as const,
  color: "rgba(255,255,255,0.4)",
  marginBottom: "4px",
  fontFamily: "'DM Mono', monospace",
};

export default function Enquiry() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    buildType: "",
    space: "",
    budget: "",
    timeline: "",
    vision: "",
  });

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const selectStyle = {
    ...inputStyle,
    appearance: "none" as const,
    cursor: "pointer",
    paddingRight: "1.5rem",
  };

  return (
    <section
      id="enquiry"
      className="py-24 md:py-36 relative overflow-hidden"
      style={{ backgroundColor: "#191512" }}
    >
      {/* Decorative element */}
      <div
        className="absolute -top-24 -right-24 fraunces leading-none select-none pointer-events-none hidden xl:block"
        style={{
          fontSize: "30vw",
          fontWeight: 300,
          color: "rgba(255,255,255,0.018)",
          letterSpacing: "-0.06em",
        }}
      >
        14
      </div>

      <div className="px-8 md:px-16 max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <span className="dm-mono text-xs tracking-[0.3em] uppercase" style={{ color: "#B8956A" }}>
            14 — Project Enquiry
          </span>
          <div className="w-12 h-px" style={{ backgroundColor: "rgba(184,149,106,0.3)" }} />
        </div>

        <h2
          className="fraunces text-white mb-4"
          style={{
            fontSize: "clamp(2rem, 5vw, 4.5rem)",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          LET'S TALK ABOUT
          <br />
          <span style={{ fontStyle: "italic", color: "#B8956A" }}>YOUR SPACE.</span>
        </h2>

        <p
          className="mb-14 max-w-lg"
          style={{ color: "rgba(255,255,255,0.45)", fontWeight: 300, fontSize: "0.9rem", lineHeight: 1.8 }}
        >
          Tell us about your project and we will be in touch to arrange an initial consultation.
          Every enquiry is read personally by our team.
        </p>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-0">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handle}
                placeholder="Your name"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handle}
                placeholder="your@email.com"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <label style={labelStyle}>Phone</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handle}
                placeholder="+32 ..."
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Project Type</label>
              <select name="projectType" value={form.projectType} onChange={handle} style={selectStyle}>
                <option value="" style={{ backgroundColor: "#191512" }}>Select type</option>
                <option value="interior" style={{ backgroundColor: "#191512" }}>Interior Design</option>
                <option value="architecture" style={{ backgroundColor: "#191512" }}>Architecture</option>
                <option value="landscape" style={{ backgroundColor: "#191512" }}>Landscape Design</option>
                <option value="all" style={{ backgroundColor: "#191512" }}>All Three</option>
              </select>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <label style={labelStyle}>Location</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handle}
                placeholder="City, Country"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>New Build / Renovation</label>
              <select name="buildType" value={form.buildType} onChange={handle} style={selectStyle}>
                <option value="" style={{ backgroundColor: "#191512" }}>Select</option>
                <option value="new" style={{ backgroundColor: "#191512" }}>New Build</option>
                <option value="renovation" style={{ backgroundColor: "#191512" }}>Renovation</option>
                <option value="unsure" style={{ backgroundColor: "#191512" }}>Not Yet Decided</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Approximate Space</label>
              <input
                type="text"
                name="space"
                value={form.space}
                onChange={handle}
                placeholder="e.g. 250 m²"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <label style={labelStyle}>Budget Range</label>
              <select name="budget" value={form.budget} onChange={handle} style={selectStyle}>
                <option value="" style={{ backgroundColor: "#191512" }}>Select range</option>
                <option value="50-150k" style={{ backgroundColor: "#191512" }}>€50k – €150k</option>
                <option value="150-500k" style={{ backgroundColor: "#191512" }}>€150k – €500k</option>
                <option value="500k-1m" style={{ backgroundColor: "#191512" }}>€500k – €1M</option>
                <option value="1m+" style={{ backgroundColor: "#191512" }}>€1M+</option>
                <option value="discuss" style={{ backgroundColor: "#191512" }}>Prefer to Discuss</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Project Timeline</label>
              <select name="timeline" value={form.timeline} onChange={handle} style={selectStyle}>
                <option value="" style={{ backgroundColor: "#191512" }}>Select timeline</option>
                <option value="asap" style={{ backgroundColor: "#191512" }}>As Soon as Possible</option>
                <option value="6months" style={{ backgroundColor: "#191512" }}>Within 6 Months</option>
                <option value="1year" style={{ backgroundColor: "#191512" }}>Within 1 Year</option>
                <option value="planning" style={{ backgroundColor: "#191512" }}>Still Planning</option>
              </select>
            </div>
          </div>

          {/* Vision */}
          <div className="mb-12">
            <label style={labelStyle}>Tell Us About Your Vision</label>
            <textarea
              name="vision"
              value={form.vision}
              onChange={handle}
              rows={5}
              placeholder="Describe the space you have in mind, how you would like it to feel, and anything else that matters to you..."
              style={{
                ...inputStyle,
                resize: "none",
                paddingTop: "12px",
                lineHeight: 1.7,
              }}
            />
          </div>

          {/* Submit */}
          <div className="flex items-center gap-6 flex-wrap">
            <button
              type="submit"
              className="px-10 py-4 text-xs tracking-[0.25em] uppercase text-white transition-all duration-300"
              style={{ backgroundColor: "#B8956A", fontWeight: 500 }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#A07C56")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#B8956A")}
            >
              BEGIN THE CONVERSATION →
            </button>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)", fontWeight: 300 }}>
              We respond within 2 business days.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

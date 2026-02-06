import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        color: "white",
        textAlign: "center",
      }}
    >
      {/* Title */}
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
        🏏 Cricket SEO Website
      </h1>

      {/* Subtitle */}
      <p style={{ maxWidth: "700px", opacity: 0.9 }}>
        This website showcases <b>SEO-optimized cricket player profile pages</b>{" "}
        built using <b>Next.js Server-Side Rendering (SSR)</b>. Each profile is
        dynamically generated with structured metadata for search engines.
      </p>

      {/* Button */}
      <Link href="/players">
        <button
          style={{
            marginTop: "30px",
            padding: "14px 28px",
            fontSize: "16px",
            background: "#2563eb",
            border: "none",
            borderRadius: "10px",
            color: "white",
            cursor: "pointer",
            boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          }}
        >
          View Cricket Players →
        </button>
      </Link>

      {/* Feature Cards */}
      <div
        style={{
          marginTop: "60px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          width: "100%",
          maxWidth: "900px",
        }}
      >
        {[
          "Dynamic SEO Pages",
          "Server-Side Rendering",
          "Structured Data",
          "OpenGraph Metadata",
        ].map((item, i) => (
          <div
            key={i}
            style={{
              background: "rgba(255,255,255,0.08)",
              padding: "20px",
              borderRadius: "14px",
              backdropFilter: "blur(6px)",
            }}
          >
            ⭐ {item}
          </div>
        ))}
      </div>
    </main>
  );
}

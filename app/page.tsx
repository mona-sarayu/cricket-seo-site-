import Link from "next/link";

export default function HomePage() {
  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>🏏 Cricket SEO Website</h1>

      <p>
        This website showcases SEO-optimized cricket player profile pages built
        with Next.js server-side rendering.
      </p>

      <Link
        href="/players"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "12px 20px",
          background: "#2563eb",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        View Cricket Players →
      </Link>
    </div>
  );
}

import { Metadata } from "next";
import Link from "next/link";
import players from "../../data/players.json";

export const metadata: Metadata = {
  title: "Cricket Player Stats | Top Indian Cricketers",
  description:
    "Explore detailed cricket player statistics including runs, roles, and career achievements of top Indian cricketers.",
  openGraph: {
    title: "Cricket Player Stats",
    description:
      "SEO-optimized cricket player profiles built with Next.js server-side rendering.",
    url: "http://localhost:3000/players",
    type: "website",
  },
};

export default function PlayersPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🏏 Cricket Player Stats</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {players.map((player: any) => (
          <Link
            key={player.id}
            href={`/players/${player.id}`}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              textDecoration: "none",
              color: "black",
              background: "#f9f9f9",
            }}
          >
            <h3>{player.name}</h3>
            <p>{player.country}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

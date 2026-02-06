import players from "@/data/players.json";
import Link from "next/link";

export default function PlayersPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#f3f4f6",
      }}
    >
      {/* Title */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.2rem",
          marginBottom: "40px",
        }}
      >
        🏏 Cricket Player Stats
      </h1>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "30px",
          maxWidth: "1100px",
          margin: "auto",
        }}
      >
        {players.map((player) => (
          <Link
            key={player.id}
            href={`/players/${player.id}`}
            style={{ textDecoration: "none", color: "black" }}
          >
            <div
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "16px",
                textAlign: "center",
                boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                transition: "0.3s",
              }}
            >
              <img
                src={player.image}
                alt={player.name}
                style={{
                  width: "140px",
                  height: "140px",
                  objectFit: "cover",
                  borderRadius: "50%",
                  marginBottom: "12px",
                }}
              />

              <h3>{player.name}</h3>
              <p style={{ opacity: 0.7 }}>{player.country}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

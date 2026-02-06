import players from "@/data/players.json";
import Image from "next/image";

// ✅ IMPORTANT: params is a Promise in production
type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PlayerPage({ params }: PageProps) {
  // ✅ MUST await params (this fixes Vercel)
  const { id } = await params;

  const player = players.find((p) => p.id === id);

  if (!player) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Player Not Found</h1>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "40px",
        display: "flex",
        gap: "40px",
        alignItems: "center",
        background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <Image
        src={player.image}
        alt={player.name}
        width={300}
        height={300}
        style={{ borderRadius: "20px" }}
      />

      <div>
        <h1 style={{ fontSize: "36px" }}>{player.name}</h1>
        <p><b>Country:</b> {player.country}</p>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <div
            style={{
              padding: "20px",
              background: "#ffffff22",
              borderRadius: "12px",
            }}
          >
            <h2>{player.runs}</h2>
            <p>Runs</p>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#ffffff22",
              borderRadius: "12px",
            }}
          >
            <h2>{player.matches}</h2>
            <p>Matches</p>
          </div>
        </div>
      </div>
    </div>
  );
}

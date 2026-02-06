import players from "@/data/players.json";

export default async function PlayerPage({ params }) {
  // ✅ Fix params Promise error
  const { id } = await params;

  // ✅ Find player by id
  const player = players.find((p) => p.id === id);

  // ✅ If player not found
  if (!player) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>Player Not Found</h1>
      </div>
    );
  }

  // ✅ Beautiful UI
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          padding: "30px",
          display: "flex",
          gap: "40px",
          alignItems: "center",
          maxWidth: "900px",
          width: "100%",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        {/* ✅ Player Image */}
        <img
          src={player.image}
          alt={player.name}
          width="280"
          height="280"
          style={{
            borderRadius: "20px",
            objectFit: "cover",
          }}
        />

        {/* ✅ Player Info */}
        <div>
          <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
            {player.name}
          </h1>

          <p style={{ fontSize: "18px", marginBottom: "20px" }}>
            <b>Country:</b> {player.country}
          </p>

          {/* Stats Cards */}
          <div style={{ display: "flex", gap: "20px" }}>
            <div
              style={{
                background: "#f1f5f9",
                padding: "20px",
                borderRadius: "12px",
                textAlign: "center",
                minWidth: "120px",
              }}
            >
              <h2 style={{ margin: 0 }}>{player.runs}</h2>
              <p style={{ margin: 0 }}>Runs</p>
            </div>

            <div
              style={{
                background: "#f1f5f9",
                padding: "20px",
                borderRadius: "12px",
                textAlign: "center",
                minWidth: "120px",
              }}
            >
              <h2 style={{ margin: 0 }}>{player.matches}</h2>
              <p style={{ margin: 0 }}>Matches</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

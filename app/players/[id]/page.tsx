import { Metadata } from "next";
import { notFound } from "next/navigation";
import players from "../../../data/players.json";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const player = players.find((p: any) => p.id === params.id);

  if (!player) {
    return {
      title: "Player Not Found",
    };
  }

  return {
    title: `${player.name} Stats | Cricket Player Profile`,
    description: `${player.name} is a ${player.role} from ${player.country}. View career stats including runs and centuries.`,
    openGraph: {
      title: `${player.name} Cricket Stats`,
      description: `${player.name} career statistics, runs, centuries, and role.`,
      type: "article",
    },
  };
}

export default async function PlayerPage({
  params,
}: {
  params: { id: string };
}) {
  const player = players.find((p: any) => p.id === params.id);

  if (!player) return notFound();

  return (
    <div style={{ padding: "20px" }}>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: player.name,
            nationality: player.country,
            jobTitle: player.role,
            description: `${player.name} cricket career statistics`,
          }),
        }}
      />

      <h1>{player.name}</h1>
      <p>
        <strong>Role:</strong> {player.role}
      </p>
      <p>
        <strong>Country:</strong> {player.country}
      </p>
      <p>
        <strong>Runs:</strong> {player.runs}
      </p>
      <p>
        <strong>Centuries:</strong> {player.centuries}
      </p>
    </div>
  );
}

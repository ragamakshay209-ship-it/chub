import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPlayer, type Player } from "@/lib/cricket-data";

export const Route = createFileRoute("/players/$playerId")({
  loader: ({ params }) => {
    const player = getPlayer(params.playerId);
    if (!player) throw notFound();
    return { player };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Player not found — Cricket Hub" }, { name: "robots", content: "noindex" }] };
    }
    const { player } = loaderData as { player: Player };
    return {
      meta: [
        { title: `${player.name} — Stats & Profile | Cricket Hub` },
        {
          name: "description",
          content: `Career statistics, biography and recent form for ${player.name} (${player.team}).`,
        },
        { property: "og:title", content: `${player.name} — Cricket Hub` },
        {
          property: "og:description",
          content: `Career statistics and biography for ${player.name} of ${player.team}.`,
        },
      ],
    };
  },
  component: PlayerPage,
  notFoundComponent: PlayerNotFound,
});

function PlayerNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Player not found</h1>
      <Link to="/players" className="mt-4 inline-block text-primary hover:underline">Back to players</Link>
    </div>
  );
}

function PlayerPage() {
  const { player } = Route.useLoaderData() as { player: Player };
  const born = new Date(player.born);
  const age = Math.floor((Date.now() - born.getTime()) / (365.25 * 24 * 3600 * 1000));
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="rounded-md border border-border bg-secondary p-6 text-secondary-foreground">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
            {player.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-secondary-foreground/70">{player.team}</div>
            <h1 className="text-3xl font-bold">{player.name}</h1>
            <div className="mt-1 text-sm text-secondary-foreground/80">
              {player.role} • {player.battingStyle}
              {player.bowlingStyle ? ` • ${player.bowlingStyle}` : ""} • Age {age}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="border-b-2 border-primary pb-1.5 text-lg font-bold uppercase tracking-wide">
          Career statistics
        </h2>
        <div className="mt-4 overflow-x-auto rounded-md border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2 text-left font-medium">Format</th>
                <th className="px-3 py-2 text-right font-medium">M</th>
                <th className="px-3 py-2 text-right font-medium">Runs</th>
                <th className="px-3 py-2 text-right font-medium">Avg</th>
                <th className="px-3 py-2 text-right font-medium">SR</th>
                <th className="px-3 py-2 text-right font-medium">100s</th>
                <th className="px-3 py-2 text-right font-medium">50s</th>
                <th className="px-3 py-2 text-right font-medium">Wkts</th>
                <th className="px-3 py-2 text-right font-medium">Econ</th>
              </tr>
            </thead>
            <tbody>
              {player.stats.map((s) => (
                <tr key={s.format} className="border-t border-border">
                  <td className="px-3 py-2 font-semibold">{s.format}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s.matches}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s.runs}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s.average}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s.strikeRate}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s.hundreds}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s.fifties}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s.wickets ?? "—"}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{s.economy ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6">
        <Link to="/players" className="text-sm text-primary hover:underline">← All players</Link>
      </div>
    </div>
  );
}
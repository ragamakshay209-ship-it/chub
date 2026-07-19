import { createFileRoute, Link } from "@tanstack/react-router";
import { players } from "@/lib/cricket-data";

export const Route = createFileRoute("/players")({
  head: () => ({
    meta: [
      { title: "Cricket Player Profiles & Stats — Cricket Hub" },
      { name: "description", content: "Career statistics, biographies and recent form for the top international cricketers." },
      { property: "og:title", content: "Cricket Player Profiles — Cricket Hub" },
      { property: "og:description", content: "Career statistics and biographies for the top international cricketers." },
    ],
  }),
  component: PlayersPage,
});

function PlayersPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="border-b-2 border-primary pb-1.5">
        <h1 className="text-xl font-bold uppercase tracking-wide">Players</h1>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {players.map((p) => {
          const odi = p.stats.find((s) => s.format === "ODI");
          return (
            <Link
              key={p.id}
              to="/players/$playerId"
              params={{ playerId: p.id }}
              className="flex items-center gap-4 rounded-md border border-border bg-card p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-full bg-secondary text-lg font-bold text-secondary-foreground">
                {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-base font-semibold">{p.name}</div>
                <div className="text-xs text-muted-foreground">
                  {p.team} • {p.role}
                </div>
                {odi && (
                  <div className="mt-1 text-xs text-muted-foreground">
                    ODI: {odi.runs} runs @ {odi.average}
                    {odi.wickets ? ` • ${odi.wickets} wkts` : ""}
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
import { createFileRoute, Link } from "@tanstack/react-router";
import { matches, formatDate, formatTime } from "@/lib/cricket-data";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Cricket Schedule & Fixtures — Cricket Hub" },
      { name: "description", content: "Full international cricket schedule with fixtures, venues and start times." },
      { property: "og:title", content: "Cricket Schedule — Cricket Hub" },
      { property: "og:description", content: "Full international cricket schedule with fixtures, venues and start times." },
    ],
  }),
  component: SchedulePage,
});

function SchedulePage() {
  const sorted = [...matches].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const byDate = new Map<string, typeof sorted>();
  for (const m of sorted) {
    const key = m.startsAt.slice(0, 10);
    if (!byDate.has(key)) byDate.set(key, [] as typeof sorted);
    byDate.get(key)!.push(m);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="border-b-2 border-primary pb-1.5">
        <h1 className="text-xl font-bold uppercase tracking-wide">Schedule</h1>
      </div>
      <div className="mt-6 space-y-6">
        {[...byDate.entries()].map(([date, list]) => (
          <section key={date}>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {formatDate(list[0].startsAt)}
            </h2>
            <div className="divide-y divide-border rounded-md border border-border bg-card">
              {list.map((m) => (
                <Link
                  key={m.id}
                  to="/matches/$matchId"
                  params={{ matchId: m.id }}
                  className="flex items-center gap-4 p-4 transition hover:bg-muted"
                >
                  <div className="w-16 text-sm font-semibold tabular-nums">{formatTime(m.startsAt)}</div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold">
                      {m.teamA.short} vs {m.teamB.short}
                      <span className="ml-2 rounded-sm bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase text-muted-foreground">
                        {m.format}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {m.series} • {m.venue}, {m.city}
                    </div>
                  </div>
                  <div className="text-xs font-medium capitalize">
                    {m.status === "live" && <span className="text-primary">Live</span>}
                    {m.status === "upcoming" && <span className="text-muted-foreground">Upcoming</span>}
                    {m.status === "completed" && <span className="text-muted-foreground">Result</span>}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
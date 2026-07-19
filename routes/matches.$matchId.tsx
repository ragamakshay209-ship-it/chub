import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getMatch, formatDateTime, type Match } from "@/lib/cricket-data";

export const Route = createFileRoute("/matches/$matchId")({
  loader: ({ params }) => {
    const match = getMatch(params.matchId);
    if (!match) throw notFound();
    return { match };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Match not found — Cricket Hub" }, { name: "robots", content: "noindex" }] };
    }
    const { match } = loaderData;
    const title = `${match.teamA.name} vs ${match.teamB.name} — ${match.format}, ${match.series}`;
    return {
      meta: [
        { title: `${title} | Cricket Hub` },
        { name: "description", content: `Live score, commentary and full scorecard for ${title}.` },
        { property: "og:title", content: title },
        { property: "og:description", content: `Live score, commentary and full scorecard for ${title}.` },
      ],
    };
  },
  component: MatchCenter,
  notFoundComponent: MatchNotFound,
});

function MatchNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Match not found</h1>
      <p className="mt-2 text-muted-foreground">This fixture doesn't exist or has been removed.</p>
      <Link to="/matches" className="mt-4 inline-block text-primary hover:underline">Back to matches</Link>
    </div>
  );
}

function MatchCenter() {
  const { match } = Route.useLoaderData() as { match: Match };
  const isLive = match.status === "live";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="text-xs uppercase tracking-wide text-muted-foreground">{match.series}</div>
      <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
        {match.teamA.name} vs {match.teamB.name}
      </h1>
      <div className="mt-1 text-sm text-muted-foreground">
        {match.format} • {match.venue}, {match.city} • {formatDateTime(match.startsAt)}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div className="rounded-md border border-border bg-card p-5 shadow-sm">
            {isLive && (
              <span className="inline-flex items-center gap-1 rounded-sm bg-primary/10 px-2 py-0.5 text-[11px] font-semibold uppercase text-primary">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                Live
              </span>
            )}
            <div className="mt-3 grid gap-2">
              {[match.inningsA, match.inningsB].map((innings) => {
                if (!innings) return null;
                const team = innings.teamId === match.teamA.id ? match.teamA : match.teamB;
                return (
                  <div key={innings.teamId} className="flex items-center justify-between rounded-sm bg-muted px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="grid h-8 w-8 place-items-center rounded-sm text-xs font-bold text-white"
                        style={{ background: team.color }}
                      >
                        {team.short}
                      </span>
                      <span className="font-semibold">{team.name}</span>
                    </div>
                    <div className="text-right tabular-nums">
                      <div className="text-lg font-bold">{innings.runs}/{innings.wickets}</div>
                      <div className="text-xs text-muted-foreground">
                        ({innings.overs}) • RR {innings.runRate}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {match.result && (
              <div className="mt-3 rounded-sm bg-secondary px-3 py-2 text-sm font-semibold text-secondary-foreground">
                {match.result}
              </div>
            )}
            {match.toss && (
              <div className="mt-2 text-xs text-muted-foreground">Toss: {match.toss}</div>
            )}
          </div>

          {isLive && match.currentBatters && (
            <div className="rounded-md border border-border bg-card p-5 shadow-sm">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Current partnership
              </h2>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase text-muted-foreground">
                    <th className="pb-2 font-medium">Batter</th>
                    <th className="pb-2 text-right font-medium">R</th>
                    <th className="pb-2 text-right font-medium">B</th>
                    <th className="pb-2 text-right font-medium">4s</th>
                    <th className="pb-2 text-right font-medium">6s</th>
                    <th className="pb-2 text-right font-medium">SR</th>
                  </tr>
                </thead>
                <tbody>
                  {match.currentBatters.map((b) => (
                    <tr key={b.name} className="border-b border-border/60 last:border-0">
                      <td className="py-2 font-medium">
                        {b.name} {b.onStrike && <span className="text-primary">*</span>}
                      </td>
                      <td className="py-2 text-right font-semibold tabular-nums">{b.runs}</td>
                      <td className="py-2 text-right tabular-nums text-muted-foreground">{b.balls}</td>
                      <td className="py-2 text-right tabular-nums text-muted-foreground">{b.fours}</td>
                      <td className="py-2 text-right tabular-nums text-muted-foreground">{b.sixes}</td>
                      <td className="py-2 text-right tabular-nums text-muted-foreground">
                        {((b.runs / Math.max(b.balls, 1)) * 100).toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {match.currentBowler && (
                <div className="mt-4 border-t border-border pt-3 text-sm">
                  <span className="font-semibold">{match.currentBowler.name}</span>{" "}
                  <span className="text-muted-foreground">
                    {match.currentBowler.overs}-{match.currentBowler.maidens}-
                    {match.currentBowler.runs}-{match.currentBowler.wickets}
                  </span>
                </div>
              )}
            </div>
          )}

          {match.commentary && (
            <div className="rounded-md border border-border bg-card p-5 shadow-sm">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Ball-by-ball commentary
              </h2>
              <ul className="space-y-3">
                {match.commentary.map((c, i) => (
                  <li key={i} className="flex gap-3 border-b border-border/50 pb-3 last:border-0">
                    <span className="w-14 flex-shrink-0 rounded-sm bg-muted px-2 py-0.5 text-center text-xs font-semibold tabular-nums text-muted-foreground">
                      {c.over}
                    </span>
                    <span className="text-sm text-foreground/90">{c.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          {isLive && match.winProbability && (
            <div className="rounded-md border border-border bg-card p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Win probability
              </div>
              <div className="mt-3 space-y-2">
                <ProbBar label={match.teamA.short} pct={match.winProbability.a} color={match.teamA.color} />
                <ProbBar label={match.teamB.short} pct={match.winProbability.b} color={match.teamB.color} />
              </div>
            </div>
          )}
          <div className="rounded-md border border-border bg-card p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Info</div>
            <dl className="mt-3 space-y-2 text-sm">
              <Info label="Series" value={match.series} />
              <Info label="Format" value={match.format} />
              <Info label="Venue" value={`${match.venue}, ${match.city}`} />
              <Info label="Start" value={formatDateTime(match.startsAt)} />
            </dl>
          </div>
          <Link to="/matches" className="block text-sm text-primary hover:underline">
            ← Back to all matches
          </Link>
        </aside>
      </div>
    </div>
  );
}

function ProbBar({ label, pct, color }: { label: string; pct: number; color: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-muted-foreground">{pct}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div className="h-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
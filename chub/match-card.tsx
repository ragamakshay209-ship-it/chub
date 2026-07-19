import { Link } from "@tanstack/react-router";
import type { Match } from "@/lib/cricket-data";
import { formatDateTime } from "@/lib/cricket-data";

export function MatchCard({ match, compact = false }: { match: Match; compact?: boolean }) {
  const isLive = match.status === "live";
  const isUpcoming = match.status === "upcoming";
  return (
    <Link
      to="/matches/$matchId"
      params={{ matchId: match.id }}
      className="group block rounded-md border border-border bg-card p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wide">
        <span className="truncate text-muted-foreground">{match.series}</span>
        {isLive && (
          <span className="inline-flex items-center gap-1 rounded-sm bg-primary/10 px-1.5 py-0.5 text-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Live
          </span>
        )}
        {isUpcoming && (
          <span className="rounded-sm bg-muted px-1.5 py-0.5 text-muted-foreground">Upcoming</span>
        )}
        {match.status === "completed" && (
          <span className="rounded-sm bg-muted px-1.5 py-0.5 text-muted-foreground">Result</span>
        )}
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>{match.format}</span>
        <span>{match.venue}, {match.city}</span>
      </div>
      <div className="mt-3 space-y-1.5">
        <TeamRow team={match.teamA} innings={match.inningsA} highlight={isLive || match.status === "completed"} />
        <TeamRow team={match.teamB} innings={match.inningsB} highlight={isLive || match.status === "completed"} />
      </div>
      <div className="mt-3 border-t border-border pt-2 text-xs">
        {match.result ? (
          <span className="font-medium text-foreground">{match.result}</span>
        ) : isLive ? (
          <span className="text-primary font-medium">
            {match.currentBatters?.[0]?.name} batting •{" "}
            <span className="text-muted-foreground">{match.currentBowler?.name} bowling</span>
          </span>
        ) : (
          <span className="text-muted-foreground">Starts {formatDateTime(match.startsAt)}</span>
        )}
      </div>
      {!compact && isLive && match.winProbability && (
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-[10px] font-medium uppercase text-muted-foreground">
            <span>Win probability</span>
            <span>{match.teamB.short} {match.winProbability.b}%</span>
          </div>
          <div className="flex h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="bg-secondary" style={{ width: `${match.winProbability.a}%` }} />
            <div className="bg-primary" style={{ width: `${match.winProbability.b}%` }} />
          </div>
        </div>
      )}
    </Link>
  );
}

function TeamRow({
  team,
  innings,
  highlight,
}: {
  team: Match["teamA"];
  innings?: Match["inningsA"];
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 min-w-0">
        <span
          className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-sm text-[10px] font-bold text-white"
          style={{ background: team.color }}
        >
          {team.short}
        </span>
        <span className={`truncate text-sm ${highlight ? "font-semibold text-foreground" : "text-foreground/80"}`}>
          {team.name}
        </span>
      </div>
      {innings ? (
        <div className="text-right text-sm font-semibold tabular-nums text-foreground">
          {innings.runs}/{innings.wickets}
          <span className="ml-1 text-xs font-normal text-muted-foreground">({innings.overs})</span>
        </div>
      ) : (
        <span className="text-xs text-muted-foreground">—</span>
      )}
    </div>
  );
}
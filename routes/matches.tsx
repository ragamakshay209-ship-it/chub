import { createFileRoute } from "@tanstack/react-router";
import { matches } from "@/lib/cricket-data";
import { MatchCard } from "@/components/match-card";

export const Route = createFileRoute("/matches")({
  head: () => ({
    meta: [
      { title: "Live Cricket Scores & Match Centre — Cricket Hub" },
      {
        name: "description",
        content:
          "Follow every live cricket match with ball-by-ball commentary, scorecards, run-rate graphs and win probability.",
      },
      { property: "og:title", content: "Live Cricket Scores — Cricket Hub" },
      {
        property: "og:description",
        content: "Live scores, ball-by-ball commentary and match centres for every ongoing international match.",
      },
    ],
  }),
  component: MatchesPage,
});

function MatchesPage() {
  const groups: { label: string; status: "live" | "upcoming" | "completed" }[] = [
    { label: "Live now", status: "live" },
    { label: "Upcoming", status: "upcoming" },
    { label: "Recent results", status: "completed" },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="border-b-2 border-primary pb-1.5">
        <h1 className="text-xl font-bold uppercase tracking-wide">Matches</h1>
      </div>
      <div className="mt-6 space-y-10">
        {groups.map((g) => {
          const list = matches.filter((m) => m.status === g.status);
          if (!list.length) return null;
          return (
            <section key={g.status}>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {g.label}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((m) => <MatchCard key={m.id} match={m} />)}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
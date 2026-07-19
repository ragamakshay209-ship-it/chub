import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { matches, news, formatDateTime } from "@/lib/cricket-data";
import { MatchCard } from "@/components/match-card";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const live = matches.filter((m) => m.status === "live");
  const upcoming = matches.filter((m) => m.status === "upcoming").slice(0, 3);
  const recent = matches.filter((m) => m.status === "completed").slice(0, 2);
  const topNews = news.slice(0, 4);
  const featured = news[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <section>
            <SectionTitle title="Live Matches" href="/matches" cta="All matches" />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {live.map((m) => <MatchCard key={m.id} match={m} />)}
              {upcoming.slice(0, 2).map((m) => <MatchCard key={m.id} match={m} />)}
            </div>
          </section>

          <section>
            <SectionTitle title="Top Story" />
            <Link
              to="/news"
              className="mt-3 flex flex-col overflow-hidden rounded-md border border-border bg-card shadow-sm md:flex-row"
            >
              <div className="h-52 flex-shrink-0 bg-gradient-to-br from-secondary via-secondary/80 to-primary md:w-72" />
              <div className="flex flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                    {featured.category}
                  </span>
                  <h2 className="mt-1 text-2xl font-bold leading-tight text-foreground">{featured.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{featured.excerpt}</p>
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                  By {featured.author} • {formatDateTime(featured.publishedAt)} • {featured.readMins} min read
                </div>
              </div>
            </Link>
          </section>

          <section>
            <SectionTitle title="Latest News" href="/news" cta="More news" />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {topNews.slice(1).map((n) => (
                <Link
                  key={n.id}
                  to="/news"
                  className="flex flex-col rounded-md border border-border bg-card p-4 shadow-sm transition hover:shadow-md"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">{n.category}</span>
                  <h3 className="mt-1 text-base font-semibold leading-snug text-foreground">{n.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{n.excerpt}</p>
                  <div className="mt-auto pt-3 text-xs text-muted-foreground">
                    {n.author} • {n.readMins} min
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-md border border-border bg-card p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Recent Results
            </div>
            <div className="space-y-3">
              {recent.map((m) => <MatchCard key={m.id} match={m} compact />)}
            </div>
          </div>
          <div className="rounded-md border border-border bg-card p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Coming Up
            </div>
            <ul className="divide-y divide-border">
              {upcoming.map((m) => (
                <li key={m.id} className="py-2 text-sm">
                  <Link to="/matches/$matchId" params={{ matchId: m.id }} className="hover:text-primary">
                    <div className="font-medium">{m.teamA.short} vs {m.teamB.short}</div>
                    <div className="text-xs text-muted-foreground">
                      {m.format} • {formatDateTime(m.startsAt)}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-border bg-secondary p-4 text-secondary-foreground">
            <div className="text-xs font-semibold uppercase tracking-wide text-secondary-foreground/70">
              ICC Rankings
            </div>
            <p className="mt-2 text-sm text-secondary-foreground/80">
              See where the top batters, bowlers and teams sit across all three formats.
            </p>
            <Link
              to="/rankings"
              className="mt-3 inline-flex items-center rounded-sm bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
            >
              View rankings →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function SectionTitle({ title, href, cta }: { title: string; href?: string; cta?: string }) {
  return (
    <div className="flex items-baseline justify-between border-b-2 border-primary pb-1.5">
      <h2 className="text-lg font-bold uppercase tracking-wide text-foreground">{title}</h2>
      {href && cta && (
        <Link to={href} className="text-xs font-medium text-primary hover:underline">
          {cta} →
        </Link>
      )}
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { news, formatDateTime } from "@/lib/cricket-data";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "Cricket News, Analysis & Features — Cricket Hub" },
      {
        name: "description",
        content: "The latest cricket news, in-depth analysis, features and interviews from around the world.",
      },
      { property: "og:title", content: "Cricket News — Cricket Hub" },
      { property: "og:description", content: "Latest cricket news, analysis, features and interviews." },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const [featured, ...rest] = news;
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="border-b-2 border-primary pb-1.5">
        <h1 className="text-xl font-bold uppercase tracking-wide">News</h1>
      </div>
      <article className="mt-6 overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <div className="h-56 bg-gradient-to-br from-secondary via-secondary/80 to-primary" />
        <div className="p-6">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">{featured.category}</span>
          <h2 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">{featured.title}</h2>
          <p className="mt-2 text-base text-muted-foreground">{featured.excerpt}</p>
          <div className="mt-3 text-xs text-muted-foreground">
            By {featured.author} • {formatDateTime(featured.publishedAt)} • {featured.readMins} min read
          </div>
        </div>
      </article>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((n) => (
          <article key={n.id} className="flex flex-col rounded-md border border-border bg-card shadow-sm">
            <div className="h-32 bg-gradient-to-br from-muted to-secondary/40" />
            <div className="flex flex-1 flex-col p-4">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">{n.category}</span>
              <h3 className="mt-1 text-base font-semibold leading-snug">{n.title}</h3>
              <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{n.excerpt}</p>
              <div className="mt-auto pt-3 text-xs text-muted-foreground">
                {n.author} • {formatDateTime(n.publishedAt)} • {n.readMins} min
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
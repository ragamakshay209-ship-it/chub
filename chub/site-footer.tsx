import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-sm bg-primary text-primary-foreground text-sm font-black">CH</span>
            <span>Cricket Hub</span>
          </div>
          <p className="mt-3 text-sm text-secondary-foreground/70">
            Live scores, ball-by-ball commentary, in-depth analysis and everything that matters in world cricket.
          </p>
        </div>
        <FooterCol title="Cricket" links={[
          { to: "/matches", label: "Live Scores" },
          { to: "/schedule", label: "Schedule" },
          { to: "/rankings", label: "ICC Rankings" },
        ]} />
        <FooterCol title="Read" links={[
          { to: "/news", label: "Latest News" },
          { to: "/players", label: "Player Profiles" },
        ]} />
        <div>
          <div className="text-sm font-semibold text-white">Stay in the game</div>
          <p className="mt-2 text-sm text-secondary-foreground/70">
            Get match previews, morning briefings and end-of-day reports.
          </p>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-secondary-foreground/60 sm:flex-row">
          <div>© {new Date().getFullYear()} Cricket Hub. Scores and stats are illustrative.</div>
          <div>Made for fans of the beautiful game on grass.</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <div className="text-sm font-semibold text-white">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-secondary-foreground/70">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
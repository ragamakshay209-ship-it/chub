import { Link } from "@tanstack/react-router";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/matches", label: "Live Scores" },
  { to: "/schedule", label: "Schedule" },
  { to: "/news", label: "News" },
  { to: "/rankings", label: "Rankings" },
  { to: "/players", label: "Players" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-4">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-sm bg-primary text-primary-foreground text-sm font-black">CH</span>
          <span className="text-lg">Cricket Hub</span>
        </Link>
        <nav className="hidden flex-1 items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-sm px-3 py-1.5 text-sm font-medium text-secondary-foreground/80 transition-colors hover:bg-white/10 hover:text-white [&.active]:bg-primary [&.active]:text-primary-foreground"
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <input
            type="search"
            placeholder="Search players, teams…"
            className="hidden h-9 w-56 rounded-sm border border-white/10 bg-white/10 px-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary lg:block"
          />
        </div>
      </div>
      <div className="border-t border-white/5 md:hidden">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-2 py-1.5">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap rounded-sm px-2.5 py-1 text-xs font-medium text-secondary-foreground/80 hover:text-white [&.active]:bg-primary [&.active]:text-primary-foreground"
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
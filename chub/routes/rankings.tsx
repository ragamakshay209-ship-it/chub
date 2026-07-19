import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { rankings, pointsTable, type RankingRow } from "@/lib/cricket-data";

export const Route = createFileRoute("/rankings")({
  head: () => ({
    meta: [
      { title: "ICC Rankings & Points Table — Cricket Hub" },
      {
        name: "description",
        content: "Latest ICC batting, bowling and team rankings across Test, ODI and T20I formats plus the world championship points table.",
      },
      { property: "og:title", content: "ICC Rankings — Cricket Hub" },
      { property: "og:description", content: "Latest ICC batting, bowling and team rankings across all formats." },
    ],
  }),
  component: RankingsPage,
});

const FORMATS = ["test", "odi", "t20"] as const;
type Format = (typeof FORMATS)[number];
const FORMAT_LABELS: Record<Format, string> = { test: "Test", odi: "ODI", t20: "T20I" };

function RankingsPage() {
  const [format, setFormat] = useState<Format>("odi");
  const data = rankings[format];
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="border-b-2 border-primary pb-1.5">
        <h1 className="text-xl font-bold uppercase tracking-wide">ICC Rankings</h1>
      </div>

      <div className="mt-4 inline-flex rounded-sm border border-border bg-card p-0.5 text-sm">
        {FORMATS.map((f) => (
          <button
            key={f}
            onClick={() => setFormat(f)}
            className={`rounded-sm px-4 py-1.5 font-medium transition ${
              format === f ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {FORMAT_LABELS[f]}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <RankingTable title="Batting" rows={data.batting} />
        <RankingTable title="Bowling" rows={data.bowling} />
      </div>

      <section className="mt-10">
        <h2 className="mb-3 border-b-2 border-primary pb-1.5 text-lg font-bold uppercase tracking-wide">
          Points Table
        </h2>
        <div className="overflow-x-auto rounded-md border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2 text-left font-medium">Team</th>
                <th className="px-3 py-2 text-right font-medium">M</th>
                <th className="px-3 py-2 text-right font-medium">W</th>
                <th className="px-3 py-2 text-right font-medium">L</th>
                <th className="px-3 py-2 text-right font-medium">Pts</th>
                <th className="px-3 py-2 text-right font-medium">NRR</th>
              </tr>
            </thead>
            <tbody>
              {pointsTable.map((r) => (
                <tr key={r.team} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">{r.team}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.played}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.won}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.lost}</td>
                  <td className="px-3 py-2 text-right font-semibold tabular-nums">{r.points}</td>
                  <td className={`px-3 py-2 text-right tabular-nums ${r.nrr >= 0 ? "text-emerald-600" : "text-primary"}`}>
                    {r.nrr > 0 ? "+" : ""}{r.nrr.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function RankingTable({ title, rows }: { title: string; rows: RankingRow[] }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="border-b border-border bg-muted px-4 py-2 text-sm font-semibold uppercase tracking-wide">
        {title}
      </div>
      <table className="w-full text-sm">
        <tbody>
          {rows.map((r) => (
            <tr key={r.player} className="border-t border-border first:border-0">
              <td className="w-10 px-3 py-2 text-center text-xs font-semibold text-muted-foreground tabular-nums">
                {r.rank}
              </td>
              <td className="px-3 py-2">
                <div className="font-medium">{r.player}</div>
                <div className="text-xs text-muted-foreground">{r.team}</div>
              </td>
              <td className="px-3 py-2 text-right font-bold tabular-nums text-primary">{r.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
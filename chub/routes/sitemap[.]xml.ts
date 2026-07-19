import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { matches, players } from "@/lib/cricket-data";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticPaths = ["/", "/matches", "/schedule", "/news", "/rankings", "/players"];
        const matchPaths = matches.map((m) => `/matches/${m.id}`);
        const playerPaths = players.map((p) => `/players/${p.id}`);
        const all = [...staticPaths, ...matchPaths, ...playerPaths];
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...all.map((p) => `  <url><loc>${BASE_URL}${p}</loc><changefreq>daily</changefreq></url>`),
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
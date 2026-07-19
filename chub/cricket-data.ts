export type MatchStatus = "live" | "upcoming" | "completed";

export interface Team {
  id: string;
  name: string;
  short: string;
  color: string;
}

export interface Innings {
  teamId: string;
  runs: number;
  wickets: number;
  overs: string;
  runRate: number;
}

export interface Match {
  id: string;
  series: string;
  format: "T20" | "ODI" | "Test";
  status: MatchStatus;
  venue: string;
  city: string;
  startsAt: string;
  teamA: Team;
  teamB: Team;
  inningsA?: Innings;
  inningsB?: Innings;
  result?: string;
  toss?: string;
  commentary?: { over: string; text: string }[];
  currentBatters?: { name: string; runs: number; balls: number; fours: number; sixes: number; onStrike?: boolean }[];
  currentBowler?: { name: string; overs: string; maidens: number; runs: number; wickets: number };
  winProbability?: { a: number; b: number };
}

const TEAMS: Record<string, Team> = {
  IND: { id: "IND", name: "India", short: "IND", color: "#1e40af" },
  AUS: { id: "AUS", name: "Australia", short: "AUS", color: "#f59e0b" },
  ENG: { id: "ENG", name: "England", short: "ENG", color: "#dc2626" },
  PAK: { id: "PAK", name: "Pakistan", short: "PAK", color: "#059669" },
  SA: { id: "SA", name: "South Africa", short: "SA", color: "#065f46" },
  NZ: { id: "NZ", name: "New Zealand", short: "NZ", color: "#111827" },
  SL: { id: "SL", name: "Sri Lanka", short: "SL", color: "#1e3a8a" },
  WI: { id: "WI", name: "West Indies", short: "WI", color: "#7f1d1d" },
  BAN: { id: "BAN", name: "Bangladesh", short: "BAN", color: "#166534" },
  AFG: { id: "AFG", name: "Afghanistan", short: "AFG", color: "#1d4ed8" },
};

export const teams = TEAMS;

export const matches: Match[] = [
  {
    id: "ind-vs-aus-3rd-odi",
    series: "India tour of Australia, 2026",
    format: "ODI",
    status: "live",
    venue: "Sydney Cricket Ground",
    city: "Sydney",
    startsAt: "2026-07-19T09:00:00Z",
    teamA: TEAMS.AUS,
    teamB: TEAMS.IND,
    inningsA: { teamId: "AUS", runs: 284, wickets: 8, overs: "50.0", runRate: 5.68 },
    inningsB: { teamId: "IND", runs: 212, wickets: 4, overs: "38.2", runRate: 5.53 },
    toss: "India won the toss and chose to bowl",
    currentBatters: [
      { name: "Shubman Gill", runs: 88, balls: 74, fours: 9, sixes: 2, onStrike: true },
      { name: "KL Rahul", runs: 42, balls: 51, fours: 3, sixes: 0 },
    ],
    currentBowler: { name: "Pat Cummins", overs: "7.2", maidens: 0, runs: 41, wickets: 1 },
    winProbability: { a: 32, b: 68 },
    commentary: [
      { over: "38.2", text: "FOUR! Gill drives handsomely through the covers, timing at its finest." },
      { over: "38.1", text: "Cummins bangs one in short, Gill pulls, one bounce to the fielder at deep square." },
      { over: "38.0", text: "Start of a new over, Cummins back into the attack." },
      { over: "37.6", text: "Single tucked to fine leg, Rahul rotates the strike." },
      { over: "37.5", text: "Dot ball, beaten outside off." },
      { over: "37.4", text: "SIX! Gill goes downtown, straight into the sightscreen!" },
    ],
  },
  {
    id: "eng-vs-pak-2nd-test",
    series: "Pakistan tour of England, 2026",
    format: "Test",
    status: "live",
    venue: "Lord's",
    city: "London",
    startsAt: "2026-07-18T10:00:00Z",
    teamA: TEAMS.ENG,
    teamB: TEAMS.PAK,
    inningsA: { teamId: "ENG", runs: 412, wickets: 10, overs: "98.4", runRate: 4.18 },
    inningsB: { teamId: "PAK", runs: 168, wickets: 3, overs: "52.0", runRate: 3.23 },
    toss: "England won the toss and chose to bat",
    currentBatters: [
      { name: "Babar Azam", runs: 74, balls: 132, fours: 8, sixes: 0, onStrike: true },
      { name: "Saud Shakeel", runs: 31, balls: 68, fours: 4, sixes: 0 },
    ],
    currentBowler: { name: "James Anderson", overs: "14.0", maidens: 5, runs: 32, wickets: 1 },
    winProbability: { a: 58, b: 12 },
    commentary: [
      { over: "52.0", text: "End of the over, 3 runs from it. Pakistan still 244 behind." },
      { over: "51.5", text: "Anderson curls one back in, defended solidly by Babar." },
    ],
  },
  {
    id: "nz-vs-sa-t20",
    series: "South Africa in New Zealand, 2026",
    format: "T20",
    status: "upcoming",
    venue: "Eden Park",
    city: "Auckland",
    startsAt: "2026-07-20T07:00:00Z",
    teamA: TEAMS.NZ,
    teamB: TEAMS.SA,
  },
  {
    id: "sl-vs-ban-odi",
    series: "Asia Cup Warm-up",
    format: "ODI",
    status: "upcoming",
    venue: "R.Premadasa Stadium",
    city: "Colombo",
    startsAt: "2026-07-21T09:30:00Z",
    teamA: TEAMS.SL,
    teamB: TEAMS.BAN,
  },
  {
    id: "wi-vs-afg-t20",
    series: "Afghanistan tour of West Indies",
    format: "T20",
    status: "upcoming",
    venue: "Kensington Oval",
    city: "Bridgetown",
    startsAt: "2026-07-22T18:30:00Z",
    teamA: TEAMS.WI,
    teamB: TEAMS.AFG,
  },
  {
    id: "ind-vs-eng-completed",
    series: "England tour of India, 2026",
    format: "T20",
    status: "completed",
    venue: "Wankhede Stadium",
    city: "Mumbai",
    startsAt: "2026-07-15T14:00:00Z",
    teamA: TEAMS.IND,
    teamB: TEAMS.ENG,
    inningsA: { teamId: "IND", runs: 198, wickets: 4, overs: "20.0", runRate: 9.9 },
    inningsB: { teamId: "ENG", runs: 174, wickets: 9, overs: "20.0", runRate: 8.7 },
    result: "India won by 24 runs",
  },
  {
    id: "aus-vs-pak-completed",
    series: "Pakistan tour of Australia",
    format: "ODI",
    status: "completed",
    venue: "MCG",
    city: "Melbourne",
    startsAt: "2026-07-14T04:00:00Z",
    teamA: TEAMS.AUS,
    teamB: TEAMS.PAK,
    inningsA: { teamId: "AUS", runs: 312, wickets: 7, overs: "50.0", runRate: 6.24 },
    inningsB: { teamId: "PAK", runs: 268, wickets: 10, overs: "46.4", runRate: 5.74 },
    result: "Australia won by 44 runs",
  },
];

export function getMatch(id: string) {
  return matches.find((m) => m.id === id);
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: "News" | "Analysis" | "Interviews" | "Features";
  author: string;
  publishedAt: string;
  readMins: number;
  image: string;
}

export const news: NewsItem[] = [
  {
    id: "gill-century-sydney",
    title: "Shubman Gill anchors India chase with fluent 88 at the SCG",
    excerpt:
      "The young opener continued his purple patch overseas, weaving a compact innings under grey Sydney skies as India edged closer to a series-levelling win.",
    category: "News",
    author: "Rohan Menon",
    publishedAt: "2026-07-19T11:20:00Z",
    readMins: 4,
    image: "field-1",
  },
  {
    id: "anderson-lords-magic",
    title: "At 43, James Anderson still finds the outside edge at Lord's",
    excerpt:
      "A five-over spell that produced three plays-and-misses and a wicket showed why England keep coming back to their most reliable red-ball weapon.",
    category: "Analysis",
    author: "Hannah Kirke",
    publishedAt: "2026-07-19T09:05:00Z",
    readMins: 6,
    image: "field-2",
  },
  {
    id: "babar-form-return",
    title: "Babar Azam rediscovers rhythm with a patient half-century",
    excerpt:
      "After months of scratchy starts, Pakistan's captain settled into a tempo that felt reassuringly familiar for a Lord's crowd used to seeing the very best.",
    category: "Features",
    author: "Imran Qureshi",
    publishedAt: "2026-07-19T08:14:00Z",
    readMins: 5,
    image: "field-3",
  },
  {
    id: "asia-cup-schedule",
    title: "Asia Cup 2026: full schedule, venues and squads announced",
    excerpt:
      "The tournament returns to Sri Lanka in September with a revamped Super Four format and three neutral venues confirmed for group play.",
    category: "News",
    author: "Cricket Hub Desk",
    publishedAt: "2026-07-18T18:00:00Z",
    readMins: 3,
    image: "field-1",
  },
  {
    id: "smith-retirement-rumours",
    title: "Steve Smith laughs off retirement talk ahead of Ashes summer",
    excerpt:
      "Speaking to reporters in Sydney, the Australian batter said he is 'batting as well as ever' and has no plans of slowing down before the home Ashes.",
    category: "Interviews",
    author: "Alex Whittaker",
    publishedAt: "2026-07-18T14:22:00Z",
    readMins: 4,
    image: "field-2",
  },
  {
    id: "wpl-auction-preview",
    title: "WPL 2027 auction preview: the five names to watch",
    excerpt:
      "From an in-form Australian all-rounder to an uncapped Indian teenager, we look at the players most likely to spark a bidding war.",
    category: "Features",
    author: "Priya Sharma",
    publishedAt: "2026-07-18T09:00:00Z",
    readMins: 7,
    image: "field-3",
  },
];

export interface Player {
  id: string;
  name: string;
  team: string;
  role: "Batter" | "Bowler" | "All-rounder" | "Wicket-keeper";
  battingStyle: string;
  bowlingStyle?: string;
  born: string;
  stats: {
    format: "Test" | "ODI" | "T20I";
    matches: number;
    runs: number;
    average: number;
    strikeRate: number;
    hundreds: number;
    fifties: number;
    wickets?: number;
    economy?: number;
  }[];
}

export const players: Player[] = [
  {
    id: "shubman-gill",
    name: "Shubman Gill",
    team: "India",
    role: "Batter",
    battingStyle: "Right-handed",
    born: "1999-09-08",
    stats: [
      { format: "Test", matches: 28, runs: 1642, average: 36.5, strikeRate: 58.1, hundreds: 4, fifties: 8 },
      { format: "ODI", matches: 52, runs: 2571, average: 61.2, strikeRate: 102.4, hundreds: 7, fifties: 14 },
      { format: "T20I", matches: 21, runs: 578, average: 32.1, strikeRate: 141.2, hundreds: 1, fifties: 3 },
    ],
  },
  {
    id: "babar-azam",
    name: "Babar Azam",
    team: "Pakistan",
    role: "Batter",
    battingStyle: "Right-handed",
    born: "1994-10-15",
    stats: [
      { format: "Test", matches: 54, runs: 4102, average: 47.1, strikeRate: 54.2, hundreds: 9, fifties: 26 },
      { format: "ODI", matches: 121, runs: 5876, average: 56.8, strikeRate: 88.6, hundreds: 19, fifties: 32 },
      { format: "T20I", matches: 118, runs: 4223, average: 41.5, strikeRate: 129.8, hundreds: 3, fifties: 36 },
    ],
  },
  {
    id: "pat-cummins",
    name: "Pat Cummins",
    team: "Australia",
    role: "Bowler",
    battingStyle: "Right-handed",
    bowlingStyle: "Right-arm fast",
    born: "1993-05-08",
    stats: [
      { format: "Test", matches: 66, runs: 1512, average: 21.8, strikeRate: 62.4, hundreds: 0, fifties: 5, wickets: 268, economy: 2.94 },
      { format: "ODI", matches: 88, runs: 512, average: 12.4, strikeRate: 92.1, hundreds: 0, fifties: 0, wickets: 141, economy: 5.42 },
      { format: "T20I", matches: 41, runs: 78, average: 8.6, strikeRate: 112.2, hundreds: 0, fifties: 0, wickets: 52, economy: 8.12 },
    ],
  },
  {
    id: "james-anderson",
    name: "James Anderson",
    team: "England",
    role: "Bowler",
    battingStyle: "Left-handed",
    bowlingStyle: "Right-arm fast-medium",
    born: "1982-07-30",
    stats: [
      { format: "Test", matches: 194, runs: 1358, average: 9.5, strikeRate: 48.1, hundreds: 0, fifties: 1, wickets: 712, economy: 2.79 },
      { format: "ODI", matches: 194, runs: 273, average: 6.8, strikeRate: 65.3, hundreds: 0, fifties: 0, wickets: 269, economy: 4.92 },
      { format: "T20I", matches: 19, runs: 1, average: 0.5, strikeRate: 50, hundreds: 0, fifties: 0, wickets: 18, economy: 7.85 },
    ],
  },
  {
    id: "kane-williamson",
    name: "Kane Williamson",
    team: "New Zealand",
    role: "Batter",
    battingStyle: "Right-handed",
    born: "1990-08-08",
    stats: [
      { format: "Test", matches: 102, runs: 8814, average: 54.9, strikeRate: 51.4, hundreds: 32, fifties: 35 },
      { format: "ODI", matches: 168, runs: 6811, average: 47.8, strikeRate: 82.2, hundreds: 13, fifties: 45 },
      { format: "T20I", matches: 91, runs: 2464, average: 33.4, strikeRate: 124.5, hundreds: 0, fifties: 18 },
    ],
  },
  {
    id: "jasprit-bumrah",
    name: "Jasprit Bumrah",
    team: "India",
    role: "Bowler",
    battingStyle: "Right-handed",
    bowlingStyle: "Right-arm fast",
    born: "1993-12-06",
    stats: [
      { format: "Test", matches: 41, runs: 258, average: 6.5, strikeRate: 42.1, hundreds: 0, fifties: 0, wickets: 178, economy: 2.75 },
      { format: "ODI", matches: 92, runs: 42, average: 3.1, strikeRate: 51.4, hundreds: 0, fifties: 0, wickets: 156, economy: 4.61 },
      { format: "T20I", matches: 82, runs: 12, average: 4.0, strikeRate: 66.7, hundreds: 0, fifties: 0, wickets: 105, economy: 6.28 },
    ],
  },
];

export function getPlayer(id: string) {
  return players.find((p) => p.id === id);
}

export interface RankingRow {
  rank: number;
  player: string;
  team: string;
  rating: number;
}

export const rankings: Record<"test" | "odi" | "t20", { batting: RankingRow[]; bowling: RankingRow[] }> = {
  test: {
    batting: [
      { rank: 1, player: "Kane Williamson", team: "NZ", rating: 887 },
      { rank: 2, player: "Joe Root", team: "ENG", rating: 872 },
      { rank: 3, player: "Steve Smith", team: "AUS", rating: 861 },
      { rank: 4, player: "Marnus Labuschagne", team: "AUS", rating: 812 },
      { rank: 5, player: "Babar Azam", team: "PAK", rating: 798 },
    ],
    bowling: [
      { rank: 1, player: "Pat Cummins", team: "AUS", rating: 902 },
      { rank: 2, player: "Kagiso Rabada", team: "SA", rating: 856 },
      { rank: 3, player: "Jasprit Bumrah", team: "IND", rating: 841 },
      { rank: 4, player: "James Anderson", team: "ENG", rating: 812 },
      { rank: 5, player: "Nathan Lyon", team: "AUS", rating: 794 },
    ],
  },
  odi: {
    batting: [
      { rank: 1, player: "Shubman Gill", team: "IND", rating: 812 },
      { rank: 2, player: "Babar Azam", team: "PAK", rating: 801 },
      { rank: 3, player: "Rassie van der Dussen", team: "SA", rating: 762 },
      { rank: 4, player: "Rohit Sharma", team: "IND", rating: 748 },
      { rank: 5, player: "Quinton de Kock", team: "SA", rating: 721 },
    ],
    bowling: [
      { rank: 1, player: "Jasprit Bumrah", team: "IND", rating: 715 },
      { rank: 2, player: "Josh Hazlewood", team: "AUS", rating: 692 },
      { rank: 3, player: "Trent Boult", team: "NZ", rating: 684 },
      { rank: 4, player: "Rashid Khan", team: "AFG", rating: 671 },
      { rank: 5, player: "Kuldeep Yadav", team: "IND", rating: 662 },
    ],
  },
  t20: {
    batting: [
      { rank: 1, player: "Suryakumar Yadav", team: "IND", rating: 871 },
      { rank: 2, player: "Phil Salt", team: "ENG", rating: 812 },
      { rank: 3, player: "Mohammad Rizwan", team: "PAK", rating: 794 },
      { rank: 4, player: "Aiden Markram", team: "SA", rating: 761 },
      { rank: 5, player: "Travis Head", team: "AUS", rating: 742 },
    ],
    bowling: [
      { rank: 1, player: "Rashid Khan", team: "AFG", rating: 748 },
      { rank: 2, player: "Adil Rashid", team: "ENG", rating: 712 },
      { rank: 3, player: "Wanindu Hasaranga", team: "SL", rating: 698 },
      { rank: 4, player: "Jasprit Bumrah", team: "IND", rating: 682 },
      { rank: 5, player: "Josh Hazlewood", team: "AUS", rating: 665 },
    ],
  },
};

export interface PointsRow {
  team: string;
  played: number;
  won: number;
  lost: number;
  nr: number;
  points: number;
  nrr: number;
}

export const pointsTable: PointsRow[] = [
  { team: "India", played: 6, won: 5, lost: 1, nr: 0, points: 10, nrr: 1.42 },
  { team: "Australia", played: 6, won: 4, lost: 2, nr: 0, points: 8, nrr: 0.88 },
  { team: "South Africa", played: 6, won: 4, lost: 2, nr: 0, points: 8, nrr: 0.51 },
  { team: "England", played: 6, won: 3, lost: 3, nr: 0, points: 6, nrr: 0.12 },
  { team: "New Zealand", played: 6, won: 3, lost: 3, nr: 0, points: 6, nrr: -0.08 },
  { team: "Pakistan", played: 6, won: 2, lost: 4, nr: 0, points: 4, nrr: -0.34 },
  { team: "Sri Lanka", played: 6, won: 2, lost: 4, nr: 0, points: 4, nrr: -0.71 },
  { team: "Bangladesh", played: 6, won: 1, lost: 5, nr: 0, points: 2, nrr: -1.62 },
];

export function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
}

export function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}
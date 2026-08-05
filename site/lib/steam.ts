/**
 * Steam integration for Stellaris (appid 281990).
 *
 * Both endpoints are public and key-less. Every fetch degrades to a cached
 * snapshot instead of throwing, so a Steam outage (or an egress policy that
 * blocks steampowered.com, which is the case in some build environments)
 * downgrades the page to "last known good" rather than breaking it.
 */

export const STELLARIS_APPID = 281990;

const STEAM_TIMEOUT_MS = 6000;

export type PlayerStats = {
  current: number;
  peak24h: number;
  avg30d: number;
  allTimePeak: number;
  hubFollowers: number;
  live: boolean;
  fetchedAt: string;
};

export type NewsItem = {
  id: string;
  title: string;
  url: string;
  author: string;
  summary: string;
  date: string;
  tag: string;
};

/**
 * Snapshot taken from public Steam trackers on 2026-07-30. Used whenever the
 * live call fails; `live: false` tells the UI to label it as cached.
 */
const STATS_SNAPSHOT: Omit<PlayerStats, "fetchedAt"> = {
  current: 16571,
  peak24h: 28940,
  avg30d: 25614,
  allTimePeak: 68510,
  hubFollowers: 537180,
  live: false,
};

const NEWS_SNAPSHOT: NewsItem[] = [
  {
    id: "snapshot-nomads",
    title: "Stellaris: Nomads — Arkschiffe verlassen den Hafen",
    url: "https://www.paradoxinteractive.com/games/stellaris/news",
    author: "Paradox Interactive",
    summary:
      "Die Nomads-Erweiterung bringt das voll ausbaubare Arkschiff, interstellare Handelsrouten und ein Vertragssystem, über das Reiche Gunst, Ressourcen und Einfluss verdienen.",
    date: "2026-06-15",
    tag: "Expansion",
  },
  {
    id: "snapshot-pegasus",
    title: "Update 4.4 'Pegasus' — kostenlos für alle",
    url: "https://www.paradoxinteractive.com/games/stellaris/news",
    author: "Paradox Development Studio",
    summary:
      "Kriegen mitten im Verlauf beitreten und sie verlassen, deutlich überarbeitete Job-Systeme und Job-Auswahl, ein neu gebautes Situationsprotokoll-UI sowie spürbare Performance-Verbesserungen.",
    date: "2026-06-15",
    tag: "Patch",
  },
  {
    id: "snapshot-anniversary",
    title: "10 Jahre Stellaris: drei DLCs gehen an alle Spieler:innen",
    url: "https://www.paradoxinteractive.com/games/stellaris/anniversary",
    author: "Paradox Interactive",
    summary:
      "Zum zehnten Jubiläum erhalten alle Besitzer:innen von Stellaris Utopia, Synthetic Dawn und das Humanoids Species Pack dauerhaft kostenlos.",
    date: "2026-05-09",
    tag: "Community",
  },
  {
    id: "snapshot-season10",
    title: "Season 10 Roadmap: Cygnus, Corona Borealis und Willpower",
    url: "https://www.paradoxinteractive.com/games/stellaris/add-ons/stellaris-season-10",
    author: "Paradox Interactive",
    summary:
      "Der Expansion Pass schaltet die komplette 2026er Roadmap frei: Patch 4.5 'Cygnus', danach 4.6 'Corona Borealis' mit der Willpower-Erweiterung und zwei Scenario Packs.",
    date: "2026-04-22",
    tag: "Roadmap",
  },
];

const withTimeout = async (url: string): Promise<Response> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), STEAM_TIMEOUT_MS);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "ascendancy-network/1.0 (community site)" },
      next: { revalidate: 300 },
    });
  } finally {
    clearTimeout(timer);
  }
};

export async function fetchPlayerStats(): Promise<PlayerStats> {
  const fetchedAt = new Date().toISOString();
  try {
    const res = await withTimeout(
      `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${STELLARIS_APPID}`,
    );
    if (!res.ok) throw new Error(`steam responded ${res.status}`);
    const json = (await res.json()) as { response?: { player_count?: number; result?: number } };
    const current = json.response?.player_count;
    if (typeof current !== "number" || current <= 0) throw new Error("no player_count in response");

    return {
      ...STATS_SNAPSHOT,
      current,
      // only the concurrent figure is live; the rest stays snapshot-sourced
      peak24h: Math.max(STATS_SNAPSHOT.peak24h, current),
      live: true,
      fetchedAt,
    };
  } catch {
    return { ...STATS_SNAPSHOT, fetchedAt };
  }
}

const stripBBCode = (input: string) =>
  input
    .replace(/\[\/?[^\]]+\]/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&\w+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const classify = (title: string): string => {
  const lower = title.toLowerCase();
  if (/dev diary|entwicklertagebuch/.test(lower)) return "Dev Diary";
  if (/patch|hotfix|update|\d+\.\d+/.test(lower)) return "Patch";
  if (/expansion|dlc|pack|season/.test(lower)) return "Expansion";
  if (/sale|angebot|free|kostenlos/.test(lower)) return "Angebot";
  return "News";
};

export async function fetchNews(limit = 8): Promise<{ items: NewsItem[]; live: boolean }> {
  try {
    const res = await withTimeout(
      `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${STELLARIS_APPID}&count=${limit}&maxlength=420&format=json`,
    );
    if (!res.ok) throw new Error(`steam responded ${res.status}`);
    const json = (await res.json()) as {
      appnews?: {
        newsitems?: {
          gid: string;
          title: string;
          url: string;
          author: string;
          contents: string;
          date: number;
        }[];
      };
    };
    const raw = json.appnews?.newsitems ?? [];
    if (!raw.length) throw new Error("empty news payload");

    return {
      items: raw.slice(0, limit).map((item) => ({
        id: item.gid,
        title: item.title,
        url: item.url,
        author: item.author || "Paradox Interactive",
        summary: stripBBCode(item.contents).slice(0, 320),
        date: new Date(item.date * 1000).toISOString().slice(0, 10),
        tag: classify(item.title),
      })),
      live: true,
    };
  } catch {
    return { items: NEWS_SNAPSHOT.slice(0, limit), live: false };
  }
}

export const formatCount = (value: number) =>
  new Intl.NumberFormat("de-DE").format(Math.round(value));

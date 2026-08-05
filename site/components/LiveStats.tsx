import { fetchPlayerStats, formatCount } from "@/lib/steam";

function Metric({
  label,
  value,
  suffix,
  note,
}: {
  label: string;
  value: string;
  suffix?: string;
  note: string;
}) {
  return (
    <div className="relative px-6 py-7">
      <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-ghost">{label}</p>
      <p className="mt-3 flex items-baseline gap-1.5">
        <span className="stat-value text-4xl sm:text-[2.6rem]">{value}</span>
        {suffix && <span className="font-display text-base text-ion/70">{suffix}</span>}
      </p>
      <p className="mt-2.5 text-[0.82rem] leading-snug text-ghost/80">{note}</p>
    </div>
  );
}

/**
 * Server component: pulls the live concurrent player count at request time and
 * falls back to the cached snapshot when Steam is unreachable.
 */
export default async function LiveStats() {
  const stats = await fetchPlayerStats();

  return (
    <div className="hud-frame panel-cut relative overflow-hidden">
      <div className="scanline" />
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ion/12 px-6 py-3.5">
        <p className="label-tag">// Galaxie-Telemetrie · Stellaris</p>
        <span className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-widest">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              stats.live ? "bg-bio shadow-[0_0_8px_#4ade80]" : "bg-solar shadow-[0_0_8px_#ffb547]"
            }`}
          />
          <span className={stats.live ? "text-bio" : "text-solar"}>
            {stats.live ? "Live über Steam" : "Zwischengespeichert"}
          </span>
        </span>
      </div>

      <div className="grid divide-y divide-ion/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
        <Metric
          label="Gerade im Spiel"
          value={formatCount(stats.current)}
          note={stats.live ? "Direkt aus der Steam-Web-API" : "Letzter bekannter Messwert"}
        />
        <Metric
          label="Ø 30 Tage"
          value={formatCount(stats.avg30d)}
          note="Schwankung im letzten Monat nur ±14,7 %"
        />
        <Metric
          label="Allzeit-Rekord"
          value={formatCount(stats.allTimePeak)}
          note="Gleichzeitige Spieler:innen auf Steam"
        />
        <Metric
          label="Community-Hub"
          value={formatCount(stats.hubFollowers / 1000)}
          suffix="Tsd."
          note="Follower im Steam-Community-Hub"
        />
      </div>

      <p className="border-t border-ion/10 px-6 py-3 font-mono text-[0.64rem] text-ghost/60">
        Stand {new Date(stats.fetchedAt).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" })} · Quelle: Steam Web API &amp; öffentliche Steam-Charts
      </p>
    </div>
  );
}

import Link from "next/link";
import Hero from "@/components/Hero";
import LiveStats from "@/components/LiveStats";
import { SectionHeading, Panel, TierBadge, AccessBadge, Trend } from "@/components/ui";
import { CODEX, FEATURED_BUILDS, SEED_POSTS, CHANNELS, EVENTS } from "@/lib/content";
import { TIERS } from "@/lib/tiers";
import { fetchNews } from "@/lib/steam";
import { ART } from "@/lib/art";

const PILLARS = [
  {
    title: "Empire Forge",
    href: "/forge",
    blurb:
      "Ethiken, Zivics, Ursprünge und Eigenschaften mit den echten Punktkosten und Ausschlussregeln. Der Baukasten sagt dir sofort, warum eine Kombination nicht startet.",
    icon: (
      <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 0v20M3 7l9 5 9-5" />
    ),
  },
  {
    title: "Meta-Codex",
    href: "/codex",
    blurb:
      "Tierlisten, die von der Community gepflegt und pro Patch neu bewertet werden — mit Begründung statt Bauchgefühl, inklusive Trendrichtung.",
    icon: <path d="M4 19V5a2 2 0 0 1 2-2h11l3 3v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM8 8h8M8 12h8M8 16h5" />,
  },
  {
    title: "Holo-Net",
    href: "/holonet",
    blurb:
      "Sechs Kanäle vom Meta-Streit bis zur Einsteiger-Akademie. Moderiert nach einer einfachen Regel: niemand wird für eine Frage ausgelacht.",
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />,
  },
  {
    title: "Transmissionen",
    href: "/transmissions",
    blurb:
      "Patch-Radar, Season-Roadmap und Community-Termine an einem Ort. Live aus der Steam-News-API, eingeordnet statt nur weitergereicht.",
    icon: <path d="M12 20v-8M8 20v-4M16 20v-12M4 20V4h16v16" />,
  },
];

export default async function HomePage() {
  const { items: news, live } = await fetchNews(3);
  const topCodex = CODEX.filter((entry) => entry.tier === "S").slice(0, 5);
  const topPosts = SEED_POSTS.slice(0, 3);

  return (
    <>
      <Hero />

      {/* ---------------------------------------------------------- telemetry */}
      <section className="relative mx-auto -mt-8 max-w-7xl px-5 sm:px-8">
        <LiveStats />
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-ghost">
          Stellaris läuft seit 2016 — und die Kurve ist nicht abgeflacht, sie ist{" "}
          <strong className="text-chrome">flach geblieben</strong>. Genau das macht diese
          Community interessant: keine Hype-Welle, sondern zehn Jahre Leute, die immer
          noch dasselbe Spiel auseinandernehmen.
        </p>
      </section>

      {/* ------------------------------------------------------------ pillars */}
      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Was du hier bekommst"
          title={<>Vier Systeme, ein Kommandostand</>}
          lead="Alles, was beim Spielen wirklich hilft, ist kostenlos. Bezahlt wird für Tiefe und Reichweite — nie für Wissen."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => (
            <Link key={pillar.title} href={pillar.href} className="group">
              <Panel
                ticks
                className="h-full p-7 transition-all duration-300 group-hover:border-ion/45 group-hover:bg-ion/[0.06]"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-ion/30 bg-ion/10 text-ion transition-colors group-hover:bg-ion/20">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {pillar.icon}
                  </svg>
                </span>
                <p className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ghost/60">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{pillar.title}</h3>
                <p className="mt-3.5 text-[0.92rem] leading-relaxed text-ghost">{pillar.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-widest text-ion opacity-0 transition-opacity group-hover:opacity-100">
                  Öffnen
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Panel>
            </Link>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------- forge */}
      <section className="relative mx-auto mt-32 max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <SectionHeading
              kicker="Empire Forge"
              title={<>Der Baukasten kennt<br />die Regeln besser als du.</>}
              lead="Über 100 Ethiken, Zivics, Ursprünge und Eigenschaften mit echten Punktkosten. Jede unmögliche Kombination wird sofort erklärt — kein Alt-Tab ins Wiki, kein Neustart in Minute 40."
            />
            <ul className="mt-9 space-y-4">
              {[
                "Live-Validierung gegen das komplette Regelwerk von Patch 4.4",
                "Transparenter Meta-Score aus Wirtschaft, Forschung, Militär und Skalierung",
                "Jeder Build wird zu einem Link — teilbar in Discord, Reddit oder im Holo-Net",
                "Drei Speicherplätze kostenlos, unbegrenzt ab Ascended",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-ion shadow-[0_0_8px_#35e6ff]" />
                  <span className="text-[0.97rem] leading-relaxed text-chrome/90">{line}</span>
                </li>
              ))}
            </ul>
            <Link href="/forge" className="btn-primary mt-10">
              Forge öffnen
            </Link>
          </div>

          <Panel ticks className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-ion/12 px-5 py-3">
              <p className="label-tag">// Ausgewählte Imperien</p>
              <span className="font-mono text-[0.62rem] text-ghost">Patch 4.4</span>
            </div>
            <div className="divide-y divide-ion/8">
              {FEATURED_BUILDS.slice(0, 4).map((build) => (
                <Link
                  key={build.id}
                  href={`/forge?build=${build.id}`}
                  className="group block px-5 py-4 transition-colors hover:bg-ion/[0.05]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="truncate font-display text-[0.98rem] font-bold text-white transition-colors group-hover:text-ion">
                        {build.title}
                      </p>
                      <p className="mt-1 truncate font-mono text-[0.68rem] uppercase tracking-wider text-ghost">
                        {build.playstyle} · {build.difficulty}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-sm font-bold text-ion">▲ {build.upvotes}</p>
                      <p className="font-mono text-[0.62rem] text-ghost">{build.comments} Antworten</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <Link
              href="/forge"
              className="block border-t border-ion/12 px-5 py-3.5 text-center font-mono text-[0.68rem] uppercase tracking-widest text-ion transition-colors hover:bg-ion/[0.07]"
            >
              Alle Imperien ansehen
            </Link>
          </Panel>
        </div>
      </section>

      {/* -------------------------------------------------------------- codex */}
      <section className="mx-auto mt-32 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            kicker="Meta-Codex"
            title="Was gerade wirklich stark ist"
            lead="Community-Bewertungen mit Begründung und Trend — nicht nur eine Buchstabensuppe."
          />
          <Link href="/codex" className="btn-ghost">
            Kompletter Codex
          </Link>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {topCodex.map((entry) => (
            <Panel key={entry.id} className="p-6">
              <div className="flex items-start gap-4">
                <TierBadge tier={entry.tier} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-bold leading-snug text-white">
                      {entry.name}
                    </h3>
                    <Trend direction={entry.trend} />
                  </div>
                  <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ghost">
                    {entry.category} · {entry.votes.toLocaleString("de-DE")} Stimmen
                  </p>
                  <p className="mt-3.5 text-[0.9rem] leading-relaxed text-ghost">{entry.verdict}</p>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ holonet */}
      <section className="nebula relative mt-32 overflow-hidden py-24">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-[0.22]"
          style={{ backgroundImage: `url(${ART.councilChamber})` }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(to bottom, #03050c 0%, rgba(3,5,12,0.72) 30%, rgba(3,5,12,0.72) 70%, #03050c 100%)",
          }}
          aria-hidden
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Holo-Net"
            title="Ein Ort, an dem Fragen nicht peinlich sind"
            lead="Sechs Kanäle, eine Hausregel: Meta-Debatten dürfen hart sein, der Umgang mit Neulingen nicht. Die Akademie ist bewusst gleichberechtigt neben der Meta-Analyse platziert."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.35fr]">
            <div className="space-y-3">
              {CHANNELS.map((channel) => (
                <Link
                  key={channel.id}
                  href={`/holonet?channel=${channel.id}`}
                  className="panel panel-cut group flex items-center gap-4 px-5 py-4 transition-all hover:border-ion/40 hover:bg-ion/[0.06]"
                >
                  <span
                    className="h-8 w-1"
                    style={{ background: channel.accent, boxShadow: `0 0 12px ${channel.accent}` }}
                  />
                  <div className="min-w-0">
                    <p className="font-display text-[0.95rem] font-bold text-white">{channel.name}</p>
                    <p className="truncate text-[0.85rem] text-ghost">{channel.blurb}</p>
                  </div>
                  <svg
                    className="ml-auto shrink-0 text-ghost transition-all group-hover:translate-x-1 group-hover:text-ion"
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              ))}
            </div>

            <div className="space-y-4">
              {topPosts.map((post) => (
                <Panel key={post.id} ticks className="p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    {post.pinned && (
                      <span className="border border-solar/45 bg-solar/12 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-solar">
                        Angeheftet
                      </span>
                    )}
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ion">
                      {CHANNELS.find((channel) => channel.id === post.channel)?.name}
                    </span>
                    <span className="font-mono text-[0.62rem] text-ghost">
                      {new Date(post.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "short" })}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-[0.92rem] leading-relaxed text-ghost">
                    {post.body}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-ion/10 pt-3.5">
                    <span className="font-mono text-[0.7rem] text-chrome">{post.author}</span>
                    <AccessBadge tier={post.authorTier} />
                    <span className="ml-auto font-mono text-[0.7rem] text-ghost">
                      ▲ {post.upvotes} · {post.replies} Antworten
                    </span>
                  </div>
                </Panel>
              ))}
              <Link href="/holonet" className="btn-ghost w-full">
                Alle Übertragungen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- transmissions */}
      <section className="mx-auto mt-8 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            kicker="Transmissionen"
            title="Neues aus der Galaxie"
            lead={
              live
                ? "Direkt aus der offiziellen Steam-News-API, für die Community eingeordnet."
                : "Aktueller Stand aus dem Zwischenspeicher — Live-Abruf war beim Rendern nicht erreichbar."
            }
          />
          <Link href="/transmissions" className="btn-ghost">
            Alle News &amp; Termine
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {news.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Panel className="flex h-full flex-col p-6 transition-all group-hover:border-ion/40">
                <div className="flex items-center gap-3">
                  <span className="border border-ion/35 bg-ion/10 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-ion">
                    {item.tag}
                  </span>
                  <span className="font-mono text-[0.64rem] text-ghost">
                    {new Date(item.date).toLocaleDateString("de-DE", { dateStyle: "medium" })}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-ion">
                  {item.title}
                </h3>
                <p className="mt-3 line-clamp-4 flex-1 text-[0.9rem] leading-relaxed text-ghost">
                  {item.summary}
                </p>
                <p className="mt-5 font-mono text-[0.64rem] uppercase tracking-widest text-ghost/70">
                  {item.author}
                </p>
              </Panel>
            </a>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ events */}
      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <Panel ticks className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ion/12 px-6 py-4">
            <p className="label-tag">// Nächste Community-Termine</p>
            <Link href="/transmissions#events" className="font-mono text-[0.68rem] uppercase tracking-widest text-ion">
              Kalender
            </Link>
          </div>
          <div className="grid divide-y divide-ion/8 md:grid-cols-2 md:divide-x xl:grid-cols-4 xl:divide-y-0">
            {EVENTS.map((event) => (
              <div key={event.id} className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-warp">
                    {event.kind}
                  </span>
                  <span className="font-mono text-[0.64rem] text-ghost">{event.slots}</span>
                </div>
                <p className="mt-3 font-display text-base font-bold leading-snug text-white">
                  {event.title}
                </p>
                <p className="mt-2 font-mono text-[0.7rem] text-ion">
                  {new Date(event.date).toLocaleDateString("de-DE", { day: "2-digit", month: "long" })} · {event.time}
                </p>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-ghost">{event.blurb}</p>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      {/* ------------------------------------------------------------- tiers */}
      <section className="mx-auto mt-32 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          kicker="Zugangsstufen"
          title="Kostenlos ist hier kein Köder"
          lead="Die Forge, der Codex, das Holo-Net und alle Live-Daten bleiben dauerhaft frei. Bezahlt wird für Speicher, Analyse und Gildenwerkzeuge — für Dinge, die Serverkosten verursachen, nicht für Spielwissen."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {TIERS.map((tier) => (
            // badge sits on the wrapper so the Panel's clip-path cannot cut it
            <div key={tier.id} className={`relative ${tier.highlight ? "lg:-mt-4 lg:mb-4" : ""}`}>
              {tier.highlight && (
                <span className="absolute -top-3 left-8 z-10 border border-warp/50 bg-void px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-warp">
                  Beliebteste Wahl
                </span>
              )}
              <Panel
                ticks={tier.highlight}
                className={`flex h-full flex-col p-8 ${
                  tier.highlight ? "border-warp/45 bg-warp/[0.055]" : ""
                }`}
              >
              <h3 className="font-display text-xl font-black tracking-wide" style={{ color: tier.accent }}>
                {tier.name}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ghost">{tier.tagline}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="stat-value text-4xl">{tier.price}</span>
              </p>
              <p className="mt-1 font-mono text-[0.64rem] uppercase tracking-widest text-ghost">
                {tier.priceNote}
              </p>

              <ul className="mt-7 flex-1 space-y-2.5">
                {tier.perks.slice(0, 7).map((perk) => (
                  <li key={perk.label} className="flex items-start gap-3">
                    {perk.included ? (
                      <svg className="mt-[3px] shrink-0 text-bio" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="mt-[3px] shrink-0 text-ghost/35" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    )}
                    <span className={`text-[0.88rem] leading-snug ${perk.included ? "text-chrome/90" : "text-ghost/45 line-through"}`}>
                      {perk.label}
                    </span>
                  </li>
                ))}
              </ul>

              <Link href="/access" className={`mt-8 ${tier.highlight ? "btn-primary" : "btn-ghost"} w-full`}>
                {tier.cta}
              </Link>
              </Panel>
            </div>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------------- CTA */}
      <section className="mx-auto mt-32 max-w-7xl px-5 sm:px-8">
        <Panel ticks className="nebula relative overflow-hidden px-8 py-20 text-center sm:px-16">
          <div className="scanline" />
          <div className="relative">
            <p className="label-tag">// Aufnahmeprotokoll</p>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-black leading-[1.1] text-white sm:text-5xl">
              Zehn Jahre Galaxie.
              <br />
              <span className="bg-gradient-to-r from-ion to-warp bg-clip-text text-transparent">
                Zeit für ein Zuhause.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-chrome/85">
              Kein Konto nötig, um loszulegen. Öffne die Forge, bau ein Imperium, teile den
              Link. Wenn es dir taugt, bleibst du.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/forge" className="btn-primary">
                Jetzt Imperium bauen
              </Link>
              <Link href="/access" className="btn-ghost">
                Stufen vergleichen
              </Link>
            </div>
          </div>
        </Panel>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { SectionHeading, Panel } from "@/components/ui";
import { fetchNews } from "@/lib/steam";
import { ROADMAP, EVENTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Transmissionen",
  description:
    "Live-News aus der Steam-API, der Season-10-Patchradar und alle Community-Termine für Stellaris an einem Ort.",
};

export const revalidate = 900;

const STATUS_STYLE = {
  shipped: { label: "Ausgeliefert", className: "border-bio/45 bg-bio/10 text-bio" },
  current: { label: "Aktuell", className: "border-ion/50 bg-ion/12 text-ion" },
  planned: { label: "Geplant", className: "border-warp/45 bg-warp/10 text-warp" },
} as const;

export default async function TransmissionsPage() {
  const { items, live } = await fetchNews(8);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8">
      <SectionHeading
        kicker="Transmissionen"
        title="Alles, was sich bewegt"
        lead="Offizielle Meldungen direkt aus der Steam-News-API, dazu der Patch-Radar für Season 10 und die Termine der Community."
      />

      <div className="mt-10 flex items-center gap-2.5">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            live ? "bg-bio shadow-[0_0_8px_#4ade80]" : "bg-solar shadow-[0_0_8px_#ffb547]"
          }`}
        />
        <span className={`font-mono text-[0.68rem] uppercase tracking-widest ${live ? "text-bio" : "text-solar"}`}>
          {live ? "Live aus der Steam-News-API" : "Zwischenspeicher — Steam war beim Rendern nicht erreichbar"}
        </span>
      </div>

      {/* --------------------------------------------------------------- news */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {items.map((item, index) => (
          <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="group">
            <Panel
              ticks={index === 0}
              className={`flex h-full flex-col p-6 transition-all group-hover:border-ion/45 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-ion/35 bg-ion/10 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-ion">
                  {item.tag}
                </span>
                <span className="font-mono text-[0.64rem] text-ghost">
                  {new Date(item.date).toLocaleDateString("de-DE", { dateStyle: "long" })}
                </span>
                <span className="font-mono text-[0.64rem] text-ghost/60">{item.author}</span>
              </div>
              <h2
                className={`mt-4 font-display font-bold leading-snug text-white transition-colors group-hover:text-ion ${
                  index === 0 ? "text-2xl" : "text-lg"
                }`}
              >
                {item.title}
              </h2>
              <p className="mt-3 flex-1 text-[0.93rem] leading-relaxed text-ghost">{item.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-widest text-ion">
                Original lesen
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </Panel>
          </a>
        ))}
      </div>

      {/* ------------------------------------------------------------ roadmap */}
      <section className="mt-28">
        <SectionHeading
          kicker="Patch-Radar"
          title="Season 10 im Überblick"
          lead="Wo Stellaris gerade steht und was als Nächstes kommt. Ascended-Mitglieder bekommen eine Mail, sobald ein Patch einen ihrer gespeicherten Builds betrifft."
        />

        <div className="mt-12 relative">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-ion/50 via-warp/40 to-transparent md:left-1/2" aria-hidden />
          <div className="space-y-6">
            {ROADMAP.map((entry, index) => {
              const status = STATUS_STYLE[entry.status];
              return (
                <div
                  key={entry.version}
                  className={`relative pl-12 md:w-1/2 md:pl-0 ${
                    index % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"
                  }`}
                >
                  <span
                    className={`absolute left-2 top-6 h-3.5 w-3.5 rotate-45 border-2 md:left-auto ${
                      index % 2 === 0 ? "md:-right-[7px]" : "md:-left-[7px]"
                    } ${
                      entry.status === "current"
                        ? "animate-flicker border-ion bg-ion"
                        : entry.status === "shipped"
                          ? "border-bio bg-bio/40"
                          : "border-warp bg-void"
                    }`}
                    aria-hidden
                  />
                  <Panel ticks={entry.status === "current"} className="p-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-xl font-black text-white">{entry.version}</span>
                      <span className="font-display text-sm uppercase tracking-[0.16em] text-ion">
                        „{entry.codename}“
                      </span>
                      <span className={`ml-auto border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] ${status.className}`}>
                        {status.label}
                      </span>
                    </div>
                    <p className="mt-2.5 font-display text-base font-bold text-chrome">{entry.title}</p>
                    <p className="mt-1 font-mono text-[0.66rem] uppercase tracking-widest text-ghost">
                      {entry.window}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {entry.notes.map((note) => (
                        <li key={note} className="flex items-start gap-3">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-ion" />
                          <span className="text-[0.88rem] leading-relaxed text-ghost">{note}</span>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- events */}
      <section id="events" className="mt-28 scroll-mt-24">
        <SectionHeading
          kicker="Community-Kalender"
          title="Termine, bei denen du mitmachen kannst"
          lead="Turniere, offene Koop-Nächte, Live-Werkstätten und Sprechstunden. Teilnahme kostet nichts — Turnierleitung und Brackets sind Custodian-Werkzeuge."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {EVENTS.map((event) => (
            <Panel key={event.id} className="flex gap-5 p-6">
              <div className="shrink-0 border border-ion/25 bg-ion/[0.07] px-4 py-3 text-center">
                <p className="font-display text-2xl font-black leading-none text-white">
                  {new Date(event.date).toLocaleDateString("de-DE", { day: "2-digit" })}
                </p>
                <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-widest text-ion">
                  {new Date(event.date).toLocaleDateString("de-DE", { month: "short" })}
                </p>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-warp">
                    {event.kind}
                  </span>
                  <span className="font-mono text-[0.64rem] text-ghost">{event.time}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold leading-snug text-white">
                  {event.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ghost">{event.blurb}</p>
                <p className="mt-3 font-mono text-[0.66rem] uppercase tracking-wider text-ghost/70">
                  {event.host} · {event.slots}
                </p>
              </div>
            </Panel>
          ))}
        </div>
      </section>
    </div>
  );
}

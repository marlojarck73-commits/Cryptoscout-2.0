"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CodexEntry } from "@/lib/content";
import { Panel, TierBadge, Trend, LockNotice } from "@/components/ui";
import { useSession } from "@/components/SessionProvider";
import { hasAtLeast } from "@/lib/tiers";

const CATEGORIES = ["Alle", "Ursprung", "Zivik", "Aufstieg", "Strategie"] as const;
const TIERS = ["Alle", "S", "A", "B", "C"] as const;

export default function CodexClient({ entries }: { entries: CodexEntry[] }) {
  const { session } = useSession();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Alle");
  const [tier, setTier] = useState<(typeof TIERS)[number]>("Alle");
  const [query, setQuery] = useState("");
  const [voted, setVoted] = useState<Record<string, boolean>>({});

  const canSeeHistory = hasAtLeast(session?.tier ?? "citizen", "ascended");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (category !== "Alle" && entry.category !== category) return false;
      if (tier !== "Alle" && entry.tier !== tier) return false;
      if (needle && !`${entry.name} ${entry.verdict}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [entries, category, tier, query]);

  return (
    <div className="mt-12">
      {/* ------------------------------------------------------------ filter */}
      <Panel className="flex flex-wrap items-center gap-x-8 gap-y-5 px-5 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="label-tag mr-1">Kategorie</span>
          {CATEGORIES.map((entry) => (
            <button
              key={entry}
              onClick={() => setCategory(entry)}
              className={`border px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-wider transition-all ${
                category === entry
                  ? "border-ion bg-ion/15 text-white"
                  : "border-ion/15 text-ghost hover:border-ion/40 hover:text-chrome"
              }`}
            >
              {entry}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="label-tag mr-1">Tier</span>
          {TIERS.map((entry) => (
            <button
              key={entry}
              onClick={() => setTier(entry)}
              className={`border px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-wider transition-all ${
                tier === entry
                  ? "border-ion bg-ion/15 text-white"
                  : "border-ion/15 text-ghost hover:border-ion/40 hover:text-chrome"
              }`}
            >
              {entry}
            </button>
          ))}
        </div>

        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Codex durchsuchen…"
          className="ml-auto min-w-56 flex-1 border border-ion/20 bg-abyss/60 px-4 py-2 font-mono text-[0.78rem] text-white outline-none transition-colors placeholder:text-ghost/45 focus:border-ion"
        />
      </Panel>

      {!canSeeHistory && (
        <div className="mt-5">
          <LockNotice
            action={
              <Link href="/access" className="btn-ghost shrink-0 !py-2.5 !text-[0.7rem]">
                Ascended ansehen
              </Link>
            }
          >
            Der komplette Codex ist frei — inklusive aller Wertungen und Begründungen. Ab{" "}
            <strong className="text-warp">Ascended</strong> siehst du zusätzlich den{" "}
            <strong className="text-chrome">Verlauf über Patches hinweg</strong>: wann etwas
            gestiegen oder gefallen ist und warum.
          </LockNotice>
        </div>
      )}

      {/* ------------------------------------------------------------ result */}
      <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-widest text-ghost">
        {filtered.length} von {entries.length} Einträgen
      </p>

      <div className="mt-4 space-y-3">
        {filtered.map((entry) => (
          <Panel key={entry.id} className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <TierBadge tier={entry.tier} />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <h3 className="font-display text-lg font-bold text-white">{entry.name}</h3>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ion">
                    {entry.category}
                  </span>
                  <Trend direction={entry.trend} />
                  <span className="font-mono text-[0.62rem] text-ghost">Patch {entry.patch}</span>
                </div>

                <p className="mt-3 text-[0.94rem] leading-relaxed text-ghost">{entry.verdict}</p>

                {canSeeHistory && (
                  <div className="mt-4 border-l-2 border-warp/40 pl-4">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-warp">
                      Verlauf · Ascended
                    </p>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ghost/85">
                      {entry.trend === "up"
                        ? `Seit dem letzten Patch aufgewertet — ${entry.name} profitiert direkt vom 4.4-Rework.`
                        : entry.trend === "down"
                          ? `In 4.4 abgewertet: das Job-Rework hat den Vorsprung von ${entry.name} messbar verkleinert.`
                          : `Wertung seit mehreren Patches unverändert. ${entry.name} ist mechanisch stabil.`}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                <button
                  onClick={() => setVoted((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }))}
                  className={`flex items-center gap-2 border px-3 py-2 font-mono text-[0.7rem] transition-all ${
                    voted[entry.id]
                      ? "border-bio/50 bg-bio/12 text-bio"
                      : "border-ion/20 text-ghost hover:border-ion/45 hover:text-ion"
                  }`}
                  aria-pressed={!!voted[entry.id]}
                >
                  ▲ {(entry.votes + (voted[entry.id] ? 1 : 0)).toLocaleString("de-DE")}
                </button>
                <span className="font-mono text-[0.6rem] uppercase tracking-wider text-ghost/60">
                  Stimmen
                </span>
              </div>
            </div>
          </Panel>
        ))}

        {filtered.length === 0 && (
          <Panel className="px-6 py-14 text-center">
            <p className="font-display text-lg text-chrome">Nichts gefunden.</p>
            <p className="mt-2 text-sm text-ghost">
              Andere Filter probieren — oder den Eintrag im Holo-Net vorschlagen.
            </p>
          </Panel>
        )}
      </div>
    </div>
  );
}

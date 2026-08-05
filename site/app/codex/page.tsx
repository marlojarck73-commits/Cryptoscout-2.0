import type { Metadata } from "next";
import Link from "next/link";
import CodexClient from "@/components/CodexClient";
import { SectionHeading, Panel } from "@/components/ui";
import { CODEX } from "@/lib/content";
import { RULESET_PATCH } from "@/lib/stellaris";

export const metadata: Metadata = {
  title: "Meta-Codex",
  description:
    "Community-kuratierte Tierlisten für Stellaris-Ursprünge, Zivics, Aufstiegsrouten und Strategien — mit Begründung, Trend und Patch-Bezug.",
};

export default function CodexPage() {
  const counts = {
    S: CODEX.filter((entry) => entry.tier === "S").length,
    A: CODEX.filter((entry) => entry.tier === "A").length,
    total: CODEX.length,
    votes: CODEX.reduce((sum, entry) => sum + entry.votes, 0),
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8">
      <SectionHeading
        kicker="Meta-Codex"
        title="Bewertungen mit Begründung"
        lead={`Jeder Eintrag wird pro Patch neu bewertet und trägt seine Begründung mit sich. Stand: Patch ${RULESET_PATCH}. Wenn du anderer Meinung bist, ist genau das der Punkt — die Diskussion gehört ins Holo-Net.`}
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Einträge im Codex", value: counts.total.toString() },
          { label: "S-Tier", value: counts.S.toString() },
          { label: "A-Tier", value: counts.A.toString() },
          { label: "Community-Stimmen", value: counts.votes.toLocaleString("de-DE") },
        ].map((stat) => (
          <Panel key={stat.label} className="px-5 py-5">
            <p className="stat-value text-3xl">{stat.value}</p>
            <p className="mt-1.5 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ghost">
              {stat.label}
            </p>
          </Panel>
        ))}
      </div>

      <CodexClient entries={CODEX} />

      <Panel ticks className="mt-14 p-8">
        <p className="label-tag">// Wie diese Wertungen entstehen</p>
        <div className="mt-5 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "1 — Vorschlag",
              body: "Jede:r kann im Holo-Net eine Neubewertung vorschlagen. Pflicht ist eine Begründung, die über „fühlt sich stark an“ hinausgeht.",
            },
            {
              title: "2 — Prüfung",
              body: "Das Kuratorenteam sammelt Gegenbeispiele und Testreihen. Widerlegte Vorschläge werden mit Begründung abgelehnt, nicht kommentarlos gelöscht.",
            },
            {
              title: "3 — Patch-Fenster",
              body: "Nach jedem größeren Patch wird der komplette Codex neu durchgesehen. Ascended-Mitglieder sehen zusätzlich den Verlauf über die Patches.",
            },
          ].map((phase) => (
            <div key={phase.title}>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-ion">
                {phase.title}
              </p>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ghost">{phase.body}</p>
            </div>
          ))}
        </div>
        <Link href="/holonet?channel=meta" className="btn-ghost mt-8">
          Neubewertung vorschlagen
        </Link>
      </Panel>
    </div>
  );
}

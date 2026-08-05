import type { Metadata } from "next";
import HoloNetClient from "@/components/HoloNetClient";
import { SectionHeading } from "@/components/ui";
import { CHANNELS, type Channel } from "@/lib/content";

export const metadata: Metadata = {
  title: "Holo-Net",
  description:
    "Der Community-Space der Stellaris-Spieler:innen: Meta-Analyse, Build-Werkstatt, Chroniken, Mods, Kriegsrat und eine Akademie, in der jede Frage erlaubt ist.",
};

export default async function HoloNetPage({
  searchParams,
}: {
  searchParams: Promise<{ channel?: string }>;
}) {
  const params = await searchParams;
  const requested = CHANNELS.find((entry) => entry.id === params.channel);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8">
      <SectionHeading
        kicker="Holo-Net"
        title="Der Ort für den Austausch"
        lead="Sechs Kanäle für sechs Arten von Gespräch. Lesen und schreiben ist dauerhaft kostenlos — Reichweite kauft hier niemand."
      />
      <HoloNetClient initialChannel={(requested?.id as Channel | undefined) ?? null} />
    </div>
  );
}

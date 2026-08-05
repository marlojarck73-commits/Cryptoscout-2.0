/**
 * Freemium model.
 *
 * Design rule that everything else follows: the free tier must be genuinely
 * useful on its own. Nothing that helps someone *play better* is paywalled —
 * live data, news, the full ruleset, the community and unlimited reading stay
 * free forever. Paid tiers buy depth, persistence and reach, never knowledge.
 */

export type TierId = "citizen" | "ascended" | "custodian";

export type Tier = {
  id: TierId;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  accent: string;
  highlight?: boolean;
  perks: { label: string; included: boolean }[];
  cta: string;
};

export const TIERS: Tier[] = [
  {
    id: "citizen",
    name: "Citizen",
    tagline: "Für alle, die mitspielen wollen — dauerhaft kostenlos.",
    // spelled out rather than "0 €": the display face slashes its zero, which
    // makes a lone "0 €" read as "Ø €" (average)
    price: "Kostenlos",
    priceNote: "für immer, ohne Karte",
    accent: "#35e6ff",
    perks: [
      { label: "Empire Forge mit komplettem Regelwerk", included: true },
      { label: "Live-Flottendaten & Patch-Radar", included: true },
      { label: "Holo-Net lesen, posten und kommentieren", included: true },
      { label: "Meta-Codex mit Community-Tierlisten", included: true },
      { label: "3 gespeicherte Imperien", included: true },
      { label: "Build-Links teilen (unbegrenzt)", included: true },
      { label: "Unbegrenzter Build-Speicher", included: false },
      { label: "Forge-Analytics & Vergleichsmodus", included: false },
      { label: "Privater Kriegsrat", included: false },
    ],
    cta: "Kostenlos beitreten",
  },
  {
    id: "ascended",
    name: "Ascended",
    tagline: "Für Strateg:innen, die ihre Metas systematisch bauen.",
    price: "4,90 €",
    priceNote: "pro Monat, monatlich kündbar",
    accent: "#9d5cff",
    highlight: true,
    perks: [
      { label: "Alles aus Citizen", included: true },
      { label: "Unbegrenzter Build-Speicher & private Builds", included: true },
      { label: "Forge-Analytics: Vergleich von bis zu 4 Imperien", included: true },
      { label: "Meta-Verlauf: wie sich Tierlisten über Patches bewegen", included: true },
      { label: "Patch-Alarme per Mail, sobald ein Build betroffen ist", included: true },
      { label: "Imperiums-Flair & Profilabzeichen", included: true },
      { label: "Werbefrei", included: true },
      { label: "Privater Kriegsrat", included: false },
      { label: "Turnier-Seeding & Casting-Tools", included: false },
    ],
    cta: "Aufstieg beginnen",
  },
  {
    id: "custodian",
    name: "Galactic Custodian",
    tagline: "Für Gilden, Turnierleitung und Content-Creator.",
    price: "12,90 €",
    priceNote: "pro Monat, jederzeit kündbar",
    accent: "#ff3ea5",
    perks: [
      { label: "Alles aus Ascended", included: true },
      { label: "Privater Kriegsrat für deine Gilde (bis 50 Sitze)", included: true },
      { label: "Turnier-Werkzeuge: Brackets, Seeding, Lobby-Board", included: true },
      { label: "Casting-Overlays für Streams", included: true },
      { label: "Frühzugriff auf Guides und Patch-Analysen", included: true },
      { label: "Eigene Codex-Sektion für dein Regelwerk", included: true },
      { label: "Direkter Draht zum Kuratorenteam", included: true },
      { label: "Custodian-Abzeichen im Holo-Net", included: true },
    ],
    cta: "Gilde ausrüsten",
  },
];

export const TIER_ORDER: TierId[] = ["citizen", "ascended", "custodian"];

export const tierRank = (tier: TierId) => TIER_ORDER.indexOf(tier);

export const hasAtLeast = (current: TierId, required: TierId) =>
  tierRank(current) >= tierRank(required);

/** Hard limits enforced in the UI, kept in one place so they never drift. */
export const LIMITS: Record<TierId, { savedBuilds: number; compareSlots: number }> = {
  citizen: { savedBuilds: 3, compareSlots: 1 },
  ascended: { savedBuilds: Infinity, compareSlots: 4 },
  custodian: { savedBuilds: Infinity, compareSlots: 4 },
};

export const TIER_LABEL: Record<TierId, string> = {
  citizen: "Citizen",
  ascended: "Ascended",
  custodian: "Custodian",
};

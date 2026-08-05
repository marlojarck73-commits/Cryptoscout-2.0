import type { EmpireDraft } from "./stellaris";

/**
 * Editorial + seed content. In demo mode this is what the community surfaces
 * render from; once Supabase is configured the same shapes come from the
 * database instead (see lib/db.ts).
 */

/* --------------------------------------------------------------- roadmap */

export type RoadmapEntry = {
  version: string;
  codename: string;
  title: string;
  window: string;
  status: "shipped" | "current" | "planned";
  notes: string[];
};

export const ROADMAP: RoadmapEntry[] = [
  {
    version: "4.3",
    codename: "Vela",
    title: "Vorbereitung auf Season 10",
    window: "März 2026",
    status: "shipped",
    notes: [
      "Balance-Durchlauf für Handels- und Legierungsketten",
      "Mod-Kompatibilität für die 1.0.25-Welle",
    ],
  },
  {
    version: "4.4",
    codename: "Pegasus",
    title: "Nomads-Begleitpatch",
    window: "15. Juni 2026",
    status: "current",
    notes: [
      "Kriegen im laufenden Verlauf beitreten und sie verlassen",
      "Überarbeitete Job-Systeme und Job-Auswahl",
      "Neu gebautes Situationsprotokoll-UI",
      "Performance-Verbesserungen und Bugfixes",
    ],
  },
  {
    version: "4.5",
    codename: "Cygnus",
    title: "Nachschärfung der Nomaden-Ökonomie",
    window: "Herbst 2026",
    status: "planned",
    notes: [
      "Erwartete Korrekturen an Arkschiff-Skalierung",
      "Vertragssystem-Feintuning nach Community-Feedback",
    ],
  },
  {
    version: "4.6",
    codename: "Corona Borealis",
    title: "Willpower-Erweiterung + zwei Scenario Packs",
    window: "Winter 2026",
    status: "planned",
    notes: [
      "Neue Willpower-Mechaniken rund um Resilienz",
      "Zwei Scenario Packs als Teil von Season 10",
    ],
  },
];

/* ------------------------------------------------------------- meta codex */

export type CodexTier = "S" | "A" | "B" | "C";

export type CodexEntry = {
  id: string;
  name: string;
  category: "Ursprung" | "Zivik" | "Aufstieg" | "Strategie";
  tier: CodexTier;
  trend: "up" | "down" | "flat";
  votes: number;
  patch: string;
  verdict: string;
};

export const CODEX: CodexEntry[] = [
  {
    id: "shattered_ring",
    name: "Zerbrochener Ring",
    category: "Ursprung",
    tier: "S",
    trend: "flat",
    votes: 3184,
    patch: "4.4",
    verdict:
      "Ringwelt-Segmente liefern früh so viel Fläche und Spezialisten-Output, dass fast jede Wirtschaftsstrategie darauf aufbaut. Seit Jahren unangefochten oben.",
  },
  {
    id: "nomadic_arkship",
    name: "Nomadisches Arkschiff",
    category: "Ursprung",
    tier: "S",
    trend: "up",
    votes: 2417,
    patch: "4.4",
    verdict:
      "Der Neuzugang aus Nomads. Die mobile Hauptstadt umgeht klassische Grenzprobleme komplett — die Community testet gerade militärische Arkschiff-Builds für frühe Vasallisierung.",
  },
  {
    id: "void_dwellers",
    name: "Leerenbewohner",
    category: "Ursprung",
    tier: "S",
    trend: "flat",
    votes: 2903,
    patch: "4.4",
    verdict:
      "Drei Habitate zum Start, reine Spezialisten-Ökonomie. Belohnt sauberes Habitat-Management härter als jeder andere Ursprung.",
  },
  {
    id: "overtuned",
    name: "Übersteuert",
    category: "Ursprung",
    tier: "S",
    trend: "up",
    votes: 1988,
    patch: "4.4",
    verdict:
      "Advanced Traits sind so stark, dass die verkürzte Lebensspanne fast immer der richtige Preis ist. Skaliert exzellent mit genetischem Aufstieg.",
  },
  {
    id: "necrophage",
    name: "Nekrophage",
    category: "Ursprung",
    tier: "S",
    trend: "flat",
    votes: 2140,
    patch: "4.4",
    verdict:
      "Jede eroberte Pop wird zur eigenen Hauptspezies. Kombiniert mit Eroberung ist das der brutalste Pop-Snowball im Spiel.",
  },
  {
    id: "technocracy",
    name: "Technokratie",
    category: "Zivik",
    tier: "S",
    trend: "flat",
    votes: 3562,
    patch: "4.4",
    verdict:
      "Forschungsalternativen nach Wissenschaftler-Skill zu ziehen ist die verlässlichste Tech-Beschleunigung im Spiel. Praktisch Pflicht für Materialisten.",
  },
  {
    id: "tree_of_life",
    name: "Baum des Lebens",
    category: "Zivik",
    tier: "S",
    trend: "up",
    votes: 2288,
    patch: "4.4",
    verdict:
      "Rückgrat der Hive-Habitat-Spam-Meta: Kolonien klein halten, Reichsgröße drücken, später mit Ringwelten explodieren.",
  },
  {
    id: "distinguished_admiralty",
    name: "Ausgezeichnete Admiralität",
    category: "Zivik",
    tier: "S",
    trend: "flat",
    votes: 2740,
    patch: "4.4",
    verdict:
      "Der einzige Grund, warum Early-Rush-Doktrinen überhaupt funktionieren. Skaliert über die gesamte Partie mit.",
  },
  {
    id: "devouring_swarm",
    name: "Verschlingender Schwarm",
    category: "Zivik",
    tier: "S",
    trend: "flat",
    votes: 2031,
    patch: "4.4",
    verdict:
      "Keine Diplomatie, keine Ausreden. Wer den frühen Druck übersteht, gewinnt die Partie meist vor 2300.",
  },
  {
    id: "merchant_guilds",
    name: "Händlergilden",
    category: "Zivik",
    tier: "A",
    trend: "down",
    votes: 1622,
    patch: "4.4",
    verdict:
      "Nach dem Job-Rework in 4.4 etwas entschärft, aber die frühe Energie-Kurve bleibt stark genug für A-Tier.",
  },
  {
    id: "synthetic",
    name: "Synthetische Aufstiegsroute",
    category: "Aufstieg",
    tier: "S",
    trend: "flat",
    votes: 2874,
    patch: "4.4",
    verdict:
      "Bestes Ausstoßprofil im Spätspiel, sobald alle Pops konvertiert sind. Der Übergang ist die einzige echte Schwachstelle.",
  },
  {
    id: "virtuality",
    name: "Virtualität",
    category: "Aufstieg",
    tier: "S",
    trend: "up",
    votes: 1755,
    patch: "4.4",
    verdict:
      "Wenige, extrem produktive Pops schlagen breite Reiche, weil Reichsgröße kaum wächst. Das definierende Tall-Maschinenspiel.",
  },
  {
    id: "genetic",
    name: "Genetische Aufstiegsroute",
    category: "Aufstieg",
    tier: "A",
    trend: "up",
    votes: 2109,
    patch: "4.4",
    verdict:
      "Mit Overtuned als Ursprung schiebt sich Genetik dicht an S heran — Template-Ascendancy ist stärker als ihr Ruf.",
  },
  {
    id: "habitat_spam",
    name: "Habitat-Spam",
    category: "Strategie",
    tier: "S",
    trend: "flat",
    votes: 2456,
    patch: "4.4",
    verdict:
      "Reichsgröße über Habitate statt Kolonien kontrollieren. Rechenintensiv, aber mechanisch weiterhin der sauberste Skalierungspfad.",
  },
  {
    id: "early_vassal_rush",
    name: "Früher Vasallen-Rush",
    category: "Strategie",
    tier: "A",
    trend: "up",
    votes: 1483,
    patch: "4.4",
    verdict:
      "Mit Nomads gerade im Aufwind: Arkschiff-Militärbuilds erzwingen früh Tributpflichtige, statt Planeten zu verwalten.",
  },
];

/* ------------------------------------------------------------ featured builds */

export type FeaturedBuild = {
  id: string;
  title: string;
  author: string;
  authorTier: "citizen" | "ascended" | "custodian";
  summary: string;
  playstyle: string;
  difficulty: "Einsteiger" | "Fortgeschritten" | "Experte";
  upvotes: number;
  comments: number;
  patch: string;
  draft: EmpireDraft;
};

export const FEATURED_BUILDS: FeaturedBuild[] = [
  {
    id: "ring-technocrat",
    title: "Ringwelt-Technokratie",
    author: "Vex_Ardun",
    authorTier: "custodian",
    summary:
      "Der Referenz-Forschungsstart. Zerbrochener Ring liefert die Fläche, Technokratie zieht bessere Techs, Meritokratie hält den Spezialisten-Output oben.",
    playstyle: "Tech-Rush · Tall",
    difficulty: "Fortgeschritten",
    upvotes: 1284,
    comments: 176,
    patch: "4.4",
    draft: {
      name: "Ringwelt-Technokratie",
      ethics: ["fanatic_materialist", "egalitarian"],
      authority: "democratic",
      civics: ["technocracy", "meritocracy"],
      origin: "shattered_ring",
      traits: ["intelligent", "natural_engineers", "nonadaptive", "traditional"],
      ascension: "synthetic",
    },
  },
  {
    id: "void-merchant",
    title: "Leeren-Handelsdynastie",
    author: "Nyx.Corvid",
    authorTier: "ascended",
    summary:
      "Habitate ab Zug eins, Handelswert als Leitwährung. Braucht Disziplin bei Konsumgütern, belohnt dich dafür mit einer irrwitzigen Energie-Kurve.",
    playstyle: "Handel · Tall",
    difficulty: "Experte",
    upvotes: 942,
    comments: 118,
    patch: "4.4",
    draft: {
      name: "Leeren-Handelsdynastie",
      ethics: ["fanatic_egalitarian", "xenophile"],
      authority: "democratic",
      civics: ["merchant_guilds", "beacon_of_liberty"],
      origin: "void_dwellers",
      traits: ["thrifty", "intelligent", "solitary", "traditional"],
      ascension: "cybernetic",
    },
  },
  {
    id: "swarm-blitz",
    title: "Schwarm-Blitz 2250",
    author: "IronMaw",
    authorTier: "ascended",
    summary:
      "Kein Diplomatie-Plan, kein Plan B. Baum des Lebens für Wachstum, Verschlingender Schwarm für Druck — die Partie endet vor 2300 oder gar nicht.",
    playstyle: "Early Rush · Wide",
    difficulty: "Fortgeschritten",
    upvotes: 1571,
    comments: 243,
    patch: "4.4",
    draft: {
      name: "Schwarm-Blitz 2250",
      ethics: ["gestalt_consciousness"],
      authority: "hive_mind",
      civics: ["devouring_swarm", "tree_of_life"],
      origin: "tree_of_life_origin",
      traits: ["very_strong", "rapid_breeders", "nonadaptive", "slow_learners"],
      ascension: "genetic",
    },
  },
  {
    id: "ark-nomad",
    title: "Arkschiff-Kondottiere",
    author: "SableRoute",
    authorTier: "custodian",
    summary:
      "Der neue Nomads-Ansatz: keine Grenzen verteidigen, sondern Verträge annehmen und früh Tributpflichtige erzwingen. Noch im Meta-Findungsprozess.",
    playstyle: "Mobil · Vasallen",
    difficulty: "Experte",
    upvotes: 806,
    comments: 291,
    patch: "4.4",
    draft: {
      name: "Arkschiff-Kondottiere",
      ethics: ["fanatic_militarist", "xenophile"],
      authority: "oligarchic",
      civics: ["distinguished_admiralty", "masterful_crafters"],
      origin: "nomadic_arkship",
      traits: ["very_strong", "quick_learners", "fleeting", "resilient"],
      ascension: "cybernetic",
    },
  },
  {
    id: "starter-unified",
    title: "Erster Aufstieg (Einsteiger)",
    author: "Kurator:innen-Team",
    authorTier: "custodian",
    summary:
      "Bewusst unspektakulär. Keine Sonderregeln, keine DLC-Pflicht, verzeiht Fehler — genau deshalb der beste erste Start für neue Kommandant:innen.",
    playstyle: "Allrounder",
    difficulty: "Einsteiger",
    upvotes: 2117,
    comments: 402,
    patch: "4.4",
    draft: {
      name: "Erster Aufstieg",
      ethics: ["materialist", "egalitarian", "xenophile"],
      authority: "democratic",
      civics: ["functional_architecture", "efficient_bureaucracy"],
      origin: "prosperous_unification",
      traits: ["intelligent", "natural_engineers", "nonadaptive", "traditional"],
      ascension: null,
    },
  },
  {
    id: "purifier-doom",
    title: "Säuberer der Endzeit",
    author: "Hollow_Sun",
    authorTier: "citizen",
    summary:
      "Weltuntergang zwingt zur Expansion, Fanatische Säuberer nehmen dir die Entscheidung ab. Reines Roleplay-Adrenalin mit echtem Zeitdruck.",
    playstyle: "Roleplay · Aggro",
    difficulty: "Experte",
    upvotes: 634,
    comments: 155,
    patch: "4.4",
    draft: {
      name: "Säuberer der Endzeit",
      ethics: ["fanatic_xenophobe", "militarist"],
      authority: "imperial",
      civics: ["fanatic_purifiers", "distinguished_admiralty"],
      origin: "doomsday",
      traits: ["very_strong", "industrious", "repugnant", "deviants"],
      ascension: "psionic",
    },
  },
];

/* ------------------------------------------------------------- holo-net */

export type Channel = "meta" | "builds" | "roleplay" | "mods" | "multiplayer" | "hilfe";

export const CHANNELS: { id: Channel; name: string; blurb: string; accent: string }[] = [
  { id: "meta", name: "Meta-Analyse", blurb: "Zahlen, Tests, Tierlisten-Debatten", accent: "#35e6ff" },
  { id: "builds", name: "Imperiums-Werkstatt", blurb: "Builds teilen und zerlegen lassen", accent: "#9d5cff" },
  { id: "roleplay", name: "Chroniken", blurb: "Spielberichte und Reichsgeschichten", accent: "#ff3ea5" },
  { id: "mods", name: "Werkstatt", blurb: "Mods, Kompatibilität, Load-Order", accent: "#ffb547" },
  { id: "multiplayer", name: "Kriegsrat", blurb: "Lobbys, Koop-Runden, Turniere", accent: "#4ade80" },
  { id: "hilfe", name: "Akademie", blurb: "Fragen von Neulingen, ernst genommen", accent: "#7de9ff" },
];

export type Post = {
  id: string;
  channel: Channel;
  title: string;
  author: string;
  authorTier: "citizen" | "ascended" | "custodian";
  body: string;
  createdAt: string;
  upvotes: number;
  replies: number;
  pinned?: boolean;
};

export const SEED_POSTS: Post[] = [
  {
    id: "p1",
    channel: "meta",
    title: "4.4 Job-Rework: Händlergilden sind messbar schwächer geworden",
    author: "Vex_Ardun",
    authorTier: "custodian",
    body:
      "Ich habe 12 Partien mit identischem Start bis 2280 laufen lassen, einmal mit und einmal ohne Händlergilden. Der Energievorsprung ist von durchschnittlich 41 % auf 26 % gefallen. Immer noch gut, aber nicht mehr automatisch der erste Pick. Rohdaten hänge ich unten an.",
    createdAt: "2026-07-29T09:12:00Z",
    upvotes: 428,
    replies: 96,
    pinned: true,
  },
  {
    id: "p2",
    channel: "builds",
    title: "Arkschiff + Ausgezeichnete Admiralität — funktioniert das wirklich?",
    author: "SableRoute",
    authorTier: "custodian",
    body:
      "Die Theorie: du brauchst keine Grenzen, also steckst du alles in Flotte und nimmst Verträge an, die dich sowieso durch die Galaxie schicken. In der Praxis hakt es an Legierungen um 2240. Wer hat eine saubere Lösung gefunden, ohne auf Katalytische Verarbeitung auszuweichen?",
    createdAt: "2026-07-29T16:40:00Z",
    upvotes: 311,
    replies: 143,
  },
  {
    id: "p3",
    channel: "hilfe",
    title: "Erste Partie nach 200 Stunden Civ — was mache ich systematisch falsch?",
    author: "TinCanKira",
    authorTier: "citizen",
    body:
      "Ich verliere jedes Mal um 2270 die Wirtschaft. Kolonien überall, Konsumgüter im Minus, Stabilität im Keller. Kommt mir vor, als würde ich Stellaris wie Civ spielen und das bestraft das Spiel gnadenlos.",
    createdAt: "2026-07-30T07:05:00Z",
    upvotes: 189,
    replies: 74,
  },
  {
    id: "p4",
    channel: "multiplayer",
    title: "Wöchentliche Koop-Runde, Sonntag 19:00 MEZ — 3 Plätze frei",
    author: "Nyx.Corvid",
    authorTier: "ascended",
    body:
      "Entspannte Runde, keine Meta-Pflicht, aber wir spielen ernsthaft. Mikrofon erwünscht, Erfahrung nicht. Wir nutzen 4.4 ohne Total-Conversion-Mods, damit alle mitkommen.",
    createdAt: "2026-07-28T18:22:00Z",
    upvotes: 156,
    replies: 61,
  },
  {
    id: "p5",
    channel: "roleplay",
    title: "Chronik: Das Konsortium, das aus Versehen eine Religion gründete",
    author: "Hollow_Sun",
    authorTier: "citizen",
    body:
      "Angefangen als reiner Handelskonzern. Dann eine Schleier-Begegnung, ein sehr schlechter Vertrag und plötzlich beten meine Buchhalter zu etwas, das ich nicht kontrolliere. Teil 3 der Chronik.",
    createdAt: "2026-07-27T12:00:00Z",
    upvotes: 244,
    replies: 38,
  },
  {
    id: "p6",
    channel: "mods",
    title: "Load-Order-Sammlung für 4.4 — getestet, kein CTD über 400 Jahre",
    author: "IronMaw",
    authorTier: "ascended",
    body:
      "Gigastructural + UI-Overhaul + Planetary Diversity vertragen sich, wenn man die Reihenfolge einhält. Liste im Post, Stand nach dem Pegasus-Hotfix.",
    createdAt: "2026-07-26T20:15:00Z",
    upvotes: 512,
    replies: 87,
  },
];

/* --------------------------------------------------------------- events */

export type CommunityEvent = {
  id: string;
  title: string;
  kind: "Turnier" | "Koop" | "Stream" | "Community";
  date: string;
  time: string;
  host: string;
  slots: string;
  blurb: string;
};

export const EVENTS: CommunityEvent[] = [
  {
    id: "e1",
    title: "Pegasus-Cup — Gruppenphase",
    kind: "Turnier",
    date: "2026-08-09",
    time: "18:00 MEZ",
    host: "Kurator:innen-Team",
    slots: "24 / 32 Plätze",
    blurb:
      "Erstes Turnier auf 4.4. Gespielt wird ohne Total-Conversion-Mods, Sieg nach Punktwertung in 2350.",
  },
  {
    id: "e2",
    title: "Offene Koop-Nacht",
    kind: "Koop",
    date: "2026-08-03",
    time: "19:00 MEZ",
    host: "Nyx.Corvid",
    slots: "5 / 8 Plätze",
    blurb: "Gemeinsame Föderationspartie für alle Erfahrungsstufen. Neulinge ausdrücklich willkommen.",
  },
  {
    id: "e3",
    title: "Build-Werkstatt live: Nomads zerlegen",
    kind: "Stream",
    date: "2026-08-06",
    time: "20:30 MEZ",
    host: "SableRoute",
    slots: "Offen",
    blurb:
      "Wir bauen Arkschiff-Varianten live in der Forge und testen sie direkt gegen die KI auf Grand Admiral.",
  },
  {
    id: "e4",
    title: "Akademie-Sprechstunde für Einsteiger",
    kind: "Community",
    date: "2026-08-01",
    time: "17:00 MEZ",
    host: "Kurator:innen-Team",
    slots: "Offen",
    blurb:
      "Jede Frage ist erlaubt. Kein Meta-Druck, keine dummen Fragen — nur Leute, die es einmal erklärt bekommen wollen.",
  },
];

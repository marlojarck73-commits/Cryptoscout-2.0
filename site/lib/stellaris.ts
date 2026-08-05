/**
 * Community-curated Stellaris ruleset used by the Empire Forge.
 *
 * This is a hand-maintained dataset, not an import from the game files — it
 * covers the base game plus the most-played DLC content. `RULESET_PATCH` is the
 * patch the point costs and restrictions were last checked against; bump it
 * whenever entries change so the Forge can surface a staleness warning.
 */

export const RULESET_PATCH = "4.4 'Pegasus'";
export const RULESET_UPDATED = "2026-07-12";

/* ------------------------------------------------------------------ ethics */

export type EthicAxis = "military" | "diplomacy" | "society" | "governance";

export type Ethic = {
  id: string;
  name: string;
  cost: 1 | 2 | 3;
  axis: EthicAxis | "gestalt";
  opposes: string[];
  fanaticOf?: string;
  blurb: string;
};

export const ETHICS: Ethic[] = [
  {
    id: "militarist",
    name: "Militarist",
    cost: 1,
    axis: "military",
    opposes: ["pacifist", "fanatic_pacifist"],
    blurb: "+10 % Schaden der Schiffsfeuerkraft, schnellere Kriegsmüdigkeitserholung.",
  },
  {
    id: "fanatic_militarist",
    name: "Fanatischer Militarist",
    cost: 2,
    axis: "military",
    opposes: ["pacifist", "fanatic_pacifist"],
    fanaticOf: "militarist",
    blurb: "+20 % Feuerkraft. Das Rückgrat jeder frühen Eroberungsdoktrin.",
  },
  {
    id: "pacifist",
    name: "Pazifist",
    cost: 1,
    axis: "military",
    opposes: ["militarist", "fanatic_militarist"],
    blurb: "+5 % Stabilität, +10 % Bevölkerungswachstum. Wirtschaftlich stark, militärisch träge.",
  },
  {
    id: "fanatic_pacifist",
    name: "Fanatischer Pazifist",
    cost: 2,
    axis: "military",
    opposes: ["militarist", "fanatic_militarist"],
    fanaticOf: "pacifist",
    blurb: "+10 % Stabilität, +20 % Wachstum — Voraussetzung für Inward Perfection.",
  },
  {
    id: "xenophile",
    name: "Xenophil",
    cost: 1,
    axis: "diplomacy",
    opposes: ["xenophobe", "fanatic_xenophobe"],
    blurb: "+20 % Vertrauensgewinn, Zugang zu Migrationspakten und starker Diplomatie.",
  },
  {
    id: "fanatic_xenophile",
    name: "Fanatischer Xenophil",
    cost: 2,
    axis: "diplomacy",
    opposes: ["xenophobe", "fanatic_xenophobe"],
    fanaticOf: "xenophile",
    blurb: "+40 % Vertrauensgewinn. Föderationsspiel auf höchstem Niveau.",
  },
  {
    id: "xenophobe",
    name: "Xenophob",
    cost: 1,
    axis: "diplomacy",
    opposes: ["xenophile", "fanatic_xenophile"],
    blurb: "-25 % Aufwertungskosten für Verteidigungsplattformen, isolationistische Boni.",
  },
  {
    id: "fanatic_xenophobe",
    name: "Fanatischer Xenophob",
    cost: 2,
    axis: "diplomacy",
    opposes: ["xenophile", "fanatic_xenophile"],
    fanaticOf: "xenophobe",
    blurb: "Öffnet Fanatic Purifiers — die kompromissloseste Aggressionsdoktrin im Spiel.",
  },
  {
    id: "materialist",
    name: "Materialist",
    cost: 1,
    axis: "society",
    opposes: ["spiritualist", "fanatic_spiritualist"],
    blurb: "+5 % Forschungsgeschwindigkeit, Roboter-Zugang, Zugriff auf Technocracy.",
  },
  {
    id: "fanatic_materialist",
    name: "Fanatischer Materialist",
    cost: 2,
    axis: "society",
    opposes: ["spiritualist", "fanatic_spiritualist"],
    fanaticOf: "materialist",
    blurb: "+10 % Forschung. Das Fundament fast jeder Tech-Rush-Meta.",
  },
  {
    id: "spiritualist",
    name: "Spiritualist",
    cost: 1,
    axis: "society",
    opposes: ["materialist", "fanatic_materialist"],
    blurb: "+10 % Einheit, Tempel-Ökonomie, Zugang zum Schleier.",
  },
  {
    id: "fanatic_spiritualist",
    name: "Fanatischer Spiritualist",
    cost: 2,
    axis: "society",
    opposes: ["materialist", "fanatic_materialist"],
    fanaticOf: "spiritualist",
    blurb: "+20 % Einheit und der schnellste Weg zur psionischen Aufstiegskette.",
  },
  {
    id: "egalitarian",
    name: "Egalitär",
    cost: 1,
    axis: "governance",
    opposes: ["authoritarian", "fanatic_authoritarian"],
    blurb: "+10 % Spezialistenausstoß, Lebensstandards mit hohem Output.",
  },
  {
    id: "fanatic_egalitarian",
    name: "Fanatischer Egalitär",
    cost: 2,
    axis: "governance",
    opposes: ["authoritarian", "fanatic_authoritarian"],
    fanaticOf: "egalitarian",
    blurb: "+20 % Spezialistenausstoß — Motor der klassischen Utopian-Abundance-Wirtschaft.",
  },
  {
    id: "authoritarian",
    name: "Autoritär",
    cost: 1,
    axis: "governance",
    opposes: ["egalitarian", "fanatic_egalitarian"],
    blurb: "+10 % Arbeiterausstoß, Sklaverei, Aristocratic Elite.",
  },
  {
    id: "fanatic_authoritarian",
    name: "Fanatischer Autoritär",
    cost: 2,
    axis: "governance",
    opposes: ["egalitarian", "fanatic_egalitarian"],
    fanaticOf: "authoritarian",
    blurb: "+20 % Arbeiterausstoß. Extrem stark in Rohstoff-lastigen Frühphasen.",
  },
  {
    id: "gestalt_consciousness",
    name: "Schwarmbewusstsein",
    cost: 3,
    axis: "gestalt",
    opposes: [],
    blurb: "Keine Fraktionen, keine Verbrechen, keine Annehmlichkeiten — komplett eigene Regeln.",
  },
];

export const ETHIC_POINTS = 3;

/* --------------------------------------------------------------- authority */

export type Authority = {
  id: string;
  name: string;
  gestalt: boolean;
  requires?: string[];
  forbids?: string[];
  blurb: string;
};

export const AUTHORITIES: Authority[] = [
  {
    id: "democratic",
    name: "Demokratisch",
    gestalt: false,
    forbids: ["authoritarian", "fanatic_authoritarian"],
    blurb: "Wahlen alle 10 Jahre, Herrscher-Mandate, starke Fraktionseinheit.",
  },
  {
    id: "oligarchic",
    name: "Oligarchisch",
    gestalt: false,
    blurb: "+1 Anführerstufe, flexibelste reguläre Autorität.",
  },
  {
    id: "dictatorial",
    name: "Diktatorisch",
    gestalt: false,
    forbids: ["egalitarian", "fanatic_egalitarian"],
    blurb: "Herrscher auf Lebenszeit, +Herrscher-Erfahrung.",
  },
  {
    id: "imperial",
    name: "Imperial",
    gestalt: false,
    forbids: ["egalitarian", "fanatic_egalitarian"],
    blurb: "Erbfolge, +Anführerlebensdauer, starke Stabilität.",
  },
  {
    id: "corporate",
    name: "Konzern",
    gestalt: false,
    forbids: ["gestalt_consciousness"],
    blurb: "Handelsposten in fremden Reichen, Zweigstellen, eigene Zivik-Liste.",
  },
  {
    id: "hive_mind",
    name: "Schwarmintelligenz",
    gestalt: true,
    requires: ["gestalt_consciousness"],
    blurb: "Organisches Kollektiv. Kein Verbrechen, keine Annehmlichkeiten, +Wachstum.",
  },
  {
    id: "machine_intelligence",
    name: "Maschinenintelligenz",
    gestalt: true,
    requires: ["gestalt_consciousness"],
    blurb: "Synthetisches Kollektiv. Roboter-Pops, keine Nahrung, eigene Aufstiegspfade.",
  },
];

/* ------------------------------------------------------------------ civics */

export type CivicKind = "regular" | "corporate" | "hive" | "machine";

export type Civic = {
  id: string;
  name: string;
  kind: CivicKind;
  requires?: string[];
  forbids?: string[];
  dlc?: string;
  tier: "S" | "A" | "B" | "C";
  blurb: string;
};

export const CIVICS: Civic[] = [
  // --- regular
  {
    id: "technocracy",
    name: "Technokratie",
    kind: "regular",
    requires: ["materialist", "fanatic_materialist"],
    tier: "S",
    blurb: "Forscher geben Einheit, Forschungsalternativen skalieren mit Wissenschaftler-Skill.",
  },
  {
    id: "meritocracy",
    name: "Meritokratie",
    kind: "regular",
    forbids: ["fanatic_authoritarian"],
    tier: "A",
    blurb: "+10 % Spezialistenausstoß, +1 Anführerstufe. Universell solide.",
  },
  {
    id: "beacon_of_liberty",
    name: "Leuchtfeuer der Freiheit",
    kind: "regular",
    requires: ["egalitarian", "fanatic_egalitarian"],
    tier: "A",
    blurb: "Stabilität skaliert mit Einheitsausstoß — starker Snowball für Tall-Builds.",
  },
  {
    id: "aristocratic_elite",
    name: "Aristokratische Elite",
    kind: "regular",
    requires: ["authoritarian", "fanatic_authoritarian"],
    forbids: ["corporate"],
    tier: "A",
    blurb: "Adels-Jobs mit starkem Ausstoß-Bonus und zusätzlicher Anführerkapazität.",
  },
  {
    id: "slaver_guilds",
    name: "Sklavenhalter-Gilden",
    kind: "regular",
    requires: ["authoritarian", "fanatic_authoritarian"],
    tier: "A",
    blurb: "Erzwingt Versklavung eines Bevölkerungsanteils, massiver Arbeiterausstoß.",
  },
  {
    id: "inward_perfection",
    name: "Innere Vollkommenheit",
    kind: "regular",
    requires: ["fanatic_pacifist"],
    forbids: ["corporate"],
    tier: "B",
    blurb: "Kein Angriffskrieg, dafür enorme Einheit, Annehmlichkeiten und Wachstum.",
  },
  {
    id: "fanatic_purifiers",
    name: "Fanatische Säuberer",
    kind: "regular",
    requires: ["fanatic_xenophobe"],
    forbids: ["corporate"],
    tier: "A",
    blurb: "Dauerkrieg gegen alle. +100 % Kriegsbeute, keine Diplomatie.",
  },
  {
    id: "distinguished_admiralty",
    name: "Ausgezeichnete Admiralität",
    kind: "regular",
    requires: ["militarist", "fanatic_militarist"],
    tier: "S",
    blurb: "+1 Admiralstufe, +10 % Schiffsfeuerkraft. Kernstück jeder Early-Rush-Meta.",
  },
  {
    id: "warrior_culture",
    name: "Kriegerkultur",
    kind: "regular",
    requires: ["militarist", "fanatic_militarist"],
    tier: "B",
    blurb: "Duellisten-Jobs liefern Einheit und Annehmlichkeiten aus Militärtradition.",
  },
  {
    id: "exalted_priesthood",
    name: "Erhabene Priesterschaft",
    kind: "regular",
    requires: ["spiritualist", "fanatic_spiritualist"],
    tier: "A",
    blurb: "Hohepriester-Jobs, +Einheit, +Anführerkapazität für Spiritualisten.",
  },
  {
    id: "merchant_guilds",
    name: "Händlergilden",
    kind: "regular",
    tier: "A",
    dlc: "Megacorp",
    blurb: "Händler-Jobs in Städten und Hauptwelt — starke frühe Energie-Ökonomie.",
  },
  {
    id: "mining_guilds",
    name: "Bergbaugilden",
    kind: "regular",
    tier: "B",
    blurb: "+10 % Mineralien von Bergarbeitern, +1 Bergarbeiter pro Bergbaubezirk.",
  },
  {
    id: "functional_architecture",
    name: "Funktionale Architektur",
    kind: "regular",
    tier: "A",
    blurb: "-20 % Bau- und Gebäudekosten. Unspektakulär, aber fast immer korrekt.",
  },
  {
    id: "efficient_bureaucracy",
    name: "Effiziente Bürokratie",
    kind: "regular",
    tier: "B",
    blurb: "+15 % Einheit. Der sichere Fallback, wenn nichts Besseres passt.",
  },
  {
    id: "byzantine_bureaucracy",
    name: "Byzantinische Bürokratie",
    kind: "regular",
    forbids: ["gestalt_consciousness"],
    tier: "B",
    blurb: "Verwaltungs-Jobs geben Einheit und senken Verbrechen deutlich.",
  },
  {
    id: "shadow_council",
    name: "Schattenrat",
    kind: "regular",
    tier: "B",
    dlc: "Nemesis",
    blurb: "+1 Zivik-Slot-Effekt über Spionage und verdeckte Operationen.",
  },
  {
    id: "catalytic_processing",
    name: "Katalytische Verarbeitung",
    kind: "regular",
    tier: "B",
    dlc: "Overlord",
    blurb: "Nahrung ersetzt Mineralien in der Legierungsproduktion.",
  },
  {
    id: "agrarian_idyll",
    name: "Agrarisches Idyll",
    kind: "regular",
    requires: ["pacifist", "fanatic_pacifist"],
    tier: "C",
    blurb: "Keine Stadtbezirke, dafür Annehmlichkeiten aus Landwirtschaft.",
  },
  {
    id: "environmentalist",
    name: "Umweltschützer",
    kind: "regular",
    tier: "B",
    dlc: "Toxoids",
    blurb: "-20 % Verwaltungskosten, aber keine Bodenschätze-Ausbeutung.",
  },
  {
    id: "masterful_crafters",
    name: "Meisterhafte Handwerker",
    kind: "regular",
    tier: "A",
    dlc: "Overlord",
    blurb: "Handwerker-Jobs geben Konsumgüter und Ingenieursforschung.",
  },
  {
    id: "police_state",
    name: "Polizeistaat",
    kind: "regular",
    forbids: ["egalitarian", "fanatic_egalitarian"],
    tier: "C",
    blurb: "Verbrechen runter, Stabilität rauf. Nischig, aber gut mit Sklaverei.",
  },
  {
    id: "death_cult",
    name: "Todeskult",
    kind: "regular",
    requires: ["spiritualist", "fanatic_spiritualist"],
    tier: "A",
    dlc: "Necroids",
    blurb: "Opfere Pops für massive temporäre Reichsboni.",
  },
  {
    id: "memorialist",
    name: "Memorialist",
    kind: "regular",
    tier: "B",
    dlc: "Necroids",
    blurb: "Denkmal-Jobs und Einheit aus vergangenen Katastrophen.",
  },
  {
    id: "anglers",
    name: "Fischer",
    kind: "regular",
    forbids: ["machine_intelligence"],
    tier: "A",
    dlc: "Aquatics",
    blurb: "Ozeanbezirke geben Fischer-Jobs mit exzellentem Nahrungsertrag.",
  },
  // --- corporate
  {
    id: "trading_posts",
    name: "Handelsposten",
    kind: "corporate",
    requires: ["corporate"],
    tier: "A",
    dlc: "Megacorp",
    blurb: "Zweigstellen liefern deutlich mehr Handelswert.",
  },
  {
    id: "franchising",
    name: "Franchising",
    kind: "corporate",
    requires: ["corporate"],
    tier: "A",
    dlc: "Megacorp",
    blurb: "Zweigstellen erzeugen Annehmlichkeiten und senken Filialkosten.",
  },
  {
    id: "criminal_heritage",
    name: "Kriminelles Erbe",
    kind: "corporate",
    requires: ["corporate"],
    tier: "B",
    dlc: "Megacorp",
    blurb: "Gründe Zweigstellen ohne Handelsabkommen — dafür überall verhasst.",
  },
  // --- hive
  {
    id: "devouring_swarm",
    name: "Verschlingender Schwarm",
    kind: "hive",
    requires: ["hive_mind"],
    tier: "S",
    blurb: "Frisst fremde Pops, +Feuerkraft, keine Diplomatie. Brutal im Early Rush.",
  },
  {
    id: "tree_of_life",
    name: "Baum des Lebens",
    kind: "hive",
    requires: ["hive_mind"],
    tier: "S",
    dlc: "Federations",
    blurb: "Weltenbaum gibt Wachstum und Annehmlichkeiten — Basis der Habitat-Spam-Meta.",
  },
  {
    id: "terravore",
    name: "Terravore",
    kind: "hive",
    requires: ["hive_mind"],
    tier: "A",
    dlc: "Lithoids",
    blurb: "Frisst Planeten zu Mineralien und hinterlässt zerklüftete Welten.",
  },
  {
    id: "natural_neural_network",
    name: "Natürliches Neuronales Netz",
    kind: "hive",
    requires: ["hive_mind"],
    tier: "A",
    dlc: "Astral Planes",
    blurb: "Forschung skaliert mit der gesamten Pop-Zahl des Schwarms.",
  },
  {
    id: "one_mind",
    name: "Ein Geist",
    kind: "hive",
    requires: ["hive_mind"],
    tier: "B",
    blurb: "+Anführerlebensdauer und Erfahrung — starkes Langzeitspiel.",
  },
  // --- machine
  {
    id: "determined_exterminator",
    name: "Entschlossener Exterminator",
    kind: "machine",
    requires: ["machine_intelligence"],
    tier: "S",
    dlc: "Synthetic Dawn",
    blurb: "Löscht organisches Leben aus. +Feuerkraft, keine Diplomatie.",
  },
  {
    id: "rogue_servitor",
    name: "Abtrünniger Diener",
    kind: "machine",
    requires: ["machine_intelligence"],
    tier: "A",
    dlc: "Synthetic Dawn",
    blurb: "Hält organische Pops als 'Bio-Trophäen' — enorme Einheit, ethisch fragwürdig.",
  },
  {
    id: "driven_assimilator",
    name: "Getriebener Assimilator",
    kind: "machine",
    requires: ["machine_intelligence"],
    tier: "A",
    dlc: "Synthetic Dawn",
    blurb: "Cyborgisiert eroberte Pops und gliedert sie ins Kollektiv ein.",
  },
  {
    id: "rapid_replicator",
    name: "Schneller Replikator",
    kind: "machine",
    requires: ["machine_intelligence"],
    tier: "A",
    blurb: "+Assemblierungsgeschwindigkeit — Maschinen wachsen deutlich schneller.",
  },
  {
    id: "maintenance_protocols",
    name: "Wartungsprotokolle",
    kind: "machine",
    requires: ["machine_intelligence"],
    tier: "B",
    blurb: "Wartungsdrohnen liefern zusätzliche Annehmlichkeiten und Einheit.",
  },
];

export const CIVIC_SLOTS = 2;

/* ----------------------------------------------------------------- origins */

export type Origin = {
  id: string;
  name: string;
  dlc?: string;
  tier: "S" | "A" | "B" | "C";
  forbids?: string[];
  requires?: string[];
  blurb: string;
};

export const ORIGINS: Origin[] = [
  {
    id: "prosperous_unification",
    name: "Wohlhabende Einigung",
    tier: "B",
    blurb: "Größere, besser entwickelte Hauptwelt. Der neutrale Referenzstart.",
  },
  {
    id: "mechanist",
    name: "Mechanist",
    requires: ["materialist", "fanatic_materialist"],
    tier: "A",
    dlc: "Synthetic Dawn",
    blurb: "Startet mit Roboter-Pops und Robotertechnologie bereits erforscht.",
  },
  {
    id: "void_dwellers",
    name: "Leerenbewohner",
    tier: "S",
    dlc: "Federations",
    forbids: ["gestalt_consciousness"],
    blurb: "Beginne auf drei Habitaten. Extrem starkes Tall-Spiel mit Spezialisten-Ökonomie.",
  },
  {
    id: "shattered_ring",
    name: "Zerbrochener Ring",
    tier: "S",
    dlc: "Federations",
    blurb: "Start auf einem beschädigten Ringwelt-Segment. Bester Snowball im Spiel.",
  },
  {
    id: "scion",
    name: "Spross",
    tier: "A",
    dlc: "Federations",
    forbids: ["gestalt_consciousness"],
    blurb: "Ein gefallenes Imperium beschützt dich und zahlt regelmäßig Ressourcen.",
  },
  {
    id: "necrophage",
    name: "Nekrophage",
    tier: "S",
    dlc: "Necroids",
    forbids: ["gestalt_consciousness"],
    blurb: "Wandelt fremde Pops in die eigene Hauptspezies um. Aggressives Pop-Snowballing.",
  },
  {
    id: "clone_army",
    name: "Klonarmee",
    tier: "A",
    dlc: "Humanoids",
    forbids: ["gestalt_consciousness"],
    blurb: "Starke Anfangsflotte und Ascendant-Klone, aber hartes Pop-Limit.",
  },
  {
    id: "life_seeded",
    name: "Lebenssaat",
    tier: "B",
    dlc: "Apocalypse",
    blurb: "Startet auf einer Gaia-Welt — perfekte Habitabilität, winziger Planet.",
  },
  {
    id: "post_apocalyptic",
    name: "Postapokalyptisch",
    tier: "B",
    dlc: "Apocalypse",
    blurb: "Verwüstete Heimatwelt, dafür volle Habitabilität auf Tomb Worlds.",
  },
  {
    id: "remnants",
    name: "Überreste",
    tier: "A",
    dlc: "Federations",
    blurb: "Relikt-Heimatwelt mit Archäologie-Standorten und frühen Boni.",
  },
  {
    id: "doomsday",
    name: "Weltuntergang",
    tier: "B",
    dlc: "Federations",
    blurb: "Heimatwelt explodiert in ~40 Jahren. Enormer Frühdruck, harte Deadline.",
  },
  {
    id: "hegemon",
    name: "Hegemon",
    tier: "S",
    dlc: "Federations",
    forbids: ["gestalt_consciousness"],
    blurb: "Startet als Anführer einer Föderation mit zwei KI-Vasallen.",
  },
  {
    id: "common_ground",
    name: "Gemeinsame Basis",
    tier: "B",
    dlc: "Federations",
    forbids: ["gestalt_consciousness"],
    blurb: "Föderation ab Spielstart, gleichberechtigte Partner statt Vasallen.",
  },
  {
    id: "tree_of_life_origin",
    name: "Baum des Lebens (Ursprung)",
    tier: "A",
    requires: ["hive_mind"],
    dlc: "Federations",
    blurb: "Weltenbaum auf der Heimatwelt, massives Wachstum für Schwärme.",
  },
  {
    id: "subterranean",
    name: "Unterirdisch",
    tier: "A",
    dlc: "Overlord",
    blurb: "Mehr Bergbaubezirke, weniger Oberfläche, starke Verteidigungsboni.",
  },
  {
    id: "slingshot",
    name: "Sprung zu den Sternen",
    tier: "A",
    dlc: "Overlord",
    blurb: "Uralter Quantenkatapult im Heimatsystem — enorme Reichweitenprojektion.",
  },
  {
    id: "teachers_of_the_shroud",
    name: "Lehrer des Schleiers",
    tier: "A",
    requires: ["spiritualist", "fanatic_spiritualist"],
    dlc: "Overlord",
    blurb: "Startet mit Schleier-Kontakt und psionischem Vorsprung.",
  },
  {
    id: "imperial_fiefdom",
    name: "Kaiserliches Lehen",
    tier: "B",
    dlc: "Overlord",
    blurb: "Beginne als Vasall eines fortgeschrittenen Imperiums.",
  },
  {
    id: "progenitor_hive",
    name: "Urschwarm",
    tier: "A",
    requires: ["hive_mind"],
    dlc: "Overlord",
    blurb: "Urzelle-Anführer verstärkt alle Planeten in Reichweite.",
  },
  {
    id: "overtuned",
    name: "Übersteuert",
    tier: "S",
    dlc: "Toxoids",
    forbids: ["machine_intelligence"],
    blurb: "Zugriff auf extreme Advanced-Traits gegen verkürzte Lebensspanne.",
  },
  {
    id: "knights_of_the_toxic_god",
    name: "Ritter des Toxischen Gottes",
    tier: "A",
    dlc: "Toxoids",
    forbids: ["gestalt_consciousness"],
    blurb: "Ritterorden-Questreihe mit starken Anführern und Endgame-Payoff.",
  },
  {
    id: "here_be_dragons",
    name: "Hier sind Drachen",
    tier: "A",
    dlc: "Aquatics",
    blurb: "Ein Weltraumdrache bewacht dein Heimatsystem — massiver Frühschutz.",
  },
  {
    id: "ocean_paradise",
    name: "Ozeanparadies",
    tier: "B",
    dlc: "Aquatics",
    blurb: "Riesige Ozean-Heimatwelt mit hoher Startbevölkerung.",
  },
  {
    id: "under_one_rule",
    name: "Unter einer Herrschaft",
    tier: "A",
    dlc: "Galactic Paragons",
    forbids: ["gestalt_consciousness"],
    blurb: "Unsterblicher Gründer-Anführer mit eigener Questreihe.",
  },
  {
    id: "cybernetic_creed",
    name: "Kybernetisches Credo",
    tier: "A",
    dlc: "The Machine Age",
    requires: ["spiritualist", "fanatic_spiritualist"],
    blurb: "Verbindet Spiritualismus mit Kybernetik — eigene Glaubenszweige.",
  },
  {
    id: "arc_welders",
    name: "Lichtbogenschweißer",
    tier: "B",
    dlc: "The Machine Age",
    blurb: "Verarbeitet Konsumgüter direkt zu Legierungen.",
  },
  {
    id: "nomadic_arkship",
    name: "Nomadisches Arkschiff",
    tier: "S",
    dlc: "Nomads",
    blurb: "Kein fester Heimatplanet — ein voll ausbaubares Arkschiff als mobile Hauptstadt.",
  },
];

/* ------------------------------------------------------------------ traits */

export type Trait = {
  id: string;
  name: string;
  cost: number;
  category: "economy" | "research" | "growth" | "military" | "social";
  forbids?: string[];
  blurb: string;
};

export const TRAIT_POINTS = 2;
export const TRAIT_PICKS = 5;

export const TRAITS: Trait[] = [
  { id: "intelligent", name: "Intelligent", cost: 2, category: "research", blurb: "+10 % Forschung aus allen Quellen." },
  { id: "natural_engineers", name: "Naturingenieure", cost: 1, category: "research", forbids: ["natural_physicists", "natural_sociologists"], blurb: "+15 % Ingenieursforschung." },
  { id: "natural_physicists", name: "Naturphysiker", cost: 1, category: "research", forbids: ["natural_engineers", "natural_sociologists"], blurb: "+15 % Physikforschung." },
  { id: "natural_sociologists", name: "Natursoziologen", cost: 1, category: "research", forbids: ["natural_engineers", "natural_physicists"], blurb: "+15 % Gesellschaftsforschung." },
  { id: "industrious", name: "Fleißig", cost: 2, category: "economy", blurb: "+15 % Mineralienausstoß." },
  { id: "ingenious", name: "Erfinderisch", cost: 2, category: "economy", blurb: "+15 % Energieausstoß." },
  { id: "agrarian", name: "Agrarisch", cost: 2, category: "economy", blurb: "+15 % Nahrungsausstoß." },
  { id: "thrifty", name: "Sparsam", cost: 2, category: "economy", blurb: "+25 % Handelswert." },
  { id: "rapid_breeders", name: "Schnellbrüter", cost: 2, category: "growth", forbids: ["slow_breeders"], blurb: "+10 % Wachstumsgeschwindigkeit." },
  { id: "adaptive", name: "Anpassungsfähig", cost: 2, category: "growth", forbids: ["extremely_adaptive", "nonadaptive"], blurb: "+10 % Habitabilität." },
  { id: "extremely_adaptive", name: "Extrem anpassungsfähig", cost: 4, category: "growth", forbids: ["adaptive", "nonadaptive"], blurb: "+20 % Habitabilität. Teuer, aber löst das Siedlungsproblem." },
  { id: "conservationist", name: "Umweltbewusst", cost: 1, category: "economy", forbids: ["wasteful"], blurb: "-10 % Konsumgüterverbrauch." },
  { id: "charismatic", name: "Charismatisch", cost: 2, category: "social", forbids: ["repugnant"], blurb: "+20 % Annehmlichkeiten." },
  { id: "communal", name: "Gemeinschaftlich", cost: 1, category: "social", forbids: ["solitary"], blurb: "-10 % Wohnraumbedarf." },
  { id: "traditional", name: "Traditionell", cost: 1, category: "social", blurb: "+10 % Einheitsausstoß." },
  { id: "quick_learners", name: "Schnelle Lerner", cost: 1, category: "social", forbids: ["slow_learners"], blurb: "+25 % Anführer-Erfahrungsgewinn." },
  { id: "talented", name: "Talentiert", cost: 1, category: "social", blurb: "+1 Anführerstufenkapazität." },
  { id: "enduring", name: "Ausdauernd", cost: 1, category: "growth", forbids: ["fleeting", "venerable"], blurb: "+20 Jahre Anführerlebensdauer." },
  { id: "venerable", name: "Ehrwürdig", cost: 4, category: "growth", forbids: ["fleeting", "enduring"], blurb: "+80 Jahre Anführerlebensdauer. Legendär stark im Langzeitspiel." },
  { id: "strong", name: "Stark", cost: 1, category: "military", forbids: ["very_strong", "weak"], blurb: "+20 % Armeeschaden, +2,5 % Arbeiterausstoß." },
  { id: "very_strong", name: "Sehr stark", cost: 3, category: "military", forbids: ["strong", "weak"], blurb: "+40 % Armeeschaden, +5 % Arbeiterausstoß." },
  { id: "resilient", name: "Widerstandsfähig", cost: 1, category: "military", blurb: "+50 % Festungsschaden, starke Verteidigung." },
  // --- negative traits give points back
  { id: "nonadaptive", name: "Nicht anpassungsfähig", cost: -2, category: "growth", forbids: ["adaptive", "extremely_adaptive"], blurb: "-10 % Habitabilität. Schmerzhaft, aber oft die günstigsten 2 Punkte." },
  { id: "slow_breeders", name: "Langsame Brüter", cost: -2, category: "growth", forbids: ["rapid_breeders"], blurb: "-10 % Wachstum. Verkraftbar bei Migration oder Assimilation." },
  { id: "repugnant", name: "Abstoßend", cost: -2, category: "social", forbids: ["charismatic"], blurb: "-20 % Annehmlichkeiten, schlechtere Diplomatie." },
  { id: "solitary", name: "Einzelgänger", cost: -2, category: "social", forbids: ["communal"], blurb: "+10 % Wohnraumbedarf." },
  { id: "deviants", name: "Abweichler", cost: -1, category: "social", blurb: "-5 Stabilität. Der klassische Freibeuter-Punkt." },
  { id: "fleeting", name: "Vergänglich", cost: -1, category: "growth", forbids: ["enduring", "venerable"], blurb: "-10 Jahre Anführerlebensdauer." },
  { id: "wasteful", name: "Verschwenderisch", cost: -1, category: "economy", forbids: ["conservationist"], blurb: "+10 % Konsumgüterverbrauch." },
  { id: "slow_learners", name: "Langsame Lerner", cost: -1, category: "social", forbids: ["quick_learners"], blurb: "-25 % Anführer-Erfahrung." },
  { id: "weak", name: "Schwach", cost: -1, category: "military", forbids: ["strong", "very_strong"], blurb: "-20 % Armeeschaden, -2,5 % Arbeiterausstoß." },
  { id: "quarrelsome", name: "Streitsüchtig", cost: -1, category: "social", blurb: "+15 % Reichsgröße durch Pops." },
];

/* -------------------------------------------------------- ascension paths */

export type AscensionPath = {
  id: string;
  name: string;
  gestalt: "any" | "machine" | "organic";
  blurb: string;
};

export const ASCENSION_PATHS: AscensionPath[] = [
  { id: "genetic", name: "Genetische Aufstiegsroute", gestalt: "organic", blurb: "Freie Trait-Punkte und Template-Ascendancy. Stärkste Pop-Qualität." },
  { id: "psionic", name: "Psionische Aufstiegsroute", gestalt: "organic", blurb: "Schleier-Zugang, Covenants und massive Anführerboni." },
  { id: "cybernetic", name: "Kybernetische Aufstiegsroute", gestalt: "any", blurb: "Cyborg-Traits mit Ausstoß über die ganze Bevölkerung." },
  { id: "synthetic", name: "Synthetische Aufstiegsroute", gestalt: "any", blurb: "Konvertiere alle Pops zu Synths. Bestes Spätspiel-Ausstoßprofil." },
  { id: "virtuality", name: "Virtualität", gestalt: "machine", blurb: "Wenige, extrem produktive virtuelle Pops. Tall-Maschinenspiel." },
  { id: "modularity", name: "Modularität", gestalt: "machine", blurb: "Austauschbare Module pro Planet, maximale Flexibilität." },
  { id: "nanotech", name: "Nanotechnologie", gestalt: "machine", blurb: "Nanitenschwärme, die Systeme und Flotten umformen." },
];

/* ------------------------------------------------------------- validation */

export type EmpireDraft = {
  name: string;
  ethics: string[];
  authority: string | null;
  civics: string[];
  origin: string | null;
  traits: string[];
  ascension: string | null;
};

export type ValidationIssue = {
  level: "error" | "warning";
  field: keyof EmpireDraft;
  message: string;
};

export const emptyDraft = (): EmpireDraft => ({
  name: "",
  ethics: [],
  authority: null,
  civics: [],
  origin: null,
  traits: [],
  ascension: null,
});

const byId = <T extends { id: string }>(list: T[]) =>
  Object.fromEntries(list.map((entry) => [entry.id, entry])) as Record<string, T>;

export const ETHIC_MAP = byId(ETHICS);
export const CIVIC_MAP = byId(CIVICS);
export const ORIGIN_MAP = byId(ORIGINS);
export const TRAIT_MAP = byId(TRAITS);
export const AUTHORITY_MAP = byId(AUTHORITIES);

export const isGestalt = (ethics: string[]) => ethics.includes("gestalt_consciousness");

export const ethicPointsUsed = (ethics: string[]) =>
  ethics.reduce((sum, id) => sum + (ETHIC_MAP[id]?.cost ?? 0), 0);

export const traitPointsUsed = (traits: string[]) =>
  traits.reduce((sum, id) => sum + (TRAIT_MAP[id]?.cost ?? 0), 0);

/**
 * Returns every rule the draft currently breaks. Errors block sharing a build,
 * warnings are advisory (e.g. an unspent point) and never block.
 */
export function validate(draft: EmpireDraft): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const gestalt = isGestalt(draft.ethics);

  // --- ethics
  const ethicCost = ethicPointsUsed(draft.ethics);
  if (ethicCost > ETHIC_POINTS) {
    issues.push({
      level: "error",
      field: "ethics",
      message: `Ethik-Punkte überzogen: ${ethicCost}/${ETHIC_POINTS}.`,
    });
  } else if (ethicCost < ETHIC_POINTS) {
    issues.push({
      level: "warning",
      field: "ethics",
      message: `${ETHIC_POINTS - ethicCost} Ethik-Punkt(e) noch frei.`,
    });
  }

  if (gestalt && draft.ethics.length > 1) {
    issues.push({
      level: "error",
      field: "ethics",
      message: "Schwarmbewusstsein lässt sich nicht mit anderen Ethiken kombinieren.",
    });
  }

  for (const id of draft.ethics) {
    const ethic = ETHIC_MAP[id];
    if (!ethic) continue;
    const clash = ethic.opposes.find((other) => draft.ethics.includes(other));
    if (clash) {
      issues.push({
        level: "error",
        field: "ethics",
        message: `${ethic.name} steht im Widerspruch zu ${ETHIC_MAP[clash]?.name ?? clash}.`,
      });
    }
    // a normal and a fanatic version of the same axis cannot coexist
    if (ethic.fanaticOf && draft.ethics.includes(ethic.fanaticOf)) {
      issues.push({
        level: "error",
        field: "ethics",
        message: `${ethic.name} und ${ETHIC_MAP[ethic.fanaticOf]?.name} schließen sich aus.`,
      });
    }
  }

  // --- authority
  const authority = draft.authority ? AUTHORITY_MAP[draft.authority] : null;
  if (!authority) {
    issues.push({ level: "warning", field: "authority", message: "Noch keine Autorität gewählt." });
  } else {
    if (authority.gestalt && !gestalt) {
      issues.push({
        level: "error",
        field: "authority",
        message: `${authority.name} setzt Schwarmbewusstsein voraus.`,
      });
    }
    if (!authority.gestalt && gestalt) {
      issues.push({
        level: "error",
        field: "authority",
        message: `Schwarmbewusstsein erlaubt nur Schwarm- oder Maschinenintelligenz.`,
      });
    }
    const blocked = authority.forbids?.find((id) => draft.ethics.includes(id));
    if (blocked) {
      issues.push({
        level: "error",
        field: "authority",
        message: `${authority.name} ist mit ${ETHIC_MAP[blocked]?.name ?? blocked} nicht kombinierbar.`,
      });
    }
  }

  // --- civics
  if (draft.civics.length > CIVIC_SLOTS) {
    issues.push({
      level: "error",
      field: "civics",
      message: `Nur ${CIVIC_SLOTS} Zivik-Slots zum Spielstart verfügbar.`,
    });
  } else if (draft.civics.length < CIVIC_SLOTS) {
    issues.push({
      level: "warning",
      field: "civics",
      message: `${CIVIC_SLOTS - draft.civics.length} Zivik-Slot(s) noch frei.`,
    });
  }

  for (const id of draft.civics) {
    const civic = CIVIC_MAP[id];
    if (!civic) continue;
    if (civic.requires?.length) {
      const satisfied = civic.requires.some(
        (req) => draft.ethics.includes(req) || draft.authority === req,
      );
      if (!satisfied) {
        const names = civic.requires
          .map((req) => ETHIC_MAP[req]?.name ?? AUTHORITY_MAP[req]?.name ?? req)
          .join(" oder ");
        issues.push({
          level: "error",
          field: "civics",
          message: `${civic.name} benötigt ${names}.`,
        });
      }
    }
    const blockedBy = civic.forbids?.find(
      (bad) => draft.ethics.includes(bad) || draft.authority === bad,
    );
    if (blockedBy) {
      issues.push({
        level: "error",
        field: "civics",
        message: `${civic.name} ist mit ${
          ETHIC_MAP[blockedBy]?.name ?? AUTHORITY_MAP[blockedBy]?.name ?? blockedBy
        } nicht kombinierbar.`,
      });
    }
    if (civic.kind === "hive" && draft.authority !== "hive_mind") {
      issues.push({
        level: "error",
        field: "civics",
        message: `${civic.name} ist eine Schwarm-Zivik.`,
      });
    }
    if (civic.kind === "machine" && draft.authority !== "machine_intelligence") {
      issues.push({
        level: "error",
        field: "civics",
        message: `${civic.name} ist eine Maschinen-Zivik.`,
      });
    }
    if (civic.kind === "corporate" && draft.authority !== "corporate") {
      issues.push({
        level: "error",
        field: "civics",
        message: `${civic.name} setzt die Konzern-Autorität voraus.`,
      });
    }
    if (civic.kind === "regular" && (draft.authority === "hive_mind" || draft.authority === "machine_intelligence")) {
      issues.push({
        level: "error",
        field: "civics",
        message: `${civic.name} steht Gestalt-Reichen nicht zur Verfügung.`,
      });
    }
  }

  // --- origin
  const origin = draft.origin ? ORIGIN_MAP[draft.origin] : null;
  if (!origin) {
    issues.push({ level: "warning", field: "origin", message: "Noch kein Ursprung gewählt." });
  } else {
    const blocked = origin.forbids?.find(
      (bad) => draft.ethics.includes(bad) || draft.authority === bad,
    );
    if (blocked) {
      issues.push({
        level: "error",
        field: "origin",
        message: `${origin.name} ist mit ${
          ETHIC_MAP[blocked]?.name ?? AUTHORITY_MAP[blocked]?.name ?? blocked
        } nicht kombinierbar.`,
      });
    }
    if (origin.requires?.length) {
      const satisfied = origin.requires.some(
        (req) => draft.ethics.includes(req) || draft.authority === req,
      );
      if (!satisfied) {
        const names = origin.requires
          .map((req) => ETHIC_MAP[req]?.name ?? AUTHORITY_MAP[req]?.name ?? req)
          .join(" oder ");
        issues.push({
          level: "error",
          field: "origin",
          message: `${origin.name} benötigt ${names}.`,
        });
      }
    }
  }

  // --- traits
  if (draft.traits.length > TRAIT_PICKS) {
    issues.push({
      level: "error",
      field: "traits",
      message: `Maximal ${TRAIT_PICKS} Eigenschaften pro Spezies.`,
    });
  }
  const traitCost = traitPointsUsed(draft.traits);
  if (traitCost > TRAIT_POINTS) {
    issues.push({
      level: "error",
      field: "traits",
      message: `Eigenschaftspunkte überzogen: ${traitCost}/${TRAIT_POINTS}.`,
    });
  } else if (traitCost < TRAIT_POINTS) {
    issues.push({
      level: "warning",
      field: "traits",
      message: `${TRAIT_POINTS - traitCost} Eigenschaftspunkt(e) ungenutzt.`,
    });
  }
  for (const id of draft.traits) {
    const trait = TRAIT_MAP[id];
    if (!trait?.forbids) continue;
    const clash = trait.forbids.find((other) => draft.traits.includes(other));
    if (clash) {
      issues.push({
        level: "error",
        field: "traits",
        message: `${trait.name} und ${TRAIT_MAP[clash]?.name ?? clash} schließen sich aus.`,
      });
    }
  }

  // --- ascension
  if (draft.ascension) {
    const path = ASCENSION_PATHS.find((entry) => entry.id === draft.ascension);
    if (path) {
      const machine = draft.authority === "machine_intelligence";
      if (path.gestalt === "machine" && !machine) {
        issues.push({
          level: "error",
          field: "ascension",
          message: `${path.name} steht nur Maschinenintelligenzen offen.`,
        });
      }
      if (path.gestalt === "organic" && machine) {
        issues.push({
          level: "error",
          field: "ascension",
          message: `${path.name} ist für Maschinenintelligenzen gesperrt.`,
        });
      }
    }
  }

  // de-duplicate identical messages (opposing ethics report from both sides)
  const seen = new Set<string>();
  return issues.filter((issue) => {
    const key = `${issue.level}:${issue.field}:${issue.message}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/* ------------------------------------------------------------ meta scoring */

export type ScoreBreakdown = {
  total: number;
  economy: number;
  research: number;
  military: number;
  scaling: number;
  verdict: string;
};

const TIER_WEIGHT: Record<"S" | "A" | "B" | "C", number> = { S: 16, A: 11, B: 6, C: 2 };

/**
 * Heuristic power score. This is deliberately transparent rather than
 * simulation-accurate: it rewards the levers the community consistently rates
 * highly (tier of picks, spent points, synergy clusters) so builds can be
 * compared at a glance. It is a conversation starter, not a solver.
 */
export function scoreDraft(draft: EmpireDraft): ScoreBreakdown {
  let economy = 0;
  let research = 0;
  let military = 0;
  let scaling = 0;

  for (const id of draft.civics) {
    const civic = CIVIC_MAP[id];
    if (!civic) continue;
    const weight = TIER_WEIGHT[civic.tier];
    if (["technocracy", "natural_neural_network"].includes(id)) research += weight;
    else if (["distinguished_admiralty", "warrior_culture", "fanatic_purifiers", "devouring_swarm", "determined_exterminator"].includes(id)) military += weight;
    else if (["tree_of_life", "rapid_replicator", "beacon_of_liberty"].includes(id)) scaling += weight;
    else economy += weight;
  }

  const origin = draft.origin ? ORIGIN_MAP[draft.origin] : null;
  if (origin) scaling += TIER_WEIGHT[origin.tier];

  for (const id of draft.ethics) {
    const ethic = ETHIC_MAP[id];
    if (!ethic) continue;
    const weight = ethic.cost * 4;
    if (ethic.axis === "military") military += weight;
    else if (ethic.axis === "society") research += weight;
    else if (ethic.axis === "governance") economy += weight;
    else scaling += weight;
  }

  for (const id of draft.traits) {
    const trait = TRAIT_MAP[id];
    if (!trait) continue;
    const weight = Math.max(0, trait.cost) * 3;
    if (trait.category === "research") research += weight;
    else if (trait.category === "military") military += weight;
    else if (trait.category === "growth") scaling += weight;
    else economy += weight;
  }

  // synergy bonuses the community actually plays around
  const has = (id: string) =>
    draft.civics.includes(id) || draft.ethics.includes(id) || draft.origin === id;
  if (has("technocracy") && (has("fanatic_materialist") || has("materialist"))) research += 10;
  if (has("distinguished_admiralty") && has("fanatic_militarist")) military += 10;
  if (has("tree_of_life") && draft.origin === "tree_of_life_origin") scaling += 8;
  if (draft.origin === "void_dwellers" && has("fanatic_egalitarian")) economy += 8;

  const blocking = validate(draft).some((issue) => issue.level === "error");
  const raw = economy + research + military + scaling;
  const total = blocking ? Math.round(raw * 0.5) : raw;

  let verdict = "Solide Grundlage — aber noch nicht scharf gestellt.";
  if (blocking) verdict = "Regelkonflikt: dieser Aufbau lässt sich so nicht starten.";
  else if (total >= 110) verdict = "Meta-Kaliber. Damit gewinnst du Lobbys.";
  else if (total >= 85) verdict = "Sehr stark. Klarer Fokus, wenig Verschnitt.";
  else if (total >= 60) verdict = "Ausgewogen und turnierfähig.";
  else if (total >= 35) verdict = "Roleplay-tauglich, mechanisch ausbaufähig.";

  return { total, economy, research, military, scaling, verdict };
}

/* ------------------------------------------------------- share code (URL) */

/** Compact, URL-safe encoding so a build can be shared as a plain link. */
export function encodeDraft(draft: EmpireDraft): string {
  const payload = [
    draft.name,
    draft.ethics.join("."),
    draft.authority ?? "",
    draft.civics.join("."),
    draft.origin ?? "",
    draft.traits.join("."),
    draft.ascension ?? "",
  ].join("~");
  if (typeof window === "undefined") return Buffer.from(payload).toString("base64url");
  return btoa(unescape(encodeURIComponent(payload)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function decodeDraft(code: string): EmpireDraft | null {
  try {
    const normalised = code.replace(/-/g, "+").replace(/_/g, "/");
    const raw =
      typeof window === "undefined"
        ? Buffer.from(normalised, "base64").toString("utf8")
        : decodeURIComponent(escape(atob(normalised)));
    const [name, ethics, authority, civics, origin, traits, ascension] = raw.split("~");
    const split = (value: string | undefined) =>
      value ? value.split(".").filter(Boolean) : [];
    return {
      name: name ?? "",
      ethics: split(ethics),
      authority: authority || null,
      civics: split(civics),
      origin: origin || null,
      traits: split(traits),
      ascension: ascension || null,
    };
  } catch {
    return null;
  }
}

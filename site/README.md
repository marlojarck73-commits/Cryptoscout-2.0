# ASCENDANCY — Stellaris Community Network

Ein freemium Community-Hub für die **Stellaris**-Community (Steam AppID `281990`).
Inoffizielles Fan-Projekt, ohne Verbindung zu Paradox Interactive oder Valve.

## Warum Stellaris?

Ausgewählt nach dem Kriterium „treue, feste Community":

| Kennzahl | Wert |
| --- | --- |
| Release | 2016 — seit 10 Jahren durchgehend im Live-Betrieb |
| Ø gleichzeitige Spieler:innen (30 Tage) | ~25.600 |
| Schwankung im letzten Monat | ±14,7 % — flach, kein Hype-Zyklus |
| Allzeit-Rekord | 68.510 |
| Steam-Community-Hub-Follower | ~537.000 |

Dazu kommt: das Spiel ist selbst Sci-Fi, der geforderte futuristische Look ist
damit motivisch begründet statt aufgesetzt.

## Features

| Bereich | Route | Inhalt |
| --- | --- | --- |
| **Empire Forge** | `/forge` | Imperiums-Baukasten mit echtem Regelwerk: 17 Ethiken, 7 Autoritäten, 38 Zivics, 27 Ursprünge, 32 Eigenschaften, 7 Aufstiegsrouten. Live-Validierung, Meta-Score, teilbarer Link. |
| **Meta-Codex** | `/codex` | Community-Tierlisten mit Begründung, Trend und Patch-Bezug. Filter nach Kategorie, Tier und Volltext. |
| **Holo-Net** | `/holonet` | Community-Space mit sechs Kanälen, Composer, Sortierung und Voting. |
| **Transmissionen** | `/transmissions` | Live-News aus der Steam-News-API, Season-10-Patch-Radar, Community-Kalender. |
| **Zugang** | `/access` | Freemium-Stufen, im Demo-Modus direkt umschaltbar. |

### Die Regel hinter dem Freemium-Modell

Nichts, was beim *Spielen* hilft, liegt hinter der Kasse. Das komplette
Regelwerk, alle Tierlisten samt Begründung, sämtliche Live-Daten sowie Lesen und
Schreiben im Holo-Net sind dauerhaft kostenlos. Bezahlt wird ausschließlich für
Dinge, die Speicher- oder Betreuungsaufwand verursachen: unbegrenzte
Build-Ablage, Vergleichsmodus, Patch-Alarme, private Gildenräume, Turniertools.

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 (`@theme`-Tokens, keine Config-Datei)
- Canvas-Starfield + inline SVG Key-Visual — keine externen Assets nötig
- Steam Web API (öffentlich, ohne Key) für Spielerzahlen und News

## Lokal starten

```bash
cd site
npm install
npm run dev      # http://localhost:3000
```

Ohne weitere Konfiguration läuft die Seite im **Demo-Modus**: Sessions, Builds
und Beiträge liegen im `localStorage` des Browsers. Alles ist bedienbar, es wird
nichts abgerechnet und keine Zahlungsabwicklung angebunden.

## Echtes Backend anbinden (optional)

1. Supabase-Projekt anlegen.
2. `supabase/migrations/0001_init.sql` einspielen — enthält Tabellen für
   Profile, Builds, Posts, Replies, Votes und Codex-Bewertungen, jeweils mit
   Row Level Security. Die Freemium-Limits (3 Builds für `citizen`, private
   Builds erst ab `ascended`) werden per Trigger **serverseitig** erzwungen,
   nicht nur im UI.
3. Env-Variablen setzen:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
```

`lib/db.ts` schaltet automatisch um, sobald beide Werte gesetzt sind.

## Steam-Anbindung

`lib/steam.ts` fragt zwei öffentliche, key-lose Endpunkte ab:

- `ISteamUserStats/GetNumberOfCurrentPlayers` — gleichzeitige Spieler:innen
- `ISteamNews/GetNewsForApp` — offizielle Meldungen

Jeder Abruf hat ein 6-Sekunden-Timeout und fällt bei Fehlern auf einen
eingebauten Snapshot zurück. Das UI kennzeichnet das dann sichtbar als
„Zwischengespeichert" statt stillschweigend alte Zahlen als live auszugeben.

> Hinweis: In manchen Build-Umgebungen ist `steampowered.com` per
> Egress-Policy gesperrt. Dann rendert die Seite korrekt mit Snapshot-Daten;
> in einer normalen Produktionsumgebung greift der Live-Abruf.

## Datenstand

`lib/stellaris.ts` ist ein **hand-kuratierter** Datensatz, kein Import aus den
Spieldateien. `RULESET_PATCH` (aktuell `4.4 'Pegasus'`) markiert den geprüften
Stand — beim Aktualisieren mitziehen, damit die Forge Veralterung anzeigen kann.

## Rechtliches

Inoffizielles, von Fans gebautes Projekt. Nicht von Paradox Interactive oder
Valve autorisiert oder gesponsert. Stellaris ist eine Marke von Paradox
Interactive AB. Live-Zahlen stammen aus der öffentlichen Steam-Web-API.

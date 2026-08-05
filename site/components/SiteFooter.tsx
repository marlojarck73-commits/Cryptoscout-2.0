import Link from "next/link";
import { RULESET_PATCH, RULESET_UPDATED } from "@/lib/stellaris";

const COLUMNS = [
  {
    title: "Plattform",
    links: [
      { href: "/forge", label: "Empire Forge" },
      { href: "/codex", label: "Meta-Codex" },
      { href: "/holonet", label: "Holo-Net" },
      { href: "/transmissions", label: "Transmissionen" },
    ],
  },
  {
    title: "Community",
    links: [
      { href: "/holonet?channel=hilfe", label: "Akademie für Neulinge" },
      { href: "/holonet?channel=multiplayer", label: "Kriegsrat & Lobbys" },
      { href: "/transmissions#events", label: "Veranstaltungen" },
      { href: "/access", label: "Stufen & Zugang" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="relative z-10 mt-32 border-t border-ion/12 bg-abyss/60 backdrop-blur-xl">
      <div className="holo-line" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 rotate-45 border border-ion/50" />
                <span className="absolute inset-[6px] rotate-45 bg-gradient-to-br from-ion to-warp" />
              </span>
              <span className="font-display text-sm font-black tracking-[0.26em] text-white">
                ASCEND<span className="text-ion">ANCY</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ghost">
              Ein von Fans gebautes Kommandonetz für die Stellaris-Community. Werkzeuge,
              die beim Spielen wirklich helfen — und ein Ort, an dem auch die erste
              Frage noch ernst genommen wird.
            </p>
            <p className="mt-6 font-mono text-[0.68rem] leading-relaxed text-ghost/70">
              Regelwerk-Stand: {RULESET_PATCH} · zuletzt geprüft {RULESET_UPDATED}
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="label-tag">{column.title}</p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="link-underline text-sm text-ghost transition-colors hover:text-chrome"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-ion/10 pt-8">
          <p className="text-xs leading-relaxed text-ghost/70">
            <strong className="text-ghost">Inoffizielles Fan-Projekt.</strong> ASCENDANCY
            steht in keiner Verbindung zu Paradox Interactive und ist weder von Paradox
            noch von Valve autorisiert oder gesponsert. Stellaris ist eine Marke von
            Paradox Interactive AB. Spieldaten und Tierlisten sind
            community-kuratiert und können vom Spielstand abweichen. Live-Zahlen stammen
            aus der öffentlichen Steam-Web-API.
          </p>
          <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-widest text-ghost/50">
            © {new Date().getFullYear()} ASCENDANCY Network · Von der Community, für die Community
          </p>
        </div>
      </div>
    </footer>
  );
}

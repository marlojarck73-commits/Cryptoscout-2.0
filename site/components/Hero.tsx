import Link from "next/link";
import { ART } from "@/lib/art";
import GalaxyBackdrop from "@/components/GalaxyBackdrop";
import { fetchPlayerStats, formatCount } from "@/lib/steam";

export default async function Hero() {
  const stats = await fetchPlayerStats();

  return (
    <section className="nebula relative isolate overflow-hidden pb-24 pt-20 sm:pt-28">
      {/* Base layer is the self-contained SVG so the hero never depends on a
          network fetch. The generated key art is an optional enhancement on
          top — if it fails to load, nothing visibly breaks. */}
      <GalaxyBackdrop className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-25 mix-blend-screen"
        style={{ backgroundImage: `url(${ART.heroRingworld})` }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 border border-ion/25 bg-ion/[0.07] px-4 py-2 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-bio shadow-[0_0_10px_#4ade80]" />
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-chrome">
              {formatCount(stats.current)} Kommandant:innen gerade in der Galaxie
            </span>
          </div>

          <h1 className="mt-8 font-display text-[2.6rem] font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.6rem]">
            Deine Imperien
            <br />
            verdienen mehr als
            <br />
            <span className="bg-gradient-to-r from-ion via-[#8fe9ff] to-warp bg-clip-text text-transparent text-glow">
              einen Screenshot.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-chrome/85 sm:text-xl">
            ASCENDANCY ist das Kommandonetz der <strong className="font-semibold text-white">Stellaris</strong>-Community:
            ein Imperiums-Baukasten mit echtem Regelwerk, ein Meta-Codex, den die Community
            selbst pflegt, Live-Daten aus der Galaxie — und ein Ort, an dem auch die erste
            Frage noch eine ordentliche Antwort bekommt.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/forge" className="btn-primary">
              Imperium bauen
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link href="/holonet" className="btn-ghost">
              Ins Holo-Net
            </Link>
          </div>

          <p className="mt-7 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ghost">
            Kostenlos ohne Konto testbar · Kein Paywall auf Spielwissen · Inoffizielles Fan-Projekt
          </p>
        </div>
      </div>

    </section>
  );
}

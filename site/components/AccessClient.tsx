"use client";

import { useState } from "react";
import { TIERS, type TierId } from "@/lib/tiers";
import { Panel } from "@/components/ui";
import { useSession } from "@/components/SessionProvider";
import JoinDialog from "@/components/JoinDialog";

export default function AccessClient() {
  const { session, setTier } = useSession();
  const [joinTier, setJoinTier] = useState<TierId | null>(null);

  const activate = (tier: TierId) => {
    if (session) setTier(tier);
    else setJoinTier(tier);
  };

  return (
    <>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {TIERS.map((tier) => {
          const active = session?.tier === tier.id;
          const badge = active
            ? { label: "Aktive Stufe", className: "border-bio/60 text-bio" }
            : tier.highlight
              ? { label: "Beliebteste Wahl", className: "border-warp/50 text-warp" }
              : null;

          return (
            // the badge lives on this wrapper, not on the Panel: the Panel's
            // clip-path would cut off anything hanging over its edge
            <div
              key={tier.id}
              className={`relative ${tier.highlight ? "lg:-mt-4 lg:mb-4" : ""}`}
            >
              {badge && (
                <span
                  className={`absolute -top-3 left-8 z-10 border bg-void px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.18em] ${badge.className}`}
                >
                  {badge.label}
                </span>
              )}
              <Panel
                ticks={tier.highlight}
                className={`flex h-full flex-col p-8 ${
                  tier.highlight ? "border-warp/45 bg-warp/[0.055]" : ""
                } ${active ? "!border-bio/60" : ""}`}
              >
              <h3
                className="font-display text-xl font-black tracking-wide"
                style={{ color: tier.accent }}
              >
                {tier.name}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ghost">{tier.tagline}</p>

              <p className="mt-6">
                <span className="stat-value text-4xl">{tier.price}</span>
              </p>
              <p className="mt-1 font-mono text-[0.64rem] uppercase tracking-widest text-ghost">
                {tier.priceNote}
              </p>

              <ul className="mt-7 flex-1 space-y-2.5">
                {tier.perks.map((perk) => (
                  <li key={perk.label} className="flex items-start gap-3">
                    {perk.included ? (
                      <svg className="mt-[3px] shrink-0 text-bio" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="mt-[3px] shrink-0 text-ghost/35" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    )}
                    <span
                      className={`text-[0.88rem] leading-snug ${
                        perk.included ? "text-chrome/90" : "text-ghost/45 line-through"
                      }`}
                    >
                      {perk.label}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => activate(tier.id)}
                disabled={active}
                className={`mt-8 w-full ${tier.highlight ? "btn-primary" : "btn-ghost"} disabled:cursor-default disabled:opacity-45`}
              >
                {active ? "Aktiv" : tier.cta}
              </button>
              </Panel>
            </div>
          );
        })}
      </div>

      <p className="mt-8 text-center text-[0.82rem] leading-relaxed text-ghost">
        <strong className="text-chrome">Demo-Modus:</strong> Diese Schaltflächen schalten die
        jeweilige Stufe sofort und kostenlos in deinem Browser frei, damit du sehen kannst, was
        sie tatsächlich verändert. Es wird nichts abgebucht und es ist keine Zahlungsabwicklung
        angebunden.
      </p>

      <JoinDialog
        open={joinTier !== null}
        defaultTier={joinTier ?? "citizen"}
        onClose={() => setJoinTier(null)}
      />
    </>
  );
}

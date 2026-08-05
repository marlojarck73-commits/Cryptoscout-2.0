"use client";

import { useEffect, useState } from "react";
import { useSession } from "./SessionProvider";
import { TIERS, type TierId } from "@/lib/tiers";

export default function JoinDialog({
  open,
  onClose,
  defaultTier = "citizen",
}: {
  open: boolean;
  onClose: () => void;
  defaultTier?: TierId;
}) {
  const { signIn } = useSession();
  const [handle, setHandle] = useState("");
  const [tier, setTier] = useState<TierId>(defaultTier);

  useEffect(() => setTier(defaultTier), [defaultTier, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    signIn(handle, tier);
    setHandle("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void/85 p-5 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Dem Netzwerk beitreten"
    >
      <div
        className="hud-frame corner-ticks panel-cut relative w-full max-w-md p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="scanline" />
        <p className="label-tag">// Zugangsterminal</p>
        <h2 className="mt-3 font-display text-2xl font-black text-white">
          Reich registrieren
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ghost">
          Demo-Anmeldung: läuft komplett lokal in deinem Browser, ohne Konto und ohne
          Server. So kannst du jede Stufe ausprobieren, bevor irgendwas Geld kostet.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-5">
          <label className="block">
            <span className="label-tag">Kommandanten-Kennung</span>
            <input
              value={handle}
              onChange={(event) => setHandle(event.target.value)}
              placeholder="z. B. Vex_Ardun"
              autoFocus
              maxLength={24}
              className="mt-2 w-full border border-ion/25 bg-abyss/80 px-4 py-3 font-mono text-sm text-white outline-none transition-colors placeholder:text-ghost/50 focus:border-ion"
            />
          </label>

          <div>
            <span className="label-tag">Stufe zum Testen</span>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {TIERS.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setTier(entry.id)}
                  className={`border px-2 py-2.5 font-display text-[0.62rem] font-bold uppercase tracking-[0.12em] transition-all ${
                    tier === entry.id
                      ? "border-ion bg-ion/15 text-white"
                      : "border-ion/15 text-ghost hover:border-ion/40 hover:text-chrome"
                  }`}
                >
                  {entry.name}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full">
            Verbindung herstellen
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-4 w-full font-mono text-[0.68rem] uppercase tracking-widest text-ghost transition-colors hover:text-chrome"
        >
          Abbrechen
        </button>
      </div>
    </div>
  );
}

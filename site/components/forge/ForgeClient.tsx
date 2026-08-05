"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ASCENSION_PATHS,
  AUTHORITIES,
  CIVICS,
  CIVIC_SLOTS,
  ETHICS,
  ETHIC_POINTS,
  ORIGINS,
  RULESET_PATCH,
  TRAITS,
  TRAIT_PICKS,
  TRAIT_POINTS,
  decodeDraft,
  emptyDraft,
  encodeDraft,
  ethicPointsUsed,
  scoreDraft,
  traitPointsUsed,
  validate,
  type EmpireDraft,
} from "@/lib/stellaris";
import { FEATURED_BUILDS } from "@/lib/content";
import { LIMITS, TIER_LABEL } from "@/lib/tiers";
import { useSession } from "@/components/SessionProvider";
import { Panel, TierBadge, LockNotice } from "@/components/ui";
import JoinDialog from "@/components/JoinDialog";

type Step = "identitaet" | "ethik" | "regierung" | "ursprung" | "spezies" | "aufstieg";

const STEPS: { id: Step; label: string; hint: string }[] = [
  { id: "identitaet", label: "Identität", hint: "Wie heißt dein Reich?" },
  { id: "ethik", label: "Ethiken", hint: `${ETHIC_POINTS} Punkte verteilen` },
  { id: "regierung", label: "Regierung", hint: `Autorität + ${CIVIC_SLOTS} Zivics` },
  { id: "ursprung", label: "Ursprung", hint: "Wie beginnt die Geschichte?" },
  { id: "spezies", label: "Spezies", hint: `${TRAIT_POINTS} Punkte, max. ${TRAIT_PICKS} Eigenschaften` },
  { id: "aufstieg", label: "Aufstieg", hint: "Langfristige Ausrichtung" },
];

/* ------------------------------------------------------------ small parts */

function PickCard({
  title,
  blurb,
  meta,
  selected,
  disabled,
  disabledReason,
  accent,
  onClick,
}: {
  title: string;
  blurb: string;
  meta?: React.ReactNode;
  selected: boolean;
  disabled?: boolean;
  disabledReason?: string;
  accent?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={disabled ? disabledReason : undefined}
      aria-pressed={selected}
      className={`group relative w-full border p-4 text-left transition-all duration-200 ${
        selected
          ? "border-ion bg-ion/[0.11] shadow-[0_0_0_1px_rgba(53,230,255,0.35),0_10px_36px_-16px_rgba(53,230,255,0.8)]"
          : disabled
            ? "cursor-not-allowed border-ion/8 bg-white/[0.012] opacity-40"
            : "border-ion/15 bg-white/[0.025] hover:border-ion/45 hover:bg-ion/[0.06]"
      }`}
      style={selected && accent ? { borderColor: accent } : undefined}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-display text-[0.95rem] font-bold leading-snug text-white">
          {title}
        </span>
        {meta}
      </div>
      <span className="mt-2 block text-[0.85rem] leading-relaxed text-ghost">{blurb}</span>
      {disabled && disabledReason && (
        <span className="mt-2.5 block font-mono text-[0.62rem] uppercase tracking-wider text-flare/70">
          {disabledReason}
        </span>
      )}
      {selected && (
        <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center bg-ion text-void">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden>
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
      )}
    </button>
  );
}

function PointMeter({ label, used, total }: { label: string; used: number; total: number }) {
  const over = used > total;
  const pct = Math.min(100, Math.max(0, (used / total) * 100));
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-ghost">
          {label}
        </span>
        <span className={`font-mono text-sm font-bold ${over ? "text-flare" : "text-ion"}`}>
          {used}/{total}
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full bg-white/8">
        <div
          className={`h-full transition-all duration-300 ${
            over ? "bg-flare" : "bg-gradient-to-r from-ion to-warp"
          }`}
          style={{ width: `${over ? 100 : pct}%` }}
        />
      </div>
    </div>
  );
}

function ScoreBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ghost">{label}</span>
        <span className="font-mono text-xs font-bold text-chrome">{value}</span>
      </div>
      <div className="mt-1.5 h-1 w-full bg-white/8">
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${Math.min(100, (value / max) * 100)}%`, background: color, boxShadow: `0 0 10px ${color}` }}
        />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- main ui */

export default function ForgeClient({ initialDraft }: { initialDraft: EmpireDraft | null }) {
  const { session, builds, saveBuild, removeBuild } = useSession();
  const [draft, setDraft] = useState<EmpireDraft>(initialDraft ?? emptyDraft());
  const [step, setStep] = useState<Step>("identitaet");
  const [copied, setCopied] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // a ?code= link should survive a hard reload without a server round-trip
  useEffect(() => {
    if (initialDraft) return;
    const code = new URLSearchParams(window.location.search).get("code");
    if (!code) return;
    const decoded = decodeDraft(code);
    if (decoded) setDraft(decoded);
  }, [initialDraft]);

  const issues = useMemo(() => validate(draft), [draft]);
  const errors = useMemo(() => issues.filter((issue) => issue.level === "error"), [issues]);
  const warnings = useMemo(() => issues.filter((issue) => issue.level === "warning"), [issues]);
  const score = useMemo(() => scoreDraft(draft), [draft]);

  const gestalt = draft.ethics.includes("gestalt_consciousness");
  const ethicUsed = ethicPointsUsed(draft.ethics);
  const traitUsed = traitPointsUsed(draft.traits);

  const tier = session?.tier ?? "citizen";
  const limit = LIMITS[tier].savedBuilds;
  const atLimit = builds.length >= limit;

  const patch = useCallback(
    (updates: Partial<EmpireDraft>) => setDraft((prev) => ({ ...prev, ...updates })),
    [],
  );

  const toggleList = useCallback(
    (key: "ethics" | "civics" | "traits", id: string, max?: number) => {
      setDraft((prev) => {
        const list = prev[key];
        if (list.includes(id)) return { ...prev, [key]: list.filter((entry) => entry !== id) };
        if (max && list.length >= max) return prev;
        return { ...prev, [key]: [...list, id] };
      });
    },
    [],
  );

  const shareUrl = useMemo(() => {
    const code = encodeDraft(draft);
    if (typeof window === "undefined") return `/forge?code=${code}`;
    return `${window.location.origin}/forge?code=${code}`;
  }, [draft]);

  const copyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setNotice("Zwischenablage nicht verfügbar — Link manuell aus der Adresszeile kopieren.");
    }
  };

  const onSave = () => {
    if (!session) return setJoinOpen(true);
    if (atLimit) return;
    saveBuild({
      title: draft.name.trim() || "Unbenanntes Imperium",
      draft,
      private: false,
    });
    setNotice("Imperium gespeichert.");
    setTimeout(() => setNotice(null), 2600);
  };

  const loadFeatured = (id: string) => {
    const featured = FEATURED_BUILDS.find((entry) => entry.id === id);
    if (featured) {
      setDraft(featured.draft);
      setStep("identitaet");
    }
  };

  const stepIndex = STEPS.findIndex((entry) => entry.id === step);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8">
      {/* ------------------------------------------------------------ head */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label-tag">// Empire Forge</p>
          <h1 className="mt-3 font-display text-3xl font-black text-white sm:text-4xl">
            Imperiums-Konstruktion
          </h1>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-ghost">
            Validiert gegen das Regelwerk von Patch {RULESET_PATCH}. Alles hier ist kostenlos —
            nur Speicherplätze und Vergleichsmodus hängen an deiner Stufe.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={copyShare} className="btn-ghost">
            {copied ? "Link kopiert ✓" : "Build teilen"}
          </button>
          <button onClick={onSave} className="btn-primary" disabled={atLimit && !!session}>
            {session ? "Speichern" : "Zum Speichern beitreten"}
          </button>
        </div>
      </div>

      {notice && (
        <p className="mt-6 border border-bio/35 bg-bio/10 px-4 py-2.5 font-mono text-[0.72rem] text-bio">
          {notice}
        </p>
      )}

      {session && atLimit && (
        <div className="mt-6">
          <LockNotice
            action={
              <Link href="/access" className="btn-ghost shrink-0 !py-2.5 !text-[0.7rem]">
                Stufen ansehen
              </Link>
            }
          >
            Deine {TIER_LABEL[tier]}-Stufe erlaubt {limit === Infinity ? "unbegrenzt" : limit}{" "}
            gespeicherte Imperien und du hast alle belegt. Bauen, teilen und exportieren bleibt
            unbegrenzt frei — nur die Ablage ist begrenzt.
          </LockNotice>
        </div>
      )}

      {/* --------------------------------------------------------- stepper */}
      <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
        {STEPS.map((entry, index) => {
          const active = entry.id === step;
          const done = index < stepIndex;
          return (
            <button
              key={entry.id}
              onClick={() => setStep(entry.id)}
              className={`flex shrink-0 items-center gap-3 border px-4 py-3 transition-all ${
                active
                  ? "border-ion bg-ion/12"
                  : done
                    ? "border-ion/25 bg-ion/[0.04]"
                    : "border-ion/12 bg-white/[0.02] hover:border-ion/30"
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center font-mono text-[0.66rem] font-bold ${
                  active ? "bg-ion text-void" : done ? "bg-ion/25 text-ion" : "bg-white/8 text-ghost"
                }`}
              >
                {index + 1}
              </span>
              <span className="text-left">
                <span className={`block font-display text-[0.78rem] font-bold uppercase tracking-wider ${active ? "text-white" : "text-chrome/80"}`}>
                  {entry.label}
                </span>
                <span className="block font-mono text-[0.6rem] text-ghost">{entry.hint}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* ------------------------------------------------------- builder */}
        <Panel className="p-6 sm:p-8">
          {step === "identitaet" && (
            <div>
              <h2 className="font-display text-xl font-bold text-white">Reichsidentität</h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-ghost">
                Der Name ist reine Kosmetik — aber er steht später über deinem Build im Holo-Net.
              </p>
              <label className="mt-6 block">
                <span className="label-tag">Reichsname</span>
                <input
                  value={draft.name}
                  onChange={(event) => patch({ name: event.target.value })}
                  placeholder="z. B. Konkordat der Stillen Sterne"
                  maxLength={48}
                  className="mt-2 w-full border border-ion/25 bg-abyss/70 px-4 py-3.5 font-display text-lg text-white outline-none transition-colors placeholder:font-sans placeholder:text-base placeholder:text-ghost/45 focus:border-ion"
                />
              </label>

              <div className="mt-10">
                <p className="label-tag">// Oder mit einer Vorlage starten</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {FEATURED_BUILDS.map((featured) => (
                    <button
                      key={featured.id}
                      onClick={() => loadFeatured(featured.id)}
                      className="group border border-ion/15 bg-white/[0.025] p-4 text-left transition-all hover:border-ion/45 hover:bg-ion/[0.06]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-display text-[0.92rem] font-bold text-white group-hover:text-ion">
                          {featured.title}
                        </span>
                        <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-wider text-ghost">
                          {featured.difficulty}
                        </span>
                      </div>
                      <span className="mt-1.5 block font-mono text-[0.64rem] uppercase tracking-wider text-ion/70">
                        {featured.playstyle}
                      </span>
                      <span className="mt-2 block text-[0.84rem] leading-relaxed text-ghost">
                        {featured.summary}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === "ethik" && (
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">Ethiken</h2>
                  <p className="mt-2 max-w-xl text-[0.92rem] leading-relaxed text-ghost">
                    Fanatische Varianten kosten 2 Punkte. Gegensätzliche Ethiken schließen sich
                    aus, Schwarmbewusstsein verbraucht alle 3 Punkte allein.
                  </p>
                </div>
                <div className="w-48">
                  <PointMeter label="Ethik-Punkte" used={ethicUsed} total={ETHIC_POINTS} />
                </div>
              </div>

              <div className="mt-7 grid gap-3 md:grid-cols-2">
                {ETHICS.map((ethic) => {
                  const selected = draft.ethics.includes(ethic.id);
                  const conflict =
                    !selected &&
                    (ethic.opposes.some((id) => draft.ethics.includes(id)) ||
                      (gestalt && ethic.id !== "gestalt_consciousness") ||
                      (ethic.id === "gestalt_consciousness" && draft.ethics.length > 0) ||
                      (!!ethic.fanaticOf && draft.ethics.includes(ethic.fanaticOf)) ||
                      draft.ethics.some((id) => ETHICS.find((e) => e.id === id)?.fanaticOf === ethic.id) ||
                      ethicUsed + ethic.cost > ETHIC_POINTS);

                  return (
                    <PickCard
                      key={ethic.id}
                      title={ethic.name}
                      blurb={ethic.blurb}
                      selected={selected}
                      disabled={conflict}
                      disabledReason="Nicht kombinierbar oder zu teuer"
                      meta={
                        <span className="shrink-0 border border-ion/30 px-1.5 py-0.5 font-mono text-[0.6rem] text-ion">
                          {ethic.cost} P
                        </span>
                      }
                      onClick={() => toggleList("ethics", ethic.id)}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {step === "regierung" && (
            <div>
              <h2 className="font-display text-xl font-bold text-white">Autorität</h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-ghost">
                Bestimmt die Regierungsform — und welche Zivics dir überhaupt offenstehen.
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {AUTHORITIES.map((authority) => {
                  const blocked =
                    (authority.gestalt && !gestalt) ||
                    (!authority.gestalt && gestalt) ||
                    !!authority.forbids?.some((id) => draft.ethics.includes(id));
                  return (
                    <PickCard
                      key={authority.id}
                      title={authority.name}
                      blurb={authority.blurb}
                      selected={draft.authority === authority.id}
                      disabled={blocked}
                      disabledReason="Passt nicht zu deinen Ethiken"
                      onClick={() =>
                        patch({
                          authority: draft.authority === authority.id ? null : authority.id,
                          civics: [],
                        })
                      }
                    />
                  );
                })}
              </div>

              <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">Zivics</h2>
                  <p className="mt-2 max-w-xl text-[0.92rem] leading-relaxed text-ghost">
                    Zwei Slots zum Spielstart. Ein dritter lässt sich später über einen
                    Aufstiegsperk freischalten.
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-ion">
                  {draft.civics.length}/{CIVIC_SLOTS}
                </span>
              </div>

              {!draft.authority && (
                <p className="mt-5 border border-solar/30 bg-solar/[0.08] px-4 py-3 font-mono text-[0.72rem] text-solar">
                  Wähle zuerst eine Autorität — sie entscheidet, welche Zivics verfügbar sind.
                </p>
              )}

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {CIVICS.filter((civic) => {
                  if (!draft.authority) return civic.kind === "regular";
                  if (draft.authority === "hive_mind") return civic.kind === "hive";
                  if (draft.authority === "machine_intelligence") return civic.kind === "machine";
                  if (draft.authority === "corporate")
                    return civic.kind === "corporate" || civic.kind === "regular";
                  return civic.kind === "regular";
                }).map((civic) => {
                  const selected = draft.civics.includes(civic.id);
                  const requirementMissing =
                    !!civic.requires?.length &&
                    !civic.requires.some(
                      (req) => draft.ethics.includes(req) || draft.authority === req,
                    );
                  const forbidden = !!civic.forbids?.some(
                    (bad) => draft.ethics.includes(bad) || draft.authority === bad,
                  );
                  const full = !selected && draft.civics.length >= CIVIC_SLOTS;

                  return (
                    <PickCard
                      key={civic.id}
                      title={civic.name}
                      blurb={civic.blurb}
                      selected={selected}
                      disabled={!draft.authority || requirementMissing || forbidden || full}
                      disabledReason={
                        !draft.authority
                          ? "Autorität fehlt"
                          : requirementMissing
                            ? "Voraussetzung nicht erfüllt"
                            : forbidden
                              ? "Durch Ethik/Autorität gesperrt"
                              : "Beide Slots belegt"
                      }
                      meta={
                        <span className="flex shrink-0 items-center gap-2">
                          {civic.dlc && (
                            <span className="font-mono text-[0.56rem] uppercase tracking-wider text-ghost/60">
                              {civic.dlc}
                            </span>
                          )}
                          <TierBadge tier={civic.tier} />
                        </span>
                      }
                      onClick={() => toggleList("civics", civic.id, CIVIC_SLOTS)}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {step === "ursprung" && (
            <div>
              <h2 className="font-display text-xl font-bold text-white">Ursprung</h2>
              <p className="mt-2 max-w-xl text-[0.92rem] leading-relaxed text-ghost">
                Der Ursprung prägt die ersten 50 Jahre stärker als jede andere Entscheidung —
                und bei manchen Builds die ganze Partie.
              </p>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {ORIGINS.map((origin) => {
                  const forbidden = !!origin.forbids?.some(
                    (bad) => draft.ethics.includes(bad) || draft.authority === bad,
                  );
                  const requirementMissing =
                    !!origin.requires?.length &&
                    !origin.requires.some(
                      (req) => draft.ethics.includes(req) || draft.authority === req,
                    );
                  return (
                    <PickCard
                      key={origin.id}
                      title={origin.name}
                      blurb={origin.blurb}
                      selected={draft.origin === origin.id}
                      disabled={forbidden || requirementMissing}
                      disabledReason={forbidden ? "Durch Ethik/Autorität gesperrt" : "Voraussetzung fehlt"}
                      meta={
                        <span className="flex shrink-0 items-center gap-2">
                          {origin.dlc && (
                            <span className="font-mono text-[0.56rem] uppercase tracking-wider text-ghost/60">
                              {origin.dlc}
                            </span>
                          )}
                          <TierBadge tier={origin.tier} />
                        </span>
                      }
                      onClick={() => patch({ origin: draft.origin === origin.id ? null : origin.id })}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {step === "spezies" && (
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">Spezies-Eigenschaften</h2>
                  <p className="mt-2 max-w-xl text-[0.92rem] leading-relaxed text-ghost">
                    {TRAIT_POINTS} Punkte, maximal {TRAIT_PICKS} Eigenschaften. Negative
                    Eigenschaften geben Punkte zurück — der klassische Weg zu einem teuren Pick.
                  </p>
                </div>
                <div className="w-48 space-y-3">
                  <PointMeter label="Eigenschaftspunkte" used={traitUsed} total={TRAIT_POINTS} />
                  <PointMeter label="Auswahl" used={draft.traits.length} total={TRAIT_PICKS} />
                </div>
              </div>

              <div className="mt-7 grid gap-3 md:grid-cols-2">
                {TRAITS.map((trait) => {
                  const selected = draft.traits.includes(trait.id);
                  const clash = !!trait.forbids?.some((id) => draft.traits.includes(id));
                  const full = !selected && draft.traits.length >= TRAIT_PICKS;
                  const tooExpensive = !selected && traitUsed + trait.cost > TRAIT_POINTS;
                  return (
                    <PickCard
                      key={trait.id}
                      title={trait.name}
                      blurb={trait.blurb}
                      selected={selected}
                      disabled={!selected && (clash || full || tooExpensive)}
                      disabledReason={
                        clash ? "Schließt eine gewählte Eigenschaft aus" : full ? "Maximale Anzahl erreicht" : "Nicht genug Punkte"
                      }
                      meta={
                        <span
                          className={`shrink-0 border px-1.5 py-0.5 font-mono text-[0.6rem] ${
                            trait.cost < 0
                              ? "border-bio/40 text-bio"
                              : "border-ion/30 text-ion"
                          }`}
                        >
                          {trait.cost > 0 ? `+${trait.cost}` : trait.cost} P
                        </span>
                      }
                      onClick={() => toggleList("traits", trait.id, TRAIT_PICKS)}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {step === "aufstieg" && (
            <div>
              <h2 className="font-display text-xl font-bold text-white">Aufstiegsroute</h2>
              <p className="mt-2 max-w-xl text-[0.92rem] leading-relaxed text-ghost">
                Die Route legst du erst im Spiel fest — aber der Plan gehört in den Build, weil
                er Ethiken und Ursprung mitbestimmt.
              </p>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {ASCENSION_PATHS.map((path) => {
                  const machine = draft.authority === "machine_intelligence";
                  const blocked =
                    (path.gestalt === "machine" && !machine) ||
                    (path.gestalt === "organic" && machine);
                  return (
                    <PickCard
                      key={path.id}
                      title={path.name}
                      blurb={path.blurb}
                      selected={draft.ascension === path.id}
                      disabled={blocked}
                      disabledReason="Für diese Autorität gesperrt"
                      onClick={() =>
                        patch({ ascension: draft.ascension === path.id ? null : path.id })
                      }
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* step nav */}
          <div className="mt-10 flex items-center justify-between border-t border-ion/10 pt-6">
            <button
              onClick={() => setStep(STEPS[Math.max(0, stepIndex - 1)].id)}
              disabled={stepIndex === 0}
              className="btn-ghost disabled:cursor-not-allowed disabled:opacity-30"
            >
              Zurück
            </button>
            <span className="font-mono text-[0.66rem] uppercase tracking-widest text-ghost">
              Schritt {stepIndex + 1} von {STEPS.length}
            </span>
            <button
              onClick={() => setStep(STEPS[Math.min(STEPS.length - 1, stepIndex + 1)].id)}
              disabled={stepIndex === STEPS.length - 1}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-30"
            >
              Weiter
            </button>
          </div>
        </Panel>

        {/* -------------------------------------------------------- sidebar */}
        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Panel ticks className="overflow-hidden">
            <div className="border-b border-ion/12 px-5 py-3">
              <p className="label-tag">// Analyse</p>
            </div>
            <div className="p-5">
              <p className="font-display text-lg font-bold leading-snug text-white">
                {draft.name.trim() || "Unbenanntes Imperium"}
              </p>

              <div className="mt-5 flex items-end gap-4">
                <div>
                  <p className="stat-value text-5xl">{score.total}</p>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ghost">
                    Meta-Score
                  </p>
                </div>
                <p className="flex-1 pb-1 text-[0.84rem] leading-snug text-ghost">
                  {score.verdict}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <ScoreBar label="Wirtschaft" value={score.economy} max={70} color="#ffb547" />
                <ScoreBar label="Forschung" value={score.research} max={70} color="#35e6ff" />
                <ScoreBar label="Militär" value={score.military} max={70} color="#ff3ea5" />
                <ScoreBar label="Skalierung" value={score.scaling} max={70} color="#9d5cff" />
              </div>

              <p className="mt-5 border-t border-ion/10 pt-4 text-[0.76rem] leading-relaxed text-ghost/70">
                Der Score ist eine transparente Heuristik aus Tier-Wertungen und Synergien, keine
                Simulation. Er soll Builds vergleichbar machen — nicht das Spielen ersetzen.
              </p>
            </div>
          </Panel>

          <Panel className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-ion/12 px-5 py-3">
              <p className="label-tag">// Regelprüfung</p>
              <span
                className={`font-mono text-[0.66rem] uppercase tracking-widest ${
                  errors.length ? "text-flare" : "text-bio"
                }`}
              >
                {errors.length ? `${errors.length} Konflikt(e)` : "Startfähig"}
              </span>
            </div>
            <div className="max-h-72 overflow-y-auto p-5">
              {issues.length === 0 ? (
                <p className="text-[0.88rem] text-bio">
                  Alles sauber. Dieses Reich lässt sich so im Spiel erstellen.
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {[...errors, ...warnings].map((issue, index) => (
                    <li key={`${issue.field}-${index}`} className="flex items-start gap-2.5">
                      <span
                        className={`mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 ${
                          issue.level === "error" ? "bg-flare" : "bg-solar"
                        }`}
                      />
                      <span
                        className={`text-[0.84rem] leading-snug ${
                          issue.level === "error" ? "text-chrome" : "text-ghost"
                        }`}
                      >
                        {issue.message}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Panel>

          <Panel className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-ion/12 px-5 py-3">
              <p className="label-tag">// Deine Imperien</p>
              <span className="font-mono text-[0.66rem] text-ghost">
                {builds.length}/{limit === Infinity ? "∞" : limit}
              </span>
            </div>
            <div className="p-5">
              {!session ? (
                <p className="text-[0.86rem] leading-relaxed text-ghost">
                  Ohne Anmeldung kannst du alles bauen und per Link teilen — nur das Speichern
                  braucht eine Kennung.
                </p>
              ) : builds.length === 0 ? (
                <p className="text-[0.86rem] leading-relaxed text-ghost">
                  Noch nichts abgelegt. Speicher dein erstes Imperium, um es hier wiederzufinden.
                </p>
              ) : (
                <ul className="space-y-2">
                  {builds.map((entry) => (
                    <li key={entry.id} className="flex items-center gap-3">
                      <button
                        onClick={() => setDraft(entry.draft)}
                        className="min-w-0 flex-1 truncate text-left text-[0.88rem] text-chrome transition-colors hover:text-ion"
                      >
                        {entry.title}
                      </button>
                      <button
                        onClick={() => removeBuild(entry.id)}
                        className="shrink-0 font-mono text-[0.62rem] uppercase tracking-wider text-ghost transition-colors hover:text-flare"
                        aria-label={`${entry.title} löschen`}
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Panel>
        </div>
      </div>

      <JoinDialog open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}

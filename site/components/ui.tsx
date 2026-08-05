import type { ReactNode } from "react";

export function SectionHeading({
  kicker,
  title,
  lead,
  align = "left",
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="label-tag">// {kicker}</p>
      <h2 className="mt-4 font-display text-3xl font-black leading-[1.1] text-white sm:text-4xl md:text-[2.7rem]">
        {title}
      </h2>
      {lead && <p className="mt-5 text-[1.05rem] leading-relaxed text-ghost">{lead}</p>}
    </div>
  );
}

export function Panel({
  children,
  className = "",
  ticks = false,
}: {
  children: ReactNode;
  className?: string;
  ticks?: boolean;
}) {
  return (
    <div
      className={`panel panel-cut relative ${ticks ? "corner-ticks" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

const TIER_STYLE: Record<string, string> = {
  S: "border-flare/50 bg-flare/12 text-flare",
  A: "border-warp/50 bg-warp/12 text-warp",
  B: "border-ion/45 bg-ion/10 text-ion",
  C: "border-ghost/35 bg-ghost/10 text-ghost",
};

export function TierBadge({ tier }: { tier: "S" | "A" | "B" | "C" }) {
  return (
    <span
      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center border font-display text-xs font-black ${TIER_STYLE[tier]}`}
      title={`${tier}-Tier`}
    >
      {tier}
    </span>
  );
}

const ACCESS_STYLE: Record<string, string> = {
  citizen: "border-ion/40 bg-ion/10 text-ion",
  ascended: "border-warp/45 bg-warp/12 text-warp",
  custodian: "border-flare/45 bg-flare/12 text-flare",
};

export function AccessBadge({ tier }: { tier: "citizen" | "ascended" | "custodian" }) {
  const label = { citizen: "Citizen", ascended: "Ascended", custodian: "Custodian" }[tier];
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] ${ACCESS_STYLE[tier]}`}
    >
      {label}
    </span>
  );
}

export function Trend({ direction }: { direction: "up" | "down" | "flat" }) {
  if (direction === "up") {
    return <span className="font-mono text-xs text-bio" title="Im Aufwind">▲ steigend</span>;
  }
  if (direction === "down") {
    return <span className="font-mono text-xs text-flare" title="Verliert an Boden">▼ fallend</span>;
  }
  return <span className="font-mono text-xs text-ghost" title="Stabil">■ stabil</span>;
}

export function LockNotice({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="panel panel-cut flex flex-col items-start gap-4 border-warp/30 bg-warp/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3.5">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-warp/45 bg-warp/12 text-warp">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <rect x="4" y="10" width="16" height="11" rx="1.5" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
        </span>
        <p className="text-sm leading-relaxed text-chrome">{children}</p>
      </div>
      {action}
    </div>
  );
}

export function DataRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ion/10 py-2.5 last:border-0">
      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-ghost">
        {label}
      </span>
      <span className="text-right text-sm font-semibold text-chrome">{value}</span>
    </div>
  );
}

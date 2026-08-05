"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "./SessionProvider";
import { TIER_LABEL } from "@/lib/tiers";
import JoinDialog from "./JoinDialog";

const LINKS = [
  { href: "/forge", label: "Empire Forge" },
  { href: "/codex", label: "Meta-Codex" },
  { href: "/holonet", label: "Holo-Net" },
  { href: "/transmissions", label: "Transmissionen" },
  { href: "/access", label: "Zugang" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const { session, signOut } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-ion/15 bg-void/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-18 max-w-7xl items-center gap-8 px-5 py-4 sm:px-8">
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center">
              <span className="absolute inset-0 rotate-45 border border-ion/60 bg-ion/10 transition-colors group-hover:bg-ion/25" />
              <span className="absolute inset-[7px] rotate-45 bg-gradient-to-br from-ion to-warp" />
              <span className="absolute inset-0 rotate-45 border border-ion/40 animate-pulse-ring" />
            </span>
            <span className="font-display text-[1.05rem] font-black tracking-[0.26em] text-white">
              ASCEND<span className="text-ion">ANCY</span>
            </span>
          </Link>

          <div className="hidden flex-1 items-center gap-7 lg:flex">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`link-underline font-display text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
                    active ? "text-ion" : "text-ghost hover:text-chrome"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="ml-auto hidden items-center gap-3 lg:flex">
            {session ? (
              <>
                <Link
                  href="/access"
                  className="hud-frame panel-cut flex items-center gap-2.5 px-3.5 py-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-bio shadow-[0_0_8px_#4ade80]" />
                  <span className="font-mono text-[0.7rem] text-chrome">{session.handle}</span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-widest text-ion">
                    {TIER_LABEL[session.tier]}
                  </span>
                </Link>
                <button
                  onClick={signOut}
                  className="font-mono text-[0.68rem] uppercase tracking-widest text-ghost transition-colors hover:text-flare"
                >
                  Abmelden
                </button>
              </>
            ) : (
              <button onClick={() => setJoinOpen(true)} className="btn-primary !px-6 !py-2.5">
                Beitreten
              </button>
            )}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="ml-auto flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-ion/25 lg:hidden"
            aria-label="Menü umschalten"
            aria-expanded={open}
          >
            <span className={`h-px w-5 bg-ion transition-transform ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-ion transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-5 bg-ion transition-transform ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
          </button>
        </nav>

        {open && (
          <div className="border-t border-ion/15 bg-void/95 px-5 py-5 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-l-2 py-2.5 pl-4 font-display text-sm uppercase tracking-[0.16em] ${
                    pathname === link.href
                      ? "border-ion text-ion"
                      : "border-transparent text-ghost"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-5">
              {session ? (
                <button onClick={signOut} className="btn-ghost w-full">
                  {session.handle} · abmelden
                </button>
              ) : (
                <button onClick={() => setJoinOpen(true)} className="btn-primary w-full">
                  Kostenlos beitreten
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <JoinDialog open={joinOpen} onClose={() => setJoinOpen(false)} />
    </>
  );
}

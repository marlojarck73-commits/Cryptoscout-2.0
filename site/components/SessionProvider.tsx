"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { TierId } from "@/lib/tiers";
import type { EmpireDraft } from "@/lib/stellaris";

export type SavedBuild = {
  id: string;
  title: string;
  draft: EmpireDraft;
  savedAt: string;
  private: boolean;
};

export type Session = {
  handle: string;
  tier: TierId;
  joinedAt: string;
};

type SessionContext = {
  session: Session | null;
  ready: boolean;
  builds: SavedBuild[];
  signIn: (handle: string, tier?: TierId) => void;
  signOut: () => void;
  setTier: (tier: TierId) => void;
  saveBuild: (build: Omit<SavedBuild, "id" | "savedAt">) => SavedBuild;
  removeBuild: (id: string) => void;
};

const Ctx = createContext<SessionContext | null>(null);

const SESSION_KEY = "ascendancy.session.v1";
const BUILDS_KEY = "ascendancy.builds.v1";

const readJSON = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key: string, value: unknown) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked — the app still works, it just won't persist */
  }
};

/**
 * Demo-mode session. Everything lives in localStorage so the site is fully
 * explorable with zero backend. When Supabase credentials are configured the
 * same interface is backed by real auth (see lib/db.ts and README).
 */
export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [builds, setBuilds] = useState<SavedBuild[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSession(readJSON<Session | null>(SESSION_KEY, null));
    setBuilds(readJSON<SavedBuild[]>(BUILDS_KEY, []));
    setReady(true);
  }, []);

  const signIn = useCallback((handle: string, tier: TierId = "citizen") => {
    const next: Session = {
      handle: handle.trim() || "Kommandant:in",
      tier,
      joinedAt: new Date().toISOString(),
    };
    setSession(next);
    writeJSON(SESSION_KEY, next);
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
    writeJSON(SESSION_KEY, null);
  }, []);

  const setTier = useCallback((tier: TierId) => {
    setSession((prev) => {
      if (!prev) return prev;
      const next = { ...prev, tier };
      writeJSON(SESSION_KEY, next);
      return next;
    });
  }, []);

  const saveBuild = useCallback((build: Omit<SavedBuild, "id" | "savedAt">) => {
    const entry: SavedBuild = {
      ...build,
      id: `b_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      savedAt: new Date().toISOString(),
    };
    setBuilds((prev) => {
      const next = [entry, ...prev];
      writeJSON(BUILDS_KEY, next);
      return next;
    });
    return entry;
  }, []);

  const removeBuild = useCallback((id: string) => {
    setBuilds((prev) => {
      const next = prev.filter((entry) => entry.id !== id);
      writeJSON(BUILDS_KEY, next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ session, ready, builds, signIn, signOut, setTier, saveBuild, removeBuild }),
    [session, ready, builds, signIn, signOut, setTier, saveBuild, removeBuild],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSession() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSession must be used inside SessionProvider");
  return ctx;
}

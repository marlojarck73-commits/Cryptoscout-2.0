/**
 * Backend adapter.
 *
 * The site ships in demo mode: sessions, builds and posts live in the browser's
 * localStorage, so it is fully explorable with zero infrastructure. Setting the
 * two public Supabase env vars flips it to a real backend — the schema in
 * supabase/migrations/0001_init.sql matches the shapes used here.
 *
 * Keeping the switch in one place means no component has to care which mode is
 * active.
 */

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** True once a Supabase project is configured; false keeps the site in demo mode. */
export const isBackendConfigured = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export type BackendMode = "demo" | "supabase";

export const backendMode = (): BackendMode => (isBackendConfigured() ? "supabase" : "demo");

/**
 * Minimal REST helper. Deliberately not the supabase-js client: the site only
 * needs a handful of reads and writes, and skipping the dependency keeps the
 * demo-mode bundle free of a backend SDK it never calls.
 */
async function rest<T>(
  path: string,
  init: RequestInit & { accessToken?: string } = {},
): Promise<T> {
  if (!isBackendConfigured()) {
    throw new Error("Supabase is not configured — the site is running in demo mode.");
  }

  const { accessToken, headers, ...rest } = init;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...rest,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${accessToken ?? SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      ...headers,
    },
  });

  if (!res.ok) {
    throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  }
  return (await res.json()) as T;
}

export type DbPost = {
  id: string;
  channel: string;
  title: string;
  body: string;
  upvotes: number;
  reply_count: number;
  created_at: string;
  profiles: { handle: string; tier: "citizen" | "ascended" | "custodian" } | null;
};

export const listPosts = (channel?: string) =>
  rest<DbPost[]>(
    `posts?select=id,channel,title,body,upvotes,reply_count,created_at,profiles(handle,tier)` +
      (channel ? `&channel=eq.${encodeURIComponent(channel)}` : "") +
      `&order=created_at.desc&limit=50`,
  );

export const createPost = (
  post: { channel: string; title: string; body: string; author_id: string },
  accessToken: string,
) =>
  rest<DbPost[]>("posts", {
    method: "POST",
    accessToken,
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(post),
  });

export type DbBuild = {
  id: string;
  title: string;
  summary: string | null;
  draft: unknown;
  patch: string;
  is_private: boolean;
  upvotes: number;
  created_at: string;
};

export const listBuilds = (authorId?: string) =>
  rest<DbBuild[]>(
    `builds?select=id,title,summary,draft,patch,is_private,upvotes,created_at` +
      (authorId ? `&author_id=eq.${authorId}` : "&is_private=is.false") +
      `&order=created_at.desc&limit=50`,
  );

export const createBuild = (
  build: {
    title: string;
    summary?: string;
    draft: unknown;
    patch: string;
    is_private: boolean;
    author_id: string;
  },
  accessToken: string,
) =>
  rest<DbBuild[]>("builds", {
    method: "POST",
    accessToken,
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(build),
  });

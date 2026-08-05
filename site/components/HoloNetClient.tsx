"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CHANNELS, SEED_POSTS, type Channel, type Post } from "@/lib/content";
import { Panel, AccessBadge } from "@/components/ui";
import { useSession } from "@/components/SessionProvider";
import JoinDialog from "@/components/JoinDialog";

const STORE_KEY = "ascendancy.holonet.v1";

type Sort = "neu" | "top" | "aktiv";

const relative = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.round(diff / 60000);
  if (minutes < 60) return `vor ${Math.max(1, minutes)} Min.`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `vor ${hours} Std.`;
  const days = Math.round(hours / 24);
  if (days < 30) return `vor ${days} Tag${days === 1 ? "" : "en"}`;
  return new Date(iso).toLocaleDateString("de-DE", { dateStyle: "medium" });
};

export default function HoloNetClient({ initialChannel }: { initialChannel: Channel | null }) {
  const { session } = useSession();
  const [channel, setChannel] = useState<Channel | "alle">(initialChannel ?? "alle");
  const [sort, setSort] = useState<Sort>("neu");
  const [posts, setPosts] = useState<Post[]>(SEED_POSTS);
  const [voted, setVoted] = useState<Record<string, boolean>>({});
  const [joinOpen, setJoinOpen] = useState(false);
  const [composing, setComposing] = useState(false);
  const [form, setForm] = useState({ title: "", body: "", channel: "meta" as Channel });

  // locally authored posts merge on top of the seeded conversation
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      if (raw) setPosts([...(JSON.parse(raw) as Post[]), ...SEED_POSTS]);
    } catch {
      /* ignore unreadable storage */
    }
  }, []);

  const persistLocal = (list: Post[]) => {
    const authored = list.filter((post) => !SEED_POSTS.some((seed) => seed.id === post.id));
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(authored));
    } catch {
      /* storage unavailable — posts stay for this session only */
    }
  };

  const visible = useMemo(() => {
    const list = posts.filter((post) => channel === "alle" || post.channel === channel);
    const sorted = [...list].sort((a, b) => {
      if (sort === "top") return b.upvotes - a.upvotes;
      if (sort === "aktiv") return b.replies - a.replies;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    return sorted.sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  }, [posts, channel, sort]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!session) return setJoinOpen(true);
    if (!form.title.trim() || !form.body.trim()) return;

    const post: Post = {
      id: `local_${Date.now().toString(36)}`,
      channel: form.channel,
      title: form.title.trim(),
      author: session.handle,
      authorTier: session.tier,
      body: form.body.trim(),
      createdAt: new Date().toISOString(),
      upvotes: 1,
      replies: 0,
    };
    const next = [post, ...posts];
    setPosts(next);
    persistLocal(next);
    setForm({ title: "", body: "", channel: form.channel });
    setComposing(false);
  };

  const toggleVote = (id: string) =>
    setVoted((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <div className="mt-12 grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* ----------------------------------------------------- channels */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Panel className="overflow-hidden">
            <div className="border-b border-ion/12 px-4 py-3">
              <p className="label-tag">// Kanäle</p>
            </div>
            <div className="p-2">
              <button
                onClick={() => setChannel("alle")}
                className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                  channel === "alle" ? "bg-ion/12 text-white" : "text-ghost hover:bg-white/[0.03]"
                }`}
              >
                <span className="h-6 w-1 bg-chrome/40" />
                <span className="font-display text-[0.85rem] font-semibold">Alles</span>
              </button>
              {CHANNELS.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => setChannel(entry.id)}
                  className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                    channel === entry.id ? "bg-ion/12 text-white" : "text-ghost hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    className="h-6 w-1 shrink-0"
                    style={{ background: entry.accent, boxShadow: `0 0 10px ${entry.accent}` }}
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-[0.85rem] font-semibold">
                      {entry.name}
                    </span>
                    <span className="block truncate text-[0.72rem] text-ghost/70">
                      {entry.blurb}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </Panel>

          <Panel ticks className="p-5">
            <p className="label-tag">// Hausregel</p>
            <p className="mt-3 text-[0.86rem] leading-relaxed text-ghost">
              Über Builds darf hart gestritten werden. Über Menschen nicht. Wer Neulinge
              auflaufen lässt, fliegt schneller raus als jemand mit einer falschen Meta-These.
            </p>
          </Panel>
        </aside>

        {/* -------------------------------------------------------- stream */}
        <div>
          <Panel className="flex flex-wrap items-center gap-4 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="label-tag mr-1">Sortierung</span>
              {(["neu", "top", "aktiv"] as Sort[]).map((entry) => (
                <button
                  key={entry}
                  onClick={() => setSort(entry)}
                  className={`border px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-wider transition-all ${
                    sort === entry
                      ? "border-ion bg-ion/15 text-white"
                      : "border-ion/15 text-ghost hover:border-ion/40"
                  }`}
                >
                  {entry}
                </button>
              ))}
            </div>
            <button
              onClick={() => (session ? setComposing((v) => !v) : setJoinOpen(true))}
              className="btn-primary ml-auto !px-5 !py-2.5"
            >
              {composing ? "Verwerfen" : "Übertragung senden"}
            </button>
          </Panel>

          {composing && session && (
            <Panel ticks className="mt-4 p-6">
              <form onSubmit={submit} className="space-y-5">
                <div>
                  <span className="label-tag">Kanal</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {CHANNELS.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, channel: entry.id }))}
                        className={`border px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-wider transition-all ${
                          form.channel === entry.id
                            ? "border-ion bg-ion/15 text-white"
                            : "border-ion/15 text-ghost hover:border-ion/40"
                        }`}
                      >
                        {entry.name}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="label-tag">Betreff</span>
                  <input
                    value={form.title}
                    onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                    maxLength={120}
                    placeholder="Worum geht es?"
                    className="mt-2 w-full border border-ion/25 bg-abyss/70 px-4 py-3 text-[0.95rem] text-white outline-none transition-colors placeholder:text-ghost/45 focus:border-ion"
                  />
                </label>

                <label className="block">
                  <span className="label-tag">Nachricht</span>
                  <textarea
                    value={form.body}
                    onChange={(event) => setForm((prev) => ({ ...prev, body: event.target.value }))}
                    rows={5}
                    maxLength={2000}
                    placeholder="Zahlen, Beobachtungen, Fragen — alles willkommen."
                    className="mt-2 w-full resize-y border border-ion/25 bg-abyss/70 px-4 py-3 text-[0.95rem] leading-relaxed text-white outline-none transition-colors placeholder:text-ghost/45 focus:border-ion"
                  />
                </label>

                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[0.64rem] text-ghost">
                    Demo-Modus: dein Beitrag bleibt lokal in diesem Browser.
                  </p>
                  <button type="submit" className="btn-primary !px-6 !py-2.5">
                    Senden
                  </button>
                </div>
              </form>
            </Panel>
          )}

          <div className="mt-4 space-y-3">
            {visible.map((post) => {
              const meta = CHANNELS.find((entry) => entry.id === post.channel);
              return (
                <Panel key={post.id} className="p-6 transition-colors hover:border-ion/30">
                  <div className="flex gap-5">
                    <div className="flex shrink-0 flex-col items-center gap-1">
                      <button
                        onClick={() => toggleVote(post.id)}
                        className={`flex h-9 w-9 items-center justify-center border transition-all ${
                          voted[post.id]
                            ? "border-bio/50 bg-bio/12 text-bio"
                            : "border-ion/20 text-ghost hover:border-ion/45 hover:text-ion"
                        }`}
                        aria-label="Hochstufen"
                        aria-pressed={!!voted[post.id]}
                      >
                        ▲
                      </button>
                      <span className="font-mono text-[0.7rem] font-bold text-chrome">
                        {post.upvotes + (voted[post.id] ? 1 : 0)}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        {post.pinned && (
                          <span className="border border-solar/45 bg-solar/12 px-2 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-solar">
                            Angeheftet
                          </span>
                        )}
                        <span
                          className="font-mono text-[0.62rem] uppercase tracking-[0.16em]"
                          style={{ color: meta?.accent }}
                        >
                          {meta?.name}
                        </span>
                        <span className="font-mono text-[0.62rem] text-ghost">
                          {relative(post.createdAt)}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-white">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 whitespace-pre-wrap text-[0.92rem] leading-relaxed text-ghost">
                        {post.body}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-ion/10 pt-3.5">
                        <span className="font-mono text-[0.72rem] text-chrome">{post.author}</span>
                        <AccessBadge tier={post.authorTier} />
                        <span className="ml-auto font-mono text-[0.7rem] text-ghost">
                          {post.replies} Antworten
                        </span>
                      </div>
                    </div>
                  </div>
                </Panel>
              );
            })}

            {visible.length === 0 && (
              <Panel className="px-6 py-16 text-center">
                <p className="font-display text-lg text-chrome">Dieser Kanal ist noch still.</p>
                <p className="mt-2 text-sm text-ghost">Sei die erste Übertragung.</p>
              </Panel>
            )}
          </div>

          <p className="mt-8 text-center text-[0.8rem] text-ghost/70">
            Du willst einen eigenen, privaten Kanal für deine Gilde?{" "}
            <Link href="/access" className="link-underline text-ion">
              Custodian ansehen
            </Link>
          </p>
        </div>
      </div>

      <JoinDialog open={joinOpen} onClose={() => setJoinOpen(false)} />
    </>
  );
}

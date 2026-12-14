"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Edit, Mail, User, Check, Heart, X, Layout, Star, Image as ImageIcon, ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type PostItem = {
  image: string;
  alt: string;
  likes: number;
  comments: number;
  caption: string;
};

type TabKey = "posts" | "saved" | "tagged";

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
  return String(n);
}

export default function ProfilePage() {
  const t = useTranslations();
  const [isFollowing, setIsFollowing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(t("profile.header.bio"));
  const [activeTab, setActiveTab] = useState<TabKey>("posts");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const rawPosts = t.raw("profile.posts");
  const posts: PostItem[] = Array.isArray(rawPosts) ? (rawPosts as PostItem[]) : [];

  const selectedPost = selectedIndex !== null ? posts[selectedIndex] : undefined;

  const showPrev = () => {
    if (selectedIndex === null || posts.length === 0) return;
    setSelectedIndex((selectedIndex - 1 + posts.length) % posts.length);
  };
  const showNext = () => {
    if (selectedIndex === null || posts.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % posts.length);
  };

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "posts", label: t("profile.tabs.posts"), icon: <Layout className="h-4 w-4" aria-hidden="true" /> },
    { key: "saved", label: t("profile.tabs.saved"), icon: <Star className="h-4 w-4" aria-hidden="true" /> },
    { key: "tagged", label: t("profile.tabs.tagged"), icon: <ImageIcon className="h-4 w-4" aria-hidden="true" /> },
  ];

  return (
    <main className="relative min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-mesh opacity-60" />

      <div className="relative mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
        {/* Profile header */}
        <Reveal>
          <section className="glass-strong rounded-lg p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative mx-auto h-28 w-28 shrink-0 overflow-hidden rounded-lg ring-2 ring-primary/30 shadow-glow sm:mx-0">
                  <img
                    src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/21376c74e4694d7e86c0c5b0fa565dc9.jpg"
                    alt={t("profile.header.avatarAlt")}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <div className="flex items-center justify-center gap-2 sm:justify-start">
                    <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                      {t("profile.header.name")}
                    </h1>
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
                      aria-label={t("profile.header.verifiedLabel")}
                      title={t("profile.header.verifiedLabel")}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{t("profile.header.username")}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t("profile.header.location")} <span aria-hidden="true">&middot;</span>{" "}
                    {t("profile.header.joined")}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-center gap-3 sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsFollowing((v) => !v)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 motion-reduce:transition-none",
                    isFollowing
                      ? "border border-border bg-card text-card-foreground hover:shadow-md"
                      : "bg-primary text-primary-foreground shadow-glow hover:shadow-lg",
                  )}
                >
                  {isFollowing ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <User className="h-4 w-4" aria-hidden="true" />
                  )}
                  {isFollowing ? t("profile.header.following") : t("profile.header.follow")}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-card-foreground transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none"
                >
                  <Edit className="h-4 w-4" aria-hidden="true" />
                  {isEditing ? t("profile.header.doneEditing") : t("profile.header.editProfile")}
                </button>
                <a
                  href="/messages"
                  aria-label={t("profile.header.messageLabel")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-card-foreground transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6">
              {isEditing ? (
                <div className="flex flex-col gap-2">
                  <label htmlFor="profile-bio" className="text-xs font-medium text-muted-foreground">
                    {t("profile.header.bioEditLabel")}
                  </label>
                  <textarea
                    id="profile-bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground outline-none ring-ring focus-visible:ring-2"
                  />
                </div>
              ) : (
                <p className="max-w-2xl text-pretty text-sm leading-relaxed text-foreground/80">{bio}</p>
              )}
            </div>
          </section>
        </Reveal>

        {/* Stats row */}
        <Reveal delay={0.08}>
          <section aria-label={t("profile.stats.ariaLabel")} className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { value: 128, label: t("profile.stats.posts") },
              { value: 48200, label: t("profile.stats.followers") },
              { value: 312, label: t("profile.stats.following") },
            ].map((s) => (
              <div
                key={s.label}
                className="surface-elevated rounded-lg border border-border bg-card p-4 text-center transition hover:-translate-y-1 motion-reduce:transition-none sm:p-5"
              >
                <div className="text-xl font-bold text-gradient sm:text-2xl">{formatCount(s.value)}</div>
                <div className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</div>
              </div>
            ))}
          </section>
        </Reveal>

        {/* Tabs + grid */}
        <Reveal delay={0.14}>
          <section className="mt-10 space-y-8 md:mt-12 md:space-y-10">
            <div className="flex items-center justify-center gap-1 rounded-lg border border-border bg-card/60 px-2 sm:justify-start">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-wide transition motion-reduce:transition-none sm:text-sm",
                    activeTab === tab.key
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === "posts" ? (
              <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
                {posts.map((post, i) => (
                  <motion.button
                    key={post.image + i}
                    type="button"
                    onClick={() => setSelectedIndex(i)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative aspect-square overflow-hidden rounded-lg bg-muted shadow-sm"
                    aria-label={t("profile.grid.openLabel")}
                  >
                    <img src={post.image} alt={post.alt} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-foreground/0 text-background opacity-0 transition group-hover:bg-foreground/50 group-hover:opacity-100 motion-reduce:transition-none">
                      <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span className="text-sm font-semibold">{formatCount(post.likes)}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
                {activeTab === "saved" ? (
                  <Star className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
                ) : (
                  <ImageIcon className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
                )}
                <p className="text-sm text-muted-foreground">
                  {activeTab === "saved" ? t("profile.tabs.emptySaved") : t("profile.tabs.emptyTagged")}
                </p>
              </div>
            )}
          </section>
        </Reveal>
      </div>

      <AnimatePresence>
        {selectedPost ? (
          <motion.div
            key="post-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-lg sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={t("profile.modal.close")}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-foreground/60 text-background transition hover:bg-foreground/80"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-square bg-muted sm:aspect-auto">
                <img src={selectedPost.image} alt={selectedPost.alt} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={t("profile.modal.previous")}
                  className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-foreground/50 text-background transition hover:bg-foreground/70"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label={t("profile.modal.next")}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-foreground/50 text-background transition hover:bg-foreground/70"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-4 p-5">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 overflow-hidden rounded-full ring-1 ring-border">
                    <img
                      src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/21376c74e4694d7e86c0c5b0fa565dc9.jpg"
                      alt={t("profile.header.avatarAlt")}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-semibold text-foreground">{t("profile.header.username")}</span>
                </div>
                <p className="text-sm leading-relaxed text-foreground/80">{selectedPost.caption}</p>
                <div className="mt-auto flex items-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Heart className="h-4 w-4 text-primary" aria-hidden="true" />
                    {formatCount(selectedPost.likes)} {t("profile.modal.likes")}
                  </span>
                  <span>
                    {selectedPost.comments} {t("profile.modal.comments")}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}

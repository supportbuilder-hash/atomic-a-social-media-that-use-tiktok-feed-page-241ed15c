"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Search, TrendingUp, X, Eye } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type TrendingTag = { tag: string; posts: string };
type UserResult = { id: string; name: string; handle: string; avatar: string; followers: string; verified?: boolean };
type ContentItem = { id: string; image: string; title: string; creator: string; views: string };

export default function DiscoverPage() {
  const t = useTranslations();

  const trendingTags = (Array.isArray(t.raw("discover.trending")) ? t.raw("discover.trending") : []) as TrendingTag[];
  const users = (Array.isArray(t.raw("discover.users")) ? t.raw("discover.users") : []) as UserResult[];
  const content = (Array.isArray(t.raw("discover.content")) ? t.raw("discover.content") : []) as ContentItem[];

  const [searchQuery, setSearchQuery] = useState("");
  const [followedIds, setFollowedIds] = useState<Set<string>>(new Set());

  const filteredUsers = searchQuery
    ? users.filter(
        (u) =>
          u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          u.handle.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : users;

  function toggleFollow(id: string) {
    setFollowedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <div className="space-y-10 md:space-y-14">
          {/* Hero / search header */}
          <Reveal>
            <section className="relative overflow-hidden rounded-lg bg-mesh px-6 py-10 md:px-10 md:py-14">
              <span className="inline-flex items-center rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t("discover.eyebrow")}
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {t("discover.title")}
              </h1>
              <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                {t("discover.subtitle")}
              </p>

              <div className="glass-strong mt-8 max-w-xl rounded-full p-1">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("discover.searchPlaceholder")}
                    aria-label={t("discover.searchPlaceholder")}
                    className="h-12 rounded-full border-0 bg-transparent pl-12 pr-12 text-base shadow-none focus-visible:ring-2"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label={t("discover.clearSearch")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </section>
          </Reveal>

          {/* Trending */}
          <Reveal delay={0.08}>
            <section className="rounded-lg border border-border bg-card p-6 md:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                <TrendingUp className="h-5 w-5 text-primary" aria-hidden="true" />
                {t("discover.trendingTitle")}
              </h2>
              <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
                {trendingTags.map((item) => (
                  <button
                    key={item.tag}
                    type="button"
                    onClick={() => setSearchQuery(item.tag)}
                    className="shrink-0 cursor-pointer rounded-full border border-border bg-background px-5 py-3 text-left transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg motion-reduce:transition-none"
                  >
                    <p className="font-semibold text-foreground">#{item.tag}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.posts}</p>
                  </button>
                ))}
              </div>
            </section>
          </Reveal>

          {/* User search results */}
          <Reveal delay={0.16}>
            <section className="rounded-lg border border-border bg-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                {t("discover.usersTitle")}
              </h2>
              <div className="mt-5 flex flex-col gap-3">
                {filteredUsers.length === 0 && (
                  <p className="rounded-lg border border-border bg-background p-6 text-center text-sm text-muted-foreground">
                    {t("discover.noUsersFound")}
                  </p>
                )}
                {filteredUsers.map((u) => {
                  const isFollowing = followedIds.has(u.id);
                  return (
                    <div
                      key={u.id}
                      className="flex items-center justify-between gap-4 rounded-lg border border-border bg-background p-4 transition hover:shadow-md"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Avatar src={u.avatar} alt={u.name} size="md" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate font-semibold text-foreground">{u.name}</p>
                            {u.verified && <Badge variant="default">{t("discover.verifiedLabel")}</Badge>}
                          </div>
                          <p className="truncate text-sm text-muted-foreground">{u.handle}</p>
                          <p className="text-xs text-muted-foreground">{u.followers}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFollow(u.id)}
                        className={cn(
                          "shrink-0 rounded-md px-4 py-2 text-sm font-semibold transition hover:opacity-90",
                          isFollowing ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground",
                        )}
                      >
                        {isFollowing ? t("discover.followingLabel") : t("discover.followLabel")}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </Reveal>

          {/* Content grid */}
          <Reveal delay={0.24}>
            <section className="rounded-lg border border-border bg-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                {t("discover.contentTitle")}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {content.map((item) => (
                  <div
                    key={item.id}
                    className="group relative aspect-[9/16] cursor-pointer overflow-hidden rounded-lg"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3">
                      <p className="line-clamp-2 text-sm font-semibold text-white">{item.title}</p>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                        <span className="truncate">{item.creator}</span>
                        <span aria-hidden="true">&middot;</span>
                        <Eye className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{item.views}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </main>
  );
}

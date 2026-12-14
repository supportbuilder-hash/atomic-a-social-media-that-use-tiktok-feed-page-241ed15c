"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Heart, Mail, GitBranch, Bell, Eye, Star, ArrowRight, FileText, User } from 'lucide-react';
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { BRAND } from "@/lib/data";

type FeedPost = {
  creator: string;
  handle: string;
  caption: string;
  image: string;
  likes: string;
  comments: string;
};

type ExperienceItem = {
  icon: string;
  title: string;
  description: string;
  href: string;
  cta: string;
};

type NotificationItem = {
  type: string;
  text: string;
  time: string;
};

const EXPERIENCE_ICON_MAP: Record<string, ReactNode> = {
  feed: <Eye className="h-6 w-6" aria-hidden="true" />,
  messages: <Mail className="h-6 w-6" aria-hidden="true" />,
  groups: <GitBranch className="h-6 w-6" aria-hidden="true" />,
  notifications: <Bell className="h-6 w-6" aria-hidden="true" />,
};

const NOTIFICATION_ICON_MAP: Record<string, ReactNode> = {
  like: <Heart className="h-4 w-4" aria-hidden="true" />,
  message: <Mail className="h-4 w-4" aria-hidden="true" />,
  group: <GitBranch className="h-4 w-4" aria-hidden="true" />,
  system: <Bell className="h-4 w-4" aria-hidden="true" />,
};

export default function HomePage() {
  const t = useTranslations();

  const feedItems = (
    Array.isArray(t.raw("home.feed.items")) ? t.raw("home.feed.items") : []
  ) as FeedPost[];

  const experienceItems = (
    Array.isArray(t.raw("home.experience.items")) ? t.raw("home.experience.items") : []
  ) as ExperienceItem[];

  const notificationItems = (
    Array.isArray(t.raw("home.notifications.items")) ? t.raw("home.notifications.items") : []
  ) as NotificationItem[];

  const feedCard = experienceItems[0];
  const restExperience = experienceItems.slice(1);

  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <Reveal>
        <section id="hero" className="relative overflow-hidden bg-mesh">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 md:py-32 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="inline-flex items-center rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t("home.hero.eyebrow")}
              </span>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-gradient">{BRAND.name}</span>{" "}
                {t("home.hero.title")}
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {t("home.hero.subtitle")}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="#feed"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {t("home.hero.primaryCta")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/profile"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-accent motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {t("home.hero.secondaryCta")}
                </Link>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-xs items-center justify-center gap-3 lg:max-w-sm">
              <div className="glass-strong relative aspect-[9/16] w-full overflow-hidden rounded-2xl shadow-glow">
                <img
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/9006a12ac6ac446c9b61b3613be34b14.jpg"
                  alt="Creator performing a short video clip on muona"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-sm font-semibold text-white">
                    {t("home.hero.mockHandle")}
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    {t("home.hero.mockCaption")}
                  </p>
                </div>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col items-center gap-5 pb-6"
              >
                <motion.div variants={fadeInUp} className="flex flex-col items-center gap-1 text-foreground">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-glow">
                    <Heart className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {t("home.hero.mockLikes")}
                  </span>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex flex-col items-center gap-1 text-foreground">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-glow">
                    <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {t("home.hero.mockComments")}
                  </span>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex flex-col items-center gap-1 text-foreground">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-glow">
                    <Star className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex flex-col items-center gap-1 text-foreground">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-glow">
                    <User className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Feed showcase */}
      <Reveal>
        <section id="feed" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("home.feed.eyebrow")}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              {t("home.feed.title")}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t("home.feed.subtitle")}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {feedItems.map((post, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <article className="surface-elevated group relative aspect-[9/16] overflow-hidden rounded-2xl border border-border bg-card">
                  <img
                    src={post.image}
                    alt={`${post.creator ?? "Creator"}: ${post.caption ?? ""}`}
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="truncate text-xs font-semibold text-white">{post.handle}</p>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-white/85">
                      {post.caption}
                    </p>
                    <div className="mt-2 flex items-center gap-3 text-[11px] font-medium text-white/90">
                      <span className="flex items-center gap-1">
                        <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.comments}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Core experiences bento */}
      <Reveal>
        <section id="experience" className="bg-muted/40 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t("home.experience.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                {t("home.experience.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("home.experience.subtitle")}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6">
              {feedCard && (
                <Reveal>
                  <Link
                    href={feedCard.href}
                    className="surface-elevated group flex flex-col items-start gap-6 rounded-2xl border border-border bg-card p-8 transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none sm:flex-row sm:items-center"
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {EXPERIENCE_ICON_MAP[feedCard.icon] ?? <Eye className="h-6 w-6" aria-hidden="true" />}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold tracking-tight">{feedCard.title}</h3>
                      <p className="mt-2 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                        {feedCard.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                        {feedCard.cta}
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {restExperience.map((item, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <Link
                      href={item.href}
                      className="surface-elevated group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        {EXPERIENCE_ICON_MAP[item.icon] ?? <Bell className="h-6 w-6" aria-hidden="true" />}
                      </span>
                      <h3 className="mt-5 text-lg font-semibold tracking-tight">{item.title}</h3>
                      <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                        {item.cta}
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Notifications spotlight */}
      <Reveal>
        <section id="notifications-preview" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t("home.notifications.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                {t("home.notifications.title")}
              </h2>
              <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
                {t("home.notifications.subtitle")}
              </p>
              <Link
                href="/notifications"
                className="mt-7 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-accent motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("home.notifications.ctaLabel")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-2xl border border-border bg-card p-3 shadow-glow">
              <ul className="divide-y divide-border">
                {notificationItems.map((n, i) => (
                  <li key={i} className="flex items-center gap-4 px-3 py-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      {NOTIFICATION_ICON_MAP[n.type] ?? <Bell className="h-4 w-4" aria-hidden="true" />}
                    </span>
                    <span className="flex-1 text-sm text-foreground">{n.text}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Final CTA */}
      <Reveal>
        <section id="join" className="mx-auto max-w-7xl px-6 pb-24 md:pb-32">
          <div className="rounded-2xl bg-gradient-brand px-8 py-16 text-center text-primary-foreground shadow-glow sm:px-16">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              {t("home.cta.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-primary-foreground/85">
              {t("home.cta.subtitle")}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/profile"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("home.cta.primaryCta")}
              </Link>
              <Link
                href="/groups"
                className="glass inline-flex items-center justify-center whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("home.cta.secondaryCta")}
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
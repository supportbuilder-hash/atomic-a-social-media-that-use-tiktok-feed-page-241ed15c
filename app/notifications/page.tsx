"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Heart, Edit, User, Mail, Bell, Check, Trash2, X } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

type NotificationType = "like" | "comment" | "follow" | "message";

type NotificationItem = {
  id: string;
  type: NotificationType;
  actor: string;
  action: string;
  timestamp: string;
  read: boolean;
};

const FILTER_TYPES: readonly ["all", "like", "comment", "follow", "message"] = [
  "all",
  "like",
  "comment",
  "follow",
  "message",
];

function iconForType(type: NotificationType) {
  switch (type) {
    case "like":
      return Heart;
    case "comment":
      return Edit;
    case "follow":
      return User;
    case "message":
      return Mail;
    default:
      return Bell;
  }
}

export default function NotificationsPage() {
  const t = useTranslations();

  const rawItems = t.raw("notifications.items");
  const initialItems: NotificationItem[] = Array.isArray(rawItems) ? rawItems : [];

  const rawFilters = t.raw("notifications.filters");
  const filterLabels: string[] = Array.isArray(rawFilters) ? rawFilters : [];

  const [notifications, setNotifications] = useState<NotificationItem[]>(initialItems);
  const [activeFilter, setActiveFilter] = useState<NotificationType | "all">("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filtered =
    activeFilter === "all" ? notifications : notifications.filter((n) => n.type === activeFilter);

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const dismiss = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <Reveal>
          <header className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-end sm:justify-between md:p-8">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {t("notifications.title")}
              </h1>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {t("notifications.subtitle")}
              </p>
              {unreadCount > 0 && (
                <span className="mt-3 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {t("notifications.unreadBadge", { count: unreadCount })}
                </span>
              )}
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {t("notifications.markAllRead")}
              </button>
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t("notifications.clearAll")}
              </button>
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.05}>
          <nav aria-label="Notification filters" className="my-8 flex gap-2 overflow-x-auto rounded-2xl border border-border bg-card p-3 md:p-4">
            {FILTER_TYPES.map((type, i) => {
              const label = filterLabels[i] ?? type;
              const isActive = activeFilter === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setActiveFilter(type)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-card p-4 md:p-6">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <Bell className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-foreground">{t("notifications.emptyTitle")}</p>
                <p className="max-w-xs text-sm text-muted-foreground">{t("notifications.emptyBody")}</p>
              </div>
            ) : (
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col"
              >
                {filtered.map((item) => {
                  const Icon = iconForType(item.type);
                  return (
                    <motion.li
                      key={item.id}
                      variants={fadeInUp}
                      className={cn(
                        "group flex items-center gap-4 border-b border-border/60 py-4 last:border-b-0 transition-colors",
                        !item.read && "bg-primary/[0.03]"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => markAsRead(item.id)}
                        className="flex min-w-0 flex-1 items-center gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                        aria-label={`${item.actor} ${item.action}`}
                      >
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                            item.read ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary"
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm leading-relaxed text-foreground">
                          <span className="font-semibold">{item.actor}</span>{" "}
                          <span className={cn(item.read ? "text-muted-foreground" : "text-foreground/80")}>
                            {item.action}
                          </span>
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground">{item.timestamp}</span>
                        {!item.read && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => dismiss(item.id)}
                        aria-label={t("notifications.dismiss")}
                        className="shrink-0 rounded-full p-1.5 text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover:opacity-100"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>
            )}
          </div>
        </Reveal>
      </div>
    </main>
  );
}

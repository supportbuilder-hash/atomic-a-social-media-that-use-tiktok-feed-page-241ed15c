"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Info, Search, Star, User, X, ArrowUp } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type Role = "admin" | "member";

interface Member {
  id: string;
  name: string;
  role: Role;
  online: boolean;
  colorIdx: number;
}

interface GroupMessage {
  id: string;
  senderId: string;
  text: string;
  time: string;
}

interface Group {
  id: string;
  name: string;
  description: string;
  colorIdx: number;
  members: Member[];
  messages: GroupMessage[];
  unread: number;
}

const AVATAR_STYLES = [
  "bg-primary/15 text-primary",
  "bg-secondary text-secondary-foreground",
  "bg-accent/20 text-foreground",
];

function avatarStyle(idx: number): string {
  return AVATAR_STYLES[idx % AVATAR_STYLES.length] ?? AVATAR_STYLES[0] ?? "bg-muted text-foreground";
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const second = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${second}`.toUpperCase();
}

const GROUPS: Group[] = [
  {
    id: "design-crew",
    name: "Design Crew",
    description: "Visual critiques, moodboards and shipping polished pixels together.",
    colorIdx: 0,
    unread: 3,
    members: [
      { id: "mia", name: "Mia Torres", role: "admin", online: true, colorIdx: 0 },
      { id: "leo", name: "Leo Hart", role: "member", online: true, colorIdx: 1 },
      { id: "nadia", name: "Nadia Kwan", role: "member", online: false, colorIdx: 2 },
      { id: "sam", name: "Sam Okoye", role: "member", online: false, colorIdx: 1 },
    ],
    messages: [
      { id: "m1", senderId: "mia", text: "Pushed the new onboarding flow to Figma, take a look when you can.", time: "9:12 AM" },
      { id: "m2", senderId: "mia", text: "Mostly tweaked the empty states.", time: "9:13 AM" },
      { id: "m3", senderId: "leo", text: "Looks clean! Love the new icon set.", time: "9:20 AM" },
      { id: "m4", senderId: "me", text: "Agreed, the spacing feels a lot calmer now.", time: "9:24 AM" },
      { id: "m5", senderId: "nadia", text: "Can we sync the color tokens with the marketing site too?", time: "9:31 AM" },
    ],
  },
  {
    id: "weekend-hikers",
    name: "Weekend Hikers",
    description: "Trail plans, weather checks and post-hike brunch debates.",
    colorIdx: 1,
    unread: 0,
    members: [
      { id: "jon", name: "Jon Ribeiro", role: "admin", online: false, colorIdx: 2 },
      { id: "ava", name: "Ava Lindqvist", role: "member", online: true, colorIdx: 0 },
      { id: "ken", name: "Ken Osei", role: "member", online: true, colorIdx: 1 },
    ],
    messages: [
      { id: "m1", senderId: "jon", text: "Ridge trail this Saturday, 7am meetup at the lot?", time: "6:02 PM" },
      { id: "m2", senderId: "ava", text: "Works for me, bringing the good coffee this time.", time: "6:10 PM" },
      { id: "m3", senderId: "me", text: "Count me in, checking the forecast now.", time: "6:15 PM" },
    ],
  },
  {
    id: "family",
    name: "Family",
    description: "The group that never sleeps. Photos, plans and running jokes.",
    colorIdx: 2,
    unread: 12,
    members: [
      { id: "mom", name: "Grace", role: "admin", online: true, colorIdx: 1 },
      { id: "dad", name: "Tomas", role: "member", online: false, colorIdx: 2 },
      { id: "ren", name: "Ren", role: "member", online: true, colorIdx: 0 },
    ],
    messages: [
      { id: "m1", senderId: "mom", text: "Dinner Sunday at 6, everyone bring a side please.", time: "11:02 AM" },
      { id: "m2", senderId: "ren", text: "I'll bring the dessert again since nobody else will.", time: "11:05 AM" },
      { id: "m3", senderId: "ren", text: "Already thinking about the lemon tart.", time: "11:05 AM" },
      { id: "m4", senderId: "dad", text: "Count me in, saving room for it already.", time: "11:40 AM" },
      { id: "m5", senderId: "me", text: "I'll handle the salad this time.", time: "11:42 AM" },
    ],
  },
  {
    id: "physics-study",
    name: "Study Group \u00b7 Physics",
    description: "Problem sets, exam prep and the occasional existential crisis.",
    colorIdx: 0,
    unread: 1,
    members: [
      { id: "priya", name: "Priya Nair", role: "admin", online: true, colorIdx: 0 },
      { id: "theo", name: "Theo Baptiste", role: "member", online: false, colorIdx: 1 },
      { id: "wei", name: "Wei Zhang", role: "member", online: true, colorIdx: 2 },
    ],
    messages: [
      { id: "m1", senderId: "priya", text: "Problem set 6 is rough, anyone cracked question 4?", time: "8:45 PM" },
      { id: "m2", senderId: "wei", text: "Try writing the energy conservation equation first.", time: "8:52 PM" },
      { id: "m3", senderId: "me", text: "That actually unlocked it, thank you.", time: "8:58 PM" },
    ],
  },
  {
    id: "startup-founders",
    name: "Startup Founders",
    description: "A small, honest circle trading notes on building things that last.",
    colorIdx: 1,
    unread: 0,
    members: [
      { id: "dara", name: "Dara Mensah", role: "admin", online: true, colorIdx: 2 },
      { id: "yusuf", name: "Yusuf Demir", role: "member", online: true, colorIdx: 0 },
      { id: "ines", name: "Ines Carvalho", role: "member", online: false, colorIdx: 1 },
      { id: "oli", name: "Oli Bennett", role: "member", online: false, colorIdx: 2 },
    ],
    messages: [
      { id: "m1", senderId: "dara", text: "Closed our first ten paying customers this week.", time: "2:10 PM" },
      { id: "m2", senderId: "yusuf", text: "Huge. What finally moved the needle?", time: "2:14 PM" },
      { id: "m3", senderId: "dara", text: "Honestly just slower, more personal onboarding calls.", time: "2:16 PM" },
      { id: "m4", senderId: "me", text: "Makes sense, worth doubling down on for now.", time: "2:20 PM" },
    ],
  },
  {
    id: "book-club",
    name: "Book Club",
    description: "One book a month, zero judgment if you only finished half.",
    colorIdx: 2,
    unread: 0,
    members: [
      { id: "clara", name: "Clara Dunn", role: "admin", online: false, colorIdx: 0 },
      { id: "hugo", name: "Hugo Santini", role: "member", online: true, colorIdx: 1 },
    ],
    messages: [
      { id: "m1", senderId: "clara", text: "Chapter 9 destroyed me, no spoilers please.", time: "7:30 PM" },
      { id: "m2", senderId: "hugo", text: "I'm only on chapter 5, please for the love of books no spoilers.", time: "7:33 PM" },
      { id: "m3", senderId: "me", text: "Lips sealed. See you both at the meetup Thursday.", time: "7:40 PM" },
    ],
  },
];

function groupConsecutive(messages: GroupMessage[]): { senderId: string; items: GroupMessage[] }[] {
  const blocks: { senderId: string; items: GroupMessage[] }[] = [];
  for (const message of messages) {
    const last = blocks[blocks.length - 1];
    if (last && last.senderId === message.senderId) {
      last.items.push(message);
    } else {
      blocks.push({ senderId: message.senderId, items: [message] });
    }
  }
  return blocks;
}

export default function GroupsPage() {
  const t = useTranslations();
  const [search, setSearch] = useState("");
  const [activeGroupId, setActiveGroupId] = useState<string>(GROUPS[0]?.id ?? "");
  const [showInfo, setShowInfo] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messagesByGroup, setMessagesByGroup] = useState<Record<string, GroupMessage[]>>(() =>
    Object.fromEntries(GROUPS.map((g) => [g.id, g.messages])),
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fallbackGroup = GROUPS[0] as Group;
  const activeGroup = GROUPS.find((g) => g.id === activeGroupId) ?? fallbackGroup;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [activeGroupId, messagesByGroup]);

  const filteredGroups = GROUPS.filter((g) =>
    g.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const currentMessages = messagesByGroup[activeGroup.id] ?? activeGroup.messages;
  const blocks = groupConsecutive(currentMessages);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;
    const newMessage: GroupMessage = {
      id: `local-${Date.now()}`,
      senderId: "me",
      text,
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    };
    setMessagesByGroup((prev) => ({
      ...prev,
      [activeGroup.id]: [...(prev[activeGroup.id] ?? activeGroup.messages), newMessage],
    }));
    setInputValue("");
  }

  function memberName(senderId: string): string {
    if (senderId === "me") return "You";
    return activeGroup.members.find((m) => m.id === senderId)?.name ?? senderId;
  }

  function memberColorIdx(senderId: string): number {
    return activeGroup.members.find((m) => m.id === senderId)?.colorIdx ?? 0;
  }

  return (
    <main className="mx-auto flex h-[calc(100vh-4rem)] max-w-7xl gap-4 p-4 md:gap-6">
      <Reveal className="hidden w-72 shrink-0 flex-col rounded-2xl border border-border bg-card md:flex">
        <div className="flex items-center gap-2 border-b border-border p-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("groups.search", { defaultValue: "Search groups" }) as string}
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredGroups.map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveGroupId(g.id)}
              className={cn(
                "flex w-full items-center gap-3 border-b border-border/50 p-3 text-left transition-colors hover:bg-accent/10",
                g.id === activeGroup.id && "bg-accent/15",
              )}
            >
              <span
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                  avatarStyle(g.colorIdx),
                )}
              >
                {initials(g.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium">{g.name}</span>
                  {g.unread > 0 && (
                    <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] font-semibold text-primary-foreground">
                      {g.unread}
                    </span>
                  )}
                </span>
                <span className="block truncate text-xs text-muted-foreground">{g.description}</span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal className="flex min-w-0 flex-1 flex-col rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                avatarStyle(activeGroup.colorIdx),
              )}
            >
              {initials(activeGroup.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{activeGroup.name}</p>
              <p className="truncate text-xs text-muted-foreground">{activeGroup.members.length} members</p>
            </div>
          </div>
          <button
            onClick={() => setShowInfo((v) => !v)}
            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent/10 hover:text-foreground"
          >
            {showInfo ? <X className="h-4 w-4" /> : <Info className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {blocks.map((block, idx) => (
            <div key={idx} className={cn("flex", block.senderId === "me" ? "justify-end" : "justify-start")}>
              <div className="max-w-[75%] space-y-1">
                {block.senderId !== "me" && (
                  <p className="px-1 text-xs font-medium text-muted-foreground">{memberName(block.senderId)}</p>
                )}
                {block.items.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "rounded-2xl px-3 py-2 text-sm",
                      block.senderId === "me"
                        ? "bg-primary text-primary-foreground"
                        : avatarStyle(memberColorIdx(block.senderId)),
                    )}
                  >
                    {msg.text}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border p-3">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t("groups.messagePlaceholder", { defaultValue: "Message" }) as string}
            className="w-full rounded-full border border-border bg-background px-4 py-2 text-sm outline-none"
          />
          <button
            type="submit"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </form>
      </Reveal>

      <AnimatePresence>
        {showInfo && (
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            className="hidden w-72 shrink-0 flex-col rounded-2xl border border-border bg-card p-4 lg:flex"
          >
            <div className="flex flex-col items-center gap-2 border-b border-border pb-4">
              <span
                className={cn(
                  "flex h-16 w-16 items-center justify-center rounded-full text-lg font-semibold",
                  avatarStyle(activeGroup.colorIdx),
                )}
              >
                {initials(activeGroup.name)}
              </span>
              <p className="text-sm font-semibold">{activeGroup.name}</p>
              <p className="text-center text-xs text-muted-foreground">{activeGroup.description}</p>
            </div>
            <div className="mt-4 space-y-2 overflow-y-auto">
              {activeGroup.members.map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-accent/10">
                  <span
                    className={cn(
                      "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                      avatarStyle(m.colorIdx),
                    )}
                  >
                    {initials(m.name)}
                    {m.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-emerald-500" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm">{m.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{m.role}</p>
                  </div>
                  {m.role === "admin" && <Star className="h-3.5 w-3.5 shrink-0 text-primary" />}
                  {m.role !== "admin" && <User className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
                </div>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </main>
  );
}

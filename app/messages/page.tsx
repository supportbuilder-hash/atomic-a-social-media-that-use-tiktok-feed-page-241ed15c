"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Search, ArrowLeft, ArrowRight, Plus, Image as ImageIcon, Sparkles, Check } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type ChatItem = {
  id: string;
  name: string;
  avatar: string;
  preview: string;
  time: string;
  unread: number;
  online: boolean;
};

type ChatMessage = {
  sender: "me" | "them";
  text: string;
  time: string;
  read?: boolean;
};

type ConversationGroup = {
  chatId: string;
  messages: ChatMessage[];
};

export default function MessagesPage() {
  const t = useTranslations();

  const chats = (Array.isArray(t.raw("dm.chats")) ? t.raw("dm.chats") : []) as ChatItem[];
  const conversations = (Array.isArray(t.raw("dm.conversations")) ? t.raw("dm.conversations") : []) as ConversationGroup[];

  const [activeChatId, setActiveChatId] = useState<string>(chats[0]?.id ?? "");
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [messageText, setMessageText] = useState("");
  const [extraMessages, setExtraMessages] = useState<Record<string, ChatMessage[]>>({});
  const [readChatIds, setReadChatIds] = useState<Set<string>>(new Set());

  const filteredChats = chats.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const activeChat = chats.find((c) => c.id === activeChatId);
  const activeConversation = conversations.find((c) => c.chatId === activeChatId);
  const baseMessages = activeConversation?.messages ?? [];
  const allMessages: ChatMessage[] = [...baseMessages, ...(extraMessages[activeChatId] ?? [])];

  function handleSelectChat(id: string) {
    setActiveChatId(id);
    setMobileView("chat");
    setReadChatIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }

  function handleSend() {
    const trimmed = messageText.trim();
    if (!trimmed || !activeChatId) return;
    setExtraMessages((prev) => ({
      ...prev,
      [activeChatId]: [
        ...(prev[activeChatId] ?? []),
        { sender: "me", text: trimmed, time: t("dm.input.nowLabel"), read: false },
      ],
    }));
    setMessageText("");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <Reveal>
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t("dm.title")}
          </h1>
          <p className="mt-2 max-w-xl text-pretty text-sm text-muted-foreground md:text-base">
            {t("dm.subtitle")}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="flex h-[78vh] min-h-[560px] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)]">
          {/* Chat list sidebar */}
          <div
            className={cn(
              "w-full flex-col border-r-2 border-border bg-muted/20 lg:flex lg:w-80 lg:shrink-0",
              mobileView === "chat" ? "hidden" : "flex",
            )}
          >
            <div className="border-b border-border p-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("dm.searchPlaceholder")}
                  aria-label={t("dm.searchPlaceholder")}
                  className="w-full rounded-full border border-border bg-background py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3">
              {filteredChats.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-medium text-foreground">{t("dm.emptyResults.title")}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{t("dm.emptyResults.subtitle")}</p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {filteredChats.map((chat) => {
                    const unread = readChatIds.has(chat.id) ? 0 : chat.unread;
                    const isActive = chat.id === activeChatId;
                    return (
                      <li key={chat.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectChat(chat.id)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-muted/60",
                            isActive && "bg-primary/10",
                          )}
                        >
                          <span className="relative inline-block h-12 w-12 shrink-0">
                            <img
                              src={chat.avatar}
                              alt={chat.name}
                              className={cn(
                                "h-12 w-12 rounded-full object-cover ring-2",
                                isActive ? "ring-primary/40" : "ring-transparent",
                              )}
                            />
                            {chat.online && (
                              <span
                                className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-primary"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="truncate text-sm font-semibold text-foreground">{chat.name}</span>
                              <span className="shrink-0 text-xs text-muted-foreground">{chat.time}</span>
                            </span>
                            <span className="mt-0.5 flex items-center justify-between gap-2">
                              <span className="truncate text-xs text-muted-foreground">{chat.preview}</span>
                              {unread > 0 && (
                                <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                                  {unread}
                                </span>
                              )}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* Conversation panel */}
          <div
            className={cn(
              "flex-1 flex-col bg-card lg:flex",
              mobileView === "list" ? "hidden" : "flex",
            )}
          >
            {activeChat ? (
              <>
                <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-border bg-card/95 p-4 backdrop-blur">
                  <button
                    type="button"
                    onClick={() => setMobileView("list")}
                    aria-label={t("dm.backLabel")}
                    className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted/60 hover:text-foreground lg:hidden"
                  >
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <span className="relative inline-block h-10 w-10 shrink-0">
                    <img
                      src={activeChat.avatar}
                      alt={activeChat.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    {activeChat.online && (
                      <span
                        className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{activeChat.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {activeChat.online ? t("dm.status.online") : t("dm.status.offline")}
                    </p>
                  </div>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto p-4">
                  {allMessages.map((msg, i) => (
                    <motion.div
                      key={`msg-${i}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.02 }}
                      className={cn("flex", msg.sender === "me" ? "justify-end" : "justify-start")}
                    >
                      <div className={cn("flex max-w-[75%] flex-col", msg.sender === "me" ? "items-end" : "items-start")}>
                        <div
                          className={cn(
                            "rounded-2xl px-4 py-2 text-sm leading-relaxed",
                            msg.sender === "me"
                              ? "rounded-br-sm bg-primary text-primary-foreground"
                              : "rounded-bl-sm bg-muted text-foreground",
                          )}
                        >
                          {msg.text}
                        </div>
                        <div
                          className={cn(
                            "mt-1 flex items-center gap-1 text-[10px]",
                            msg.sender === "me" ? "text-muted-foreground" : "text-muted-foreground",
                          )}
                        >
                          <span>{msg.time}</span>
                          {msg.sender === "me" && (
                            <span
                              className={cn(
                                "relative inline-flex h-3 w-4",
                                msg.read ? "text-primary" : "text-muted-foreground/60",
                              )}
                              aria-hidden="true"
                            >
                              <Check className="absolute left-0 h-3 w-3" />
                              <Check className="absolute left-1.5 h-3 w-3" />
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="sticky bottom-0 border-t border-border bg-card p-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={t("dm.input.attachLabel")}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted/60 hover:text-foreground"
                    >
                      <Plus className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={t("dm.input.photoLabel")}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted/60 hover:text-foreground"
                    >
                      <ImageIcon className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={t("dm.input.emojiLabel")}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted/60 hover:text-foreground"
                    >
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <input
                      type="text"
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      placeholder={t("dm.input.placeholder")}
                      aria-label={t("dm.input.placeholder")}
                      className="flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <button
                      type="button"
                      onClick={handleSend}
                      disabled={!messageText.trim()}
                      aria-label={t("dm.input.sendLabel")}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
                    >
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <p className="text-sm font-medium text-foreground">{t("dm.noChatSelected.title")}</p>
                <p className="mt-1 text-xs text-muted-foreground">{t("dm.noChatSelected.subtitle")}</p>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </main>
  );
}

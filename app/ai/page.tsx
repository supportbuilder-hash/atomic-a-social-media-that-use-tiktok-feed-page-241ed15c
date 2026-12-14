"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Sparkles, Loader2, Copy, GitBranch, CheckCircle2, Code2 } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import FeatureGrid, { type FeatureItem } from "@/components/blocks/FeatureGrid";

type LanguageOption = "javascript" | "typescript" | "python" | "html-css";

const LANGUAGE_OPTIONS: { value: LanguageOption; label: string }[] = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "html-css", label: "HTML / CSS" },
];

const GENERATE_DELAY_MS = 900;
const PUSH_DELAY_MS = 1200;
const PUSH_RESET_DELAY_MS = 2000;
const COPY_RESET_DELAY_MS = 1500;

const DEMO_SNIPPETS: Record<LanguageOption, string> = {
  javascript: `function sortItemsByValue(items) {
  return [...items].sort((a, b) => b.value - a.value);
}

const topItems = sortItemsByValue(items).slice(0, 5);
console.log(topItems);`,
  typescript: `interface Item {
  id: string;
  value: number;
}

function sortItemsByValue(items: Item[]): Item[] {
  return [...items].sort((a, b) => b.value - a.value);
}

const topItems = sortItemsByValue(items).slice(0, 5);`,
  python: `def sort_items_by_value(items):
    return sorted(items, key=lambda item: item["value"], reverse=True)

top_items = sort_items_by_value(items)[:5]
print(top_items)`,
  "html-css": `<div class="card">
  <h2 class="card__title">Top Items</h2>
  <ul class="card__list"></ul>
</div>

<style>
.card { border-radius: 12px; padding: 1.5rem; background: #fff; }
.card__title { font-weight: 700; margin-bottom: 0.75rem; }
</style>`,
};

type PushState = "idle" | "pushing" | "pushed";

export default function AiPage() {
  const t = useTranslations();

  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState<LanguageOption>("javascript");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [pushState, setPushState] = useState<PushState>("idle");

  const featureItems = (
    Array.isArray(t.raw("ai.features.items")) ? t.raw("ai.features.items") : []
  ) as FeatureItem[];

  const featureIcons = [
    <Code2 key="code2" className="h-6 w-6" aria-hidden="true" />,
    <GitBranch key="gitbranch" className="h-6 w-6" aria-hidden="true" />,
    <Sparkles key="sparkles" className="h-6 w-6" aria-hidden="true" />,
  ];

  const decoratedFeatureItems: FeatureItem[] = featureItems.map((item, index) => ({
    ...item,
    icon: featureIcons[index % featureIcons.length],
  }));

  function handleGenerate() {
    if (!description.trim() || isGenerating) return;
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedCode(DEMO_SNIPPETS[language]);
      setIsGenerating(false);
    }, GENERATE_DELAY_MS);
  }

  async function handleCopy() {
    if (!generatedCode) return;
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), COPY_RESET_DELAY_MS);
    } catch (error) {
      console.error("Failed to copy code:", error);
    }
  }

  function handlePushToGithub() {
    if (!generatedCode || pushState !== "idle") return;
    setPushState("pushing");
    setTimeout(() => {
      setPushState("pushed");
      setTimeout(() => setPushState("idle"), PUSH_RESET_DELAY_MS);
    }, PUSH_DELAY_MS);
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
        <Reveal>
          <section className="relative overflow-hidden rounded-lg bg-mesh px-6 py-10 md:px-10 md:py-14">
            <span className="inline-flex items-center rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("ai.eyebrow")}
            </span>
            <h1 className="mt-5 text-balance font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              <span className="text-gradient">{t("ai.title")}</span>
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              {t("ai.subtitle")}
            </p>
          </section>
        </Reveal>

        <Reveal delay={0.08}>
          <section className="mt-12 mx-auto max-w-3xl space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>{t("ai.title")}</CardTitle>
                <CardDescription>{t("ai.subtitle")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="ai-description">{t("ai.languageLabel")}</Label>
                  <Textarea
                    id="ai-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={t("ai.inputPlaceholder")}
                    rows={6}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ai-language">{t("ai.languageLabel")}</Label>
                  <Select
                    id="ai-language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as LanguageOption)}
                    options={LANGUAGE_OPTIONS}
                  />
                </div>
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || description.trim().length === 0}
                  className="w-full sm:w-auto"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      {t("ai.generating")}
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      {t("ai.generateButton")}
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex-row items-center justify-between gap-4">
                <CardTitle>{t("ai.resultTitle")}</CardTitle>
                <div className="flex shrink-0 items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                    disabled={!generatedCode}
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    {copied ? t("ai.copied") : t("ai.copyCode")}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handlePushToGithub}
                    disabled={!generatedCode || pushState === "pushing"}
                  >
                    {pushState === "pushing" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        {t("ai.pushing")}
                      </>
                    ) : pushState === "pushed" ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        {t("ai.pushed")}
                      </>
                    ) : (
                      <>
                        <GitBranch className="h-4 w-4" aria-hidden="true" />
                        {t("ai.pushToGithub")}
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {generatedCode ? (
                  <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
                    <code>{generatedCode}</code>
                  </pre>
                ) : (
                  <p className="text-sm text-muted-foreground">{t("ai.emptyState")}</p>
                )}
              </CardContent>
            </Card>
          </section>
        </Reveal>

        <FeatureGrid
          id="ai-features"
          eyebrow={t("ai.features.eyebrow")}
          title={t("ai.features.title")}
          items={decoratedFeatureItems}
          columns={3}
          variant="minimal"
        />
      </div>
    </main>
  );
}

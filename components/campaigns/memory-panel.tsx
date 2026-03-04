"use client";

import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMemories } from "@/hooks/use-memory";
import type { MemoryLayer } from "@/lib/types";
import { cn } from "@/lib/utils";

const TABS: { value: MemoryLayer; label: string }[] = [
  { value: "short_term", label: "Conversation" },
  { value: "working", label: "Working Memory" },
  { value: "long_term", label: "Insights" },
  { value: "archive", label: "Archive" },
];

function MemoryBubble({
  content,
  isProspect,
  date,
  tokens,
}: {
  content: string;
  isProspect: boolean;
  date: string;
  tokens: number;
}) {
  return (
    <div
      className={cn("flex", isProspect ? "justify-start" : "justify-end")}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-2.5",
          isProspect
            ? "rounded-bl-md bg-muted"
            : "rounded-br-md bg-blue-500/10 text-blue-50"
        )}
      >
        <p className="text-[13px] leading-relaxed">{content}</p>
        <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
          <span>{new Date(date).toLocaleDateString()}</span>
          <span>{tokens} tokens</span>
        </div>
      </div>
    </div>
  );
}

function MemoryEntry({
  content,
  date,
  tokens,
}: {
  content: string;
  date: string;
  tokens: number;
}) {
  return (
    <div className="rounded-lg border border-border/50 bg-muted/30 px-4 py-3">
      <p className="text-[13px] leading-relaxed">{content}</p>
      <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
        <span>{new Date(date).toLocaleDateString()}</span>
        <span>{tokens} tokens</span>
      </div>
    </div>
  );
}

export function MemoryPanel({ accountId }: { accountId: string }) {
  return (
    <Card className="border-border/50">
      <Tabs defaultValue="short_term" className="w-full">
        <TabsList className="w-full justify-start rounded-none border-b border-border/50 bg-transparent px-4">
          {TABS.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="rounded-none border-b-2 border-transparent px-3 py-2.5 text-[12px] data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {TABS.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-0">
            <MemoryTabContent accountId={accountId} layer={tab.value} />
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
}

function MemoryTabContent({
  accountId,
  layer,
}: {
  accountId: string;
  layer: MemoryLayer;
}) {
  const { data, isLoading } = useMemories(accountId, layer);

  if (isLoading) {
    return <div className="p-4 text-[13px] text-muted-foreground">Loading...</div>;
  }

  const memories = data?.memories ?? [];

  if (memories.length === 0) {
    return (
      <div className="p-8 text-center text-[13px] text-muted-foreground">
        No {layer.replace("_", " ")} memories recorded
      </div>
    );
  }

  const totalTokens = memories.reduce((sum, m) => sum + m.token_count, 0);

  return (
    <ScrollArea className="h-[400px]">
      <div className="space-y-3 p-4">
        <div className="text-[10px] text-muted-foreground text-right">
          {memories.length} entries &middot; {totalTokens} tokens
        </div>
        {memories.map((m) => {
          if (layer === "short_term") {
            const isProspect = m.content_text.startsWith("[PROSPECT REPLY]");
            const text = isProspect
              ? m.content_text.replace("[PROSPECT REPLY] ", "")
              : m.content_text;
            return (
              <MemoryBubble
                key={m.id}
                content={text}
                isProspect={isProspect}
                date={m.created_at}
                tokens={m.token_count}
              />
            );
          }
          return (
            <MemoryEntry
              key={m.id}
              content={m.content_text}
              date={m.created_at}
              tokens={m.token_count}
            />
          );
        })}
      </div>
    </ScrollArea>
  );
}

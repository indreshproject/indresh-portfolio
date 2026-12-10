"use client";

import { useState } from "react";
import { Check, Clock, Copy, Inbox, Mail } from "lucide-react";
import { toast } from "sonner";
import type { Message } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface InboxMessagesTabProps {
  messages: Message[];
}

function formatTimestamp(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function InboxMessagesTab({ messages }: InboxMessagesTabProps) {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  async function handleCopyEmail(id: number, email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(id);
      toast.success("Email copied to clipboard", { description: email });
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      toast.error("Could not copy email address");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Inbox Messages ({messages.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            Contact form submissions saved in Neon PostgreSQL, newest first.
          </p>
        </div>
        <Badge variant="outline" className="w-fit font-mono text-xs">
          {messages.length} {messages.length === 1 ? "submission" : "submissions"}
        </Badge>
      </div>

      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card/50 p-12 text-center">
          <div className="flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Inbox className="size-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              Inbox is empty
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Messages submitted via the portfolio contact form will appear here.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {messages.map((item) => {
            const isoTimestamp =
              item.createdAt instanceof Date
                ? item.createdAt.toISOString()
                : String(item.createdAt);
            const isCopied = copiedId === item.id;

            return (
              <Card key={item.id} className="border-border/80 shadow-2xs">
                <CardHeader className="flex flex-col gap-3 border-b border-border/60 bg-muted/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 space-y-1">
                    <CardTitle className="truncate text-base font-semibold">
                      {item.name}
                    </CardTitle>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1.5 font-medium text-foreground/85 hover:text-foreground hover:underline"
                      >
                        <Mail className="size-3.5" />
                        {item.email}
                      </a>
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        onClick={() => handleCopyEmail(item.id, item.email)}
                        aria-label={`Copy ${item.email}`}
                        className="h-6 gap-1 px-1.5 text-[11px]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="size-3 text-emerald-500" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="size-3.5" />
                    <time dateTime={isoTimestamp} suppressHydrationWarning>
                      {formatTimestamp(item.createdAt)}
                    </time>
                  </div>
                </CardHeader>

                <CardContent className="px-5 py-4">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
                    {item.message}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const CONTACT_EMAIL = "hello@indreshverma.dev";

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: CONTACT_EMAIL,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email", {
        description: `Reach out at ${CONTACT_EMAIL}`,
      });
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs font-medium">
              <span className="mr-2 inline-block size-2 rounded-full bg-emerald-500" />
              Senior Frontend Engineer · 4+ Years Experience
            </Badge>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Crafting Fast, Scalable Web Experiences
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I&apos;m Indresh Verma, a Senior Frontend Engineer with 4+ years of
            experience architecting resilient, high-throughput web applications
            using React, Next.js, TypeScript, and Tailwind CSS.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              View Selected Work
              <ArrowRight className="size-4" />
            </a>

            <Link
              href="/resume"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Download className="size-4" />
              Download Resume
            </Link>

            <Button
              type="button"
              variant="ghost"
              onClick={handleCopyEmail}
              className="h-11 gap-2 rounded-lg border border-transparent px-4 text-sm font-medium text-muted-foreground hover:border-border hover:bg-muted/60 hover:text-foreground"
            >
              {copied ? (
                <>
                  <Check className="size-4 text-emerald-500" />
                  Copied Email
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  Copy Email
                </>
              )}
            </Button>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-border/70 pt-8">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Experience
              </dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                4+ yrs
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Perf Boost
              </dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                +35%
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                API Reduction
              </dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                -40%
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

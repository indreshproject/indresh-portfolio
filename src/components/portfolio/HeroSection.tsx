"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download } from "lucide-react";
import { toast } from "sonner";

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
    <section className="relative overflow-hidden border-b border-gray-100 bg-gradient-to-b from-[#FAFAFA] via-white to-[#FFF7ED]/40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FFF7ED] via-[#FDF4F0] to-[#ECFDF5] opacity-80 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-[#ECFDF5] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#059669]">
            <span className="inline-block size-2 rounded-full bg-[#059669]" />
            Senior Frontend Engineer &bull; 4+ Years Experience
          </span>
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl lg:text-6xl lg:leading-[1.1]">
          Building{" "}
          <span className="brand-gradient-text">Fast, Scalable</span>
          <br className="hidden sm:inline" /> Web Experiences
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
          I&apos;m Indresh Verma — architecting high-throughput, accessible
          products with React 19, Next.js App Router, TypeScript, and Neon
          PostgreSQL.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#projects"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#059669] px-7 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
          >
            View Selected Work
            <ArrowRight className="size-4" />
          </a>

          <Link
            href="/resume"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 text-sm font-semibold text-[#111827] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA580C]/40 hover:bg-[#FFF7ED]/50 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
          >
            <Download className="size-4 text-[#EA580C]" />
            Download Resume
          </Link>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-gray-200/80 bg-[#FAFAFA] px-5 text-sm font-medium text-[#4B5563] transition-all duration-200 hover:border-gray-300 hover:bg-white hover:text-[#111827]"
          >
            {copied ? (
              <>
                <Check className="size-4 text-[#059669]" />
                <span className="text-[#059669] font-semibold">Copied Email</span>
              </>
            ) : (
              <>
                <Copy className="size-4" />
                Copy Email
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

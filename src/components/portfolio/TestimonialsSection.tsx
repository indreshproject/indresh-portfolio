"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    quote:
      "Indresh consistently elevates frontend architecture. His migration of our core dashboard to Next.js App Router and normalized caching cut redundant API calls by 40% while making every interaction feel instantaneous.",
    author: "Rajesh Sharma",
    role: "Engineering Manager, Tech Mahindra",
  },
  {
    quote:
      "One of the most reliable senior engineers I've partnered with. Indresh pairs deep React & TypeScript mastery with a sharp eye for accessible UI/UX, shipping complex workflows ahead of schedule with near-zero regressions.",
    author: "Ananya Verma",
    role: "Product Lead, Enterprise Platforms",
  },
  {
    quote:
      "Beyond writing clean, type-safe code, Indresh raised the bar for the entire squad through thoughtful code reviews, shared design-system primitives, and measurable Core Web Vitals improvements.",
    author: "Vikram Patel",
    role: "Principal Solutions Architect",
  },
] as const;

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  function handlePrev() {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  }

  function handleNext() {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  }

  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#F0FDF4] px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
          {/* Large subtle quotation mark watermark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-2 select-none font-serif text-[120px] leading-none text-[#059669]/10 sm:left-12 sm:text-[160px]"
          >
            &ldquo;
          </span>

          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#059669]">
              Recommendations
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              <span className="brand-gradient-text">What Leaders Say</span>
            </h2>

            <blockquote className="mt-8 text-lg font-medium leading-relaxed text-[#111827] sm:text-xl sm:leading-relaxed">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-7">
              <p className="text-sm font-bold text-[#111827]">
                {current.author}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4B5563]">
                {current.role}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous recommendation"
                className="inline-flex size-9 items-center justify-center rounded-full border border-emerald-200 bg-white text-[#111827] shadow-xs transition-all duration-200 hover:border-[#059669] hover:text-[#059669]"
              >
                <ChevronLeft className="size-4" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.author}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View recommendation from ${item.author}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "h-2.5 rounded-full transition-all duration-200",
                        isActive
                          ? "w-8 bg-[#059669]"
                          : "w-2.5 bg-emerald-200 hover:bg-emerald-300"
                      )}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next recommendation"
                className="inline-flex size-9 items-center justify-center rounded-full border border-emerald-200 bg-white text-[#111827] shadow-xs transition-all duration-200 hover:border-[#059669] hover:text-[#059669]"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

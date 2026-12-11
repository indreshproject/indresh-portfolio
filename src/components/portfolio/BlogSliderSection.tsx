"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import type { NormalizedBlog } from "@/lib/blogs";
import { MediaThumbnail } from "@/components/portfolio/MediaThumbnail";
import { cn } from "@/lib/utils";

function formatPublishedDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime()) || parsed.getTime() === 0) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

export function BlogSliderSection() {
  const [blogs, setBlogs] = useState<NormalizedBlog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const syncCarouselState = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", syncCarouselState);
    emblaApi.on("reInit", syncCarouselState);
    const rafId = requestAnimationFrame(syncCarouselState);
    return () => {
      cancelAnimationFrame(rafId);
      emblaApi.off("select", syncCarouselState);
      emblaApi.off("reInit", syncCarouselState);
    };
  }, [emblaApi, syncCarouselState]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
  }, [blogs, emblaApi]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBlogs() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/blogs", { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data = (await res.json()) as { blogs?: NormalizedBlog[] };
        setBlogs(Array.isArray(data.blogs) ? data.blogs : []);
      } catch (err) {
        if ((err as { name?: string }).name === "AbortError") return;
        setError("Unable to load articles right now.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadBlogs();
    return () => controller.abort();
  }, [reloadToken]);

  return (
    <section id="blogs" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              Writing
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="brand-gradient-text">From the Blog</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Notes on React 19 internals, Next.js App Router caching, TypeScript
              patterns, and frontend system design.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev || isLoading}
              aria-label="Previous articles"
              className="inline-flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#111827] shadow-xs transition-all duration-200 hover:border-[#059669] hover:text-[#059669] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext || isLoading}
              aria-label="Next articles"
              className="inline-flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#111827] shadow-xs transition-all duration-200 hover:border-[#059669] hover:text-[#059669] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="aspect-video w-full animate-pulse rounded-xl bg-gray-100" />
                <div className="mt-5 space-y-3">
                  <div className="h-4 w-24 animate-pulse rounded bg-gray-100" />
                  <div className="h-5 w-4/5 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-gray-200 bg-[#FAFAFA] p-12 text-center">
            <p className="text-sm text-[#4B5563]">{error}</p>
            <button
              type="button"
              onClick={() => setReloadToken((n) => n + 1)}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2 text-xs font-semibold text-[#111827] shadow-xs transition-colors hover:border-[#059669] hover:text-[#059669]"
            >
              <RefreshCw className="size-3.5" />
              Retry
            </button>
          </div>
        ) : blogs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-gray-200 bg-[#FAFAFA] p-12 text-center">
            <p className="text-sm text-[#4B5563]">
              No published articles available yet.
            </p>
          </div>
        ) : (
          <>
            <div
              ref={emblaRef}
              className="mt-10 cursor-grab overflow-hidden active:cursor-grabbing"
            >
              <div className="-ml-6 flex py-1">
                {blogs.map((post) => {
                  const isExternal = /^https?:\/\//i.test(post.url);
                  const formattedDate = formatPublishedDate(post.publishedAt);
                  const visibleTags = post.tags.slice(0, 3);

                  const cardBody = (
                    <article className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                      <div className="overflow-hidden rounded-xl border border-gray-100">
                        <MediaThumbnail
                          src={post.coverImage}
                          alt={post.title}
                          fallbackLabel={post.title}
                        />
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#4B5563]">
                        <span className="inline-flex items-center gap-1.5 text-[#059669]">
                          <Clock className="size-3.5" />
                          {post.readTime}
                        </span>
                        {formattedDate && <span>{formattedDate}</span>}
                      </div>

                      <h3 className="mt-2.5 line-clamp-2 text-lg font-bold leading-snug tracking-tight text-[#111827] transition-colors group-hover:text-[#059669]">
                        {post.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                        {post.excerpt}
                      </p>

                      {visibleTags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {visibleTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-gray-100 bg-[#FAFAFA] px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 border-t border-gray-100 pt-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C] transition-colors group-hover:text-[#059669]">
                          {isExternal ? (
                            <>
                              Read Article
                              <ExternalLink className="size-3.5" />
                            </>
                          ) : (
                            <>
                              Read Article
                              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </>
                          )}
                        </span>
                      </div>
                    </article>
                  );

                  return (
                    <div
                      key={post.id}
                      className="min-w-0 flex-[0_0_100%] pl-6 md:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
                    >
                      {isExternal ? (
                        <a
                          href={post.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block h-full"
                        >
                          {cardBody}
                        </a>
                      ) : (
                        <Link
                          href={`/blog/${post.slug}`}
                          className="block h-full"
                        >
                          {cardBody}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {scrollSnaps.length > 1 && (
              <div
                className="mt-8 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Blog carousel pagination"
              >
                {scrollSnaps.map((_, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => emblaApi?.scrollTo(idx)}
                      className={cn(
                        "h-2.5 rounded-full transition-all duration-200",
                        isActive
                          ? "w-8 bg-[#059669]"
                          : "w-2.5 bg-gray-200 hover:bg-gray-300"
                      )}
                    />
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import type { NormalizedBlog } from "@/lib/blogs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    <section id="blogs" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Writing
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Latest Engineering Articles
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Notes on React 19 internals, Next.js App Router caching, TypeScript
              patterns, and frontend system design.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev || isLoading}
              aria-label="Previous articles"
              className="size-10 rounded-full"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext || isLoading}
              aria-label="Next articles"
              className="size-10 rounded-full"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeleton) => (
              <Card key={skeleton} className="overflow-hidden border-border/70">
                <div className="aspect-video w-full animate-pulse bg-muted" />
                <CardHeader className="space-y-3">
                  <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                  <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="h-4 w-full animate-pulse rounded bg-muted" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border p-12 text-center">
            <p className="text-sm text-muted-foreground">{error}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setReloadToken((n) => n + 1)}
              className="gap-2"
            >
              <RefreshCw className="size-3.5" />
              Retry
            </Button>
          </div>
        ) : blogs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-border p-12 text-center">
            <p className="text-sm text-muted-foreground">
              No published articles available yet.
            </p>
          </div>
        ) : (
          <>
            <div
              ref={emblaRef}
              className="mt-10 overflow-hidden cursor-grab active:cursor-grabbing"
            >
              <div className="-ml-6 flex">
                {blogs.map((post) => {
                  const isExternal = /^https?:\/\//i.test(post.url);
                  const formattedDate = formatPublishedDate(post.publishedAt);
                  const visibleTags = post.tags.slice(0, 3);

                  const cardBody = (
                    <Card className="group flex h-full flex-col overflow-hidden border-border/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-md">
                      <div className="border-b border-border/60">
                        <MediaThumbnail
                          src={post.coverImage}
                          alt={post.title}
                          fallbackLabel={post.title}
                        />
                      </div>

                      <CardHeader className="pb-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="size-3.5" />
                            {post.readTime}
                          </span>
                          {formattedDate && <span>{formattedDate}</span>}
                        </div>

                        <CardTitle className="mt-2 line-clamp-2 text-lg leading-snug group-hover:underline group-hover:underline-offset-4">
                          {post.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="flex flex-1 flex-col justify-between gap-4 pb-5">
                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {post.excerpt}
                        </p>

                        {visibleTags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {visibleTags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="muted"
                                className="rounded-md px-2 py-0.5 text-[11px] font-normal"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>

                      <CardFooter className="border-t border-border/60 bg-muted/20 px-6 py-3.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
                          {isExternal ? (
                            <>
                              Read Article
                              <ExternalLink className="size-3.5" />
                            </>
                          ) : (
                            <>
                              Read Article
                              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </>
                          )}
                        </span>
                      </CardFooter>
                    </Card>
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
                        "h-2 rounded-full transition-all duration-200",
                        isActive
                          ? "w-7 bg-foreground"
                          : "w-2 bg-border hover:bg-muted-foreground/60"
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

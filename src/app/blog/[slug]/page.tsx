import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { getBlogBySlugFromDb } from "@/lib/blogs";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/portfolio/Navbar";
import { MediaThumbnail } from "@/components/portfolio/MediaThumbnail";
import { MarkdownContent } from "@/components/portfolio/MarkdownContent";
import { Footer } from "@/components/portfolio/Footer";

async function BlogArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlugFromDb(slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(post.publishedAt);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/#blogs"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Articles
      </Link>

      <header className="mt-8 space-y-5">
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            {formattedDate}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:leading-tight">
          {post.title}
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {post.excerpt}
        </p>

        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </header>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border">
        <MediaThumbnail
          src={post.coverImage}
          alt={post.title}
          fallbackLabel={post.title}
        />
      </div>

      <div className="mt-10 border-t border-border/70 pt-8">
        <MarkdownContent content={post.content} />
      </div>
    </article>
  );
}

function BlogArticleFallback() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 sm:px-6">
      <div className="h-4 w-32 animate-pulse rounded bg-muted" />
      <div className="h-10 w-4/5 animate-pulse rounded bg-muted" />
      <div className="h-5 w-full animate-pulse rounded bg-muted" />
      <div className="aspect-video w-full animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<BlogArticleFallback />}>
          <BlogArticle params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

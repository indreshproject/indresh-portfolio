"use client";

import { useState } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

interface MediaThumbnailProps {
  src?: string | null;
  alt: string;
  fallbackLabel?: string;
  className?: string;
}

export function MediaThumbnail({
  src,
  alt,
  fallbackLabel,
  className,
}: MediaThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const trimmedSrc = src?.trim() ?? "";
  const showFallback = !trimmedSrc || failedSrc === trimmedSrc;

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden bg-muted",
        className
      )}
    >
      {showFallback ? (
        <div
          aria-label={alt}
          className="relative flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-700 p-6 text-center text-zinc-100 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-950"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"
          />
          <Layers className="relative size-6 text-zinc-300" />
          <span className="relative line-clamp-1 max-w-[85%] text-xs font-medium tracking-wide text-zinc-200">
            {fallbackLabel || alt}
          </span>
        </div>
      ) : (
        <Image
          src={trimmedSrc}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={() => setFailedSrc(trimmedSrc)}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}

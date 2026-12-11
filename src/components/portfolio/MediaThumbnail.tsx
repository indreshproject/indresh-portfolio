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
        "relative aspect-video w-full overflow-hidden rounded-xl bg-[#FAFAFA]",
        className
      )}
    >
      {showFallback ? (
        <div
          aria-label={alt}
          className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#FFF7ED] via-[#FAFAFA] to-[#ECFDF5] p-6 text-center text-[#111827]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(#059669_1px,transparent_1px)] [background-size:18px_18px]"
          />
          <span className="relative inline-flex size-10 items-center justify-center rounded-xl bg-white/90 text-[#059669] shadow-xs ring-1 ring-emerald-200/70">
            <Layers className="size-5" />
          </span>
          <span className="relative line-clamp-1 max-w-[85%] text-xs font-semibold tracking-wide text-[#111827]">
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

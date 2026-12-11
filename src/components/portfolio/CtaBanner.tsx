import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function CtaBanner({
  heading = "Have an exciting project or role in mind?",
  subheading = "Let's build something fast, accessible, and scalable together.",
  ctaLabel = "Get In Touch",
  ctaHref = "/#contact",
}: CtaBannerProps) {
  return (
    <section className="bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="brand-gradient-bg relative overflow-hidden rounded-2xl px-6 py-9 shadow-sm sm:px-10 sm:py-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {heading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/90 sm:text-base">
                {subheading}
              </p>
            </div>

            <Link
              href={ctaHref}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#111827] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7ED] hover:shadow-md"
            >
              {ctaLabel}
              <ArrowRight className="size-4 text-[#059669]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

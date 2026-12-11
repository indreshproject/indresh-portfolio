import Link from "next/link";
import { Mail } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/portfolio/SocialIcons";
import { CONTACT_EMAIL } from "@/components/portfolio/HeroSection";

const QUICK_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Blogs", href: "/#blogs" },
] as const;

const RESOURCE_LINKS = [
  { label: "All Projects", href: "/projects" },
  { label: "Resume / CV", href: "/resume" },
  { label: "Get In Touch", href: "/#contact" },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#141413] text-gray-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#059669] font-mono text-xs font-bold text-white">
                IV
              </span>
              <span className="text-base font-bold tracking-tight">
                Indresh Verma
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
              Senior Frontend Engineer crafting fast, accessible, and scalable
              web applications with React 19, Next.js, TypeScript, and Neon
              PostgreSQL.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://github.com/indresh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-[#059669] hover:bg-[#059669] hover:text-white"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href="https://linkedin.com/in/indresh-verma"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-[#059669] hover:bg-[#059669] hover:text-white"
              >
                <LinkedInIcon className="size-4" />
              </a>
              <a
                href="https://x.com/indresh_dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
              >
                <XIcon className="size-4" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email Indresh Verma"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 transition-colors hover:text-[#10B981]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Resources &amp; Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 transition-colors hover:text-[#F97316]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1 text-gray-400">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-gray-400 sm:flex-row">
          <p>&copy; 2026 Indresh Verma. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Neon PostgreSQL.</p>
        </div>
      </div>
    </footer>
  );
}

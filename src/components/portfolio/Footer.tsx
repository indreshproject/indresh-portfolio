import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-muted/20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
        <p>© 2026 Indresh Verma. Built with Next.js, TypeScript, and Neon.</p>
        <div className="flex items-center gap-5">
          <Link href="/#projects" className="transition-colors hover:text-foreground">
            Projects
          </Link>
          <Link href="/#experience" className="transition-colors hover:text-foreground">
            Experience
          </Link>
          <Link href="/#blogs" className="transition-colors hover:text-foreground">
            Blogs
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

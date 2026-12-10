"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  FileText,
  FolderKanban,
  Inbox,
  Loader2,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { adminLogout } from "@/app/actions/portfolio";
import type { Blog, Message, Project } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectsManagerTab } from "@/components/admin/ProjectsManagerTab";
import { BlogsManagerTab } from "@/components/admin/BlogsManagerTab";
import { InboxMessagesTab } from "@/components/admin/InboxMessagesTab";

interface AdminDashboardProps {
  projects: Project[];
  blogs: Blog[];
  messages: Message[];
  externalBlogApiUrl: string | null;
}

export function AdminDashboard({
  projects,
  blogs,
  messages,
  externalBlogApiUrl,
}: AdminDashboardProps) {
  const router = useRouter();
  const [isLoggingOut, startLogoutTransition] = useTransition();

  function handleLogout() {
    startLogoutTransition(async () => {
      const result = await adminLogout();
      if (!result.ok) {
        toast.error(result.error);
        return;
      }

      toast.success("Signed out");
      router.refresh();
    });
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <ShieldCheck className="size-3.5 text-emerald-500" />
            Authenticated Session
          </div>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage portfolio projects, internal blog posts, and contact inbox messages in Neon DB.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            View Portfolio
            <ArrowUpRight className="size-4" />
          </Link>
          <Button
            type="button"
            variant="outline"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="h-9 gap-2 px-3.5"
          >
            {isLoggingOut ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Signing Out...
              </>
            ) : (
              <>
                <LogOut className="size-4" />
                Sign Out
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="mt-8">
        <Tabs defaultValue="projects">
          <TabsList aria-label="Admin sections">
            <TabsTrigger value="projects">
              <FolderKanban className="size-4" />
              Manage Projects
              <Badge variant="muted" className="ml-0.5 px-1.5 py-0 text-[11px]">
                {projects.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="blogs">
              <FileText className="size-4" />
              Manage Blogs
              <Badge variant="muted" className="ml-0.5 px-1.5 py-0 text-[11px]">
                {blogs.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="inbox">
              <Inbox className="size-4" />
              Inbox Messages
              <Badge variant="muted" className="ml-0.5 px-1.5 py-0 text-[11px]">
                {messages.length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            <ProjectsManagerTab projects={projects} />
          </TabsContent>

          <TabsContent value="blogs">
            <BlogsManagerTab
              blogs={blogs}
              externalBlogApiUrl={externalBlogApiUrl}
            />
          </TabsContent>

          <TabsContent value="inbox">
            <InboxMessagesTab messages={messages} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

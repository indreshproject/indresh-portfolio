"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { adminLogin } from "@/app/actions/portfolio";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AdminLoginCardProps {
  isConfigured: boolean;
}

export function AdminLoginCard({ isConfigured }: AdminLoginCardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await adminLogin(formData);
      if (!result.ok) {
        setError(result.error);
        toast.error(result.error);
        return;
      }

      toast.success("Signed in to Admin Dashboard");
      router.refresh();
    });
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 items-center justify-center px-4 py-16 sm:py-24">
      <Card className="w-full border-border/80 shadow-sm">
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto flex size-11 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground">
            <Lock className="size-5" />
          </div>
          <CardTitle className="text-xl font-semibold tracking-tight">
            Admin Access
          </CardTitle>
          <CardDescription>
            Enter the server <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">ADMIN_PASSWORD</code> to manage projects, blogs, and inbox messages.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {!isConfigured && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <span>
                <code className="font-mono font-semibold">ADMIN_PASSWORD</code> is not set in environment variables. Configure it in <code className="font-mono">.env.local</code> to enable sign-in.
              </span>
            </div>
          )}

          <form action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-password">Admin Password</Label>
              <div className="relative">
                <Input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter ADMIN_PASSWORD"
                  disabled={isPending || !isConfigured}
                  aria-invalid={Boolean(error)}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={isPending || !isConfigured}
              className="h-10 w-full gap-2"
            >
              {isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useRef, useState, useTransition } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/portfolio/SocialIcons";
import { toast } from "sonner";
import { submitContactMessage } from "@/app/actions/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL } from "@/components/portfolio/HeroSection";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "github.com/indresh",
    href: "https://github.com/indresh",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/indresh-verma",
    href: "https://linkedin.com/in/indresh-verma",
    icon: LinkedInIcon,
  },
  {
    label: "X / Twitter",
    handle: "@indresh_dev",
    href: "https://x.com/indresh_dev",
    icon: XIcon,
  },
] as const;

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: CONTACT_EMAIL,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  }

  function handleSubmit(formData: FormData) {
    setFormError(null);
    setFieldErrors({});
    setSubmitted(false);

    startTransition(async () => {
      const result = await submitContactMessage(formData);
      if (!result.ok) {
        setFormError(result.error);
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        toast.error(result.error);
        return;
      }

      setSubmitted(true);
      formRef.current?.reset();
      toast.success("Message sent!", {
        description: "Thanks for reaching out — I'll get back to you shortly.",
      });
    });
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Let&apos;s build something together
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Have a product idea, frontend architecture challenge, or Senior
                Frontend role in mind? Drop a message or reach out directly.
              </p>

              <div className="mt-6">
                <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
                  <span className="mr-2 inline-block size-2 rounded-full bg-emerald-500" />
                  Open to Senior Frontend &amp; Full-Stack opportunities
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-foreground hover:underline"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Mail className="size-4" />
                  </span>
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      Copy
                    </>
                  )}
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-border/80 bg-card px-4 py-3 text-sm transition-colors hover:border-foreground/30 hover:bg-muted/40"
                    >
                      <span className="flex items-center gap-3 font-medium text-foreground">
                        <Icon className="size-4 text-muted-foreground" />
                        {item.label}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {item.handle}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="border-border/80 shadow-xs">
              <CardContent className="p-6 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-start gap-4 py-8">
                    <div className="inline-flex size-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="size-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-foreground">
                        Message received
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        Thank you for reaching out. I typically respond within
                        one business day.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSubmitted(false)}
                      className="mt-2"
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form ref={formRef} action={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contact-name">Name</Label>
                        <Input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Jane Doe"
                          disabled={isPending}
                          aria-invalid={Boolean(fieldErrors.name)}
                        />
                        {fieldErrors.name?.[0] && (
                          <p className="text-xs text-destructive">
                            {fieldErrors.name[0]}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contact-email">Email</Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="jane@company.com"
                          disabled={isPending}
                          aria-invalid={Boolean(fieldErrors.email)}
                        />
                        {fieldErrors.email?.[0] && (
                          <p className="text-xs text-destructive">
                            {fieldErrors.email[0]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact-message">Message</Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me about your project, timeline, or role..."
                        disabled={isPending}
                        aria-invalid={Boolean(fieldErrors.message)}
                      />
                      {fieldErrors.message?.[0] && (
                        <p className="text-xs text-destructive">
                          {fieldErrors.message[0]}
                        </p>
                      )}
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                      >
                        {formError}
                      </p>
                    )}

                    <div className="flex items-center justify-end">
                      <Button
                        type="submit"
                        disabled={isPending}
                        className="h-10 gap-2 px-5"
                      >
                        {isPending ? (
                          <>
                            <Loader2 className="size-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="size-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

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
    <section id="contact" className="bg-[#FAFAFA] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#059669]">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Let&apos;s build{" "}
                <span className="brand-gradient-text">something great</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                Have a product idea, frontend architecture challenge, or Senior
                Frontend role in mind? Drop a message or reach out directly.
              </p>

              <div className="mt-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold text-[#059669]">
                  <span className="inline-block size-2 rounded-full bg-[#059669]" />
                  Open to Senior Frontend &amp; Full-Stack opportunities
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-xs">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-semibold text-[#111827] hover:text-[#059669]"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                    <Mail className="size-4" />
                  </span>
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200 bg-[#FAFAFA] px-3.5 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#059669] hover:text-[#059669]"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-[#059669]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      Copy
                    </>
                  )}
                </button>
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
                      className="flex items-center justify-between rounded-2xl border border-gray-200/80 bg-white px-4 py-3 text-sm shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/40 hover:shadow-sm"
                    >
                      <span className="flex items-center gap-3 font-semibold text-[#111827]">
                        <Icon className="size-4 text-[#059669]" />
                        {item.label}
                      </span>
                      <span className="text-xs text-[#4B5563]">
                        {item.handle}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <div className="inline-flex size-12 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                    <CheckCircle2 className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#111827]">
                      Message received
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                      Thank you for reaching out. I typically respond within one
                      business day.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-flex h-10 items-center rounded-full border border-gray-200 bg-white px-5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#059669] hover:text-[#059669]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form ref={formRef} action={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="contact-name" className="text-[#111827]">
                        Name
                      </Label>
                      <Input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        disabled={isPending}
                        aria-invalid={Boolean(fieldErrors.name)}
                        className="rounded-xl border-gray-200 bg-[#FAFAFA] focus:bg-white"
                      />
                      {fieldErrors.name?.[0] && (
                        <p className="text-xs text-red-600">
                          {fieldErrors.name[0]}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact-email" className="text-[#111827]">
                        Email
                      </Label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="jane@company.com"
                        disabled={isPending}
                        aria-invalid={Boolean(fieldErrors.email)}
                        className="rounded-xl border-gray-200 bg-[#FAFAFA] focus:bg-white"
                      />
                      {fieldErrors.email?.[0] && (
                        <p className="text-xs text-red-600">
                          {fieldErrors.email[0]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-message" className="text-[#111827]">
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about your project, timeline, or role..."
                      disabled={isPending}
                      aria-invalid={Boolean(fieldErrors.message)}
                      className="rounded-xl border-gray-200 bg-[#FAFAFA] focus:bg-white"
                    />
                    {fieldErrors.message?.[0] && (
                      <p className="text-xs text-red-600">
                        {fieldErrors.message[0]}
                      </p>
                    )}
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#059669] px-7 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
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
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

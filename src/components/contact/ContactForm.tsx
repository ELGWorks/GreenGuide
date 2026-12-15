"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { validateContact, type FieldErrors } from "@/lib/validation";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-field border border-line bg-surface-2 px-4 py-3 text-sm text-fg placeholder:text-muted/70 aria-invalid:border-danger sm:text-base";

export function ContactForm({ successMessage }: { successMessage: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form));

    const result = validateContact(raw);
    setErrors(result.errors);
    if (!result.ok) return;

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, website: raw.website ?? "" }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; errors?: FieldErrors };
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setServerError(json.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-card border border-brand/40 bg-brand/10 p-6 text-center sm:p-8"
      >
        <p className="text-lg font-semibold">{successMessage}</p>
        <Button variant="ghost" className="mt-5" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-card border border-line bg-surface-2 p-5 sm:p-8">
      {/* Honeypot: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Juan Dela Cruz"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={field}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1 text-xs text-danger">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={field}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1 text-xs text-danger">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
          Phone <span className="text-muted">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+63 900 000 0000"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your project..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={field}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1 text-xs text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-brand"
          />
          <span>
            I have read the{" "}
            <a href="#privacy" className="font-medium text-fg underline underline-offset-4 hover:text-brand">
              Privacy Notice
            </a>{" "}
            and agree that {siteConfig.name} may use my details to reply to my message.
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="mt-1 text-xs text-danger">
            {errors.consent}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <p role="alert" className="rounded-field bg-danger/10 px-4 py-3 text-sm text-danger">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}

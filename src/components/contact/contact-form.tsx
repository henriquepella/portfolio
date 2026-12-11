"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  contactLimits,
  HONEYPOT_FIELD,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactResponse,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

interface FormLabels {
  name: string;
  email: string;
  subject: string;
  message: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  required: string;
  send: string;
  sending: string;
  success: string;
  errors: Record<ContactField | "tooLong" | "rateLimited" | "failed", string>;
}

type Status = "idle" | "sending" | "success" | "error";

const fieldOrder: ContactField[] = ["name", "email", "subject", "message"];

/**
 * Validates in the browser for instant feedback (same rules as the server),
 * posts to /api/contact, and reports exactly what happened. A failed
 * delivery always points to the e-mail address as the fallback.
 */
export function ContactForm({
  labels,
  fallbackEmail,
}: {
  labels: FormLabels;
  fallbackEmail: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [failure, setFailure] = useState<string | null>(null);

  const messageFor = (field: ContactField) => {
    const code = errors[field];
    if (!code) return null;
    return code === "tooLong" ? labels.errors.tooLong : labels.errors[field];
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const { errors: found } = validateContact(raw);
    setErrors(found);
    setFailure(null);
    const firstInvalid = fieldOrder.find((field) => found[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      setStatus("idle");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(raw),
      });
      const result = (await res.json()) as ContactResponse;
      if (result.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      if (result.error === "validation") {
        setErrors(result.fields);
        setStatus("idle");
        return;
      }
      setFailure(
        (result.error === "rate_limited"
          ? labels.errors.rateLimited
          : labels.errors.failed
        ).replace("{email}", fallbackEmail),
      );
      setStatus("error");
    } catch {
      setFailure(labels.errors.failed.replace("{email}", fallbackEmail));
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-md border bg-transparent px-4 text-body text-foreground placeholder:text-faint transition-colors duration-200 outline-none focus-visible:border-foreground focus-visible:outline-none aria-[invalid=true]:border-danger";

  const field = (name: ContactField, control: React.ReactNode) => {
    const error = messageFor(name);
    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={`contact-${name}`} className="text-label text-muted">
          {labels[name]}
        </label>
        {control}
        {error ? (
          <p id={`contact-${name}-error`} className="flex items-start gap-1.5 text-label text-danger">
            <CircleAlert aria-hidden="true" className="mt-px size-3.5 shrink-0" />
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  const a11y = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    maxLength: contactLimits[name].max,
    required: true,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <p className="text-label text-faint">{labels.required}</p>

      {/* Honeypot: off-screen, out of the tab order and the accessibility tree. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {field(
          "name",
          <input
            {...a11y("name")}
            type="text"
            autoComplete="name"
            placeholder={labels.namePlaceholder}
            className={cn(inputClass, "h-12 border-border-strong")}
          />,
        )}
        {field(
          "email",
          <input
            {...a11y("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={labels.emailPlaceholder}
            className={cn(inputClass, "h-12 border-border-strong")}
          />,
        )}
      </div>
      {field(
        "subject",
        <input
          {...a11y("subject")}
          type="text"
          placeholder={labels.subjectPlaceholder}
          className={cn(inputClass, "h-12 border-border-strong")}
        />,
      )}
      {field(
        "message",
        <textarea
          {...a11y("message")}
          rows={6}
          placeholder={labels.messagePlaceholder}
          className={cn(inputClass, "min-h-40 resize-y border-border-strong py-3")}
        />,
      )}

      <div className="flex flex-col items-start gap-4">
        <Button type="submit" disabled={status === "sending"} aria-disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <LoaderCircle aria-hidden="true" className="animate-spin" />
              {labels.sending}
            </>
          ) : (
            labels.send
          )}
        </Button>

        <div aria-live="polite" role="status" className="min-h-6 text-caption">
          {status === "success" ? (
            <p className="flex items-start gap-2 text-success">
              <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {labels.success}
            </p>
          ) : null}
          {status === "error" && failure ? (
            <p className="flex items-start gap-2 text-danger">
              <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {failure}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}

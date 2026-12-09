"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { CONTACT_LIMITS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact-validation";

type Status = "idle" | "opened";

const EMPTY: ContactInput = { name: "", email: "", subject: "", message: "" };
const DEFAULT_SUBJECT = "Portfolio Contact";

const fieldClass =
  "w-full rounded-xl border bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:opacity-60";

/** Builds a mailto: link with the visitor's details in the body. Values are URL-encoded, so line breaks and symbols survive. */
export function buildMailto(to: string, data: ContactInput): string {
  const subject = data.subject || DEFAULT_SUBJECT;
  const body = [`Name: ${data.name}`, `Email: ${data.email}`, "", "Message:", data.message].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  function update(field: keyof ContactInput, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === "opened") setStatus("idle");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = validateContact(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus("idle");
      const firstInvalid = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid?.focus();
      return;
    }

    setErrors({});
    // Opens the visitor's own email app with the message pre-filled. Nothing is sent from this site.
    window.location.href = buildMailto(profile.email, result.data);
    setStatus("opened");
  }

  const errorId = (field: keyof ContactInput) => `contact-${field}-error`;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label="Contact form"
      className="relative rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
            Name <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={CONTACT_LIMITS.name}
            placeholder="Your name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={`${fieldClass} ${errors.name ? "border-danger" : "border-line"}`}
          />
          {errors.name && <FieldError id={errorId("name")}>{errors.name}</FieldError>}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
            Email <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={CONTACT_LIMITS.email}
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={`${fieldClass} ${errors.email ? "border-danger" : "border-line"}`}
          />
          {errors.email && <FieldError id={errorId("email")}>{errors.email}</FieldError>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium">
            Subject <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            maxLength={CONTACT_LIMITS.subject}
            placeholder="Freelance project, role, collaboration…"
            value={values.subject}
            onChange={(e) => update("subject", e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? errorId("subject") : undefined}
            className={`${fieldClass} ${errors.subject ? "border-danger" : "border-line"}`}
          />
          {errors.subject && <FieldError id={errorId("subject")}>{errors.subject}</FieldError>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
            Message <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            maxLength={CONTACT_LIMITS.messageMax}
            placeholder="Tell me a little about what you have in mind."
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={`contact-message-hint${errors.message ? ` ${errorId("message")}` : ""}`}
            className={`${fieldClass} resize-y ${errors.message ? "border-danger" : "border-line"}`}
          />
          <div className="mt-2 flex items-start justify-between gap-4">
            {errors.message ? (
              <FieldError id={errorId("message")}>{errors.message}</FieldError>
            ) : (
              <p id="contact-message-hint" className="text-xs text-muted">
                {CONTACT_LIMITS.messageMin}–{CONTACT_LIMITS.messageMax} characters.
              </p>
            )}
            <p className="shrink-0 font-mono text-xs text-muted" aria-hidden="true">
              {values.message.length}/{CONTACT_LIMITS.messageMax}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="status" aria-live="polite" className="min-h-5 text-sm">
          {status === "opened" && (
            <p className="inline-flex items-start gap-2 text-accent">
              <CheckCircle2 size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>
                Your email app should now be open with your message ready. Press Send there to deliver it. If nothing
                opened, email me directly at{" "}
                <a href={`mailto:${profile.email}`} className="font-medium underline underline-offset-4">
                  {profile.email}
                </a>
                .
              </span>
            </p>
          )}
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
        >
          <Send size={16} aria-hidden="true" /> Open in Email
        </button>
      </div>
    </form>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 text-xs text-danger">
      {children}
    </p>
  );
}

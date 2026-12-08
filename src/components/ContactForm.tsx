"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { CONTACT_LIMITS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact-validation";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY: ContactInput = { name: "", email: "", subject: "", message: "" };
const GENERIC_FAILURE = "Your message could not be sent right now. Please try again later or reach me on LinkedIn.";

const fieldClass =
  "w-full rounded-xl border bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:opacity-60";

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const sending = status === "sending";

  function update(field: keyof ContactInput, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === "success") setStatus("idle");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const result = validateContact(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus("idle");
      setServerError("");
      const firstInvalid = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid?.focus();
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; errors?: ContactErrors }
        | null;

      if (response.ok && data?.ok) {
        setValues(EMPTY);
        setStatus("success");
        return;
      }

      if (response.status === 400 && data?.errors) setErrors(data.errors);
      setServerError(data?.error ?? GENERIC_FAILURE);
      setStatus("error");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  const errorId = (field: keyof ContactInput) => `contact-${field}-error`;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-busy={sending}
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
            disabled={sending}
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
            disabled={sending}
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
            disabled={sending}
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
            disabled={sending}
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

      {/* Honeypot: hidden from people and screen readers, but bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="status" aria-live="polite" className="min-h-5 text-sm">
          {status === "success" && (
            <p className="inline-flex items-center gap-2 text-accent">
              <CheckCircle2 size={16} aria-hidden="true" />
              Thanks, your message has been sent. I&apos;ll get back to you soon.
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              <Send size={16} aria-hidden="true" /> Send Message
            </>
          )}
        </button>
      </div>

      {status === "error" && serverError && (
        <p role="alert" className="mt-4 inline-flex items-start gap-2 text-sm text-danger">
          <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          {serverError}
        </p>
      )}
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

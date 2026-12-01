"use client";

import { useState, type FormEvent } from "react";

/* ─── Contact Form ────────────────────────────────────────────────────────────
   Submissions are sent to Formspree, which emails them to you.
   Set NEXT_PUBLIC_FORMSPREE_ID in .env.local (the ID from your form's
   endpoint, e.g. https://formspree.io/f/abcdwxyz → "abcdwxyz").
──────────────────────────────────────────────────────────────────────────── */

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const FALLBACK_EMAIL = "hayden@masonendurance.com";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!FORMSPREE_ID) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        className="flex flex-col gap-4 p-10 md:p-12"
        style={{ border: "1px solid var(--color-border)" }}
        role="status"
      >
        <h2
          className="text-3xl"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontWeight: 300,
            color: "var(--color-primary)",
          }}
        >
          Thank you.
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
          Your message is on its way. I&apos;ll be in touch within 24 hours to schedule
          your free consultation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-8 p-10 md:p-12"
      style={{ border: "1px solid var(--color-border)" }}
    >
      <input type="hidden" name="_subject" value="New inquiry from your website" />

      <div className="grid sm:grid-cols-2 gap-8">
        <Field label="Name" name="name" type="text" placeholder="Your name" />
        <Field label="Email" name="email" type="email" placeholder="your@email.com" />
      </div>

      {/* Service select */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="interest"
          className="label-caps"
          style={{ fontSize: "0.6rem" }}
        >
          I&apos;m interested in
        </label>
        <select
          id="interest"
          name="interest"
          className="field-underline"
          style={{ cursor: "pointer" }}
        >
          <option value="">Select a service</option>
          <option value="Private Training">Private Training</option>
          <option value="Small Group Classes">Small Group Classes</option>
          <option value="Online Programs">Online Programs</option>
          <option value="Something else">Something else</option>
        </select>
      </div>

      {/* Message textarea */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="label-caps"
          style={{ fontSize: "0.6rem" }}
        >
          Tell me about your goals
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="A little context goes a long way…"
          className="field-underline"
          style={{ resize: "none" }}
        />
      </div>

      {/* Error */}
      {status === "error" && (
        <p className="text-sm" style={{ color: "var(--hm-rust)" }} role="alert">
          Something went wrong sending your message. Please try again, or email me
          directly at{" "}
          <a href={`mailto:${FALLBACK_EMAIL}`} className="underline">
            {FALLBACK_EMAIL}
          </a>
          .
        </p>
      )}

      {/* Submit */}
      <div className="pt-2">
        <button
          type="submit"
          className="btn-primary"
          disabled={status === "sending"}
          style={{ opacity: status === "sending" ? 0.6 : 1 }}
        >
          {status === "sending" ? "Sending…" : "Get Started"}
        </button>
      </div>
    </form>
  );
}

/* ─── Field ───────────────────────────────────────────────────────────────── */

function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={name}
        className="label-caps"
        style={{ fontSize: "0.6rem" }}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="field-underline"
      />
    </div>
  );
}

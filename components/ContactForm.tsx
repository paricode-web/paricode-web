"use client";

import { useId, useState, type FormEvent } from "react";

type Labels = {
  name: string; emailLabel: string; message: string; send: string;
  sending: string; success: string; error: string; subject: string;
};
type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ email, labels }: { email: string; labels: Labels }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fd)),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 outline-none transition-colors focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/40";

  return (
    <form onSubmit={onSubmit} className="grid max-w-xl gap-5">
      <div className="grid gap-2">
        <label htmlFor={`${id}-name`} className="text-sm text-[var(--muted)]">{labels.name}</label>
        <input id={`${id}-name`} name="name" required maxLength={100} className={field} autoComplete="name" />
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${id}-email`} className="text-sm text-[var(--muted)]">{labels.emailLabel}</label>
        <input id={`${id}-email`} name="email" type="email" required maxLength={200} dir="ltr" className={field} autoComplete="email" />
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${id}-message`} className="text-sm text-[var(--muted)]">{labels.message}</label>
        <textarea id={`${id}-message`} name="message" required minLength={10} maxLength={5000} rows={6} className={field} />
      </div>

      {/* honeypot: real users never see or fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-fit items-center rounded-full bg-accent px-7 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:opacity-85 disabled:opacity-60"
      >
        {status === "sending" ? labels.sending : labels.send}
      </button>

      <p role="status" aria-live="polite" className="text-sm">
        {status === "sent" && <span className="text-accent">{labels.success}</span>}
        {status === "error" && (
          <span>
            {labels.error}{" "}
            <a href={`mailto:${email}`} className="underline hover:text-accent"><span dir="ltr">{email}</span></a>
          </span>
        )}
      </p>
    </form>
  );
}
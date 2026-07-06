"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

type Status = "idle" | "sending" | "sent";

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

const CONTACT_EMAIL = "mission-control@irenova.space";

/**
 * Mission-control transmission form. Validates on blur, surfaces
 * errors beside each field, and hands off via the visitor's mail
 * client — no data leaves the page otherwise.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });

  const validateField = (field: keyof Errors, value: string): string | undefined => {
    if (field === "name" && value.trim().length < 2) return "Callsign required (2+ characters).";
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Enter a valid frequency (email address).";
    if (field === "message" && value.trim().length < 10)
      return "Transmission too short (10+ characters).";
    return undefined;
  };

  const onBlur = (field: keyof Errors) => {
    setErrors((e) => ({ ...e, [field]: validateField(field, values[field]) }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Errors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      message: validateField("message", values.message),
    };
    setErrors(nextErrors);
    const firstError = Object.entries(nextErrors).find(([, v]) => v);
    if (firstError) {
      document.getElementById(`contact-${firstError[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    const subject = encodeURIComponent(values.subject || `Transmission from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    window.setTimeout(() => setStatus("sent"), 800);
  };

  const inputCls =
    "w-full border border-line bg-panel/60 px-4 py-3.5 font-mono text-sm text-ink placeholder:text-ink-faint transition-colors duration-300 focus:border-accent focus:shadow-[var(--glow-accent-soft)] outline-none min-h-[44px]";

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact mission control">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block font-mono text-xs tracking-[0.3em] text-ink-dim uppercase">
            Callsign / Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            onBlur={() => onBlur("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={`${inputCls} ${errors.name ? "border-red-400/70" : ""}`}
            placeholder="Ada Lovelace"
          />
          {errors.name && (
            <p id="err-name" role="alert" className="mt-2 font-mono text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block font-mono text-xs tracking-[0.3em] text-ink-dim uppercase">
            Frequency / Email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            onBlur={() => onBlur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={`${inputCls} ${errors.email ? "border-red-400/70" : ""}`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="err-email" role="alert" className="mt-2 font-mono text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="contact-subject" className="mb-2 block font-mono text-xs tracking-[0.3em] text-ink-dim uppercase">
          Mission Type
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={values.subject}
          onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
          className={inputCls}
        >
          <option value="">Select a channel…</option>
          <option value="Founder Access Request">Founder Access Request</option>
          <option value="Deploy ARX — Engineering">Deploy ARX — Engineering</option>
          <option value="Investment Inquiry">Investment Inquiry</option>
          <option value="Education / Student Program">Education / Student Program</option>
          <option value="General Transmission">General Transmission</option>
        </select>
      </div>

      <div className="mt-6">
        <label htmlFor="contact-message" className="mb-2 block font-mono text-xs tracking-[0.3em] text-ink-dim uppercase">
          Transmission <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          onBlur={() => onBlur("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "err-message" : "hint-message"}
          className={`${inputCls} resize-y ${errors.message ? "border-red-400/70" : ""}`}
          placeholder="Describe your mission…"
        />
        {errors.message ? (
          <p id="err-message" role="alert" className="mt-2 font-mono text-xs text-red-400">
            {errors.message}
          </p>
        ) : (
          <p id="hint-message" className="mt-2 font-mono text-xs text-ink-faint">
            Include your goals, timeline and vehicle class if relevant.
          </p>
        )}
      </div>

      <div className="mt-10 flex items-center gap-6">
        <MagneticButton type="submit" variant="solid" ariaLabel="Send transmission">
          {status === "sending" ? "Transmitting…" : "[ Send Transmission ]"}
        </MagneticButton>
        <AnimatePresence>
          {status === "sent" && (
            <motion.p
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              role="status"
              className="font-mono text-xs text-accent"
            >
              ✓ CHANNEL OPEN — check your mail client
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

"use client";

import { useState } from "react";
import { FiCheck, FiSend } from "react-icons/fi";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError("Please fill out all fields before sending.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div role="status" aria-live="polite" className="py-8">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white dark:bg-violet-500">
          <FiCheck className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-medium text-ink">
          Message received
        </h3>
        <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-ink-muted">
          Thank you, {form.name}. Your note regarding &ldquo;{form.subject}&rdquo; has been
          recorded in this browser session. For urgent inquiries, reach our desk via email.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_FORM);
            setSubmitted(false);
          }}
          className="mt-6 text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover dark:text-violet-400"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <h3 className="font-display text-2xl font-medium text-ink">
          Send us a note
        </h3>
        <p className="mt-1.5 text-sm text-ink-muted">
          Story pitches, corrections, partnerships, or reader questions.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Alex Morgan"
            className="h-11 w-full rounded-sm border border-hairline bg-canvas px-3.5 text-[15px] text-ink placeholder:text-ink-subtle transition-colors focus:border-accent dark:focus:border-violet-400"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="alex@example.com"
            className="h-11 w-full rounded-sm border border-hairline bg-canvas px-3.5 text-[15px] text-ink placeholder:text-ink-subtle transition-colors focus:border-accent dark:focus:border-violet-400"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-ink">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={form.subject}
          onChange={handleChange}
          placeholder="Editorial pitch or general inquiry"
          className="h-11 w-full rounded-sm border border-hairline bg-canvas px-3.5 text-[15px] text-ink placeholder:text-ink-subtle transition-colors focus:border-accent dark:focus:border-violet-400"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us how we can help..."
          className="w-full resize-y rounded-sm border border-hairline bg-canvas px-3.5 py-3 text-[15px] leading-relaxed text-ink placeholder:text-ink-subtle transition-colors focus:border-accent dark:focus:border-violet-400"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
      >
        <span>Send message</span>
        <FiSend className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

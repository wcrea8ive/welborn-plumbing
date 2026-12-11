"use client";
import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-10 text-center">
        <p className="text-lg font-semibold text-green-700">
          Thank you! We&apos;ll be in touch shortly.
        </p>
        <p className="mt-2 text-sm text-green-600">
          A member of our team will contact you within 1 business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          required
          className="w-full rounded border border-ink/20 px-4 py-3 text-sm outline-none focus:border-brand"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          className="w-full rounded border border-ink/20 px-4 py-3 text-sm outline-none focus:border-brand"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full rounded border border-ink/20 px-4 py-3 text-sm outline-none focus:border-brand"
        />
      </div>
      <textarea
        name="comments"
        placeholder="Comments"
        rows={6}
        className="w-full rounded border border-ink/20 px-4 py-3 text-sm outline-none focus:border-brand"
      />
      <button
        type="submit"
        className="rounded bg-alert px-8 py-3 text-sm font-bold text-brand-foreground"
      >
        Submit
      </button>
    </form>
  );
}

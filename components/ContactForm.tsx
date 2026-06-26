"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";

interface ContactFormProps {
  context?: string;
}

const inputClasses =
  "w-full rounded-md border border-tan bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus-visible:border-clay";

// Submission is a client-side stub. Wire this to a route handler (e.g.
// app/api/inquiries/route.ts) backed by email delivery or a CRM lead intake
// endpoint once one exists.
export function ContactForm({ context }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-md bg-navy p-6 text-cream">
        <p className="font-semibold">Message sent.</p>
        <p className="mt-1 text-sm text-tan">
          Someone from Birchwood &amp; Bay will get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {context ? <input type="hidden" name="context" value={context} /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
            Name
          </label>
          <input id="name" name="name" type="text" required className={inputClasses} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" className={inputClasses} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
          Email
        </label>
        <input id="email" name="email" type="email" required className={inputClasses} />
      </div>

      <div>
        <label htmlFor="inquiryType" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
          Interested in
        </label>
        <select id="inquiryType" name="inquiryType" className={inputClasses} defaultValue="buying">
          <option value="buying">Buying</option>
          <option value="selling">Selling</option>
          <option value="viewing">Scheduling a viewing</option>
          <option value="other">Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
          Message
        </label>
        <textarea id="message" name="message" rows={5} required className={inputClasses} />
      </div>

      <Button type="submit" className="self-start">
        Send message
      </Button>
    </form>
  );
}

"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { subscribeEmail } from "@/data/subscribers";

export function Footer() {
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    setStatus("submitting");
    try {
      await subscribeEmail(email);
      setStatus("submitted");
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer className="bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold uppercase tracking-tight">Birchwood &amp; Bay</p>
          <p className="mt-3 max-w-xs text-sm text-tan">
            Real estate, properly considered. Seattle and the Sound, since 2011.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tan">Explore</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            <li><Link href="/listings" className="hover:text-clay-light">Listings</Link></li>
            <li><Link href="/about" className="hover:text-clay-light">About</Link></li>
            <li><Link href="/contact" className="hover:text-clay-light">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tan">Office</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            <li>2200 Westlake Ave N, Seattle, WA</li>
            <li>
              <a href="tel:+12065550100" className="hover:text-clay-light">
                (206) 555-0100
              </a>
            </li>
            <li>
              <a href="mailto:hello@birchwoodandbay.com" className="hover:text-clay-light">
                hello@birchwoodandbay.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tan">Stay in the loop</p>

          {status === "submitted" ? (
            <p className="mt-4 text-sm text-tan">You&apos;re on the list — thanks.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                placeholder="you@email.com"
                className="w-full rounded-full bg-navy-light px-4 py-2 text-sm text-cream placeholder:text-tan/70 focus:outline-none focus-visible:outline-2 focus-visible:outline-clay"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="rounded-full bg-clay px-4 py-2 text-sm font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-clay-light disabled:opacity-60"
              >
                {status === "submitting" ? "…" : "Join"}
              </button>
            </form>
          )}

          {status === "error" ? (
            <p className="mt-2 text-xs text-red-300">Something went wrong — try again.</p>
          ) : null}

          <div className="mt-5 flex gap-4 text-sm">
            <a href="#" aria-label="Instagram" className="hover:text-clay-light">Instagram</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-clay-light">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-light/60 px-6 py-6 text-center text-xs text-tan/70">
        © {new Date().getFullYear()}{" "}Birchwood &amp; Bay Realty. All rights reserved.
      </div>
    </footer>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LinkButton } from "@/components/Button";
import { AccentUnderline } from "@/components/AccentUnderline";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      <Image
        src="https://picsum.photos/seed/birchwood-skyline/1920/1080"
        alt="Seattle skyline over the Puget Sound at dusk"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/40" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-tan">
            Seattle &amp; the Sound, since 2011
          </span>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-tight text-cream sm:text-7xl">
            Real estate,
            <br />
            properly considered.
          </h1>
          <AccentUnderline className="mt-6 w-20" delay={0.4} />
          <p className="mt-6 max-w-md text-lg text-cream/85">
            We broker waterfront estates, city townhomes, and everything between —
            with the inspection report read in full before the sign goes in the yard.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <LinkButton href="/listings" variant="primary" className="bg-clay hover:bg-clay-light">
              View Listings
            </LinkButton>
            <LinkButton href="/about" variant="secondary" className="border-tan text-cream hover:bg-tan hover:text-navy">
              Meet the Team
            </LinkButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

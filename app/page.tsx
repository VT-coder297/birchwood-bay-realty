import Link from "next/link";
import { Hero } from "@/components/Hero";
import { QuickSearch } from "@/components/QuickSearch";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { StatsBand } from "@/components/StatsBand";
import { AgentCard } from "@/components/AgentCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { LinkButton } from "@/components/Button";
import { getListings } from "@/data/listings";
import { getAgents } from "@/data/agents";
import { getTestimonials } from "@/data/testimonials";

export const dynamic = "force-dynamic";

// Per-card grid placement for an asymmetric, editorial-feeling layout
// rather than a uniform 3-column grid. Tuned for a 6-column / 3-row track.
const gridSpans = [
  "sm:col-span-3 sm:row-span-2",
  "sm:col-span-3",
  "sm:col-span-3",
  "sm:col-span-2",
  "sm:col-span-2",
  "sm:col-span-2",
];

export default async function Home() {
  const [listings, agents, testimonials] = await Promise.all([
    getListings(),
    getAgents(),
    getTestimonials(),
  ]);
  const featured = listings.slice(0, 6);

  return (
    <>
      <Hero />
      <div className="px-6">
        <QuickSearch />
      </div>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Featured" title="On the market this week" />

          <div className="mt-12 grid auto-rows-[14rem] grid-cols-1 gap-6 sm:grid-cols-6">
            {featured.map((listing, index) => (
              <Reveal key={listing.slug} delay={index * 0.06} className={gridSpans[index]}>
                <PropertyCard listing={listing} priority={index === 0} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <LinkButton href="/listings" variant="secondary">
              View all listings
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="bg-navy px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Why Birchwood & Bay" title="Numbers, not adjectives" light align="center" />
          <div className="mt-12">
            <StatsBand />
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="The team" title="Four agents, one phone number each" />
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {agents.map((agent, index) => (
              <Reveal key={agent.id} delay={index * 0.08}>
                <AgentCard agent={agent} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <LinkButton href="/about" variant="ghost">
              Meet the full team →
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="bg-tan/20 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="From clients" title="What it's like to work with us" align="center" />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={index * 0.08}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-clay px-6 py-20 text-cream">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Find your next address.
          </h2>
          <p className="max-w-lg text-cream/90">
            Browse what&apos;s on the market now, or tell us what you&apos;re looking for and
            we&apos;ll do the searching.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <LinkButton href="/listings" className="bg-navy hover:bg-navy-light">
              Browse listings
            </LinkButton>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-cream px-6 py-3 text-sm font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-cream hover:text-clay"
            >
              Talk to an agent
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

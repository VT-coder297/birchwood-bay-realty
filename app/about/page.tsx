import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { StatsBand } from "@/components/StatsBand";
import { AgentCard } from "@/components/AgentCard";
import { Reveal } from "@/components/Reveal";
import { LinkButton } from "@/components/Button";
import { getAgents } from "@/data/agents";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description: "The story and the team behind Birchwood & Bay Realty.",
};

export default async function AboutPage() {
  const agents = await getAgents();

  return (
    <div>
      <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-navy">
        <Image
          src="https://picsum.photos/seed/birchwood-office/1920/1000"
          alt="The Birchwood & Bay office overlooking the water"
          fill
          className="object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-tan">Since 2011</span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-cream sm:text-6xl">
            We read the inspection report before the sign goes up.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/85">
            Birchwood &amp; Bay started with one broker and a 1971 split-level on a bluff. Fourteen
            years later, we&apos;re still a small office — four agents, no call center, and a habit of
            answering our own phones.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="By the numbers" title="Fourteen years, one office" align="center" />
          <div className="mt-12 rounded-lg bg-navy p-10">
            <StatsBand />
          </div>
        </div>
      </section>

      <section className="bg-tan/20 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Our approach" title="Three things we won't do" />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Stage a number we can't defend",
                body: "Every listing price is backed by a comp sheet we'll show you, not a gut feeling.",
              },
              {
                title: "Bury the bad news",
                body: "If the seawall needs work or the roof has five years left, you hear it from us first.",
              },
              {
                title: "Hand you off",
                body: "The agent who takes your first call closes your file. No rotating staff, no call center.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="rounded-lg bg-white p-6 shadow-sm">
                <h3 className="text-lg font-extrabold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="The team" title="Four agents, one phone number each" />
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {agents.map((agent, index) => (
              <Reveal key={agent.id} delay={index * 0.08}>
                <AgentCard agent={agent} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-clay px-6 py-16 text-cream">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight">Ready to talk specifics?</h2>
          <LinkButton href="/contact" className="bg-navy hover:bg-navy-light">
            Contact the office
          </LinkButton>
        </div>
      </section>
    </div>
  );
}

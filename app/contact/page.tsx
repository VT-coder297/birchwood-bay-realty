import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { Map } from "@/components/MapLoader";
import { office } from "@/data/office";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Birchwood & Bay Realty — office hours, address, and contact form.",
};

export default function ContactPage() {
  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Get in touch" title="Talk to someone who answers their own phone" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <ContactForm />
          </div>

          <div className="flex flex-col gap-6">
            <Map lat={office.lat} lng={office.lng} label={office.label} className="h-56 w-full" />

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-clay">Office</h3>
              <p className="mt-2 text-sm text-ink/80">2200 Westlake Ave N, Seattle, WA 98109</p>

              <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-clay">Hours</h3>
              <p className="mt-2 text-sm text-ink/80">Mon – Fri, 9am – 6pm · Sat, 10am – 4pm</p>

              <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-clay">Direct</h3>
              <p className="mt-2 text-sm text-ink/80">
                <a href="tel:+12065550100" className="hover:text-clay">(206) 555-0100</a>
                <br />
                <a href="mailto:hello@birchwoodandbay.com" className="hover:text-clay">
                  hello@birchwoodandbay.com
                </a>
              </p>

              <div className="mt-5 flex gap-4 text-sm font-semibold text-navy">
                <a href="#" className="hover:text-clay">Instagram</a>
                <a href="#" className="hover:text-clay">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

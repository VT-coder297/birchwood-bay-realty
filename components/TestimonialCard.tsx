import { Testimonial } from "@/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-lg bg-white p-8 shadow-sm">
      <blockquote className="text-lg font-medium leading-relaxed text-navy">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 text-sm">
        <p className="font-semibold text-ink">{testimonial.author}</p>
        <p className="text-clay">{testimonial.context}</p>
      </figcaption>
    </figure>
  );
}

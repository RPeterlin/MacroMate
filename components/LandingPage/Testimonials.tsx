import Image from "next/image";
import { testimonialData } from "../../lib/testimonials";
import { TestimonialBadge } from "./TestimonialBadge";
import React from "react";

export default function Testimonials() {
  const testimonials = testimonialData;

  return (
    <section className="relative pb-80">
      {/* Background image */}
      <Image
        src="/images/features3.jpg"
        alt="Features background with an image of some texture"
        fill // covers the parent
        className="object-cover object-center"
        priority
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[var(--color-background)] via-[rgba(0,0,0,0)] to-[var(--color-background)]" />

      {/* Content */}
      <div className="relative max-w-300 mx-auto z-20">
        <h2 className="bold text-[56px] pb-38 text-center">
          Real Stories, Real Results
        </h2>
        <div className="flex justify-between items-center w-full">
          {testimonials.map((testimonial, idx) => (
            <React.Fragment key={testimonial.userId}>
              <TestimonialBadge testimonial={testimonial} />
              {idx !== testimonials.length - 1 && (
                <div className="w-px h-72 bg-divider mx-4" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

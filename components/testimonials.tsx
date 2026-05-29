"use client";

import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export function TestimonialsCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % testimonials.length), 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="glass rounded-[2rem] p-7 text-center sm:p-10">
        <Quote className="mx-auto mb-5 text-sunrise-primary" size={34} />
        <div className="mb-5 flex justify-center gap-1 text-sunrise-accent">
          {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}
        </div>
        <p className="font-display text-2xl leading-snug sm:text-4xl">"{testimonials[active].quote}"</p>
        <p className="mt-5 font-semibold text-sunrise-primary">{testimonials[active].name}</p>
      </div>
      <div className="mt-5 flex justify-center gap-2">
        {testimonials.map((item, index) => (
          <button key={item.name} aria-label={`Show testimonial ${index + 1}`} onClick={() => setActive(index)} className={`h-2.5 rounded-full transition-all ${active === index ? "w-9 bg-sunrise-primary" : "w-2.5 bg-sunrise-primary/30"}`} />
        ))}
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Clock, Sparkles } from "lucide-react";
import { serviceCategories } from "@/lib/data";
import { whatsappUrl } from "@/lib/utils";

export function ServiceFilter() {
  const [active, setActive] = useState("all");
  const services = useMemo(() => {
    return serviceCategories.flatMap((category) =>
      category.services.map((name, index) => ({
        name,
        category: category.id,
        title: category.title,
        image: category.image,
        duration: index % 2 === 0 ? "60-90 min" : "90-150 min",
        price: name.includes("Bridal") || name.includes("Walima") ? "Consultation based" : "Starting price on request"
      }))
    );
  }, []);
  const filtered = active === "all" ? services : services.filter((service) => service.category === active);

  return (
    <>
      <div className="mb-9 flex flex-wrap justify-center gap-2">
        <button onClick={() => setActive("all")} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active === "all" ? "bg-sunrise-ink text-white dark:bg-sunrise-primary dark:text-sunrise-ink" : "bg-white/70 hover:bg-sunrise-secondary dark:bg-white/10"}`}>All</button>
        {serviceCategories.map((category) => (
          <button key={category.id} onClick={() => setActive(category.id)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active === category.id ? "bg-sunrise-ink text-white dark:bg-sunrise-primary dark:text-sunrise-ink" : "bg-white/70 hover:bg-sunrise-secondary dark:bg-white/10"}`}>
            {category.title}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <article key={`${service.category}-${service.name}`} className="group overflow-hidden rounded-[1.75rem] bg-white shadow-luxury transition hover:-translate-y-1 dark:bg-white/10">
            <div className="relative h-56 overflow-hidden">
              <Image src={service.image} alt={service.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-sunrise-ink backdrop-blur">{service.title}</div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl">{service.name}</h3>
              <p className="mt-2 text-sm leading-6 text-sunrise-ink/65 dark:text-white/65">Premium consultation, refined technique and a polished luxury salon finish.</p>
              <div className="mt-5 grid gap-2 text-sm text-sunrise-ink/70 dark:text-white/70">
                <span className="flex items-center gap-2"><Clock size={16} /> {service.duration}</span>
                <span className="flex items-center gap-2"><Sparkles size={16} /> {service.price}</span>
              </div>
              <a href={whatsappUrl(`Hello, I want to book ${service.name}.`)} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-sunrise-ink px-5 text-sm font-semibold text-white transition hover:bg-sunrise-primary dark:bg-sunrise-primary dark:text-sunrise-ink">
                Book Now
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { gallery } from "@/lib/data";

const categories = ["All", "Bridal", "Hair", "Makeup", "Nails", "Facial"];

export function GalleryGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState("All");
  const [preview, setPreview] = useState<(typeof gallery)[number] | null>(null);
  const items = (active === "All" ? gallery : gallery.filter(([category]) => category === active)).slice(0, limit ?? gallery.length);

  return (
    <>
      {!limit && (
        <div className="mb-9 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button key={category} onClick={() => setActive(category)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active === category ? "bg-sunrise-ink text-white dark:bg-sunrise-primary dark:text-sunrise-ink" : "bg-white/70 hover:bg-sunrise-secondary dark:bg-white/10"}`}>
              {category}
            </button>
          ))}
        </div>
      )}
      <div className="masonry">
        {items.map((item, index) => (
          <button key={`${item[0]}-${item[1]}`} onClick={() => setPreview(item)} className="masonry-item group relative block w-full overflow-hidden rounded-[1.5rem] bg-white text-left shadow-luxury">
            <Image src={item[1]} alt={`${item[0]} beauty work`} width={800} height={index % 3 === 0 ? 1050 : 760} className="h-auto w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
            <span className="absolute inset-x-4 bottom-4 translate-y-3 rounded-full bg-white/85 px-4 py-2 text-sm font-bold opacity-0 backdrop-blur transition group-hover:translate-y-0 group-hover:opacity-100">{item[0]}</span>
          </button>
        ))}
      </div>
      {preview && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/75 p-4" onClick={() => setPreview(null)}>
          <div className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white p-2 dark:bg-[#171210]" onClick={(event) => event.stopPropagation()}>
            <button aria-label="Close preview" onClick={() => setPreview(null)} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white shadow-luxury">
              <X size={19} />
            </button>
            <Image src={preview[1]} alt={`${preview[0]} preview`} width={1200} height={850} className="max-h-[82vh] w-full rounded-[1.5rem] object-cover" />
          </div>
        </div>
      )}
    </>
  );
}

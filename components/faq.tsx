"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data";

export function FAQ() {
  const [active, setActive] = useState(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map(([question, answer], index) => (
        <div key={question} className="rounded-[1.5rem] bg-white p-5 shadow-sm dark:bg-white/10">
          <button className="flex w-full items-center justify-between gap-4 text-left font-semibold" onClick={() => setActive(active === index ? -1 : index)}>
            {question}
            <ChevronDown className={`shrink-0 transition ${active === index ? "rotate-180" : ""}`} size={18} />
          </button>
          {active === index && <p className="mt-3 leading-7 text-sunrise-ink/70 dark:text-white/70">{answer}</p>}
        </div>
      ))}
    </div>
  );
}

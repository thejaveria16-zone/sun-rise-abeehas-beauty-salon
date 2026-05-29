import type { ReactNode } from "react";
import { Reveal } from "./motion";

export function Section({
  eyebrow,
  title,
  text,
  children,
  className = ""
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`py-16 sm:py-24 ${className}`}>
      <div className="container-lux">
        {(eyebrow || title || text) && (
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sunrise-primary">{eyebrow}</p>}
            {title && <h2 className="font-display text-3xl leading-tight sm:text-5xl">{title}</h2>}
            {text && <p className="mt-4 text-base leading-8 text-sunrise-ink/70 dark:text-white/70">{text}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

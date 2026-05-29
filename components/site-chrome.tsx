"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarHeart, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { business, navItems } from "@/lib/data";
import { cn, whatsappUrl } from "@/lib/utils";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/40 bg-sunrise-paper/82 backdrop-blur-2xl dark:border-white/10 dark:bg-[#171210]/82">
        <nav className="container-lux flex h-20 items-center justify-between">
          <Link href="/" className="group flex items-center gap-3" aria-label={business.name}>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-rose-gold text-sm font-bold text-white shadow-glow">SR</span>
            <span className="leading-tight">
              <span className="block font-display text-xl">{business.shortName}</span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-sunrise-primary">by Abeeha</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium text-sunrise-ink/75 transition hover:bg-white/70 hover:text-sunrise-ink dark:text-white/75 dark:hover:bg-white/10",
                  pathname === item.href && "bg-white text-sunrise-ink shadow-sm dark:bg-white/10 dark:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              aria-label="Toggle dark luxury mode"
              onClick={() => setDark((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full border border-sunrise-primary/30 bg-white/60 text-sunrise-ink transition hover:bg-sunrise-secondary dark:bg-white/10 dark:text-white"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-full bg-sunrise-ink px-5 text-sm font-semibold text-white transition hover:bg-sunrise-primary md:inline-flex dark:bg-sunrise-primary dark:text-sunrise-ink"
            >
              <CalendarHeart size={17} />
              Book Appointment
            </a>
            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-sunrise-primary/30 bg-white/70 lg:hidden dark:bg-white/10"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-sunrise-ink/40 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <div className="ml-auto h-full w-[86%] max-w-sm bg-sunrise-paper p-6 shadow-luxury dark:bg-[#171210]" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl">Sun Rise</span>
              <button aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-white dark:bg-white/10" onClick={() => setOpen(false)}>
                <X size={19} />
              </button>
            </div>
            <div className="mt-8 grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-lg font-medium hover:bg-white/70 dark:hover:bg-white/10">
                  {item.label}
                </Link>
              ))}
            </div>
            <a href={`tel:${business.phone}`} className="mt-8 flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold dark:bg-white/10">
              <Phone size={18} />
              {business.phone}
            </a>
          </div>
        </div>
      )}

      <main className="min-h-screen pt-20">{children}</main>

      <a
        href={whatsappUrl("Hello, I want to book a beauty appointment at Sun Rise by Abeeha's Beauty Salon.")}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:scale-105"
        aria-label="Book via WhatsApp"
      >
        <CalendarHeart size={23} />
      </a>

      <footer className="border-t border-sunrise-primary/20 bg-white/45 py-12 dark:border-white/10 dark:bg-white/5">
        <div className="container-lux grid gap-8 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div>
            <h2 className="font-display text-3xl">{business.name}</h2>
            <p className="mt-3 max-w-md leading-7 text-sunrise-ink/70 dark:text-white/70">
              Luxury beauty, bridal makeup, hair, skin, nails and spa services in Vehari.
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-semibold">Visit</h3>
            <p className="leading-7 text-sunrise-ink/70 dark:text-white/70">{business.address}</p>
          </div>
          <div>
            <h3 className="mb-3 font-semibold">Book</h3>
            <a className="block text-sunrise-primary" href={`tel:${business.phone}`}>{business.phone}</a>
            <a className="mt-2 inline-block text-sunrise-primary" href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp booking</a>
          </div>
        </div>
      </footer>
    </>
  );
}

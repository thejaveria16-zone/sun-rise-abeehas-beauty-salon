import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/utils";

export function PrimaryButton({ children = "Book Appointment", message }: { children?: React.ReactNode; message?: string }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sunrise-ink px-6 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-sunrise-primary focus:outline-none focus:ring-4 focus:ring-sunrise-primary/30 dark:bg-sunrise-primary dark:text-sunrise-ink"
    >
      <MessageCircle size={18} />
      {children}
    </a>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-sunrise-primary/40 bg-white/60 px-6 text-sm font-semibold text-sunrise-ink transition hover:-translate-y-0.5 hover:border-sunrise-primary hover:bg-sunrise-secondary dark:bg-white/10 dark:text-white"
    >
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}

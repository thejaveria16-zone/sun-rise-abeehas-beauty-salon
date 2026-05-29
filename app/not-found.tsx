import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-lux grid min-h-[70vh] place-items-center text-center">
      <div>
        <p className="font-display text-6xl gold-text">404</p>
        <h1 className="mt-4 font-display text-4xl">This page is not available</h1>
        <Link href="/" className="mt-7 inline-flex rounded-full bg-sunrise-ink px-6 py-3 font-semibold text-white">Return home</Link>
      </div>
    </main>
  );
}

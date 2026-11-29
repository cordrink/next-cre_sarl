import Link from "next/link";
import { site, telHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">{site.name}</p>
          <p className="mt-1 text-sm">{site.fullName}</p>
          <p className="mt-3 text-sm text-accent">{site.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">Contact</p>
          {site.phones.map((p) => (
            <a key={p} href={telHref(p)} className="block hover:text-white">
              {p}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="block hover:text-white">
            {site.email}
          </a>
          <p className="mt-2">{site.agence}</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">Navigation</p>
          <Link href="/" className="block hover:text-white">L&apos;entreprise</Link>
          <Link href="/realisations/" className="block hover:text-white">Réalisations</Link>
          <Link href="/contact/" className="block hover:text-white">Contact</Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs">
        © 2026 {site.name} — RCCM {site.rccm} — NIU {site.niu}
      </div>
    </footer>
  );
}

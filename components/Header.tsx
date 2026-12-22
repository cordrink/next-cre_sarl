"use client";

import Image from "next/image";
import Link from "next/link";
import { asset, site, telHref } from "@/lib/site";
import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {Button} from "@/components/ui/button";

const links = [
  { href: "/", label: "L'entreprise" },
  { href: "/realisations/", label: "Réalisations" },
  { href: "/chantier-en-cours/", label: "Chantier en cours" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const isActive = (href: string) => pathname.replace(/\/?$/, "/") === href;

  return (
    <header className={`sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-md" : ""}`}>
      <div className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 ${scrolled ? "py-1.5" : "py-3"}`}>
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src={asset("/images/logo-cre.png")} alt="Logo C.R.E" width={56} height={40} priority />
          <span className="leading-tight">
            <span className="block font-bold text-brand">C.R.E SARL</span>
            <span className="hidden text-xs text-muted-foreground sm:block">Cameroon Reconciliation Enterprise</span>
          </span>
        </Link>

        <button
          type="button"
          className="rounded-md p-2 md:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-black/5 bg-white p-4 md:static md:flex md:flex-row md:items-center md:gap-1 md:rounded-full md:border-0 md:bg-brand-dark md:p-1.5`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                isActive(l.href)
                  ? "bg-brand text-white md:bg-white md:text-brand-dark"
                  : "text-ink hover:text-brand md:text-white/85 md:hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact/" onClick={() => setOpen(false)} className="mt-2 md:hidden">
            <Button className="w-full rounded-full">Demander un devis</Button>
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={telHref(site.phones[0])}
            aria-label="Appeler C.R.E SARL"
            className="flex size-10 items-center justify-center rounded-full border border-black/10 text-brand-dark transition-colors hover:bg-brand hover:text-white"
          >
            <Phone className="size-4" />
          </a>
          <Link href="/contact/">
            <Button className="h-10 rounded-full px-5">Demander un devis</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

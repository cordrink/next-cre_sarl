"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {Button} from "@/components/ui/button";

const links = [
  { href: "/", label: "L'entreprise" },
  { href: "/realisations/", label: "Réalisations" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname.replace(/\/?$/, "/") === href;

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/images/logo-cre.png" alt="Logo C.R.E" width={56} height={40} priority />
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
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-black/5 bg-white p-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`py-2 font-medium transition-colors hover:text-brand ${isActive(l.href) ? "text-brand" : "text-ink"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact/"
            onClick={() => setOpen(false)}
            className="block font-semibold text-white md:mt-0"
          >
            <Button className="w-full">Demander un devis</Button>

          </Link>
        </nav>
      </div>
    </header>
  );
}

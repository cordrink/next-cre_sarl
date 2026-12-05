import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, TriangleAlert } from "lucide-react";
import { asset } from "@/lib/site";

export const metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-brand-dark px-4 py-16">
      <Image src={asset("/images/nouveau/p13.webp")} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 rounded-3xl bg-white p-8 text-center shadow-xl md:flex-row md:p-12 md:text-left">
        <div className="flex size-36 shrink-0 items-center justify-center rounded-full bg-accent/25 text-brand">
          <TriangleAlert className="size-16" strokeWidth={1.25} />
        </div>
        <div>
          <p className="text-7xl font-bold leading-none text-ink">404</p>
          <h1 className="mt-2 text-2xl font-bold text-ink">Page introuvable</h1>
          <p className="mt-3 text-muted-foreground">Le lien est peut-être erroné ou la page a été supprimée.</p>
          <Link href="/" className="mt-6 inline-flex items-center gap-2 border-b-2 border-ink font-semibold text-ink hover:text-brand">
            <ArrowLeft className="size-4" /> Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </section>
  );
}

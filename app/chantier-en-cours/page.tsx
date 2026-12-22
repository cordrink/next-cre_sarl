import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chantier en cours",
  description: "Suivi en images d'un chantier de bâtiments en cours de réalisation par C.R.E SARL.",
};

// TODO client : confirmer le nom, le lieu, le client et l'avancement du chantier (légendes déduites des photos).
const photos = [
  { f: "c01", t: "Vue d'ensemble : bâtiments en cours" },
  { f: "c02", t: "Implantation et fondations" },
  { f: "c03", t: "Charpente en cours de montage" },
  { f: "c04", t: "Ossature de toiture sur l'ensemble du site" },
  { f: "c05", t: "Charpente et murs porteurs" },
  { f: "c06", t: "Pose de la couverture" },
  { f: "c07", t: "Structure de toiture" },
  { f: "g01", t: "Équipe de chantier et suivi" },
  { f: "g02", t: "Travaux intérieurs" },
];

export default function ChantierPage() {
  return (
    <>
      <PageHero
        src={asset("/images/news/c04.webp")}
        badge="Chantier en cours"
        titre="Un chantier suivi en images"
        texte="Construction de bâtiments : fondations, maçonnerie, charpente et couverture, étape par étape."
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <li key={p.f} className="bg-surface">
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image src={asset(`/images/news/${p.f}.webp`)} alt={p.t} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </span>
              <p className="bg-white px-4 py-4 text-sm font-semibold text-ink">{p.t}</p>
            </li>
          ))}
        </ul>
        </Reveal>
        <div className="mt-12 text-center">
          <Link href="/contact/" className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-brand-dark">
            Un projet similaire ? Demandez un devis
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { realisations } from "@/lib/realisations";

export const metadata: Metadata = {
  title: "Nos réalisations",
  description: "Chantiers et interventions de C.R.E SARL : génie civil, topographie, structures métalliques, industrie et télécoms.",
};

export default function RealisationsPage() {
  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-bold">Nos réalisations</h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Un aperçu de nos chantiers et interventions sur le terrain, du génie civil aux infrastructures télécoms.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Gallery items={realisations} />
      </section>
    </>
  );
}

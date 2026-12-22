"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { categories, type Categorie, type Realisation } from "@/lib/realisations";

export function Gallery({ items }: { items: Realisation[] }) {
  const [filtre, setFiltre] = useState<Categorie | "Tout">("Tout");
  const [selected, setSelected] = useState<Realisation | null>(null);
  const reduce = useReducedMotion();
  const visibles = filtre === "Tout" ? items : items.filter((i) => i.categorie === filtre);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {(["Tout", ...categories] as const).map((c) => (
          <Button
            key={c}
            variant={filtre === c ? "default" : "secondary"}
            aria-pressed={filtre === c}
            onClick={() => setFiltre(c)}
            className="h-9 rounded-full px-4"
          >
            {c}
          </Button>
        ))}
      </div>

      <motion.ul layout className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visibles.map((item, i) => (
            <motion.li
              key={item.src}
              layout
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, delay: reduce ? 0 : Math.min(i, 8) * 0.04 }}
            >
              <button type="button" onClick={() => setSelected(item)} className="group block w-full text-left">
              <Card className="gap-0 overflow-hidden rounded-none border-0 bg-surface py-0 shadow-none transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                <CardContent className="relative aspect-[3/4] overflow-hidden p-0">
                  <Image
                    src={item.src}
                    alt={item.titre}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </CardContent>
                <CardFooter className="justify-between gap-2 rounded-none border-t-2 border-transparent bg-white px-4 py-4 transition-colors group-hover:border-accent">
                  <p className="text-sm font-semibold text-ink">{item.titre}</p>
                  <ArrowRight className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                </CardFooter>
              </Card>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.titre}
          >
            <motion.figure
              initial={reduce ? false : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selected.src}
                alt={selected.titre}
                width={selected.width}
                height={selected.height}
                className="max-h-[80vh] w-auto rounded-lg object-contain"
              />
              <figcaption className="mt-3 text-center text-white">
                {selected.titre} <span className="text-white/60">— {selected.categorie}</span>
              </figcaption>
            </motion.figure>
            <button
              type="button"
              aria-label="Fermer"
              className="absolute right-4 top-4 text-3xl text-white"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

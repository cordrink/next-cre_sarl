"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
          <button
            key={c}
            type="button"
            onClick={() => setFiltre(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filtre === c ? "bg-brand text-white" : "bg-surface text-ink hover:bg-black/5"
            }`}
          >
            {c}
          </button>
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
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface"
              >
                <Image
                  src={item.src}
                  alt={item.titre}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-left text-sm font-medium text-white opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                  {item.titre}
                </span>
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

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { COLLECTIONS } from "@/data/catalog";
import Photo from "@/components/Photo";
import { EASE_CUT, EASE_OUT, Up } from "@/components/Reveal";
import { useCountdown } from "@/hooks/useCountdown";

/**
 * Three collections as giant names on black. Pointing at a name (or tapping it) brings its
 * photo in; the name that is on runs over the edge of the photo in yellow.
 */
export default function Collections() {
  const [i, setI] = useState(0);
  const c = COLLECTIONS[i];
  return (
    <section id="colecciones" className="relative overflow-hidden bg-ink py-[14vh] text-bone" aria-label="Colecciones">
      <div className="gx flex items-baseline justify-between">
        <p className="micro">(03) — Colecciones</p>
        <p className="micro text-taupe">{String(COLLECTIONS.length).padStart(2, "0")} líneas</p>
      </div>

      <div className="gx mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-0">
        {/* the names */}
        <ul className="relative z-10 md:col-span-12 md:col-start-1 md:row-start-1 md:self-center">
          {COLLECTIONS.map((col, k) => (
            <li key={col.id} className="border-b border-bone/15 first:border-t">
              <button
                onMouseEnter={() => setI(k)}
                onFocus={() => setI(k)}
                onClick={() => setI(k)}
                aria-pressed={k === i}
                className="group flex w-full items-end justify-between gap-4 py-3 text-left"
              >
                <span
                  className={`gothic text-[clamp(64px,12vw,200px)] leading-[0.9] transition-[color,transform] duration-700 ease-out ${k === i ? "translate-x-0 text-bone md:translate-x-[6vw]" : "text-taupe/45 group-hover:text-taupe"}`}
                >
                  {col.name}
                </span>
                <span className={`micro mb-3 shrink-0 text-right transition-opacity duration-500 md:hidden ${k === i ? "opacity-100" : "opacity-50"}`}>
                  {col.line}
                  <br />
                  {col.status}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* the photo and its notes */}
        <div className="contents md:block md:col-span-4 md:col-start-5 md:row-start-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-taupe/20">
            <AnimatePresence initial={false}>
              <motion.div
                key={c.id}
                className="absolute inset-0"
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 1, transition: { duration: 0, delay: 0.9 } }}
                transition={{ duration: 0.9, ease: EASE_CUT }}
              >
                <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: EASE_OUT }}>
                  <Photo shot={c.photo} fill alt={`Colección ${c.name}`} className="!bg-taupe/20" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="md:col-span-3 md:col-start-10 md:row-start-1 md:self-end">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="grid gap-6"
            >
              <dl className="micro grid grid-cols-[auto_auto] gap-x-4 gap-y-1 text-taupe">
                <dt>Línea</dt><dd className="text-bone">{c.line}</dd>
                <dt>Estado</dt><dd className="text-bone">{c.status}</dd>
                <dt>Piezas</dt><dd className="text-bone">{String(c.pieces).padStart(2, "0")}</dd>
                <dt>Temporada</dt><dd className="text-bone">{c.season}</dd>
              </dl>
              <div className="grid content-start gap-4">
                <p className="max-w-[34ch] text-[14px] leading-[1.55] text-bone/85">{c.text}</p>
                {c.soon ? (
                  <Countdown />
                ) : (
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    <a href={`/catalogo?col=${c.id}`} className="micro ln text-bone">Ver la colección →</a>
                    {c.id === "vigilia" && <a href="/catalogo/vigilia" className="micro ln text-bone">Hojear la revista →</a>}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Up className="gx mt-[10vh] flex flex-wrap items-baseline justify-between gap-4 border-t border-bone/15 pt-5">
        <p className="micro text-taupe">Cada drop sale un viernes a las 20:00 y no se repite.</p>
        <a href="#contacto" className="micro ln">Avísame del siguiente →</a>
      </Up>
    </section>
  );
}

function Countdown() {
  const t = useCountdown();
  const cells: [string, string][] = [[t.d, "días"], [t.h, "horas"], [t.m, "min"], [t.s, "seg"]];
  return (
    <div aria-label={`Sale en ${t.d} días, ${t.h} horas y ${t.m} minutos`}>
      <p className="micro mb-2 text-taupe">Sale el viernes a las 20:00</p>
      <div className="flex gap-4" aria-hidden="true">
        {cells.map(([v, l]) => (
          <div key={l} className="grid">
            <span className="relative block h-[1em] overflow-hidden text-[28px] font-semibold leading-none tabular-nums">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span key={v} className="block" initial={{ y: "-100%" }} animate={{ y: "0%" }} exit={{ y: "100%" }} transition={{ duration: 0.45, ease: EASE_OUT }}>
                  {v}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="micro mt-1 text-taupe">{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

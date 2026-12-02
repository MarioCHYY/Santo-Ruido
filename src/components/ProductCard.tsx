import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { mxn, shotIn, type Product } from "@/data/catalog";
import { useBag } from "@/state/bag";
import { useSaved } from "@/state/saved";
import Photo from "./Photo";
import { EASE_OUT } from "./Reveal";

/** the little word in the corner of a piece */
export function badgeOf(p: Product) {
  if (p.soon) return "Próximamente";
  if (p.low?.length && p.sizes.length === 1) return "Últimas piezas";
  if (p.isNew) return "Nuevo";
  if (p.low?.length) return "Últimas tallas";
  return "";
}

export function Heart({ on, className = "" }: { on: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-[18px] w-[18px] ${className}`} aria-hidden="true">
      <path d="M12 20.5 3.6 12.3A5 5 0 0 1 12 5.6a5 5 0 0 1 8.4 6.7z" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" />
    </svg>
  );
}

/**
 * A piece in the catalogue: its photo on black (the back slides in on hover), a heart to save it,
 * a quick add with the sizes, and its colours, which change the photo.
 */
export default function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const [ci, setCi] = useState(0);
  const [quick, setQuick] = useState(false);
  const { add } = useBag();
  const saved = useSaved();
  const colour = p.colours[ci];
  const href = `/producto/${p.id}${ci ? `?color=${colour.slug}` : ""}`;
  const badge = badgeOf(p);

  return (
    <article className="group relative">
      <div className="relative">
        <Link to={href} className="block" data-cursor={p.soon ? "Ver" : "Ver"} aria-label={`${p.name}, ${colour.name}`}>
          <Photo shot={shotIn(p, colour, "front")} eager={eager} alt={`${p.name} en ${colour.name.toLowerCase()}, de frente`} className="!bg-ink" />
          <div className="absolute inset-0 [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-700 ease-cut [@media(hover:hover)]:group-hover:[clip-path:inset(0_0_0_0)]">
            <Photo shot={shotIn(p, colour, "back")} fill alt="" className="!bg-ink" />
          </div>
        </Link>
        {badge && <span className="micro pointer-events-none absolute left-3 top-3 max-w-[calc(100%-60px)] truncate bg-bone px-2 py-1 text-ink">{badge}</span>}
        <button
          onClick={() => saved.toggle(p.id)}
          aria-pressed={saved.has(p.id)}
          aria-label={saved.has(p.id) ? `Quitar ${p.name} de guardados` : `Guardar ${p.name}`}
          className="absolute right-2 top-2 grid h-10 w-10 place-items-center text-bone transition-transform duration-300 hover:scale-110"
        >
          <Heart on={saved.has(p.id)} />
        </button>
        {!p.soon && (
          <button
            onClick={() => setQuick((q) => !q)}
            aria-expanded={quick}
            aria-label={`Agregar ${p.name} a la bolsa`}
            className="micro absolute bottom-0 right-0 grid h-11 w-11 place-items-center bg-bone text-[18px] text-ink transition-colors duration-300 hover:bg-blood hover:text-bone [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100"
          >
            {quick ? "×" : "+"}
          </button>
        )}
        <AnimatePresence>
          {quick && (
            <motion.div
              className="absolute inset-x-0 bottom-11 bg-bone p-3 text-ink"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <p className="micro mb-2">Talla · {colour.name}</p>
              <div className="flex flex-wrap gap-1">
                {p.sizes.map((s) => {
                  const out = p.soldOut?.includes(s);
                  return (
                    <button
                      key={s}
                      disabled={out}
                      onClick={() => {
                        add(p, s);
                        setQuick(false);
                      }}
                      className={`micro h-9 min-w-10 border px-2 ${out ? "border-ink/20 text-ink/35 line-through" : "border-ink/40 hover:border-ink hover:bg-ink hover:text-bone"}`}
                      aria-label={out ? `Talla ${s} agotada` : `Talla ${s}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-3 grid grid-cols-[1fr_auto] items-start gap-x-3">
        <Link to={href} className="text-[13px] font-semibold uppercase leading-snug tracking-[0.02em] hover:underline">{p.name}</Link>
        <span className="text-[13px] font-medium tabular-nums">{mxn(p.price)}</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        {p.colours.map((c, k) => (
          <button
            key={c.slug}
            onClick={() => setCi(k)}
            aria-label={`Ver en ${c.name.toLowerCase()}`}
            aria-pressed={k === ci}
            title={c.name}
            className={`grid h-6 w-6 place-items-center ${k === ci ? "ring-1 ring-ink" : ""}`}
          >
            <span className="block h-3.5 w-3.5 ring-1 ring-inset ring-ink/25" style={{ background: c.hex }} />
          </button>
        ))}
        <span className="micro ml-1 text-smoke">{p.soon ? "Sale el viernes" : colour.name}</span>
      </div>
    </article>
  );
}

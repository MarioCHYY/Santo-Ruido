import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { mxn } from "@/data/catalog";
import { FREE_SHIPPING, useBag } from "@/state/bag";
import Photo from "./Photo";
import { EASE_CUT, EASE_OUT } from "./Reveal";

/** the bag: a bone-white sheet from the right */
export default function Bag() {
  const { lines, subtotal, open, setOpen, change } = useBag();
  const [paid, setPaid] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return setPaid(false);
    close.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, setOpen]);
  const left = FREE_SHIPPING - subtotal;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-ink/45" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Tu bolsa"
            className="fixed inset-y-0 right-0 z-[61] grid w-full max-w-[440px] grid-rows-[auto_1fr_auto] border-l border-ink bg-bone px-5 pb-[max(20px,env(safe-area-inset-bottom,0px))] pt-[max(20px,env(safe-area-inset-top,0px))] text-ink"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: EASE_CUT }}
          >
            <div className="flex items-baseline justify-between border-b border-ink pb-4">
              <h2 className="gothic text-[40px] leading-none">Tu bolsa</h2>
              <button ref={close} onClick={() => setOpen(false)} className="micro ln">Cerrar ×</button>
            </div>

            <ul className="no-bar overflow-y-auto py-4">
              {lines.length === 0 && <li className="micro py-6 text-smoke">Está vacía. Empieza por la Sudadera Vigilia.</li>}
              {lines.map((l, k) => (
                <motion.li
                  key={`${l.product.id}-${l.size}`}
                  className="grid grid-cols-[64px_1fr_auto] gap-4 border-b border-ink/15 py-4"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 + k * 0.05 }}
                >
                  <Photo shot={l.product.front} className="w-16 [&_.micro]:hidden" />
                  <div>
                    <p className="text-[14px] font-semibold uppercase leading-tight">{l.product.name}</p>
                    <p className="micro mt-1 text-smoke">{l.product.colour} · Talla {l.size}</p>
                    <div className="mt-3 flex items-center">
                      <button onClick={() => change(k, -1)} className="micro grid h-8 w-8 place-items-center border border-ink hover:bg-ink hover:text-bone" aria-label="Quitar una">−</button>
                      <span className="micro w-8 text-center tabular-nums">{l.qty}</span>
                      <button onClick={() => change(k, 1)} className="micro grid h-8 w-8 place-items-center border border-ink hover:bg-ink hover:text-bone" aria-label="Agregar una">+</button>
                    </div>
                  </div>
                  <span className="text-[14px] font-medium tabular-nums">{mxn(l.product.price * l.qty)}</span>
                </motion.li>
              ))}
            </ul>

            <div className="grid gap-4 border-t border-ink pt-4">
              <div>
                <div className="relative h-px bg-ink/20">
                  <motion.div className="absolute inset-0 origin-left bg-ink" animate={{ scaleX: Math.min(1, subtotal / FREE_SHIPPING) }} transition={{ duration: 0.6, ease: EASE_OUT }} />
                </div>
                <p className="micro mt-2 text-smoke">
                  {subtotal === 0 ? `Envío gratis desde ${mxn(FREE_SHIPPING)} MXN` : left > 0 ? `Te faltan ${mxn(left)} MXN para el envío gratis` : "Envío gratis"}
                </p>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="micro">Subtotal</span>
                <span className="text-[22px] font-semibold tabular-nums">{mxn(subtotal)} MXN</span>
              </div>
              <button
                onClick={() => setPaid(true)}
                disabled={lines.length === 0}
                className="micro h-14 bg-ink text-bone transition-colors duration-300 hover:bg-blood hover:text-bone disabled:opacity-30 disabled:hover:bg-ink disabled:hover:text-bone"
              >
                Pagar →
              </button>
              {paid && <p className="micro normal-case tracking-[0.02em] text-smoke">Es un concepto de portafolio: aquí no se cobra nada.</p>}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/** a line at the bottom when something goes into the bag */
export function Notice() {
  const { notice, setOpen } = useBag();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!notice) return;
    setShow(true);
    const t = window.setTimeout(() => setShow(false), 2600);
    return () => window.clearTimeout(t);
  }, [notice]);
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom,0px))] z-50 flex justify-center px-4">
      <AnimatePresence>
        {show && notice && (
          <motion.button
            key={notice.id}
            onClick={() => setOpen(true)}
            className="micro pointer-events-auto flex items-center gap-4 bg-ink px-5 py-3 text-bone"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            {notice.text}
            <span className="text-taupe">Ver bolsa →</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

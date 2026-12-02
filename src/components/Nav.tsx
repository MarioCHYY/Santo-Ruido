import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useBag } from "@/state/bag";
import { useSaved } from "@/state/saved";
import { STORE } from "@/data/catalog";
import { LiveSymbol, Wordmark } from "./Logo";
import { EASE_CUT, EASE_OUT } from "./Reveal";

export const LINKS = [
  { href: "/catalogo", label: "Catálogo", note: `${STORE.length} piezas` },
  { href: "/catalogo/vigilia", label: "La revista", note: "Drop 01, hoja por hoja" },
  { href: "/#colecciones", label: "Colecciones", note: "Vigilia, Ceniza, Liturgia" },
  { href: "/#about", label: "About", note: "El taller" },
  { href: "/marca", label: "Marca", note: "Logo y manual" },
  { href: "#contacto", label: "Contacto", note: "Pedidos y tallas" },
];

/** the symbol, still until you point at it; then it plays like a level meter */
function Home({ className = "" }: { className?: string }) {
  const [hover, setHover] = useState(false);
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label="Santo Ruido, inicio" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      <LiveSymbol playing={hover} className="h-[26px] w-auto" />
      <Wordmark className="hidden h-[15px] w-auto sm:block" />
    </Link>
  );
}

function SavedLink({ className = "" }: { className?: string }) {
  const { ids } = useSaved();
  return (
    <Link to="/catalogo?guardados=1" className={`micro ln ${className}`}>
      Guardados ({ids.length})
    </Link>
  );
}

function BagButton({ className = "" }: { className?: string }) {
  const { count, setOpen } = useBag();
  return (
    <button onClick={() => setOpen(true)} className={`micro ln ${className}`} aria-label={`Bolsa, ${count} piezas`}>
      Bolsa (
      <motion.span key={count} className="inline-block" initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4, ease: EASE_OUT }}>
        {count}
      </motion.span>
      )
    </button>
  );
}

/** the bar at the top of the hero */
export function TopNav({ onMenu, menuOpen }: { onMenu: () => void; menuOpen: boolean }) {
  return (
    <div className="gx absolute inset-x-0 top-0 z-30 grid grid-cols-[1fr_auto_1fr] items-start pt-[max(18px,env(safe-area-inset-top,0px))]">
      <nav className="flex items-center gap-6" aria-label="Principal">
        <button onClick={onMenu} className="micro ln" aria-expanded={menuOpen} aria-controls="menu">
          Menú +
        </button>
        <a href="/catalogo" className="micro ln hidden md:inline">Catálogo</a>
        <a href="#colecciones" className="micro ln hidden md:inline">Colecciones</a>
      </nav>
      <Home />
      <div className="flex items-center justify-end gap-6">
        <SavedLink className="hidden md:inline" />
        <BagButton />
      </div>
    </div>
  );
}

/** after the hero, a thin black bar comes down so the menu and the bag stay at hand */
export function StickyBar({ onMenu, menuOpen, always = false }: { onMenu: () => void; menuOpen: boolean; always?: boolean }) {
  const { scrollY } = useScroll();
  const [past, setPast] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setPast(v > window.innerHeight * 0.85));
  const show = always || past;
  return (
    <motion.div
      className="gx fixed inset-x-0 top-0 z-40 grid grid-cols-[1fr_auto_1fr] items-center bg-ink pb-3 pt-[max(12px,env(safe-area-inset-top,0px))] text-bone"
      initial={false}
      animate={{ y: show || menuOpen ? "0%" : "-105%" }}
      transition={{ duration: 0.6, ease: EASE_CUT }}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-6 justify-self-start">
        <button onClick={onMenu} className="micro ln" aria-expanded={menuOpen} aria-controls="menu" tabIndex={show ? 0 : -1}>
          {menuOpen ? "Cerrar ×" : "Menú +"}
        </button>
        <a href="/catalogo" className="micro ln hidden md:inline" tabIndex={show ? 0 : -1}>Catálogo</a>
      </div>
      <Home />
      <div className="flex items-center gap-6 justify-self-end">
        <SavedLink className="hidden md:inline" />
        <BagButton />
      </div>
    </motion.div>
  );
}

/** the dropdown menu: a black sheet that falls from the top */
export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!open) return;
    first.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[44] bg-ink/40" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className="gx fixed inset-x-0 top-0 z-[45] max-h-[100svh] overflow-y-auto bg-ink pb-10 pt-[max(18px,env(safe-area-inset-top,0px))] text-bone"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE_CUT }}
          >
            <div className="flex items-start justify-between">
              <button onClick={onClose} className="micro ln">Cerrar ×</button>
              <span className="micro text-taupe">Drop 01 «Vigilia» · disponible</span>
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-[1.6fr_1fr] md:items-end">
              <ul>
                {LINKS.map((l, i) => (
                  <li key={l.href} className="overflow-hidden border-b border-bone/15">
                    <motion.a
                      ref={i === 0 ? first : undefined}
                      href={l.href}
                      onClick={onClose}
                      className="group flex items-baseline gap-4 py-2 md:gap-8"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.25 + i * 0.06 }}
                    >
                      <span className="micro w-8 text-taupe">0{i + 1}</span>
                      <span className="gothic text-[clamp(40px,6vw,84px)] leading-[1.04] transition-[color,transform] duration-500 ease-out group-hover:translate-x-3 group-hover:text-taupe">
                        {l.label}
                      </span>
                      <span className="micro ml-auto hidden text-taupe sm:inline">{l.note}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <div className="micro grid gap-4 text-taupe">
                <p>Culiacán, Sinaloa<br />Envíos a todo México</p>
                <p>Lunes a viernes<br />10:00 a 18:00</p>
                <p>hola@santoruido.mx</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { STORE, mxn, product, shotIn, type Product } from "@/data/catalog";
import Photo from "@/components/Photo";
import ProductCard, { Heart, badgeOf } from "@/components/ProductCard";
import { EASE_CUT, EASE_OUT, Up } from "@/components/Reveal";
import { useBag } from "@/state/bag";
import { useSaved } from "@/state/saved";
import NotFound from "./NotFound";

const LINES = { vigilia: "Drop 01 «Vigilia»", liturgia: "Liturgia · básicos", ceniza: "Drop 02 «Ceniza» · próximamente" };

// chest, length and sleeve, in cm, of the garment laid flat
const MEASURES: Record<string, [number, number, number]> = {
  XS: [56, 68, 58], S: [59, 70, 59], M: [62, 72, 60], L: [65, 74, 61], XL: [68, 76, 62], XXL: [71, 78, 63],
};

export default function ProductPage() {
  const { id = "" } = useParams();
  const p = product(id);
  if (!p) return <NotFound />;
  return <Piece key={p.id} p={p} />;
}

function Piece({ p }: { p: Product }) {
  const [params, setParams] = useSearchParams();
  const ci = Math.max(0, p.colours.findIndex((c) => c.slug === params.get("color")));
  const colour = p.colours[ci];
  const [size, setSize] = useState("");
  const [guide, setGuide] = useState(false);
  const [shake, setShake] = useState(0);
  const [notified, setNotified] = useState(false);
  const { add } = useBag();
  const saved = useSaved();
  const badge = badgeOf(p);
  const shots = [shotIn(p, colour, "front"), shotIn(p, colour, "back"), ...p.extra];

  const buy = () => {
    if (!size) {
      setShake((n) => n + 1);
      return;
    }
    add(p, size);
  };
  const setColour = (k: number) => {
    const next = new URLSearchParams(params);
    if (k) next.set("color", p.colours[k].slug);
    else next.delete("color");
    setParams(next, { replace: true });
  };

  const look = STORE.filter((x) => x.drop === p.drop && x.kind !== p.kind && x.id !== p.id).slice(0, 4);
  const like = STORE.filter((x) => x.kind === p.kind && x.id !== p.id).slice(0, 4);

  return (
    <div className="bg-bone pt-[76px] text-ink">
      <nav className="gx micro flex flex-wrap gap-2 pt-8 text-smoke" aria-label="Ruta">
        <Link to="/" className="ln">Inicio</Link><span>/</span>
        <Link to="/catalogo" className="ln">Catálogo</Link><span>/</span>
        <Link to={`/catalogo?cat=${p.kind.toLowerCase()}`} className="ln">{p.kind}</Link><span>/</span>
        <span className="text-ink">{p.name}</span>
      </nav>

      <div className="gx mt-6 grid gap-10 pb-[10vh] lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        {/* photos: 2×2 on a computer, a strip you swipe on a phone */}
        <Gallery shots={shots} name={p.name} colourKey={colour.slug} />

        {/* the piece */}
        <div className="lg:sticky lg:top-[96px] lg:self-start">
          <div className="flex items-center justify-between gap-4">
            <p className="micro text-smoke">N.º {p.n} · {LINES[p.drop]}</p>
            {badge && <span className="micro bg-ink px-2 py-1 text-bone">{badge}</span>}
          </div>
          <h1 className="gothic mt-4 text-[clamp(48px,5.4vw,84px)] leading-[0.9] text-blood">{p.name}</h1>
          <p className="mt-4 text-[22px] font-semibold tabular-nums">{mxn(p.price)} <span className="text-[13px] font-medium text-smoke">MXN, IVA incluido</span></p>

          <div className="mt-8">
            <p className="micro">Color: <span className="text-smoke">{colour.name}</span></p>
            <div className="mt-3 flex gap-2">
              {p.colours.map((c, k) => (
                <button key={c.slug} onClick={() => setColour(k)} aria-pressed={k === ci} aria-label={c.name} title={c.name} className={`grid h-11 w-11 place-items-center ${k === ci ? "ring-1 ring-ink" : "hover:ring-1 hover:ring-ink/40"}`}>
                  <span className="block h-8 w-8 ring-1 ring-inset ring-ink/25" style={{ background: c.hex }} />
                </button>
              ))}
            </div>
          </div>

          <motion.div key={shake} className="mt-8" animate={shake ? { x: [0, -8, 7, -4, 0] } : undefined} transition={{ duration: 0.4 }}>
            <div className="flex items-baseline justify-between">
              <p className="micro">Talla: <span className={shake && !size ? "text-blood" : "text-smoke"}>{size || (shake ? "elige una" : "—")}</span></p>
              {p.sizes.length > 1 && <button onClick={() => setGuide(true)} className="micro ln">Guía de tallas</button>}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {p.sizes.map((s) => {
                const out = p.soldOut?.includes(s);
                return (
                  <button
                    key={s}
                    disabled={out || p.soon}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={`micro h-12 border transition-colors duration-200 ${size === s ? "border-ink bg-ink text-bone" : "border-ink/30 hover:border-ink"} disabled:border-ink/15 disabled:text-ink/35 ${out ? "line-through" : ""}`}
                    aria-label={out ? `Talla ${s} agotada` : `Talla ${s}`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <p className="micro mt-3 h-4 text-smoke">
              {size && p.low?.includes(size) ? "Quedan pocas piezas en esta talla" : p.soldOut?.length ? `Agotada: ${p.soldOut.join(", ")}. No se vuelve a hacer.` : ""}
            </p>
          </motion.div>

          <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
            {p.soon ? (
              <button onClick={() => setNotified(true)} className="micro h-14 bg-ink text-bone transition-colors duration-300 hover:bg-blood">
                {notified ? "Listo: así se vería el aviso (es un concepto)" : "Avísame cuando salga"}
              </button>
            ) : (
              <button onClick={buy} className="micro h-14 bg-ink text-bone transition-colors duration-300 hover:bg-blood">Agregar a la bolsa</button>
            )}
            <button onClick={() => saved.toggle(p.id)} aria-pressed={saved.has(p.id)} aria-label={saved.has(p.id) ? "Quitar de guardados" : "Guardar"} className="grid h-14 w-14 place-items-center border border-ink transition-colors hover:bg-ink hover:text-bone">
              <Heart on={saved.has(p.id)} />
            </button>
          </div>
          <ul className="micro mt-5 grid gap-1.5 text-smoke">
            <li>Envío gratis desde $1,500 MXN · de 3 a 5 días hábiles</li>
            <li>Cambios de talla gratis en 30 días</li>
            <li>Hecho en Culiacán, Sinaloa</li>
          </ul>

          {/* what's written inside: a hang tag */}
          <Tag p={p} />

          <div className="mt-8 border-b border-ink/20">
            <Fold title="Descripción y ajuste" open>
              <p className="max-w-[52ch] text-[15px] leading-relaxed">{p.text}</p>
              <ul className="mt-4 grid gap-1.5 text-[14px]">
                {p.details.map((d) => <li key={d} className="flex gap-3"><span className="text-blood">—</span>{d}</li>)}
                <li className="flex gap-3"><span className="text-blood">—</span>Corte: {p.fit}</li>
              </ul>
            </Fold>
            <Fold title="Material y cuidados">
              <CareLabel p={p} />
            </Fold>
            <Fold title="Envíos y cambios">
              <p className="max-w-[52ch] text-[14px] leading-relaxed">Enviamos a todo México en 3 a 5 días hábiles, gratis desde $1,500 MXN. Si la talla no te quedó, la cambias gratis en los primeros 30 días, mientras quede en existencia: las tiradas son cortas y no se repiten.</p>
            </Fold>
          </div>
        </div>
      </div>

      {look.length > 0 && <Row title="Completa el look" items={look} />}
      {like.length > 0 && <Row title={`Más ${p.kind.toLowerCase()}`} items={like} />}

      <SizeGuide open={guide} onClose={() => setGuide(false)} p={p} />
    </div>
  );
}

function Gallery({ shots, name, colourKey }: { shots: ReturnType<typeof shotIn>[]; name: string; colourKey: string }) {
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const views = ["de frente", "de espalda", "detalle", "puesta"];
  return (
    <div className="relative">
      <div
        ref={strip}
        onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="no-bar -mx-[max(16px,4vw)] flex snap-x snap-mandatory overflow-x-auto lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-2 lg:overflow-visible"
      >
        {shots.map((s, k) => (
          <motion.div
            key={`${colourKey}-${k}`}
            className="w-full shrink-0 snap-start lg:w-auto"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 0.9, ease: EASE_CUT, delay: k * 0.08 }}
          >
            <Photo shot={s} eager={k < 2} alt={`${name}, ${views[k]}`} className={k < 2 ? "!bg-ink" : ""} />
          </motion.div>
        ))}
      </div>
      <p className="micro absolute bottom-3 right-3 bg-bone px-2 py-1 lg:hidden">{at + 1} / {shots.length}</p>
    </div>
  );
}

function Tag({ p }: { p: Product }) {
  return (
    <Up className="relative mt-10 bg-ink px-6 pb-6 pt-8 text-bone">
      <span className="absolute left-1/2 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-bone" aria-hidden="true" />
      <p className="micro flex justify-between text-taupe"><span>Lo que dice por dentro</span><span>N.º {p.n}</span></p>
      <p className="gothic mt-4 text-[30px] leading-[1.05]">«{p.label}»</p>
      <p className="micro mt-5 text-taupe">Santo Ruido · Culiacán, Sinaloa</p>
    </Up>
  );
}

/** the care label, set like the woven one sewn inside */
function CareLabel({ p }: { p: Product }) {
  return (
    <div className="mx-auto max-w-[260px] border-x border-dashed border-ink/40 bg-ink/[0.04] px-5 py-6 text-center">
      <p className="micro">Santo Ruido</p>
      <p className="micro mt-3 normal-case tracking-[0.06em]">{p.fabric}</p>
      <div className="mx-auto my-4 h-px w-10 bg-ink/40" />
      <ul className="micro grid gap-2 normal-case leading-snug tracking-[0.04em]">
        {p.care.map((c) => <li key={c}>{c}</li>)}
      </ul>
      <div className="mx-auto my-4 h-px w-10 bg-ink/40" />
      <p className="micro">Hecho en México</p>
    </div>
  );
}

function Fold({ title, open = false, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  const [on, setOn] = useState(open);
  return (
    <div className="border-t border-ink/20">
      <button onClick={() => setOn((v) => !v)} aria-expanded={on} className="micro flex w-full items-center justify-between py-5">
        {title}
        <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.3 }} className="text-[16px] leading-none">+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {on && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE_OUT }} className="overflow-hidden">
            <div className="pb-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Row({ title, items }: { title: string; items: Product[] }) {
  return (
    <section className="gx border-t border-ink/15 py-[8vh]">
      <h2 className="gothic text-[clamp(44px,5vw,76px)] leading-none text-blood">{title}</h2>
      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-4 lg:grid-cols-4">
        {items.map((x) => <ProductCard key={x.id} p={x} />)}
      </div>
    </section>
  );
}

function SizeGuide({ open, onClose, p }: { open: boolean; onClose: () => void; p: Product }) {
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-ink/45" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Guía de tallas"
            className="fixed inset-y-0 right-0 z-[61] w-full max-w-[460px] overflow-y-auto border-l border-ink bg-bone px-5 pb-10 pt-[max(20px,env(safe-area-inset-top,0px))] text-ink"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE_CUT }}
          >
            <div className="flex items-baseline justify-between border-b border-ink pb-4">
              <h2 className="gothic text-[34px] leading-none">Guía de tallas</h2>
              <button onClick={onClose} className="micro ln">Cerrar ×</button>
            </div>
            <p className="mt-5 text-[14px] leading-relaxed">{p.name}: corte {p.fit.toLowerCase()}. Medidas de la prenda extendida, en centímetros. Si te gusta más justa, baja una talla.</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-[14px] tabular-nums">
                <thead><tr className="micro border-b border-ink">{["Talla", "Pecho", "Largo", "Manga"].map((h) => <th key={h} className="py-3 pr-4 font-medium">{h}</th>)}</tr></thead>
                <tbody>
                  {Object.entries(MEASURES).map(([s, m]) => (
                    <tr key={s} className={`border-b border-ink/15 ${p.soldOut?.includes(s) ? "text-ink/40" : ""}`}>
                      <td className="py-3 pr-4 font-semibold">{s}</td>
                      {m.map((v, k) => <td key={k} className="py-3 pr-4">{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 grid gap-3 text-[14px] leading-relaxed">
              <p className="micro">Cómo medir</p>
              <p><b className="font-semibold">Pecho:</b> de axila a axila, con la prenda extendida, y multiplica por dos.</p>
              <p><b className="font-semibold">Largo:</b> del punto más alto del hombro hasta la orilla de abajo.</p>
              <p><b className="font-semibold">Manga:</b> de la costura del hombro hasta el puño.</p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

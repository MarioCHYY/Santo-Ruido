import { AnimatePresence, motion } from "framer-motion";
import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { C, KINDS, STORE, mxn, type Drop, type Product } from "@/data/catalog";
import ProductCard from "@/components/ProductCard";
import { EASE_CUT, EASE_OUT, Letters, Up } from "@/components/Reveal";
import { useSaved } from "@/state/saved";
import { useCountdown } from "@/hooks/useCountdown";
import { useMedia } from "@/hooks/useMedia";

/**
 * The whole store, the way a big retailer lays out a category (H&M and the like): categories on top,
 * one "filter and sort" panel with counts on every option, the filters in use as chips you can remove,
 * a choice of grid size, and "load more" instead of endless scrolling. Everything lives in the URL,
 * so a filtered list can be shared or come back with the back button.
 */

const PAGE = 12;
const DROPS: { id: Drop; label: string; note: string }[] = [
  { id: "vigilia", label: "Vigilia", note: "Drop 01" },
  { id: "liturgia", label: "Liturgia", note: "Básicos" },
  { id: "ceniza", label: "Ceniza", note: "Drop 02 · próximamente" },
];
const PRICES = [
  { k: "0-800", label: `Hasta ${mxn(800)}`, min: 0, max: 800 },
  { k: "800-1500", label: `${mxn(800)} a ${mxn(1500)}`, min: 800, max: 1500 },
  { k: "1500-2500", label: `${mxn(1500)} a ${mxn(2500)}`, min: 1500, max: 2500 },
  { k: "2500", label: `Más de ${mxn(2500)}`, min: 2500, max: Infinity },
];
const SORTS = [
  { k: "", label: "Recomendado" },
  { k: "nuevo", label: "Lo más nuevo" },
  { k: "precio-asc", label: "Precio: de menor a mayor" },
  { k: "precio-desc", label: "Precio: de mayor a menor" },
];
const COLOURS = Object.values(C);
const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Única"];
const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

type Facet = "col" | "talla" | "color" | "precio";
interface Filters { col: string[]; talla: string[]; color: string[]; precio: string[]; disp: boolean; guardados: boolean }

function matches(p: Product, f: Filters, saved: string[], skip?: Facet) {
  if (skip !== "col" && f.col.length && !f.col.includes(p.drop)) return false;
  if (skip !== "talla" && f.talla.length && !f.talla.some((s) => p.sizes.includes(s) && !p.soldOut?.includes(s))) return false;
  if (skip !== "color" && f.color.length && !p.colours.some((c) => f.color.includes(c.slug))) return false;
  if (skip !== "precio" && f.precio.length && !f.precio.some((k) => { const r = PRICES.find((x) => x.k === k)!; return p.price >= r.min && p.price < r.max; })) return false;
  if (f.disp && p.soon) return false;
  if (f.guardados && !saved.includes(p.id)) return false;
  return true;
}

const newness = (p: Product) => (p.soon ? 3 : p.isNew ? 2 : p.drop === "vigilia" ? 1 : 0);

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const saved = useSaved();
  const wide = useMedia("(min-width: 1024px)");
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [big, setBig] = useState(false);

  const list = (k: string) => (params.get(k) ?? "").split(",").filter(Boolean);
  const cat = KINDS.find((k) => k !== "Todo" && slug(k) === params.get("cat")) ?? "Todo";
  const sort = params.get("orden") ?? "";
  const f: Filters = { col: list("col"), talla: list("talla"), color: list("color"), precio: list("precio"), disp: params.get("disp") === "1", guardados: params.get("guardados") === "1" };

  const set = (k: string, v: string | string[] | boolean | null) => {
    const next = new URLSearchParams(params);
    const val = Array.isArray(v) ? v.join(",") : v === true ? "1" : v || "";
    if (val) next.set(k, val);
    else next.delete(k);
    setParams(next, { replace: true });
  };
  const flip = (k: Facet, v: string) => set(k, f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v]);

  const inCat = STORE.filter((p) => cat === "Todo" || p.kind === cat);
  const results = useMemo(() => {
    const r = inCat.filter((p) => matches(p, f, saved.ids));
    if (sort === "nuevo") return [...r].sort((a, b) => newness(b) - newness(a));
    if (sort === "precio-asc") return [...r].sort((a, b) => a.price - b.price);
    if (sort === "precio-desc") return [...r].sort((a, b) => b.price - a.price);
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, saved.ids]);
  const countWith = (k: Facet, test: (p: Product) => boolean) => inCat.filter((p) => matches(p, f, saved.ids, k) && test(p)).length;

  useEffect(() => setShown(PAGE), [params]);

  const chips: { label: string; off: () => void }[] = [
    ...f.col.map((v) => ({ label: DROPS.find((d) => d.id === v)?.label ?? v, off: () => flip("col", v) })),
    ...f.talla.map((v) => ({ label: `Talla ${v}`, off: () => flip("talla", v) })),
    ...f.color.map((v) => ({ label: COLOURS.find((c) => c.slug === v)?.name ?? v, off: () => flip("color", v) })),
    ...f.precio.map((v) => ({ label: PRICES.find((x) => x.k === v)?.label ?? v, off: () => flip("precio", v) })),
    ...(f.disp ? [{ label: "Solo disponibles", off: () => set("disp", null) }] : []),
    ...(f.guardados ? [{ label: "Guardados", off: () => set("guardados", null) }] : []),
  ];
  const clear = () => {
    const next = new URLSearchParams();
    if (params.get("cat")) next.set("cat", params.get("cat")!);
    if (sort) next.set("orden", sort);
    setParams(next, { replace: true });
  };
  const plain = !chips.length && cat === "Todo" && !sort;
  const title = f.guardados ? "Guardados" : cat === "Todo" ? "Catálogo" : cat;
  const visible = results.slice(0, shown);
  const cols = big ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-4";

  return (
    <div className="bg-bone pt-[76px] text-ink">
      {/* header */}
      <header className="gx pb-8 pt-8">
        <nav className="micro flex gap-2 text-smoke" aria-label="Ruta">
          <Link to="/" className="ln">Inicio</Link><span>/</span>
          <Link to="/catalogo" className="ln">Catálogo</Link>
          {cat !== "Todo" && <><span>/</span><span className="text-ink">{cat}</span></>}
        </nav>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h1 key={title} className="gothic text-[clamp(76px,14vw,230px)] leading-[0.8] text-blood">
            <Letters text={title} step={0.035} />
          </h1>
          <p className="micro max-w-[34ch] pb-3 text-smoke">
            Tres líneas, {STORE.length} piezas. Hecho en Culiacán, en tiradas cortas: lo que se acaba no se vuelve a hacer.
          </p>
        </div>

        {/* categories */}
        <div className="no-bar mt-10 flex gap-6 overflow-x-auto border-b border-ink/20" role="tablist" aria-label="Categorías">
          {KINDS.map((k) => {
            const n = k === "Todo" ? STORE.length : STORE.filter((p) => p.kind === k).length;
            const on = k === cat;
            return (
              <button
                key={k}
                role="tab"
                aria-selected={on}
                onClick={() => set("cat", k === "Todo" ? null : slug(k))}
                className={`micro relative shrink-0 pb-3 ${on ? "text-ink" : "text-smoke hover:text-ink"}`}
              >
                {k} <span className="text-smoke">({n})</span>
                {on && <motion.span layoutId="cat-line" className="absolute inset-x-0 -bottom-px h-[2px] bg-ink" transition={{ duration: 0.45, ease: EASE_CUT }} />}
              </button>
            );
          })}
        </div>
        {/* the three lines, as quick filters */}
        <div className="mt-4 flex flex-wrap gap-2">
          {DROPS.map((d) => {
            const on = f.col.includes(d.id);
            return (
              <button key={d.id} onClick={() => flip("col", d.id)} aria-pressed={on} className={`micro border px-3 py-2 transition-colors duration-300 ${on ? "border-ink bg-ink text-bone" : "border-ink/30 hover:border-ink"}`}>
                {d.label} <span className={on ? "text-taupe" : "text-smoke"}>· {d.note}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* toolbar: stays under the black bar while you scroll */}
      <div className="gx sticky top-[calc(env(safe-area-inset-top,0px)+46px)] z-30 flex items-center gap-4 border-y border-ink/15 bg-bone py-3">
        <button onClick={() => setOpen(true)} className="micro flex shrink-0 items-center gap-2 border border-ink px-4 py-2.5 transition-colors duration-300 hover:bg-ink hover:text-bone">
          Filtrar y ordenar{chips.length + (sort ? 1 : 0) ? ` (${chips.length + (sort ? 1 : 0)})` : ""}
        </button>
        <div className="no-bar flex min-w-0 flex-1 gap-2 overflow-x-auto">
          <AnimatePresence initial={false}>
            {chips.map((c) => (
              <motion.button
                key={c.label}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={c.off}
                className="micro flex shrink-0 items-center gap-2 bg-ink px-3 py-2 text-bone hover:bg-blood"
                aria-label={`Quitar filtro ${c.label}`}
              >
                {c.label} <span aria-hidden="true">×</span>
              </motion.button>
            ))}
          </AnimatePresence>
          {chips.length > 1 && <button onClick={clear} className="micro ln shrink-0 self-center">Borrar filtros</button>}
        </div>
        <span className="micro hidden shrink-0 tabular-nums text-smoke sm:inline" aria-live="polite">{results.length} piezas</span>
        <div className="flex shrink-0 items-center gap-1" role="group" aria-label="Tamaño de la cuadrícula">
          <span className="micro mr-1 hidden text-smoke md:inline">Vista</span>
          <button onClick={() => setBig(false)} aria-pressed={!big} className={`micro h-8 w-8 ${!big ? "bg-ink text-bone" : "hover:bg-ink/10"}`} aria-label={wide ? "Cuatro por fila" : "Dos por fila"}>{wide ? 4 : 2}</button>
          <button onClick={() => setBig(true)} aria-pressed={big} className={`micro h-8 w-8 ${big ? "bg-ink text-bone" : "hover:bg-ink/10"}`} aria-label={wide ? "Dos por fila" : "Una por fila"}>{wide ? 2 : 1}</button>
        </div>
      </div>

      {/* grid */}
      <section className="gx pb-[12vh] pt-8" aria-label="Piezas">
        {results.length === 0 ? (
          <div className="grid justify-items-start gap-5 py-[12vh]">
            <p className="gothic text-[clamp(48px,7vw,96px)] leading-none text-blood">Silencio.</p>
            <p className="max-w-[40ch] text-[15px]">Nada coincide con esos filtros. Quita alguno o vuelve a ver todo.</p>
            <button onClick={clear} className="micro bg-ink px-5 py-3 text-bone hover:bg-blood">Borrar filtros</button>
          </div>
        ) : (
          <div className={`grid gap-x-3 gap-y-10 md:gap-x-4 ${cols}`}>
            {visible.map((p, k) => (
              <Fragment key={p.id}>
                {plain && k === 4 && <Editorial key="ed-1" big={big} kind="revista" />}
                {plain && k === 12 && <Editorial key="ed-2" big={big} kind="ceniza" />}
                <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE_OUT, delay: (k % PAGE) * 0.035 }}>
                  <ProductCard p={p} eager={k < 4} />
                </motion.div>
              </Fragment>
            ))}
          </div>
        )}

        {results.length > 0 && (
          <div className="mx-auto mt-16 grid max-w-[320px] justify-items-center gap-4 text-center">
            <p className="micro text-smoke">Has visto {Math.min(shown, results.length)} de {results.length} piezas</p>
            <div className="relative h-px w-full bg-ink/15">
              <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-ink" animate={{ scaleX: Math.min(1, shown / results.length) }} transition={{ duration: 0.6, ease: EASE_OUT }} />
            </div>
            {shown < results.length && (
              <button onClick={() => setShown((s) => s + PAGE)} className="micro w-full border border-ink py-3.5 transition-colors duration-300 hover:bg-ink hover:text-bone">
                Cargar más
              </button>
            )}
          </div>
        )}
      </section>

      <FilterPanel
        open={open}
        onClose={() => setOpen(false)}
        f={f}
        sort={sort}
        total={results.length}
        setSort={(k) => set("orden", k || null)}
        flip={flip}
        setDisp={(v) => set("disp", v || null)}
        setSaved={(v) => set("guardados", v || null)}
        clear={clear}
        count={countWith}
        savedCount={saved.ids.length}
      />
    </div>
  );
}

/** a campaign tile between the pieces, like the big stores do, but with the drop's voice */
function Editorial({ kind, big }: { kind: "revista" | "ceniza"; big: boolean }) {
  const t = useCountdown();
  const span = big ? "sm:col-span-2" : "col-span-2";
  if (kind === "revista")
    return (
      <Up className={`${span} relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-ink p-6 text-bone md:p-8`}>
        <p className="micro text-taupe">Drop 01 · La revista</p>
        <div>
          <p className="gothic text-[clamp(64px,9vw,150px)] leading-[0.82]">Vigilia</p>
          <p className="mt-4 max-w-[36ch] text-[14px] leading-relaxed text-bone/85">Las {STORE.filter((p) => p.drop === "vigilia").length} piezas del drop, hoja por hoja, como un catálogo impreso.</p>
          <Link to="/catalogo/vigilia" className="micro ln mt-5 inline-block" data-cursor="Leer">Hojear la revista →</Link>
        </div>
      </Up>
    );
  return (
    <Up className={`${span} relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-blood p-6 text-bone md:p-8`}>
      <p className="micro text-bone/70">Drop 02 · Ceniza</p>
      <div>
        <p className="gothic text-[clamp(56px,8vw,132px)] leading-[0.85]">Sale el viernes</p>
        <p className="mt-4 text-[28px] font-semibold tabular-nums tracking-[-0.02em]" aria-label={`En ${t.d} días, ${t.h} horas y ${t.m} minutos`}>
          {t.d}d {t.h}h {t.m}m {t.s}s
        </p>
        <a href="#contacto" className="micro ln mt-4 inline-block">Avísame →</a>
      </div>
    </Up>
  );
}

function Box({ on }: { on: boolean }) {
  return (
    <span className={`grid h-4 w-4 shrink-0 place-items-center border border-ink ${on ? "bg-ink" : ""}`} aria-hidden="true">
      {on && <span className="block h-1.5 w-1.5 bg-bone" />}
    </span>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-ink/15 py-5">
      <legend className="micro float-left mb-4 w-full">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

function FilterPanel(props: {
  open: boolean; onClose: () => void; f: Filters; sort: string; total: number;
  setSort: (k: string) => void; flip: (k: Facet, v: string) => void; setDisp: (v: boolean) => void; setSaved: (v: boolean) => void;
  clear: () => void; count: (k: Facet, test: (p: Product) => boolean) => number; savedCount: number;
}) {
  const { open, onClose, f, sort, total, setSort, flip, setDisp, setSaved, clear, count, savedCount } = props;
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
            aria-label="Filtrar y ordenar"
            className="fixed inset-y-0 right-0 z-[61] grid w-full max-w-[420px] grid-rows-[auto_1fr_auto] border-l border-ink bg-bone text-ink"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE_CUT }}
          >
            <div className="flex items-baseline justify-between border-b border-ink px-5 pb-4 pt-[max(20px,env(safe-area-inset-top,0px))]">
              <h2 className="gothic text-[34px] leading-none">Filtrar y ordenar</h2>
              <button onClick={onClose} className="micro ln">Cerrar ×</button>
            </div>

            <div className="no-bar overflow-y-auto px-5">
              <Group title="Ordenar por">
                <div className="grid gap-3">
                  {SORTS.map((s) => (
                    <label key={s.k} className="flex cursor-pointer items-center gap-3 text-[14px]">
                      <input type="radio" name="orden" className="sr-only" checked={sort === s.k} onChange={() => setSort(s.k)} />
                      <span className={`grid h-4 w-4 place-items-center rounded-full border border-ink`} aria-hidden="true">{sort === s.k && <span className="h-2 w-2 rounded-full bg-ink" />}</span>
                      {s.label}
                    </label>
                  ))}
                </div>
              </Group>

              <Group title="Colección">
                <div className="grid gap-3">
                  {DROPS.map((d) => {
                    const n = count("col", (p) => p.drop === d.id);
                    return (
                      <label key={d.id} className={`flex cursor-pointer items-center gap-3 text-[14px] ${n ? "" : "opacity-40"}`}>
                        <input type="checkbox" className="sr-only" checked={f.col.includes(d.id)} onChange={() => flip("col", d.id)} />
                        <Box on={f.col.includes(d.id)} />
                        {d.label} <span className="text-smoke">· {d.note}</span>
                        <span className="micro ml-auto text-smoke">{n}</span>
                      </label>
                    );
                  })}
                </div>
              </Group>

              <Group title="Talla">
                <div className="grid grid-cols-4 gap-2">
                  {ALL_SIZES.map((s) => {
                    const n = count("talla", (p) => p.sizes.includes(s) && !p.soldOut?.includes(s));
                    const on = f.talla.includes(s);
                    return (
                      <button key={s} onClick={() => flip("talla", s)} disabled={!n && !on} aria-pressed={on} className={`micro grid h-12 place-items-center gap-0 border ${on ? "border-ink bg-ink text-bone" : "border-ink/30 hover:border-ink"} disabled:opacity-35`}>
                        <span>{s}</span>
                        <span className={`text-[10px] ${on ? "text-taupe" : "text-smoke"}`}>{n}</span>
                      </button>
                    );
                  })}
                </div>
              </Group>

              <Group title="Color">
                <div className="grid grid-cols-2 gap-3">
                  {COLOURS.map((c) => {
                    const n = count("color", (p) => p.colours.some((x) => x.slug === c.slug));
                    const on = f.color.includes(c.slug);
                    return (
                      <label key={c.slug} className={`flex cursor-pointer items-center gap-3 text-[14px] ${n || on ? "" : "opacity-40"}`}>
                        <input type="checkbox" className="sr-only" checked={on} onChange={() => flip("color", c.slug)} />
                        <span className={`grid h-6 w-6 place-items-center ${on ? "ring-1 ring-ink" : ""}`}><span className="h-4 w-4 ring-1 ring-inset ring-ink/30" style={{ background: c.hex }} /></span>
                        {c.name}
                        <span className="micro ml-auto text-smoke">{n}</span>
                      </label>
                    );
                  })}
                </div>
              </Group>

              <Group title="Precio (MXN)">
                <div className="grid gap-3">
                  {PRICES.map((r) => {
                    const n = count("precio", (p) => p.price >= r.min && p.price < r.max);
                    return (
                      <label key={r.k} className={`flex cursor-pointer items-center gap-3 text-[14px] ${n ? "" : "opacity-40"}`}>
                        <input type="checkbox" className="sr-only" checked={f.precio.includes(r.k)} onChange={() => flip("precio", r.k)} />
                        <Box on={f.precio.includes(r.k)} />
                        {r.label}
                        <span className="micro ml-auto text-smoke">{n}</span>
                      </label>
                    );
                  })}
                </div>
              </Group>

              <Group title="Mostrar">
                <div className="grid gap-3 pb-2">
                  <label className="flex cursor-pointer items-center gap-3 text-[14px]">
                    <input type="checkbox" className="sr-only" checked={f.disp} onChange={() => setDisp(!f.disp)} />
                    <Box on={f.disp} /> Solo lo que ya se puede comprar
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 text-[14px]">
                    <input type="checkbox" className="sr-only" checked={f.guardados} onChange={() => setSaved(!f.guardados)} />
                    <Box on={f.guardados} /> Solo mis guardados <span className="micro ml-auto text-smoke">{savedCount}</span>
                  </label>
                </div>
              </Group>
            </div>

            <div className="grid grid-cols-[auto_1fr] gap-3 border-t border-ink px-5 pb-[max(16px,env(safe-area-inset-bottom,0px))] pt-4">
              <button onClick={clear} className="micro px-4 hover:underline">Borrar todo</button>
              <button onClick={onClose} className="micro h-12 bg-ink text-bone transition-colors duration-300 hover:bg-blood">Ver {total} piezas</button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

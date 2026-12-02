import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { KINDS, PRODUCTS, SIZES, mxn, type Product } from "@/data/catalog";
import Photo from "@/components/Photo";
import { EASE_CUT, EASE_OUT, Letters, Up } from "@/components/Reveal";
import { useBag } from "@/state/bag";

/**
 * The catalog as a strip of large photos you drag through, uneven like a contact sheet.
 * Hovering a piece shows its back and its sizes; a size adds it to the bag.
 */
export default function Showroom() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("Todo");
  const list = PRODUCTS.filter((p) => kind === "Todo" || p.kind === kind);
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    setProgress(0);
  }, [kind]);

  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setProgress(max > 0 ? t.scrollLeft / max : 0);
  };
  const step = (d: number) => {
    const t = track.current;
    if (!t) return;
    const item = t.querySelector<HTMLElement>("[data-item]");
    t.scrollBy({ left: d * ((item?.offsetWidth ?? 300) + 24), behavior: "smooth" });
  };

  // drag with the mouse; fingers already scroll natively
  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { on: true, x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4 && !d.moved) {
      d.moved = true;
      track.current.style.scrollSnapType = "none";
      track.current.setPointerCapture(e.pointerId);
    }
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const up = () => {
    if (track.current) track.current.style.scrollSnapType = "";
    drag.current.on = false;
  };
  const swallow = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const count = list.length;
  const at = Math.min(count, Math.round(progress * (count - 1)) + 1);

  return (
    <section id="showroom" className="relative bg-taupe pb-[12vh] pt-[14vh] text-ink" aria-label="Showroom">
      <div className="gx grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="micro mb-4 flex flex-wrap gap-x-6 gap-y-2">
            <span>(02) — Drop 01 «Vigilia» — {String(PRODUCTS.length).padStart(2, "0")} piezas</span>
            <a href="/catalogo" className="ln">Ver todo el catálogo →</a>
          </p>
          {/* the title runs into the photos, which cover its lower edge */}
          <h2 className="gothic relative mb-2 text-[clamp(84px,17vw,280px)] md:-mb-[0.36em] leading-[0.8] text-blood">
            <Letters text="Showroom" inView step={0.04} />
          </h2>
        </div>
        <Up className="grid gap-5 md:justify-items-end md:pb-6">
          <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Filtrar por tipo">
            {KINDS.map((k) => {
              const n = k === "Todo" ? PRODUCTS.length : PRODUCTS.filter((p) => p.kind === k).length;
              return (
                <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} aria-current={kind === k} className={`micro ln ${kind === k ? "" : "text-ink/65 hover:text-ink"}`}>
                  {k} ({n})
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-5">
            <span className="micro tabular-nums">{String(at).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <button onClick={() => step(-1)} className="micro grid h-11 w-11 place-items-center border border-ink transition-colors duration-300 hover:bg-ink hover:text-bone" aria-label="Anterior">←</button>
            <button onClick={() => step(1)} className="micro grid h-11 w-11 place-items-center border border-ink transition-colors duration-300 hover:bg-ink hover:text-bone" aria-label="Siguiente">→</button>
          </div>
        </Up>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onClickCapture={swallow}
        className="no-bar gx flex snap-x snap-proximity items-start gap-6 overflow-x-auto overscroll-x-contain scroll-pl-[max(16px,4vw)] pb-4 select-none"
        data-cursor="Arrastra"
        tabIndex={0}
        aria-label="Piezas del drop; desliza o usa las flechas"
      >
        <AnimatePresence mode="popLayout">
          {list.map((p, k) => (
            <Item key={`${kind}-${p.id}`} p={p} k={k} />
          ))}
        </AnimatePresence>
        <div className="w-px shrink-0" aria-hidden="true" />
      </div>

      <div className="gx mt-8 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-ink/15">
          <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-ink" animate={{ scaleX: Math.max(0.04, progress) }} transition={{ duration: 0.3, ease: EASE_OUT }} />
        </div>
        <span className="micro hidden text-ink/80 sm:inline">Arrastra o usa las flechas</span>
      </div>
    </section>
  );
}

// an uneven rhythm: wide and high, narrow and low…
const RHYTHM = [
  "w-[74vw] md:w-[30vw]",
  "w-[62vw] md:w-[22vw] mt-[8vh] md:mt-[20vh]",
  "w-[70vw] md:w-[26vw] md:mt-[7vh]",
  "w-[62vw] md:w-[21vw] mt-[8vh] md:mt-[26vh]",
];

function Item({ p, k }: { p: Product; k: number }) {
  const { add } = useBag();
  const [flash, setFlash] = useState("");
  const pick = (s: string) => {
    add(p, s);
    setFlash(s);
    window.setTimeout(() => setFlash(""), 900);
  };
  return (
    <motion.article
      data-item
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: Math.min(k, 6) * 0.06 }}
      className={`group shrink-0 snap-start ${RHYTHM[k % RHYTHM.length]}`}
    >
      {/* on the home page the photos read as campaign, in black and white; pointing at a piece brings its colour back */}
      <Link
        to={`/producto/${p.id}`}
        className="relative block [&_img]:grayscale [&_img]:transition-[filter] [&_img]:duration-700 group-hover:[&_img]:grayscale-0 group-focus-within:[&_img]:grayscale-0"
        aria-label={`${p.name}: ver la pieza`}
        draggable={false}
      >
        <Photo shot={p.look ?? p.front} alt={p.look ? `${p.name}, puesta` : `${p.name}, de frente`} className="!bg-ink" />
        {/* the back, wiping in over the front */}
        <div className="absolute inset-0 [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-700 ease-cut group-hover:[clip-path:inset(0_0_0_0)]">
          <Photo shot={p.back} fill alt={`${p.name}, de espalda`} className="!bg-ink" />
        </div>
        <span className="micro absolute left-3 top-3 text-bone">N.º {p.n}</span>
      </Link>
      <div className="mt-3 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
        <h3 className="text-[15px] font-semibold uppercase leading-tight tracking-[0.02em]">{p.name}</h3>
        <span className="text-[15px] font-medium tabular-nums">{mxn(p.price)}</span>
        <span className="micro col-span-2 text-ink/80">{p.colour} · {p.fit} · {p.fabric}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-1 transition-opacity duration-500 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100">
        <span className="micro mr-2 text-ink/80">Agregar</span>
        {SIZES.map((s) => {
          const out = p.soldOut?.includes(s);
          return (
            <button
              key={s}
              disabled={out}
              onClick={() => pick(s)}
              aria-label={out ? `Talla ${s} agotada` : `Agregar ${p.name} en talla ${s}`}
              className={`micro grid h-9 min-w-9 place-items-center px-1 transition-colors duration-200 ${out ? "text-ink/40 line-through" : flash === s ? "bg-blood text-bone" : "hover:bg-ink hover:text-bone"}`}
            >
              {s}
            </button>
          );
        })}
      </div>
      <motion.span
        className="micro mt-1 block h-4 text-ink/80"
        key={flash}
        initial={{ opacity: 0 }}
        animate={{ opacity: flash ? 1 : 0 }}
        transition={{ duration: 0.3, ease: EASE_CUT }}
      >
        {flash && `Talla ${flash} en tu bolsa`}
      </motion.span>
    </motion.article>
  );
}

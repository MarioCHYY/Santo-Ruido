import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { LOOKS, COLLECTIONS, STORE, mxn, product, type Product, type Shot } from "@/data/catalog";
import Photo from "@/components/Photo";
import { Mark, Wordmark } from "@/components/Logo";
import { useMedia } from "@/hooks/useMedia";
import { useCountdown } from "@/hooks/useCountdown";

/**
 * «Vigilia», the drop as a printed catalogue: spreads of two pages on a computer, one page at a time
 * on a phone, and the page turns over like paper. Arrows, the keyboard, a swipe or a click on either
 * half of the spread turn it. Every size inside a page is set in cqw (a share of the page's width),
 * so a page keeps its layout at any size, like a printed one.
 */

const DROP = STORE.filter((p) => p.drop === "vigilia");
const P = (id: string) => product(id)!;
const EASE = [0.6, 0, 0.25, 1] as const;

// ───────────────────────── the pages

function Page({ children, tone = "bone", n, className = "" }: { children: ReactNode; tone?: "bone" | "ink" | "blood"; n?: number; className?: string }) {
  const bg = tone === "ink" ? "bg-ink text-bone" : tone === "blood" ? "bg-blood text-bone" : "bg-bone text-ink";
  return (
    <div className={`relative h-full w-full overflow-hidden [container-type:inline-size] ${bg} ${className}`}>
      {children}
      {n !== undefined && (
        <div className={`absolute inset-x-[6cqw] bottom-[4cqw] flex justify-between text-[2.1cqw] font-medium uppercase tracking-[0.14em] ${tone === "bone" ? "text-smoke" : "text-bone/60"}`}>
          <span>Santo Ruido · Vigilia</span>
          <span>{String(n).padStart(2, "0")}</span>
        </div>
      )}
    </div>
  );
}

const micro = "text-[2.3cqw] font-medium uppercase leading-[1.35] tracking-[0.14em]";

function Pic({ shot, className = "", dark = false }: { shot: Shot; className?: string; dark?: boolean }) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${className}`}>
      <Photo shot={shot} fill className={dark ? "!bg-ink" : ""} />
    </div>
  );
}

function Cover() {
  return (
    <Page tone="blood">
      <div className={`absolute inset-x-[6cqw] top-[6cqw] flex justify-between ${micro} text-bone/80`}>
        <span>N.º 01</span><span>Otoño–invierno 2026</span>
      </div>
      <Mark className="absolute left-1/2 top-[18cqw] h-[34cqw] w-auto -translate-x-1/2 text-bone" />
      <p className="gothic absolute inset-x-0 top-[58cqw] text-center text-[33cqw] leading-[0.8]">Vigilia</p>
      <Wordmark className="absolute left-1/2 top-[100cqw] h-[5.4cqw] w-auto -translate-x-1/2 text-bone" />
      <div className={`absolute inset-x-[6cqw] bottom-[6cqw] flex justify-between ${micro} text-bone/80`}>
        <span>Drop 01 · {DROP.length} piezas</span><span>Culiacán, Sinaloa</span>
      </div>
    </Page>
  );
}

function Manifesto() {
  return (
    <Page n={2}>
      <p className={`absolute left-[6cqw] top-[6cqw] ${micro} text-smoke`}>Carta</p>
      <p className="gothic absolute left-[6cqw] top-[16cqw] text-[16cqw] leading-[0.85] text-blood">La noche<br />que no<br />se duerme</p>
      <div className="absolute inset-x-[6cqw] top-[72cqw] grid gap-[3cqw] text-[3.2cqw] leading-[1.45]">
        <p>En Culiacán la noche no se apaga: siguen las trocas, la música de otra casa, el calor que no se va. Vigilia es la ropa para esas horas.</p>
        <p>Negro sobre negro, capuchas hondas y telas pesadas. Doce piezas cortadas una sola vez: lo que se acaba no se vuelve a hacer.</p>
      </div>
    </Page>
  );
}

function Contents() {
  return (
    <Page n={3}>
      <p className={`absolute left-[6cqw] top-[6cqw] ${micro} text-smoke`}>Índice</p>
      <ol className="absolute inset-x-[6cqw] top-[16cqw] grid gap-[1.6cqw]">
        {DROP.map((p) => (
          <li key={p.id} className="flex items-baseline gap-[2cqw] border-b border-ink/15 pb-[1.4cqw] text-[3.1cqw]">
            <span className={`${micro} w-[7cqw] text-smoke`}>{p.n}</span>
            <span className="flex-1 font-semibold uppercase tracking-[0.02em]">{p.name}</span>
            <span className="tabular-nums">{mxn(p.price)}</span>
          </li>
        ))}
      </ol>
    </Page>
  );
}

function LookPage({ i, n }: { i: number; n: number }) {
  const l = LOOKS[i];
  return (
    <Page tone="ink" n={n}>
      <Pic shot={l.full} className="absolute inset-0" />
      <div className="absolute inset-x-[6cqw] top-[6cqw] flex justify-between text-[2.3cqw] font-medium uppercase tracking-[0.14em] text-bone">
        <span>Look {l.n}</span><span>{l.pieces}</span>
      </div>
    </Page>
  );
}

function OnePiece({ p, n, tone = "bone" }: { p: Product; n: number; tone?: "bone" | "ink" }) {
  return (
    <Page n={n} tone={tone}>
      <Pic shot={p.front} dark={tone !== "ink"} className={`absolute left-[6cqw] right-[6cqw] top-[6cqw] h-[80cqw] ${tone === "ink" ? "[&>div]:!bg-taupe/20" : ""}`} />
      <p className={`absolute left-[6cqw] top-[90cqw] ${micro} ${tone === "ink" ? "text-taupe" : "text-smoke"}`}>N.º {p.n} · {p.kind}</p>
      <p className={`gothic absolute left-[6cqw] top-[95cqw] text-[10cqw] leading-[0.9] ${tone === "ink" ? "text-bone" : "text-blood"}`}>{p.name}</p>
      <p className="absolute right-[6cqw] top-[90cqw] text-[3.4cqw] font-semibold tabular-nums">{mxn(p.price)}</p>
      <p className="absolute left-[6cqw] right-[6cqw] top-[107cqw] line-clamp-2 text-[2.8cqw] leading-[1.45]">{p.text}</p>
      <Link to={`/producto/${p.id}`} className={`absolute bottom-[10cqw] left-[6cqw] ${micro} underline underline-offset-[0.6cqw]`}>Ver en la tienda →</Link>
    </Page>
  );
}

function TwoPieces({ a, b, n }: { a: Product; b: Product; n: number }) {
  return (
    <Page n={n}>
      {[a, b].map((p, k) => (
        <div key={p.id} className="absolute inset-x-[6cqw]" style={{ top: `${6 + k * 62}cqw`, height: "56cqw" }}>
          <Pic shot={p.front} dark className="absolute bottom-0 left-0 top-0 w-[42cqw]" />
          <div className="absolute bottom-0 left-[46cqw] right-0 top-0 flex flex-col justify-end">
            <p className={`${micro} text-smoke`}>N.º {p.n}</p>
            <p className="gothic mt-[1cqw] text-[7.4cqw] leading-[0.92] text-blood">{p.name}</p>
            <p className="mt-[2cqw] text-[2.6cqw] leading-[1.45]">{p.fit} · {p.fabric}</p>
            <p className="mt-[2cqw] flex justify-between text-[3.2cqw] font-semibold tabular-nums">
              {mxn(p.price)}
              <Link to={`/producto/${p.id}`} className={`${micro} font-medium underline underline-offset-[0.6cqw]`}>Ver →</Link>
            </p>
          </div>
        </div>
      ))}
    </Page>
  );
}

function Trio({ ids, title, n }: { ids: string[]; title: string; n: number }) {
  return (
    <Page n={n}>
      <p className={`absolute left-[6cqw] top-[6cqw] ${micro} text-smoke`}>{title}</p>
      <div className="absolute inset-x-[6cqw] top-[14cqw] grid grid-cols-3 gap-[2.4cqw]">
        {ids.map((id) => {
          const p = P(id);
          return (
            <Link key={id} to={`/producto/${id}`} className="block">
              <div className="relative aspect-[3/4]"><Photo shot={p.front} fill className="!bg-ink" /></div>
              <p className="mt-[1.6cqw] text-[2.5cqw] font-semibold uppercase leading-tight tracking-[0.02em]">{p.name}</p>
              <p className="text-[2.5cqw] tabular-nums">{mxn(p.price)}</p>
            </Link>
          );
        })}
      </div>
      <p className="gothic absolute bottom-[12cqw] left-[6cqw] text-[15cqw] leading-[0.85] text-blood">{title}</p>
    </Page>
  );
}

function Psalm({ n }: { n: number }) {
  const p = P("salmo");
  return (
    <Page tone="ink" n={n}>
      <Pic shot={p.back} className="absolute left-[30cqw] right-0 top-0 h-[78cqw] [&>div]:!bg-taupe/20" />
      <p className={`absolute left-[6cqw] top-[6cqw] ${micro} text-taupe`}>N.º {p.n} · El salmo de la casa</p>
      <p className="gothic absolute left-[6cqw] right-[6cqw] top-[64cqw] text-[16cqw] leading-[0.86] text-bone">Del ruido me hice casa.</p>
      <p className="absolute left-[6cqw] right-[30cqw] top-[118cqw] text-[2.8cqw] leading-[1.45] text-bone/80">Impreso en la espalda de la {p.name}, {mxn(p.price)}.</p>
    </Page>
  );
}

function Labels({ n }: { n: number }) {
  return (
    <Page tone="blood" n={n}>
      <p className={`absolute left-[6cqw] top-[6cqw] ${micro} text-bone/70`}>Lo que dice por dentro</p>
      <ul className="absolute inset-x-[6cqw] top-[15cqw] grid gap-[2.2cqw]">
        {DROP.map((p) => (
          <li key={p.id} className="grid grid-cols-[8cqw_1fr] gap-[2cqw] border-b border-bone/20 pb-[2cqw]">
            <span className={`${micro} text-bone/60`}>{p.n}</span>
            <span className="gothic text-[4.2cqw] leading-[1.05]">«{p.label}»</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

function BackCover() {
  const t = useCountdown();
  const ceniza = COLLECTIONS.find((c) => c.id === "ceniza")!;
  return (
    <Page tone="ink">
      <Mark className="absolute left-1/2 top-[14cqw] h-[40cqw] w-auto -translate-x-1/2 text-blood" />
      <p className={`absolute inset-x-0 top-[66cqw] text-center ${micro} text-taupe`}>Después de Vigilia</p>
      <p className="gothic absolute inset-x-0 top-[72cqw] text-center text-[20cqw] leading-[0.85] text-bone">{ceniza.name}</p>
      <p className="absolute inset-x-0 top-[94cqw] text-center text-[6cqw] font-semibold tabular-nums tracking-[-0.02em]">{t.d}d {t.h}h {t.m}m {t.s}s</p>
      <p className={`absolute inset-x-0 top-[104cqw] text-center ${micro} text-taupe`}>{ceniza.line} · sale el viernes a las 20:00</p>
      <Wordmark className="absolute bottom-[7cqw] left-1/2 h-[4cqw] w-auto -translate-x-1/2 text-bone" />
    </Page>
  );
}

const PAGES: ReactNode[] = [
  <Cover key="cover" />,
  <Manifesto key="m" />,
  <Contents key="c" />,
  <LookPage key="l1" i={0} n={4} />,
  <OnePiece key="vigilia" p={P("vigilia")} n={5} />,
  <OnePiece key="cripta" p={P("cripta")} n={6} tone="ink" />,
  <TwoPieces key="vp" a={P("visperas")} b={P("penitente")} n={7} />,
  <LookPage key="l2" i={1} n={8} />,
  <OnePiece key="ermita" p={P("ermita")} n={9} />,
  <Trio key="pants" ids={["nave", "atrio", "claustro"]} title="Pantalones" n={10} />,
  <LookPage key="l3" i={2} n={11} />,
  <Psalm key="psalm" n={12} />,
  <Trio key="acc" ids={["rito", "relicario", "rosario"]} title="Accesorios" n={13} />,
  <Labels key="labels" n={14} />,
  <BackCover key="back" />,
];

// ───────────────────────── the reader

type Turn = { dir: 1 | -1; from: number; to: number } | null;

export default function Magazine() {
  const two = useMedia("(min-width: 900px) and (min-aspect-ratio: 5/4)");
  // with two pages the cover sits alone on the right, so spread s shows pages 2s-1 and 2s
  const count = two ? Math.ceil((PAGES.length + 1) / 2) : PAGES.length;
  const [at, setAt] = useState(0);
  const [turn, setTurn] = useState<Turn>(null);
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => setAt(0), [two]);

  // fit the book in the room: pages are 3:4
  useEffect(() => {
    const fit = () => {
      const el = box.current;
      if (!el) return;
      const cs = getComputedStyle(el);
      const W = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const H = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const ratio = two ? 3 / 2 : 3 / 4;
      const w = Math.min(W, H * ratio);
      setSize({ w, h: w / ratio });
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [two]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (turn) return;
      const to = at + dir;
      if (to < 0 || to >= count) return;
      setTurn({ dir, from: at, to });
    },
    [at, count, turn],
  );
  const done = () => {
    if (!turn) return;
    setAt(turn.to);
    setTurn(null);
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go]);

  // swipe
  const start = useRef<number | null>(null);
  const down = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") start.current = e.clientX; };
  const up = (e: React.PointerEvent) => {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const page = (i: number) => (i >= 0 && i < PAGES.length ? PAGES[i] : <div className="h-full w-full bg-transparent" />);
  const L = (s: number) => page(2 * s - 1);
  const R = (s: number) => page(2 * s);

  const label = two
    ? at === 0 ? "Portada" : at === count - 1 && PAGES.length % 2 === 1 ? `Hojas ${2 * at} y contraportada` : `Hojas ${2 * at}–${2 * at + 1}`
    : at === 0 ? "Portada" : at === count - 1 ? "Contraportada" : `Hoja ${at + 1}`;

  return (
    <div className="flex min-h-[100svh] flex-col bg-ink pt-[60px] text-bone">
      <div className="gx flex items-end justify-between gap-4 pb-3 pt-6">
        <div>
          <p className="micro text-taupe">La revista · Drop 01</p>
          <h1 className="gothic text-[clamp(36px,4vw,56px)] leading-none">Vigilia</h1>
        </div>
        <Link to="/catalogo?col=vigilia" className="micro ln">Comprar el drop →</Link>
      </div>

      <div ref={box} className="gx relative flex items-center justify-center py-3" onPointerDown={down} onPointerUp={up} style={{ height: "max(420px, calc(100svh - 230px))" }}>
        <div className="relative" style={{ width: size.w, height: size.h, perspective: size.w * 2.4 }}>
          {two ? (
            <>
              {/* left and right pages underneath; during a turn they already show what will be uncovered */}
              <div className="absolute inset-y-0 left-0 w-1/2" onClick={(e) => !(e.target as Element).closest("a") && go(-1)} data-cursor={at > 0 ? "Anterior" : undefined}>
                {turn?.dir === -1 ? L(turn.to) : L(at)}
              </div>
              <div className="absolute inset-y-0 right-0 w-1/2" onClick={(e) => !(e.target as Element).closest("a") && go(1)} data-cursor={at < count - 1 ? "Siguiente" : undefined}>
                {turn?.dir === 1 ? R(turn.to) : R(at)}
              </div>
              {/* the spine */}
              {at > 0 && at < count && <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-ink/30" />}
              {turn && (
                <Leaf key={`${turn.from}-${turn.to}`} dir={turn.dir} onDone={done} front={turn.dir === 1 ? R(turn.from) : L(turn.from)} back={turn.dir === 1 ? L(turn.to) : R(turn.to)} />
              )}
            </>
          ) : (
            <>
              <div className="absolute inset-0" onClick={(e) => !(e.target as Element).closest("a") && go(1)}>{turn ? page(turn.to) : page(at)}</div>
              {turn && <Leaf single key={`${turn.from}-${turn.to}`} dir={turn.dir} onDone={done} front={page(turn.from)} back={null} />}
            </>
          )}
        </div>
      </div>

      <div className="gx flex items-center justify-between gap-4 pb-6 pt-2">
        <button onClick={() => go(-1)} disabled={at === 0 || !!turn} className="micro ln disabled:opacity-30">← Anterior</button>
        <div className="grid flex-1 justify-items-center gap-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={label} className="micro" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              {label} <span className="text-taupe">· de {PAGES.length}</span>
            </motion.span>
          </AnimatePresence>
          <div className="relative h-px w-full max-w-[280px] bg-bone/20">
            <motion.div className="absolute inset-0 origin-left bg-bone" animate={{ scaleX: (at + 1) / count }} transition={{ duration: 0.6, ease: EASE }} />
          </div>
        </div>
        <button onClick={() => go(1)} disabled={at === count - 1 || !!turn} className="micro ln disabled:opacity-30">Siguiente →</button>
      </div>
      <p className="micro gx pb-8 text-center text-taupe">{two ? "Haz clic en una hoja, usa las flechas del teclado o desliza" : "Desliza o usa las flechas"}</p>
    </div>
  );
}

/**
 * The sheet that turns: its front is the page you were on, its back the page that lands on the other side.
 * On two pages it turns on the spine; on one page it turns away over the left edge.
 */
function Leaf({ dir, front, back, onDone, single = false }: { dir: 1 | -1; front: ReactNode; back: ReactNode; onDone: () => void; single?: boolean }) {
  const calm = useMedia("(prefers-reduced-motion: reduce)");
  const forward = dir === 1;
  const style = single
    ? { left: 0, right: 0, transformOrigin: forward ? "left center" : "right center" }
    : forward
      ? { left: "50%", right: 0, transformOrigin: "left center" }
      : { left: 0, right: "50%", transformOrigin: "right center" };
  const end = single ? (forward ? -100 : 100) : forward ? -180 : 180;
  useEffect(() => {
    if (calm) onDone();
  }, [calm, onDone]);
  return (
    <motion.div
      className="absolute inset-y-0 z-10"
      style={{ ...style, transformStyle: "preserve-3d" }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: end, opacity: single ? 0 : 1 }}
      transition={{ duration: single ? 0.75 : 1.05, ease: EASE }}
      onAnimationComplete={onDone}
    >
      <div className="absolute inset-0 [backface-visibility:hidden]">
        {front}
        {/* the sheet darkens a little as it lifts */}
        <motion.div className="absolute inset-0 bg-ink" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.35, 0] }} transition={{ duration: single ? 0.75 : 1.05, ease: EASE }} />
      </div>
      {back && <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">{back}</div>}
    </motion.div>
  );
}

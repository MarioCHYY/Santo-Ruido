import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LOOKS, mxn } from "@/data/catalog";
import { EASE_OUT, Letters } from "@/components/Reveal";
import { TopNav } from "@/components/Nav";
import { useMedia } from "@/hooks/useMedia";

const SLIDE = 6; // seconds each look stays
const SWAP = 1.1; // seconds a change takes
const EASE = [0.65, 0, 0.25, 1] as const;

/**
 * The cover: the model, cut out, standing in the middle of the name.
 * Back to front: the hero's colour, "Santo", the model, "Ruido".
 * Three looks; on each change the model slides off the screen to the right while the next one slides in from the left
 * (no fading: one pushes the other),
 * and the whole hero takes that look's colours (bone, oxblood, warm grey).
 */
export default function Hero({ onMenu, menuOpen }: { onMenu: () => void; menuOpen: boolean }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const calm = useMedia("(prefers-reduced-motion: reduce)");
  const look = LOOKS[i];
  const th = look.theme;

  // forward: the model leaves to the right and the next comes in from the left; back: the other way
  const go = useCallback(
    (to: number, d?: 1 | -1) => {
      const n = (to + LOOKS.length) % LOOKS.length;
      if (n === i) return;
      setDir(d ?? (n > i ? 1 : -1));
      setI(n);
    },
    [i],
  );
  const next = () => go(i + 1, 1);

  useEffect(() => {
    if (calm) setPaused(true);
  }, [calm]);

  // the model leans toward the mouse, the name the other way
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const px = useTransform(sx, (v) => v * 16);
  const wx = useTransform(sx, (v) => v * -24);
  const wy = useTransform(sy, (v) => v * -10);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  const colour = { duration: SWAP, ease: EASE };
  const name = "gothic block whitespace-nowrap text-[31vw] leading-[0.8] md:text-[min(25vw,38svh)]";

  return (
    <motion.section
      id="top"
      aria-label="Drop 01 «Vigilia»"
      className={`relative h-[100svh] min-h-[620px] overflow-hidden ${paused ? "paused" : ""}`}
      initial={false}
      animate={{ backgroundColor: th.bg, color: th.text }}
      transition={colour}
      onPointerMove={onMove}
    >
      <TopNav onMenu={onMenu} menuOpen={menuOpen} />

      {/* back: "Santo" */}
      <motion.div style={{ x: wx, y: wy }} className="pointer-events-none absolute inset-x-0 top-[13svh] z-10 flex justify-center md:top-[12svh]">
        <motion.h1 className={name} initial={false} animate={{ color: th.title }} transition={colour}>
          <span className="sr-only">Santo Ruido</span>
          <span aria-hidden="true"><Letters text="Santo" delay={0.45} /></span>
        </motion.h1>
      </motion.div>

      {/* the model: big, the centre of the page, cut off by the bottom edge like a campaign crop; out to the right, the next one in from the left */}
      <motion.div style={{ x: px }} className="absolute inset-x-0 top-[14svh] z-20 h-[108svh] md:top-[8svh] md:h-[178svh]">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={look.n}
            custom={dir}
            className="absolute inset-0 flex items-start justify-center [mask-image:linear-gradient(to_bottom,#000_62%,transparent_79%)] md:[mask-image:none]"
            variants={{
              enter: (d: number) => ({ x: d > 0 ? "-100vw" : "100vw" }),
              show: { x: "0vw" },
              leave: (d: number) => ({ x: d > 0 ? "100vw" : "-100vw" }),
            }}
            initial="enter"
            animate="show"
            exit="leave"
            transition={{ duration: SWAP, ease: EASE }}
          >
            <Link to={`/producto/${look.product}`} className="block h-full" aria-label={`Ver ${look.name}`} data-cursor="Ver" draggable={false}>
              <motion.img
                src={`/fotos/${look.photo.file}`}
                alt={`Look ${look.n}: ${look.pieces}`}
                className="h-full w-auto max-w-none select-none object-contain object-top"
                draggable={false}
                initial={{ y: 40, scale: 0.98 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ duration: 1.4, ease: EASE_OUT }}
              />
            </Link>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* front: "Ruido", over the model's legs */}
      <motion.div style={{ x: wx, y: wy }} className="pointer-events-none absolute inset-x-0 bottom-[7svh] z-30 flex justify-center md:bottom-[1svh]">
        <motion.span className={name} initial={false} animate={{ color: th.title }} transition={colour} aria-hidden="true">
          <Letters text="Ruido" delay={0.7} />
        </motion.span>
      </motion.div>

      {/* the look's small print */}
      <div className="absolute bottom-[1.6svh] left-[5vw] z-40 w-[66vw] md:bottom-auto md:left-[4vw] md:top-[48svh] md:w-[19vw]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={look.n}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="micro grid gap-1"
          >
            <span className="hidden md:block">Look {look.n} — 0{LOOKS.length}</span>
            <span className="text-[13px] font-semibold normal-case tracking-normal md:text-[16px]">{look.name}</span>
            <span className="hidden normal-case tracking-[0.02em] md:block" style={{ color: th.soft }}>{look.pieces}</span>
            <span>{mxn(look.price)} MXN · <Link to={`/producto/${look.product}`} className="ln">Ver la pieza →</Link></span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* editorial note, to the right of the model */}
      <div className="absolute left-[calc(50%+24vw)] top-[48svh] z-40 hidden w-[min(200px,13vw)] lg:block">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={look.n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: EASE_OUT }}>
            <p className="gothic text-[26px] leading-none">{look.product === "tizne" ? "Ceniza" : "Vigilia"}</p>
            <p className="mt-3 text-[12px] leading-[1.5]" style={{ color: th.soft }}>{look.note}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* the turning seal, beside the model */}
      <motion.a
        href="#showroom"
        className="absolute left-[calc(50%-27vw)] top-[54svh] z-40 hidden h-[112px] w-[112px] md:block"
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: EASE_OUT, delay: 1.2 }}
        aria-label="Ir al showroom"
        data-cursor="Showroom"
      >
        <motion.span className="relative grid h-full w-full place-items-center rounded-full" initial={false} animate={{ backgroundColor: th.title, color: th.bg }} transition={colour}>
          <svg viewBox="0 0 120 120" className="spin absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <path id="seal" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
            </defs>
            <text fontSize="9.6" fontWeight="600" letterSpacing="2.2" fill="currentColor" fontFamily="Inter Variable, Helvetica Neue, sans-serif">
              <textPath href="#seal">DROP 01 · VIGILIA · VER SHOWROOM · </textPath>
            </text>
          </svg>
          <span className="text-[26px] leading-none" aria-hidden="true">↘</span>
        </motion.span>
      </motion.a>

      {/* carousel controls down the right side */}
      <div className="absolute right-[max(10px,2vw,env(safe-area-inset-right,0px))] top-[46%] z-40 flex -translate-y-1/2 flex-col items-end gap-1 md:right-[3vw]">
        <button className="micro ln grid h-9 w-9 place-items-center" onClick={() => go(i - 1, -1)} aria-label="Look anterior">↑</button>
        <ol className="flex flex-col items-end">
          {LOOKS.map((l, k) => (
            <li key={l.n}>
              <button
                onClick={() => go(k)}
                aria-label={`Look ${l.n}: ${l.name}`}
                aria-current={k === i}
                className={`micro flex h-8 items-center gap-2 transition-opacity duration-300 ${k === i ? "opacity-100" : "opacity-50 hover:opacity-100"}`}
              >
                <span className="relative hidden h-px w-10 overflow-hidden sm:block" style={{ opacity: k === i ? 1 : 0 }}>
                  <span className="absolute inset-0 bg-current opacity-20" />
                  {k === i && (
                    <span
                      key={`${l.n}-${paused}`}
                      className="fill-run absolute inset-0 bg-current"
                      style={{ ["--dur" as string]: `${SLIDE}s` }}
                      onAnimationEnd={() => !paused && next()}
                    />
                  )}
                </span>
                {l.n}
              </button>
            </li>
          ))}
        </ol>
        <button className="micro ln grid h-9 w-9 place-items-center" onClick={next} aria-label="Look siguiente">↓</button>
        <button className="micro ln mt-2" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "Seguir" : "Pausa"}
        </button>
      </div>
    </motion.section>
  );
}

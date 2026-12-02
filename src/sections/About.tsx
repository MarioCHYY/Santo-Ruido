import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useMedia } from "@/hooks/useMedia";
import { ABOUT_PHOTO } from "@/data/catalog";
import Photo from "@/components/Photo";
import { Rise, Unveil, Up } from "@/components/Reveal";

/**
 * The background film at public/videos/about.mp4. It plays muted, in a loop, turned black and white so
 * it matches the brand, with public/videos/about.jpg as its poster and reduced-motion fallback.
 */
const FILM = "/videos/about.mp4";
const FILM_STILL = "/videos/about.jpg";

const PRINCIPLES = [
  { n: "01", title: "Tiradas cortas", text: "Cada drop se corta una sola vez. Cuando una talla se acaba, se acaba." },
  { n: "02", title: "Telas pesadas", text: "Felpa de 380 a 420 g, gabardina y lona de 16 oz: ropa que aguanta el uso diario." },
  { n: "03", title: "Hecho aquí", text: "Se diseña, se corta y se cose en un taller de Culiacán, Sinaloa." },
];

export default function About() {
  return (
    <section id="about" className="relative bg-bone text-ink" aria-label="About">
      <Film />
      <div className="pb-[14vh]">
      <div className="gx grid gap-12 pt-[14vh] md:grid-cols-12 md:gap-0">
        <div className="relative md:col-span-5 md:col-start-2">
          <Unveil>
            <Photo shot={ABOUT_PHOTO} alt="El taller de Santo Ruido" />
          </Unveil>
          {/* the word sits half on the photo, half on the lavender */}
          <span className="gothic pointer-events-none absolute -right-[4vw] top-[6%] text-[clamp(72px,12vw,200px)] leading-none text-blood md:-right-[22%]">
            <Rise>Taller</Rise>
          </span>
        </div>

        <div className="grid content-end gap-10 md:col-span-4 md:col-start-9">
          {PRINCIPLES.map((p, k) => (
            <Up key={p.n} delay={k * 0.08} className="grid grid-cols-[2.25rem_1fr] gap-x-4 border-t border-ink/25 pt-4">
              <span className="micro">{p.n}</span>
              <div>
                <h3 className="text-[17px] font-semibold uppercase tracking-[0.01em]">{p.title}</h3>
                <p className="mt-2 max-w-[38ch] text-[14px] leading-[1.55] text-ink/80">{p.text}</p>
              </div>
            </Up>
          ))}
          <p className="micro text-smoke">24°48′ N · 107°23′ O</p>
        </div>
      </div>
      </div>
    </section>
  );
}

/**
 * The film stays pinned while you scroll past it, revealing the stacked gothic title and editorial
 * statement letter by letter / word by word as you scroll down.
 */
function Film() {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const calm = useMedia("(prefers-reduced-motion: reduce)");
  const ctaOpacity = useTransform(scrollYProgress, (v) => (calm ? 1 : progressAt(v, 0.78, 0.88)));
  const ctaY = useTransform(scrollYProgress, (v) => (calm ? 0 : (1 - progressAt(v, 0.78, 0.88)) * 18));
  const [failed, setFailed] = useState(false);
  // the film starts muted (browsers only allow muted autoplay); the button turns the music on
  const [sound, setSound] = useState(false);
  const inView = useInView(box, { margin: "200px 0px" });
  const video = useRef<HTMLVideoElement>(null);

  // only play while it can be seen
  useEffect(() => {
    const v = video.current;
    if (!v || calm) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView, calm]);

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    const on = !sound;
    v.muted = !on;
    if (on) v.play().catch(() => {});
    setSound(on);
  };

  return (
    <div ref={box} className="relative h-[220svh] bg-ink text-bone">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0 [filter:grayscale(1)_contrast(1.12)_brightness(.92)]" style={{ scale: calm ? 1 : zoom }}>
          {!failed ? (
            <video
              ref={video}
              src={FILM}
              poster={FILM_STILL}
              muted
              loop
              playsInline
              autoPlay={!calm}
              preload="auto"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
              aria-label="Video promocional de Santo Ruido"
            />
          ) : (
            <img src={FILM_STILL} alt="" className="h-full w-full object-cover object-center motion-safe:animate-[drift_24s_ease-in-out_infinite_alternate]" />
          )}
        </motion.div>
        {/* a flat veil so the words always read */}
        <div className="absolute inset-0 bg-ink/50" />

        {/* broadcast small print in the corners */}
        <div className="gx micro absolute inset-x-0 top-[max(84px,10svh)] flex justify-between text-bone/80">
          <span>(04) — About</span>
          <Timecode running={inView && !calm} />
        </div>
        <div className="gx micro absolute inset-x-0 bottom-[5svh] z-10 flex items-center justify-between gap-6 text-bone/70">
          <span>Culiacán · 24°48′ N 107°23′ O</span>
          <span className="flex items-center gap-6">
            <span className="hidden sm:inline">Santo Ruido TV · Canal 01</span>
            {!failed && (
              <button onClick={toggleSound} aria-pressed={sound} className="ln flex min-h-11 items-center gap-2 text-bone">
                <SoundBars on={sound} />
                {sound ? "Sonido: sí" : "Sonido: no"}
              </button>
            )}
          </span>
        </div>

        {/* stacked gothic title + statement */}
        <div className="gx absolute inset-x-0 top-1/2 -translate-y-1/2">
          <div className="md:ml-[2vw]">
            <h2 className="gothic text-[clamp(72px,min(14.8vw,20.5svh),224px)] leading-[0.83] text-bone">
              <span className="block">
                <ScrollLetters text="Santo" range={[0.02, 0.24]} progress={scrollYProgress} calm={calm} />
              </span>
              <span className="block pl-[0.65em] md:pl-[0.75em]">
                <ScrollLetters text="Ruido" range={[0.16, 0.38]} progress={scrollYProgress} calm={calm} />
              </span>
            </h2>
            <p className="mt-6 text-[clamp(30px,min(5.6vw,8.2svh),90px)] font-semibold leading-[1.05] tracking-[-0.03em] text-bone md:mt-8">
              <span className="block">
                <ScrollWords words={["Ropa", "hecha", "para"]} range={[0.36, 0.56]} progress={scrollYProgress} calm={calm} />
              </span>
              <span className="block">
                <ScrollWords words={["la", "calle", "en"]} range={[0.52, 0.68]} progress={scrollYProgress} calm={calm} />{" "}
                <ScrollLetters
                  text="Culiacán."
                  range={[0.64, 0.8]}
                  progress={scrollYProgress}
                  calm={calm}
                  className="gothic text-[1.12em] font-bold tracking-normal"
                />
              </span>
            </p>
            <motion.div style={{ opacity: ctaOpacity, y: ctaY }} className="mt-7 md:mt-8">
              <Link to="/catalogo" className="micro ln">Ver el catálogo →</Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const progressAt = (v: number, start: number, end: number) => easeOutCubic(clamp01((v - start) / (end - start)));

function ScrollLetters({
  text,
  range,
  progress,
  calm,
  baseOpacity = 0,
  className = "",
}: {
  text: string;
  range: [number, number];
  progress: MotionValue<number>;
  calm: boolean;
  baseOpacity?: number;
  className?: string;
}) {
  const chars = [...text];
  const span = range[1] - range[0];
  return (
    <span className={`inline-block whitespace-nowrap ${className}`} aria-label={text} role="text">
      {chars.map((c, i) => {
        const start = range[0] + (i / chars.length) * span * 0.6;
        const end = start + span * 0.4;
        return (
          <ScrollGlyph
            key={i}
            char={c}
            start={start}
            end={end}
            progress={progress}
            calm={calm}
            baseOpacity={baseOpacity}
          />
        );
      })}
    </span>
  );
}

function ScrollGlyph({
  char,
  start,
  end,
  progress,
  calm,
  baseOpacity,
}: {
  char: string;
  start: number;
  end: number;
  progress: MotionValue<number>;
  calm: boolean;
  baseOpacity: number;
}) {
  const k = (v: number) => (calm ? 1 : progressAt(v, start, end));
  const opacity = useTransform(progress, (v) => baseOpacity + (1 - baseOpacity) * k(v));
  const y = useTransform(progress, (v) => `${(1 - k(v)) * 0.42}em`);
  const rotate = useTransform(progress, (v) => (1 - k(v)) * 5.5);
  return (
    <motion.span aria-hidden="true" style={{ opacity, y, rotate }} className="inline-block">
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

function ScrollWords({
  words,
  range,
  progress,
  calm,
}: {
  words: string[];
  range: [number, number];
  progress: MotionValue<number>;
  calm: boolean;
}) {
  const span = range[1] - range[0];
  return (
    <>
      {words.map((w, i) => {
        const start = range[0] + (i / words.length) * span * 0.6;
        const end = start + span * 0.4;
        return (
          <span key={w + i}>
            <ScrollWord word={w} start={start} end={end} progress={progress} calm={calm} />
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </>
  );
}

function ScrollWord({
  word,
  start,
  end,
  progress,
  calm,
}: {
  word: string;
  start: number;
  end: number;
  progress: MotionValue<number>;
  calm: boolean;
}) {
  const k = (v: number) => (calm ? 1 : progressAt(v, start, end));
  const opacity = useTransform(progress, k);
  const y = useTransform(progress, (v) => `${(1 - k(v)) * 0.32}em`);
  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {word}
    </motion.span>
  );
}

/** three small bars: still when muted, moving like a level meter when the music plays */
function SoundBars({ on }: { on: boolean }) {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
      {[0.5, 1, 0.7].map((h, k) => (
        <span
          key={k}
          className={`w-[2px] origin-bottom bg-current ${on ? "motion-safe:animate-[bars_0.9s_ease-in-out_infinite_alternate]" : ""}`}
          style={{ height: on ? `${h * 100}%` : "25%", animationDelay: `${k * 0.15}s` }}
        />
      ))}
    </span>
  );
}

function Timecode({ running }: { running: boolean }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!running) return;
    const start = performance.now() - t * 1000;
    const iv = window.setInterval(() => setT((performance.now() - start) / 1000), 1000 / 12);
    return () => window.clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  const s = Math.floor(t), f = Math.floor((t % 1) * 24);
  return (
    <span className="flex items-center gap-2 tabular-nums">
      <span className={`h-2 w-2 rounded-full bg-blood ${running ? "animate-pulse" : ""}`} />
      Rec {String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}:{String(f).padStart(2, "0")}
    </span>
  );
}

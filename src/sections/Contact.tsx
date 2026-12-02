import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EASE_OUT, Letters, Rise, Up } from "@/components/Reveal";
import { LINKS } from "@/components/Nav";

const EMAIL = "hola@santoruido.mx";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* the address stays selectable */
    }
  };
  return (
    <footer id="contacto" className="relative overflow-hidden bg-ink pt-[14vh] text-bone" aria-label="Contacto">
      <div className="gx flex items-baseline justify-between">
        <p className="micro">(05) — Contacto</p>
        <p className="micro text-taupe">Respondemos en un día hábil</p>
      </div>

      <div className="gx mt-10 grid gap-14 md:grid-cols-12 md:gap-0">
        <div className="md:col-span-7">
          <h2 className="gothic text-[clamp(72px,12vw,200px)] leading-[0.85] text-bone">
            <Rise>Escríbenos</Rise>
          </h2>
          <Up className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="select-all text-[clamp(22px,3vw,40px)] font-medium tracking-[-0.02em]">{EMAIL}</span>
            <button onClick={copy} className="micro ln text-bone">{copied ? "Copiado" : "Copiar"}</button>
          </Up>
          <Up delay={0.1} className="micro mt-8 grid max-w-[460px] grid-cols-2 gap-6 text-taupe">
            <p>Pedidos, tallas,<br />cambios y prensa</p>
            <p>Lunes a viernes<br />10:00 a 18:00</p>
            <p>Culiacán, Sinaloa<br />Envíos a todo México</p>
            <p>Cambios de talla<br />gratis en 30 días</p>
          </Up>
        </div>

        <Up delay={0.15} className="md:col-span-4 md:col-start-9 md:self-end">
          <p className="text-[18px] font-medium leading-snug">Avísame del Drop 02 «Ceniza».</p>
          <p className="mt-2 text-[14px] text-taupe">Un correo un día antes de que salga. Nada más.</p>
          <form
            className="mt-6 flex items-end gap-4 border-b border-bone/40 pb-2 focus-within:border-bone"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label className="flex-1">
              <span className="micro text-taupe">Correo</span>
              <input type="email" required placeholder="nombre@correo.com" className="mt-1 block w-full bg-transparent text-[16px] text-bone placeholder:text-taupe/70 focus:outline-none" />
            </label>
            <button type="submit" className="micro ln shrink-0 pb-1 text-bone">Enviar →</button>
          </form>
          <AnimatePresence>
            {sent && (
              <motion.p className="micro mt-3 normal-case tracking-[0.02em] text-taupe" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE_OUT }}>
                Listo. Así se vería la confirmación: es un concepto y no se guardó ningún correo.
              </motion.p>
            )}
          </AnimatePresence>
        </Up>
      </div>

      <div className="gx mt-[16vh] grid grid-cols-2 gap-8 border-t border-bone/15 pt-6 md:grid-cols-12">
        <nav className="micro grid content-start gap-2 md:col-span-3" aria-label="Pie de página">
          <span className="text-taupe">Tienda</span>
          {LINKS.map((l) => <a key={l.href} href={l.href} className="ln justify-self-start">{l.label}</a>)}
        </nav>
        <div className="micro grid content-start gap-2 md:col-span-3">
          <span className="text-taupe">Ayuda</span>
          <span>Envíos de 3 a 5 días</span>
          <span>Cambios en 30 días</span>
          <span>Guía de tallas en cada pieza</span>
        </div>
        <p className="micro col-span-2 normal-case tracking-[0.02em] text-taupe md:col-span-5 md:col-start-8">
          Concepto de portafolio de{" "}
          <a href="https://mariobencomodev.com" target="_blank" rel="noreferrer" className="ln text-bone">Mario Bencomo</a>. Santo Ruido es una marca ficticia: las piezas, los precios y las colecciones son de ejemplo.
        </p>
      </div>

      {/* the name across the whole width, rising letter by letter */}
      <p className="gothic mt-6 whitespace-nowrap pb-[max(8px,env(safe-area-inset-bottom,0px))] text-center text-[20.2vw] leading-[0.82] text-blood" aria-hidden="true">
        <Letters text="Santo Ruido" inView step={0.045} />
      </p>
    </footer>
  );
}

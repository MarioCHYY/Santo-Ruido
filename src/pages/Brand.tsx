import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { BARS, LiveSymbol, Mark, SYMBOL_VB, Wordmark } from "@/components/Logo";
import { Letters, Rise, Up } from "@/components/Reveal";
import { STORE, mxn } from "@/data/catalog";

/**
 * The Santo Ruido brand manual: the idea, the voice, the logo and its rules, colour, type,
 * the graphic language, the applications (tags, labels, bag, social) and the files to download.
 */

const CHAPTERS = [
  ["idea", "La idea"],
  ["voz", "La voz"],
  ["logo", "El logo"],
  ["errores", "Usos incorrectos"],
  ["color", "Color"],
  ["tipo", "Tipografía"],
  ["lenguaje", "Lenguaje gráfico"],
  ["aplicaciones", "Aplicaciones"],
  ["foto", "Fotografía"],
  ["movimiento", "Movimiento"],
  ["descargas", "Descargas"],
] as const;

function Chapter({ id, n, title, tone = "bone", children, note }: { id: string; n: number; title: string; tone?: "bone" | "ink" | "taupe"; children: ReactNode; note?: string }) {
  const bg = tone === "ink" ? "bg-ink text-bone" : tone === "taupe" ? "bg-taupe text-ink" : "bg-bone text-ink";
  const head = tone === "ink" ? "text-bone" : "text-blood";
  return (
    <section id={id} className={`${bg} py-[12vh]`} aria-labelledby={`${id}-t`}>
      <div className="gx">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={`micro ${tone === "ink" ? "text-taupe" : tone === "taupe" ? "text-ink/75" : "text-smoke"}`}>{String(n).padStart(2, "0")} — Manual de marca</p>
            <h2 id={`${id}-t`} className={`gothic mt-3 text-[clamp(60px,9vw,150px)] leading-[0.85] ${head}`}>
              <Rise>{title}</Rise>
            </h2>
          </div>
          {note && <p className={`micro max-w-[38ch] ${tone === "ink" ? "text-taupe" : tone === "taupe" ? "text-ink/75" : "text-smoke"}`}>{note}</p>}
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

const card = "border border-ink/15";

export default function Brand() {
  return (
    <div>
      <Cover />
      <Idea />
      <Voice />
      <Logo />
      <Misuse />
      <Colour />
      <Type />
      <Language />
      <Applications />
      <Photography />
      <Motion />
      <Downloads />
    </div>
  );
}

// ───────────────────────── cover

function Cover() {
  return (
    <section className="relative overflow-hidden bg-ink text-bone">
      <div className="gx grid min-h-[100svh] content-between gap-10 pb-10 pt-[100px]">
        <div className="flex justify-between">
          <p className="micro text-taupe">Manual de marca · versión 1 · noviembre 2026</p>
          <p className="micro text-taupe">Santo Ruido · Culiacán, Sinaloa</p>
        </div>
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <LiveSymbol className="h-[clamp(180px,34vh,380px)] w-auto text-blood" />
          <div>
            <Wordmark className="h-auto w-full max-w-[760px] text-bone" title="Santo Ruido" />
            <p className="mt-6 max-w-[46ch] text-[clamp(16px,1.5vw,20px)] leading-relaxed text-bone/85">
              Una cruz hecha con las barras de una onda de sonido. Lo santo y el ruido: lo que se cuida y lo que no se calla. Este manual dice cómo se ve, cómo habla y cómo se usa.
            </p>
          </div>
        </div>
        <ol className="micro grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-6">
          {CHAPTERS.map(([id, t], k) => (
            <li key={id}><a href={`#${id}`} className="ln"><span className="text-taupe">{String(k + 1).padStart(2, "0")}</span> {t}</a></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ───────────────────────── 01 idea

function Idea() {
  const pillars = [
    ["La noche de Culiacán", "El calor que no se va, las trocas, la música de otra casa. La marca vive de noche: los drops salen en viernes a las 20:00 y la colección se llama Vigilia."],
    ["Lo sagrado de la calle", "Altares, milagritos de lámina, exvotos pintados a mano, letreros de iglesia. No como burla: como el lenguaje con el que aquí se cuida lo que importa."],
    ["La interferencia", "La señal que se corta, la bocina saturada, la tele a media noche. El ruido no es un error: es la prueba de que algo está vivo."],
  ];
  return (
    <Chapter id="idea" n={1} title="Lo santo y el ruido" note="La idea de la que sale todo lo demás.">
      <p className="max-w-[26ch] text-[clamp(26px,3.4vw,52px)] font-medium leading-[1.08] tracking-[-0.03em]">
        Ropa oscura para la calle, hecha en Culiacán, que trata lo de todos los días <span className="gothic text-[1.1em] tracking-normal text-blood">como algo santo.</span>
      </p>
      <div className="mt-16 grid gap-10 md:grid-cols-3">
        {pillars.map(([t, d], k) => (
          <Up key={t} delay={k * 0.08} className="border-t border-ink pt-5">
            <p className="micro text-smoke">0{k + 1}</p>
            <h3 className="mt-3 text-[20px] font-semibold uppercase tracking-[0.01em]">{t}</h3>
            <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed">{d}</p>
          </Up>
        ))}
      </div>
    </Chapter>
  );
}

// ───────────────────────── 02 voice

function Voice() {
  const rules = [
    ["Corto, como una etiqueta", "Si cabe en el cuello de una playera, está bien escrito."],
    ["Lo concreto primero", "Gramos, centímetros, días, horas. Los datos convencen más que los adjetivos."],
    ["Español de aquí", "Se dice drop porque así se dice. Nada de «hype», «must-have» ni «vibes»."],
    ["Lo sagrado, con respeto", "Usamos sus palabras y sus formas para hablar de cuidado, nunca para burlarnos de la fe de nadie."],
    ["Sin promesas falsas", "No inventamos escasez, reseñas ni cifras. Si una talla se acaba, se acaba de verdad."],
  ];
  const pairs = [
    ["Felpa de 420 g. Capucha de doble capa.", "¡La sudadera más épica que vas a tener! 🔥🔥"],
    ["Sale el viernes a las 20:00.", "¡¡No te lo pierdas, corre antes de que se agote!!"],
    ["Se agotó la XS. No se vuelve a hacer.", "Últimas unidades, solo hoy, 70 % de descuento."],
  ];
  return (
    <Chapter id="voz" n={2} title="La voz" tone="taupe" note="Cómo escribe la marca: en la web, en redes y en las etiquetas.">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <ol className="grid gap-6">
          {rules.map(([t, d], k) => (
            <Up key={t} delay={k * 0.05} className="grid grid-cols-[2.5rem_1fr] border-t border-ink/30 pt-4">
              <span className="micro">{String(k + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[17px] font-semibold uppercase">{t}</h3>
                <p className="mt-1 text-[15px]">{d}</p>
              </div>
            </Up>
          ))}
        </ol>
        <div className="grid content-start gap-3">
          <p className="micro">Así sí · así no</p>
          {pairs.map(([yes, no]) => (
            <div key={yes} className="grid grid-cols-2 gap-3">
              <p className="bg-ink p-5 text-[15px] leading-snug text-bone"><span className="micro block text-taupe">Sí</span>{yes}</p>
              <p className="border border-ink/40 p-5 text-[15px] leading-snug text-ink/70 line-through decoration-blood/70"><span className="micro block no-underline text-ink/70">No</span>{no}</p>
            </div>
          ))}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="micro">Cómo se nombran las piezas</p>
              <p className="mt-2 text-[15px] leading-relaxed">Con palabras de la iglesia y del rito: Vigilia, Salmo, Atrio, Ermita, Relicario, Rosario. Una sola palabra, en español.</p>
            </div>
            <div>
              <p className="micro">Cómo se nombran los drops</p>
              <p className="mt-2 text-[15px] leading-relaxed">Con estados de la noche y del fuego: Vigilia, Ceniza. Cada drop tiene número y sale en viernes.</p>
            </div>
          </div>
          <div className="mt-6 bg-ink p-6 text-bone">
            <p className="micro text-taupe">Lo que dice por dentro · cada pieza lleva una frase</p>
            <ul className="mt-4 grid gap-3">
              {STORE.slice(0, 4).map((p) => (
                <li key={p.id} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-bone/15 pb-3">
                  <span className="gothic text-[22px] leading-tight">«{p.label}»</span>
                  <span className="micro text-taupe">{p.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Chapter>
  );
}

// ───────────────────────── 03 logo

function Logo() {
  const [vx, vy, vw, vh] = SYMBOL_VB.split(" ").map(Number);
  const bar = BARS[0][2];
  return (
    <Chapter id="logo" n={3} title="El logo" note="Una cruz hecha con las barras de una onda de sonido, y el nombre en letra gótica pixelada.">
      {/* construction */}
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Up className={`${card} relative grid place-items-center bg-bone p-8 md:p-14`}>
          <svg viewBox={`${vx - 40} ${vy - 30} ${vw + 80} ${vh + 60}`} className="h-auto w-full max-w-[560px]" aria-label="Construcción del símbolo">
            {/* the grid of the bars */}
            {BARS.map(([x], i) => <line key={i} x1={x + bar / 2} x2={x + bar / 2} y1={vy - 20} y2={vy + vh + 20} stroke="#9B9189" strokeWidth=".3" />)}
            <line x1={vx - 30} x2={vx + vw + 30} y1={72} y2={72} stroke="#641F2B" strokeWidth=".5" strokeDasharray="2 2" />
            {BARS.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={h > 120 ? "#641F2B" : "#171515"} />)}
            <text x={vx - 30} y={68} fontSize="5" fill="#641F2B" fontFamily="Inter, sans-serif" letterSpacing=".6">EJE DEL BRAZO</text>
          </svg>
        </Up>
        <div className="grid content-start gap-6">
          {[
            ["17 barras", "Del mismo ancho y con la misma separación, como un medidor de audio."],
            ["3 forman el madero", "Las tres del centro son las más altas: son la cruz. Van en oxblood en este dibujo solo para que se vean."],
            ["14 forman la onda", "Suben hacia el centro y bajan a las orillas, sobre el eje del brazo. No son simétricas: es una señal real, no un adorno."],
            ["El logotipo", "«Santo Ruido» en Jacquard 12, una letra gótica hecha de pixeles. Se usa solo para el nombre, nunca para escribir textos."],
          ].map(([t, d], k) => (
            <Up key={t} delay={k * 0.06} className="border-t border-ink pt-4">
              <h3 className="text-[17px] font-semibold uppercase">{t}</h3>
              <p className="mt-1 max-w-[46ch] text-[15px] leading-relaxed">{d}</p>
            </Up>
          ))}
        </div>
      </div>

      {/* versions */}
      <p className="micro mt-20">Versiones</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {[
          ["Horizontal", "La principal: web, etiquetas y bolsas.", <Lockup key="h" />],
          ["Vertical", "Para espacios altos: portadas y cajas.", <div key="v" className="grid justify-items-center gap-4"><Mark className="h-24 w-auto" /><Wordmark className="h-auto w-[170px]" /></div>],
          ["Símbolo", "Solo, cuando el nombre ya está cerca: perfiles, botones, bordados.", <Mark key="s" className="h-28 w-auto" />],
          ["Sello", "Para empaques, stickers y el cierre de las bolsas.", <img key="se" src="/archivos/sello-oxblood.svg" alt="" className="h-36 w-36" />],
        ].map(([t, d, art]) => (
          <Up key={t as string} className={`${card} grid grid-rows-[220px_auto] bg-bone`}>
            <div className="grid place-items-center p-6 text-blood">{art}</div>
            <div className="border-t border-ink/15 p-4">
              <h3 className="text-[15px] font-semibold uppercase">{t}</h3>
              <p className="mt-1 text-[14px] text-smoke">{d}</p>
            </div>
          </Up>
        ))}
      </div>

      {/* backgrounds */}
      <p className="micro mt-16">Sobre cada fondo</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["bg-bone text-blood border border-ink/15", "Oxblood sobre bone · la principal"],
          ["bg-ink text-bone", "Bone sobre negro"],
          ["bg-blood text-bone", "Bone sobre oxblood"],
          ["bg-taupe text-ink", "Negro sobre gris cálido"],
        ].map(([c, t]) => (
          <div key={t}>
            <div className={`grid h-40 place-items-center ${c}`}><Lockup /></div>
            <p className="micro mt-2 text-smoke">{t}</p>
          </div>
        ))}
      </div>

      {/* clear space and minimum size */}
      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <p className="micro">Área de respeto</p>
          <div className="mt-4 grid place-items-center border border-dashed border-blood/60 bg-bone p-[calc(3*9px)]">
            <div className="outline outline-1 outline-ink/20"><Lockup /></div>
          </div>
          <p className="mt-3 max-w-[50ch] text-[14px] text-smoke">Alrededor del logo queda libre el ancho del madero (las 3 barras del centro) por cada lado. Nada entra ahí: ni textos, ni orillas, ni otras marcas.</p>
        </div>
        <div>
          <p className="micro">Tamaño mínimo</p>
          <div className="mt-4 flex items-end gap-10 border border-ink/15 bg-bone p-8 text-blood">
            <div className="grid justify-items-start gap-2"><Mark className="h-4 w-auto" /><span className="micro text-smoke">Símbolo · 16 px · 6 mm</span></div>
            <div className="grid justify-items-start gap-2"><Lockup small /><span className="micro text-smoke">Horizontal · 120 px · 30 mm</span></div>
          </div>
          <p className="mt-3 max-w-[50ch] text-[14px] text-smoke">Más chico, las barras se juntan y se pierde la cruz. En etiquetas tejidas, el horizontal va a 30 mm como mínimo.</p>
        </div>
      </div>
    </Chapter>
  );
}

function Lockup({ small = false }: { small?: boolean }) {
  return (
    <span className={`inline-flex items-start ${small ? "gap-1.5" : "gap-3"}`}>
      <Mark className={small ? "h-[26px] w-auto" : "h-16 w-auto"} />
      <Wordmark className={small ? "mt-[5px] h-[8px] w-auto" : "mt-[13px] h-[20px] w-auto"} />
    </span>
  );
}

// ───────────────────────── misuse

function Misuse() {
  const items: [string, ReactNode][] = [
    ["No lo estires ni lo aplastes", <span key="1" className="inline-block scale-x-[1.6] text-blood"><Lockup /></span>],
    ["No lo gires", <span key="2" className="inline-block rotate-[14deg] text-blood"><Lockup /></span>],
    ["No le cambies el color fuera de la paleta", <span key="3" className="text-[#2F6FDE]"><Lockup /></span>],
    ["No lo uses solo con contorno", <svg key="4" viewBox={SYMBOL_VB} className="h-16 w-auto">{BARS.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="none" stroke="#641F2B" strokeWidth="1.2" />)}</svg>],
    ["No le pongas sombras ni brillos", <span key="5" className="text-blood [filter:drop-shadow(4px_6px_3px_rgba(0,0,0,.45))]"><Lockup /></span>],
    ["No pongas oxblood sobre negro", <span key="6" className="grid h-full w-full place-items-center bg-ink text-blood"><Lockup /></span>],
  ];
  return (
    <Chapter id="errores" n={4} title="Usos incorrectos" note="Lo que nunca se le hace al logo.">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([t, art]) => (
          <Up key={t} className={card}>
            <div className="relative grid h-44 place-items-center overflow-hidden bg-bone">
              {art}
              <span className="micro absolute right-3 top-3 grid h-7 w-7 place-items-center bg-blood text-bone" aria-hidden="true">×</span>
            </div>
            <p className="border-t border-ink/15 p-4 text-[14px] font-medium">{t}</p>
          </Up>
        ))}
      </div>
    </Chapter>
  );
}

// ───────────────────────── 04 colour

const PALETTE = [
  { name: "Bone", hex: "#DDD5C9", rgb: "221 213 201", cmyk: "0 4 9 13", share: 50, use: "El fondo de la marca: web, bolsas, etiquetas de papel.", cls: "bg-bone text-ink border border-ink/15" },
  { name: "Negro", hex: "#171515", rgb: "23 21 21", cmyk: "0 9 9 91", share: 30, use: "Texto, navegación, fotografía y fondos oscuros.", cls: "bg-ink text-bone ring-1 ring-inset ring-bone/25" },
  { name: "Oxblood", hex: "#641F2B", rgb: "100 31 43", cmyk: "0 69 57 61", share: 12, use: "Titulares en gótica, el logo y lo que debe resaltar. Solo sobre fondos claros.", cls: "bg-blood text-bone" },
  { name: "Gris cálido", hex: "#9B9189", rgb: "155 145 137", cmyk: "0 6 12 39", share: 8, use: "Información secundaria sobre negro, fondo del showroom, espacios de foto.", cls: "bg-taupe text-ink" },
];

function Colour() {
  return (
    <Chapter id="color" n={5} title="Color" tone="ink" note="Cuatro colores. Ninguno saturado, ningún degradado.">
      <div className="flex h-16 w-full overflow-hidden" aria-label="Proporción de uso">
        {PALETTE.map((c) => (
          <motion.div key={c.name} className={`micro flex items-center px-3 ${c.cls}`} initial={{ width: 0 }} whileInView={{ width: `${c.share}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1] }}>
            <span className="truncate">{c.share} %</span>
          </motion.div>
        ))}
      </div>
      <p className="micro mt-3 text-taupe">Proporción de uso en una pantalla o una pieza impresa</p>
      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PALETTE.map((c, k) => (
          <Up key={c.name} delay={k * 0.06}>
            <div className={`flex aspect-[4/5] flex-col justify-between p-5 ${c.cls}`}>
              <p className="gothic text-[40px] leading-none">{c.name}</p>
              <dl className="micro grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt className="opacity-70">HEX</dt><dd>{c.hex}</dd>
                <dt className="opacity-70">RGB</dt><dd>{c.rgb}</dd>
                <dt className="opacity-70">CMYK</dt><dd>{c.cmyk} (aprox.)</dd>
              </dl>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-bone/85">{c.use}</p>
          </Up>
        ))}
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          ["Oxblood sobre bone", "8.1 : 1", "Para todo: titulares, logo, botones."],
          ["Bone sobre negro", "12.5 : 1", "Para texto sobre fondos oscuros."],
          ["Oxblood sobre negro", "1.5 : 1", "No: casi no se ve. Sobre negro, los titulares van en bone."],
        ].map(([t, r, d]) => (
          <div key={t} className="border-t border-bone/20 pt-4">
            <p className="micro text-taupe">Contraste · {t}</p>
            <p className="mt-2 text-[34px] font-semibold tabular-nums">{r}</p>
            <p className="mt-1 text-[14px] text-bone/80">{d}</p>
          </div>
        ))}
      </div>
    </Chapter>
  );
}

// ───────────────────────── 05 type

function Type() {
  return (
    <Chapter id="tipo" n={6} title="Tipografía" note="Dos letras para todo, y una tercera solo para el nombre.">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <Up className={`${card} p-6 md:p-10`}>
          <p className="micro text-smoke">Titulares · UnifrakturCook Bold</p>
          <p className="gothic mt-4 text-[clamp(64px,9vw,140px)] leading-[0.85] text-blood">Vigilia</p>
          <p className="gothic mt-4 break-words text-[30px] leading-tight">Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Ññ Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz</p>
          <p className="mt-6 max-w-[52ch] text-[14px] text-smoke">Solo para palabras grandes: títulos de sección, nombres de piezas y colecciones. Nunca en párrafos ni en letra chica.</p>
        </Up>
        <Up className={`${card} p-6 md:p-10`}>
          <p className="micro text-smoke">Texto · Inter</p>
          <p className="mt-4 text-[44px] font-semibold leading-none tracking-[-0.03em]">Felpa 420 g</p>
          <p className="mt-4 text-[17px] leading-relaxed">Capucha de doble capa y el nombre bordado al frente, tono sobre tono.</p>
          <p className="micro mt-6">Microtipografía · 11 px · mayúsculas · espaciado 0.14 em</p>
          <p className="mt-6 text-[14px] text-smoke">Navegación, precios, descripciones y etiquetas. El contraste entre la gótica gigante y esta letra chica es la firma de la marca.</p>
        </Up>
      </div>
      <Up className={`${card} mt-3 grid items-center gap-6 bg-ink p-6 text-bone md:grid-cols-[1fr_auto] md:p-10`}>
        <div>
          <p className="micro text-taupe">Solo para el logotipo · Jacquard 12</p>
          <p className="mt-3 max-w-[50ch] text-[14px] text-bone/80">La gótica pixelada del nombre. No se usa para escribir nada más: así el nombre siempre se distingue.</p>
        </div>
        <Wordmark className="h-auto w-[min(420px,80vw)]" />
      </Up>
      <div className="mt-12">
        <p className="micro">Jerarquía</p>
        <div className="mt-4 grid gap-4 border-t border-ink pt-6">
          <p className="micro text-smoke">N.º 01 · Drop 01 «Vigilia»</p>
          <p className="gothic text-[64px] leading-[0.9] text-blood">Sudadera Vigilia</p>
          <p className="text-[22px] font-semibold">$1,890 MXN</p>
          <p className="max-w-[52ch] text-[15px] leading-relaxed">Felpa pesada con capucha honda de doble capa y el nombre bordado al frente, tono sobre tono.</p>
        </div>
      </div>
    </Chapter>
  );
}

// ───────────────────────── 06 graphic language

function Wave({ className = "", n = 64, seed = 3 }: { className?: string; n?: number; seed?: number }) {
  const h = Array.from({ length: n }, (_, i) => 0.15 + Math.abs(Math.sin(i * 0.37 + seed) * Math.cos(i * 0.11 + seed * 2)) * 0.85);
  return (
    <svg viewBox={`0 0 ${n * 9} 60`} preserveAspectRatio="none" className={className} aria-hidden="true">
      {h.map((v, i) => <rect key={i} x={i * 9} y={30 - v * 28} width="5" height={v * 56} fill="currentColor" />)}
    </svg>
  );
}

function Language() {
  return (
    <Chapter id="lenguaje" n={7} title="Lenguaje gráfico" tone="taupe" note="Lo que se repite en todas partes, además del logo.">
      <div className="grid gap-3 md:grid-cols-2">
        <Up className="bg-ink p-6 text-bone md:p-8">
          <p className="micro text-taupe">La onda · separador y textura</p>
          <Wave className="mt-6 h-16 w-full text-bone" />
          <p className="mt-6 text-[14px] text-bone/80">Las barras del símbolo, sueltas, sirven de separador, de textura en empaques y de barra de progreso. Siempre en un solo color.</p>
        </Up>
        <Up className="relative overflow-hidden bg-bone p-6 md:p-8">
          <p className="micro text-smoke">La interferencia · cortes de señal</p>
          <div className="relative mt-6 h-16">
            {[0, 1, 2, 3, 4].map((k) => (
              <div key={k} className="absolute inset-x-0 overflow-hidden" style={{ top: `${k * 20}%`, height: "20%" }}>
                <p className="gothic whitespace-nowrap text-[64px] leading-[64px] text-blood" style={{ transform: `translate(${[0, -14, 0, 9, 0][k]}px, ${-k * 12.8}px)` }}>Santo Ruido</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-smoke">Un titular cortado en franjas, algunas corridas de lado. Solo en movimiento o en piezas de campaña, nunca en el logo.</p>
        </Up>
        <Up className="bg-bone p-6 md:p-8">
          <p className="micro text-smoke">La numeración</p>
          <p className="mt-4 text-[44px] font-semibold tabular-nums tracking-[-0.03em]">N.º 01 — 24</p>
          <p className="mt-4 text-[14px] text-smoke">Cada pieza, look y drop lleva número, como en un catálogo de iglesia o de archivo. Siempre con «N.º» y dos cifras.</p>
        </Up>
        <Up className="bg-blood p-6 text-bone md:p-8">
          <p className="micro text-bone/70">La frase de adentro</p>
          <p className="gothic mt-4 text-[34px] leading-[1.05]">«Del ruido me hice casa.»</p>
          <p className="mt-4 text-[14px] text-bone/80">Cada pieza lleva una frase en la etiqueta interior, como un exvoto: corta, en primera persona o dirigida a quien la usa.</p>
        </Up>
      </div>
    </Chapter>
  );
}

// ───────────────────────── 07 applications

function Applications() {
  const p = STORE[0];
  return (
    <Chapter id="aplicaciones" n={8} title="Aplicaciones" note="La marca puesta en las cosas.">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {/* hang tag, front and back */}
        <Up className={`${card} grid place-items-center gap-4 bg-taupe/40 px-4 py-8 sm:px-8`}>
          <div className="flex gap-3 sm:gap-4">
            <div className="relative flex h-[280px] w-[140px] sm:h-[300px] sm:w-[150px] flex-col items-center justify-between bg-ink px-4 py-8 text-bone">
              <span className="absolute left-1/2 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-bone/90" />
              <Mark className="mt-6 h-20 w-auto text-bone" />
              <Wordmark className="h-auto w-full" />
            </div>
            <div className="relative flex h-[280px] w-[140px] flex-col justify-between bg-bone sm:h-[300px] sm:w-[150px] px-4 pb-5 pt-9 text-ink ring-1 ring-inset ring-ink/15">
              <span className="absolute left-1/2 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-taupe" />
              <div>
                <p className="micro text-[9px] text-smoke">N.º {p.n} · Drop 01</p>
                <p className="gothic mt-2 text-[22px] leading-[0.95] text-blood">{p.name}</p>
                <p className="micro mt-2 text-[9px]">Talla M · {p.colour}</p>
              </div>
              <p className="gothic text-[13px] leading-tight">«{p.label}»</p>
              <div>
                <Wave className="h-6 w-full text-ink" n={26} seed={5} />
                <p className="micro mt-1 flex justify-between text-[9px]"><span>{mxn(p.price)} MXN</span><span>Culiacán</span></p>
              </div>
            </div>
          </div>
          <p className="micro text-ink">Etiqueta colgante · frente y vuelta · 50 × 100 mm</p>
        </Up>

        {/* woven neck label and care label */}
        <Up className={`${card} grid place-items-center gap-8 bg-ink p-8 text-bone`}>
          <div className="relative w-[220px] bg-ink px-5 py-4 ring-1 ring-bone/25">
            <div className="absolute inset-y-0 left-2 w-px border-l border-dashed border-bone/30" />
            <div className="absolute inset-y-0 right-2 w-px border-l border-dashed border-bone/30" />
            <div className="flex items-center justify-center gap-2"><Mark className="h-7 w-auto" /><Wordmark className="h-[9px] w-auto" /></div>
            <p className="micro mt-2 text-center text-[8px] text-taupe">M · Hecho en México</p>
          </div>
          <div className="w-[150px] bg-bone px-4 py-5 text-center text-ink">
            <p className="micro text-[8px]">Santo Ruido</p>
            <p className="micro mt-2 text-[8px] normal-case">Algodón 100 %, felpa 420 g</p>
            <div className="mx-auto my-2 h-px w-8 bg-ink/40" />
            <p className="micro text-[8px] normal-case leading-snug">Lavar en frío, al revés<br />No usar secadora</p>
            <div className="mx-auto my-2 h-px w-8 bg-ink/40" />
            <p className="micro text-[8px]">Hecho en México</p>
          </div>
          <p className="micro text-taupe">Etiqueta tejida del cuello · etiqueta de cuidados</p>
        </Up>

        {/* bag */}
        <Up className={`${card} grid place-items-center gap-4 bg-bone p-8`}>
          <div className="relative mt-8">
            <div className="absolute -top-10 left-1/2 h-14 w-24 -translate-x-1/2 rounded-t-full border-[5px] border-b-0 border-ink" />
            <div className="relative grid h-[280px] w-[220px] place-items-center bg-[#d3cabd] ring-1 ring-inset ring-ink/10">
              <Mark className="h-28 w-auto text-blood" />
              <Wordmark className="absolute bottom-5 h-[10px] w-auto text-ink" />
              <img src="/archivos/sello-oxblood.svg" alt="" className="absolute -right-6 top-6 h-16 w-16 rotate-12" />
            </div>
          </div>
          <p className="micro">Bolsa de papel kraft hueso · sello en el cierre</p>
        </Up>
      </div>

      {/* social */}
      <p className="micro mt-16">Redes</p>
      <div className="mt-4 grid items-end gap-6 md:grid-cols-[1fr_auto_auto]">
        <Up className="grid aspect-square max-w-[420px] grid-rows-[auto_1fr_auto] bg-blood p-6 text-bone">
          <div className="micro flex justify-between text-bone/75"><span>Drop 01</span><span>N.º 01</span></div>
          <div className="grid place-items-center">
            <p className="gothic text-[96px] leading-none">Vigilia</p>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-[22px] font-semibold leading-tight">Viernes<br />20:00</p>
            <Mark className="h-12 w-auto" />
          </div>
        </Up>
        <Up className="grid aspect-[9/16] w-[200px] grid-rows-[auto_1fr_auto] bg-ink p-4 text-bone">
          <div className="h-0.5 w-full bg-bone/25"><div className="h-full w-1/3 bg-bone" /></div>
          <div className="grid place-items-center text-center">
            <div>
              <Mark className="mx-auto h-16 w-auto text-bone" />
              <p className="gothic mt-4 text-[40px] leading-none">Ceniza</p>
              <p className="mt-3 text-[18px] font-semibold tabular-nums">03d 14h 22m</p>
            </div>
          </div>
          <p className="micro text-center text-[9px] text-taupe">Sale el viernes · 20:00</p>
        </Up>
        <Up className="grid justify-items-center gap-3">
          <div className="grid h-28 w-28 place-items-center rounded-full bg-blood text-bone"><Mark className="h-16 w-auto" /></div>
          <p className="micro text-smoke">Foto de perfil</p>
        </Up>
      </div>
      <p className="mt-4 max-w-[60ch] text-[14px] text-smoke">Posts cuadrados para anunciar cada drop (oxblood, el nombre en gótica, día y hora), historias en negro con la cuenta regresiva y el símbolo como foto de perfil. Los videos de abajo siguen la misma regla.</p>
    </Chapter>
  );
}

// ───────────────────────── 08 photography

function Photography() {
  const rules = [
    ["Blanco y negro, con un poco de calor", "Alto contraste, grano fino de película. Nada de color saturado."],
    ["Luz dura de un solo lado", "Sombras marcadas, como de farol o de ventana. Nunca luz plana de estudio."],
    ["Fondos de la paleta", "Hero y about sobre fondo hueso o gris cálido; producto sobre negro; campaña de noche, en la calle."],
    ["Mismo modelo, gafas oscuras", "Cara seria, sin sonrisa de catálogo. La ropa manda."],
  ];
  return (
    <Chapter id="foto" n={9} title="Fotografía" tone="ink" note="Cómo se ven las fotos de la marca.">
      <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="aspect-[4/5] bg-taupe" aria-label="Espacio para la foto de campaña" />
        <div className="grid gap-3">
          <div className="aspect-[3/4] bg-bone/10" aria-label="Espacio para la foto de producto" />
          <p className="micro text-taupe">Producto · fondo negro · 3:4</p>
        </div>
        <ol className="grid content-start gap-5">
          {rules.map(([t, d], k) => (
            <li key={t} className="border-t border-bone/20 pt-4">
              <p className="micro text-taupe">0{k + 1}</p>
              <h3 className="mt-1 text-[16px] font-semibold uppercase">{t}</h3>
              <p className="mt-1 text-[14px] text-bone/80">{d}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="micro mt-4 text-taupe">Los espacios vacíos son el tamaño de cada foto: la lista completa de tomas está en el README del proyecto.</p>
    </Chapter>
  );
}

// ───────────────────────── 09 motion

function Motion() {
  return (
    <Chapter id="movimiento" n={10} title="Movimiento" note="Cómo se mueve la marca en video y en la web.">
      <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr]">
        <figure>
          <video src="/videos/santo-ruido-16x9.mp4" poster="/videos/santo-ruido-16x9.jpg" controls playsInline preload="none" className="aspect-video w-full bg-ink" />
          <figcaption className="micro mt-2 text-smoke">Horizontal · 16:9 · YouTube, web y pantallas</figcaption>
        </figure>
        <figure>
          <video src="/videos/santo-ruido-9x16.mp4" poster="/videos/santo-ruido-9x16.jpg" controls playsInline preload="none" className="mx-auto aspect-[9/16] w-full max-w-[340px] bg-ink" />
          <figcaption className="micro mt-2 text-center text-smoke">Vertical · 9:16 · TikTok, Reels e historias</figcaption>
        </figure>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          ["Las barras suenan", "El símbolo se mueve como un medidor de audio: las barras de la onda suben y bajan, el madero se queda quieto."],
          ["Cortes de señal", "Los cambios de escena son cortes secos con franjas corridas, como una tele que pierde el canal. Nunca disolvencias suaves."],
          ["Tipografía que pesa", "La gótica entra grande, de golpe, y llena la pantalla. La letra chica corre en los bordes como subtítulos de transmisión."],
        ].map(([t, d]) => (
          <div key={t} className="border-t border-ink pt-4">
            <h3 className="text-[16px] font-semibold uppercase">{t}</h3>
            <p className="mt-1 text-[14px] leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
    </Chapter>
  );
}

// ───────────────────────── downloads

function Downloads() {
  const groups: [string, string][] = [
    ["horizontal", "Horizontal"],
    ["vertical", "Vertical"],
    ["simbolo", "Símbolo"],
    ["logotipo", "Logotipo"],
    ["sello", "Sello"],
  ];
  const colours: [string, string][] = [["oxblood", "Oxblood"], ["negro", "Negro"], ["bone", "Bone"]];
  return (
    <Chapter id="descargas" n={11} title="Descargas" tone="taupe" note="SVG para imprimir y bordar a cualquier tamaño; PNG de 2048 px con fondo transparente.">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-[14px]">
          <thead>
            <tr className="micro border-b border-ink">
              <th className="py-3 pr-4 font-medium">Archivo</th>
              {colours.map(([, n]) => <th key={n} className="py-3 pr-4 font-medium">{n}</th>)}
            </tr>
          </thead>
          <tbody>
            {groups.map(([f, n]) => (
              <tr key={f} className="border-b border-ink/20">
                <td className="py-4 pr-4 font-semibold uppercase">{n}</td>
                {colours.map(([c]) => (
                  <td key={c} className="py-4 pr-4">
                    <a href={`/archivos/${f}-${c}.svg`} download className="micro ln mr-4" target="_blank" rel="noreferrer">SVG</a>
                    <a href={`/archivos/${f}-${c}.png`} download className="micro ln" target="_blank" rel="noreferrer">PNG</a>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <a href="/videos/santo-ruido-16x9.mp4" download target="_blank" rel="noreferrer" className="micro ln">Video horizontal · MP4</a>
        <a href="/videos/santo-ruido-9x16.mp4" download target="_blank" rel="noreferrer" className="micro ln">Video vertical · MP4</a>
        <Link to="/catalogo" className="micro ln">Ver la marca en la tienda →</Link>
      </div>
      <p className="gothic mt-16 text-[clamp(56px,10vw,160px)] leading-[0.85] text-blood">
        <Letters text="Del ruido" inView /><br />
        <Letters text="me hice casa." inView delay={0.3} />
      </p>
    </Chapter>
  );
}

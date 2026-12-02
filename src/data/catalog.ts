/**
 * Everything the store shows. Santo Ruido is a made-up label (a portfolio concept), so the pieces,
 * prices and collections are examples; the site says so in the footer.
 *
 * Photos live in /public/fotos with the file names below. Until a file exists, its slot stays
 * empty (see README → Fotos).
 */

export type Pose = "front" | "back" | "coat" | "detail";

export interface Shot {
  /** file in /public/fotos */
  file: string;
  /** what the photo has to be, shown in the empty slot */
  shot: string;
  /** "4/5", "3/4"… */
  ratio: string;
  pose?: Pose;
}

export interface Look {
  n: string;
  name: string;
  pieces: string;
  price: number;
  note: string;
  /** the piece the look leads to */
  product: string;
  /** the model cut out, no background (the hero) */
  photo: Shot;
  /** the same photo with its background (the magazine) */
  full: Shot;
  /** the hero's colours while this look is on */
  theme: { bg: string; title: string; text: string; soft: string };
}

export type Kind = "Sudaderas" | "Playeras" | "Pantalones" | "Abrigos" | "Accesorios";
export type Drop = "vigilia" | "liturgia" | "ceniza";

export interface Colour {
  name: string;
  hex: string;
  slug: string;
}

export interface Product {
  id: string;
  n: string;
  name: string;
  kind: Kind;
  drop: Drop;
  price: number;
  /** the first colour's name (the one the photos and the showroom use) */
  colour: string;
  colours: Colour[];
  fit: string;
  fabric: string;
  sizes: string[];
  soldOut?: string[];
  /** sizes with the last few pieces */
  low?: string[];
  isNew?: boolean;
  /** Drop 02: shown, not sold yet */
  soon?: boolean;
  text: string;
  details: string[];
  care: string[];
  /** what the label inside the garment says */
  label: string;
  front: Shot;
  back: Shot;
  extra: Shot[];
  /** the Showroom photo: the piece worn, in a pose; only the pieces that already have one */
  look?: Shot;
}

export interface Collection {
  id: string;
  name: string;
  line: string;
  status: string;
  pieces: number;
  season: string;
  text: string;
  photo: Shot;
  /** a drop that hasn't come out: shows a countdown to the next Friday at 8 pm */
  soon?: boolean;
}


export const LOOKS: Look[] = [
  {
    n: "01", name: "Sudadera Vigilia", pieces: "Sudadera Vigilia, Pantalón Nave", price: 1890, product: "vigilia",
    note: "Felpa de 420 g, capucha honda, nombre bordado al frente.",
    photo: { file: "hero-m1.webp", shot: "Modelo de frente con la Sudadera Vigilia y el Pantalón Nave, manos en la bolsa, recortado sin fondo, B/N", ratio: "1/3" },
    full: { file: "look-m1.webp", shot: "Modelo de frente con la Sudadera Vigilia y el Pantalón Nave, fondo gris de estudio, B/N", ratio: "9/16" },
    theme: { bg: "#DDD5C9", title: "#641F2B", text: "#171515", soft: "#5E5751" },
  },
  {
    n: "02", name: "Sudadera Cripta", pieces: "Sudadera Cripta, Pantalón Atrio", price: 2090, product: "cripta",
    note: "Manga doble: una larga que asoma debajo de una corta. Felpa de 380 g.",
    photo: { file: "hero-m2.webp", shot: "Modelo de tres cuartos con la Sudadera Cripta y el Pantalón Atrio, volteando sobre el hombro, recortada sin fondo, B/N", ratio: "1/5" },
    full: { file: "look-m2.webp", shot: "Modelo de tres cuartos con la Sudadera Cripta y el Pantalón Atrio, fondo gris de estudio, B/N", ratio: "9/16" },
    theme: { bg: "#641F2B", title: "#DDD5C9", text: "#DDD5C9", soft: "rgba(221,213,201,.72)" },
  },
  {
    n: "03", name: "Abrigo Ermita", pieces: "Abrigo Ermita, Sudadera Coro, Pantalón Nave", price: 3490, product: "ermita",
    note: "Abrigo largo de lana a la rodilla, sin botones a la vista, solapa ancha.",
    photo: { file: "hero-m3.webp", shot: "Modelo caminando hacia la cámara con el Abrigo Ermita abierto, recortado sin fondo, B/N", ratio: "1/2", pose: "coat" },
    full: { file: "look-m3.webp", shot: "Modelo caminando con el Abrigo Ermita abierto, fondo gris de estudio, B/N", ratio: "9/16", pose: "coat" },
    theme: { bg: "#9B9189", title: "#641F2B", text: "#171515", soft: "rgba(23,21,21,.72)" },
  },
  {
    n: "04", name: "Chamarra Penitente", pieces: "Chamarra Penitente, Playera Salmo, Pantalón Claustro", price: 2890, product: "penitente",
    note: "Bomber acolchada de nylon mate, cuello alto y la cruz bordada en la espalda.",
    photo: { file: "hero-m4.webp", shot: "Modelo de espaldas con la Chamarra Penitente y el Pantalón Claustro, recortado sin fondo, B/N", ratio: "2/7" },
    full: { file: "look-m4.webp", shot: "Modelo de espaldas con la Chamarra Penitente, fondo gris de estudio, B/N", ratio: "9/16", pose: "back" },
    theme: { bg: "#5E5751", title: "#DDD5C9", text: "#DDD5C9", soft: "rgba(221,213,201,.74)" },
  },
];

export const C = {
  negro: { name: "Negro", hex: "#171515", slug: "negro" },
  hueso: { name: "Hueso", hex: "#DDD5C9", slug: "hueso" },
  carbon: { name: "Carbón", hex: "#3A3532", slug: "carbon" },
  vino: { name: "Vino", hex: "#641F2B", slug: "vino" },
  ceniza: { name: "Ceniza", hex: "#9B9189", slug: "ceniza" },
  plata: { name: "Plata vieja", hex: "#A8A39B", slug: "plata" },
} satisfies Record<string, Colour>;

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const ONE = ["Única"];

const CARE: Record<string, string[]> = {
  felpa: ["Lavar en frío, al revés", "No usar secadora", "Planchar a temperatura baja, nunca sobre el bordado o el estampado"],
  algodon: ["Lavar en frío con colores parecidos", "Secar colgada a la sombra", "Planchar al revés"],
  gabardina: ["Lavar en frío", "Secar colgado", "Planchar a temperatura media"],
  lana: ["Solo limpieza en seco", "Guardar colgado, con funda", "Cepillar después de usar"],
  nylon: ["Lavar a mano en frío", "No planchar", "No usar secadora"],
  metal: ["Limpiar con un paño seco", "Evitar perfume y agua de mar", "Se oscurece con el uso: es parte de la pieza"],
  lona: ["Limpiar con trapo húmedo", "No meter a la lavadora", "Secar al aire"],
};

/** pieces whose full set is in /public/fotos: pose, frente, espalda, lado, detalle */
const POSED = ["vigilia", "cripta", "visperas", "nave", "atrio", "claustro", "ermita", "penitente", "salmo", "rito", "relicario", "rosario"];

let count = 0;
const item = (
  id: string, name: string, kind: Kind, drop: Drop, price: number, colours: Colour[], fit: string, fabric: string,
  care: keyof typeof CARE, text: string, details: string[], label: string,
  shot: { front: string; back: string; pose?: Pose },
  extra: Partial<Product> = {},
): Product => {
  const n = String(++count).padStart(2, "0");
  const backdrop = drop === "liturgia" ? "fondo liso color hueso" : "fondo negro, luz dura lateral";
  return {
    id, n, name, kind, drop, price, colour: colours[0].name, colours: colours.slice(0, 1) /* only the colour that has photos */, fit, fabric, text, details, label,
    sizes: kind === "Accesorios" ? ONE : SIZES,
    care: CARE[care],
    front: { file: `${id}-frente.webp`, shot: `${name}: ${shot.front}, ${backdrop}`, ratio: "3/4", pose: shot.pose ?? "front" },
    back: { file: `${id}-espalda.webp`, shot: `${name}: ${shot.back}, ${backdrop}`, ratio: "3/4", pose: "back" },
    extra: [
      { file: `${id}-lado.webp`, shot: `${name}: de perfil, ${backdrop}`, ratio: "3/4", pose: shot.pose ?? "front" },
      { file: `${id}-detalle.webp`, shot: `${name}: detalle de la tela y las costuras, de muy cerca`, ratio: "3/4", pose: "detail" },
    ],
    look: POSED.includes(id) ? { file: `${id}-pose.webp`, shot: `${name}: puesta, en pose, ${backdrop}`, ratio: "3/4", pose: shot.pose ?? "front" } : undefined,
    ...extra,
  };
};

/** a colour's photo: the first colour uses the plain names, the others add their slug */
export const shotIn = (p: Product, colour: Colour, side: "front" | "back"): Shot => {
  const base = side === "front" ? p.front : p.back;
  if (colour.slug === p.colours[0].slug) return base;
  return { ...base, file: base.file.replace(`${p.id}-`, `${p.id}-${colour.slug}-`), shot: `${base.shot}, color ${colour.name.toLowerCase()}` };
};

export const STORE: Product[] = [
  // ── Drop 01 «Vigilia», otoño–invierno 2026
  item("vigilia", "Sudadera Vigilia", "Sudaderas", "vigilia", 1890, [C.vino, C.negro], "Oversize", "Felpa 420 g", "felpa",
    "Felpa pesada con capucha honda de doble capa y el nombre bordado al frente, tono sobre tono. Pensada para usarse grande: si dudas, toma tu talla de siempre.",
    ["Capucha de doble capa", "Nombre bordado al frente, tono sobre tono", "Puños y cintura de rib 2×2", "Hombro caído"],
    "Para el que se quedó despierto cuidando a los suyos.", { front: "puesta, de frente, capucha arriba", back: "de espaldas" }, { soldOut: ["XS"], low: ["XXL"], isNew: true }),
  item("cripta", "Sudadera Cripta", "Sudaderas", "vigilia", 2090, [C.hueso, C.negro], "Manga doble", "Felpa 380 g", "felpa",
    "Mangas dobles: una larga que asoma debajo de una corta. En la manga derecha, un estampado que solo se ve cuando levantas el brazo.",
    ["Manga doble cosida", "Estampado escondido en la manga derecha", "Cuello redondo de rib"],
    "Lo que se guarda abajo también es tuyo.", { front: "puesta, de frente", back: "de espaldas, el estampado de la manga" }, { soldOut: ["XXL"] }),
  item("visperas", "Sudadera Vísperas", "Sudaderas", "vigilia", 2190, [C.negro, C.carbon], "Oversize con cierre", "Felpa 420 g", "felpa",
    "Sudadera con cierre completo de doble carro: se abre desde arriba o desde abajo. Capucha alta que cubre hasta la barbilla cerrada.",
    ["Cierre de metal de doble carro", "Capucha alta, cubre la barbilla", "Bolsas laterales con forro"],
    "Todo lo bueno pasa la noche antes.", { front: "puesta, cierre a medio subir", back: "de espaldas" }, { isNew: true }),
  item("nave", "Pantalón Nave", "Pantalones", "vigilia", 1650, [C.negro], "Cargo amplio", "Gabardina 300 g", "gabardina",
    "Cargo de pierna ancha con bolsas planas y ajuste en el tobillo con cordón. Cae recto si lo dejas suelto, se recoge si lo aprietas.",
    ["Seis bolsas, dos de ellas planas al costado", "Cordón en el tobillo", "Cintura con presillas anchas"],
    "Cabe todo lo que cargas.", { front: "cuerpo completo, de frente", back: "de espaldas, bolsas traseras" }, { low: ["S"] }),
  item("atrio", "Pantalón Atrio", "Pantalones", "vigilia", 1490, [C.carbon, C.negro], "Recto, tiro alto", "Gabardina 280 g", "gabardina",
    "Pantalón recto de tiro alto con pinza al frente. El más formal del drop, para usar con la sudadera encima.",
    ["Una pinza al frente", "Bastilla ancha de 5 cm", "Bolsas traseras de ojal"],
    "Para esperar afuera, sin prisa.", { front: "cuerpo completo, de frente", back: "de lado" }),
  item("claustro", "Pantalón Claustro", "Pantalones", "vigilia", 1590, [C.hueso, C.negro], "Amplio, carpintero", "Lona 12 oz", "gabardina",
    "Pantalón carpintero de lona con rodillas reforzadas y presilla para martillo. Se ablanda con cada lavada.",
    ["Rodillas de doble lona", "Presilla lateral", "Costuras triples"],
    "Hecho para trabajar con las manos.", { front: "cuerpo completo, de frente", back: "de espaldas" }, { low: ["M"] }),
  item("ermita", "Abrigo Ermita", "Abrigos", "vigilia", 3490, [C.negro], "Largo, a la rodilla", "Lana mezcla 600 g", "lana",
    "Gabardina larga sin botones a la vista: cierra con broches escondidos bajo la solapa ancha. La pieza que se pone encima de todo el drop.",
    ["Broches ocultos", "Solapa ancha de 11 cm", "Forro de satín negro", "Abertura trasera"],
    "Un lugar a donde irte, aunque sea por dentro.", { front: "cuerpo completo, de frente", back: "de espaldas, caída del abrigo", pose: "coat" }, { isNew: true }),
  item("penitente", "Chamarra Penitente", "Abrigos", "vigilia", 2890, [C.vino, C.negro], "Corta, acolchada", "Nylon acolchado", "nylon",
    "Bomber acolchada de nylon mate con cuello alto y cruz bordada en la espalda, a la altura de los omóplatos.",
    ["Cuello alto con cierre", "Cruz bordada en la espalda", "Bolsillo interior con cierre"],
    "Para cargar con lo tuyo, ligero.", { front: "puesta, de frente, cuello cerrado", back: "de espaldas, la cruz bordada" }, { isNew: true }),
  item("salmo", "Playera Salmo", "Playeras", "vigilia", 690, [C.hueso, C.negro], "Oversize", "Algodón 240 g", "algodon",
    "Algodón grueso de cuello alto. En la espalda, el salmo de la casa impreso en letra gótica: «Del ruido me hice casa».",
    ["Cuello de rib de 3 cm", "Estampado en la espalda, tinta al agua", "Hombro caído"],
    "Del ruido me hice casa.", { front: "puesta, de frente", back: "de espaldas, el salmo impreso" }),
  item("rito", "Gorra Rito", "Accesorios", "vigilia", 590, [C.vino, C.negro], "Ajustable", "Sarga de algodón", "algodon",
    "Gorra de seis gajos con la cruz bordada al frente y la hebilla de metal atrás.",
    ["Cruz bordada al frente", "Hebilla de metal", "Visera precurveada"],
    "Todos los días, igual.", { front: "puesta, plano de hombros", back: "de espaldas, el ajuste" }),
  item("relicario", "Bolsa Relicario", "Accesorios", "vigilia", 790, [C.negro], "Tote grande", "Lona 16 oz", "lona",
    "Tote de lona gruesa con asa larga para el hombro y una bolsa interior con cierre para lo que no se puede perder.",
    ["Asa de 70 cm", "Bolsa interior con cierre", "Base reforzada"],
    "Para lo que no se tira.", { front: "colgada del hombro", back: "sola, de frente", pose: "detail" }),
  item("rosario", "Llavero Rosario", "Accesorios", "vigilia", 450, [C.plata], "Única", "Latón con baño de plata", "metal",
    "Un milagrito de metal colgado de una cadena de cuentas. Se oscurece con el uso, como los de los altares.",
    ["Milagrito grabado a mano", "Cadena de cuentas de 12 cm", "Argolla de presión"],
    "Cuenta lo que quieras: noches, favores, pendientes.", { front: "en la mano, de cerca", back: "sobre fondo liso", pose: "detail" }, { low: ["Única"] }),

  // ── «Liturgia», básicos de todo el año
  item("letania", "Playera Letanía", "Playeras", "liturgia", 590, [C.negro, C.hueso, C.carbon], "Regular", "Algodón 220 g", "algodon",
    "La playera de diario: corte regular, cuello que no se deforma y el logo chico bordado en el pecho.",
    ["Logo bordado en el pecho", "Cuello de rib reforzado"],
    "Lo mismo, dicho muchas veces, hasta que es verdad.", { front: "puesta, de frente", back: "de espaldas" }),
  item("novena", "Playera Novena", "Playeras", "liturgia", 790, [C.negro, C.hueso], "Regular, manga larga", "Algodón 220 g", "algodon",
    "Manga larga con puño de rib. Nueve cruces chicas bordadas en la manga izquierda, una por noche.",
    ["Nueve cruces bordadas en la manga", "Puño de rib"],
    "Nueve noches seguidas.", { front: "puesta, de frente", back: "de lado, la manga bordada" }),
  item("coro", "Sudadera Coro", "Sudaderas", "liturgia", 1490, [C.negro, C.hueso, C.ceniza], "Regular", "Felpa 380 g", "felpa",
    "Sudadera de cuello redondo, sin capucha y sin estampado. La base de todo lo demás.",
    ["Cuello redondo con triángulo de rib", "Costuras planas"],
    "Nadie canta solo.", { front: "puesta, de frente", back: "de espaldas" }),
  item("campanario", "Gorro Campanario", "Accesorios", "liturgia", 490, [C.negro, C.vino], "Única", "Merino de punto", "lana",
    "Gorro de punto acanalado con doblez y una etiqueta tejida chica al frente.",
    ["Punto acanalado 2×2", "Doblez de 7 cm"],
    "Para cuando el frío llega por fin a Culiacán.", { front: "puesto, plano de hombros", back: "solo, sobre fondo liso", pose: "detail" }),
  item("cirio", "Calcetas Cirio", "Accesorios", "liturgia", 390, [C.negro], "Tres pares", "Algodón peinado", "algodon",
    "Tres pares de calcetas altas de algodón peinado con la cruz tejida en el tobillo.",
    ["Tres pares", "Cruz tejida en el tobillo", "Planta acolchada"],
    "Que no se apague.", { front: "los tres pares sobre fondo liso", back: "puestas, de lado", pose: "detail" }),
  item("altar", "Bolsa Altar", "Accesorios", "liturgia", 990, [C.negro], "Cruzada", "Nylon 600D", "nylon",
    "Bolsa cruzada chica con tres compartimentos y la correa ajustable. Para cargar lo que importa cerca del cuerpo.",
    ["Tres compartimentos", "Correa ajustable con hebilla de metal"],
    "Lo que importa, cerca del cuerpo.", { front: "cruzada al pecho", back: "sola, abierta", pose: "detail" }),

  // ── Drop 02 «Ceniza», próximamente
  item("brasa", "Sudadera Brasa", "Sudaderas", "ceniza", 1990, [C.ceniza, C.carbon], "Oversize", "Felpa lavada 420 g", "felpa",
    "Felpa lavada a la piedra hasta quedar gris quemado, con el nombre bordado en tono sobre tono.",
    ["Lavado a la piedra", "Bordado tono sobre tono"],
    "Lo que queda encendido cuando todo se apaga.", { front: "puesta, de frente", back: "de espaldas" }, { soon: true }),
  item("humo", "Pantalón Humo", "Pantalones", "ceniza", 1690, [C.carbon], "Amplio con pinzas", "Lana fría", "lana",
    "Pantalón amplio de lana fría con dos pinzas y caída larga hasta el zapato.",
    ["Dos pinzas", "Caída larga"],
    "Se va, pero se queda en la ropa.", { front: "cuerpo completo, de frente", back: "de lado" }, { soon: true }),
  item("hollin", "Playera Hollín", "Playeras", "ceniza", 750, [C.carbon, C.ceniza], "Oversize", "Algodón lavado 260 g", "algodon",
    "Algodón lavado con efecto gastado en el cuello y los puños.",
    ["Efecto gastado", "Teñido en prenda"],
    "La marca de haber estado cerca del fuego.", { front: "puesta, de frente", back: "de espaldas" }, { soon: true }),
  item("rescoldo", "Suéter Rescoldo", "Sudaderas", "ceniza", 2290, [C.ceniza, C.negro], "Regular", "Punto grueso de algodón", "lana",
    "Suéter de punto grueso con cuello alto y codos bordados.",
    ["Punto grueso", "Cuello alto"],
    "Calor guardado para después.", { front: "puesto, de frente", back: "de espaldas" }, { soon: true }),
  item("tizne", "Chamarra Tizne", "Abrigos", "ceniza", 2690, [C.ceniza], "Recta, de trabajo", "Lona encerada", "lona",
    "Chamarra de trabajo de lona encerada con cuatro bolsas al frente y cuello de pana.",
    ["Cuatro bolsas al frente", "Cuello de pana"],
    "Lo que deja el trabajo en las manos.", { front: "puesta, abierta", back: "de espaldas", pose: "coat" }, { soon: true }),
  item("ascua", "Bufanda Ascua", "Accesorios", "ceniza", 690, [C.ceniza, C.vino], "Única", "Lana de punto", "lana",
    "Bufanda larga de punto con flecos cortos.",
    ["180 cm de largo", "Flecos cortos"],
    "Una brasa chiquita para el cuello.", { front: "puesta, plano de hombros", back: "sola, doblada", pose: "detail" }, { soon: true }),
];

/** the showroom on the home page: Drop 01 */
export const PRODUCTS = STORE.filter((p) => p.drop === "vigilia");
export const KINDS = ["Todo", "Sudaderas", "Playeras", "Pantalones", "Abrigos", "Accesorios"] as const;
export const product = (id: string) => STORE.find((p) => p.id === id);
const piecesIn = (d: Drop) => STORE.filter((p) => p.drop === d).length;

export const COLLECTIONS: Collection[] = [
  { id: "vigilia", name: "Vigilia", line: "Drop 01", status: "Disponible", pieces: piecesIn("vigilia"), season: "Otoño–invierno 2026", text: "Para los que se quedan despiertos. Negro sobre negro, capuchas hondas, capas largas.", photo: { file: "coleccion-vigilia.webp", shot: "Dos modelos con capas largas en una calle de noche, luz de farol, B/N", ratio: "4/5", pose: "coat" } },
  { id: "ceniza", name: "Ceniza", line: "Drop 02", status: "Próximamente", pieces: piecesIn("ceniza"), season: "Invierno 2026", text: "Grises quemados, punto grueso y bordados en tono sobre tono.", photo: { file: "coleccion-ceniza.webp", shot: "Modelo de espaldas con sudadera gris carbón, humo o niebla detrás, B/N", ratio: "4/5", pose: "back" }, soon: true },
  { id: "liturgia", name: "Liturgia", line: "Básicos", status: "Siempre", pieces: piecesIn("liturgia"), season: "Todo el año", text: "Las piezas que no se van: playeras, sudadera, gorro y calcetas en negro, hueso y carbón.", photo: { file: "coleccion-liturgia.webp", shot: "Prendas básicas dobladas o colgadas en un perchero de metal, fondo liso, B/N", ratio: "4/5", pose: "detail" } },
];

export const ABOUT_PHOTO: Shot = { file: "taller.webp", shot: "El taller: manos cosiendo una sudadera negra en una máquina industrial, B/N, luz de ventana", ratio: "3/4", pose: "detail" };

export const mxn = (n: number) => "$" + Math.round(n).toLocaleString("es-MX");

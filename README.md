# Santo Ruido

Concepto de portafolio de Mario Bencomo: una tienda de ropa urbana con dirección *Neo-Gothic Brutalist Streetwear*.
Santo Ruido es una marca ficticia; las piezas, precios y colecciones son de ejemplo.

Stack: Vite + React 18 + TypeScript + Tailwind 3 + framer-motion + React Router. Fuentes locales (UnifrakturCook e Inter) con @fontsource, sin depender de Google.

## Páginas

| Ruta | Qué es |
|---|---|
| `/` | La portada: hero, showroom del Drop 01, colecciones, about y contacto |
| `/catalogo` | La tienda completa (24 piezas): categorías, filtros con conteo (colección, talla, color, precio, disponibles, guardados), orden, chips de filtros activos, cuadrícula de 2 o 4, «cargar más». Todo queda en la URL |
| `/producto/:id` | La pieza: galería, colores, tallas, guía de tallas, guardar, la frase de la etiqueta, cuidados, «completa el look» |
| `/catalogo/vigilia` | La revista del Drop 01: se hojea como catálogo impreso (clic, flechas o deslizar) |
| `/marca` | El manual de marca: idea, voz, logo, usos incorrectos, color, tipografía, lenguaje gráfico, aplicaciones, foto, movimiento y descargas |

`vercel.json` manda todas las rutas a `index.html` (menos los archivos estáticos) para que funcionen al recargar.

## Correrlo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # revisa tipos y genera dist/
```

## Estructura

```
src/
  data/catalog.ts        todo el contenido: looks, las 24 piezas (colores, tallas, frases), colecciones
  pages/                 Home, Catalog, ProductPage, Magazine, Brand, NotFound
  sections/              Hero, Showroom, Collections, About, Contact (incluye el footer)
  components/            Logo (símbolo y logotipo), Nav, ProductCard, Photo, Cursor, Bag, Marquee, Reveal, Routing
  state/                 la bolsa y los guardados
  hooks/                 cuenta regresiva al viernes 20:00, media queries
public/fotos/            aquí van las fotos
public/archivos/         el logo en SVG y PNG (símbolo, logotipo, horizontal, vertical, sello · oxblood, negro, bone)
public/videos/           los videos promocionales (16:9 y 9:16)
```

Paleta *Dark Editorial / Neo-Gothic Luxury* (tailwind.config.ts):

| Token | Color | Uso |
|---|---|---|
| `bone` | #DDD5C9 | fondo de las secciones editoriales (hero, about, bolsa); texto sobre negro |
| `blood` | #641F2B | titulares blackletter gigantes sobre bone y gris, el sello, la banda y la selección de texto |
| `ink` | #171515 | navegación, textos, fondos negros (colecciones, contacto, menú) y fotos de producto |
| `taupe` | #9B9189 | información secundaria sobre negro, fondo del showroom y espacios de foto vacíos |
| `smoke` | #5E5751 | el mismo gris cálido más hondo, para texto chico secundario sobre bone |

Sobre negro, el oxblood casi no se distingue (1.5:1), así que ahí los titulares van en bone y el oxblood
se queda solo en la firma gigante del footer.

## Fotos

Todas las fotos están en `public/fotos/` en `.webp` (las de producto a 1200×1600). Si falta un archivo, su espacio se queda
vacío del tamaño de la foto; el nombre que espera está en el atributo `data-foto`.

- **Hero:** `hero-m1.webp` a `hero-m4.webp`, los cuatro modelos recortados sin fondo, en B/N. Las versiones con fondo,
  `look-m1.webp` a `look-m4.webp`, las usa la revista.
- **Piezas:** cada una de las 24 piezas tiene `<id>-frente`, `<id>-espalda`, `<id>-lado` y `<id>-detalle`, a color.
  Las 12 de Vigilia tienen además `<id>-pose`, que es la foto del Showroom (en B/N; el color vuelve al pasar el mouse).
  Cada pieza se ofrece solo en el color que sale en sus fotos.
- **Colecciones y about:** `coleccion-vigilia`, `coleccion-ceniza`, `coleccion-liturgia` y `taller`, en B/N.
  Por ahora son tomas de producto; se pueden reemplazar con fotos de campaña usando el mismo nombre.

## Marca

- Logo: propuesta C, «Interferencia». Una cruz hecha con 17 barras de una onda de sonido (3 forman el madero) y el nombre en Jacquard 12, una gótica pixelada. En código: `src/components/Logo.tsx` (`Mark`, `Wordmark`, `LiveSymbol`, que mueve las barras como un medidor de audio).
- Archivos: `public/archivos/` (SVG y PNG de 2048 px con fondo transparente).
- El manual completo vive en la página `/marca`.

## Videos

`public/videos/santo-ruido-16x9.mp4` (20 s, 1920×1080, para YouTube y la web) y `public/videos/santo-ruido-9x16.mp4`
(15 s, 1080×1920, para TikTok, Reels e historias). Hechos con tipografía, el símbolo, interferencia y sonido propio
(drone, bombo a 120 bpm, estática en los cortes, un acorde de órgano). Cuando haya fotos se pueden rehacer con ellas.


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

Cada foto se lee de `public/fotos/<archivo>`. Mientras el archivo no exista, su espacio se queda vacío, del tamaño exacto
de la foto (gris cálido en el hero y el about, negro en el showroom y las colecciones). El nombre del archivo que va en cada
espacio está en la tabla de abajo (y en el atributo `data-foto` del espacio, si lo inspeccionas en el navegador).
Formato recomendado: `.webp`, del lado largo 2000 px para hero y colecciones, 1400 px para producto.

Dirección de foto para que la paleta funcione:
- **Hero y about:** fondo de estudio liso color hueso o gris cálido. El «Santo» en oxblood cruza la foto y sobre fondo claro se lee.
- **Showroom:** producto sobre fondo negro, luz dura lateral, como fotografía de museo.
- **Colecciones:** escenas oscuras, de noche o con niebla.

Texto base para el GPT (pégalo antes de cada toma para que todas salgan iguales):

> Foto de moda editorial en blanco y negro con un ligero tono cálido, alto contraste, grano fino de película. Luz dura desde un solo lado, sombras marcadas.
> Mismo modelo en todas: hombre mexicano de 25 años, delgado, cara seria, pelo corto oscuro, gafas oscuras rectangulares.
> Ropa negra oversize con estética gótica y minimalista. Sin logos de marcas reales ni texto legible salvo el que se pida.

Son muchas. En orden de importancia:
1. **Campaña** (10 fotos, tabla de abajo): hero, colecciones y about. Con esas la portada ya se ve completa.
2. **El frente de cada pieza** (`<id>-frente.webp`, 24 fotos): el catálogo ya se ve completo.
3. Lo demás: espaldas (aparecen al pasar el mouse), detalle y puesta (galería de la pieza) y los otros colores.

### Campaña

| Archivo | Proporción | Dónde | Toma |
|---|---|---|---|
| `hero-01.webp` | 4:5 | Hero y revista | Modelo de frente con la Sudadera Vigilia, capucha puesta y gafas oscuras, B/N, alto contraste, fondo liso color hueso |
| `hero-02.webp` | 4:5 | Hero y revista | Modelo de pie con el Abrigo Ermita hasta la rodilla y gafas oscuras, B/N, alto contraste, fondo liso |
| `hero-03.webp` | 4:5 | Hero y revista | Modelo de tres cuartos con la Sudadera Cripta color hueso, gafas oscuras, B/N, alto contraste, fondo liso |
| `hero-04.webp` | 4:5 | Hero y revista | Modelo de cuerpo completo, cargo negro ancho, gorra y gafas oscuras, B/N, alto contraste, fondo liso |
| `hero-05.webp` | 4:5 | Hero y revista | Modelo de espaldas mostrando el texto impreso de la Playera Salmo, B/N, alto contraste, fondo liso |
| `hero-06.webp` | 4:5 | Hero y revista | Modelo con abrigo sobre la sudadera, capucha arriba, gafas oscuras, B/N, alto contraste, fondo liso |
| `coleccion-vigilia.webp` | 4:5 | Colecciones | Dos modelos con capas largas en una calle de noche, luz de farol, B/N |
| `coleccion-ceniza.webp` | 4:5 | Colecciones | Modelo de espaldas con sudadera gris carbón, humo o niebla detrás, B/N |
| `coleccion-liturgia.webp` | 4:5 | Colecciones | Prendas básicas dobladas o colgadas en un perchero de metal, fondo liso, B/N |
| `taller.webp` | 3:4 | About | El taller: manos cosiendo una sudadera negra en una máquina industrial, B/N, luz de ventana |

### Piezas del catálogo

Producto sobre fondo negro (Liturgia, los básicos, sobre fondo hueso). Los colores que no son el primero llevan su nombre en el archivo, por ejemplo `vigilia-vino-frente.webp`.

| Archivo | Proporción | Pieza | Toma |
|---|---|---|---|
| `vigilia-frente.webp` | 3:4 | Sudadera Vigilia | Sudadera Vigilia: puesta, de frente, capucha arriba, fondo negro, luz dura lateral |
| `vigilia-espalda.webp` | 3:4 | Sudadera Vigilia | Sudadera Vigilia: de espaldas, fondo negro, luz dura lateral |
| `vigilia-vino-frente.webp` | 3:4 | Sudadera Vigilia | Sudadera Vigilia: puesta, de frente, capucha arriba, fondo negro, luz dura lateral, color vino |
| `vigilia-vino-espalda.webp` | 3:4 | Sudadera Vigilia | Sudadera Vigilia: de espaldas, fondo negro, luz dura lateral, color vino |
| `vigilia-detalle.webp` | 3:4 | Sudadera Vigilia | Sudadera Vigilia: detalle de la tela y las costuras, de muy cerca |
| `vigilia-puesta.webp` | 3:4 | Sudadera Vigilia | Sudadera Vigilia: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `cripta-frente.webp` | 3:4 | Sudadera Cripta | Sudadera Cripta: puesta, de frente, fondo negro, luz dura lateral |
| `cripta-espalda.webp` | 3:4 | Sudadera Cripta | Sudadera Cripta: de espaldas, el estampado de la manga, fondo negro, luz dura lateral |
| `cripta-negro-frente.webp` | 3:4 | Sudadera Cripta | Sudadera Cripta: puesta, de frente, fondo negro, luz dura lateral, color negro |
| `cripta-negro-espalda.webp` | 3:4 | Sudadera Cripta | Sudadera Cripta: de espaldas, el estampado de la manga, fondo negro, luz dura lateral, color negro |
| `cripta-detalle.webp` | 3:4 | Sudadera Cripta | Sudadera Cripta: detalle de la tela y las costuras, de muy cerca |
| `cripta-puesta.webp` | 3:4 | Sudadera Cripta | Sudadera Cripta: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `visperas-frente.webp` | 3:4 | Sudadera Vísperas | Sudadera Vísperas: puesta, cierre a medio subir, fondo negro, luz dura lateral |
| `visperas-espalda.webp` | 3:4 | Sudadera Vísperas | Sudadera Vísperas: de espaldas, fondo negro, luz dura lateral |
| `visperas-carbon-frente.webp` | 3:4 | Sudadera Vísperas | Sudadera Vísperas: puesta, cierre a medio subir, fondo negro, luz dura lateral, color carbón |
| `visperas-carbon-espalda.webp` | 3:4 | Sudadera Vísperas | Sudadera Vísperas: de espaldas, fondo negro, luz dura lateral, color carbón |
| `visperas-detalle.webp` | 3:4 | Sudadera Vísperas | Sudadera Vísperas: detalle de la tela y las costuras, de muy cerca |
| `visperas-puesta.webp` | 3:4 | Sudadera Vísperas | Sudadera Vísperas: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `nave-frente.webp` | 3:4 | Pantalón Nave | Pantalón Nave: cuerpo completo, de frente, fondo negro, luz dura lateral |
| `nave-espalda.webp` | 3:4 | Pantalón Nave | Pantalón Nave: de espaldas, bolsas traseras, fondo negro, luz dura lateral |
| `nave-detalle.webp` | 3:4 | Pantalón Nave | Pantalón Nave: detalle de la tela y las costuras, de muy cerca |
| `nave-puesta.webp` | 3:4 | Pantalón Nave | Pantalón Nave: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `atrio-frente.webp` | 3:4 | Pantalón Atrio | Pantalón Atrio: cuerpo completo, de frente, fondo negro, luz dura lateral |
| `atrio-espalda.webp` | 3:4 | Pantalón Atrio | Pantalón Atrio: de lado, fondo negro, luz dura lateral |
| `atrio-negro-frente.webp` | 3:4 | Pantalón Atrio | Pantalón Atrio: cuerpo completo, de frente, fondo negro, luz dura lateral, color negro |
| `atrio-negro-espalda.webp` | 3:4 | Pantalón Atrio | Pantalón Atrio: de lado, fondo negro, luz dura lateral, color negro |
| `atrio-detalle.webp` | 3:4 | Pantalón Atrio | Pantalón Atrio: detalle de la tela y las costuras, de muy cerca |
| `atrio-puesta.webp` | 3:4 | Pantalón Atrio | Pantalón Atrio: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `claustro-frente.webp` | 3:4 | Pantalón Claustro | Pantalón Claustro: cuerpo completo, de frente, fondo negro, luz dura lateral |
| `claustro-espalda.webp` | 3:4 | Pantalón Claustro | Pantalón Claustro: de espaldas, fondo negro, luz dura lateral |
| `claustro-hueso-frente.webp` | 3:4 | Pantalón Claustro | Pantalón Claustro: cuerpo completo, de frente, fondo negro, luz dura lateral, color hueso |
| `claustro-hueso-espalda.webp` | 3:4 | Pantalón Claustro | Pantalón Claustro: de espaldas, fondo negro, luz dura lateral, color hueso |
| `claustro-detalle.webp` | 3:4 | Pantalón Claustro | Pantalón Claustro: detalle de la tela y las costuras, de muy cerca |
| `claustro-puesta.webp` | 3:4 | Pantalón Claustro | Pantalón Claustro: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `ermita-frente.webp` | 3:4 | Abrigo Ermita | Abrigo Ermita: cuerpo completo, de frente, fondo negro, luz dura lateral |
| `ermita-espalda.webp` | 3:4 | Abrigo Ermita | Abrigo Ermita: de espaldas, caída del abrigo, fondo negro, luz dura lateral |
| `ermita-detalle.webp` | 3:4 | Abrigo Ermita | Abrigo Ermita: detalle de la tela y las costuras, de muy cerca |
| `ermita-puesta.webp` | 3:4 | Abrigo Ermita | Abrigo Ermita: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `penitente-frente.webp` | 3:4 | Chamarra Penitente | Chamarra Penitente: puesta, de frente, cuello cerrado, fondo negro, luz dura lateral |
| `penitente-espalda.webp` | 3:4 | Chamarra Penitente | Chamarra Penitente: de espaldas, la cruz bordada, fondo negro, luz dura lateral |
| `penitente-vino-frente.webp` | 3:4 | Chamarra Penitente | Chamarra Penitente: puesta, de frente, cuello cerrado, fondo negro, luz dura lateral, color vino |
| `penitente-vino-espalda.webp` | 3:4 | Chamarra Penitente | Chamarra Penitente: de espaldas, la cruz bordada, fondo negro, luz dura lateral, color vino |
| `penitente-detalle.webp` | 3:4 | Chamarra Penitente | Chamarra Penitente: detalle de la tela y las costuras, de muy cerca |
| `penitente-puesta.webp` | 3:4 | Chamarra Penitente | Chamarra Penitente: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `salmo-frente.webp` | 3:4 | Playera Salmo | Playera Salmo: puesta, de frente, fondo negro, luz dura lateral |
| `salmo-espalda.webp` | 3:4 | Playera Salmo | Playera Salmo: de espaldas, el salmo impreso, fondo negro, luz dura lateral |
| `salmo-hueso-frente.webp` | 3:4 | Playera Salmo | Playera Salmo: puesta, de frente, fondo negro, luz dura lateral, color hueso |
| `salmo-hueso-espalda.webp` | 3:4 | Playera Salmo | Playera Salmo: de espaldas, el salmo impreso, fondo negro, luz dura lateral, color hueso |
| `salmo-detalle.webp` | 3:4 | Playera Salmo | Playera Salmo: detalle de la tela y las costuras, de muy cerca |
| `salmo-puesta.webp` | 3:4 | Playera Salmo | Playera Salmo: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `rito-frente.webp` | 3:4 | Gorra Rito | Gorra Rito: puesta, plano de hombros, fondo negro, luz dura lateral |
| `rito-espalda.webp` | 3:4 | Gorra Rito | Gorra Rito: de espaldas, el ajuste, fondo negro, luz dura lateral |
| `rito-vino-frente.webp` | 3:4 | Gorra Rito | Gorra Rito: puesta, plano de hombros, fondo negro, luz dura lateral, color vino |
| `rito-vino-espalda.webp` | 3:4 | Gorra Rito | Gorra Rito: de espaldas, el ajuste, fondo negro, luz dura lateral, color vino |
| `rito-detalle.webp` | 3:4 | Gorra Rito | Gorra Rito: detalle de la tela y las costuras, de muy cerca |
| `rito-puesta.webp` | 3:4 | Gorra Rito | Gorra Rito: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `relicario-frente.webp` | 3:4 | Bolsa Relicario | Bolsa Relicario: colgada del hombro, fondo negro, luz dura lateral |
| `relicario-espalda.webp` | 3:4 | Bolsa Relicario | Bolsa Relicario: sola, de frente, fondo negro, luz dura lateral |
| `relicario-detalle.webp` | 3:4 | Bolsa Relicario | Bolsa Relicario: detalle de la tela y las costuras, de muy cerca |
| `relicario-puesta.webp` | 3:4 | Bolsa Relicario | Bolsa Relicario: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `rosario-frente.webp` | 3:4 | Llavero Rosario | Llavero Rosario: en la mano, de cerca, fondo negro, luz dura lateral |
| `rosario-espalda.webp` | 3:4 | Llavero Rosario | Llavero Rosario: sobre fondo liso, fondo negro, luz dura lateral |
| `rosario-detalle.webp` | 3:4 | Llavero Rosario | Llavero Rosario: detalle de la tela y las costuras, de muy cerca |
| `rosario-puesta.webp` | 3:4 | Llavero Rosario | Llavero Rosario: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `letania-frente.webp` | 3:4 | Playera Letanía | Playera Letanía: puesta, de frente, fondo liso color hueso |
| `letania-espalda.webp` | 3:4 | Playera Letanía | Playera Letanía: de espaldas, fondo liso color hueso |
| `letania-hueso-frente.webp` | 3:4 | Playera Letanía | Playera Letanía: puesta, de frente, fondo liso color hueso, color hueso |
| `letania-hueso-espalda.webp` | 3:4 | Playera Letanía | Playera Letanía: de espaldas, fondo liso color hueso, color hueso |
| `letania-carbon-frente.webp` | 3:4 | Playera Letanía | Playera Letanía: puesta, de frente, fondo liso color hueso, color carbón |
| `letania-carbon-espalda.webp` | 3:4 | Playera Letanía | Playera Letanía: de espaldas, fondo liso color hueso, color carbón |
| `letania-detalle.webp` | 3:4 | Playera Letanía | Playera Letanía: detalle de la tela y las costuras, de muy cerca |
| `letania-puesta.webp` | 3:4 | Playera Letanía | Playera Letanía: puesta, plano de cuerpo completo, fondo liso color hueso |
| `novena-frente.webp` | 3:4 | Playera Novena | Playera Novena: puesta, de frente, fondo liso color hueso |
| `novena-espalda.webp` | 3:4 | Playera Novena | Playera Novena: de lado, la manga bordada, fondo liso color hueso |
| `novena-hueso-frente.webp` | 3:4 | Playera Novena | Playera Novena: puesta, de frente, fondo liso color hueso, color hueso |
| `novena-hueso-espalda.webp` | 3:4 | Playera Novena | Playera Novena: de lado, la manga bordada, fondo liso color hueso, color hueso |
| `novena-detalle.webp` | 3:4 | Playera Novena | Playera Novena: detalle de la tela y las costuras, de muy cerca |
| `novena-puesta.webp` | 3:4 | Playera Novena | Playera Novena: puesta, plano de cuerpo completo, fondo liso color hueso |
| `coro-frente.webp` | 3:4 | Sudadera Coro | Sudadera Coro: puesta, de frente, fondo liso color hueso |
| `coro-espalda.webp` | 3:4 | Sudadera Coro | Sudadera Coro: de espaldas, fondo liso color hueso |
| `coro-hueso-frente.webp` | 3:4 | Sudadera Coro | Sudadera Coro: puesta, de frente, fondo liso color hueso, color hueso |
| `coro-hueso-espalda.webp` | 3:4 | Sudadera Coro | Sudadera Coro: de espaldas, fondo liso color hueso, color hueso |
| `coro-ceniza-frente.webp` | 3:4 | Sudadera Coro | Sudadera Coro: puesta, de frente, fondo liso color hueso, color ceniza |
| `coro-ceniza-espalda.webp` | 3:4 | Sudadera Coro | Sudadera Coro: de espaldas, fondo liso color hueso, color ceniza |
| `coro-detalle.webp` | 3:4 | Sudadera Coro | Sudadera Coro: detalle de la tela y las costuras, de muy cerca |
| `coro-puesta.webp` | 3:4 | Sudadera Coro | Sudadera Coro: puesta, plano de cuerpo completo, fondo liso color hueso |
| `campanario-frente.webp` | 3:4 | Gorro Campanario | Gorro Campanario: puesto, plano de hombros, fondo liso color hueso |
| `campanario-espalda.webp` | 3:4 | Gorro Campanario | Gorro Campanario: solo, sobre fondo liso, fondo liso color hueso |
| `campanario-vino-frente.webp` | 3:4 | Gorro Campanario | Gorro Campanario: puesto, plano de hombros, fondo liso color hueso, color vino |
| `campanario-vino-espalda.webp` | 3:4 | Gorro Campanario | Gorro Campanario: solo, sobre fondo liso, fondo liso color hueso, color vino |
| `campanario-detalle.webp` | 3:4 | Gorro Campanario | Gorro Campanario: detalle de la tela y las costuras, de muy cerca |
| `campanario-puesta.webp` | 3:4 | Gorro Campanario | Gorro Campanario: puesta, plano de cuerpo completo, fondo liso color hueso |
| `cirio-frente.webp` | 3:4 | Calcetas Cirio | Calcetas Cirio: los tres pares sobre fondo liso, fondo liso color hueso |
| `cirio-espalda.webp` | 3:4 | Calcetas Cirio | Calcetas Cirio: puestas, de lado, fondo liso color hueso |
| `cirio-detalle.webp` | 3:4 | Calcetas Cirio | Calcetas Cirio: detalle de la tela y las costuras, de muy cerca |
| `cirio-puesta.webp` | 3:4 | Calcetas Cirio | Calcetas Cirio: puesta, plano de cuerpo completo, fondo liso color hueso |
| `altar-frente.webp` | 3:4 | Bolsa Altar | Bolsa Altar: cruzada al pecho, fondo liso color hueso |
| `altar-espalda.webp` | 3:4 | Bolsa Altar | Bolsa Altar: sola, abierta, fondo liso color hueso |
| `altar-detalle.webp` | 3:4 | Bolsa Altar | Bolsa Altar: detalle de la tela y las costuras, de muy cerca |
| `altar-puesta.webp` | 3:4 | Bolsa Altar | Bolsa Altar: puesta, plano de cuerpo completo, fondo liso color hueso |
| `brasa-frente.webp` | 3:4 | Sudadera Brasa | Sudadera Brasa: puesta, de frente, fondo negro, luz dura lateral |
| `brasa-espalda.webp` | 3:4 | Sudadera Brasa | Sudadera Brasa: de espaldas, fondo negro, luz dura lateral |
| `brasa-carbon-frente.webp` | 3:4 | Sudadera Brasa | Sudadera Brasa: puesta, de frente, fondo negro, luz dura lateral, color carbón |
| `brasa-carbon-espalda.webp` | 3:4 | Sudadera Brasa | Sudadera Brasa: de espaldas, fondo negro, luz dura lateral, color carbón |
| `brasa-detalle.webp` | 3:4 | Sudadera Brasa | Sudadera Brasa: detalle de la tela y las costuras, de muy cerca |
| `brasa-puesta.webp` | 3:4 | Sudadera Brasa | Sudadera Brasa: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `humo-frente.webp` | 3:4 | Pantalón Humo | Pantalón Humo: cuerpo completo, de frente, fondo negro, luz dura lateral |
| `humo-espalda.webp` | 3:4 | Pantalón Humo | Pantalón Humo: de lado, fondo negro, luz dura lateral |
| `humo-detalle.webp` | 3:4 | Pantalón Humo | Pantalón Humo: detalle de la tela y las costuras, de muy cerca |
| `humo-puesta.webp` | 3:4 | Pantalón Humo | Pantalón Humo: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `hollin-frente.webp` | 3:4 | Playera Hollín | Playera Hollín: puesta, de frente, fondo negro, luz dura lateral |
| `hollin-espalda.webp` | 3:4 | Playera Hollín | Playera Hollín: de espaldas, fondo negro, luz dura lateral |
| `hollin-ceniza-frente.webp` | 3:4 | Playera Hollín | Playera Hollín: puesta, de frente, fondo negro, luz dura lateral, color ceniza |
| `hollin-ceniza-espalda.webp` | 3:4 | Playera Hollín | Playera Hollín: de espaldas, fondo negro, luz dura lateral, color ceniza |
| `hollin-detalle.webp` | 3:4 | Playera Hollín | Playera Hollín: detalle de la tela y las costuras, de muy cerca |
| `hollin-puesta.webp` | 3:4 | Playera Hollín | Playera Hollín: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `rescoldo-frente.webp` | 3:4 | Suéter Rescoldo | Suéter Rescoldo: puesto, de frente, fondo negro, luz dura lateral |
| `rescoldo-espalda.webp` | 3:4 | Suéter Rescoldo | Suéter Rescoldo: de espaldas, fondo negro, luz dura lateral |
| `rescoldo-negro-frente.webp` | 3:4 | Suéter Rescoldo | Suéter Rescoldo: puesto, de frente, fondo negro, luz dura lateral, color negro |
| `rescoldo-negro-espalda.webp` | 3:4 | Suéter Rescoldo | Suéter Rescoldo: de espaldas, fondo negro, luz dura lateral, color negro |
| `rescoldo-detalle.webp` | 3:4 | Suéter Rescoldo | Suéter Rescoldo: detalle de la tela y las costuras, de muy cerca |
| `rescoldo-puesta.webp` | 3:4 | Suéter Rescoldo | Suéter Rescoldo: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `tizne-frente.webp` | 3:4 | Chamarra Tizne | Chamarra Tizne: puesta, abierta, fondo negro, luz dura lateral |
| `tizne-espalda.webp` | 3:4 | Chamarra Tizne | Chamarra Tizne: de espaldas, fondo negro, luz dura lateral |
| `tizne-detalle.webp` | 3:4 | Chamarra Tizne | Chamarra Tizne: detalle de la tela y las costuras, de muy cerca |
| `tizne-puesta.webp` | 3:4 | Chamarra Tizne | Chamarra Tizne: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |
| `ascua-frente.webp` | 3:4 | Bufanda Ascua | Bufanda Ascua: puesta, plano de hombros, fondo negro, luz dura lateral |
| `ascua-espalda.webp` | 3:4 | Bufanda Ascua | Bufanda Ascua: sola, doblada, fondo negro, luz dura lateral |
| `ascua-vino-frente.webp` | 3:4 | Bufanda Ascua | Bufanda Ascua: puesta, plano de hombros, fondo negro, luz dura lateral, color vino |
| `ascua-vino-espalda.webp` | 3:4 | Bufanda Ascua | Bufanda Ascua: sola, doblada, fondo negro, luz dura lateral, color vino |
| `ascua-detalle.webp` | 3:4 | Bufanda Ascua | Bufanda Ascua: detalle de la tela y las costuras, de muy cerca |
| `ascua-puesta.webp` | 3:4 | Bufanda Ascua | Bufanda Ascua: puesta, plano de cuerpo completo, fondo negro, luz dura lateral |

Si cambias un nombre de archivo o una toma, se edita en `src/data/catalog.ts`.

## Marca

- Logo: propuesta C, «Interferencia». Una cruz hecha con 17 barras de una onda de sonido (3 forman el madero) y el nombre en Jacquard 12, una gótica pixelada. En código: `src/components/Logo.tsx` (`Mark`, `Wordmark`, `LiveSymbol`, que mueve las barras como un medidor de audio).
- Archivos: `public/archivos/` (SVG y PNG de 2048 px con fondo transparente).
- El manual completo vive en la página `/marca`.

## Videos

`public/videos/santo-ruido-16x9.mp4` (20 s, 1920×1080, para YouTube y la web) y `public/videos/santo-ruido-9x16.mp4`
(15 s, 1080×1920, para TikTok, Reels e historias). Hechos con tipografía, el símbolo, interferencia y sonido propio
(drone, bombo a 120 bpm, estática en los cortes, un acorde de órgano). Cuando haya fotos se pueden rehacer con ellas.


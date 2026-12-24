# Hotel Camelot Armenia · Hotel en el centro de Armenia, Quindío

Sitio web del **Hotel Camelot Armenia**: hotel económico con habitaciones privadas en el centro de Armenia (Quindío, Colombia) para **estadías cortas, medianas y largas**.

- **Sitio:** https://www.hotelcamelotarmenia.com/
- **Idiomas:** español (raíz), inglés `/en/`, francés `/fr/`, alemán `/de/`, portugués `/pt/`: una página real por idioma, con `hreflang`.
- **Páginas por idioma (12):** inicio, tarifas («hotel económico en Armenia»), ubicación («hotel en el centro de Armenia»), estadías largas, guía de Armenia y el Quindío, políticas y seis páginas por intención de búsqueda: cerca de la terminal, cerca del aeropuerto El Edén, cerca del Parque del Café, cómo ir a Salento y Cocora, familias y grupos, y empresas. En total 60 páginas.
- **Sin dependencias:** HTML, CSS y JavaScript propios. Las fuentes se alojan en el mismo sitio, sin Google Fonts ni rastreadores.

## Qué incluye

| Área | Detalle |
|---|---|
| Diseño | Paleta "castillo de noche" (azul tinta, oro y marfil), modo claro/oscuro con transición circular, carrusel con efecto Ken Burns, animaciones al hacer scroll y transiciones entre páginas (View Transitions). Respeta "movimiento reducido". |
| Reservas | Calculadora que detecta el tipo de estadía (corta, mediana con descuento, larga con tarifa mensual), con COP/USD/EUR y aviso de capacidad; una estadía mediana nunca cuesta más que el mes. Envía la solicitud por WhatsApp o correo, y tiene formulario de contacto. En el teléfono hay una barra fija con WhatsApp y calculadora. |
| Origen de las consultas | Cada mensaje de WhatsApp termina con una referencia como `Ref: WEB-CALC-GOOGLE · ES`: desde qué botón o página se escribió, por dónde llegó la visita (Google, Instagram, ChatGPT, directo…) y en qué idioma. Para medir una campaña, comparte el enlace con `?utm_source=instagram&utm_campaign=navidad`. No usa cookies ni servicios de terceros. |
| Merlín | Conserje digital en 5 idiomas: temas rápidos, preguntas en texto libre y paso al anfitrión por WhatsApp. |
| SEO | Títulos y descripciones por idioma y por página, canonical, hreflang + x-default, Open Graph/Twitter, datos estructurados (Hotel en todas las páginas, HotelRoom, WebSite, WebPage, FAQPage, BreadcrumbList, TouristAttraction, acción de reserva y ofertas por habitación cuando los precios estén confirmados), enlaces relacionados entre páginas, sitemap con imágenes, alternativas y **fecha real de modificación por página** (`scripts/data/lastmod.json`), `robots.txt` que da la bienvenida a buscadores y asistentes de IA, `llms.txt` ampliado, IndexNow, metadatos geográficos y códigos de verificación de Google y Bing (`verification` en `config.mjs`). La página 404 no se indexa. |
| Calidad | `npm run build` termina revisando las 60 páginas: un solo título principal, títulos y descripciones sin repetir, canonical y hreflang correctos, enlaces y anclas sin romper, datos estructurados válidos, imágenes con medidas y texto alternativo, un solo número de WhatsApp y ningún texto provisional a la vista. |
| Privacidad | Sin cookies de rastreo. CSP estricta, mapa OpenStreetMap que solo carga con clic y fuentes propias. Las preferencias se guardan en el navegador. |
| Legal (Colombia) | Privacidad (Ley 1581/2012 + RGPD/LGPD), cookies, términos de hospedaje, cancelación, normas de la casa, aviso ESCNNA (Ley 679/2001, Ley 1336/2009), accesibilidad y créditos. |
| Otros | PWA (manifest + service worker sin conexión), página 404 propia, íconos, imagen para redes, impresión limpia y accesibilidad (teclado, contraste, saltar al contenido). |

## Cómo editar

1. **Datos del negocio** (WhatsApp, correo, RNT, dirección, precios, habitaciones, horarios): `scripts/config.mjs`.
2. **Textos**: `scripts/i18n/es.mjs` es la fuente. `en`, `fr`, `de` y `pt` siguen exactamente sus mismas claves.
3. **Reconstruir** el sitio:

```bash
npm run check     # verifica que los 5 idiomas tengan la misma estructura
npm run build     # genera las 60 páginas, sitemap, etc. y revisa el resultado (falla si hay errores)
npm run indexnow  # DESPUÉS de publicar: avisa a Bing/Yandex qué páginas cambiaron
```

- **Precios**: `rooms[].night` y `rooms[].month` en `config.mjs` (por habitación, impuestos incluidos). `fx` y `fxDate` son la tasa de referencia para mostrar dólares y euros: actualízalas cada mes.
- **Páginas por intención**: la lista está en `landings` (`config.mjs`) y los textos en `landings` de cada idioma. Para agregar una, añade su `id` en ambos sitios, su dirección en `slugs` y su título en `seo`.
- **Reseñas**: solo reales. Se agregan en `reviews` (`config.mjs`); mientras esté vacía, la sección no aparece. Nunca se marcan con estrellas en los datos estructurados.

4. Subir a GitHub (`git add -A && git commit && git push`). GitHub Pages publica en 1–2 minutos.

> No edites a mano los `index.html` generados: se sobrescriben en cada `npm run build`.

## Fotos

- `assets/img/` contiene WebP en 3 tamaños por foto. Los lugares del Quindío vienen de Wikimedia Commons con licencia libre (ver `CREDITS.md`).
- Las **fotos de habitaciones son ilustrativas** y llevan esa etiqueta. Para poner las reales, guárdalas con el mismo nombre (`room-escudero-480/800/1200.webp`, etc., proporción 4:3) y cambia `photosIllustrative: false` en `config.mjs`.
- Herramientas: `scripts/tools/process_images.py` (recorte y WebP) y `scripts/tools/make_icons.py` (íconos e imagen para redes `assets/og.jpg`).

## Dominio propio

Dominio recomendado: **hotelcamelotarmenia.com**.

1. En `scripts/config.mjs`: `baseUrl: 'https://www.hotelcamelotarmenia.com'` y `basePath: '/'`.
2. `npm run build` (el archivo `CNAME` se genera solo) y subir.
3. Apuntar el DNS a GitHub Pages y activar HTTPS en *Settings → Pages*.
4. Registrar el sitio en Google Search Console y Bing Webmaster Tools, pegar los códigos en `verification` (`config.mjs`), reconstruir y enviar `sitemap.xml`.

## Estructura

```
scripts/config.mjs      ← datos del negocio
scripts/i18n/*.mjs      ← textos por idioma
scripts/build.mjs       ← generador
scripts/check-i18n.mjs  ← verificador de idiomas
scripts/check-site.mjs  ← verificador del sitio construido
scripts/indexnow.mjs    ← aviso a buscadores después de publicar
scripts/data/lastmod.json ← fecha real de cada página (se actualiza sola)
css/styles.css · js/app.js · js/theme.js
assets/ (img, fonts, icons, og.jpg)
```

Autoría: ver [AUTHORS.md](AUTHORS.md). Pendientes del negocio: [PENDIENTES.md](PENDIENTES.md). Ideas: [IDEAS.md](IDEAS.md).

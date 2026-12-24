# Pendientes para lanzar Hotel Camelot Armenia

Todo se llena en `scripts/config.mjs`; luego se corre `npm run build`. Mientras falten, el sitio funciona en modo vista previa: los botones de reserva muestran "canal en activación" y las políticas dicen "[dato por completar]".

## Imprescindibles

- [x] **WhatsApp de reservas**: +57 316 059 2569 (`contact.whatsapp` y `contact.phoneDisplay`).
- [ ] **Correo de reservas** → `contact.email`. Opcional: activar el formulario con FormSubmit (`formEndpoint: 'https://formsubmit.co/ajax/<correo>'`, y confirmar el primer envío).
- [ ] **RNT** (Registro Nacional de Turismo) → `legal.rnt`. Es obligatorio para prestar alojamiento turístico y se muestra en el pie de página.
- [ ] **Responsable de los datos** (razón social o nombre, y NIT o cédula) → `legal.businessName`, `legal.nit`.
- [ ] **Fotos reales** de cada tipo de habitación, de fachada, recepción y zonas comunes. Luego `photosIllustrative: false`.
- [ ] **Precios**: el 23-dic-2026 se dejaron por debajo de los hoteles económicos comparables del centro (60.000 / 75.000 / 105.000 / 155.000 la noche; 1.100.000 / 1.350.000 / 1.750.000 / 2.400.000 el mes). Falta que el dueño los confirme → `rooms[].night` / `rooms[].month`, y luego `pricesConfirmed: true` (quita «tarifa indicativa» y publica las ofertas en los datos estructurados). Decidir si en temporada alta suben (la competencia sube entre 20 % y 90 %).
- [ ] **Teléfono propio del hotel**: el WhatsApp +57 316 059 2569 también figura en otro negocio (rastreo GPS). Google cruza nombre, dirección y teléfono: dos negocios con el mismo número se restan confianza. Lo ideal es un número solo para el hotel antes de crear el Perfil de Empresa.
- [ ] **Tipos de habitación reales**: cuántas de cada una, camas y capacidad (hoy: Escudero 1, Caballero 2, Hermandad 3, Mesa Redonda 5; total 14).

## Para confirmar (hoy el texto los menciona)

- [ ] Horarios: llegada 15:00, salida 12:00, silencio 22:00–07:00.
- [ ] Servicios: café de bienvenida, rincón para trabajar, lavandería bajo solicitud, guarda equipaje, factura electrónica, agua caliente y TV en todas. Quita de `amenities` los que no apliquen.
- [ ] Estadías largas: ¿incluyen agua, luz y gas? ¿Cada cuánto es el aseo? ¿Cambio semanal de ropa de cama?
- [ ] Mascotas y parqueadero (hoy dice "consúltanos").
- [ ] Medios de pago (transferencia, Nequi/Daviplata, tarjeta, efectivo) y si se cobra anticipo del 30 %.
- [ ] Política de cancelación propuesta (72 h / 7 días / 14 días): ajustarla si el dueño prefiere otra.
- [ ] Descuento de estadía mediana (hoy 15 %). Tasas de referencia USD/EUR (`fx` y `fxDate`): actualizarlas cada mes.
- [ ] IVA para extranjeros no residentes: el texto habla de «beneficio de IVA según la ley vigente» porque la regla puede cambiar en 2027. Confirmar con el contador qué aplica y si el hotel es responsable de IVA.
- [ ] Dirección exacta y coordenadas → `address.street`, `geo` (hoy: punto aproximado del centro).

## Después del lanzamiento

- [x] **Dominio propio**: el sitio vive en https://www.hotelcamelotarmenia.com (DNS en Namecheap apuntando a GitHub Pages).
- [ ] Google Search Console + Bing Webmaster: verificar con los códigos de `verification` en `config.mjs` y enviar `sitemap.xml`.
- [ ] Después de cada publicación: `npm run indexnow` (avisa a Bing, que también alimenta a ChatGPT, Copilot y DuckDuckGo).
- [ ] Reseñas: pegar en `contact.googleReviewUrl` el enlace «Escribir una reseña» del Perfil de Empresa y pedir la reseña por WhatsApp al terminar cada estadía. Las reseñas reales se copian en `reviews` (`config.mjs`).
- [ ] Usar exactamente el mismo nombre, **Hotel Camelot Armenia**, y la misma dirección y teléfono en el dominio, el Perfil de Empresa en Google, Airbnb/Booking y las redes. En Salento existe un «Hostel Camelot»: escribir siempre «Armenia» en el nombre evita confusiones.
- [ ] La palabra «hotel» en el nombre debe coincidir con la categoría con la que se inscriba el RNT.
- [ ] **Perfil de Empresa en Google** (Google Maps) con fotos, horario y enlace al sitio: es lo que más reservas locales trae.
- [ ] Publicar en Airbnb y Booking y poner los enlaces en `airbnbUrl` / `bookingUrl` (aparecen solos en Contacto y en los datos SEO).
- [ ] Reseñas reales: cuando existan, agregar una sección con reseñas verificables. No se publican reseñas inventadas.
- [ ] Instagram/Facebook → `contact.instagram` / `contact.facebook`.
- [ ] Opcional: analítica respetuosa de la privacidad (GoatCounter o Plausible). Si se agrega, actualizar la sección de cookies.

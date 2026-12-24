// ============================================================================
//  HOTEL CAMELOT ARMENIA · CONFIGURACIÓN CENTRAL  —  EDITA AQUÍ los datos del negocio.
//  Después de editar:  npm run build   (o: node scripts/build.mjs)
//  Lo que dice "PENDIENTE" está en PENDIENTES.md.
// ============================================================================

export const SITE = {
  name: 'Hotel Camelot Armenia',   // nombre completo: títulos, datos SEO, pie de página
  shortName: 'Hotel Camelot',      // nombre corto: logotipo (la última palabra va en oro) y app instalada

  // URL pública SIN barra final y ruta base CON barras.
  // Dominio propio (el archivo CNAME se genera solo al construir).
  // Para volver a la vista previa: baseUrl 'https://droko1982.github.io/camelot-rbnb', basePath '/camelot-rbnb/'
  baseUrl: 'https://www.hotelcamelotarmenia.com',
  basePath: '/',

  author: 'Dr. Mauricio Rodríguez Herrera',

  // Verificación de buscadores: pega aquí SOLO el código (el valor de content="...") que dan
  // Google Search Console y Bing Webmaster Tools al elegir «etiqueta HTML».
  verification: { google: '', bing: '' },
  // Clave de IndexNow (Bing, Yandex, Seznam, Naver): el archivo <clave>.txt se genera solo.
  // Después de publicar cambios:  npm run indexnow
  indexNowKey: '72fcfe441fdc04a477c6dbd60b5a45b9',

  contact: {
    whatsapp: '573160592569',   // solo dígitos con indicativo (57 = Colombia)
    phoneDisplay: '+57 316 059 2569',
    email: '',           // PENDIENTE · ej. 'reservas@camelot...'
    formEndpoint: '',    // opcional · ej. 'https://formsubmit.co/ajax/<correo>' (si queda vacío, el formulario arma el mensaje para WhatsApp o correo)
    instagram: '',       // opcional · URL completa
    facebook: '',        // opcional · URL completa
    airbnbUrl: '',       // PENDIENTE · URL del anuncio cuando exista
    bookingUrl: '',      // opcional · URL en Booking.com
    googleMapsUrl: '',   // opcional · enlace "Cómo llegar" de Google Maps
    googleReviewUrl: '', // opcional · enlace «Escribir una reseña» del Perfil de Empresa en Google (g.page/r/.../review)
    tripadvisorUrl: '',  // opcional · URL de la ficha en Tripadvisor
  },

  legal: {
    businessName: '',    // PENDIENTE · razón social o nombre del titular
    nit: '',             // PENDIENTE · NIT o cédula del responsable
    rnt: '',             // PENDIENTE · Registro Nacional de Turismo (obligatorio para alojamiento)
    policyDate: '2026-11-19',
  },

  address: {
    street: '',          // PENDIENTE · dirección exacta (vacía = solo se muestra "Centro, Armenia")
    area: 'Centro',
    city: 'Armenia',
    region: 'Quindío',
    country: 'CO',
    postalCode: '',
  },
  // Coordenadas aproximadas del centro de Armenia (ajustar al punto exacto).
  geo: { lat: 4.5354, lng: -75.6780 },

  totalRooms: 14,        // por confirmar
  checkin: '15:00',
  checkout: '12:00',
  quietFrom: '22:00',
  quietTo: '07:00',

  // ---- Tarifas (COP). INDICATIVAS hasta que el dueño las confirme. ----------
  // Fijadas el 23-dic-2026 para quedar por debajo de los hoteles económicos comparables del centro
  // (doble con baño privado: 65.000–95.000 la noche en temporada baja; mes amoblado: 1,4–1,8 millones).
  // Son por habitación, con impuestos incluidos y sin desayuno. Revisar cada temporada.
  pricesConfirmed: false,       // true = quita la etiqueta "tarifa indicativa"
  tiers: {
    mediumFrom: 7,              // noches desde las que aplica "estadía mediana"
    longFrom: 30,               // noches desde las que aplica "estadía larga"
    mediumDiscount: 0.15,       // descuento de estadía mediana sobre la tarifa por noche
  },
  directBookingDiscount: 0,     // ej. 0.05 = 5 % por reservar directo (0 = no se muestra)
  depositShort: 0.3,            // anticipo para confirmar estadías cortas y medianas
  // Tasas de referencia para mostrar precios aproximados en otras monedas.
  fx: { USD: 3470, EUR: 3655 },
  fxDate: '2026-12-23',         // fecha de esas tasas (se muestra junto a los valores en USD/EUR). Actualizar cada mes.

  // Fotos de habitaciones: true = muestra la etiqueta "imagen ilustrativa".
  photosIllustrative: true,

  rooms: [
    { id: 'escudero',  img: 'room-escudero',  guests: 1, beds: { double: 1 }, night: 60000,  month: 1100000 },
    { id: 'caballero', img: 'room-caballero', guests: 2, beds: { double: 1 }, night: 75000,  month: 1350000 },
    { id: 'hermandad', img: 'room-hermandad', guests: 3, beds: { double: 1, single: 1 }, night: 105000, month: 1750000 },
    { id: 'mesa',      img: 'room-mesa',      guests: 5, beds: { double: 2, single: 1 }, night: 155000, month: 2400000 },
  ],

  // Servicios que se muestran. Quita los que no apliquen (ver PENDIENTES.md).
  amenities: ['bath', 'wifi', 'tv', 'linen', 'hotwater', 'cleaning', 'coffee', 'desk', 'laundry', 'luggage', 'concierge', 'invoice'],

  // Lugares para la guía (minutos aproximados desde el centro de Armenia).
  places: [
    { id: 'plaza',      img: 'place-plaza',      min: 8,  km: 0.7, mode: 'walk', lat: 4.5339, lng: -75.6729 },
    { id: 'parquevida', img: 'place-parquevida', min: 10, km: 3,   mode: 'car',  lat: 4.5487, lng: -75.6626 },
    { id: 'museo',      img: 'place-museo',      min: 12, km: 5,   mode: 'car',  lat: 4.5571, lng: -75.6570 },
    { id: 'botanico',   img: 'place-botanico',   min: 25, km: 10,  mode: 'car',  lat: 4.5266, lng: -75.6435 },
    { id: 'parquecafe', img: 'place-parquecafe', min: 30, km: 13,  mode: 'car',  lat: 4.5385, lng: -75.7716 },
    { id: 'panaca',     img: 'place-panaca',     min: 45, km: 27,  mode: 'car',  lat: 4.6238, lng: -75.7838 },
    { id: 'cocora',     img: 'place-cocora',     min: 55, km: 35,  mode: 'car',  lat: 4.6372, lng: -75.4870 },
    { id: 'filandia',   img: 'place-filandia',   min: 50, km: 32,  mode: 'car',  lat: 4.6747, lng: -75.6583 },
  ],

  // Puntos de la ciudad para la página «Ubicación» (minutos aproximados desde el centro).
  nearby: [
    { id: 'terminal',   min: 10, mode: 'car' },
    { id: 'airport',    min: 25, mode: 'car' },
    { id: 'uniquindio', min: 12, mode: 'car' },
    { id: 'hospital',   min: 12, mode: 'car' },
    { id: 'convention', min: 12, mode: 'car' },
    { id: 'stadium',    min: 12, mode: 'car' },
    { id: 'malls',      min: 10, mode: 'car' },
    { id: 'pereira',    min: 60, mode: 'car' },
  ],

  // Páginas por intención de búsqueda (una por idioma). Los textos están en scripts/i18n/*.mjs → landings.
  // img = foto de cabecera · rooms = habitaciones que se recomiendan · icons = íconos de las tres tarjetas.
  landings: [
    { id: 'terminal', img: 'hero-armenia',     rooms: ['escudero', 'caballero'], icons: ['clock', 'bus', 'pin'] },
    { id: 'airport',  img: 'place-plaza',      rooms: ['escudero', 'caballero'], icons: ['plane', 'whatsapp', 'globe'] },
    { id: 'cafepark', img: 'place-parquecafe', rooms: ['hermandad', 'mesa'],     icons: ['calendar', 'clock', 'compass'] },
    { id: 'salento',  img: 'hero-cocora',      rooms: ['caballero', 'hermandad'], icons: ['bus', 'car', 'compass'] },
    { id: 'families', img: 'room-mesa',        rooms: ['hermandad', 'mesa'],     icons: ['money', 'shield', 'users'] },
    { id: 'business', img: 'room-detalle',     rooms: ['escudero', 'caballero'], icons: ['invoice', 'wifi', 'calendar'] },
  ],

  // Reseñas REALES de huéspedes (nunca inventadas). Mientras la lista esté vacía, la sección no se muestra.
  // Ejemplo: { name: 'Laura G.', text: 'Muy limpio y central…', source: 'Google', date: '2027-01', lang: 'es' }
  reviews: [],

  languages: ['es', 'en', 'fr', 'de', 'pt'],
  defaultLang: 'es',
  xDefault: 'en',
};

// Datos del cliente Exilus — fuente única de verdad
// Actualizar este archivo cuando el cliente confirme cambios

/* WhatsApp: todo mensaje que sale de la web termina en "(vi su web)" para
   contar en el chat qué consultas trae la web (reporte SEO mensual, Ivo
   06-nov-2026). En /servicios/[slug] se suma el servicio, como en HPF. */
const WA_NUMERO = "51961430480";
const WA_SALUDO = "Hola Dr. Salazar, quiero agendar una consulta";
const WA_MOTIVO_POR_SERVICIO: Readonly<Record<string, string>> = {
  "cirugia-bariatrica": "sobre cirugía bariátrica",
  "manejo-obesidad": "sobre el manejo de la obesidad",
  "cirugia-laparoscopica": "sobre cirugía laparoscópica",
};

/** Link de WhatsApp con el mensaje prellenado; con slug de servicio suma el motivo. */
export function waLink(servicioSlug?: string): string {
  const motivo = servicioSlug ? WA_MOTIVO_POR_SERVICIO[servicioSlug] : undefined;
  const texto = `${WA_SALUDO}${motivo ? ` ${motivo}` : ""} (vi su web)`;
  // Paréntesis codificados: el link también vive dentro de markdown [texto](url).
  const q = encodeURIComponent(texto).replace(/\(/g, "%28").replace(/\)/g, "%29");
  return `https://wa.me/${WA_NUMERO}?text=${q}`;
}

/** Igual que waLink, a partir de la ruta (/servicios/<slug>). */
export function waLinkDeRuta(pathname?: string | null): string {
  const m = (pathname ?? "").match(/^\/servicios\/([^/]+)/);
  return waLink(m?.[1]);
}

export const CLIENT = {
  name: "Exilus",
  fullName: "Exilus — Cirugía Bariátrica",
  doctor: "Dr. Víctor Augusto Salazar Tantaleán",
  doctorRole: "Cirujano Bariatra y Laparoscopista · Director Médico",
  phone: "+51 961 430 480",
  whatsapp: waLink(),
  email: "draugustosalazar@gmail.com",
  address: "Calle Las Hortensias 455, Of. 205, Urb. California — Clínica Sanna Sánchez Ferrer, Trujillo",
  city: "Trujillo, Perú",
  booking: "https://link.zolutium.com/widget/booking/FXaMnbH4YeUBA4p1iZ1n",
  social: {
    instagram: "https://www.instagram.com/exilus.pe",
    facebook: "https://www.facebook.com/share/1AkrG21Ddq/",
    tiktok: "https://www.tiktok.com/@draugustosalazar",
  },
} as const;

export type ClientData = typeof CLIENT;

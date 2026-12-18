export const brandAssets = {
  /** Isotipo circular con aro azul marino y S blanca. */
  isotipoSrc: "/assets/brand/isotipo.png",
  /**
   * El archivo recibido es vertical. Esta versión lo presenta en horizontal,
   * con el símbolo a la izquierda y el nombre a la derecha, sin rehacer las letras.
   */
  horizontalLogoSrc: "/assets/brand/logo-largo.svg",
};

export const sealText = "Desde la Central de Abasto de la Ciudad de México";

export const promoPhrases = [
  "Tu mejor opción para surtir tu tiendita",
  "Los mejores precios para mayoristas",
] as const;

export const nav = [
  { href: "#marcas", label: "Nuestras marcas" },
  { href: "#puntos-de-venta", label: "Puntos de venta" },
  { href: "#nosotros", label: "Sobre nosotros" },
  { href: "#preguntas", label: "Preguntas frecuentes" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const about = {
  title: "Mucho más que una tienda de dulces",
  photoSrc: "/assets/about/tienda.webp",
  photoAlt: "Fachada de Surtidulces en Central Confitera, con el letrero iluminado y la tienda abierta.",
};

export const values = [
  {
    id: "presencia",
    kicker: "Nuestra presencia",
    title: "Estamos en la Central",
    text: "Nuestra tienda forma parte del movimiento comercial de la Central de Abasto de la Ciudad de México.",
    icon: "pin",
  },
  {
    id: "esencia",
    kicker: "Nuestra esencia",
    title: "Un negocio lleno de vida",
    text: "Pasillos, estantes, mercancía y el movimiento cotidiano de quienes visitan la Central. Eso también es Surtidulces.",
    icon: "store",
  },
  {
    id: "visita",
    kicker: "Conócenos",
    title: "Ven a visitarnos",
    text: "Te invitamos a conocer nuestras instalaciones y descubrir personalmente el espacio donde trabajamos todos los días.",
    icon: "door",
  },
] as const;

export type SocialId = "instagram" | "facebook" | "tiktok";

export type SocialChannel = {
  id: SocialId;
  label: string;
  href: string | null;
};

export const contact = {
  phoneDisplay: "55 5600 7337",
  phoneHref: "tel:+525556007337",
  whatsappDisplay: "+52 1 55 6625 0956",
  /** Dígitos internacionales, sin signos, para armar https://wa.me/ */
  whatsappDigits: "5215566250956",
  email: "contacto@surtidulces.com",
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/surtidulces?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Surtidulces" },
  ] satisfies SocialChannel[],
};

/**
 * Referencia geográfica pública de la Central de Abasto.
 * No es la dirección de un local de Surtidulces.
 * Fuente: https://www.wikidata.org/wiki/Q5062089
 */
export const marketReference = {
  lat: 19.373908,
  lng: -99.088439,
  zoom: 15,
  label:
    "Central de Abasto de la Ciudad de México. Referencia pública del mercado, no es el local de Surtidulces.",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=19.373908,-99.088439",
};

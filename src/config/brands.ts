export type Brand = {
  id: string;
  name: string;
  /** Ruta pública del logotipo circular. */
  logoSrc: string;
  /** Color de la marca, usado como fondo pastel de la sección. */
  surface: string;
  /** Foto de la sección cuando esta marca está al centro. Si no hay, se usa el pastel. */
  backdropSrc?: string;
};

/**
 * Orden de aparición: la primera queda al centro al abrir la sección
 * y el avance automático sigue esta lista.
 */
export const brands: Brand[] = [
  { id: "sabritas", name: "Sabritas", logoSrc: "/assets/brands/sabritas.webp", surface: "#f0d000", backdropSrc: "/assets/brands/sabritas-fondo.webp" },
  { id: "ricolino", name: "Ricolino", logoSrc: "/assets/brands/ricolino.webp", surface: "#0070c0", backdropSrc: "/assets/brands/ricolino-fondo.webp" },
  { id: "barcel", name: "Barcel", logoSrc: "/assets/brands/barcel.webp", surface: "#f01020", backdropSrc: "/assets/brands/barcel-fondo.webp" },
  { id: "de-la-rosa", name: "De la Rosa", logoSrc: "/assets/brands/de-la-rosa.webp", surface: "#f0f000", backdropSrc: "/assets/brands/de-la-rosa-fondo.webp" },
  { id: "gamesa", name: "Gamesa", logoSrc: "/assets/brands/gamesa.webp", surface: "#001060", backdropSrc: "/assets/brands/gamesa-fondo.webp" },
  { id: "marinela", name: "Marinela", logoSrc: "/assets/brands/marinela.webp", surface: "#004090", backdropSrc: "/assets/brands/marinela-fondo.webp" },
  { id: "kinder", name: "Kinder", logoSrc: "/assets/brands/kinder.webp", surface: "#e04020", backdropSrc: "/assets/brands/kinder-fondo.webp" },
  { id: "hersheys", name: "Hershey's", logoSrc: "/assets/brands/hersheys.webp", surface: "#401010", backdropSrc: "/assets/brands/hersheys-fondo.webp" },
  { id: "sonrics", name: "Sonric's", logoSrc: "/assets/brands/sonrics.webp", surface: "#e000b0", backdropSrc: "/assets/brands/sonrics-fondo.webp" },
  { id: "oreo", name: "Oreo", logoSrc: "/assets/brands/oreo.webp", surface: "#0020a0", backdropSrc: "/assets/brands/oreo-fondo.webp" },
  { id: "mms", name: "M&M's", logoSrc: "/assets/brands/mms.webp", surface: "#f0c010", backdropSrc: "/assets/brands/mms-fondo.webp" },
  { id: "ferrero-rocher", name: "Ferrero Rocher", logoSrc: "/assets/brands/ferrero-rocher.webp", surface: "#402000", backdropSrc: "/assets/brands/ferrero-rocher-fondo.webp" },
  { id: "nestle", name: "Nestlé", logoSrc: "/assets/brands/nestle.webp", surface: "#f00010", backdropSrc: "/assets/brands/nestle-fondo.webp" },
  { id: "lucas", name: "Lucas", logoSrc: "/assets/brands/lucas.webp", surface: "#903090", backdropSrc: "/assets/brands/lucas-fondo.webp" },
  { id: "bimbo", name: "Bimbo", logoSrc: "/assets/brands/bimbo.webp", surface: "#0060b0", backdropSrc: "/assets/brands/bimbo-fondo.webp" },
  { id: "vero", name: "Vero", logoSrc: "/assets/brands/vero.webp", surface: "#f0d000", backdropSrc: "/assets/brands/vero-fondo.webp" },
  { id: "kitkat", name: "KitKat", logoSrc: "/assets/brands/kitkat.webp", surface: "#d02020", backdropSrc: "/assets/brands/kitkat-fondo.webp" },
  { id: "trident", name: "Trident", logoSrc: "/assets/brands/trident.webp", surface: "#1090e0", backdropSrc: "/assets/brands/trident-fondo.webp" },
  { id: "carlos-v", name: "Carlos V", logoSrc: "/assets/brands/carlos-v.webp", surface: "#e03020", backdropSrc: "/assets/brands/carlos-v-fondo.webp" },
  { id: "turin", name: "Turín", logoSrc: "/assets/brands/turin.webp", surface: "#e0b090", backdropSrc: "/assets/brands/turin-fondo.webp" },
  { id: "halls", name: "Halls", logoSrc: "/assets/brands/halls.webp", surface: "#1d4ed8", backdropSrc: "/assets/brands/halls-fondo.webp" },
  { id: "pelon-pelo-rico", name: "Pelón Pelo Rico", logoSrc: "/assets/brands/pelon-pelo-rico.webp", surface: "#00b020", backdropSrc: "/assets/brands/pelon-pelo-rico-fondo.webp" },
  { id: "maruchan", name: "Maruchan", logoSrc: "/assets/brands/maruchan.webp", surface: "#d07020", backdropSrc: "/assets/brands/maruchan-fondo.webp" },
  { id: "lucky-gummys", name: "Lucky Gummys", logoSrc: "/assets/brands/lucky-gummys.webp", surface: "#5070b0", backdropSrc: "/assets/brands/lucky-gummys-fondo.webp" },
];

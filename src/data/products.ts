export type ProductRole = "protagonist" | "secondary";

export type SampleProduct = {
  id: string;
  name: string;
  brand: string;
  /**
   * Fotografía autorizada en public/assets/products/.
   * Null hasta que el archivo exista. No se inventan empaques.
   */
  image: string | null;
  role: ProductRole;
  /** Color de la franja del placeholder. No representa el color oficial de la marca. */
  accent: string;
  /** Posición final dentro del marco del hero, escritorio. */
  x: string;
  y: string;
};

/**
 * Muestra de la campaña. Los protagonistas ocupan más espacio;
 * el resto acompaña. El orden de esta lista no es un ranking.
 */
export const sampleProducts: SampleProduct[] = [
  {
    id: "bubu-lubu-mini",
    name: "Ricolino Bubu Lubu Mini",
    brand: "Ricolino",
    image: "/assets/products/bubu-lubu.webp",
    role: "protagonist",
    accent: "#eb5048",
    x: "2%",
    y: "40%",
  },
  {
    id: "mazapan-de-la-rosa",
    name: "Mazapán De la Rosa",
    brand: "De la Rosa",
    image: "/assets/products/mazapan.webp",
    role: "protagonist",
    accent: "#f5c84b",
    x: "74%",
    y: "16%",
  },
  {
    id: "ferrero-rocher",
    name: "Ferrero Rocher",
    brand: "Ferrero",
    image: "/assets/products/ferrero.webp",
    role: "protagonist",
    accent: "#0d174f",
    x: "8%",
    y: "68%",
  },
  {
    id: "kinder-sorpresa",
    name: "Kinder Sorpresa",
    brand: "Kinder",
    image: "/assets/products/kinder.webp",
    role: "protagonist",
    accent: "#3f89c8",
    x: "76%",
    y: "46%",
  },
  {
    id: "tutsi-bota",
    name: "Tutsi Bota navideña",
    brand: "Tutsi",
    image: "/assets/products/tutsibota.webp",
    role: "protagonist",
    accent: "#c5362f",
    x: "54%",
    y: "72%",
  },
  {
    id: "kranky",
    name: "Ricolino Kranky",
    brand: "Ricolino",
    image: "/assets/products/kranky.webp",
    role: "secondary",
    accent: "#3f89c8",
    x: "28%",
    y: "14%",
  },
  {
    id: "panditas",
    name: "Ricolino Panditas",
    brand: "Ricolino",
    image: "/assets/products/panditas.webp",
    role: "secondary",
    accent: "#eb5048",
    x: "6%",
    y: "8%",
  },
  {
    id: "barcel-chips",
    name: "Barcel Chips",
    brand: "Barcel",
    image: "/assets/products/chips.webp",
    role: "secondary",
    accent: "#f5c84b",
    x: "22%",
    y: "54%",
  },
  {
    id: "cheetos-torciditos",
    name: "Cheetos Torciditos",
    brand: "Cheetos",
    image: "/assets/products/cheetos.webp",
    role: "secondary",
    accent: "#0d174f",
    x: "40%",
    y: "12%",
  },
  {
    id: "lucas-muecas",
    name: "Lucas Muecas",
    brand: "Lucas",
    image: "/assets/products/lucas.webp",
    role: "secondary",
    accent: "#3f89c8",
    x: "50%",
    y: "6%",
  },
  {
    id: "trident-freshmint",
    name: "Trident Freshmint",
    brand: "Trident",
    image: "/assets/products/trident.webp",
    role: "secondary",
    accent: "#eb5048",
    x: "34%",
    y: "76%",
  },
];

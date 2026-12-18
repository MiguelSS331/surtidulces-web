export type StarProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  details: string[];
};

const photo = (id: string) => `${import.meta.env.BASE_URL}assets/products/${id}.webp`;

export const starProducts: StarProduct[] = [
  {
    id: "frutitas",
    name: "Lucky Gummys Frutitas",
    price: 79,
    image: photo("frutitas"),
    details: [
      "Presentación de 1 kg.",
      "Gomitas de grenetina con sabores frutales.",
      "Envasado.",
      "Libre de gluten: no.",
    ],
  },
  {
    id: "diversion",
    name: "Ricolino Diversión",
    price: 253,
    image: photo("diversion"),
    details: [
      "Paquete de 1.38 kg con 110 piezas.",
      "Surtido de dulces: Bubulubu, Kranky, Panditas y más.",
      "Libre de gluten: no.",
      "Precio por kilo: $183.33.",
    ],
  },
  {
    id: "manguitos",
    name: "Lucky Gummys Manguitos",
    price: 80,
    image: photo("manguitos"),
    details: [
      "Presentación de 1 kg.",
      "Gomitas de mango enchiladas.",
      "Precio por kilo: $80.",
    ],
  },
  {
    id: "duvalin",
    name: "Duvalín Tri Sabor",
    price: 130,
    image: photo("duvalin"),
    details: [
      "Caja de 270 g con 18 piezas.",
      "Natilla de avellana, fresa y vainilla.",
      "Libre de gluten: no.",
    ],
  },
  {
    id: "mazapan",
    name: "Mazapán de la Rosa sin azúcar",
    price: 69,
    image: photo("mazapan"),
    details: [
      "18 piezas de 21 g.",
      "Mazapán de cacahuate endulzado con Splenda.",
      "Libre de gluten: no.",
    ],
  },
  {
    id: "aciduladito",
    name: "Aciduladito con chile",
    price: 55.85,
    image: photo("aciduladito"),
    details: [
      "De la Rosa. Bolsa de 100 piezas de 5 g.",
      "Caramelo suave aciduladito con chile.",
      "Peso del paquete: 500 g.",
      "Libre de gluten: no.",
    ],
  },
  {
    id: "pulparindo",
    name: "Pulparindo enchilado",
    price: 52.5,
    image: photo("pulparindo"),
    details: [
      "De la Rosa. Paquete de 20 piezas de 14 g.",
      "Tamarindo natural con sabor ácido y picante.",
      "Peso del paquete: 280 g.",
      "Libre de gluten: sí.",
    ],
  },
  {
    id: "payaso",
    name: "Paleta Payaso Mini",
    price: 124,
    image: photo("payaso"),
    details: [
      "Ricolino. Caja con 15 paletas.",
      "Malvavisco con cobertura sabor chocolate y gomitas.",
      "Contenido neto: 375 g.",
    ],
  },
  {
    id: "ferrero-4",
    name: "Ferrero Rocher 4 piezas",
    price: 80.64,
    image: photo("ferrero-4"),
    details: [
      "Caja de 50 g con 4 piezas.",
      "Chocolate con leche y trozos de avellana.",
      "Cada pieza va envuelta en papel dorado.",
    ],
  },
  {
    id: "ferrero-16",
    name: "Ferrero Rocher 16 piezas",
    price: 200,
    image: photo("ferrero-16"),
    details: [
      "Estuche de 200 g con 16 piezas.",
      "Chocolate con avellana.",
    ],
  },
  {
    id: "ferrero-24",
    name: "Ferrero Rocher T24",
    price: 363,
    image: photo("ferrero-24"),
    details: [
      "Caja de 300 g con 24 piezas.",
      "Chocolate con galleta y trocitos de avellana.",
      "Relleno cremoso con avellana entera.",
    ],
  },
];

export function formatPrice(value: number) {
  const cents = Math.round(value * 100) % 100;
  return value.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: cents === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

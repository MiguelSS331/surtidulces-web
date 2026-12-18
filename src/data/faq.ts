export type FaqItem = {
  id: string;
  question: string;
  answer: string[];
};

export const faq: FaqItem[] = [
  {
    id: "mayoreo",
    question: "¿Dónde puedo conseguir precios de mayoreo?",
    answer: [
      "Los precios de mayoreo se manejan directamente en nuestras tiendas físicas de la Central de Abasto de la Ciudad de México. Ahí puedes conocer nuestras presentaciones, consultar precios en piso y encontrar opciones para surtir tu negocio.",
    ],
  },
  {
    id: "canales",
    question: "¿Cuál es la diferencia entre comprar en tienda y por Mercado Libre?",
    answer: [
      "En nuestras tiendas físicas atendemos compras de mayoreo para negocios, dulcerías, misceláneas y comerciantes.",
      "Por otro lado, nuestro canal de Mercado Libre está pensado para compras por menudeo. Los precios, las condiciones de compra y las opciones de entrega pueden ser diferentes.",
    ],
  },
  {
    id: "cajas",
    question: "¿Puedo comprar productos por caja o en grandes cantidades?",
    answer: [
      "Si necesitas mercancía para tu tienda o negocio, puedes preguntar por las presentaciones disponibles para mayoreo, incluyendo cajas y paquetes cuando corresponda.",
      "Las cantidades y condiciones dependen de cada producto, por lo que te recomendamos consultarlas directamente con nuestro equipo.",
    ],
  },
  {
    id: "marcas",
    question: "¿Qué marcas y tipos de productos puedo encontrar?",
    answer: [
      "En Surtidulces encontrarás una amplia variedad de dulces, chocolates, chicles, galletas y botanas de marcas conocidas como Sabritas, Ricolino, De la Rosa, Barcel, Gamesa, Marinela, Kinder, Hershey's y muchas más.",
      "Nuestro surtido puede variar, así que consulta la disponibilidad de la marca o presentación que necesitas.",
    ],
  },
  {
    id: "precios",
    question: "¿Puedo consultar precios y disponibilidad antes de visitar la tienda?",
    answer: [
      "¡Claro! Puedes comunicarte con nosotros por WhatsApp para preguntar por productos, presentaciones y precios disponibles.",
      "Si ya tienes una lista de mercancía para resurtir tu negocio, compártela con nuestro equipo para que pueda orientarte. La información se confirma al momento de la consulta y no implica compromiso de compra.",
    ],
  },
  {
    id: "envios",
    question: "¿Hacen envíos a otros estados de México?",
    answer: [
      "Puedes comprar productos por menudeo a través de nuestro canal de Mercado Libre, que cuenta con opciones de envío a distintas regiones del país.",
      "La disponibilidad, el costo y el tiempo de entrega dependen de cada publicación y del domicilio de destino. Podrás consultar estos detalles directamente en Mercado Libre antes de comprar.",
    ],
  },
  {
    id: "disponibilidad",
    question: "¿Los productos que aparecen en la página están disponibles en tienda?",
    answer: [
      "Nuestra página presenta las marcas y líneas de productos que manejamos, pero no funciona como un inventario en tiempo real.",
      "Si buscas un producto específico, te recomendamos consultar su disponibilidad antes de acudir a nuestras instalaciones.",
    ],
  },
  {
    id: "ubicacion",
    question: "¿Dónde están ubicadas sus tiendas y cómo puedo llegar?",
    answer: [
      "Nos encontramos en la Central de Abasto de la Ciudad de México.",
      "En nuestra sección de sucursales puedes consultar las ubicaciones y abrir las indicaciones de Google Maps para llegar directamente.",
    ],
  },
  {
    id: "menudeo",
    question: "¿Necesito comprar por mayoreo para adquirir productos?",
    answer: [
      "No necesariamente. Si buscas comprar por menudeo, puedes hacerlo mediante nuestras publicaciones en Mercado Libre.",
      "Para compras de mayoreo y consultas sobre precios en piso, te recomendamos acudir a nuestras tiendas físicas.",
    ],
  },
];

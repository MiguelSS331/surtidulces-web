# Surtidulces

Prototipo informativo de Surtidulces, distribuidora en la Central de Abasto de la Ciudad de México. La interfaz usa la paleta y el logotipo reales: rojo, azul marino y la S circular. La tipografía de interfaz es Nunito, redondeada como el wordmark.

Esta entrega es una demostración. No incluye tienda, carrito, pagos, autenticación ni conexión con Mercado Libre.

## Cómo correrlo

```bash
npm install
npm run dev
```

El sitio queda en [http://127.0.0.1:42710](http://127.0.0.1:42710).

```bash
npm run build
npm run lint
npm run preview
```

## Qué incluye

- Banda promocional en bucle, con pausa al pasar el cursor o enfocar.
- Encabezado fijo, anclas y menú de hamburguesa.
- Banner de Navidad: el fondo de la posada y la piñata se abren con el scroll. Los empaques salen de la piñata.
- Once productos de muestra. Si falta la fotografía, se muestra un placeholder y no se inventa el empaque.
- Carrusel de marcas con Glide.js. Sin logotipo oficial, la tarjeta usa el nombre.
- Banner de mayoreo con cambio de ilustración cada 3.5 segundos y transición ligada al scroll.
- Quiénes somos, valores, preguntas frecuentes, destinos y puntos de venta.
- Mapas con Leaflet y OpenStreetMap.
- Contacto leído desde configuración. El formulario de esta versión no envía datos.

`prefers-reduced-motion` deja el carrusel sin autoplay y el banner de mayoreo sin la transición de scroll.

## Dónde vive el contenido

| Qué | Archivo |
| --- | --- |
| Textos, navegación, contacto, referencia del mercado | `src/config/site.ts` |
| Marcas | `src/config/brands.ts` |
| Campaña activa y sello | `src/config/campaigns.ts` |
| Sucursales | `src/config/locations.ts` |
| Productos de muestra | `src/data/products.ts` |
| Destinos comerciales | `src/data/destinations.ts` |
| Preguntas frecuentes | `src/data/faq.ts` |
| Colores y tipografía | `src/styles/tokens.css` |

La página de inicio está en `src/pages/HomePage.tsx`. Una ruta `/tienda` puede montarse después sin rehacer estas secciones. Los productos ya están separados de la vista.

## Recursos pendientes

El logotipo largo llegó como PNG vertical de baja resolución. En el encabezado se muestra en horizontal, con el símbolo a la izquierda y el nombre original a la derecha. Las letras no se redibujaron. Un SVG más nítido puede sustituir `public/assets/brand/logo-horizontal.png`.

1. **Fotografías de producto** en `public/assets/products/`. Asignar la ruta en `image` dentro de `src/data/products.ts`:
   - `bubu-lubu-mini`
   - `kranky`
   - `mazapan-de-la-rosa`
   - `panditas`
   - `barcel-chips`
   - `cheetos-torciditos`
   - `tutsi-bota`
   - `ferrero-rocher`
   - `kinder-sorpresa`
   - `lucas-muecas`
   - `trident-freshmint`
2. **Logotipos de marca** en el orden editorial de `src/config/brands.ts`. Asignar `logoSrc`. Ese orden no es un ranking de ventas.
3. **Fotografías autorizadas de la Central de Abasto** para el banner de mayoreo. Hoy son ilustraciones de referencia.
4. **Sucursal confirmada:** dirección, horario, teléfono, foto y coordenadas en `src/config/locations.ts`. Sin eso, el botón de ruta abre la Central de Abasto como referencia pública del mercado (Wikidata Q5062089), no un local de Surtidulces.
5. **Destinos de reparto** en `src/data/destinations.ts`. La lista está vacía a propósito.
6. **Teléfono, WhatsApp, correo y redes** en `contact` dentro de `src/config/site.ts`.
7. **Sello.** El texto visible es «Desde la Central de Abasto de la Ciudad de México». La frase «Top proveedor…» está en `campaignConfig.pendingSeal` y no se muestra: todavía no está verificada.
8. **Texto de Quiénes somos y el subtítulo de mayoreo**, marcados como pendientes de validación. No hay año de fundación, fundadores, sucursales, volúmenes ni premios.

No se afirman precios, mínimos de compra, descuentos ni cobertura.

## Campañas

El banner de inicio está en `src/components/hero/PosadaHero.tsx`. Usa `public/assets/hero/posada-fondo.webp`, el isotipo en el centro de la piñata y las fotografías de `public/assets/products/`. El scroll abre las solapas inferiores y reparte los productos. Con movimiento reducido, la piñata aparece ya abierta.

## Notas técnicas

- React, TypeScript estricto, Vite.
- GSAP y ScrollTrigger en el banner de mayoreo. Se revierten al desmontar.
- Glide.js en el carrusel. Se destruye al desmontar y se pausa con el cursor o el foco.
- Leaflet se crea y se elimina en el efecto del mapa. El zoom con la rueda está desactivado para no atrapar el scroll.
- El sitio lleva `noindex` mientras sea prototipo.

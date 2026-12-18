import { baseStyle, loadMapLibre } from "../../lib/baseMap.ts";
import { useEffect, useRef, useState } from "react";
import { destinations } from "../../data/destinations.ts";
import { marketReference } from "../../config/site.ts";
import styles from "./Destinations.module.css";

const maxOrders = Math.max(...destinations.map(d => d.orders));
const shop = "https://www.mercadolibre.com.mx/pagina/sociedadconfitera1570?client=recoview-selleritems&category_id=MLM185698&item_id=MLM778689598&seller_id=268057679&recos_listing=true#origin=vpp";

function ShippingMap() {
  const container = useRef<HTMLDivElement>(null);
  const overlay = useRef<SVGSVGElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = container.current!;
    const svg = overlay.current!;
    let disposed = false;
    let cleanup = () => {};
    async function start() {
      const { Map, NavigationControl } = await loadMapLibre();
      if (disposed) return;
      const map = new Map({
        container: host, style: baseStyle,
        bounds: [[-117.2,14.4],[-86.5,32.8]],
        fitBoundsOptions: { padding: 26 },
        scrollZoom: false, dragRotate: false, pitchWithRotate: false,
        maxPitch: 0, renderWorldCopies: false
      });
      map.addControl(new NavigationControl({showCompass:false}), "top-right");
      const groups = Array.from(svg.querySelectorAll("g"));
      function draw() {
        const a = map.project(marketReference);
        groups.forEach((group,i) => {
          const b = map.project(destinations[i]);
          const dx = b.x-a.x, dy = b.y-a.y;
          const bend = dx < 0 ? -0.22 : 0.22;
          const cx = (a.x+b.x)/2 + dy*bend;
          const cy = (a.y+b.y)/2 - dx*bend;
          group.querySelectorAll("path").forEach(path =>
            path.setAttribute("d", `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`));
          group.querySelector("circle")!.setAttribute("transform", `translate(${b.x} ${b.y})`);
        });
        svg.lastElementChild!.setAttribute("transform", `translate(${a.x} ${a.y})`);
      }
      map.on("move", draw);
      map.on("resize", draw);
      const resize = new ResizeObserver(() => {
        map.resize();
        map.fitBounds([[-117.2,14.4],[-86.5,32.8]], {padding:26,animate:false});
        draw();
      });
      resize.observe(host);
      map.once("load", () => {
        draw();
        const reveal = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            svg.classList.add(styles.visible);
            reveal.disconnect();
          }
        }, {threshold:0.15});
        reveal.observe(host);
        map.once("remove", () => reveal.disconnect());
      });
      cleanup = () => { resize.disconnect(); map.remove(); };
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      start().catch(() => { if (!disposed) setFailed(true); });
    }, {rootMargin:"500px"});
    observer.observe(host);
    return () => { disposed = true; observer.disconnect(); cleanup(); };
  }, []);

  return <div className={styles.map} role="region" aria-label="Envíos desde la Central de Abasto a las 32 entidades de México">
    <div ref={container} className={styles.base} />
    {failed && <p>No se pudo cargar el mapa.</p>}
    <svg ref={overlay} className={styles.routes} aria-hidden="true">
      {destinations.map(({state,orders},i) => {
        const width = 1 + 7 * Math.sqrt(orders/maxOrders);
        const delay = i*18;
        return <g key={state}>
          <path pathLength="1" strokeWidth={width} style={{animationDelay:delay+"ms"}}/>
          <path stroke="transparent" strokeWidth={Math.max(8,width)} />
          <circle r={2.5+width/3} style={{animationDelay:delay+1100+"ms"}}/>
          <title>{state}</title>
        </g>;
      })}
      <circle r="4" fill="#0d174f" stroke="white" strokeWidth="1.5"/>
    </svg>
  </div>;
}

export function Destinations() {
  return <section id="destinos" className={`section ${styles.section}`}>
    <div className="wrap">
      <p className="eyebrow">Compra en línea</p>
      <div className={styles.heading}>
        <h2 className="section-title">De la Central de Abasto a todo México</h2>
        <a className={styles.buy} href={shop} target="_blank" rel="noopener noreferrer">
          Comprar en Mercado Libre
          <img src="/mercado-libre@2x.png" alt="" width="36" />
        </a>
      </div>
      <p className="lede">Tus dulces, chocolates y botanas favoritas también están disponibles <strong>por menudeo en Mercado Libre</strong>, con opciones de envío a gran parte del país.</p>
      <p className={styles.tag}>Compra online · Exclusivamente menudeo</p>
      <ShippingMap />
      <div className={styles.info}>
        <div>
          <h3>Compra desde donde estés</h3>
          <p>Elige tus productos y realiza tu compra directamente en <strong>Mercado Libre</strong>, donde podrás consultar la disponibilidad, el costo de envío y las opciones de entrega para tu ubicación.</p>
        </div>
        <p><strong>¿Buscas precios de mayoreo?</strong> Te esperamos en nuestra tienda física en la Central de Abasto.</p>
      </div>
    </div>
  </section>;
}

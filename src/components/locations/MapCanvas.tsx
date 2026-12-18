import { useEffect, useEffectEvent, useRef, useState } from "react";
import { locations } from "../../config/locations.ts";
import { baseStyle, loadMapLibre } from "../../lib/baseMap.ts";
import styles from "./MapCanvas.module.css";

type Props = { active: number; onSelect: (index: number) => void };

export function MapCanvas({active, onSelect}: Props) {
  const container = useRef<HTMLDivElement>(null);
  const highlight = useRef<(index: number) => void>(() => {});
  const [problem, setProblem] = useState(false);
  const select = useEffectEvent((index: number) => onSelect(index));
  const sync = useEffectEvent(() => highlight.current(active));

  useEffect(() => { highlight.current(active); }, [active]);

  useEffect(() => {
    const host = container.current!;
    let disposed = false;
    let cleanup = () => {};
    async function start() {
      const { Map, Marker, NavigationControl } = await loadMapLibre();
      if (disposed) return;
      const center: [number, number] = [-99.09084, 19.3769];
      const map = new Map({
        container:host, style:baseStyle, center, zoom:14.5,
        scrollZoom:false, dragRotate:false
      });
      map.addControl(new NavigationControl({showCompass:false}));
      const pins = locations.map(({lng,lat,name,label}, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = styles.pin;
        button.dataset.branch = label;
        const badge = document.createElement("span");
        badge.textContent = label;
        button.append(badge);
        button.setAttribute("aria-label", name);
        button.onclick = () => select(index);
        new Marker({element:button,anchor:"center"}).setLngLat([lng,lat]).addTo(map);
        return button;
      });
      highlight.current = index => {
        pins.forEach((pin,i) => pin.setAttribute("aria-pressed", String(i === index)));
        const point = map.project(locations[index]);
        if (point.x < 65 || point.x > host.clientWidth - 65 || point.y < 55 || point.y > host.clientHeight - 55) {
          map.easeTo({center, zoom:14.5, duration:400});
        }
      };
      sync();
      const resize = new ResizeObserver(() => {
        map.resize();
        sync();
      });
      resize.observe(host);
      cleanup = () => { resize.disconnect(); highlight.current = () => {}; map.remove(); };
      map.on("error", () => { if (!map.isStyleLoaded()) setProblem(true); });
      map.on("idle", () => setProblem(false));
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      start().catch(() => { if (!disposed) setProblem(true); });
    }, {rootMargin:"500px"});
    observer.observe(host);
    return () => { disposed = true; observer.disconnect(); cleanup(); };
  }, []);

  return (
    <div>
      <div className={styles.wrap}>
        <div ref={container} className={styles.map} role="region" aria-label="Sucursales en la Central de Abasto de Ciudad de México" />
        {problem && <p className={styles.overlay} role="status">No se pudo cargar el mapa. Usa el enlace de tu sucursal para abrir Google Maps.</p>}
      </div>
      <p className={styles.caption}>Las ubicaciones son aproximadas. Selecciona un marcador para ver la sucursal.</p>
    </div>
  );
}

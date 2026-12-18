import { useState } from "react";
import { ArrowLeft, ArrowRight, Navigation, Phone } from "lucide-react";
import { locations } from "../../config/locations.ts";
import { MapCanvas } from "./MapCanvas.tsx";
import styles from "./Locations.module.css";

export function Locations() {
  const [{ active, previous, direction }, setDeck] = useState({ active: 0, previous: -1, direction: 1 });
  const count = locations.length;
  function change(step: number) {
    setDeck(({ active }) => ({
      previous: active,
      active: (active + step + count) % count,
      direction: step,
    }));
  }

  return (
    <section id="puntos-de-venta" className="section">
      <div className="wrap">
        <p className="eyebrow">Sucursales</p>
        <h2 className="section-title">Visítanos en la Central de Abasto</h2>
        <p className="lede">Elige una sucursal para consultar existencias por teléfono o abrir la ruta en Google Maps.</p>
        <div className={styles.layout}>
          <div className={styles.carousel} role="group" aria-label="Sucursales" aria-roledescription="carrusel"
            onKeyDown={event => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                event.currentTarget.querySelector<HTMLButtonElement>(
                  event.key === "ArrowLeft" ? "button:first-of-type" : "button:last-of-type"
                )?.focus({ preventScroll: true });
                change(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}>
            <div className={styles.deck} data-direction={direction}>
              {locations.map(({id, name, unit, address, phone, directions, focus}, index) => {
                const depth = (index - active + count) % count;
                const destination = encodeURIComponent(directions);
                return (
                  <article key={id} className={styles.card} data-depth={depth}
                    data-leaving={index === previous} inert={depth !== 0}>
                    <div className={styles.photo}>
                      <img src={`/assets/sucursales/${id}.jpg`} alt={`Fachada de ${name}`} loading="lazy"
                        style={{objectPosition: `center ${focus}%`}} />
                    </div>
                    <div className={styles.body}>
                      <h3>{name}</h3>
                      <strong>{unit}</strong>
                      <p>{address}</p>
                      <a className={styles.phone} href={`tel:+52${phone.replaceAll(" ", "")}`}>
                        <Phone size={17} aria-hidden="true" /> {phone}
                      </a>
                      <a className="btn btn-red" href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`}
                        target="_blank" rel="noopener noreferrer" aria-label={`Cómo llegar a ${name} en Google Maps`}>
                        <Navigation size={17} aria-hidden="true" /> Cómo llegar
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className={styles.controls}>
              <button type="button" aria-label="Sucursal anterior" onClick={() => change(-1)}>
                <ArrowLeft aria-hidden="true" size={22} />
              </button>
              <span aria-live="polite" aria-atomic="true">
                <span className="sr-only">{locations[active].name}, sucursal </span>
                {active + 1} de {count}
              </span>
              <button type="button" aria-label="Sucursal siguiente" onClick={() => change(1)}>
                <ArrowRight aria-hidden="true" size={22} />
              </button>
            </div>
          </div>
          <MapCanvas active={active} onSelect={index => {
            if (index !== active) change(index - active);
          }} />
        </div>
      </div>
    </section>
  );
}

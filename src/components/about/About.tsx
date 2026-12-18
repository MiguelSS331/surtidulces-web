import { DoorOpen, MapPin, Store } from "lucide-react";
import { about, values } from "../../config/site.ts";
import styles from "./About.module.css";

const icons = {
  pin: MapPin,
  store: Store,
  door: DoorOpen,
} as const;

export function About() {
  return (
    <section id="nosotros" className="section">
      <div className="wrap">
        <p className="eyebrow">Quiénes somos</p>
        <h2 className="section-title">{about.title}</h2>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className="lede">
              En medio del movimiento de la <strong>Central de Abasto de la Ciudad de México</strong>,
              encontrarás Surtidulces: un negocio con puertas abiertas, pasillos llenos de color y un
              equipo que forma parte del comercio de todos los días.
            </p>
            <p className="lede">
              Somos una empresa dedicada a la distribución mayorista de dulces y confitería, con
              presencia física en uno de los centros comerciales más importantes de la ciudad.
            </p>
            <p className={styles.emphasis}>
              Aquí no solo puedes conocernos por una pantalla. Puedes venir, recorrer nuestra tienda
              y descubrir lo que somos.
            </p>
          </div>
          <figure className={styles.photo}>
            <img src={about.photoSrc} alt={about.photoAlt} width={1600} height={1067} />
          </figure>
        </div>
        <div className={styles.values}>
          {values.map((value) => {
            const Icon = icons[value.icon];
            return (
              <article className={styles.card} key={value.id}>
                <div className={styles.cardHead}>
                  <span className={styles.icon}>
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <p className={styles.kicker}>{value.kicker}</p>
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

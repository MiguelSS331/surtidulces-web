import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import "./PosadaHero.css";

const photos = ["24", "29", "27", "31", "34", "39"].map((id) => ({
  src: `${import.meta.env.BASE_URL}assets/hero/${id}.webp`,
  position: id === "24" ? "center 12%" : "center center",
}));

const seal = `${import.meta.env.BASE_URL}assets/brand/sello-cdmx.png`;
const pinkSign = `${import.meta.env.BASE_URL}assets/hero/cartel-rosa.png`;
const yellowSign = `${import.meta.env.BASE_URL}assets/hero/cartel-amarillo.png`;

type SignPhase = "down" | "pink" | "both";

export default function PosadaHero() {
  const reduced = usePrefersReducedMotion();
  const [frame, setFrame] = useState({ photo: 0, under: 0 });
  const [signs, setSigns] = useState<SignPhase>(reduced ? "both" : "down");

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrame(({ photo: current }) => ({
        under: current,
        photo: (current + 1) % photos.length,
      }));
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (reduced) return;
    let timer = 0;
    let cancelled = false;
    const later = (ms: number, step: () => void) => {
      timer = window.setTimeout(() => {
        if (!cancelled) step();
      }, ms);
    };
    const cycle = () => {
      setSigns("pink");
      later(1000, () => {
        setSigns("both");
        later(4900, () => {
          setSigns("down");
          later(5500, cycle);
        });
      });
    };
    cycle();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reduced]);

  const pinkUp = signs === "pink" || signs === "both";
  const yellowUp = signs === "both";

  return (
    <section className="landing" id="inicio" aria-label="Surtidulces, distribuidor mayorista">
      {photos.map((item, index) => (
        <img
          key={item.src}
          className={
            index === frame.photo
              ? "landing-photo is-on"
              : index === frame.under
                ? "landing-photo is-under"
                : "landing-photo"
          }
          src={item.src}
          alt=""
          width={2560}
          height={1707}
          style={{ objectPosition: item.position }}
        />
      ))}
      <h1 className="sr-only">
        La mejor opción para tu negocio, tu evento o simplemente un antojo está aquí, en la Central de
        Abasto.
      </h1>
      <div className={pinkUp ? "hero-sign hero-sign-pink is-up" : "hero-sign hero-sign-pink"}>
        <img src={pinkSign} alt="La mejor opción para tu negocio, evento o simplemente un antojo" width={900} height={1125} />
      </div>
      <div className={yellowUp ? "hero-sign hero-sign-yellow is-up" : "hero-sign hero-sign-yellow"}>
        <img src={yellowSign} alt="Está aquí, en la Central de Abastos" width={900} height={1125} />
      </div>
      <img
        className="posada-demo-stamp"
        src={seal}
        alt="Líder distribuidor, Central de Abasto, Ciudad de México"
        width={1254}
        height={1254}
      />
    </section>
  );
}

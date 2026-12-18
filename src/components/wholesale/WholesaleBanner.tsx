import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { contact } from "../../config/site.ts";
import { onAnchorClick } from "../../lib/anchor.ts";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import styles from "./WholesaleBanner.module.css";

const whatsappIcon = `${import.meta.env.BASE_URL}assets/brand/whatsapp.png`;

gsap.registerPlugin(ScrollTrigger);

type Slide = {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: ReactNode[];
  whatsapp?: boolean;
};

const slides: Slide[] = [
  {
    id: "40",
    title: "MAYOREO EN LA CENTRAL DE ABASTOS",
    subtitle: "El buen negocio empieza desde que surtes.",
    paragraphs: [
      <>
        Surte tu tienda, dulcería o negocio con una amplia variedad de{" "}
        <strong>dulces, chicles, chocolates y botanas</strong> de marcas conocidas.
      </>,
      <>
        Visítanos en la Central de Abasto de la Ciudad de México, conoce nuestro surtido y pregunta por
        nuestros <strong>precios de mayoreo en piso</strong>.
      </>,
    ],
  },
  {
    id: "19",
    title: "SURTIDO PARA TIENDAS Y NEGOCIOS",
    subtitle: "Todo para surtir tu anaquel",
    paragraphs: [
      <>
        Encuentra marcas conocidas y diferentes presentaciones de dulces, chicles, chocolates y botanas
        para tu tienda, dulcería, miscelánea o negocio de reventa.
      </>,
    ],
  },
  {
    id: "22",
    title: "ATENCIÓN DIRECTA",
    subtitle: "Aquí te ayudamos a surtir",
    paragraphs: [
      <>
        ¿Buscas alguna marca o presentación en particular? Nuestro equipo puede orientarte sobre el
        surtido disponible y ayudarte a resolver tus dudas antes de visitarnos.
      </>,
    ],
    whatsapp: true,
  },
];

const AUTO_MS = 8000;

export function WholesaleBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [frame, setFrame] = useState({ photo: 0, under: 0 });
  const slide = slides[frame.photo];
  const whatsappHref = contact.whatsappDigits ? `https://wa.me/${contact.whatsappDigits}` : "#contacto";

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setFrame(({ photo }) => ({
        under: photo,
        photo: (photo + 1) % slides.length,
      }));
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [reduced, paused, frame.photo]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const matchMedia = gsap.matchMedia();
    matchMedia.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const visual = section.querySelector<HTMLElement>("[data-wholesale-media]");
      const copy = section.querySelector<HTMLElement>("[data-wholesale-copy]");
      if (!visual || !copy) return;
      section.dataset.story = "true";
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: () => {
            const raw = getComputedStyle(document.documentElement).getPropertyValue("--top-offset");
            const offset = Number.parseFloat(raw);
            return `top top+=${Number.isFinite(offset) ? offset : 112}px`;
          },
          end: "+=90%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      timeline.fromTo(visual, { xPercent: 0 }, { xPercent: 50, ease: "none" }, 0);
      timeline.fromTo(copy, { autoAlpha: 0, x: -28 }, { autoAlpha: 1, x: 0, ease: "none" }, 0.12);
      return () => {
        delete section.dataset.story;
      };
    });
    return () => matchMedia.revert();
  }, []);

  function step(delta: number) {
    setFrame(({ photo }) => ({
      under: photo,
      photo: (photo + delta + slides.length) % slides.length,
    }));
  }

  return (
    <section
      id="mayoreo"
      ref={sectionRef}
      className={`section ${styles.section}`}
      aria-roledescription="carrusel"
      aria-label="Mayoreo en la Central de Abasto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.stage}>
        <div className={styles.media} data-wholesale-media>
          {slides.map((item, index) => (
            <img
              key={item.id}
              className={
                index === frame.photo
                  ? `${styles.photo} ${styles.photoOn}`
                  : index === frame.under
                    ? `${styles.photo} ${styles.photoUnder}`
                    : styles.photo
              }
              src={`${import.meta.env.BASE_URL}assets/mayoreo/${item.id}.webp`}
              alt=""
              width={2560}
              height={1707}
            />
          ))}
        </div>
        <div className={styles.nav}>
          <button type="button" className={styles.step} onClick={() => step(-1)} aria-label="Imagen anterior">
            <ChevronLeft aria-hidden="true" size={22} strokeWidth={2.4} />
          </button>
          <button type="button" className={styles.step} onClick={() => step(1)} aria-label="Imagen siguiente">
            <ChevronRight aria-hidden="true" size={22} strokeWidth={2.4} />
          </button>
        </div>
        <div className={styles.copy} data-wholesale-copy>
          <div key={slide.id} className={styles.copyIn}>
            <h2 className={styles.title}>{slide.title}</h2>
            <p className={styles.subtitle}>{slide.subtitle}</p>
            {slide.paragraphs.map((paragraph, index) => (
              <p key={index} className={styles.text}>
                {paragraph}
              </p>
            ))}
            {slide.whatsapp ? (
              <a
                className={styles.whatsapp}
                href={whatsappHref}
                onClick={whatsappHref.startsWith("#") ? onAnchorClick : undefined}
                {...(whatsappHref.startsWith("#")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
              >
                <img src={whatsappIcon} alt="" width={28} height={28} />
                Contáctanos por WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { faq } from "../../data/faq.ts";
import styles from "./Faq.module.css";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faq[0]?.id ?? null);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const buttons = event.currentTarget.closest("[data-accordion]")?.querySelectorAll("button");
    if (!buttons?.length) return;
    const last = buttons.length - 1;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      buttons[(index + 1) % buttons.length]?.focus();
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      buttons[(index - 1 + buttons.length) % buttons.length]?.focus();
    }
    if (event.key === "Home") {
      event.preventDefault();
      buttons[0]?.focus();
    }
    if (event.key === "End") {
      event.preventDefault();
      buttons[last]?.focus();
    }
  };

  return (
    <section id="preguntas" className="section">
      <div className="wrap">
        <p className="eyebrow">Preguntas frecuentes</p>
        <h2 className="section-title">¿Tienes dudas? Aquí te ayudamos</h2>
        <p className="lede">
          ¿Buscas mercancía para tu negocio o simplemente tus dulces favoritos? Conoce cómo comprar en Surtidulces, dónde encontrarnos y qué opciones tenemos para ti.
        </p>
        <div className={styles.list} data-accordion>
          {faq.map((item, index) => {
            const open = openId === item.id;
            const panelId = `faq-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            return (
              <div className={open ? `${styles.item} ${styles.open}` : styles.item} key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    className={styles.trigger}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                  >
                    <span>{index + 1}. {item.question}</span>
                    <ChevronDown className={styles.icon} aria-hidden="true" size={20} />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={open ? `${styles.panel} ${styles.panelOpen}` : styles.panel}
                  hidden={!open ? true : undefined}
                >
                  <div className={styles.panelInner}>
                    {item.answer.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

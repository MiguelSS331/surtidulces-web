import { useEffect, useState } from "react";
import { contact } from "../../config/site.ts";
import { onAnchorClick } from "../../lib/anchor.ts";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import styles from "./WhatsAppButton.module.css";

const icon = `${import.meta.env.BASE_URL}assets/brand/whatsapp.png`;

export function WhatsAppButton() {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(reduced);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => setVisible(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  return (
    <a
      className={visible ? `${styles.button} ${styles.in}` : styles.button}
      href={contact.whatsappDigits ? `https://wa.me/${contact.whatsappDigits}` : "#contacto"}
      target={contact.whatsappDigits ? "_blank" : undefined}
      rel="noopener noreferrer"
      onClick={onAnchorClick}
      aria-label="Escríbenos por WhatsApp"
    >
      <img src={icon} alt="" width={300} height={300} />
    </a>
  );
}

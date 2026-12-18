import { ArrowUpRight, MapPin, MessageCircle, ShoppingBag, Store } from "lucide-react";
import { contact } from "../../config/site.ts";
import { onAnchorClick } from "../../lib/anchor.ts";
import { BrandLockup } from "../ui/BrandLockup.tsx";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();
const explore = [
  ["#marcas", "Nuestras marcas"],
  ["#mayoreo", "Mayoreo en tienda"],
  ["#destinos", "Compra en Mercado Libre"],
  ["#puntos-de-venta", "Puntos de venta"],
  ["#preguntas", "Preguntas frecuentes"],
  ["#contacto", "Contacto"],
] as const;

export function Footer() {
  return (
    <footer className={styles.footer} data-inert-when-menu>
      <div className="wrap">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <BrandLockup />
            <p>Dulces, chocolates, chicles, galletas y botanas desde la Central de Abasto de la Ciudad de México.</p>
            <div className={styles.socials}>
              {contact.socials.map(({id, label, href}) => href && (
                <a key={id} href={href} target="_blank" rel="noopener noreferrer">
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24">
                    {id === "instagram" ? (
                      <>
                        <g fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="2" width="20" height="20" rx="6" />
                          <circle cx="12" cy="12" r="4.5" />
                        </g>
                        <circle cx="18" cy="6" r="1.3" fill="currentColor" />
                      </>
                    ) : (
                      <path fill="currentColor" d="M12 0a12 12 0 0 0-2 23.83V15H7v-3.6h3V9c0-3.4 2-5.3 5.1-5.3 1 0 2.1.1 2.9.3v3.2h-1.8c-1.6 0-2.2.9-2.2 2v2.2h3.7l-.6 3.6H14v8.83A12 12 0 0 0 12 0Z" />
                    )}
                  </svg>
                  {label}
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Explora">
            <h2>Explora</h2>
            <ul>
              {explore.map(([href, label]) => (
                <li key={href}><a href={href} onClick={onAnchorClick}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className={styles.visit}>
            <h2>Encuéntranos en la Central de Abasto</h2>
            <p>Iztapalapa, Ciudad de México.</p>
            <ul className={styles.channels}>
              <li><Store size={17} aria-hidden="true" />Mayoreo en tiendas físicas</li>
              <li><ShoppingBag size={17} aria-hidden="true" />Menudeo online en Mercado Libre</li>
            </ul>
            <a href="#puntos-de-venta" onClick={onAnchorClick}>
              <MapPin size={17} aria-hidden="true" />Ver sucursales
            </a>
            {contact.whatsappDigits && (
              <a href={`https://wa.me/${contact.whatsappDigits}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} aria-hidden="true" />Contáctanos por WhatsApp
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className={styles.bottom}>
          <div>
            <p>© {year} Surtidulces. Todos los derechos reservados.</p>
            <p>Fotografías originales de Surtidulces. Reproducción no autorizada prohibida.</p>
            <p>Las marcas y logotipos de terceros pertenecen a sus respectivos titulares.</p>
            {/* TODO: Enlazar el aviso de privacidad cuando exista un documento público válido. */}
          </div>
          <p className={styles.credit}>Diseño y desarrollo web por{" "}
            <a href="https://miguelsolano-studio.com" target="_blank" rel="noopener noreferrer">MStudio</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

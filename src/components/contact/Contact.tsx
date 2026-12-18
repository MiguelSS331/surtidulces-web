import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { contact } from "../../config/site.ts";
import styles from "./Contact.module.css";

type ChannelProps = {
  icon: ReactNode;
  label: string;
  value: string | null;
  href: string | null;
};

function Channel({ icon, label, value, href }: ChannelProps) {
  return (
    <li>
      <span aria-hidden="true">{icon}</span>
      <div>
        <span className={styles.label}>{label}</span>
        {href && value ? (
          <p className={styles.value}>
            <a href={href}>{value}</a>
          </p>
        ) : (
          <p className={styles.value}>Pendiente de publicación</p>
        )}
      </div>
    </li>
  );
}

export function Contact() {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const whatsappHref = contact.whatsappDigits ? `https://wa.me/${contact.whatsappDigits}` : null;
  const socialsReady = contact.socials.filter((item) => item.href);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("nombre") ?? "").trim();
    const message = String(data.get("mensaje") ?? "").trim();
    if (!name || !message) {
      setStatus("");
      setError("Escribe tu nombre y qué necesitas surtir.");
      return;
    }
    setError("");
    setStatus(
      "Este prototipo todavía no envía mensajes. Cuando el correo o WhatsApp estén confirmados, la solicitud podrá llegar a Surtidulces.",
    );
  };

  return (
    <section id="contacto" className="section">
      <div className="wrap">
        <p className="eyebrow">Contacto</p>
        <h2 className="section-title">Solicita información</h2>
        <div className={styles.layout}>
          <div className={styles.panel}>
            <h3>Canales</h3>
            <ul className={styles.channels}>
              <Channel
                icon={<Phone size={20} />}
                label="Teléfono"
                value={contact.phoneDisplay}
                href={contact.phoneHref}
              />
              <Channel
                icon={<MessageCircle size={20} />}
                label="WhatsApp"
                value={contact.whatsappDisplay}
                href={whatsappHref}
              />
              <Channel
                icon={<Mail size={20} />}
                label="Correo"
                value={contact.email}
                href={contact.email ? `mailto:${contact.email}` : null}
              />
            </ul>
            <div className={styles.socials}>
              {socialsReady.map(item => (
                <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.id === "facebook" ? (
                    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="12" fill="#1877F2" />
                      <path fill="white" d="M13.8 24v-9.3h3.1l.5-3.6h-3.6V8.8c0-1 .5-1.9 2.1-1.9h1.7V3.8c-.8-.1-1.8-.3-3-.3-3 0-5 1.8-5 5.1v2.5H6.5v3.6h3.1V24z"/>
                    </svg>
                  ) : (
                    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24">
                      <linearGradient id="ig-contact" x1="0" y1="1" x2=".7" y2="0">
                        <stop stopColor="#ffbf39"/><stop offset=".5" stopColor="#ed176d"/><stop offset="1" stopColor="#773bda"/>
                      </linearGradient>
                      <rect width="24" height="24" rx="7" fill="url(#ig-contact)"/>
                      <g fill="none" stroke="white" strokeWidth="1.8">
                        <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="5"/>
                        <circle cx="12" cy="12" r="4"/>
                      </g>
                      <circle cx="17.1" cy="6.9" r="1.1" fill="white"/>
                    </svg>
                  )}
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <h3>Cuéntanos qué necesitas</h3>
            <p className={styles.value}>Formulario de demostración. El mensaje no sale de esta página.</p>
            <label className={styles.field}>
              <span>Nombre</span>
              <input name="nombre" autoComplete="name" />
            </label>
            <label className={styles.field}>
              <span>Teléfono</span>
              <input name="telefono" autoComplete="tel" inputMode="tel" />
            </label>
            <label className={styles.field}>
              <span>Mensaje</span>
              <textarea name="mensaje" rows={4} />
            </label>
            {error ? (
              <p className={styles.error} role="alert">
                {error}
              </p>
            ) : null}
            <button className="btn" type="submit">
              Enviar solicitud
            </button>
            {status ? (
              <p className={styles.status} role="status">
                {status}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

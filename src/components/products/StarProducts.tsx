import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { formatPrice, starProducts, type StarProduct } from "../../config/products.ts";
import styles from "./StarProducts.module.css";

export function StarProducts() {
  const [product, setProduct] = useState<StarProduct | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!product) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      openerRef.current?.focus();
    };
  }, [product]);

  function open(item: StarProduct, button: HTMLButtonElement) {
    openerRef.current = button;
    setProduct(item);
  }

  const visible = starProducts.slice(0, 8);

  return (
    <section id="productos" className={styles.section} aria-labelledby="productos-titulo">
      <div className={`wrap ${styles.frame}`}>
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">Tus favoritos</p>
            <h2 id="productos-titulo" className={styles.title}>
              Productos estrella
            </h2>
          </div>
          <a className="btn" href="#contacto">
            Ver catálogo
          </a>
        </div>
        <ul className={styles.grid}>
          {visible.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={styles.card}
                onClick={(event) => open(item, event.currentTarget)}
              >
                <span className={styles.photo}>
                  <img src={item.image} alt="" width={900} height={900} />
                </span>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.price}>{formatPrice(item.price)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {product ? (
        <div className={styles.layer}>
          <button type="button" className={styles.backdrop} aria-label="Cerrar ficha" onClick={() => setProduct(null)} />
          <aside
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <button ref={closeRef} type="button" className={styles.close} onClick={() => setProduct(null)} aria-label="Cerrar">
              <X aria-hidden="true" size={22} />
            </button>
            <img className={styles.panelPhoto} src={product.image} alt="" width={900} height={900} />
            <h3 id={titleId} className={styles.panelName}>
              {product.name}
            </h3>
            <p className={styles.panelPrice}>{formatPrice(product.price)}</p>
            <h4 className={styles.detailsTitle}>Características</h4>
            <ul className={styles.details}>
              {product.details.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </aside>
        </div>
      ) : null}
    </section>
  );
}

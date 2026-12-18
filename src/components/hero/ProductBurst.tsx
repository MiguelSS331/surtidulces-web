import { useState } from "react";
import type { CSSProperties } from "react";
import { sampleProducts, type SampleProduct } from "../../data/products.ts";
import styles from "./ProductBurst.module.css";

function Rays() {
  return (
    <svg className={styles.rays} viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <line
          key={index}
          x1="50"
          y1="50"
          x2="50"
          y2="6"
          transform={`rotate(${index * 30} 50 50)`}
          stroke={index % 2 === 0 ? "#f5c84b" : "#eb5048"}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

function ProductCard({ product }: { product: SampleProduct }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(product.image) && !failed;

  return (
    <article
      data-slot
      data-role={product.role}
      className={product.role === "protagonist" ? styles.protagonist : styles.secondary}
      style={
        {
          "--x": product.x,
          "--y": product.y,
          "--w": product.role === "protagonist" ? "156px" : "112px",
          "--z": product.role === "protagonist" ? "2" : "1",
        } as CSSProperties
      }
    >
      <div className={styles.motion} data-product-motion data-role={product.role}>
        <div className={styles.visual}>
          <Rays />
          <div className={styles.art}>
            {showImage && product.image ? (
              <img
                className={styles.photo}
                src={product.image}
                alt={product.name}
                onError={() => setFailed(true)}
              />
            ) : (
              <div className={styles.placeholder}>
                <span className={styles.bar} style={{ background: product.accent }} />
                <span className={styles.brand}>{product.brand}</span>
                <strong className={styles.name}>{product.name}</strong>
                <span className={styles.meta}>Foto pendiente</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductBurst() {
  return (
    <div data-burst>
      {sampleProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

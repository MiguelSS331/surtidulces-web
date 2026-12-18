import { brandAssets } from "../../config/site.ts";
import { onAnchorClick } from "../../lib/anchor.ts";
import { ProvisionalIsotipo } from "./ProvisionalIsotipo.tsx";
import styles from "./BrandLockup.module.css";

type BrandLockupProps = {
  tone?: "navy" | "light";
};

export function BrandLockup({ tone = "navy" }: BrandLockupProps) {
  return (
    <a
      className={tone === "light" ? `${styles.lockup} ${styles.light}` : styles.lockup}
      href="#inicio"
      onClick={onAnchorClick}
    >
      {brandAssets.horizontalLogoSrc ? (
        <img src={brandAssets.horizontalLogoSrc} alt="Surtidulces, distribuidor mayorista" />
      ) : (
        <>
          <ProvisionalIsotipo className={styles.mark} />
          <span className={styles.word}>Surtidulces</span>
        </>
      )}
    </a>
  );
}

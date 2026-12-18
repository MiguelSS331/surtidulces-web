import { useId } from "react";
import styles from "./GoldSeal.module.css";

type GoldSealProps = {
  text: string;
  className?: string;
};

export function GoldSeal({ text, className }: GoldSealProps) {
  const rawId = useId().replace(/:/g, "");
  const pathId = `seal-${rawId}`;
  const label = text.toLocaleUpperCase("es-MX");

  return (
    <svg
      className={className ? `${styles.seal} ${className}` : styles.seal}
      viewBox="0 0 200 200"
      role="img"
      aria-label={text}
    >
      <defs>
        <path id={pathId} d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
      </defs>
      <circle cx="100" cy="100" r="97" fill="#f5c84b" />
      <circle cx="100" cy="100" r="90" fill="none" stroke="#081050" strokeWidth="2" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="#081050" strokeWidth="1.25" />
      <text className={styles.ring} fill="#081050" fontSize="11.5" letterSpacing="1.5">
        <textPath href={`#${pathId}`} textLength="465" lengthAdjust="spacing">
          {`${label} · `}
        </textPath>
      </text>
      <text className={styles.centerName} x="100" y="96" textAnchor="middle" fill="#081050" fontSize="22">
        Abasto
      </text>
      <text className={styles.center} x="100" y="118" textAnchor="middle" fill="#081050" fontSize="12" letterSpacing="2">
        CDMX
      </text>
    </svg>
  );
}

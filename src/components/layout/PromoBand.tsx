import { Fragment } from "react";
import { promoPhrases } from "../../config/site.ts";
import styles from "./PromoBand.module.css";

const repeats = [0, 1, 2, 3];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className={hidden ? `${styles.group} ${styles.hiddenGroup}` : styles.group} aria-hidden={hidden}>
      {repeats.map((item) => (
        <span className={styles.item} key={item}>
          {promoPhrases.map((phrase, index) => (
            <Fragment key={phrase}>
              {index > 0 ? <span className={styles.dot} aria-hidden="true" /> : null}
              {phrase}
            </Fragment>
          ))}
          <span className={styles.dot} aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export function PromoBand() {
  return (
    <div className={styles.band} role="region" aria-label="Mensaje promocional" tabIndex={0}>
      <div className={styles.track}>
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}

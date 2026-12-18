import styles from "./PendingNote.module.css";

type PendingNoteProps = {
  children: string;
};

export function PendingNote({ children }: PendingNoteProps) {
  return <p className={styles.note}>{children}</p>;
}

import type { OlHTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./StepList.module.css";

export interface StepListProps extends OlHTMLAttributes<HTMLOListElement> {
  /** Conteúdo de cada passo, na ordem. */
  steps?: ReactNode[];
}

/** Passos numerados com marcadores Lime ligados por uma linha vertical. */
export function StepList({ steps = [], className, ...rest }: StepListProps) {
  return (
    <ol className={cx(styles.list, className)} {...rest}>
      {steps.map((step, index) => (
        <li key={index} className={styles.step}>
          {index < steps.length - 1 && <span aria-hidden="true" className={styles.connector} />}
          <span aria-hidden="true" className={styles.marker}>
            {index + 1}
          </span>
          <span className={styles.content}>{step}</span>
        </li>
      ))}
    </ol>
  );
}

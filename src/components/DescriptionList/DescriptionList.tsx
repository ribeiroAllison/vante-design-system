import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./DescriptionList.module.css";

export interface DescriptionListItem {
  term: ReactNode;
  description: ReactNode;
}

export interface DescriptionListProps extends HTMLAttributes<HTMLDListElement> {
  /** Itens da lista. Vazia: renderiza a lista sem itens. */
  items?: DescriptionListItem[];
}

/** Lista de termo + descrição separados por divisórias finas. */
export function DescriptionList({ items = [], className, ...rest }: DescriptionListProps) {
  return (
    <dl className={cx(styles.list, className)} {...rest}>
      {items.map((item, index) => (
        <div key={index} className={styles.item}>
          <dt className={styles.term}>{item.term}</dt>
          <dd className={styles.description}>{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./IconList.module.css";

export interface IconListItem {
  icon?: ReactNode;
  label: ReactNode;
}

export interface IconListProps extends HTMLAttributes<HTMLUListElement> {
  items?: IconListItem[];
  /** Número de colunas (a lista preenche coluna por coluna). Uma coluna no mobile. */
  columns?: 1 | 2 | 3;
  /** Lista ordenada (<ol>) ou não (<ul>). */
  ordered?: boolean;
}

/** Lista com ícone e rótulo, separada por divisórias. */
export function IconList({ items = [], columns = 1, ordered = false, className, style, ...rest }: IconListProps) {
  const Tag = ordered ? "ol" : "ul";
  const rows = Math.max(1, Math.ceil(items.length / columns));
  return (
    <Tag
      className={cx(styles.list, className)}
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, auto)`,
        ...style,
      }}
      {...(rest as HTMLAttributes<HTMLElement>)}
    >
      {items.map((item, index) => {
        const lastInColumn = (index + 1) % rows === 0 || index === items.length - 1;
        return (
          <li key={index} className={cx(styles.item, lastInColumn && styles.last)}>
            {item.icon && <span className={styles.icon}>{item.icon}</span>}
            {item.label}
          </li>
        );
      })}
    </Tag>
  );
}

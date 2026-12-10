import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import styles from "./LogoGrid.module.css";

export interface LogoGridItem {
  src: string;
  /** Nome do parceiro/cliente. */
  alt: string;
  href?: string;
}

export interface LogoGridProps extends HTMLAttributes<HTMLUListElement> {
  logos?: LogoGridItem[];
  /** Colunas no desktop. Uma coluna no mobile. */
  columns?: 2 | 3 | 4 | 5 | 6;
}

/** Grade de logos de parceiros ou clientes. */
export function LogoGrid({ logos = [], columns = 2, className, style, ...rest }: LogoGridProps) {
  return (
    <ul
      className={cx(styles.grid, className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style }}
      {...rest}
    >
      {logos.map((logo) => {
        const image = <img src={logo.src} alt={logo.alt} className={styles.logo} />;
        return (
          <li key={logo.alt} className={styles.cell}>
            {logo.href ? <a href={logo.href}>{image}</a> : image}
          </li>
        );
      })}
    </ul>
  );
}

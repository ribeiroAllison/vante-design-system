import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Container } from "../../components/Layout";
import { Logo } from "../../components/Logo";
import { Eyebrow } from "../../components/Typography";
import styles from "./SiteFooter.module.css";

export interface SiteFooterColumn {
  /** Rótulo da navegação para leitores de tela. */
  label: string;
  /** Links (<a> ou o <Link> do seu router). */
  links: ReactNode;
}

export interface SiteFooterProps extends HTMLAttributes<HTMLElement> {
  logo?: ReactNode;
  /** Frase abaixo do logo. Padrão: "Avante. Vante." */
  tagline?: ReactNode;
  columns?: SiteFooterColumn[];
  /** Linha final (copyright, política de privacidade). */
  legal?: ReactNode;
}

export function SiteFooter({
  logo,
  tagline = "Avante. Vante.",
  columns = [],
  legal,
  className,
  ...rest
}: SiteFooterProps) {
  return (
    <footer data-vante-surface="teal-dark" className={cx(styles.footer, className)} {...rest}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brand}>
            {logo ?? <Logo width={180} />}
            {tagline && <Eyebrow className={styles.tagline}>{tagline}</Eyebrow>}
          </div>
          {columns.map((column) => (
            <nav key={column.label} aria-label={column.label} className={styles.column}>
              {column.links}
            </nav>
          ))}
        </div>
        {legal && <p className={styles.legal}>{legal}</p>}
      </Container>
    </footer>
  );
}

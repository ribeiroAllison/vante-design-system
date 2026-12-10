import { Fragment, type HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { Container } from "../../components/Layout";
import styles from "./Tagline.module.css";

export interface TaglineProps extends HTMLAttributes<HTMLElement> {
  /** Termos separados por "›". Padrão: a tríade da marca. */
  items?: string[];
  surface?: "lime" | "teal" | "teal-dark";
}

/** Faixa com a tríade da marca: "Planejamento › Execução › Resultados". */
export function Tagline({
  items = ["Planejamento", "Execução", "Resultados"],
  surface = "lime",
  className,
  ...rest
}: TaglineProps) {
  return (
    <section
      data-vante-surface={surface}
      aria-label={items.join(", ")}
      className={className}
      {...rest}
    >
      <Container className={styles.band}>
        <p className={cx(styles.text)}>
          {items.map((item, index) => (
            <Fragment key={item}>
              {index > 0 && (index === items.length - 1 ? " › " : " › ")}
              {item}
            </Fragment>
          ))}
        </p>
      </Container>
    </section>
  );
}

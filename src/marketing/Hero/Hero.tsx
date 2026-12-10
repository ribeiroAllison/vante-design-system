import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Container } from "../../components/Layout";
import { Heading } from "../../components/Typography";
import { ConvergencePoint } from "../../graphics";
import styles from "./Hero.module.css";

export interface HeroProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  /** Botões (ex.: <Button href="…">Fale conosco</Button>). */
  actions?: ReactNode;
  /** URL da foto de fundo. Recebe o degradê Deep Teal da marca por cima. */
  backgroundImage?: string;
  /** Grafismo. Padrão: Ponto de Convergência. Passe `null` para nenhum. */
  graphic?: ReactNode;
  /** Nível do título. Padrão: `h1`. */
  titleAs?: "h1" | "h2";
}

const overlay =
  "linear-gradient(90deg, rgb(2 53 57 / 0.92) 0%, rgb(0 78 84 / 0.7) 45%, rgb(0 78 84 / 0.15) 100%)";

/** Abertura de página: foto com degradê Teal, título display, texto, ações e grafismo. */
export function Hero({
  title,
  description,
  actions,
  backgroundImage,
  graphic = <ConvergencePoint />,
  titleAs = "h1",
  className,
  style,
  ...rest
}: HeroProps) {
  const background: CSSProperties = {
    backgroundImage: backgroundImage ? `${overlay}, url("${backgroundImage}")` : overlay,
  };
  return (
    <section
      data-vante-surface="teal"
      className={cx(styles.hero, className)}
      style={{ ...background, ...style }}
      {...rest}
    >
      {graphic}
      <Container className={styles.content}>
        <div className={styles.text}>
          <Heading as={titleAs} variant="display" size="xl" className={styles.title}>
            {title}
          </Heading>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </Container>
    </section>
  );
}

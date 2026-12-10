import type { HTMLAttributes, ReactNode } from "react";
import { Card } from "../../components/Card";
import { Eyebrow, Heading } from "../../components/Typography";
import styles from "./Panel.module.css";

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Ilustração à esquerda do título. */
  illustration?: { src: string; alt: string; width?: number };
  eyebrow?: ReactNode;
  title: ReactNode;
  /** Padrão: `teal`. */
  variant?: "teal" | "teal-dark" | "outlined";
}

/** Painel com ilustração, eyebrow e título display, seguido de conteúdo livre. */
export function Panel({ illustration, eyebrow, title, variant = "teal", children, ...rest }: PanelProps) {
  return (
    <Card as="article" variant={variant} padding="md" {...rest}>
      <div className={styles.header}>
        {illustration && (
          <img
            src={illustration.src}
            alt={illustration.alt}
            width={illustration.width ?? 150}
            className={styles.illustration}
          />
        )}
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading as="h3" variant="display" size="sm" className={styles.title}>
            {title}
          </Heading>
        </div>
      </div>
      {children}
    </Card>
  );
}

import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Card.module.css";

export type CardVariant = "plain" | "outlined" | "teal" | "teal-dark" | "lime";

const surfaceOf: Record<CardVariant, string> = {
  plain: "light",
  outlined: "light",
  teal: "teal",
  "teal-dark": "teal-dark",
  lime: "lime",
};

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /**
   * - `plain`: branco sem borda (cards sobre fundo Teal ou cinza).
   * - `outlined`: branco com borda Neue Blue 04.
   * - `teal` / `teal-dark` / `lime`: superfícies da marca; o conteúdo ajusta as cores sozinho.
   */
  variant?: CardVariant;
  /** `sm` 32/28px · `md` 24–48px fluido · `lg` 56/48px · `none`. */
  padding?: "none" | "sm" | "md" | "lg";
  /** Imagem de topo, sangrando até a borda (renderize um <img>). */
  media?: ReactNode;
  /** Elemento raiz. Use `a` (com `href`) para um card clicável, ou o <Link> do seu router. */
  as?: ElementType;
  href?: string;
}

export function Card({
  variant = "outlined",
  padding = "md",
  media,
  as,
  className,
  children,
  ...rest
}: CardProps) {
  const Tag = as ?? (rest.href ? "a" : "div");
  return (
    <Tag
      data-vante-surface={surfaceOf[variant]}
      className={cx(styles.card, variant === "outlined" && styles.outlined, className)}
      {...rest}
    >
      {media}
      <div className={cx(styles.body, styles[`padding-${padding}`])}>{children}</div>
    </Tag>
  );
}

/** Classe para a imagem de topo de um Card: `<img className={cardMediaClassName} … />`. */
export const cardMediaClassName = styles.media;

import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Typography.module.css";

/* ------------------------------------------------------------------ */
/* Eyebrow                                                             */
/* ------------------------------------------------------------------ */

export interface EyebrowProps extends HTMLAttributes<HTMLElement> {
  /** Elemento HTML. Padrão: `p`. */
  as?: ElementType;
}

/** Rótulo curto em fonte mono e caixa alta, acima de um título. Lime sobre Teal. */
export function Eyebrow({ as: Tag = "p", className, ...rest }: EyebrowProps) {
  return <Tag className={cx(styles.eyebrow, className)} {...rest} />;
}

/* ------------------------------------------------------------------ */
/* Heading                                                             */
/* ------------------------------------------------------------------ */

export type HeadingVariant = "display" | "statement" | "title";
export type HeadingSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Nível semântico. Padrão: `h2`. */
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
  /**
   * - `display`: semibold, caixa alta, espaçado (hero, títulos de card).
   * - `statement`: extra-bold, caixa alta, compacto. Combine com `Heading.Light`.
   * - `title`: bold em caixa normal (títulos de card informativo).
   */
  variant?: HeadingVariant;
  /** `xs` 20px · `sm` 28px · `md` 32–48px · `lg` 40–64px · `xl` 36–64px (fluido). */
  size?: HeadingSize;
}

function HeadingRoot({
  as: Tag = "h2",
  variant = "statement",
  size = "lg",
  className,
  ...rest
}: HeadingProps) {
  return (
    <Tag
      className={cx(styles.heading, styles[variant], styles[`size-${size}`], className)}
      {...rest}
    />
  );
}

/** Trecho em peso fino dentro de um título: "Tecnologia aplicada <Light>à dor do negócio</Light>". */
function HeadingLight({ children }: { children: ReactNode }) {
  return <span className={styles.light}>{children}</span>;
}

export const Heading = Object.assign(HeadingRoot, { Light: HeadingLight });

/* ------------------------------------------------------------------ */
/* Text                                                                */
/* ------------------------------------------------------------------ */

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** `sm` 15px · `md` 16px · `lg` 18px · `xl` 20px. */
  size?: "sm" | "md" | "lg" | "xl";
  /** `muted` usa a cor de apoio da superfície (Neue Blue 02 no claro, 04 no Teal). */
  tone?: "default" | "muted";
  weight?: "regular" | "medium" | "bold";
}

export function Text({
  as: Tag = "p",
  size = "md",
  tone = "default",
  weight = "regular",
  className,
  ...rest
}: TextProps) {
  return (
    <Tag
      className={cx(
        styles.text,
        styles[`text-${size}`],
        tone === "muted" && styles.muted,
        weight === "medium" && styles.medium,
        weight === "bold" && styles.strong,
        className,
      )}
      {...rest}
    />
  );
}

import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Eyebrow, Heading, Text, type HeadingProps } from "../Typography";
import styles from "./Layout.module.css";

export type Surface = "light" | "subtle" | "teal" | "teal-dark" | "lime";

/* ------------------------------------------------------------------ */
/* Container                                                           */
/* ------------------------------------------------------------------ */

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}

/** Centraliza o conteúdo: máximo de 1200px, margens laterais de 40px (20px no mobile). */
export function Container({ as: Tag = "div", className, ...rest }: ContainerProps) {
  return <Tag className={cx(styles.container, className)} {...rest} />;
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Fundo da seção. Os componentes internos ajustam cores automaticamente. */
  surface?: Surface;
  /** Espaçamento vertical: `md` 112px (72px no mobile), `sm` metade, `none` zero. */
  spacing?: "none" | "sm" | "md";
  /** Envolve o conteúdo em um `Container`. Padrão: true. */
  contained?: boolean;
}

export function Section({
  as: Tag = "section",
  surface = "light",
  spacing = "md",
  contained = true,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag
      data-vante-surface={surface}
      className={cx(styles.section, spacing !== "md" && styles[`spacing-${spacing}`], className)}
      {...rest}
    >
      {contained ? <Container>{children}</Container> : children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* SectionHeader                                                       */
/* ------------------------------------------------------------------ */

export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Ação à direita da descrição (ex.: "Ver todos os cases"). */
  action?: ReactNode;
  /** Nível do título. Padrão: `h2`. */
  titleAs?: HeadingProps["as"];
  titleSize?: HeadingProps["size"];
}

/** Cabeçalho de seção: eyebrow + título + descrição + ação opcional. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  titleAs = "h2",
  titleSize = "lg",
  className,
  ...rest
}: SectionHeaderProps) {
  const descriptionNode = description && (
    <Text size="lg" className={styles.sectionHeaderDescription}>
      {description}
    </Text>
  );
  return (
    <div className={cx(styles.sectionHeader, className)} {...rest}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading as={titleAs} size={titleSize}>
        {title}
      </Heading>
      {action ? (
        <div className={styles.sectionHeaderRow}>
          {descriptionNode}
          <div className={styles.sectionHeaderAction}>{action}</div>
        </div>
      ) : (
        descriptionNode
      )}
    </div>
  );
}

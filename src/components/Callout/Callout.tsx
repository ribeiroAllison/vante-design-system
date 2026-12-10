import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Eyebrow } from "../Typography";
import styles from "./Callout.module.css";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** Rótulo curto à esquerda (ex.: "IA com propósito"). */
  label?: ReactNode;
  /** Superfície. Padrão: `lime`, o destaque da marca. */
  surface?: "lime" | "teal" | "teal-dark" | "subtle";
}

/** Faixa de destaque com rótulo e mensagem. */
export function Callout({ label, surface = "lime", className, children, ...rest }: CalloutProps) {
  return (
    <div data-vante-surface={surface} className={cx(styles.callout, className)} {...rest}>
      {label && <Eyebrow className={styles.label}>{label}</Eyebrow>}
      <p className={styles.text}>{children}</p>
    </div>
  );
}

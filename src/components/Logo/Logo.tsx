import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import logoSrc from "../../assets/logo-vante-peers-group.png";
import styles from "./Logo.module.css";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * Cor do logo. `auto` segue a superfície: branco sobre Teal, Deep Teal sobre branco.
   * O brand book proíbe Lime no logo, por isso essa cor não existe aqui.
   */
  tone?: "auto" | "white" | "teal" | "teal-dark";
  /** Largura em px. Mínimo digital da versão com endosso: 160px (brand book). */
  width?: number;
  /** Texto alternativo. */
  label?: string;
}

/**
 * Logo VANTE Peers Group (arquivo provisório do mockup, aplicado como máscara:
 * só troca de cor, sem redesenho). Substituir pelo SVG mestre quando aprovado.
 */
export function Logo({
  tone = "auto",
  width = 168,
  label = "VANTE Peers Group",
  className,
  style,
  ...rest
}: LogoProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cx(styles.logo, styles[tone], className)}
      style={{ width, "--vante-logo-src": `url("${logoSrc}")`, ...style } as CSSProperties}
      {...rest}
    />
  );
}

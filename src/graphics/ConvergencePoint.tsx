import type { SVGProps } from "react";
import { cx } from "../utils/cx";
import styles from "./graphics.module.css";

export interface ConvergencePointProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  /** Posição do ponto no quadro de 1440×720. Padrão: terço direito, sobre o horizonte. */
  point?: { x: number; y: number };
  /** Coordenadas exibidas junto ao ponto (ex.: "00.0000° S · 00.0000° W"). */
  coordinates?: string;
  /** Esconde o grafismo em telas pequenas. Padrão: true. */
  hideOnMobile?: boolean;
}

/**
 * Ponto de Convergência (Brand Book §07): a reta (o plano) cruza a curva (a execução)
 * num único ponto com anel. As linhas seguem até a borda da peça.
 * Posicione dentro de um container com `position: relative`.
 */
export function ConvergencePoint({
  point = { x: 1173, y: 528 },
  coordinates,
  hideOnMobile = true,
  className,
  ...rest
}: ConvergencePointProps) {
  const { x, y } = point;
  return (
    <svg
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMaxYMid meet"
      aria-hidden="true"
      className={cx(styles.graphic, hideOnMobile && styles.hideOnMobile, className)}
      {...rest}
    >
      <g fill="none" stroke="currentColor" strokeWidth={2}>
        <line x1={-2000} y1={y} x2={1460} y2={y} />
        <line x1={x} y1={-10} x2={x} y2={730} />
        <path
          d={`M${x - 686} ${y + 372} C ${x - 377} ${y + 247}, ${x - 119} ${y + 127}, ${x} ${y} S ${x + 179} ${y - 211}, ${x + 297} ${y - 300}`}
        />
        <circle cx={x} cy={y} r={16} />
      </g>
      <circle cx={x} cy={y} r={7} fill="currentColor" />
      {coordinates && (
        <text x={x + 28} y={y + 40} className={styles.coordinates}>
          {coordinates}
        </text>
      )}
    </svg>
  );
}

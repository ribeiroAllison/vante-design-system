import type { SVGProps } from "react";
import { cx } from "../utils/cx";
import styles from "./graphics.module.css";

export interface TrajectoriesProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  /** Quantidade de linhas: de 3 a 6 (Brand Book §07). */
  lines?: 3 | 4 | 5 | 6;
  /** A linha central mais grossa. Padrão: true. */
  emphasizeCenter?: boolean;
  /** Esconde o grafismo em telas pequenas. Padrão: false. */
  hideOnMobile?: boolean;
}

/**
 * Trajetórias (Brand Book §07): feixe de curvas paralelas que nasce na borda esquerda
 * e sai pela base, sempre de borda a borda. Posicione dentro de um container com
 * `position: relative; overflow: hidden`, do lado oposto ao texto.
 */
export function Trajectories({
  lines = 3,
  emphasizeCenter = true,
  hideOnMobile = false,
  className,
  ...rest
}: TrajectoriesProps) {
  const center = Math.floor(lines / 2);
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMinYMax slice"
      aria-hidden="true"
      className={cx(styles.graphic, styles.contained, hideOnMobile && styles.hideOnMobile, className)}
      {...rest}
    >
      {Array.from({ length: lines }, (_, i) => {
        const offset = (i - center) * 60;
        const d = `M-10 ${700 + offset} C ${200 - offset / 3} ${710 + offset}, ${380 - offset * 0.67} ${770 + offset * 0.83}, ${570 - offset * 1.17} 910`;
        const thick = emphasizeCenter && i === center && lines % 2 === 1;
        return (
          <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={thick ? 6 : 2} />
        );
      })}
    </svg>
  );
}

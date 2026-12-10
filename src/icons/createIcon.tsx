import { forwardRef, type SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  /** Tamanho em px. Padrão: 24. */
  size?: number;
  /** Texto para leitores de tela. Sem ele, o ícone é decorativo (aria-hidden). */
  label?: string;
}

/**
 * Cria um ícone da Vante: traço de 1.5px na cor do texto (currentColor)
 * e o ponto de convergência em Lime (customizável via --vante-icon-dot).
 */
export function createIcon(name: string, paths: string[], dot: [number, number]) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
    { size = 24, label, strokeWidth = 1.5, ...rest },
    ref,
  ) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="butt"
        strokeLinejoin="round"
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        style={{ display: "block", flex: "none" }}
        {...rest}
      >
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
        <circle cx={dot[0]} cy={dot[1]} r={1.5} fill="var(--vante-icon-dot, #E1FF00)" stroke="none" />
      </svg>
    );
  });
  Icon.displayName = name;
  return Icon;
}

import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { Slot } from "../../utils/Slot";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "solid" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonOwnProps {
  /**
   * - `primary`: Lime, a ação principal em qualquer superfície.
   * - `solid`: Deep Teal (branco sobre superfícies Teal).
   * - `outline`: contorno, ação secundária.
   * - `ghost`: só texto.
   */
  variant?: ButtonVariant;
  /** `sm` 40px · `md` 48px · `lg` 56px de altura. */
  size?: ButtonSize;
  /** Mostra um indicador de carregamento e bloqueia o clique. */
  loading?: boolean;
  /** Ocupa toda a largura do container. */
  fullWidth?: boolean;
  /** Ícone antes do texto. */
  iconLeft?: ReactNode;
  /** Ícone depois do texto. */
  iconRight?: ReactNode;
  /** Adiciona a seta "→" depois do texto, como nos CTAs do site. */
  withArrow?: boolean;
  /**
   * Aplica o estilo ao único filho em vez de renderizar um <button>.
   * Use com o <Link> do Next.js ou com um <span> dentro de um card clicável.
   */
  asChild?: boolean;
}

export type ButtonProps = ButtonOwnProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    /** Com `href`, o botão é renderizado como link (<a>). */
    href?: string;
    target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
    rel?: string;
  };

export const Button = forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      iconLeft,
      iconRight,
      withArrow = false,
      asChild = false,
      disabled,
      type = "button",
      className,
      children,
      onClick,
      href,
      ...rest
    },
    ref,
  ) {
    const classes = cx(
      styles.button,
      styles[variant],
      styles[size],
      fullWidth && styles.fullWidth,
      className,
    );

    if (asChild) {
      return (
        <Slot className={classes} {...(rest as object)}>
          {children}
        </Slot>
      );
    }

    const content = (
      <>
        {loading ? (
          <span className={styles.spinner} aria-hidden="true" />
        ) : (
          iconLeft && <span className={styles.icon} aria-hidden="true">{iconLeft}</span>
        )}
        {children}
        {!loading && iconRight && (
          <span className={styles.icon} aria-hidden="true">{iconRight}</span>
        )}
        {!loading && withArrow && (
          <span className={styles.arrow} aria-hidden="true">→</span>
        )}
      </>
    );

    if (href !== undefined) {
      return (
        <a
          ref={ref}
          href={href}
          className={classes}
          onClick={onClick as unknown as AnchorHTMLAttributes<HTMLAnchorElement>["onClick"]}
          {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={disabled}
        aria-disabled={loading || undefined}
        aria-busy={loading || undefined}
        onClick={loading ? (event) => event.preventDefault() : onClick}
        {...rest}
      >
        {content}
      </button>
    );
  },
);

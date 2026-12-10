"use client";

import { useId, useState, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Container } from "../../components/Layout";
import { Logo } from "../../components/Logo";
import styles from "./SiteHeader.module.css";

export interface SiteHeaderProps extends HTMLAttributes<HTMLElement> {
  /** Logo. Padrão: logo VANTE Peers Group branco. */
  logo?: ReactNode;
  /** Destino do logo. Padrão: "/". */
  logoHref?: string;
  /** Links de navegação (<a> ou o <Link> do seu router). Marque o atual com aria-current="page". */
  links?: ReactNode;
  /** Ação à direita (ex.: <Button href="/contato">Fale conosco</Button>). */
  action?: ReactNode;
  /** Superfície. Padrão: `teal-dark`. */
  surface?: "teal-dark" | "teal" | "light";
  /** Rótulo da navegação para leitores de tela. */
  navLabel?: string;
}

/** Cabeçalho do site: logo à esquerda, navegação e CTA à direita. Menu recolhível no mobile. */
export function SiteHeader({
  logo,
  logoHref = "/",
  links,
  action,
  surface = "teal-dark",
  navLabel = "Principal",
  className,
  ...rest
}: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const navId = useId();
  return (
    <header data-vante-surface={surface} className={cx(styles.header, className)} {...rest}>
      <Container className={styles.bar}>
        <a href={logoHref} className={styles.logoLink} aria-label="Página inicial">
          {logo ?? <Logo />}
        </a>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={navId}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M4 4L16 16M16 4L4 16" /> : <path d="M2 5H18M2 10H18M2 15H18" />}
          </svg>
        </button>
        <nav id={navId} aria-label={navLabel} className={styles.nav} data-open={open}>
          {links && <div className={styles.links}>{links}</div>}
          {action}
        </nav>
      </Container>
    </header>
  );
}

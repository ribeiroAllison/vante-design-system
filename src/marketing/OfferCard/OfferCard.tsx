import type { ElementType, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../../components/Button";
import { Card, cardMediaClassName } from "../../components/Card";
import { Eyebrow, Heading } from "../../components/Typography";
import styles from "./OfferCard.module.css";

export interface CardImage {
  src: string;
  alt: string;
  /** `object-position` da imagem (ex.: "center 55%"). */
  position?: string;
}

export interface OfferCardProps {
  /** Destino do card inteiro. */
  href: string;
  image?: CardImage;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Lista de ofertas ou detalhes, em texto de apoio. */
  details?: ReactNode;
  /** Texto do botão. Padrão: "Ver ofertas". */
  ctaLabel?: ReactNode;
  variant?: "teal" | "teal-dark";
  /** Elemento do link (ex.: o <Link> do Next.js). Padrão: `a`. */
  as?: ElementType;
  className?: string;
}

/** Card de oferta: foto no topo, bloco Teal, título display e CTA Lime. O card todo é um link. */
export function OfferCard({
  href,
  image,
  eyebrow,
  title,
  description,
  details,
  ctaLabel = "Ver ofertas",
  variant = "teal",
  as = "a",
  className,
}: OfferCardProps) {
  return (
    <Card
      as={as}
      href={href}
      variant={variant}
      padding="lg"
      className={cx(styles.card, className)}
      media={
        image && (
          <img
            src={image.src}
            alt={image.alt}
            className={cx(cardMediaClassName, styles.image)}
            style={{ objectPosition: image.position }}
          />
        )
      }
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading as="h3" variant="display" size="sm">
        {title}
      </Heading>
      {description && <p className={styles.description}>{description}</p>}
      {details && <p className={styles.details}>{details}</p>}
      <Button asChild className={styles.cta}>
        <span>
          {ctaLabel}
          <span aria-hidden="true">→</span>
        </span>
      </Button>
    </Card>
  );
}

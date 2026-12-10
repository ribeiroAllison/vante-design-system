import type { ElementType, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../../components/Button";
import type { CardImage } from "../OfferCard";
import styles from "./CaseCard.module.css";

export interface CaseCardProps {
  href: string;
  image?: CardImage;
  /** Metadados em fonte mono (ex.: "Saneamento · Digital Products"). */
  meta?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Padrão: "Leia mais". */
  ctaLabel?: ReactNode;
  /** Nível do título. Padrão: `h3`. */
  titleAs?: "h2" | "h3" | "h4";
  as?: ElementType;
  className?: string;
}

/** Card de case: foto, metadados, título em caixa alta e "Leia mais". O card todo é um link. */
export function CaseCard({
  href,
  image,
  meta,
  title,
  description,
  ctaLabel = "Leia mais",
  titleAs: TitleTag = "h3",
  as: Tag = "a",
  className,
}: CaseCardProps) {
  return (
    <Tag href={href} className={cx(styles.card, className)}>
      {image && (
        <img
          src={image.src}
          alt={image.alt}
          className={styles.image}
          style={{ objectPosition: image.position }}
        />
      )}
      <div className={styles.text}>
        {meta && <p className={styles.meta}>{meta}</p>}
        <TitleTag className={styles.title}>{title}</TitleTag>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <Button asChild variant="outline" size="sm" className={styles.cta}>
        <span>
          {ctaLabel}
          <span aria-hidden="true">→</span>
        </span>
      </Button>
    </Tag>
  );
}

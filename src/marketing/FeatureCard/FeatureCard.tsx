import type { HTMLAttributes, ReactNode } from "react";
import { Card, type CardVariant } from "../../components/Card";
import { Heading } from "../../components/Typography";
import styles from "./FeatureCard.module.css";

export interface FeatureCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Ícone (ex.: <IconIndustry size={56} />). */
  icon?: ReactNode;
  title: ReactNode;
  /** Padrão: `plain` (branco, para fundos Teal ou cinza). */
  variant?: CardVariant;
}

/** Card de diferencial: ícone + título sublinhado + texto. */
export function FeatureCard({ icon, title, variant = "plain", children, ...rest }: FeatureCardProps) {
  return (
    <Card variant={variant} padding="sm" {...rest}>
      <div className={styles.header}>
        {icon}
        <Heading as="h3" variant="title" size="xs">
          {title}
        </Heading>
      </div>
      <div className={styles.body}>{children}</div>
    </Card>
  );
}

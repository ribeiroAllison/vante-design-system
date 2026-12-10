import { cloneElement, isValidElement, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { cx } from "./cx";

interface SlotProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

/**
 * Repassa props e className para o único filho.
 * Permite usar o estilo de um componente em outro elemento,
 * como o <Link> do Next.js: <Button asChild><Link href="/">…</Link></Button>
 */
export function Slot({ children, className, ...props }: SlotProps) {
  if (!isValidElement<{ className?: string }>(children)) return null;
  return cloneElement(children, {
    ...props,
    ...children.props,
    className: cx(className, children.props.className),
  });
}

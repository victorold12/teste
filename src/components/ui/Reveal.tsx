import type { ReactNode, CSSProperties, ElementType } from "react";

type Props = {
  children: ReactNode;
  /** Atraso do stagger, em ms. Mantenha entre 40 e 90. */
  delay?: number;
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
};

/**
 * Marca o elemento para revelação no scroll. A observação acontece uma única
 * vez, no RevealEngine — evita criar um IntersectionObserver por elemento.
 */
export function Reveal({ children, delay = 0, className, as: Tag = "div", style }: Props) {
  return (
    <Tag
      data-reveal=""
      className={className}
      style={{ ...style, ...(delay ? { "--reveal-delay": `${delay}ms` } : {}) } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
